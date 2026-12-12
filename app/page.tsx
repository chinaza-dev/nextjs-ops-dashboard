import { IncidentTable } from '@/components/IncidentTable';
import { KpiCard } from '@/components/KpiCard';
import { sampleIncidents, summarize } from '@/lib/incidents';

export default function DashboardPage() {
  // In production this would be fetched from the incident API; sample data keeps the demo self-contained.
  const incidents = sampleIncidents;
  const summary = summarize(incidents);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Operations dashboard</h1>
        <p className="text-slate-600">Live incidents and recovery metrics across services.</p>
      </header>

      <section aria-label="Key metrics" className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="Active incidents" value={summary.active} />
        <KpiCard
          label="Active SEV1"
          value={summary.sev1Active}
          tone={summary.sev1Active > 0 ? 'alert' : 'neutral'}
          hint={summary.sev1Active > 0 ? 'Customer-facing impact' : 'None right now'}
        />
        <KpiCard label="Resolved" value={summary.resolved} />
        <KpiCard
          label="Mean time to resolve"
          value={summary.mttrHours === null ? '—' : summary.mttrHours + ' h'}
          hint="Across resolved incidents"
        />
      </section>

      <IncidentTable incidents={incidents} />
    </main>
  );
}
