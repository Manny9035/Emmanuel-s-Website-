import { profile } from '../data'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

const channels = [
  { label: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: 'github.com/Manny9035', href: profile.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
]

export default function Contact() {
  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs text-accent">{'// contact'}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Let&apos;s Work Together
        </h2>
        <p className="mt-4 text-zinc-400">I&apos;m open to frontend and software development opportunities.</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Say Hello
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-white/5"
          >
            View Resume
          </a>
        </div>

        <ul className="mt-10 flex flex-col items-center gap-3 text-sm sm:flex-row sm:justify-center sm:gap-6">
          {channels.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="inline-flex items-center gap-2 text-zinc-400 transition-colors hover:text-white"
              >
                <Icon className="size-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
