/**
 * HeroSection.jsx
 * Full-viewport hero with the 3D canvas behind the text.
 * Typewriter headline, gradient sub-text, animated CTA buttons,
 * scroll indicator, and animated stat counters.
 */
import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

// Lazy-load the heavy 3D canvas so the rest of the page is not blocked
const HeroCanvas = lazy(() => import('../3d/HeroCanvas'))

// ── Animated counter ─────────────────────────────────────────────────────────
function Counter({ end, suffix = '', label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      observer.disconnect()
      const duration = 2000
      const startTime = performance.now()
      const tick = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
        setCount(Math.round(eased * end))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end])

  return (
    <div ref={ref} className="text-center">
      <p className="text-3xl lg:text-4xl font-display font-bold gradient-text">
        {count}{suffix}
      </p>
      <p className="text-sm text-slate-400 mt-1">{label}</p>
    </div>
  )
}

// ── Typewriter words ─────────────────────────────────────────────────────────
const WORDS = ['Experiences', 'Products', 'Brands', 'Futures']

function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayed,  setDisplayed] = useState('')
  const [deleting,   setDeleting]  = useState(false)

  useEffect(() => {
    const word    = WORDS[wordIndex]
    const delay   = deleting ? 50 : 110
    const timeout = setTimeout(() => {
      if (!deleting && displayed.length < word.length) {
        setDisplayed(word.slice(0, displayed.length + 1))
      } else if (deleting && displayed.length > 0) {
        setDisplayed(word.slice(0, displayed.length - 1))
      } else if (!deleting && displayed.length === word.length) {
        setTimeout(() => setDeleting(true), 1800)
      } else if (deleting && displayed.length === 0) {
        setDeleting(false)
        setWordIndex((i) => (i + 1) % WORDS.length)
      }
    }, delay)
    return () => clearTimeout(timeout)
  }, [displayed, deleting, wordIndex])

  return (
    <span className="gradient-text">
      {displayed}
      <span className="animate-pulse text-purple-light">|</span>
    </span>
  )
}

// ── Main component ───────────────────────────────────────────────────────────
export default function HeroSection() {
  const smoothScroll = (href) => {
    const el = document.querySelector(href)
    if (el) {
      if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6 })
      else el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden bg-space"
    >
      {/* ── 3D Background Canvas ── */}
      <div className="absolute inset-0 z-0">
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-16 h-16 border-2 border-purple rounded-full animate-spin border-t-transparent" />
            </div>
          }
        >
          <HeroCanvas />
        </Suspense>
      </div>

      {/* Gradient mesh overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-mesh opacity-40 pointer-events-none" />

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 z-[2] bg-gradient-to-t from-space to-transparent pointer-events-none" />

      {/* ── Text content ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-purple/30 text-xs font-semibold tracking-widest text-purple-light mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
          DIGITAL INNOVATION STUDIO
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-display font-bold text-5xl sm:text-6xl lg:text-8xl leading-[1.05] tracking-tight mb-6 max-w-5xl"
        >
          We Craft Digital
          <br />
          <Typewriter />
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-slate-400 text-lg lg:text-xl max-w-xl leading-relaxed mb-10"
        >
          We blend immersive design, cutting-edge 3D technology, and strategic
          thinking to build digital products people remember.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={() => smoothScroll('#work')}
            className="group px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-purple to-cyan hover:scale-105 transition-all duration-300 glow-purple flex items-center gap-2"
          >
            View Our Work
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button
            onClick={() => smoothScroll('#about')}
            className="px-8 py-4 rounded-full font-semibold glass-card border border-white/10 hover:border-purple/50 hover:bg-purple/10 transition-all duration-300"
          >
            Learn More
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <p className="text-xs text-slate-500 tracking-widest">SCROLL</p>
          <div className="w-px h-12 bg-gradient-to-b from-purple to-transparent animate-float" />
        </motion.div>
      </div>

      {/* ── Stats bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-10 w-full max-w-3xl mx-auto px-6 pb-24 grid grid-cols-3 gap-6"
      >
        <Counter end={120} suffix="+" label="Projects Shipped" />
        <Counter end={98}  suffix="%" label="Client Satisfaction" />
        <Counter end={12}  suffix="y"  label="Years Experience"  />
      </motion.div>
    </section>
  )
}
