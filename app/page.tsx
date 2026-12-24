import Image from 'next/image'
import Link from 'next/link'
import AskDemo from '@/components/AskDemo'
import Films from '@/components/Films'
import Skills from '@/components/Skills'
import Story from '@/components/story/Story'
import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { films } from '@/content/story'

const earlier = [...projects].filter((p) => p.slug !== 'shaloom' && p.slug !== 'ask-my-work').sort((a, b) => a.order - b.order)

export default function HomePage() {
  return (
    <>
      <Story>
        <h1 className="display">{profile.name} builds software that runs on AI agents.</h1>
        <p className="lead mt-5">
          This line comes from a film script. Scroll, and the agents turn it into the film.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {profile.cv ? (
            <a href={profile.cv} download className="button button-main">
              Get my CV
            </a>
          ) : null}
          <a href={`mailto:${profile.email}`} className="button">
            Email me
          </a>
        </div>
      </Story>

      <section id="films" data-tone className="band dark">
        <div className="wrap">
          <h2 className="display max-w-3xl">Films made this way</h2>
          <p className="lead mt-5 mb-12">
            Short parts of {films.length} sample films. Agents wrote the code that draws them, frame by frame. Only the garden film also uses stock footage. The narrators are synthetic voices.
          </p>
          <Films />
        </div>
      </section>

      <section id="shaloom" data-tone className="band dark overflow-clip !pt-0">
        <div className="wrap">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <h2 className="display">shaloom is the studio behind them</h2>
            <div>
              <p className="lead">
                My main project: a web app where a team of agents takes a video from a title to a finished film. You can watch each step, talk to the agents, change a shot, or let it run by itself.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-faint">
                I built the web studio, the director and review agents, and the newer film styles, on top of an existing video engine.
              </p>
              <Link href="/projects/shaloom" className="button mt-7">
                Read how it works
              </Link>
            </div>
          </div>
          <Image src="/shaloom/editor.webp" alt="The shaloom editor: the steps of a film on the left, the preview in the middle, the agent chat on the right and a timeline with voice, sound and shots below." width={1600} height={1000} sizes="(min-width: 1312px) 1200px, 92vw" className="settle mt-16 w-full rounded-[var(--radius)] ring-1 ring-line" />
          <div className="mt-8 grid gap-8 md:grid-cols-[1.35fr_1fr]">
            <Image src="/shaloom/styles.webp" alt="The style picker, a wall of film styles with a still from each." width={1600} height={1000} sizes="(min-width: 768px) 52vw, 92vw" className="w-full rounded-[var(--radius)] ring-1 ring-line" />
            <Image src="/shaloom/home.webp" alt="The home screen, where a new film starts from a title." width={1600} height={1000} sizes="(min-width: 768px) 38vw, 92vw" className="drift w-full self-end rounded-[var(--radius)] ring-1 ring-line" />
          </div>
        </div>
      </section>

      <section id="skills" data-tone className="band">
        <div className="wrap">
          <h2 className="display max-w-3xl">What I can do, and where I did it</h2>
          <p className="lead mt-5 mb-10">Pick the role you are hiring for.</p>
          <Skills />
        </div>
      </section>

      <section id="ask" data-tone className="band !pt-0">
        <div className="wrap">
          <h2 className="display max-w-3xl">Ask my projects a question</h2>
          <p className="lead mt-5 mb-12">
            This is the search half of{' '}
            <Link href="/projects/ask-my-work" className="link">
              Ask My Work
            </Link>
            . It compares the meaning of your question with my project notes, inside your browser.
          </p>
          <AskDemo pages={projects.map((p) => p.slug)} />
        </div>
      </section>

      <section id="projects" data-tone className="band bg-bg-raised">
        <div className="wrap">
          <h2 className="display max-w-3xl">Earlier projects</h2>
          <p className="lead mt-5">
            Finished or paused, and no longer hosted. Each page explains the design and the decisions behind it.
          </p>
          <ul className="mt-12 border-t border-border">
            {earlier.map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link href={`/projects/${p.slug}`} className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
                  <h3 className="text-2xl leading-tight font-semibold transition-colors group-hover:text-accent md:text-3xl">{p.name}</h3>
                  <div>
                    <p className="max-w-xl leading-relaxed text-muted">{p.tagline}</p>
                    <p className="mt-1.5 text-[0.9375rem] text-faint">{p.stack.slice(0, 5).join(', ')}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" data-tone className="band">
        <div className="wrap grid gap-12 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-20">
          {profile.photo ? <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={640} height={640} sizes="(min-width: 768px) 20rem, 92vw" className="aspect-[4/5] w-full max-w-xs rounded-[var(--radius)] object-cover" /> : null}
          <div>
            <h2 className="display">About me</h2>
            {profile.summary.map((s) => (
              <p key={s} className="lead mt-6">
                {s}
              </p>
            ))}
            <dl className="mt-10 grid gap-8 sm:grid-cols-2">
              {profile.experience.map((e) => (
                <div key={e.title}>
                  <dt className="font-display text-xl font-semibold">{e.title}</dt>
                  <dd className="mt-1 text-muted">{e.org}</dd>
                  <dd className="text-faint">{e.period}</dd>
                </div>
              ))}
              {profile.education.map((e) => (
                <div key={e.degree}>
                  <dt className="font-display text-xl font-semibold">{e.degree}</dt>
                  <dd className="mt-1 text-muted">{e.institution}</dd>
                  <dd className="text-faint">{e.period}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="contact" data-tone className="band dark">
        <div className="wrap">
          <h2 className="display max-w-4xl">I am open to entry-level roles in agentic AI, Python, automation and full-stack work.</h2>
          <p className="mt-10">
            <a href={`mailto:${profile.email}`} className="link font-display text-[clamp(1.25rem,3.4vw,2.5rem)] font-semibold break-all">
              {profile.email}
            </a>
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {profile.cv ? (
              <a href={profile.cv} download className="button button-main">
                Get my CV
              </a>
            ) : null}
            {profile.social.map((s) => (
              <a key={s.href} href={s.href} className="button">
                {s.label}
              </a>
            ))}
          </div>
          <p className="mt-6 text-muted">{profile.location}</p>
        </div>
      </section>
    </>
  )
}
