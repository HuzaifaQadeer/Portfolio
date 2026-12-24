/** The scroll story: one line of a real film, followed from the script to the screen. */
export const steps = [
  {
    id: 'voice',
    title: 'First, an AI voice reads the script',
    text: 'This shape is the sound of the sentence you just read. The software notes when each word is spoken, so the right picture appears at the right moment.',
  },
  {
    id: 'agents',
    title: 'Then a team of AI agents shares the work',
    text: 'An agent is an AI that does one job. One plans the video, one looks up the facts, one makes the pictures, and one checks the result.',
  },
  {
    id: 'code',
    title: 'They draw each scene with code',
    text: 'This is the battle of Cannae in 216 BC, with the Roman army in red. An agent writes the code that draws the soldiers, looks at the picture, and fixes its own mistakes.',
  },
  {
    id: 'film',
    title: 'The result is a finished video',
    text: 'This is a real video made this way. Scroll on to watch parts of it and four others, with sound.',
  },
] as const

export type Film = { id: string; title: string; made: string; note: string }
export const films: Film[] = [
  { id: 'azorian', title: 'I Wish You All the Best', made: '3D documentary, Blender', note: 'How the CIA lifted a Soviet submarine from the sea floor in 1974. Every set, prop and light is built by script.' },
  { id: 'cannae', title: 'Cannae', made: 'Battle film, three.js', note: 'The battle of 216 BC, where Hannibal surrounded a larger Roman army. The soldiers and horses all move in 3D.' },
  { id: 'asteroid', title: 'What if the dinosaur asteroid came back?', made: 'Science film, three.js', note: 'Earth, a city and the sky after the impact, on a clock that follows the narration.' },
  { id: 'timestops', title: 'What if time stopped?', made: 'Drawn story, canvas', note: 'A cartoon with acting, comic timing and effects, all drawn by code.' },
  { id: 'garden', title: 'Bury an old log under your vegetables', made: 'Explainer, stock footage and 3D', note: 'Real footage first, with a garden bed cut open where no camera can go.' },
]
