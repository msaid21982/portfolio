import type { Project } from '../../data/projects'
import './ProjectCard.css'

type ProjectCardProps = {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="project-card">
      <div className="project-card__meta">
        <span className="project-card__number">{number}</span>
        <span className="project-card__status">{project.status}</span>
        <span className="project-card__year">{project.year}</span>
      </div>

      <h2 className="project-card__title">{project.title}</h2>
      <p className="project-card__description">{project.description}</p>
      <p className="project-card__outcome">{project.outcome}</p>

      <ul className="project-card__tech" aria-label="Technologies used">
        {project.technologies.map((technology) => (
          <li key={technology} className="project-card__chip">
            {technology}
          </li>
        ))}
      </ul>

      <div className="project-card__footer">
        {project.link === null ? (
          <span className="project-card__pending">Repository coming soon</span>
        ) : (
          <a className="project-card__link" href={project.link} target="_blank" rel="noreferrer">
            View on GitHub
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  )
}
