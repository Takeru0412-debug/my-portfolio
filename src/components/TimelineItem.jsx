export default function TimelineItem({ item }) {
  const title = item?.title ?? "";
  const company = item?.company ?? "";
  const period = item?.period ?? "";
  const description = Array.isArray(item?.description) ? item.description : [];
  const tags = Array.isArray(item?.tags) ? item.tags : [];

  return (
    <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="text-base tracking-widest">{title}</h3>
          {company ? <span className="text-sm text-zinc-400">/ {company}</span> : null}
        </div>
        {period ? (
          <span className="text-xs tracking-[0.25em] text-zinc-400">{period}</span>
        ) : null}
      </div>

      {description.length ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-200/85">
          {description.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      ) : null}

      {tags.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="text-xs rounded-full border border-red-500/25 bg-red-600/10 px-2.5 py-1 text-zinc-100"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
