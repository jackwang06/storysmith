export function MetricBar({ label, value, note }) {
  return (
    <div className="space-y-2 rounded-2xl border border-[rgb(var(--line))] bg-white/80 p-3.5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-[rgb(var(--ink))]">{label}</div>
          {note ? <div className="text-xs text-[rgb(var(--muted))]">{note}</div> : null}
        </div>
        <div className="text-sm font-semibold text-[rgb(var(--accent-strong))]">{value}%</div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[rgb(var(--accent-soft))]">
        <div
          className="h-full rounded-full bg-[rgb(var(--accent))] transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
