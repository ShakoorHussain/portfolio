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
  ai: <>
    <R x="16" y="34" width="84" height="104" /><T x="58" y="162">Your data</T>
    {[58, 78, 98, 118].map((y, i) => <P key={y} d={`M30 ${y}h${[56, 44, 56, 32][i]}`} />)}
    <P d="M100 86H124M116 79L124 86L116 93" />
    <C cx="160" cy="86" r="34" className="draw hot" /><T x="160" y="91" className="hot-text">AI</T><T x="160" y="162">Understands</T>
    <P d="M194 86H220M212 79L220 86L212 93" />
    <R x="220" y="34" width="84" height="104" /><P d="M242 86L256 100L284 70" className="draw thick" /><T x="262" y="162">Does the work</T>
  </>,
  soc: <>
    {[34, 66, 98, 130].map((y, i) => <g key={y}><R x="16" y={y} width="150" height="22" rx="4" className={i === 2 ? 'draw hot' : 'draw'} /><C cx="30" cy={y + 11} r="3.5" className={i === 2 ? 'draw hot' : 'draw'} /><P d={`M44 ${y + 11}h${[92, 70, 104, 58][i]}`} className={i === 2 ? 'draw hot' : 'draw faint'} /></g>)}
    <T x="91" y="174">Alerts</T>
    <P d="M166 109H204M196 102L204 109L196 116" className="draw hot" />
    <P d="M254 62L294 76V108C294 130 278 144 254 152C230 144 214 130 214 108V76Z" /><P d="M238 106L250 118L272 94" className="draw hot thick" />
    <T x="254" y="174">Real threat</T>
  </>,
  brute: <>
    <R x="16" y="74" width="72" height="50" className="draw hot" /><T x="52" y="104" className="hot-text">Attacker</T>
    {[46, 72, 99, 126, 152].map((y) => <P key={y} d={`M88 99C112 99 118 ${y} 146 ${y}H168`} className="draw hot" />)}
    {[46, 72, 99, 126, 152].map((y) => <P key={y} d={`M174 ${y - 5}l10 10M184 ${y - 5}l-10 10`} />)}
    <R x="206" y="30" width="98" height="138" /><T x="255" y="96">Server</T><T x="255" y="114" className="small">login failed</T>
  </>,
  fim: <>
    <P d="M28 36H88L112 60V164H28Z" /><P d="M88 36V60H112" />
    {[84, 124, 144].map((y) => <P key={y} d={`M42 ${y}h54`} />)}<P d="M42 104h54" className="draw hot thick" />
    <P d="M124 104H164M156 97L164 104L156 111" className="draw hot" />
    <R x="176" y="36" width="128" height="128" />
    {[['User', 70], ['Time', 105], ['Action', 140]].map(([t, y]) => <g key={t}><text x="190" y={y}>{t}</text><P d={`M236 ${y - 4}h54`} className="draw hot" /></g>)}
  </>,
  intel: <>
    <R x="16" y="76" width="76" height="48" className="draw hot" /><T x="54" y="105" className="hot-text">IP or file</T>
    <P d="M92 100C108 100 106 56 124 56" /><P d="M92 100C108 100 106 144 124 144" />
    <R x="124" y="34" width="84" height="44" /><T x="166" y="61">VirusTotal</T>
    <R x="124" y="122" width="84" height="44" /><T x="166" y="149">AbuseIPDB</T>
    <P d="M208 56C226 56 222 100 238 100" /><P d="M208 144C226 144 222 100 238 100" />
    <R x="238" y="76" width="66" height="48" /><T x="271" y="105">Verdict</T>
  </>,
  sysmon: <>
    <R x="20" y="24" width="112" height="36" /><T x="76" y="47">Parent process</T>
    <P d="M44 60V100H76" /><R x="76" y="82" width="112" height="36" className="draw hot" /><T x="132" y="105" className="hot-text">PowerShell</T>
    <P d="M100 118V158H136" className="draw hot" /><R x="136" y="140" width="112" height="36" /><T x="192" y="163">What it ran</T>
    <C cx="248" cy="78" r="26" /><P d="M267 97L294 124" className="draw thick" />
  </>,
  ids: <>
    <R x="132" y="24" width="56" height="140" /><T x="160" y="98">Firewall</T>
    {[46, 126].map((y) => <P key={y} d={`M20 ${y}H132M188 ${y}H290M282 ${y - 7}L290 ${y}L282 ${y + 7}`} />)}
    {[72, 146].map((y) => <P key={y} d={`M20 ${y}H112M106 ${y - 6}l12 12M118 ${y - 6}l-12 12`} className="draw hot" />)}
    <T x="66" y="184" className="hot-text">Blocked</T><T x="244" y="184">Allowed</T>
  </>,
  soar: <>
    <R x="16" y="76" width="72" height="48" className="draw hot" /><T x="52" y="105" className="hot-text">Alert</T>
    <P d="M88 100H118M110 93L118 100L110 107" />
    <R x="118" y="66" width="76" height="68" /><T x="156" y="97">n8n</T><T x="156" y="114" className="small">workflow</T>
    <P d="M194 100C214 100 206 50 228 50" /><P d="M194 100H228" /><P d="M194 100C214 100 206 150 228 150" />
    {[['Email', 50], ['Slack', 100], ['Escalate', 150]].map(([t, y]) => <g key={t}><R x="228" y={y - 18} width="76" height="36" /><T x="266" y={y + 4}>{t}</T></g>)}
  </>,
}

export default function Art({ project }) {
  return project.image
    ? <img src={project.image} alt={`${project.name} home page`} width="1040" height="650" loading="lazy" />
    : <svg className="art" viewBox="0 0 320 200" aria-hidden="true">{art[project.id]}</svg>
}
