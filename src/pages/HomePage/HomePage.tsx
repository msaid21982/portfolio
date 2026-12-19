import { Link } from 'react-router'
import { ButtonLink } from '../../components/Button/Button'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import './HomePage.css'

const featuredProjects = projects.slice(0, 3)

export function HomePage() {
  const [firstLine, secondLine] = profile.nameLines

  return (
    <>
      <title>{`${profile.shortName} — Portfolio`}</title>

      <div className="container">
        <section className="hero">
          <div className="hero__content">
            <p className="eyebrow reveal">{profile.role}</p>
            <h1 className="hero__title reveal delay-1">
              {firstLine}
              <br />
              <em>{secondLine}</em>
            </h1>
            <p className="hero__tagline reveal delay-2">{profile.tagline}</p>
            <div className="hero__actions reveal delay-3">
              <ButtonLink to="/projects">View projects</ButtonLink>
              <ButtonLink to="/contact" variant="ghost">
                Get in touch
              </ButtonLink>
            </div>
          </div>

          <aside className="hero__card reveal delay-4" aria-label="Quick facts">
            <dl className="hero__facts">
              {profile.facts.map((fact) => (
                <div key={fact.label} className="hero__fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div className="hero__fact">
                <dt>Status</dt>
                <dd className="hero__available">
                  <span className="hero__dot" aria-hidden="true" />
                  {profile.availability}
                </dd>
              </div>
            </dl>
          </aside>
        </section>
      </div>

      <section className="home-section container" aria-labelledby="focus-title">
        <div className="home-section__head">
          <p className="eyebrow">What I focus on</p>
          <h2 id="focus-title" className="home-section__title">
            Technology that earns its place in a <em>business</em>
          </h2>
        </div>
        <p className="home-section__intro">{profile.intro}</p>
        <ul className="focus-grid">
          {profile.interests.map((interest, index) => (
            <li key={interest.id} className="focus-card">
              <span className="focus-card__number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="focus-card__title">{interest.title}</h3>
              <p className="focus-card__text">{interest.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section container" aria-labelledby="work-title">
        <div className="home-section__head home-section__head--split">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="home-section__title">
              Recent <em>projects</em>
            </h2>
          </div>
          <Link to="/projects" className="text-link home-section__more">
            All projects →
          </Link>
        </div>
        <ul className="work-list">
          {featuredProjects.map((project) => (
            <li key={project.id}>
              <Link to="/projects" className="work-list__item">
                <span className="work-list__title">{project.title}</span>
                <span className="work-list__tech">{project.technologies.slice(0, 3).join(' · ')}</span>
                <span className="work-list__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
