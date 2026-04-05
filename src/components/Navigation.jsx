/**
 * Navigation.jsx
 * Sticky glassmorphism nav bar with animated logo, nav links,
 * a CTA button, and a mobile hamburger menu.
 */
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About',    href: '#about'    },
  { label: 'Work',     href: '#work'     },
  { label: 'Story',    href: '#story'    },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navigation() {
  const [scrolled,    setScrolled]    = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [activeLink,  setActiveLink]  = useState('')

  // Detect scroll for nav background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight active section via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveLink('#' + e.target.id)
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const smoothScroll = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      // Use Lenis if available
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.6 })
      else el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 transition-all duration-500 ${
          scrolled ? 'py-3 glass-card rounded-none border-x-0 border-t-0' : 'py-6'
        }`}
        style={{ backdropFilter: scrolled ? 'blur(20px)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.__lenis?.scrollTo(0)}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 relative">
              <div className="absolute inset-0 bg-purple rounded-lg rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
              <div className="absolute inset-1.5 bg-space rounded-sm rotate-45" />
            </div>
            <span className="font-display font-bold text-xl tracking-widest gradient-text">
              NEXUS
            </span>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {links.map(({ label, href }) => (
              <li key={href}>
                <button
                  onClick={() => smoothScroll(href)}
                  className={`text-sm font-medium tracking-wide transition-colors relative group ${
                    activeLink === href ? 'text-purple-light' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-purple to-cyan transition-all duration-300 ${
                      activeLink === href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => smoothScroll('#contact')}
              className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-purple to-cyan hover:opacity-90 transition-opacity glow-purple"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-4 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 glass-card flex flex-col items-center justify-center gap-10 md:hidden"
            style={{ backdropFilter: 'blur(24px)' }}
          >
            {links.map(({ label, href }, i) => (
              <motion.button
                key={href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => smoothScroll(href)}
                className="text-3xl font-display font-bold hover:gradient-text transition-all"
              >
                {label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => smoothScroll('#contact')}
              className="mt-4 px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-purple to-cyan"
            >
              Let's Talk
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
