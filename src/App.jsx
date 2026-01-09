import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import ProjectCard from "./components/ProjectCard";
import TimelineItem from "./components/TimelineItem";
import LightPillar from "./components/Lightning";
import { profile } from "./data/profile";
import HawkinsIDCard from "./components/HawkinsIDCard";
import LightningBackground from "./components/LightningBackground";


export default function App() {
  const {
    about = [],
    skills = [],
    projects = [],
    experience = [],
    education = [],
  } = profile ?? {};

  return (
    <div className="min-h-screen text-zinc-100 bg-[#07070b] selection:bg-red-600/40">
      {/* ✅ 背景：必ず見える（z-index固定） */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <LightPillar topColor="#ff2929" bottomColor="#d50b0b" />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(7,7,11,0.15)",
          }}
        />
      </div>

      {/* ✅ 前面：必ず手前 */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <LightningBackground />
        <Navbar profile={profile} />

        <main className="mx-auto max-w-6xl px-4 pb-24">
          <Hero profile={profile} />
          <HawkinsIDCard profile={profile} />


          <Section id="about" title="ABOUT">
            <div className="space-y-3 leading-relaxed text-zinc-200/90">
              {about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Section>

          <Section id="skills" title="SKILLS">
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-red-500/30 bg-zinc-950/40 px-3 py-1 text-sm text-zinc-100 shadow-[0_0_14px_rgba(255,0,60,0.12)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </Section>

          <Section id="projects" title="PROJECTS">
            <div className="relative">
              <div className="pointer-events-none absolute left-0 top-0 h-full w-10 bg-gradient-to-r from-[#07070b] to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#07070b] to-transparent" />

              <div className="scrollbar-none -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory">
                {projects.map((p, idx) => (
                  <div key={(p?.title ?? "project") + idx} className="snap-start">
                    <ProjectCard project={p} variant="rail" />
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section id="experience" title="EXPERIENCE">
            <div className="space-y-4">
              {experience.map((e, idx) => (
                <TimelineItem key={(e?.title ?? "exp") + idx} item={e} />
              ))}
            </div>
          </Section>

          <Section id="education" title="EDUCATION">
            <div className="space-y-4">
              {education.map((e, idx) => (
                <TimelineItem key={(e?.title ?? "edu") + idx} item={e} />
              ))}
            </div>
          </Section>

          <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-zinc-400">
            <p className="opacity-80">© {new Date().getFullYear()} {profile?.name ?? ""}</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
