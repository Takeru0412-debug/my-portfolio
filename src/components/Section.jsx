export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-sm tracking-[0.35em] text-zinc-200">
          <span className="neon-sub">{title}</span>
        </h2>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="rounded-3xl border border-white/10 bg-zinc-950/30 p-6">
        {children}
      </div>
    </section>
  );
}
