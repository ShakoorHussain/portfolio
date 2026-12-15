// Every fact here comes from the resume. Keep titles and dates identical to it.

export const links = {
  email: 'shakoorhussain395@gmail.com',
  phone: '+92 327 4289189',
  linkedin: 'https://www.linkedin.com/in/shakoor-hussain-4a7243317/',
  github: 'https://github.com/ShakoorHussain',
}

export const approach = [
  ['Understand the problem', 'I ask who has the problem, how they handle it today and what it costs them.'],
  ['Learn the domain', 'I learn the rules and language of the field, so I build for how it really works.'],
  ['Map the workflow', 'I follow the work from start to finish and find the step where a feature helps most.'],
  ['Build what is worth it', 'I build features that save time, lower risk or improve a decision. If one adds no value, I leave it out.'],
]

export const jobs = [
  {
    title: 'AI Engineer',
    dates: 'Sep 2026 – Present',
    company: 'Liztek',
    points: [
      'Build AI features for three enterprise products: CompliVerse, CAIVA and Aevea, from backend APIs to user screens.',
      'Built an LLM gateway that connects OpenAI, Anthropic and Azure OpenAI through one API, with provider fallback, caching, budgets, rate limits and protection of personal data.',
      'Developed AI agent controls with an MCP tool registry, tool-call rules and human approval for sensitive actions.',
      'Built an LLM evaluation module that scores AI answers, compares models and runs tests from CI.',
      'Added hybrid document search that combines keyword search with embeddings to find documents by meaning.',
    ],
    uses: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'OpenAI', 'Anthropic Claude', 'Azure OpenAI', 'LLMs', 'AI Agents', 'Model Context Protocol (MCP)', 'LLM Evaluation', 'Hybrid Search', 'Embeddings'],
  },
  {
    title: 'AI and Full Stack Developer (3-Month Contract)',
    dates: 'May 2026 – Jul 2026',
    company: 'Recurso Lab, Lahore, Pakistan',
    points: [
      'Built InterviewIQ (Django, React), a voice-based mock interview platform using Deepgram for speech-to-text and voice replies, with scored and explained answers.',
      'Built BugSentinel AI (Django, React), which scans source code and logs to flag, classify and explain bugs.',
    ],
    uses: [],
  },
  {
    title: 'MERN Stack Developer Intern',
    dates: 'Jul 2025 – Aug 2025',
    company: 'NETSOL Technologies, Lahore, Pakistan',
    points: [
      'Built REST APIs for internal applications and connected them to frontend modules used by the internal team.',
      'Worked with senior engineers on backend architecture and database design in a production codebase.',
    ],
    uses: ['REST APIs'],
  },
]

export const projectGroups = [
  { title: 'Liztek', note: 'Private company products, so there is no public demo or code.' },
  { title: 'Live demos', note: 'Open to anyone. Try them yourself.' },
  { title: 'Recurso Lab', note: 'Built during my contract there.' },
]

export const projects = [
  {
    id: 'compliverse',
    group: 'Liztek',
    name: 'CompliVerse',
    kind: 'Enterprise GRC platform',
    dates: '2026',
    short: 'Policies, risks, controls, audits and evidence, managed in one place.',
    problem: 'Governance, risk and compliance work spreads across policies, risks, controls, audits and evidence. Teams need one place to manage all of it.',
    built: 'I extended its AI governance module with EU AI Act risk classification and AI vendor assessment.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js'],
    also: ['EU AI Act', 'AI Risk Assessment', 'GRC'],
  },
  {
    id: 'caiva',
    group: 'Liztek',
    name: 'CAIVA',
    kind: 'Cybersecurity and IT operations platform',
    dates: '2026',
    short: 'Assets, vulnerabilities and help desk, with automated workflows.',
    problem: 'IT and security teams repeat the same steps across assets, vulnerabilities and help desk. Workflow automation lets them set those steps up once.',
    built: 'I built its workflow automation engine, now in production, with a visual builder, 50+ triggers and 235 ready-made templates.',
    stack: ['Python', 'FastAPI', 'Celery', 'Next.js'],
    also: [],
  },
  {
    id: 'aevea',
    group: 'Liztek',
    name: 'Aevea',
    kind: 'AI governance platform',
    dates: '2026',
    short: "Registers and governs an organization's AI systems.",
    problem: 'An organization cannot govern AI systems it does not know about. First it has to find them.',
    built: 'I built AI discovery, which scans company networks for AI services and sends findings for review.',
    stack: ['React.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis'],
    also: [],
  },
  {
    id: 'unidocai',
    group: 'Live demos',
    name: 'UniDocAI',
    kind: 'AI SaaS for university documents',
    dates: '2026',
    short: 'Turns PDFs into formatted university documents.',
    problem: 'Students write project documents such as an SRS, proposal or SDS, and universities use different formats.',
    built: 'I built an AI SaaS that turns PDFs into formatted documents (SRS, proposal, SDS) for 10+ Pakistani universities.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Groq (LLaMA 3.3 70B)'],
    also: ['Groq', 'LLMs'],
    live: 'https://uni-doc-ai.vercel.app/',
    image: '/unidocai.webp',
  },
  {
    id: 'lookify',
    group: 'Live demos',
    name: 'Lookify',
    kind: 'Fashion e-commerce, final year project',
    dates: '2025 – 2026',
    short: 'An online fashion store with virtual try-on.',
    problem: 'Shoppers cannot see how clothes will look on them before they buy online.',
    built: 'I built a fashion e-commerce platform with Vertex AI virtual try-on, Stripe payments and customer, seller and admin roles.',
    stack: ['React.js', 'Node.js', 'MongoDB', 'Vertex AI', 'Stripe'],
    also: [],
    live: 'https://lookify-7cn5.vercel.app/',
    image: '/lookify.webp',
  },
  {
    id: 'interviewiq',
    group: 'Recurso Lab',
    name: 'InterviewIQ',
    kind: 'Voice-based mock interviews',
    dates: '2026',
    short: 'Practice an interview out loud and get scored, explained answers.',
    problem: 'Interviews are spoken, so practicing them in writing only goes so far.',
    built: 'I built a voice-based mock interview platform using Deepgram for speech-to-text and voice replies, with scored and explained answers.',
    stack: ['Django', 'React.js', 'Deepgram'],
    also: [],
  },
  {
    id: 'bugsentinel',
    group: 'Recurso Lab',
    name: 'BugSentinel AI',
    kind: 'Bug detection for code and logs',
    dates: '2026',
    short: 'Flags, classifies and explains bugs in code and logs.',
    problem: 'Finding a bug means reading through source code and logs, then working out what went wrong.',
    built: 'I built a tool that scans source code and logs to flag, classify and explain bugs.',
    stack: ['Django', 'React.js'],
    also: [],
  },
]

