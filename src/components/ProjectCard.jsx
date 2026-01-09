import ElectricBorder from "./ElectricBorder";

export default function ProjectCard({ project, variant = "grid" }) {
  const title = project?.title ?? "Untitled Project";
  const description = project?.description ?? "";
  const tech = Array.isArray(project?.tech) ? project.tech : [];
  const links = project?.links ?? {};
  const highlight = project?.highlight ?? "";

  const railSizing =
    variant === "rail" ? "w-[280px] sm:w-[340px] md:w-[380px]" : "w-full";

  return (
    <div className={railSizing}>
      <ElectricBorder className="rounded-3xl">
        <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/30 p-5 shadow-[0_0_60px_rgba(255,0,60,0.10)]">
          <div className="pointer-events-none absolute inset-0 opacity-45">
            <div className="absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
            <div className="absolute -bottom-12 left-6 h-44 w-44 rounded-full bg-purple-600/10 blur-3xl" />
          </div>

          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base tracking-widest text-zinc-100">
                  {title}
                </h3>
                {highlight ? (
                  <p className="mt-1 text-xs tracking-[0.25em] text-red-300/80">
                    {highlight}
                  </p>
                ) : null}
              </div>

              <span className="h-2 w-2 rounded-full bg-red-500/70 shadow-[0_0_14px_rgba(255,0,60,0.45)] opacity-70 group-hover:opacity-100 transition" />
            </div>

            {description ? (
              <p className="mt-3 text-sm leading-relaxed text-zinc-200/85">
                {description}
              </p>
            ) : null}

            {tech.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-zinc-200/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-5 flex gap-3 text-sm">
              {links.demo ? (
                <a
                  className="text-zinc-200 hover:text-white underline underline-offset-4"
                  href={links.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Demo
                </a>
              ) : null}
              {links.repo ? (
                <a
                  className="text-zinc-200 hover:text-white underline underline-offset-4"
                  href={links.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repo
                </a>
              ) : null}
            </div>
          </div>
        </article>
      </ElectricBorder>
    </div>
  );
}
