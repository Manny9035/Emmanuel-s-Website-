import { education, experience } from '../data'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" label="// experience" title="Experience">
      <ol className="space-y-4">
        {experience.map((job) => (
          <li
            key={job.title + job.org}
            className="rounded-xl border border-line bg-surface p-6 transition hover:border-zinc-600"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-medium text-white">
                {job.title} <span className="text-zinc-500">· {job.org}</span>
              </h3>
              <span className="shrink-0 font-mono text-xs text-zinc-500">{job.date}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="text-accent" aria-hidden="true">
                    –
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-2">
              {job.tags.map((tag) => (
                <li key={tag} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 font-mono text-xs text-accent">{'// education'}</h3>
      <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-surface">
        {education.map((item) => (
          <li
            key={item.school}
            className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <div>
              <p className="font-medium text-white">{item.school}</p>
              <p className="text-sm text-zinc-400">{item.qualification}</p>
            </div>
            <span className="shrink-0 font-mono text-xs text-zinc-500">{item.date}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
