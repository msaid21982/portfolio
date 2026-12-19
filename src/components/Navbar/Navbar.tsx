import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { profile } from '../../data/profile'
import './Navbar.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => {
    setIsOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__mark">{profile.shortName.charAt(0)}</span>
          <span className="navbar__name">{profile.shortName}</span>
        </Link>

        <button
          type="button"
          className={isOpen ? 'navbar__toggle navbar__toggle--open' : 'navbar__toggle'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setIsOpen((open) => !open)
          }}
        >
          <span className="visually-hidden">{isOpen ? 'Close menu' : 'Open menu'}</span>
          <span className="navbar__toggle-line" />
          <span className="navbar__toggle-line" />
        </button>

        <nav
          id="primary-navigation"
          className={isOpen ? 'navbar__nav navbar__nav--open' : 'navbar__nav'}
          aria-label="Main"
        >
          <ul className="navbar__list">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
                  }
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
