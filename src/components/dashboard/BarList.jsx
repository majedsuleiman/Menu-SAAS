export default function BarList({ data, color = '#059669', formatValue }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-3">
      {data.map((d) => {
        const pct = Math.round((d.value / max) * 100);
        return (
          <div key={d.id || d.label}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium text-ink-800 truncate pe-2">{d.label}</span>
              <span className="text-ink-500 tabular-nums">
                {formatValue ? formatValue(d.value) : d.value.toLocaleString()}
              </span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-ink-100 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${pct}%`, background: color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
