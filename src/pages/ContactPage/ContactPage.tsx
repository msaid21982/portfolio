import { ContactForm } from '../../components/ContactForm/ContactForm'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { profile } from '../../data/profile'
import './ContactPage.css'

export function ContactPage() {
  return (
    <div className="container">
      <title>{`Contact — ${profile.shortName}`}</title>

      <PageHeader eyebrow="Contact" title="Let's build" accent="something useful">
        <p>Questions about my projects, an internship offer or an idea to discuss — send me a message.</p>
      </PageHeader>

      <div className="contact-layout">
        <aside className="contact-details reveal delay-3">
          <div className="contact-details__item">
            <span className="contact-details__label">Email</span>
            <a className="contact-details__value text-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <div className="contact-details__item">
            <span className="contact-details__label">Location</span>
            <span className="contact-details__value">{profile.location}</span>
          </div>
          <div className="contact-details__item">
            <span className="contact-details__label">Elsewhere</span>
            <ul className="contact-details__socials">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a className="text-link" href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="contact-layout__form reveal delay-4">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
