import { useEffect, useState } from 'react'
import { img } from '../images.js'

const SECTION_TABS = [
  { id: 'destinations', label: 'Destinations' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ route }) {
  const [solid, setSolid] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  useEffect(() => {
    if (route === 'destination-details') {
      setActiveTab('destinations')
    } else if (route === 'our-yachts') {
      setActiveTab('yacht-rent')
    } else if (route === 'blog' || route === 'blog-details' || route === 'blog-category') {
      setActiveTab('blog')
    } else if (route === 'contact') {
      setActiveTab('contact')
    } else {
      setActiveTab('home')
    }
  }, [route])

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 60)

      if (route === 'contact') {
        setActiveTab('contact')
        return
      }

      if (route === 'our-yachts') {
        setActiveTab('yacht-rent')
        return
      }

      if (route === 'blog' || route === 'blog-details' || route === 'blog-category') {
        setActiveTab('blog')
        return
      }

      if (route === 'destination-details') {
        const scrollBottom = window.scrollY + window.innerHeight
        if (scrollBottom >= document.documentElement.scrollHeight - 40) {
          setActiveTab('contact')
        } else {
          setActiveTab('destinations')
        }
        return
      }

      if (window.scrollY < 160) {
        setActiveTab('home')
        return
      }

      const scrollBottom = window.scrollY + window.innerHeight
      if (scrollBottom >= document.documentElement.scrollHeight - 40) {
        setActiveTab('contact')
        return
      }

      const offset = 130
      let current = 'home'
      for (const { id } of SECTION_TABS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id
        }
      }
      setActiveTab(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [route])

  const closeMobileMenu = () => {
    const navEl = document.getElementById('mainNav')
    if (navEl && navEl.classList.contains('show')) {
      navEl.classList.remove('show')
    }
  }

  const handleHomeClick = (e, targetHash) => {
    closeMobileMenu()
    setActiveTab('home')
    if (window.location.hash === targetHash || (targetHash === '#/' && window.location.hash === '')) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSectionClick = (e, id) => {
    e.preventDefault()
    closeMobileMenu()
    setActiveTab(id)

    if (id === 'contact') {
      if (window.location.hash === '#/contact') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        window.location.hash = '#/contact'
      }
      return
    }

    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      return
    }

    if (id === 'destinations') {
      window.location.hash = '#/destination-details'
      return
    }

    window.location.hash = '#/'
    window.setTimeout(() => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }, 80)
  }

  return (
    <nav className={`navbar navbar-expand-lg fixed-top site-nav ${solid || route === 'home-two' || route === 'our-yachts' || route === 'blog' || route === 'blog-details' || route === 'blog-category' || route === 'contact' || route === 'destination-details' ? 'nav-solid' : ''}`}>
      <div className="container">
        <a className="navbar-brand" href="#/" onClick={(e) => handleHomeClick(e, '#/')}>
          <img src={img('shared/logo-navbar.png')} alt="Tripzap" className="brand-logo" />
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list text-white fs-2" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item dropdown">
              <a
                className={`nav-link dropdown-toggle ${activeTab === 'home' ? 'active' : ''}`}
                href="#/"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Home
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a
                    className={`dropdown-item ${route === 'home' ? 'active' : ''}`}
                    href="#/"
                    onClick={(e) => handleHomeClick(e, '#/')}
                  >
                    Home One
                  </a>
                </li>
                <li>
                  <a
                    className={`dropdown-item ${route === 'home-two' ? 'active' : ''}`}
                    href="#/home-two"
                    onClick={(e) => handleHomeClick(e, '#/home-two')}
                  >
                    Home Two
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a
                className={`nav-link dropdown-toggle ${activeTab === 'yacht-rent' ? 'active' : ''}`}
                href="#/our-yachts"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Yacht Rent
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a
                    className={`dropdown-item ${route === 'our-yachts' ? 'active' : ''}`}
                    href="#/our-yachts"
                    onClick={(e) => handleHomeClick(e, '#/our-yachts')}
                  >
                    Our Yachts
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${activeTab === 'destinations' ? 'active' : ''}`}
                href="#destinations"
                onClick={(e) => handleSectionClick(e, 'destinations')}
              >
                Destinations
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                className={`nav-link dropdown-toggle ${activeTab === 'blog' ? 'active' : ''}`}
                href="#/blog"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Blog
              </a>
              <ul className="dropdown-menu">
                <li>
                  <a
                    className={`dropdown-item ${route === 'blog' ? 'active' : ''}`}
                    href="#/blog"
                    onClick={(e) => handleHomeClick(e, '#/blog')}
                  >
                    Blog Grid
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
                href="#contact"
                onClick={(e) => handleSectionClick(e, 'contact')}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
