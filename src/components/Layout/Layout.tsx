import { Outlet } from 'react-router'
import { Navbar } from '../Navbar/Navbar'
import { Footer } from '../Footer/Footer'
import { ScrollToTop } from '../ScrollToTop/ScrollToTop'
import './Layout.css'

export function Layout() {
  return (
    <div className="layout">
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
