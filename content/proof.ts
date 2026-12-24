/**
 * What I can do, each with the place where I did it. Nothing goes in here without a project behind it:
 * every line should survive "show me" in an interview.
 */
export const roles = [
  { id: 'agents', label: 'Agentic AI' },
  { id: 'python', label: 'Python and automation' },
  { id: 'data', label: 'Data analysis' },
  { id: 'fullstack', label: 'Full stack' },
  { id: 'frontend', label: 'Front end' },
  { id: 'qa', label: 'Testing and QA' },
] as const
export type RoleId = (typeof roles)[number]['id']

export type Proof = { skill: string; did: string; where: { label: string; href: string }; tools: string[]; roles: RoleId[] }

const shaloom = { label: 'shaloom', href: '/projects/shaloom' }
const source = { label: 'Source IT', href: '/projects/source-it' }
const hoop = { label: 'Hoop Master', href: '/projects/hoop-master' }
const motion = { label: 'Motion Graphics API', href: '/projects/motion-graphics-api' }

const channels = { label: 'YouTube Channel Analyzer', href: '/projects/youtube-channel-analyzer' }

export const proof: Proof[] = [
  { skill: 'Data analysis', did: 'Compared 1,697 videos from 33 YouTube channels, each with its own channel, to see what the most watched ones share. In a typical channel a tenth of the videos bring in 45% of the views, and none of the usual title tricks made a clear difference.', where: channels, tools: ['Python', 'pandas', 'NumPy', 'Matplotlib'], roles: ['data', 'python'] },
  { skill: 'SQL', did: 'Every AI run in shaloom is saved with its tokens and cost. Queries group that by step, model, project and day, and the budget for each step comes from those numbers. The channel study uses window functions for its medians.', where: shaloom, tools: ['SQLite', 'Window functions'], roles: ['data', 'fullstack'] },
  { skill: 'Collecting and cleaning data', did: 'Collects the titles, views and lengths of a whole channel and the transcripts of its top videos, checks for missing values and duplicates, and writes a report that compares channels side by side.', where: channels, tools: ['Python', 'FastAPI', 'JSON', 'CSV'], roles: ['data', 'python'] },
  { skill: 'Decisions from measurements', did: 'The cut-off that accepts or rejects a clip was not guessed. A person marks real results good or bad, and precision and recall at every setting show which one to use.', where: source, tools: ['NumPy', 'Precision and recall'], roles: ['data', 'qa'] },
  { skill: 'Multi-agent systems', did: 'Director, builder, researcher and checker agents that make one film together, each with its own brief, tools and context.', where: shaloom, tools: ['Claude Agent SDK', 'Node.js'], roles: ['agents', 'python'] },
  { skill: 'Tool use and MCP', did: 'Tools that let agents run an app: start steps, read state, render frames, look at the result. A separate MCP server gives any assistant my YouTube channel analyzer.', where: shaloom, tools: ['MCP', 'Python', 'Zod'], roles: ['agents'] },
  { skill: 'Retrieval (RAG) and vector databases', did: 'Before an agent builds a scene, it searches a library of over 1,100 reusable models, sounds and lessons, by words and by meaning. The best matches go into its prompt. The model that makes the vectors runs on the computer, so a search costs nothing.', where: shaloom, tools: ['sqlite-vec', 'BGE embeddings', 'transformers.js', 'BM25'], roles: ['agents', 'fullstack'] },
  { skill: 'Embeddings and similarity search', did: 'Finds the right second in hours of footage. Shots become SigLIP 2 vectors, the closest go to a vision model, and only a clip that passes is cut.', where: source, tools: ['SigLIP 2', 'PyTorch', 'Qwen3-VL'], roles: ['agents', 'python'] },
  { skill: 'Agent evaluation', did: 'A second agent that never saw the work reviews each film against a list of faults, and its findings become rules for the next build. The library search is measured with a fixed set of questions.', where: shaloom, tools: ['Eval sets', 'Vision review'], roles: ['agents', 'qa'] },
  { skill: 'Context and cost control', did: 'A token budget for every phase, a clean conversation between phases, and a shared render queue, so a long job ends on time and inside its limit.', where: shaloom, tools: ['Budgets', 'Queues'], roles: ['agents', 'python'] },
  { skill: 'Python services', did: 'Footage search as an API: five sources behind one response shape, a queue, duplicates removed across libraries, and only the bytes needed to judge a file are downloaded.', where: source, tools: ['Python', 'HTTP API', 'AWS'], roles: ['python', 'fullstack'] },
  { skill: 'Workflow automation', did: 'Script to finished film with no manual step in between, and a stop wherever a person should decide.', where: { label: 'MotionGen AI', href: '/projects/motiongen-ai' }, tools: ['Python', 'Remotion', 'WhisperX'], roles: ['python', 'agents'] },
  { skill: 'Computer vision', did: 'Pose tracking on practice videos that scores a player’s form and draws the correction, as its own service.', where: hoop, tools: ['MediaPipe', 'OpenCV', 'Flask'], roles: ['python', 'fullstack'] },
  { skill: 'Desktop and web applications', did: 'shaloom is an Electron app: a React front end on a local Node server, live over WebSocket, with an editor, a timeline and agent chats.', where: shaloom, tools: ['Electron', 'React 19', 'TypeScript', 'Node.js', 'SQLite'], roles: ['fullstack', 'frontend'] },
  { skill: 'Interface and motion', did: 'More than 80 tested motion components, and this page: 5,184 blocks moved by one shader.', where: motion, tools: ['React', 'Remotion', 'three.js', 'GLSL'], roles: ['frontend', 'fullstack'] },
  { skill: 'API and front end together', did: 'A FastAPI service with a Next.js page on top. Each scene appears live as its footage is found, with scores and the reason it was picked.', where: source, tools: ['FastAPI', 'Next.js', 'Server-sent events'], roles: ['fullstack', 'frontend', 'python'] },
  { skill: 'Automated tests', did: 'More than 300 tests around the footage pipeline, with linting and type checks. The matching thresholds are set from clips a person labelled good or bad.', where: source, tools: ['pytest', 'ruff', 'mypy'], roles: ['qa', 'python'] },
  { skill: 'Checks on what users see', did: 'Programs that look at rendered frames for overlaps, frozen or black pictures, sliding feet and labels in the wrong place, and stop the export when they find one.', where: shaloom, tools: ['FFmpeg', 'Playwright', 'Vision models'], roles: ['qa', 'frontend'] },
]
