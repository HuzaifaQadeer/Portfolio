import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Credits for the films', description: 'Models, music, footage and data used in the sample films.' }

const by4 = 'https://creativecommons.org/licenses/by/4.0/'
const groups: { film: string; items: { text: string; href: string; licence?: string }[] }[] = [
  {
    film: 'I Wish You All the Best',
    items: [
      { text: 'Vintage telephone, model by nikita.bulgakov', href: 'https://sketchfab.com/3d-models/none-5b7a79e9afbe4e29a0c90670e339cbed', licence: by4 },
      { text: 'Cargo ship, model by hungry_drifter', href: 'https://sketchfab.com/3d-models/none-b7c97df584824ca682d26daabf401f87', licence: by4 },
      { text: 'Clothes by elvs, Elvaerwyn and mindfront, MakeHuman Community', href: 'https://static.makehumancommunity.org/assets/assetdownloads.html', licence: by4 },
      { text: 'Terrain Tiles on AWS Open Data (Mapzen, Tilezen): SRTM, GMTED2010, ETOPO1 and others', href: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md' },
    ],
  },
  {
    film: 'What if the dinosaur asteroid came back?',
    items: [
      { text: '“Passage of Time”, “Invocation”, “Uprising”, “Juggernaut” and “The Spaces Between” by Scott Buckley', href: 'https://www.scottbuckley.com.au', licence: by4 },
      { text: 'Earth textures by Solar System Scope', href: 'https://www.solarsystemscope.com/textures/', licence: by4 },
    ],
  },
  {
    film: 'Bury an old log under your vegetables',
    items: [
      { text: '“Clear Air” by Kevin MacLeod (incompetech.com)', href: 'https://incompetech.com', licence: by4 },
      { text: 'Footage from Pexels', href: 'https://www.pexels.com' },
      { text: 'Footage from Pixabay', href: 'https://pixabay.com' },
      { text: 'Textures and models from Poly Haven', href: 'https://polyhaven.com' },
    ],
  },
]

export default function CreditsPage() {
  return (
    <div className="wrap py-20 sm:py-28">
      <h1 className="display">Credits for the films</h1>
      <p className="lead mt-5">Other people’s work that appears in the sample films. The models were changed to fit their scenes.</p>
      {groups.map((g) => (
        <section key={g.film} className="mt-14">
          <h2 className="text-2xl font-semibold">{g.film}</h2>
          <ul className="mt-4 max-w-2xl border-t border-border">
            {g.items.map((i) => (
              <li key={i.text} className="border-b border-border py-3 leading-relaxed text-muted">
                <a href={i.href} className="link">
                  {i.text}
                </a>
                {i.licence ? (
                  <>
                    {', '}
                    <a href={i.licence} className="link">
                      CC BY 4.0
                    </a>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
