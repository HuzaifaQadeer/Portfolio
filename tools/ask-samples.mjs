// Works out the answers to the ready-made questions once, so clicking one downloads no model.
// Run after replacing public/ask/index.json:  node tools/ask-samples.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { pipeline } from '@huggingface/transformers'

const questions = [
  'How do the agents in shaloom check their own work?',
  'How does Source IT find the right moment in a video?',
  'How are duplicate clips handled across libraries?',
  'How does Hoop Master score a player’s form?',
]
const index = JSON.parse(readFileSync('public/ask/index.json', 'utf8'))
const vectors = new Int8Array(Uint8Array.from(Buffer.from(index.vectors, 'base64')).buffer)
const embed = await pipeline('feature-extraction', index.model, { dtype: 'q8' })
const out = []
for (const question of questions) {
  const q = (await embed(index.query_prefix + question, { pooling: index.pooling, normalize: index.normalize })).data
  const hits = index.chunks
    .map((c, i) => {
      let dot = 0
      for (let j = 0; j < index.dimensions; j++) dot += q[j] * vectors[i * index.dimensions + j]
      return { project: c.project, title: c.title, heading: c.heading, text: c.text, score: +(dot * index.scale).toFixed(3) }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
  out.push({ question, hits })
  console.log(question, '\n   ', hits.map((h) => `${h.title} / ${h.heading} ${h.score}`).join('\n    '))
}
writeFileSync('content/ask-samples.json', JSON.stringify(out, null, 1) + '\n')
