/**
 * What I can do, each with the place where I did it. Nothing goes in here without a project behind it:
 * every line should survive "show me" in an interview.
 */
export const roles = [
  { id: 'agents', label: 'Agentic AI' },
  { id: 'python', label: 'Python and automation' },
  { id: 'fullstack', label: 'Full stack' },
  { id: 'frontend', label: 'Front end' },
  { id: 'qa', label: 'Testing and QA' },
] as const
export type RoleId = (typeof roles)[number]['id']

export type Proof = { skill: string; did: string; where: { label: string; href: string }; tools: string[]; roles: RoleId[] }

const shaloom = { label: 'shaloom', href: '/projects/shaloom' }
const ask = { label: 'Ask My Work', href: '/projects/ask-my-work' }
const source = { label: 'Source IT', href: '/projects/source-it' }
const stock = { label: 'Stock Automater', href: '/projects/stock-automater' }
const hoop = { label: 'Hoop Master', href: '/projects/hoop-master' }
const motion = { label: 'Motion Graphics API', href: '/projects/motion-graphics-api' }

export const proof: Proof[] = [
  { skill: 'Multi-agent systems', did: 'Director, builder, researcher and checker agents that make one film together, each with its own brief, tools and context.', where: shaloom, tools: ['Claude Agent SDK', 'Node.js'], roles: ['agents', 'python'] },
  { skill: 'Tool use and MCP', did: 'Tools that let agents run an app: start steps, read state, render frames, look at the result. A separate MCP server gives any assistant my YouTube channel analyzer.', where: shaloom, tools: ['MCP', 'Python', 'Zod'], roles: ['agents'] },
  { skill: 'Retrieval (RAG) and vector databases', did: 'A question-answering agent over my own project notes: hybrid search in Qdrant, reranking, a LangGraph loop that rewrites a weak question, and answers with sources.', where: ask, tools: ['Qdrant', 'LangGraph', 'FastAPI', 'fastembed'], roles: ['agents', 'python'] },
  { skill: 'Embeddings and similarity search', did: 'Finds the right second in hours of footage. Shots become SigLIP 2 vectors, the closest go to a vision model, and only a clip that passes is cut.', where: stock, tools: ['SigLIP 2', 'PyTorch', 'Qwen3-VL'], roles: ['agents', 'python'] },
  { skill: 'Agent evaluation', did: 'A second agent that never saw the work reviews each film against a list of faults, and its findings become rules for the next build. Retrieval is measured with a fixed question set.', where: shaloom, tools: ['Eval sets', 'Vision review'], roles: ['agents', 'qa'] },
  { skill: 'Context and cost control', did: 'A token budget for every phase, a clean conversation between phases, and a shared render queue, so a long job ends on time and inside its limit.', where: shaloom, tools: ['Budgets', 'Queues'], roles: ['agents', 'python'] },
  { skill: 'Python services', did: 'Footage search as an API: five sources behind one response shape, a queue, duplicates removed across libraries, and only the bytes needed to judge a file are downloaded.', where: source, tools: ['Python', 'HTTP API', 'AWS'], roles: ['python', 'fullstack'] },
  { skill: 'Workflow automation', did: 'Script to finished film with no manual step in between, and a stop wherever a person should decide.', where: { label: 'MotionGen AI', href: '/projects/motiongen-ai' }, tools: ['Python', 'Remotion', 'WhisperX'], roles: ['python', 'agents'] },
  { skill: 'Computer vision', did: 'Pose tracking on practice videos that scores a player’s form and draws the correction, as its own service.', where: hoop, tools: ['MediaPipe', 'OpenCV', 'Flask'], roles: ['python', 'fullstack'] },
  { skill: 'Web applications', did: 'shaloom’s own web studio: a React front end on a Node server, live over WebSocket, with an editor, a timeline and agent chats.', where: shaloom, tools: ['React 19', 'TypeScript', 'Node.js', 'SQLite'], roles: ['fullstack', 'frontend'] },
  { skill: 'Interface and motion', did: 'More than 80 tested motion components, and this page: 5,184 blocks moved by one shader.', where: motion, tools: ['React', 'Remotion', 'three.js', 'GLSL'], roles: ['frontend', 'fullstack'] },
  { skill: 'API and front end together', did: 'A FastAPI service with a Next.js page on top. Each scene appears live as its footage is found, with scores and the reason it was picked.', where: stock, tools: ['FastAPI', 'Next.js', 'Server-sent events'], roles: ['fullstack', 'frontend', 'python'] },
  { skill: 'Automated tests', did: 'More than 300 tests around the footage pipeline, with linting and type checks. The matching thresholds are set from clips a person labelled good or bad.', where: stock, tools: ['pytest', 'ruff', 'mypy'], roles: ['qa', 'python'] },
  { skill: 'Checks on what users see', did: 'Programs that look at rendered frames for overlaps, frozen or black pictures, sliding feet and labels in the wrong place, and stop the export when they find one.', where: shaloom, tools: ['FFmpeg', 'Playwright', 'Vision models'], roles: ['qa', 'frontend'] },
]
