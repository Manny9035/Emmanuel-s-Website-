import { projects } from '../data'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'
import Section from './Section'

const initials = (title) =>
  title
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

function Cover({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
    )
  }
  return (
    <div
      aria-hidden="true"
      className={`grid aspect-video w-full place-items-center bg-gradient-to-br ${project.gradient}`}
    >
      <span className="font-mono text-4xl font-semibold tracking-widest text-white/80">
        {initials(project.title)}
      </span>
    </div>
  )
}

function ProjectCard({ project }) {
  const hasLinks = project.demo || project.github
  const linkClass = 'inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-accent'

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition hover:-translate-y-1 hover:border-zinc-600">
      <div className="overflow-hidden border-b border-line">
        <div className="transition duration-500 group-hover:scale-[1.03]">
          <Cover project={project} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">{project.category}</p>
        <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
        <p className="text-sm text-zinc-500">{project.context}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>

        {project.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {(hasLinks || project.role) && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className={linkClass}>
                Live demo <ArrowUpRightIcon />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className={linkClass}>
                <GitHubIcon className="size-4" /> GitHub
              </a>
            )}
            {project.role && (
              <p className="text-xs text-zinc-500 sm:ml-auto">
                Team project · <span className="text-zinc-300">{project.role}</span>
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" label="// projects" title="Featured projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
