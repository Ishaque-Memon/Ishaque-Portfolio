import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import navlinks from '@/data/navlinks.json'

const leftLinks = navlinks.slice(0, 3)
const rightLinks = navlinks.slice(3)

function NavLinks({ links, activeLink, onSelect }) {
  const containerRef = useRef(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const activeEl = container.querySelector('[data-active="true"]')
    if (activeEl) {
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        opacity: 1,
      })
    } else {
      setIndicator((s) => ({ ...s, opacity: 0 }))
    }
  }, [activeLink])

  return (
    <ul ref={containerRef} className="relative flex items-center gap-1">
      {/* Sliding pill indicator */}
      <span
        className="absolute top-0 h-full bg-primary rounded-full transition-all duration-300 ease-in-out pointer-events-none"
        style={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.opacity,
        }}
      />

      {links.map((link) => {
        const isActive = activeLink === link.href
        return (
          <li key={link.id}>
            <a
              href={link.href}
              data-active={isActive}
              onClick={() => onSelect(link.href)}
              className={cn(
                'relative z-10 block px-8 py-4 rounded-full text-sm font-medium transition-colors duration-200',
                isActive ? 'text-white' : 'text-gray-300 hover:text-white'
              )}
            >
              {link.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function Navbar() {
  const [activeLink, setActiveLink] = useState('#home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 80
      for (let i = navlinks.length - 1; i >= 0; i--) {
        const el = document.querySelector(navlinks[i].href)
        if (el && el.offsetTop <= scrollY) {
          setActiveLink(navlinks[i].href)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 pt-4">
      {/* ── Floating pill (desktop) ── */}
      <nav className="hidden md:flex items-center bg-dark-100 rounded-full shadow-2xl px-2 py-2 gap-2 w-full max-w-4xl">

        {/* Left links */}
        <div className="flex-1 flex justify-end pr-2">
          <NavLinks links={leftLinks} activeLink={activeLink} onSelect={setActiveLink} />
        </div>

        {/* Center logo */}
        <a
          href="#home"
          onClick={() => setActiveLink('#home')}
          className="flex-shrink-0 flex items-center gap-2"
        >
          <span className="w-11 h-11 rounded-full bg-primary flex items-center justify-center shadow-lg">
            <span className="text-white text-sm font-black tracking-tight">MI</span>
          </span>
          <span className="text-gray-300 text-sm font-bold tracking-wide">ISHAQ</span>
        </a>

        {/* Right links */}
        <div className="flex-1 flex justify-start pl-2">
          <NavLinks links={rightLinks} activeLink={activeLink} onSelect={setActiveLink} />
        </div>
      </nav>

      {/* ── Mobile pill ── */}
      <nav className="md:hidden flex items-center justify-between bg-dark-100 rounded-full shadow-2xl px-4 py-2 w-full max-w-sm">
        <a
          href="#home"
          onClick={() => setActiveLink('#home')}
          className="w-9 h-9 rounded-full bg-primary flex items-center justify-center"
        >
          <span className="text-white text-[10px] font-black">MI</span>
        </a>
        <button
          className="text-white p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-2 bg-dark-100 rounded-2xl shadow-2xl px-4 py-3 w-full max-w-sm">
          <ul className="flex flex-col gap-1">
            {navlinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => { setActiveLink(link.href); setMenuOpen(false) }}
                  className={cn(
                    'block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200',
                    activeLink === link.href
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
