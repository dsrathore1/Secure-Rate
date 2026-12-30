export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor,
  description,
}) {
  return (
    <div className="glass glass-hover p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--muted)]">{title}</p>

        <div
          className="rounded-xl p-2"
          style={{
            backgroundColor: `${iconColor}20`,
            color: iconColor,
          }}
        >
          <Icon size={21} />
        </div>
      </div>

      <h3 className="text-2xl font-bold mt-5">{value}</h3>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-xs text-emerald-400">{change}</span>

        <span className="text-xs text-[var(--muted)]">{description}</span>
      </div>
    </div>
  );
}
