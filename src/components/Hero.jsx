export default function Hero({ profile }) {
  const location = profile?.location ?? "";
  const tagline = profile?.tagline ?? "";
  const links = profile?.links ?? {};

  return (
    <section id="top" className="pt-14 pb-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/40 p-8 shadow-[0_0_60px_rgba(255,0,60,0.12)]">
        <div className="pointer-events-none absolute inset-0 opacity-35">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
          <div className="absolute -bottom-24 left-8 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />
        </div>

        <div className="relative">
          {location ? (
            <p className="text-xs tracking-[0.3em] text-zinc-400">{location}</p>
          ) : null}

          <h1 className="mt-4 text-4xl font-semibold tracking-[0.18em] sm:text-5xl">
            <span className="neon">PORTFOLIO</span>
          </h1>

          {tagline ? (
            <p className="mt-4 max-w-2xl text-zinc-200/90 leading-relaxed">
              {tagline}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full border border-red-500/40 bg-red-600/15 px-5 py-2 text-sm tracking-widest shadow-[0_0_20px_rgba(255,0,60,0.18)] hover:bg-red-600/25 transition"
            >
              VIEW PROJECTS
            </a>

            {links.email ? (
              <a
                href={links.email}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm tracking-widest text-zinc-100 hover:bg-white/10 transition"
              >
                CONTACT
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
