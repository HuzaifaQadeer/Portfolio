import type { Architecture, Project } from './types'

/**
 * The projects shown on the site, ordered by `order`.
 *
 * Each entry drives its card on the home page and its page at /projects/<slug>.
 * `status` is whether the build is finished; `hosting` is whether it is online.
 * Media files live in /public and are referenced by path.
 */

/** Projects with private code have a public overview: README, screenshots and decisions (made by ../showcase/build.mjs). */
export const overviewRepo = (slug: string) => `https://github.com/HuzaifaQadeer/${slug}-overview`

export const projects: Project[] = [
  {
    slug: 'shaloom',
    name: 'shaloom',
    tagline: 'A desktop studio where a team of AI agents takes a video from a title to a finished film.',
    role: 'I designed and built the desktop studio, the agent workflow and the film styles shown on this site.',
    period: 'Aug 2026 to present, first tried in mid 2025',
    status: 'active',
    hosting: 'not-hosted',
    flagship: true,
    order: 0,
    problem: [
      'A good documentary needs a script, a voice, pictures, maps, sound and many checks. One long prompt cannot do that, and a chain of fixed scripts cannot fix its own mistakes.',
      'shaloom gives each job to an agent with its own tools and brief, keeps the work in steps a person can see and redo, and checks the result by looking at the rendered frames.',
      'I first tried this idea in mid 2025, with Qwen models as the agents. The results were not good enough to use. In August 2026 I started building it as a real product, and when Claude Opus 5.5 came out the editing got much better.',
    ],
    approach: [],
    architecture: {
      summary: 'An Electron desktop app. Its React screens talk to a Node server on the same computer over HTTP and WebSocket. The server runs each agent as its own Claude session and gives it tools through MCP.',
      layers: [
        { title: 'Studio', subtitle: 'Electron, React 19, TypeScript, Tailwind CSS', items: ['Editor with preview and timeline', 'Agent chats that stream live', 'Script, style and thumbnail screens', 'Cost cards to approve paid work'] },
        { title: 'Server', subtitle: 'Node.js, SQLite, WebSocket', items: ['Steps with saved state, so a crash resumes', 'Render queue shared by all films', 'Memory guard for the whole app', 'One place for every paid call'] },
        { title: 'Agents', subtitle: 'Claude Agent SDK and MCP tools', highlight: true, items: ['Director plans and hands out steps', 'Builder writes scenes as code, with chapter builders', 'Researcher finds facts and sources', 'Checker looks at frames and reports faults', 'Sound designer mixes effects and music'] },
        { title: 'Library', subtitle: 'Embeddings, sqlite-vec, SQLite full-text search', items: ['Over 1,100 reusable models, sounds, recipes and lessons', 'Found by words and by meaning', 'The best matches go into the agent’s prompt', 'A finished film adds what it learned'] },
        { title: 'Drawing and sound', subtitle: 'three.js, canvas, Blender, FFmpeg', items: ['2D graphics, maps and 3D scenes', 'Voice timing for every word', 'Checks for frozen frames and sliding feet', 'Final mix and export'] },
      ],
    },
    stack: ['Electron', 'TypeScript', 'React 19', 'Node.js', 'Claude Agent SDK', 'MCP', 'SQLite', 'sqlite-vec', 'transformers.js', 'WebSocket', 'three.js', 'Blender', 'FFmpeg', 'Python'],
    metrics: [],
    media: [
      { kind: 'image', src: '/shaloom/editor.webp', alt: 'The shaloom editor with steps, preview, agent chat and timeline.', caption: 'The editor: steps on the left, the film in the middle, the agent on the right.' },
      { kind: 'image', src: '/shaloom/styles.webp', alt: 'The wall of film styles.', caption: 'The style picker. I made the battle, war desk, science and World War II styles.' },
      { kind: 'image', src: '/shaloom/library.webp', alt: 'The library screen.', caption: 'The library of footage, music and sounds the agents choose from.' },
      { kind: 'image', src: '/shaloom/home.webp', alt: 'The home screen.', caption: 'A new film starts from a title or a script.' },
    ],
    links: [],
    repo: 'private',
    repoNote: 'The code is private, and so are the skill files its agents work from.',
    decisions: [
      { choice: 'A desktop app', alternative: 'A hosted web app', rationale: 'Blender and three.js scenes render on the computer’s own graphics card, and large footage files stay on its disk. A hosted version would need rented graphics cards. The screens and the server are web technology, so a web version stays possible.' },
      { choice: 'Search by words and by meaning', alternative: 'Vector search alone', rationale: 'Agents mostly search with the exact keywords, where word search is stronger. A person asks in other words, where vectors are. In a small test of 28 such questions the combined search found the right entry 20 times and word search 14 times.' },
      { choice: 'Several agents with narrow jobs', alternative: 'One agent that does everything', rationale: 'A builder that also reviews its own scenes tends to approve them. A checker that never saw the plan finds faults the builder missed.' },
      { choice: 'Scenes written as code', alternative: 'Generated video clips', rationale: 'Code can be corrected: a wrong border or date is one line to change, and the next render is exact. There is also no fee for each second of film.' },
      { choice: 'A clean conversation for each phase', alternative: 'One conversation for the whole film', rationale: 'Long conversations get slow and expensive. Each phase starts from a short written summary and has its own token budget.' },
    ],
    constraints: [
      { limit: 'Agents can spend real money', mechanism: 'Paid actions stop at a card that shows the price. Nothing is bought until a person approves it.' },
      { limit: 'One laptop does the rendering', mechanism: 'A memory guard holds the whole app under a set limit, and all renders share one queue.' },
      { limit: 'A film can take hours', mechanism: 'Every step saves its result, so work continues from the last finished step after a crash or restart.' },
    ],
  },
  {
    slug: 'motiongen-ai',
    name: 'MotionGen AI',
    tagline: 'Script in, finished video out, with a scene review step before the final stitch.',
    role: 'Solo — architecture, pipeline, rendering',
    status: 'finished',
    hosting: 'not-hosted',
    flagship: true,
    order: 1,
    problem: [
      'Making one video by hand took about a day of sourcing footage and several more hours of cutting, timing and motion work.',
      'MotionGen AI automates the span between a finished script and a finished render.',
    ],
    approach: [
      'Takes a script and builds a storyboard from it — scenes, beats, and what each beat needs on screen.',
      'Generates the voiceover first, then aligns scene and shot timings to that audio.',
      'Calls Source IT for stock and b-roll, so acquisition is a dependency with its own API.',
      'Composes each scene through the Motion Graphics API — typography, transitions, camera movement.',
      'I review the rendered scenes and can regenerate any single one before the final stitch.',
      'Thumbnail generation and voiceover generation are usable on their own, outside the pipeline.',
    ],
    architecture: {
      summary:
        'Four stages, each ending in something reviewable. Scenes render as independent units, so regenerating one is cheap; the final stitch runs only after the set is approved.',
      layers: [
        {
          title: 'Script & storyboard',
          subtitle: 'Understanding the input',
          items: ['Scene and beat segmentation', 'Visual intent per beat', 'Narration text per scene'],
        },
        {
          title: 'Asset assembly',
          subtitle: 'Voice and footage',
          items: [
            'Voiceover generation',
            'Timing alignment against the generated audio',
            'Footage and stills requested from Source IT',
            'Attribution metadata carried through with each clip',
          ],
        },
        {
          title: 'Scene render',
          subtitle: 'Motion Graphics API',
          items: [
            'Each scene rendered as an independent unit',
            'Motion graphics, transitions, camera movement',
            'Scene-level regeneration on review',
          ],
          highlight: true,
        },
        {
          title: 'Review & final stitch',
          subtitle: 'The human step',
          items: [
            'I watch the rendered scenes',
            'Regenerate individual scenes without disturbing the rest',
            'Stitch and export once the set is approved',
          ],
        },
      ],
    },
    decisions: [
      {
        choice: 'Render every scene as an independent unit',
        alternative: 'Render the whole video as one continuous timeline',
        rationale:
          'A scene that comes out wrong is regenerated on its own instead of forcing a full re-render. The cost is a stitch stage that has to hold continuity across separately rendered scenes, plus storage for every intermediate scene file.',
      },
      {
        choice: 'Keep a human review gate before the final stitch',
        alternative: 'Run unattended end to end, the way Documentary Studio does',
        rationale:
          'A bad scene is caught before the video is published. The cost is that the pipeline stops and waits on me, so throughput is capped by how fast I can watch scenes.',
      },
      {
        choice: 'Call Source IT for footage instead of sourcing inside this pipeline',
        alternative: 'Keep acquisition logic in MotionGen AI',
        rationale:
          'Acquisition is maintained in one place and Documentary Studio reuses it. The cost is a network dependency: when Source IT is rate-limited or down, MotionGen AI stalls.',
      },
    ],
    constraints: [
      {
        limit: 'Scene and shot timings cannot be fixed before the narration audio exists.',
        mechanism: 'The voiceover is generated first and every timing is aligned to that audio.',
      },
    ],
    stack: [
      'Motion Graphics API',
      'Source IT',
      'Remotion',
    ],
    metrics: [],
    media: [
      {
        kind: 'video',
        src: '/motiongen-ai/sample-1.mp4',
        poster: '/motiongen-ai/sample-1-poster.webp',
        alt: 'Sample video made with MotionGen AI: a short history documentary about Project Acoustic Kitty',
        caption: 'Sample output: history documentary',
      },
      {
        kind: 'video',
        src: '/motiongen-ai/sample-2.mp4',
        poster: '/motiongen-ai/sample-2-poster.webp',
        alt: 'Sample video made with MotionGen AI: a gardening explainer',
        caption: 'Sample output: gardening explainer',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-07.png',
        alt: 'MotionGen AI job page with all four pipeline stages complete (voiceover, scenes, stock, render), the final video and a scorecard comparing the media mix to the niche target',
        caption: 'Job page: pipeline stages, final render and scorecard',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-01.png',
        alt: 'MotionGen AI launch screen: script and channel on the left, look and voice settings on the right, and a choice between reviewing scenes first or rendering straight through',
        caption: 'Launch screen',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-04.png',
        alt: 'Jobs list showing 30 pipeline runs with per-stage progress',
        caption: 'Jobs',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-05.png',
        alt: 'Niches screen: templates that set scene logic, media mix, matching and sourcing for each video format',
        caption: 'Niches',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-06.png',
        alt: 'Channels screen: each channel picks a niche and sets its own style defaults, voice and pacing',
        caption: 'Channels',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-03.png',
        alt: 'Image Studio: generating and testing AI images with the models the pipeline uses',
        caption: 'Image Studio',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-02.png',
        alt: 'Image Studio with the stock model selected',
        caption: 'Image Studio, stock model',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-08.png',
        alt: 'A job in progress, waiting on the render stage',
        caption: 'Job in progress',
      },
      {
        kind: 'image',
        src: '/motiongen-ai/ui-09.png',
        alt: 'Launch screen in light theme',
        caption: 'Launch screen, light theme',
      },
    ],
    links: [],
    repo: 'private',
    dependsOn: ['source-it', 'motion-graphics-api'],
  },

  {
    slug: 'source-it',
    name: 'Source IT',
    tagline: 'An API that finds footage for every line of a script, checks it with a vision model and cuts the exact moment.',
    role: 'Solo: API, search pipeline, queue and front end',
    status: 'finished',
    hosting: 'not-hosted',
    flagship: true,
    order: 2,
    problem: [
      'Finding footage by hand for one video took close to a day. Keyword search finds a clip about the right subject, but not the five seconds that fit the sentence.',
      'Source IT turns that into one request. It searches several libraries, looks inside each video, and lets a vision model make the final decision. It ran on AWS as the footage service behind MotionGen AI.',
    ],
    approach: [],
    architecture: {
      summary:
        'Cheap steps come first and expensive ones last. Similarity search cuts thousands of shots to a handful, so the vision model only judges the best few.',
      layers: [
        { title: 'Search', subtitle: 'One adapter for each library', items: ['Pexels, Pixabay, Internet Archive, U.S. National Archives and licensed search results', 'Priority queue with retries', 'Duplicates removed across libraries', 'Downloads only the bytes it needs'] },
        { title: 'Recall', subtitle: 'SigLIP 2 on the local GPU', items: ['Cuts each video into shots', 'Turns keyframes and text into vectors', 'Ranks shots by similarity', 'One index shared by all scenes'] },
        { title: 'Verify', subtitle: 'Qwen3-VL and OCR', highlight: true, items: ['Does this shot show what the line says?', 'Catches subtitles, logos and watermarks', 'Reports nothing found instead of a wrong clip'] },
        { title: 'Deliver', subtitle: 'FastAPI, FFmpeg, Next.js', items: ['Cuts the exact shot', 'Same response shape for every library', 'Source, licence and credit line on every clip', 'Streams progress to the web page'] },
      ],
    },
    decisions: [
      { choice: 'Similarity search before the vision model', alternative: 'Ask the vision model about every shot', rationale: 'The vision model is slow and paid. With a similarity filter in front, checking a set of 20 scenes cost about 3 US cents.' },
      { choice: 'Thresholds set from labelled clips', alternative: 'Pick a score that looks right', rationale: 'The right cut-off depends on the content. A small tool records real candidates, a person marks them good or bad, and the thresholds come from those marks.' },
      {
        choice: 'Extract sourcing into its own service with its own API',
        alternative: 'Keep it as a module inside MotionGen AI',
        rationale:
          'Manual sourcing cost about a day of b-roll work per video, and both pipelines needed the same thing. The cost is a second service to deploy, monitor and hold provider credentials for, plus a network hop on every asset request.',
      },
      {
        choice: 'Fetch only part of a candidate file before deciding on it',
        alternative: 'Download every candidate in full and evaluate it locally',
        rationale:
          'Bandwidth and storage stay bounded as request volume grows. The cost is that a candidate is judged on partial data, so some clips are rejected on evidence a full download would have contradicted.',
      },
      {
        choice: 'One normalized response shape across every provider',
        alternative: 'Pass each library’s native response straight through to the caller',
        rationale:
          'Callers never branch on which library a clip came from. The cost is that provider-specific fields are dropped in normalization, and a new library cannot be used at all until an adapter is written for it.',
      },
    ],
    constraints: [
      {
        limit: 'Every provider enforces its own rate limits, and they do not agree with each other.',
        mechanism: 'Per-provider backoff behind a priority queue, with retries spread rather than bunched.',
      },
      {
        limit: 'A clip cannot be used without its license and credit line.',
        mechanism: 'Attribution metadata is part of the response, attached to each clip.',
      },
    ],
    stack: ['Python', 'FastAPI', 'SigLIP 2', 'PyTorch', 'Qwen3-VL', 'Claude API', 'PySceneDetect', 'OCR', 'FFmpeg', 'Next.js', 'AWS', 'pytest'],
    metrics: [],
    media: [],
    links: [],
    repo: 'private',
    calledBy: ['motiongen-ai'],
  },

  {
    slug: 'youtube-channel-analyzer',
    name: 'YouTube Channel Analyzer',
    tagline: 'Collects the public numbers of YouTube channels, compares them, and studies why some videos get watched far more than others.',
    role: 'Solo: data collection, statistics, reports and charts',
    period: '2026',
    status: 'finished',
    hosting: 'not-hosted',
    flagship: false,
    order: 3,
    problem: [
      'Before making videos for a subject, we wanted to know what already works there. Looking at channels by hand is slow, and it is easy to remember only the big hits.',
      'This tool collects the titles, views and lengths of whole channels, with transcripts of the top videos, and writes a report on each one. A study on top of that data asks one question: what do the videos that beat their own channel have in common?',
    ],
    approach: [],
    architecture: {
      summary: 'Collected data goes into a database, gets cleaned with SQL, and is compared with pandas. The result is a short report with charts.',
      layers: [
        { title: 'Collect', subtitle: 'Python, FastAPI', items: ['Titles, views and lengths, and transcripts of the top videos', 'Several channels in a row', 'A web page, a command line and an MCP server for AI assistants'] },
        { title: 'Clean', subtitle: 'SQLite, SQL', items: ['2,075 videos from 51 channels', '260 without a view count left out', 'Channels with too few videos left out', 'Medians with window functions'] },
        { title: 'Compare', subtitle: 'pandas, NumPy', highlight: true, items: ['Each video against its own channel', 'Seven features of titles and length', '95% intervals from 5,000 resamples'] },
        { title: 'Report', subtitle: 'Matplotlib, Markdown', items: ['Two charts and a table', 'CSV files for a spreadsheet', 'A section on how far to trust it'] },
      ],
    },
    decisions: [
      { choice: 'Compare each video with its own channel', alternative: 'Compare raw view counts', rationale: 'The channels differ enormously in size. On raw views, the biggest channels would decide every answer. Divided by the channel’s median, a small channel counts as much as a big one.' },
      { choice: 'Resample whole channels', alternative: 'Treat all 1,697 videos as separate', rationale: 'Videos from one channel share an audience and a style. Counting them as separate makes the result look more certain than it is.' },
      { choice: 'Report that nothing stood out', alternative: 'Show the biggest number as a finding', rationale: 'Videos with a number in the title got 0.77 times the usual views, but the range runs from 0.54 to 1.06. That is not clear enough to call a rule.' },
    ],
    constraints: [
      { limit: 'Most videos came without an upload date, and older videos have had more time to collect views.', mechanism: 'Position in the channel’s list stands in for age, and its effect is shown beside the others.' },
      { limit: 'The channels were picked by hand and most are about history.', mechanism: 'The report says so. The result should not be used for other subjects.' },
    ],
    stack: ['Python', 'pandas', 'SQL', 'NumPy', 'Matplotlib', 'SQLite', 'FastAPI', 'MCP'],
    metrics: [
      { label: 'Videos collected', value: '2,075' },
      { label: 'Channels', value: '51' },
      { label: 'Views from the top 10% of videos in a typical channel', value: '45%' },
    ],
    media: [
      { kind: 'image', src: '/channel-analyzer/features.webp', alt: 'Chart of seven title and length features with their ranges. Every range crosses the line for no difference.', caption: 'Each dot is the typical effect inside a channel and each bar is the 95% range. All of them cross 1.0, so none is a clear difference.' },
      { kind: 'image', src: '/channel-analyzer/spread.webp', alt: 'Histogram of views compared with the channel’s median video. Most are near 1x, with a long tail to the right.', caption: 'Most videos do about as well as usual for their channel. 18% get three times that or more.' },
    ],
    links: [],
    repo: 'private',
  },
  {
    slug: 'motion-graphics-api',
    name: 'Motion Graphics API',
    tagline: '80+ hand-built motion-graphics components, tested one by one and served behind an API.',
    role: 'Solo — component library and API',
    status: 'finished',
    hosting: 'not-hosted',
    flagship: true,
    order: 4,
    problem: [
      'Every video needed the same visual vocabulary — maps, animated typography, charts, parallax, diagrams, camera moves — and I kept rebuilding pieces of it inside whichever project needed it that week.',
      'The components are now built once and served behind an API that any pipeline can call.',
    ],
    approach: [
      'Over 80 components built on Remotion, each hand-built and individually tested.',
      'Families cover maps, typography, parallax, diagrams, charts and camera movement.',
      'Every component takes structured props, so an orchestrator composes a scene without knowing how a component draws itself.',
      'Exposed as an API rather than imported as a library, so MotionGen AI and Documentary Studio share one render layer.',
      'Consumes assets from Source IT, so a component can request footage instead of being handed a file path.',
    ],
    architecture: {
      summary:
        'Components sit behind a props contract, the contract sits behind an HTTP surface, and both pipelines render through that surface. Nothing calls a component directly.',
      layers: [
        {
          title: 'Component families',
          subtitle: '80+ Remotion components',
          items: [
            'Maps',
            'Animated typography',
            'Parallax',
            'Diagrams',
            'Charts',
            'Camera movement',
          ],
        },
        {
          title: 'Props contract',
          subtitle: 'How a scene is described',
          items: [
            'Every component takes structured props',
            'A caller composes a scene without knowing how it draws',
            'Assets requested from Source IT rather than passed as file paths',
          ],
          highlight: true,
        },
        {
          title: 'API surface',
          subtitle: 'Served, not imported',
          items: [
            'Render requested over HTTP',
            'One deployed version of the library at a time',
            'Individually tested components behind it',
          ],
        },
        {
          title: 'Consumers',
          subtitle: 'Both orchestration pipelines',
          items: [
            'MotionGen AI — scene render, then human review',
            'Documentary Studio — scene render inside an unattended run',
          ],
        },
      ],
    },
    decisions: [
      {
        choice: 'Serve the components over an API',
        alternative: 'Publish them as a package each pipeline imports and pins',
        rationale:
          'Both pipelines render against one deployed version instead of drifting to different ones. The cost is that every render is a network call, and the API is a single point of failure for both products at once.',
      },
      {
        choice: 'Hand-build and individually test each component',
        alternative: 'Generate variants from a handful of parameterised templates',
        rationale:
          'Each family behaves the way that family needs to. The cost is that 80+ components are 80+ things to maintain, and adding a family is days of work instead of a config entry.',
      },
      {
        choice: 'Components read structured props only',
        alternative: 'Let a component read the script or scene context itself',
        rationale:
          'An orchestrator can compose a scene without knowing how anything draws. The cost is that the props contract has to be versioned: changing one component’s props breaks every caller of it.',
      },
    ],
    constraints: [],
    stack: ['Remotion', 'React', 'TypeScript', 'HTTP API'],
    metrics: [],
    media: [
      // Shoot one reel cutting between families rather than six separate loops:
      // maps, typography, diagrams, camera.
    ],
    links: [],
    repo: 'private',
    calledBy: ['motiongen-ai'],
  },

  {
    slug: 'documentary-studio',
    name: 'Documentary Studio',
    tagline: 'Fully automated video production for formats that do not need a review pass.',
    role: 'Solo — pipeline and niche templates',
    status: 'unfinished',
    hosting: 'not-hosted',
    flagship: true,
    order: 5,
    problem: [
      'MotionGen AI stops and waits for a person to review every scene.',
      'Documentary Studio runs the same shape of pipeline with no review gate anywhere, for formats where run count matters more than a second pass.',
    ],
    approach: [
      'Zero human steps: input to finished video with no review gate to wait on.',
      'Hard-coded niche templates rather than a general-purpose renderer, so an unattended run stays inside a visual grammar checked in advance.',
      'Niches so far: AI-visual story formats, revenge stories, romance, painted history, 1900s history and stickman explainers.',
      'For some niches it generates the thumbnail as part of the same run.',
      'Self-contained: its own narrow sourcing lookup, and assembly in FFmpeg rather than through the Motion Graphics API. It shares no services with MotionGen AI.',
      'Hyper Frames handles the small amount of motion work the templates call for.',
      'Wall clock and compute per finished video are what the templates exist to keep predictable.',
    ],
    architecture: {
      summary:
        'The niche template decides everything downstream. Pick a template, fill it, render, package, with no point at which the pipeline stops to ask a person a question.',
      layers: [
        {
          title: 'Template selection',
          subtitle: 'The niche sets the grammar',
          items: [
            'Fixed structure per niche',
            'Visual and pacing rules baked in',
            'Thumbnail rules where the niche has them',
          ],
        },
        {
          title: 'Generation',
          subtitle: 'Script, voice, visuals',
          items: ['Script and scene breakdown', 'Voiceover', 'Visuals chosen within the template'],
        },
        {
          title: 'Render & package',
          subtitle: 'FFmpeg, with Hyper Frames for motion',
          items: [
            'Scene assembly and stitch in FFmpeg',
            'Hyper Frames for the motion the template calls for',
            'Automatic thumbnail for supported niches',
          ],
          highlight: true,
        },
        {
          title: 'Run loop',
          subtitle: 'No review gate',
          items: [
            'Runs end to end without a human step',
            'Quality control lives in the template',
            'The deliberate opposite of MotionGen AI',
          ],
        },
      ],
    },
    decisions: [
      {
        choice: 'No human review anywhere in the run',
        alternative: 'MotionGen AI’s scene-review gate before the final stitch',
        rationale:
          'A run finishes without waiting on a person, so run count is limited by compute rather than by my attention. The cost is that a bad scene ships: nothing catches it after the fact, so everything has to be enforced before the run starts.',
      },
      {
        choice: 'A hard-coded template per niche',
        alternative: 'One general-purpose renderer driven by whatever the script asks for',
        rationale:
          'An unattended run stays inside a visual grammar that was checked in advance. The cost is that every new niche needs a template written by hand, and a script that does not fit an existing template has nowhere to go.',
      },
      {
        choice: 'Keep it self-contained: FFmpeg assembly and its own narrow sourcing lookup',
        alternative: 'Call Source IT and the Motion Graphics API the way MotionGen AI does',
        rationale:
          'The templates need a small, fixed set of shots and simple assembly, so a general sourcing API and a full motion-graphics renderer are more machinery than the job needs. The cost is duplicated sourcing code and no shared fix between the two products.',
      },
    ],
    constraints: [
      {
        limit: 'Nothing between input and output stops for a person, so there is no place to correct a run.',
        mechanism: 'Quality rules live in the niche template and are fixed before the run starts.',
      },
    ],
    stack: [
      'FFmpeg',
      'Hyper Frames',
      'Built-in SERP lookup',
    ],
    metrics: [],
    media: [],
    links: [],
    repo: 'private',
  },

  {
    slug: 'hoop-master',
    name: 'Hoop Master',
    tagline: 'AI-assisted basketball training — pose-based analysis of shooting and drill form.',
    role:
      'Two-person final year project. I built the computer-vision and Python backend: pose analysis, form scoring and feedback. My teammate built the mobile front end and the coaching chatbot.',
    period: 'Final year project · completed July 2025',
    status: 'finished',
    hosting: 'not-hosted',
    flagship: false,
    order: 6,
    problem: [
      'Personal basketball coaching is expensive and scarce, and the apps filling that gap mostly ship a drill library.',
      'Hoop Master was our final year project at COMSATS University Islamabad: a player records a drill or a shooting rep and gets back a scored assessment of their form.',
    ],
    approach: [
      'Ran MediaPipe Pose over uploaded practice video to extract per-frame joint landmarks, then derived form metrics from the landmark sequence over time.',
      'Wrote two separate analysers — drill assessment and shooting practice — scoring each attempt against form criteria and returning specific corrections.',
      'Returned an annotated video alongside the score, so feedback pointed at a moment in the rep the player could see.',
      'Kept the analysis in its own Flask service behind the Node/Express API, so the mobile client never called the model directly.',
      'Specified the system formally before building it: 36 use cases, a layered architecture, and four testing tiers — unit, functional, business-rules and integration.',
    ],
    architecture: {
      summary:
        'A layered stack that keeps the AI services isolated behind the domain API. External integrations are reachable only through the application tiers. I owned the AI services layer and the Python backend under it.',
      layers: [
        {
          title: 'Presentation',
          subtitle: 'Built by my teammate',
          items: ['Mobile app (React Native)', 'Admin panel (Next.js)', 'Camera capture', 'Notifications'],
        },
        {
          title: 'Domain services',
          items: ['Authentication', 'User management', 'Course management', 'Social hub', 'Subscriptions'],
        },
        {
          title: 'AI services',
          subtitle: 'My work, except the chatbot',
          items: ['Drill form analysis', 'Shooting practice analytics', 'Chatbot query handling'],
          highlight: true,
        },
        {
          title: 'Data',
          items: ['MongoDB', 'Analytics and reporting'],
        },
        {
          title: 'External integrations',
          items: ['Cohere (NLP)', 'Wise (payments)', 'Nodemailer (email)'],
        },
      ],
    },
    decisions: [
      {
        choice: 'Keep pose analysis in its own Flask service behind the Node/Express API',
        alternative: 'Run the analysis inside the Node API, or on the mobile client',
        rationale:
          'The mobile client never calls the model, and the Python CV work could be built and deployed on its own. The cost is a second runtime to operate and an extra hop on every analysis request.',
      },
      {
        choice: 'Derive form metrics from the landmark sequence over time',
        alternative: 'Score individual frames and average the result',
        rationale:
          'A rep is judged as a movement rather than as a pose. The cost is that a noisy or dropped stretch of frames corrupts the whole attempt instead of one frame of it.',
      },
      {
        choice: 'Return an annotated video with the score',
        alternative: 'Return the score and the written corrections alone',
        rationale:
          'The player can see the moment in the rep the feedback refers to. The cost is that every analysis has to render and store a video file, not just produce a number.',
      },
    ],
    constraints: [
      {
        limit: 'Analysis runs on an uploaded recording, not a live camera feed.',
        mechanism: 'The player records a rep in the app; the Flask service returns the score and annotated video afterwards.',
      },
    ],
    stack: [
      'Python',
      'MediaPipe Pose',
      'OpenCV',
      'PyTorch',
      'Flask',
      'Node.js',
      'Express',
      'MongoDB',
      'React Native',
      'Next.js',
    ],
    metrics: [
      { label: 'Team size', value: '2' },
      { label: 'Use cases specified', value: '36' },
      { label: 'Form analysers built', value: '2' },
    ],
    media: [
      {
        kind: 'video',
        src: '/hoop-master/mobile-app.mp4',
        poster: '/hoop-master/mobile-app-poster.webp',
        alt: 'Hoop Master mobile app walkthrough: sign-up, drills, pose-based dribbling analysis and shooting analysis results',
        caption: 'Mobile app walkthrough, including pose-based drill and shooting analysis',
        aspect: 'portrait',
      },
      {
        kind: 'video',
        src: '/hoop-master/admin-panel.mp4',
        poster: '/hoop-master/admin-panel-poster.webp',
        alt: 'Hoop Master admin panel walkthrough: growth and revenue charts, community moderation and account settings',
        caption: 'Admin panel walkthrough',
      },
      {
        kind: 'image',
        src: '/hoop-master/video-analyzer.jpeg',
        alt: 'Hoop Master capture view, recording a shooting rep for analysis',
        caption: 'Capture view — a rep is recorded here, then sent to the analysis service.',
        aspect: 'portrait',
      },
      // Capture this from a real run of the analysis service, not a mock.
      {
        kind: 'image',
        src: '/hoop-master/home-dashboard.jpeg',
        alt: 'Hoop Master home dashboard showing enrolled courses and active drills',
        caption: 'Home — enrolled courses, active drills and progress.',
        aspect: 'portrait',
      },
      {
        kind: 'image',
        src: '/hoop-master/player-profile.jpeg',
        alt: 'Player profile screen showing personal metrics, badges and recent activity',
        caption: 'Athlete profile — stats, badges and shareable public portfolio.',
        aspect: 'portrait',
      },
      {
        kind: 'image',
        src: '/hoop-master/community-feed.jpeg',
        alt: 'Community feed showing weekly challenges and player posts',
        caption: 'Community feed — weekly challenges and challenge attempts.',
        aspect: 'portrait',
      },
      {
        kind: 'image',
        src: '/hoop-master/admin-dashboard.png',
        alt: 'Admin dashboard showing user growth and content moderation overview',
        caption: 'Admin panel — moderation, challenge scheduling and subscription management.',
        aspect: 'square',
      },
    ],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/HuzaifaQadeer/HoopMaster_FYP' }],
    repo: 'public',
  },

  {
    slug: 'self-hosted-video-inference',
    name: 'Self-Hosted Video Generation',
    tagline: 'Running open video-generation models on infrastructure I control.',
    role: 'Solo — inference and serving',
    status: 'unfinished',
    hosting: 'not-hosted',
    flagship: false,
    order: 7,
    problem: [
      'Generated shots in these pipelines run through a third-party video API, so the serving stack behind them is not mine to tune.',
      'Self-hosting moves that onto infrastructure I control. This one is in progress: I am optimizing inference, not reporting a result.',
    ],
    approach: [
      'Self-host open video-generation models instead of calling a third-party API.',
      'Working on inference optimization — FP8 quantization and serving-level optimizations.',
      'Benchmarking on rented B200 GPUs through RunPod.',
      'No performance claims yet. A figure gets published only once the same run repeats on a fresh machine.',
    ],
    decisions: [
      {
        choice: 'Self-host open models',
        alternative: 'Keep calling the third-party video API',
        rationale:
          'Quantization and serving become things I can change. The cost is that uptime, model updates and GPU provisioning are now mine to handle, and the hosted API handled all three.',
      },
      {
        choice: 'Benchmark on rented GPUs',
        alternative: 'Buy or lease dedicated hardware',
        rationale:
          'The hardware is released between runs instead of sitting idle. The cost is that every benchmark starts from a cold machine and depends on whichever host the provider allocates, which makes runs harder to compare.',
      },
    ],
    constraints: [
      {
        limit: 'Nothing here is measured yet, so no performance number is published.',
        mechanism:
          'The figures worth measuring are already named; each is held back until a cold-start rental reproduces it.',
      },
    ],
    stack: ['RunPod', 'B200 GPUs', 'FP8 quantization'],
    metrics: [],
    media: [],
    links: [],
    repo: 'private',
  },
]

