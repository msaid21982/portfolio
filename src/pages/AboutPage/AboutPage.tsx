import { PageHeader } from '../../components/PageHeader/PageHeader'
import { SkillGroupCard } from '../../components/SkillGroupCard/SkillGroupCard'
import { Timeline, type TimelineEntry } from '../../components/Timeline/Timeline'
import { profile } from '../../data/profile'
import './AboutPage.css'

const educationEntries: readonly TimelineEntry[] = profile.education.map((item) => ({
  id: item.id,
  period: item.period,
  title: item.degree,
  subtitle: item.program,
  text: item.institution,
}))

const experienceEntries: readonly TimelineEntry[] = profile.experience.map((item) => ({
  id: item.id,
  period: item.period,
  title: item.role,
  subtitle: item.organization,
  text: item.summary,
}))

export function AboutPage() {
  return (
    <div className="container">
      <title>{`About — ${profile.shortName}`}</title>

      <PageHeader eyebrow="About me" title="Between business" accent="and technology">
        <p>{profile.tagline}</p>
      </PageHeader>

      <section className="about-section reveal delay-3" aria-labelledby="story-title">
        <h2 id="story-title" className="about-section__label">
          Background
        </h2>
        <div className="about-section__body about-story">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="education-title">
        <h2 id="education-title" className="about-section__label">
          Education
        </h2>
        <div className="about-section__body">
          <Timeline entries={educationEntries} />
        </div>
      </section>

      <section className="about-section" aria-labelledby="skills-title">
        <h2 id="skills-title" className="about-section__label">
          Skills
        </h2>
        <div className="about-section__body skills-grid">
          {profile.skills.map((group) => (
            <SkillGroupCard key={group.id} group={group} />
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="experience-title">
        <h2 id="experience-title" className="about-section__label">
          Experience
        </h2>
        <div className="about-section__body">
          <Timeline entries={experienceEntries} />
        </div>
      </section>
    </div>
  )
}
