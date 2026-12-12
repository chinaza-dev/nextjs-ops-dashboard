interface KpiCardProps {
  label: string;
  value: string | number;
  hint?: string;
  tone?: 'neutral' | 'alert';
}

export function KpiCard({ label, value, hint, tone = 'neutral' }: KpiCardProps) {
  const accent = tone === 'alert' ? 'border-l-red-500' : 'border-l-blue-500';
  return (
    <div className={'rounded-xl border border-slate-200 border-l-4 bg-white p-4 shadow-sm ' + accent}>
      <p className="text-sm text-slate-600">{label}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-slate-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}