export const topics = [
  {
    id: 'gateway',
    name: 'LLM gateways',
    line: 'One door to every AI provider.',
    why: 'An app that talks to one AI provider stops when that provider stops. A gateway sits in between, so it can switch providers, reuse answers, control spending and hide personal data.',
    built: 'At Liztek I built one that connects OpenAI, Anthropic and Azure OpenAI through one API, with fallback, caching, budgets and rate limits.',
  },
  {
    id: 'agents',
    name: 'AI agents with MCP',
    line: 'AI that can act, with limits.',
    why: 'An agent can use tools, not just write text. The Model Context Protocol gives it a standard way to reach them, and rules decide which ones it may use.',
    built: 'I developed agent controls with an MCP tool registry, tool-call rules and human approval for sensitive actions.',
  },
  {
    id: 'evaluation',
    name: 'LLM evaluation',
    line: 'Testing answers the way you test code.',
    why: 'A change to a prompt or a model can quietly make answers worse. Scoring them on every change shows it early.',
    built: 'I built an evaluation module that scores AI answers, compares models and runs tests from CI.',
  },
  {
    id: 'search',
    name: 'Hybrid search',
    line: 'Finds the words and the meaning.',
    why: 'Keyword search misses a document that uses different words. Embeddings find similar meaning but can miss an exact term. Together they cover both.',
    built: 'I added hybrid document search that combines keyword search with embeddings.',
  },
  {
    id: 'automation',
    name: 'Workflow automation',
    line: 'When this happens, do that.',
    why: 'A trigger starts a set of steps, so routine work runs the same way every time without someone pushing it along.',
    built: 'I built the workflow engine in CAIVA, now in production, with a visual builder, 50+ triggers and 235 ready-made templates.',
  },
]

export const skills = [
  ['Generative AI', ['LLMs', 'RAG', 'AI Agents', 'LangChain', 'LangGraph', 'Model Context Protocol (MCP)', 'Function Calling', 'Prompt Engineering']],
  ['LLM Engineering', ['LLM Evaluation', 'Guardrails', 'Observability', 'Embeddings', 'Vector Databases', 'Hybrid Search', 'Fine-Tuning']],
  ['Models and APIs', ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Vertex AI', 'Groq', 'Azure OpenAI', 'Hugging Face', 'Deepgram']],
  ['Languages and Backend', ['Python', 'JavaScript', 'TypeScript', 'SQL', 'FastAPI', 'Django', 'Node.js', 'Express.js', 'REST APIs', 'Celery']],
  ['Frontend and Databases', ['React.js', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis']],
  ['Cloud and Tools', ['Docker', 'AWS (Lambda, S3, EC2)', 'GitHub Actions (CI/CD)', 'Git', 'Railway', 'Vercel', 'n8n', 'Scikit-learn']],
  ['AI Governance', ['EU AI Act', 'ISO 42001', 'AI Risk Assessment', 'Responsible AI', 'GRC']],
]

export const certifications = [
  ['Generative AI Bootcamp (6-Month AI/ML Certificate)', 'NETSOL Technologies'],
  ['Google Cybersecurity Professional Certificate'],
  ['Google SQL Certificate'],
]
