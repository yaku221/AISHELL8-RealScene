import { useEffect, useState } from 'react'
import { navigationItems } from '../data/navigation.js'
import { MenuIcon } from './Icons.jsx'

export default function SiteHeader() {
  const [activeId, setActiveId] = useState('about')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    // The initial fragment can resolve before React has mounted the sections.
    if (window.location.hash && window.scrollY === 0) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }

    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    const sections = navigationItems
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)
    const sectionHeadings = sections.map((section) => section.querySelector('h2') ?? section)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.closest('section').id)
      },
      { rootMargin: '-10% 0px -10% 0px', threshold: [0, 0.2, 0.6] },
    )
    sectionHeadings.forEach((heading) => observer.observe(heading))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const handleNavigation = (event, href, id) => {
    const target = document.querySelector(href)
    if (!target) return
    event.preventDefault()
    const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 0
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    if (window.location.hash !== href) window.history.pushState(null, '', href)
    window.scrollTo({ top, behavior })
    setActiveId(id)
    closeMenu()
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="AISHELL8-RealScene home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">A8R</span>
          <span>AISHELL8-RealScene</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <MenuIcon open={menuOpen} />
        </button>
        <nav id="primary-navigation" aria-label="Primary" className={menuOpen ? 'is-open' : ''}>
          <ul>
            {navigationItems.map(({ label, href }) => {
              const id = href.slice(1)
              return (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={activeId === id ? 'location' : undefined}
                    onClick={(event) => handleNavigation(event, href, id)}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
