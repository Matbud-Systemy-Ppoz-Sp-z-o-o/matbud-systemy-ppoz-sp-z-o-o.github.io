/** A few key figures, set as plain facts: number above, label below, hairline rule on top. */
export function StatList({
  stats,
  className = "",
}: {
  stats: Array<{ value: string; label: string }>
  className?: string
}) {
  return (
    <dl className={`grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-3 ${className}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse border-t border-border pt-5">
          <dt className="mt-1.5 text-base text-muted-foreground">{stat.label}</dt>
          <dd className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}
