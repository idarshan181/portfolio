export function Rows({ rows, className }: { rows: [label: string, value: string][]; className?: string }) {
  return (
    <dl className={className}>
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-6 border-t py-3">
          <dt className="text-sm text-faint">{label}</dt>
          <dd className="text-right text-[15px] tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Decisions({ items }: { items: [title: string, body: string][] }) {
  return (
    <ol className="divide-y">
      {items.map(([title, body]) => (
        <li key={title} className="grid gap-1 py-4 first:pt-0 last:pb-0 lg:grid-cols-[2fr_3fr] lg:gap-8">
          <h3 className="font-medium">{title}</h3>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{body}</p>
        </li>
      ))}
    </ol>
  );
}
