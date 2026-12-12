'use client';

import { useMemo, useState } from 'react';
import { filterIncidents, type Filters, type Incident, type Severity, type Status } from '@/lib/incidents';

const severityStyles: Record<Severity, string> = {
  SEV1: 'bg-red-100 text-red-800',
  SEV2: 'bg-amber-100 text-amber-800',
  SEV3: 'bg-slate-100 text-slate-700',
};

const statusLabels: Record<Status, string> = {
  open: 'Open',
  investigating: 'Investigating',
  resolved: 'Resolved',
};

const formatTime = (iso: string) =>
  new Date(iso).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export function IncidentTable({ incidents }: { incidents: Incident[] }) {
  const [filters, setFilters] = useState<Filters>({ query: '', severity: 'all', status: 'all' });
  const rows = useMemo(() => filterIncidents(incidents, filters), [incidents, filters]);

  return (
    <section aria-labelledby="incidents-heading" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 id="incidents-heading" className="text-lg font-semibold text-slate-900">
        Incidents
      </h2>

      <div className="mt-3 flex flex-wrap gap-3">
        <label className="flex flex-col text-sm text-slate-700">
          Search
          <input
            type="search"
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder="ID, title or service"
            className="mt-1 rounded-md border border-slate-300 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>
        <label className="flex flex-col text-sm text-slate-700">
          Severity
          <select
            value={filters.severity}
            onChange={(e) => setFilters({ ...filters, severity: e.target.value as Filters['severity'] })}
            className="mt-1 rounded-md border border-slate-300 px-3 py-1.5"
          >
            <option value="all">All</option>
            <option value="SEV1">SEV1</option>
            <option value="SEV2">SEV2</option>
            <option value="SEV3">SEV3</option>
          </select>
        </label>
        <label className="flex flex-col text-sm text-slate-700">
          Status
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value as Filters['status'] })}
            className="mt-1 rounded-md border border-slate-300 px-3 py-1.5"
          >
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
          </select>
        </label>
      </div>

      <p aria-live="polite" className="mt-3 text-sm text-slate-600">
        Showing {rows.length} of {incidents.length} incidents
      </p>

      <div className="mt-2 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <caption className="sr-only">Incidents sorted by severity, newest first</caption>
          <thead className="border-b border-slate-200 text-slate-600">
            <tr>
              <th scope="col" className="py-2 pr-4">ID</th>
              <th scope="col" className="py-2 pr-4">Title</th>
              <th scope="col" className="py-2 pr-4">Service</th>
              <th scope="col" className="py-2 pr-4">Severity</th>
              <th scope="col" className="py-2 pr-4">Status</th>
              <th scope="col" className="py-2">Opened</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i.id} className="border-b border-slate-100 last:border-0">
                <td className="py-2 pr-4 font-mono">{i.id}</td>
                <td className="py-2 pr-4">{i.title}</td>
                <td className="py-2 pr-4">{i.service}</td>
                <td className="py-2 pr-4">
                  <span className={'rounded px-2 py-0.5 text-xs font-semibold ' + severityStyles[i.severity]}>{i.severity}</span>
                </td>
                <td className="py-2 pr-4">{statusLabels[i.status]}</td>
                <td className="py-2 whitespace-nowrap">{formatTime(i.openedAt)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-slate-500">
                  No incidents match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
