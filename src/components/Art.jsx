// Line drawings of what each product does. Strokes draw themselves when the frame comes into view.
const T = ({ x, y, children, ...p }) => <text x={x} y={y} textAnchor="middle" {...p}>{children}</text>
const P = (p) => <path pathLength="1" className="draw" {...p} />
const R = (p) => <rect pathLength="1" className="draw" rx="6" {...p} />
const C = (p) => <circle pathLength="1" className="draw" {...p} />

const wave = [14, 30, 52, 24, 66, 40, 78, 34, 58, 20, 44, 16]

const art = {
  compliverse: <>
    <R x="16" y="18" width="288" height="164" rx="12" />
    {[['Policies', 30, 36], ['Risks', 120, 36], ['Controls', 210, 36], ['Audits', 30, 92], ['Evidence', 120, 92]].map(([t, x, y]) => (
      <g key={t}><R x={x} y={y} width="80" height="42" /><T x={x + 40} y={y + 26}>{t}</T></g>
    ))}
    <R x="210" y="92" width="80" height="42" className="draw hot" /><T x="250" y="118" className="hot-text">AI risk</T>
    <T x="160" y="163" className="small">All in one place</T>
  </>,
  caiva: <>
    <R x="16" y="78" width="72" height="44" className="draw hot" /><T x="52" y="105" className="hot-text">Trigger</T>
    <P d="M88 100H116" />
    <P d="M154 62L192 100L154 138L116 100Z" /><T x="154" y="105">Check</T>
    <P d="M154 62V44H208" /><P d="M154 138V156H208" />
    <R x="208" y="22" width="96" height="44" /><T x="256" y="49">Open a ticket</T>
    <R x="208" y="134" width="96" height="44" /><T x="256" y="161">Alert a team</T>
  </>,
  aevea: <>
    {[[70, 44, 0], [34, 100, 1], [70, 156, 0], [134, 60, 1], [134, 140, 0]].map(([x, y, hot]) => (
      <g key={`${x} ${y}`}><P d={`M88 100L${x} ${y}`} className="draw faint" /><C cx={x} cy={y} r="16" className={hot ? 'draw hot node' : 'draw node'} />{hot ? <T x={x} y={y + 4} className="hot-text">AI</T> : null}</g>
    ))}
    <C cx="88" cy="100" r="7" className="draw node" />
    <P d="M160 100H190M182 93L190 100L182 107" />
    <R x="202" y="38" width="102" height="124" /><T x="253" y="62">For review</T>
    {[82, 116].map((y) => <g key={y}><R x="214" y={y} width="16" height="16" rx="3" className="draw hot" /><P d={`M240 ${y + 8}H290`} /></g>)}
  </>,
  interviewiq: <>
    {wave.map((h, i) => <P key={i} d={`M${24 + i * 12} ${94 - h / 2}V${94 + h / 2}`} className={i % 3 === 1 ? 'draw hot thick' : 'draw thick'} />)}
    <T x="90" y="172">Your answer</T>
    <P d="M172 94H194M186 87L194 94L186 101" />
    <R x="206" y="38" width="98" height="112" /><T x="255" y="62" className="hot-text">Score</T>
    {[[80, 70], [100, 52], [120, 62]].map(([y, w]) => <P key={y} d={`M220 ${y}h${w}`} />)}
    <T x="255" y="172">Explained</T>
  </>,
  bugsentinel: <>
    <R x="18" y="24" width="172" height="152" />
    {[[48, 34, 90], [68, 48, 110], [108, 48, 84], [128, 34, 120], [148, 34, 60]].map(([y, x, w]) => <P key={y} d={`M${x} ${y}h${w}`} />)}
    <P d="M48 88h116" className="draw hot thick" />
    <P d="M172 88H206" className="draw hot" />
    <R x="206" y="58" width="98" height="60" className="draw hot node" /><T x="255" y="84" className="hot-text">Bug found</T><T x="255" y="102" className="small">and explained</T>
  </>,
}

export default function Art({ project }) {
  return project.image
    ? <img src={project.image} alt={`${project.name} home page`} width="1040" height="650" loading="lazy" />
    : <svg className="art" viewBox="0 0 320 200" aria-hidden="true">{art[project.id]}</svg>
}
