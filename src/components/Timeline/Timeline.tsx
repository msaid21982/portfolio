import './Timeline.css'

export type TimelineEntry = {
  id: string
  period: string
  title: string
  subtitle: string
  text: string | null
}

type TimelineProps = {
  entries: readonly TimelineEntry[]
}

export function Timeline({ entries }: TimelineProps) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={entry.id} className="timeline__item">
          <span className="timeline__period">{entry.period}</span>
          <div className="timeline__body">
            <h3 className="timeline__title">{entry.title}</h3>
            <p className="timeline__subtitle">{entry.subtitle}</p>
            {entry.text === null ? null : <p className="timeline__text">{entry.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
