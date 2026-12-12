import { describe, expect, it } from 'vitest';
import { filterIncidents, sampleIncidents, summarize } from './incidents';

const all = { query: '', severity: 'all', status: 'all' } as const;

describe('filterIncidents', () => {
  it('sorts by severity, then newest first', () => {
    const ids = filterIncidents(sampleIncidents, all).map((i) => i.id);
    expect(ids).toEqual(['INC-1042', 'INC-1041', 'INC-1039', 'INC-1036', 'INC-1038', 'INC-1035']);
  });

  it('filters by severity and status together', () => {
    const result = filterIncidents(sampleIncidents, { ...all, severity: 'SEV2', status: 'resolved' });
    expect(result.map((i) => i.id)).toEqual(['INC-1039', 'INC-1036']);
  });

  it('searches id, title and service case-insensitively', () => {
    expect(filterIncidents(sampleIncidents, { ...all, query: 'KAFKA' }).map((i) => i.id)).toEqual(['INC-1036']);
    expect(filterIncidents(sampleIncidents, { ...all, query: 'payments' }).map((i) => i.id)).toEqual(['INC-1042']);
    expect(filterIncidents(sampleIncidents, { ...all, query: 'inc-1035' })).toHaveLength(1);
  });

  it('does not mutate the input list', () => {
    const copy = [...sampleIncidents];
    filterIncidents(sampleIncidents, all);
    expect(sampleIncidents).toEqual(copy);
  });
});

describe('summarize', () => {
  it('counts active incidents and computes MTTR in hours', () => {
    expect(summarize(sampleIncidents)).toEqual({ active: 3, sev1Active: 1, resolved: 3, mttrHours: 2 });
  });

  it('returns null MTTR when nothing is resolved', () => {
    expect(summarize([]).mttrHours).toBeNull();
  });
});
