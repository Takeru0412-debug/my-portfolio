const navItems = [
  { id: "about", label: "ABOUT" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PROJECTS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "education", label: "EDUCATION" },
];

export default function Navbar({ profile }) {
  const name = profile?.name ?? "";
  const role = profile?.role ?? "";
  const links = profile?.links ?? {};

  const socials = [
    { key: "github", label: "GitHub", href: links.github },
    { key: "x", label: "X", href: links.x },
    { key: "zenn", label: "Zenn", href: links.zenn },
    { key: "email", label: "Email", href: links.email },
  ].filter((s) => !!s.href);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07070b]/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-widest text-zinc-100">
            {name}
          </span>
          {role ? <span className="text-xs text-zinc-400">{role}</span> : null}
          <span className="ml-2 h-[1px] w-10 bg-red-500/50 shadow-[0_0_14px_rgba(255,0,60,0.35)] group-hover:w-16 transition-all" />
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className="text-xs tracking-[0.25em] text-zinc-300/80 hover:text-white transition"
            >
              {it.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {socials.map((s) => (
            <a
              key={s.key}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noreferrer" : undefined}
              className="text-xs tracking-widest text-zinc-300/80 hover:text-white underline underline-offset-4"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