/**
 * The cross-project decomposition shown on the home page. Update it whenever a layer moves or a
 * shared service appears.
 */
export const systemMap: Architecture = {
  summary:
    'Source IT and the Motion Graphics API are standalone services with their own APIs. MotionGen AI is the product built on top of them. Documentary Studio is separate: it assembles in FFmpeg and does its own narrow sourcing.',
  layers: [
    {
      title: 'Acquisition',
      subtitle: 'Source IT',
      items: [
        'Unified search across licensed and public-domain libraries',
        'One normalized response shape, attribution metadata per clip',
        'Queueing, deduplication, partial fetching',
      ],
    },
    {
      title: 'Render',
      subtitle: 'Motion Graphics API',
      items: [
        '80+ hand-built Remotion components',
        'Maps, typography, parallax, diagrams, charts, camera movement',
        'Served over an API, so no single product owns it',
      ],
    },
    {
      title: 'Orchestration',
      subtitle: 'MotionGen AI',
      items: [
        'Calls both services to take a script to a finished video',
        'Human in the loop: scene-level regeneration before the final stitch',
        'The only product that composes the two services',
      ],
      highlight: true,
    },
    {
      title: 'Runs on its own',
      subtitle: 'Documentary Studio',
      items: [
        'Fully automated, template-driven, no review gate',
        'FFmpeg assembly with Hyper Frames, plus its own narrow sourcing lookup',
        'Shares no services with the stack above',
      ],
    },
  ],
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export const flagshipProjects: Project[] = projects
  .filter((project) => project.flagship)
  .sort((a, b) => a.order - b.order)
