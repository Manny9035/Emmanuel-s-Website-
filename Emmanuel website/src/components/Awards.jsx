import { awards } from '../data'
import { AwardIcon } from './Icons'
import Section from './Section'

export default function Awards() {
  return (
    <Section id="awards" label="// awards" title="Recognition">
      <ul className="grid gap-4 md:grid-cols-3">
        {awards.map((award) => (
          <li
            key={award.event}
            className="rounded-xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-zinc-600"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              <AwardIcon className="size-3.5" />
              {award.result}
            </span>
            <h3 className="mt-4 font-medium text-white">{award.event}</h3>
            <p className="mt-1 text-sm text-zinc-500">{award.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
