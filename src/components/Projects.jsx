import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowRight, ArrowUpRight, Lock, Plus, X } from 'lucide-react'
import { projectGroups, projects } from '../content'
import { reducedMotion } from '../motion'
import Art from './Art'

export default function Projects({ openRef }) {
  const [id, setId] = useState(projects[0].id)
  const dialog = useRef(null)
  const project = projects.find((p) => p.id === id)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  // The frame that was pressed grows into the case study.
  const open = (nextId, from) => {
    const show = () => {
      flushSync(() => setId(nextId))
      if (!dialog.current.open) dialog.current.showModal()
      dialog.current.scrollTop = 0
    }
    if (!document.startViewTransition || reducedMotion()) return show()
    const start = from ?? dialog.current
    start.style.viewTransitionName = 'case'
    const t = document.startViewTransition(() => {
      start.style.viewTransitionName = ''
      dialog.current.style.viewTransitionName = 'case'
      show()
    })
    t.ready.catch(() => {})
    t.finished.finally(() => { if (dialog.current) dialog.current.style.viewTransitionName = '' })
  }

  useEffect(() => { openRef.current = open })

  return (
    <section id="projects" className="wall gallery" aria-labelledby="projects-title">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2 id="projects-title">Projects</h2>
          <p>Seven products. Open a frame to see the problem and what I built.</p>
        </header>
        {projectGroups.map((g) => (
          <div className="group" key={g.title}>
            <header data-reveal><h3>{g.title}</h3><p>{g.note}</p></header>
            <ul>
              {projects.filter((p) => p.group === g.title).map((p, i) => (
                <li key={p.id} data-reveal="hang" style={{ '--i': i }}>
                  <button type="button" className="frame hung" aria-haspopup="dialog" onClick={(e) => open(p.id, e.currentTarget)}>
                    <span className="picture"><Art project={p} /></span>
                    <span className="label">
                      <strong>{p.name}</strong>
                      <span>{p.short}</span>
                      <Plus className="plus" size={22} aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <dialog ref={dialog} className="case" aria-labelledby="case-title" onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }}>
        <div className="case-body" key={id} data-in="">
          <button type="button" className="close" onClick={() => dialog.current.close()} aria-label="Close project"><X size={20} aria-hidden="true" /></button>
          <div className="picture"><Art project={project} /></div>
          <div>
            <h2 id="case-title">{project.name}</h2>
            <p className="kind">{project.kind}<br />{project.live ? '' : `${project.group}, `}{project.dates}</p>
            <h3>The problem</h3>
            <p>{project.problem}</p>
            <h3>What I built</h3>
            <p>{project.built}</p>
            <h3>Built with</h3>
            <p>{project.stack.join(', ')}</p>
            {!project.live && <p className="private"><Lock size={15} aria-hidden="true" /> {project.group === 'Liztek' ? 'Private company product' : 'No public demo'}</p>}
            <footer>
              {project.live && <a className="btn solid" href={project.live} target="_blank" rel="noopener noreferrer">Open live demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
              <button type="button" className="btn quiet" onClick={() => open(next.id)}>Next: {next.name} <ArrowRight size={17} aria-hidden="true" /></button>
            </footer>
          </div>
        </div>
      </dialog>
    </section>
  )
}
