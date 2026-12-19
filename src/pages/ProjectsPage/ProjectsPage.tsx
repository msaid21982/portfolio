import { PageHeader } from '../../components/PageHeader/PageHeader'
import { ProjectCard } from '../../components/ProjectCard/ProjectCard'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import './ProjectsPage.css'

export function ProjectsPage() {
  return (
    <div className="container">
      <title>{`Projects — ${profile.shortName}`}</title>

      <PageHeader eyebrow="Projects" title="Ideas turned into" accent="working tools">
        <p>
          Academic, personal and ongoing projects about digital transformation, analytics and automation for
          businesses.
        </p>
      </PageHeader>

      <ul className="projects-grid">
        {projects.map((project, index) => (
          <li key={project.id} className="projects-grid__item reveal delay-3">
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </div>
  )
}
