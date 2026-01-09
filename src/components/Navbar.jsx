import GooeyNav from "./GooeyNav";

export default function Navbar({ profile }) {
  const name = profile?.name ?? "";
  const role = profile?.role ?? "";
  const links = profile?.links ?? {};

  const navItems = [
    { label: "ABOUT", href: "#about" },
    { label: "SKILLS", href: "#skills" },
    { label: "PROJECTS", href: "#projects" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "EDUCATION", href: "#education" },
  ];

  const socials = [
    { key: "github", label: "GitHub", href: links.github },
    { key: "zenn", label: "Zenn", href: links.zenn },
    { key: "email", label: "Email", href: links.email },
  ].filter((s) => !!s.href);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07070b]/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-widest text-zinc-100">
            {name}
          </span>
          {role ? <span className="text-xs text-zinc-400">{role}</span> : null}
          <span className="ml-2 h-[1px] w-10 bg-red-500/50 shadow-[0_0_14px_rgba(255,0,60,0.35)] group-hover:w-16 transition-all" />
        </a>

        <div className="hidden md:block">
          <GooeyNav items={navItems} />
        </div>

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
