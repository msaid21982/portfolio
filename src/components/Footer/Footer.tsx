import { profile } from '../../data/profile'
import './Footer.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} {profile.name}
        </p>
        <ul className="footer__socials">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <a className="footer__social" href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
