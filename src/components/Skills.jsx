import { useState } from 'react'
import { jobs, projects, skills } from '../content'

const usedIn = (skill) => ({
  jobs: jobs.filter((j) => j.uses.includes(skill)),
  projects: projects.filter((p) => p.stack.includes(skill) || p.also.includes(skill)),
})

export default function Skills({ onOpen }) {
  const [picked, setPicked] = useState('AI Agents')
  return (
    <section id="skills" className="wrap skills" aria-labelledby="skills-title">
      <header className="head" data-reveal>
        <h2 id="skills-title">Skills</h2>
        <p>Press an outlined skill to see where I used it.</p>
      </header>
      <dl>
        {skills.map(([group, items]) => {
          const found = items.includes(picked) && usedIn(picked)
          return (
            <div key={group} data-reveal>
              <dt>{group}</dt>
              <dd>
                <ul>
                  {items.map((s) => {
                    const u = usedIn(s)
                    return (
                      <li key={s}>
                        {u.jobs.length + u.projects.length
                          ? <button type="button" aria-pressed={picked === s} onClick={() => setPicked(picked === s ? null : s)}>{s}</button>
                          : <span>{s}</span>}
                      </li>
                    )
                  })}
                </ul>
                <div role="status">
                  {found && (
                    <p className="found" key={picked}>
                      <span>Used in</span>
                      {found.jobs.map((j) => <a key={j.company} href="#work">{j.title}, {j.company.split(',')[0]}</a>)}
                      {found.projects.map((p) => <button key={p.id} type="button" onClick={() => onOpen(p.id)}>{p.name}</button>)}
                    </p>
                  )}
                </div>
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
