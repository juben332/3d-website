/**
 * App.jsx
 * Root component: assembles all sections, renders the custom cursor,
 * and includes a scrolling marquee ticker between sections.
 */
import { useEffect, useRef } from 'react'
import Navigation      from './components/Navigation'
import HeroSection     from './components/sections/HeroSection'
import AboutSection    from './components/sections/AboutSection'
import ProjectsSection from './components/sections/ProjectsSection'
import VideoSection    from './components/sections/VideoSection'
import ContactSection  from './components/sections/ContactSection'

// ── Marquee ticker ────────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  'WebGL Experiences', '✦', '3D Interfaces', '✦', 'Creative Branding',
  '✦', 'Motion Design', '✦', 'Interactive Art', '✦', 'Full-Stack Dev',
  '✦', 'Design Systems', '✦', 'Immersive Worlds', '✦',
]

function Marquee({ reverse = false }) {
  // Duplicate items so the scroll loops seamlessly
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="overflow-hidden border-y border-white/5 py-4 select-none">
      <div
        className="marquee-track"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className={`whitespace-nowrap px-6 text-sm font-medium tracking-wide ${
              item === '✦' ? 'text-purple/60' : 'text-slate-500'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Custom cursor ─────────────────────────────────────────────────────────────
function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let ringX = 0, ringY = 0
    let raf

    const onMove = (e) => {
      const { clientX: x, clientY: y } = e
      dot.style.left = x + 'px'
      dot.style.top  = y + 'px'

      // Smooth ring follows with lag
      const tick = () => {
        ringX += (x - ringX) * 0.15
        ringY += (y - ringY) * 0.15
        ring.style.left = ringX + 'px'
        ring.style.top  = ringY + 'px'
        raf = requestAnimationFrame(tick)
      }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="relative bg-space text-white overflow-x-hidden">
      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Sticky navigation */}
      <Navigation />

      {/* ── Main content ── */}
      <main>
        {/* 1. Hero */}
        <HeroSection />

        {/* Ticker strip */}
        <Marquee />

        {/* 2. About */}
        <AboutSection />

        {/* Ticker strip (reversed) */}
        <Marquee reverse />

        {/* 3. Projects */}
        <ProjectsSection />

        {/* 4. Video / Story */}
        <VideoSection />

        {/* 5. Contact */}
        <ContactSection />
      </main>
    </div>
  )
}
