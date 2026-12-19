import type { SkillGroup } from '../../data/profile'
import './SkillGroupCard.css'

type SkillGroupCardProps = {
  group: SkillGroup
}

export function SkillGroupCard({ group }: SkillGroupCardProps) {
  return (
    <section className="skill-group">
      <h3 className="skill-group__title">{group.title}</h3>
      <ul className="skill-group__list">
        {group.skills.map((skill) => (
          <li key={skill} className="skill-group__item">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
