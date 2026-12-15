import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowRight, Award, GraduationCap, Mail, Menu, Plus, X } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './icons'
import { links, profiles } from './profiles'
import { followLight, reducedMotion, watchReveals } from './motion'
import Art from './components/Art'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

// The view lives in the address, so each resume can link straight to its own: /?view=ai or /?view=soc
const viewFromUrl = () => {
  const id = new URLSearchParams(location.search).get('view')
  return Object.hasOwn(profiles, id) ? id : null
}

const Portrait = () => (
  <div className="portrait hung" style={{ viewTransitionName: 'portrait' }}>
    <img src="/mypic.jpeg" alt="Shakoor Hussain" width="1239" height="1269" fetchPriority="high" />
  </div>
)

// A real link, so it can be copied or opened in a new tab. A plain click changes the view in place.
function ViewLink({ id, go, children, ...props }) {
  const click = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    go(id, e.currentTarget)
  }
  return <a href={`?view=${id}`} onClick={click} {...props}>{children}</a>
}

// One person, two rooms: daylight for AI work, the night shift for security.
function Choose({ go }) {
  return (
    <main id="main" tabIndex={-1} className="choose">
      <div className="greet">
        <Portrait />
        <div className="plate hung">
          <p>Hi, I’m Shakoor Hussain.</p>
          <h1>Who are you looking for?</h1>
        </div>
      </div>
      {Object.values(profiles).map((p) => (
        <ViewLink key={p.id} id={p.id} go={go} className={`room wall ${p.id === 'soc' ? 'night' : ''}`}>
          <Art project={p} />
          <strong>{p.choice} <ArrowRight size={36} aria-hidden="true" /></strong>
          <span>{p.choiceLine}</span>
        </ViewLink>
      ))}
    </main>
  )
}

function Header({ profile, go }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const toggle = useRef(null)
  const nav = [
    ['work', 'Experience'],
    ...(profile.offer ? [['offer', 'What I build']] : []),
    ['projects', profile.offer ? 'Projects' : 'Hands-on work'],
    ['skills', 'Skills'],
    ['contact', 'Contact'],
  ]

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id)
    }, { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="top" onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); toggle.current.focus() } }}>
      <a className="name" href="#top">Shakoor Hussain</a>
      <div className="switch" role="group" aria-label="Choose a view">
        {Object.values(profiles).map((p) => (
          <ViewLink key={p.id} id={p.id} go={go} aria-current={p.id === profile.id ? 'true' : undefined}>{p.tab}</ViewLink>
        ))}
      </div>
      <button ref={toggle} type="button" className="menu" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />} <span>Menu</span>
      </button>
      <nav id="nav" aria-label="Main" data-open={open || undefined}>
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}

function Profile({ profile, go }) {
  const openProject = useRef(null)
  const { approach, offer, work } = profile
  const wall = profile.id === 'soc' ? 'wall night' : 'wall'

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header profile={profile} go={go} />
      <main id="main" tabIndex={-1}>
        <section id="top" className={`${wall} hero`} style={{ viewTransitionName: 'room' }}>
          <div className="wrap">
            <div className="intro">
              <h1><span><b>Shakoor</b></span> <span><b>Hussain</b></span></h1>
              <p className="role">{profile.role}</p>
              <p className="lead">{profile.lead}</p>
              <div className="row">
                <a className="btn solid" href="#projects">See my work</a>
                <a className="btn quiet" href={`mailto:${links.email}`}><Mail size={16} aria-hidden="true" /> Email me</a>
                <a className="btn quiet icon" href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon size={18} /></a>
                <a className="btn quiet icon" href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon size={18} /></a>
              </div>
            </div>
            <Portrait />
            <dl className="facts">
              {profile.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="approach" className="rug" aria-labelledby="approach-title">
          <div className="wrap">
            <header className="head" data-reveal>
              <h2 id="approach-title">{approach.title}</h2>
              <p>{approach.intro}</p>
            </header>
            <ol className="path" data-reveal>
              {approach.steps.map(([title, text], i) => (
                <li key={title} style={{ '--i': i }}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="work" className="floor" aria-labelledby="work-title">
          <div className="wrap">
            <header className="head" data-reveal><h2 id="work-title">Experience</h2></header>
            <ol className="jobs">
              {profile.jobs.map((j) => (
                <li key={j.company} data-reveal>
                  <p className="dates">{j.dates}</p>
                  <div>
                    <h3>{j.title}</h3>
                    <p className="company">{j.company}</p>
                    <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {offer && (
          <section id="offer" className="rug" aria-labelledby="offer-title">
            <div className="wrap">
              <header className="head" data-reveal>
                <h2 id="offer-title">{offer.title}</h2>
                <p>{offer.intro}</p>
              </header>
              <div className="topics">
                {offer.items.map((t, i) => (
                  <details key={t.name} open={i === 0} data-reveal>
                    <summary><h3>{t.name}</h3><span>{t.line}</span><Plus size={22} aria-hidden="true" /></summary>
                    <div><p>{t.why}</p><p className="mine">{t.built}</p></div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <Projects wall={wall} work={work} openRef={openProject} />

        <div className="floor">
          <Skills profile={profile} onOpen={(id) => openProject.current(id)} />
          <div className="wrap learn">
            <section aria-labelledby="education-title" data-reveal>
              <h2 id="education-title">Education</h2>
              <ul>
                <li><GraduationCap size={24} aria-hidden="true" /><div><h3>BS Information Technology</h3><p>University of the Punjab, Lahore</p><p>Nov 2022 – Jun 2026</p></div></li>
              </ul>
            </section>
            <section aria-labelledby="certifications-title" data-reveal>
              <h2 id="certifications-title">Certifications</h2>
              <ul>
                {profile.certifications.map(([name, by]) => <li key={name}><Award size={24} aria-hidden="true" /><div><h3>{name}</h3>{by && <p>{by}</p>}</div></li>)}
              </ul>
            </section>
          </div>
        </div>

        <Contact wall={wall} heading={profile.contact} />
      </main>
      <footer className="end"><div className="wrap"><p>Shakoor Hussain, {profile.tab}</p><a href="#top">Back to top</a></div></footer>
    </>
  )
}

export default function App() {
  const [view, setView] = useState(viewFromUrl)
  const profile = profiles[view]

  useEffect(() => {
    const back = () => setView(viewFromUrl())
    addEventListener('popstate', back)
    return () => removeEventListener('popstate', back)
  }, [])

  useEffect(() => {
    document.title = profile ? `Shakoor Hussain, ${profile.tab} in Lahore` : 'Shakoor Hussain, AI and Security'
    const stops = [watchReveals(), followLight()]
    return () => stops.forEach((stop) => stop())
  }, [profile])

  const go = (id, from) => {
    if (id === view) return
    const change = () => {
      history.pushState(null, '', `?view=${id}`)
      flushSync(() => setView(id))
      scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main').focus({ preventScroll: true })
    }
    // The chosen room opens up to fill the screen, and the portrait moves to its place on the wall.
    if (!document.startViewTransition || reducedMotion()) return change()
    if (!view) from.style.viewTransitionName = 'room'
    document.startViewTransition(change).ready.catch(() => {})
  }

  return profile ? <Profile key={view} profile={profile} go={go} /> : <Choose go={go} />
}
