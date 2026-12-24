/** The scroll story: one line of a real film, followed from the script to the screen. */
export const steps = [
  {
    id: 'voice',
    title: 'It is read aloud',
    text: 'This is the narrator saying that line, five seconds of it. Every word gets a time, and every picture in the film will hang on those times.',
  },
  {
    id: 'agents',
    title: 'Agents divide the work',
    text: 'A director plans and hands out steps. A builder writes the scenes, with helpers that research and check. Each one is a separate Claude session with its own tools and its own job.',
  },
  {
    id: 'code',
    title: 'The scene is written as code',
    text: 'Cannae, 216 BC. The Romans in red, already inside Hannibal’s bent line. The builder writes the armies, the camera and the light in JavaScript, renders frames, looks at them and corrects its own work.',
  },
  {
    id: 'film',
    title: 'And it is a film',
    text: 'The same 5,184 blocks, now the pixels of the finished battle.',
  },
] as const

export type Film = { id: string; title: string; made: string; note: string }
export const films: Film[] = [
  { id: 'azorian', title: 'I Wish You All the Best', made: '3D documentary, Blender', note: 'How the CIA lifted a Soviet submarine from the sea floor in 1974. Every set, prop and light is built by script.' },
  { id: 'cannae', title: 'Cannae', made: 'Battle film, three.js', note: 'Two armies in motion, with a planned walk for every horse and a check that no foot slides.' },
  { id: 'asteroid', title: 'What if the dinosaur asteroid came back?', made: 'Science film, three.js', note: 'Earth, a city and the sky after the impact, on a clock that follows the narration.' },
  { id: 'timestops', title: 'What if time stopped?', made: 'Drawn story, canvas', note: 'A cartoon with acting, comic timing and effects, all drawn by code.' },
  { id: 'garden', title: 'Bury an old log under your vegetables', made: 'Explainer, stock footage and 3D', note: 'Real footage first, with a garden bed cut open where no camera can go.' },
]
