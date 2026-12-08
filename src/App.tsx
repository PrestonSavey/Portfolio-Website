import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { about, education, experience, howIBuiltIt, profile, projects, skills, stats } from './data'
import type { Project } from './data'
import { Nav } from './components/Nav'
import { ScrambleText } from './components/ScrambleText'
import { Stats } from './components/Stats'
import { SpectrumGame } from './components/SpectrumGame'
import { TiltCard } from './components/TiltCard'
import { Reveal } from './components/Reveal'
import { ScrollProgress } from './components/ScrollProgress'
import { CommandPalette } from './components/CommandPalette'
import type { Command } from './components/CommandPalette'
import { ThemeProvider, useTheme } from './hooks/useTheme'
import { ToastProvider, useToast } from './hooks/useToast'

/* ---------- Small pieces ---------- */

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id}>
      <Reveal>
        <h2>{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

function useCopyEmail() {
  const toast = useToast()
  return useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast('Email copied to clipboard ✓')
    } catch {
      toast(profile.email)
    }
  }, [toast])
}

function Hero() {
  return (
    <section className="hero" id="top">
      <p className="eyebrow">{profile.location}</p>
      <h1>
        {profile.name}
        <span className="hero-role">
          <ScrambleText phrases={profile.rolePhrases} />
        </span>
      </h1>
      <p className="hero-tagline">{profile.tagline}</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noreferrer">
          Résumé
        </a>
        <a className="btn" href={`mailto:${profile.email}`}>
          Email me
        </a>
        <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <Stats stats={stats} />
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <Reveal>
          <div className="about-text">
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <aside className="about-side">
            {skills.map((s) => (
              <div key={s.group} className="skill-group">
                <h3>{s.group}</h3>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i} className="tag">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="skill-group">
              <h3>Education</h3>
              <p className="edu">
                {education.degree}
                <br />
                {education.school}, {education.year}
              </p>
            </div>
          </aside>
        </Reveal>
      </div>
    </Section>
  )
}

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="timeline">
        {experience.map((job, i) => {
          return (
            <li key={job.title} className="job">
              <Reveal delay={i * 80}>
                <div className="job-head">
                  <h3>
                    {job.title} <span className="muted">· {job.company}</span>
                  </h3>
                  <span className="job-dates">{job.dates}</span>
                </div>
                <ul className="job-bullets">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

function ProjectLinks({ p }: { p: Project }) {
  if (!p.live && !p.code) return null
  return (
    <div className="project-links">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer">
          Play it live ↗
        </a>
      )}
      {p.code && (
        <a href={p.code} target="_blank" rel="noreferrer">
          Source code ↗
        </a>
      )}
    </div>
  )
}

function HowIBuiltIt() {
  return (
    <div className="how">
      <Reveal>
        <h3 className="how-title">{howIBuiltIt.title}</h3>
        <p className="how-intro">{howIBuiltIt.intro}</p>
      </Reveal>
      <ol className="how-cards">
        {howIBuiltIt.cards.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={i * 100}>
              <TiltCard className="how-card">
                <span className="how-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h4>{c.title}</h4>
                <code className="how-code">{c.code}</code>
                {c.sections.map((sec) => (
                  <div key={sec.label}>
                    <p className="how-label">{sec.label}</p>
                    <p>{sec.text}</p>
                  </div>
                ))}
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <Section id="projects" title="Projects">
      {featured.map((p) => (
        <Reveal key={p.name}>
          <article className="project-featured">
            <div className="project-featured-body">
              <p className="eyebrow">Featured · {p.year}</p>
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
              <ul className="game-list">
                {p.details.map((d) => {
                  const [name, ...desc] = d.split(' — ')
                  return (
                    <li key={d}>
                      <strong>{name}</strong>
                      <span>{desc.join(' — ').replace(/^./, (c) => c.toUpperCase())}</span>
                    </li>
                  )
                })}
              </ul>
              <TagList items={p.stack} />
              <ProjectLinks p={p} />
            </div>
            <div className="project-featured-demo" id="spectrum">
              <SpectrumGame />
            </div>
          </article>
        </Reveal>
      ))}
      <HowIBuiltIt />
      <div className="project-grid">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={i * 100}>
            <TiltCard className="project-card">
              <div className="project-card-head">
                <h3>{p.name}</h3>
                <span className="muted">{p.year}</span>
              </div>
              <p>{p.blurb}</p>
              {p.details.map((d) => (
                <p key={d} className="muted small">
                  {d}
                </p>
              ))}
              <TagList items={p.stack} />
              <ProjectLinks p={p} />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  const copyEmail = useCopyEmail()
  return (
    <Section id="contact" title="Let's talk">
      <Reveal>
        <p className="contact-lead">
          I'm looking for full stack or frontend engineering roles in New York. The fastest way to reach me is email.
        </p>
        <div className="contact-email-row">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button className="btn btn-small" onClick={copyEmail}>
            Copy
          </button>
        </div>
        <div className="hero-actions">
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </Reveal>
    </Section>
  )
}

/* ---------- Page ---------- */

function Page() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { setPref } = useTheme()
  const toast = useToast()
  const copyEmail = useCopyEmail()

  // Global Ctrl/⌘+K shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const commands = useMemo<Command[]>(() => {
    const goTo = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    const open = (url: string) => () => window.open(url, '_blank', 'noopener')
    return [
      { id: 'go-about', group: 'Navigate', label: 'About', hint: 'Section', run: goTo('about') },
      { id: 'go-exp', group: 'Navigate', label: 'Experience', hint: 'Section', keywords: 'work jobs medpace', run: goTo('experience') },
      { id: 'go-proj', group: 'Navigate', label: 'Projects', hint: 'Section', run: goTo('projects') },
      { id: 'go-game', group: 'Navigate', label: 'Play Spectrum', hint: 'Mini-game', keywords: 'game night dial', run: goTo('spectrum') },
      { id: 'go-contact', group: 'Navigate', label: 'Contact', hint: 'Section', run: goTo('contact') },
      { id: 'copy-email', group: 'Contact', label: 'Copy email address', hint: profile.email, run: copyEmail },
      { id: 'resume', group: 'Contact', label: 'Open résumé', hint: 'PDF', keywords: 'resume cv', run: open(profile.resume) },
      { id: 'linkedin', group: 'Contact', label: 'Open LinkedIn', run: open(profile.linkedin) },
      { id: 'github', group: 'Contact', label: 'Open GitHub', run: open(profile.github) },
      { id: 'theme-light', group: 'Theme', label: 'Light theme', run: () => { setPref('light'); toast('Light theme on') } },
      { id: 'theme-dark', group: 'Theme', label: 'Dark theme', run: () => { setPref('dark'); toast('Dark theme on') } },
      { id: 'theme-system', group: 'Theme', label: 'Match system theme', keywords: 'auto', run: () => { setPref('system'); toast('Following system theme') } },
    ]
  }, [copyEmail, setPref, toast])

  return (
    <>
      <ScrollProgress />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · Built from scratch with React + TypeScript — no UI libraries. Press{' '}
        <kbd>Ctrl</kbd> <kbd>K</kbd> to explore.
      </footer>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Page />
      </ToastProvider>
    </ThemeProvider>
  )
}
