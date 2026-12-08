import { profile } from '../data'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: MailIcon },
]

function Terminal() {
  const k = 'text-sky-400'
  const s = 'text-amber-300'
  const p = 'text-zinc-500'

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-zinc-700" />
        <span className="size-3 rounded-full bg-zinc-700" />
        <span className="size-3 rounded-full bg-zinc-700" />
        <span className="ml-3 font-mono text-xs text-zinc-500">zsh — emmanuel</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-sm">
        <code>
          <span className="text-accent">➜</span> <span className="text-sky-400">~/projects</span>{' '}
          <span className="text-zinc-200">cat about.js</span>
          {'\n\n'}
          <span className={k}>const</span> <span className="text-zinc-100">emmanuel</span>{' '}
          <span className={p}>=</span> <span className={p}>{'{'}</span>
          {'\n  '}role<span className={p}>:</span> <span className={s}>'{profile.role}'</span>
          <span className={p}>,</span>
          {'\n  '}based<span className={p}>:</span> <span className={s}>'Johannesburg, ZA'</span>
          <span className={p}>,</span>
          {'\n  '}studying<span className={p}>:</span> <span className={s}>'BIT @ UJ'</span>
          <span className={p}>,</span>
          {'\n  '}stack<span className={p}>: [</span>
          <span className={s}>'React'</span>
          <span className={p}>, </span>
          <span className={s}>'React Native'</span>
          <span className={p}>, </span>
          <span className={s}>'Python'</span>
          <span className={p}>],</span>
          {'\n  '}openToWork<span className={p}>:</span> <span className={k}>true</span>
          <span className={p}>,</span>
          {'\n'}
          <span className={p}>{'}'}</span>
          {'\n\n'}
          <span className="text-accent">➜</span> <span className="text-sky-400">~/projects</span>{' '}
          <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-zinc-300" />
        </code>
      </pre>
    </div>
  )
}

// Portrait sits behind the terminal card, which overlaps its lower part.
function Portrait() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -top-8 right-0 size-56 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative ml-auto w-[68%] overflow-hidden rounded-2xl border border-line sm:w-[56%] lg:w-[64%]">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="800"
          height="1000"
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
      </div>
      <div className="relative -mt-28 sm:-mt-36 lg:-mt-40">
        <Terminal />
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-sm text-accent">{profile.role}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-sm text-zinc-500">{profile.location}</p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:brightness-110"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-white/5"
            >
              Get in Touch
            </a>
          </div>

          <ul className="mt-8 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="grid size-10 place-items-center rounded-lg border border-line text-zinc-400 transition hover:border-zinc-600 hover:text-white"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Portrait />
      </div>
    </section>
  )
}
