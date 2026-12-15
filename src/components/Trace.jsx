import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Check, Minus, RotateCcw, X } from 'lucide-react'
import { reducedMotion } from '../motion'

// A small simulation. Nothing here calls a model or describes a real company's system.
const HUMAN = 3
const DONE = 5

const steps = [
  { name: 'Find the facts', tech: 'Hybrid search', topic: 'search', idle: 'Looks in the right documents' },
  { name: 'Protect private data', tech: 'LLM gateway', topic: 'gateway', idle: 'Hides personal data, picks a provider' },
  { name: 'Choose a tool', tech: 'AI agent', topic: 'agents', idle: 'Only if the rules allow it' },
  { name: 'Ask a person', tech: 'Human approval', topic: 'agents', idle: 'Before any sensitive action' },
  { name: 'Check the answer', tech: 'LLM evaluation', topic: 'evaluation', idle: 'Compares it with the facts' },
]

const requests = {
  email: {
    label: 'Email the audit date to sara@example.com',
    asks: true,
    results: ['Found the audit schedule', 'Hid the email address', 'Wants to use the email tool'],
  },
  policy: {
    label: 'What does our password policy say?',
    results: ['Found the password policy', 'No personal data', 'No tool needed', 'Nothing to approve', 'Answer matches the document'],
    skips: [2, HUMAN],
    end: 'Answered from the password policy.',
  },
  remove: {
    label: 'Delete all old user accounts',
    results: ['Found the account rules', 'No personal data', 'Blocked: this tool is not allowed', 'Not reached', 'Correct: the request was refused'],
    skips: [HUMAN],
    blocks: [2],
    end: 'Refused. Nothing was deleted.',
  },
}

const fresh = (id, down) => ({ id, down, at: 0, approved: null })

function outcome(run, i) {
  const r = requests[run.id]
  if (r.asks && i === HUMAN) return run.approved ? ['ok', 'You approved it'] : ['block', 'You rejected it']
  if (r.asks && i === 4) return ['ok', run.approved ? 'Date matches the schedule' : 'Correct: nothing was sent']
  const state = r.blocks?.includes(i) ? 'block' : r.skips?.includes(i) ? 'skip' : 'ok'
  const provider = run.down ? '. OpenAI is down, so it uses Anthropic' : '. Uses OpenAI'
  return [state, r.results[i] + (i === 1 ? provider : '')]
}

export default function Trace({ onTopic }) {
  const [run, setRun] = useState(() => ({ ...fresh('email', false), at: reducedMotion() ? HUMAN : 0 }))
  const foot = useRef(null)
  const request = requests[run.id]
  const waiting = run.at === HUMAN && request.asks && run.approved === null

  useEffect(() => {
    if (waiting || run.at >= DONE) return
    const t = setTimeout(() => setRun((r) => ({ ...r, at: r.at + 1 })), 900)
    return () => clearTimeout(t)
  }, [run, waiting])

  // These buttons disappear when pressed, so focus moves to the panel that held them.
  const decide = (approved) => {
    setRun((r) => ({ ...r, approved, at: HUMAN + 1 }))
    foot.current.focus()
  }
  const again = () => {
    setRun(fresh(run.id, run.down))
    foot.current.focus()
  }

  const end = request.end ?? (run.approved ? 'Email sent, because you approved it.' : 'Not sent, because you said no.')

  return (
    <section className="trace hung" aria-labelledby="trace-title">
      <h2 id="trace-title">See how I keep AI safe</h2>
      <p className="trace-note">A worked example. Pick a request and follow it from question to safe answer.</p>

      <fieldset className="asks">
        <legend className="sr-only">Choose a request</legend>
        {Object.entries(requests).map(([id, r]) => (
          <label key={id}>
            <input type="radio" name="request" checked={run.id === id} onChange={() => setRun(fresh(id, run.down))} />
            <span>{r.label}</span>
          </label>
        ))}
      </fieldset>

      <ol className="rail" style={{ '--p': Math.min(run.at, 4) / 4 }}>
        {steps.map((s, i) => {
          const done = i < run.at
          const active = i === run.at
          const [result, text] = done ? outcome(run, i) : [active ? 'active' : 'idle', active && waiting ? 'Waiting for you' : s.idle]
          return (
            <li key={s.name} data-state={result}>
              <span className="dot" aria-hidden="true">
                {result === 'ok' && <Check size={14} strokeWidth={3} />}
                {result === 'skip' && <Minus size={14} strokeWidth={3} />}
                {result === 'block' && <X size={14} strokeWidth={3} />}
              </span>
              <button type="button" className="step" onClick={() => onTopic(s.topic)} aria-label={`${s.name}, ${s.tech}: read how it works`}>
                <span>{s.name}<ArrowDown size={13} aria-hidden="true" /></span>
                <small>{s.tech}</small>
              </button>
              <span className="result" key={text}>{text}</span>
            </li>
          )
        })}
      </ol>

      <div className="verdict" data-waiting={waiting || undefined} ref={foot} tabIndex={-1} role="status">
        {waiting ? <>
          <p>The agent wants to send an email. Allow it?</p>
          <div>
            <button type="button" className="btn yes" onClick={() => decide(true)}>Approve</button>
            <button type="button" className="btn no" onClick={() => decide(false)}>Reject</button>
          </div>
        </> : run.at >= DONE ? <>
          <p>{end}</p>
          <button type="button" className="btn quiet" onClick={again}><RotateCcw size={15} aria-hidden="true" /> Run again</button>
        </> : <p>Working through the steps…</p>}
      </div>

      <div className="trace-foot">
        <label className="switch">
          <input type="checkbox" role="switch" checked={run.down} onChange={(e) => setRun(fresh(run.id, e.target.checked))} />
          <span>Pretend OpenAI is down</span>
        </label>
      </div>
    </section>
  )
}
