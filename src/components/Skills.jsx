import { useState } from 'react'

export default function Skills({ profile, onOpen }) {
  const { jobs, skills, work, firstSkill } = profile
  const [picked, setPicked] = useState(firstSkill)
  const usedIn = (skill) => ({
    jobs: jobs.filter((j) => j.uses.includes(skill)),
    items: work.items.filter((p) => p.stack.includes(skill) || p.also.includes(skill)),
  })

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
                        {u.jobs.length + u.items.length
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
                      {found.items.map((p) => <button key={p.id} type="button" onClick={() => onOpen(p.id)}>{p.name}</button>)}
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
