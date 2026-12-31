"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { portfolioContent } from "@/content/content";
import { ContactForm } from "@/components/contact-form";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Contact Me", "contact"],
] as const;

const sectionIds = navItems.map(([, id]) => id);

export function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [filter, setFilter] = useState("All");
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const next = saved === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    queueMicrotask(() => setTheme(next));
  }, []);

  useEffect(() => {
    queueMicrotask(() => setYear(new Date().getFullYear()));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25, 0.5] },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const technologies = useMemo(
    () =>
      ["All", ...new Set(portfolioContent.projects.flatMap((p) => p.technologies))],
    [],
  );
  const filteredProjects =
    filter === "All"
      ? portfolioContent.projects
      : portfolioContent.projects.filter((project) =>
          project.technologies.includes(filter),
        );

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
  }

  function navigate(id: string) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55, ease: "easeOut" as const },
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="container-shell flex h-20 items-center justify-between"
        >
          <button
            onClick={() => navigate("home")}
            className="serif text-2xl font-semibold"
            aria-label="Go to home"
          >
            OM<span className="gold-text">.</span>
          </button>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, id]) => (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={`nav-link relative text-sm ${active === id ? "active text-[var(--gold)]" : "text-[var(--muted)]"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)]"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <button
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div id="mobile-menu" className="border-t border-[var(--line)] md:hidden">
            <div className="container-shell flex flex-col py-4">
              {navItems.map(([label, id]) => (
                <button
                  key={id}
                  onClick={() => navigate(id)}
                  className={`py-3 text-left ${active === id ? "gold-text" : ""}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="min-h-screen pt-20">
          <div className="container-shell grid min-h-[calc(100vh-80px)] items-center py-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="section-kicker">Programmer & Developer</p>
              <h1 className="serif mt-5 max-w-5xl text-6xl leading-[0.92] font-semibold sm:text-7xl lg:text-8xl">
                Omar <span className="gold-text">Mohamed</span>
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
                {portfolioContent.headline}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("projects")}
                  className="min-h-12 rounded-sm bg-[var(--gold)] px-6 font-bold text-[#111] transition hover:bg-[var(--gold-strong)]"
                >
                  View my work
                </button>
                <button
                  onClick={() => navigate("contact")}
                  className="min-h-12 rounded-sm border border-[var(--gold)] px-6 font-bold text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[#111]"
                >
                  Contact me
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        <Section id="about" kicker="About" title="A clear starting point.">
          <motion.div {...reveal} className="grid gap-10 lg:grid-cols-[1fr_.8fr]">
            <div>
              <p className="text-xl leading-9 text-[var(--muted)]">
                {portfolioContent.bio}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["Responsive", "Mobile-first layouts that work from 360px upward."],
                  ["Production-ready", "Validation, security, SEO, and deployment considered."],
                  ["Client-focused", "Clear workflows and practical outcomes."],
                ].map(([title, description]) => (
                  <article key={title} className="surface p-5">
                    <h3 className="serif text-2xl">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="surface p-6">
              <p className="section-kicker">Profile</p>
              <dl className="mt-5 space-y-4">
                <Info label="Role" value={portfolioContent.role} />
                <Info
                  label="Experience"
                  value={`${portfolioContent.experienceYears} years`}
                />
                <Info label="Email" value={portfolioContent.email} />
              </dl>
            </div>
          </motion.div>
        </Section>

        <Section id="skills" kicker="Skills" title="Tools and technologies.">
          <motion.p
            {...reveal}
            className="mb-8 max-w-3xl text-base leading-7 text-[var(--muted)]"
          >
            These are the tools and delivery capabilities I can use with
            AI-assisted development to build and publish a project without
            requiring you to learn each tool yourself.
          </motion.p>
          <div className="grid gap-5 sm:grid-cols-2">
            {Object.entries(portfolioContent.skills).map(
              ([category, skills], index) => (
                <motion.article
                  key={category}
                  {...reveal}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                  }}
                  className="surface p-6"
                >
                  <h3 className="serif text-3xl">{category}</h3>
                  <ul className="mt-5 space-y-3 text-[var(--muted)]">
                    {skills.map((skill) => (
                      <li key={skill} className="flex gap-3">
                        <span className="gold-text">—</span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ),
            )}
          </div>
        </Section>

        <Section id="experience" kicker="Experience" title="Two years in motion.">
          <div className="relative border-l border-[var(--line)] pl-7">
            {portfolioContent.experience.map((item, index) => (
              <motion.article
                key={item.title}
                {...reveal}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="relative pb-12 last:pb-0"
              >
                <span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full bg-[var(--gold)]" />
                <p className="section-kicker">{item.period}</p>
                <h3 className="serif mt-2 text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
                {"liveUrl" in item && item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block gold-text font-semibold"
                  >
                    View live website ↗
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="Projects" title="Selected work.">
          {portfolioContent.projects.length === 0 ? (
            <motion.div {...reveal} className="placeholder p-8 text-center">
              <p className="section-kicker">[PLACEHOLDER]</p>
              <h3 className="serif mt-3 text-3xl">Projects coming soon</h3>
              <p className="mx-auto mt-3 max-w-xl text-[var(--muted)]">
                Add project names, descriptions, technologies, live links, and
                source links to content.ts.
              </p>
            </motion.div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap gap-3">
                {technologies.map((technology) => (
                  <button
                    key={technology}
                    onClick={() => setFilter(technology)}
                    className={`rounded-full border px-4 py-2 text-sm ${filter === technology ? "border-[var(--gold)] bg-[var(--gold)] text-[#111]" : "border-[var(--line)] text-[var(--muted)]"}`}
                  >
                    {technology}
                  </button>
                ))}
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {filteredProjects.map((project) => (
                  <motion.article
                    key={project.name}
                    {...reveal}
                    className="surface p-7"
                  >
                    <h3 className="serif text-3xl">{project.name}</h3>
                    <p className="mt-4 leading-7 text-[var(--muted)]">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-[var(--line)] px-3 py-1 text-xs"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="gold-text font-semibold"
                        >
                          Live project ↗
                        </a>
                      )}
                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="gold-text font-semibold"
                        >
                          Source ↗
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </>
          )}
        </Section>

        <Section id="contact" kicker="Contact Me" title="Let’s start a conversation.">
          <motion.div
            {...reveal}
            className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"
          >
            <div>
              <p className="text-lg leading-8 text-[var(--muted)]">
                Send a message directly to{" "}
                <a
                  href={`mailto:${portfolioContent.email}`}
                  className="gold-text"
                >
                  {portfolioContent.email}
                </a>
                .
              </p>
              <div className="mt-8 space-y-3 text-sm text-[var(--muted)]">
                <p>
                  GitHub:{" "}
                  <a
                    href={portfolioContent.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="gold-text"
                  >
                    {portfolioContent.socials.github}
                  </a>
                </p>
              </div>
            </div>
            <div className="surface p-6 sm:p-8">
              <ContactForm />
            </div>
          </motion.div>
        </Section>
      </main>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="container-shell flex flex-col gap-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Designed & developed by Omar Mohamed · {year}</p>
          <div className="flex gap-5">
            {portfolioContent.socials.github ? (
              <a href={portfolioContent.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            ) : (
              <span>[PLACEHOLDER] GitHub</span>
            )}
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-24 sm:py-32">
      <div className="container-shell">
        <div className="mb-12">
          <p className="section-kicker">{kicker}</p>
          <h2 className="serif mt-3 text-5xl leading-tight sm:text-6xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[90px_1fr] gap-4 border-b border-[var(--line)] pb-4">
      <dt className="text-sm font-semibold">{label}</dt>
      <dd className="text-sm text-[var(--muted)]">{value}</dd>
    </div>
  );
}
