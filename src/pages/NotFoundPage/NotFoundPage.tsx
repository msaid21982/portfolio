import { ButtonLink } from '../../components/Button/Button'
import { profile } from '../../data/profile'
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <section className="not-found container">
      <title>{`Page not found — ${profile.shortName}`}</title>
      <p className="not-found__code reveal">404</p>
      <h1 className="not-found__title reveal delay-1">
        This page doesn&apos;t <em>exist</em>
      </h1>
      <p className="not-found__text reveal delay-2">
        The link may be broken or the page may have been moved.
      </p>
      <div className="reveal delay-3">
        <ButtonLink to="/">Back to home</ButtonLink>
      </div>
    </section>
  )
}
