export type Severity = 'SEV1' | 'SEV2' | 'SEV3';
export type Status = 'open' | 'investigating' | 'resolved';

export interface Incident {
  id: string;
  title: string;
  service: string;
  severity: Severity;
  status: Status;
  openedAt: string; // ISO timestamp
  resolvedAt?: string;
}

export interface Filters {
  query: string;
  severity: Severity | 'all';
  status: Status | 'all';
}

export interface Summary {
  active: number;
  sev1Active: number;
  resolved: number;
  mttrHours: number | null;
}

const SEVERITY_RANK: Record<Severity, number> = { SEV1: 0, SEV2: 1, SEV3: 2 };

export function filterIncidents(list: Incident[], filters: Filters): Incident[] {
  const q = filters.query.trim().toLowerCase();
  return list
    .filter((i) => filters.severity === 'all' || i.severity === filters.severity)
    .filter((i) => filters.status === 'all' || i.status === filters.status)
    .filter((i) => !q || [i.id, i.title, i.service].some((v) => v.toLowerCase().includes(q)))
    .sort(
      (a, b) =>
        SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity] ||
        Date.parse(b.openedAt) - Date.parse(a.openedAt),
    );
}

export function summarize(list: Incident[]): Summary {
  const active = list.filter((i) => i.status !== 'resolved');
  const resolved = list.filter((i) => i.status === 'resolved' && i.resolvedAt);
  const totalHours = resolved.reduce(
    (sum, i) => sum + (Date.parse(i.resolvedAt!) - Date.parse(i.openedAt)) / 3_600_000,
    0,
  );
  return {
    active: active.length,
    sev1Active: active.filter((i) => i.severity === 'SEV1').length,
    resolved: resolved.length,
    mttrHours: resolved.length ? Math.round((totalHours / resolved.length) * 10) / 10 : null,
  };
}

export const sampleIncidents: Incident[] = [
  { id: 'INC-1042', title: 'Checkout latency above SLO', service: 'payments-api', severity: 'SEV1', status: 'investigating', openedAt: '2025-05-12T08:05:00Z' },
  { id: 'INC-1041', title: 'Inventory sync job failing', service: 'inventory-worker', severity: 'SEV2', status: 'open', openedAt: '2025-05-12T06:40:00Z' },
  { id: 'INC-1039', title: 'Elevated 5xx on search', service: 'search-api', severity: 'SEV2', status: 'resolved', openedAt: '2025-05-11T14:00:00Z', resolvedAt: '2025-05-11T16:30:00Z' },
  { id: 'INC-1038', title: 'Stale cache on product pages', service: 'web-frontend', severity: 'SEV3', status: 'resolved', openedAt: '2025-05-11T09:15:00Z', resolvedAt: '2025-05-11T10:15:00Z' },
  { id: 'INC-1036', title: 'Kafka consumer lag on orders', service: 'orders-service', severity: 'SEV2', status: 'resolved', openedAt: '2025-05-10T22:10:00Z', resolvedAt: '2025-05-11T00:40:00Z' },
  { id: 'INC-1035', title: 'Slow report exports', service: 'reporting', severity: 'SEV3', status: 'open', openedAt: '2025-05-10T13:20:00Z' },
];
