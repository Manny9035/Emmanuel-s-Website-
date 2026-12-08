import { techStack } from '../data'
import Section from './Section'

export default function TechStack() {
  return (
    <Section id="stack" label="// tech stack" title="Tools I work with">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="rounded-lg border border-line bg-surface px-4 py-3 font-mono text-sm text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            <span className="text-accent">›</span> {tech}
          </li>
        ))}
      </ul>
    </Section>
  )
}
