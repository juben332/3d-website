/**
 * AboutSection.jsx
 * Split layout: animated text + skill tags on the left,
 * interactive 3D globe scene on the right.
 */
import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const AboutCanvas = lazy(() => import('../3d/AboutCanvas'))

const skills = [
  '3D / WebGL', 'React & Next.js', 'Three.js', 'GSAP', 'Framer Motion',
  'UI / UX Design', 'TypeScript', 'Node.js', 'Shader Writing', 'Creative Direction',
]

const values = [
  {
    icon: '⬡',
    title: 'Precision Engineering',
    desc: 'Every pixel and polygon crafted with obsessive attention to detail.',
  },
  {
    icon: '◈',
    title: 'Creative Strategy',
    desc: 'We bridge the gap between bold ideas and technical execution.',
  },
  {
    icon: '◉',
    title: 'Performance First',
    desc: '60fps. Optimised. Accessible. No compromises.',
  },
]

function FadeIn({ children, delay = 0, direction = 'up' }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: direction === 'up' ? 40 : -40, x: direction === 'left' ? -40 : direction === 'right' ? 40 : 0 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 px-6 lg:px-12 overflow-hidden bg-space">
      {/* Background glow blobs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full bg-purple/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full bg-cyan/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* ── Left: Text content ── */}
        <div>
          <FadeIn delay={0}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-cyan px-3 py-1 rounded-full border border-cyan/30 bg-cyan/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              WHO WE ARE
            </span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-display font-bold text-4xl lg:text-6xl leading-tight mb-6">
              Where{' '}
              <span className="gradient-text">Creativity</span>
              <br />
              Meets Technology
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              NEXUS is a multidisciplinary digital studio specialising in immersive
              3D experiences, creative websites, and interactive installations.
              We don't just build things — we craft memorable digital moments.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-slate-400 leading-relaxed mb-10">
              Founded in 2012, our team of designers, developers, and 3D artists
              has shipped work for global brands, startups, and cultural institutions
              across 30+ countries.
            </p>
          </FadeIn>

          {/* Value pillars */}
          <div className="space-y-4 mb-10">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={0.35 + i * 0.1}>
                <div className="flex gap-4 p-4 glass-card hover:border-purple/30 transition-colors group">
                  <span className="text-2xl text-purple-light mt-0.5 group-hover:scale-110 transition-transform">
                    {v.icon}
                  </span>
                  <div>
                    <h3 className="font-semibold mb-1">{v.title}</h3>
                    <p className="text-sm text-slate-400">{v.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Skill tags */}
          <FadeIn delay={0.6}>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-xs font-medium rounded-full glass-card border border-white/10 hover:border-purple/40 hover:text-purple-light transition-colors cursor-default"
                >
                  {s}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* ── Right: 3D canvas ── */}
        <FadeIn delay={0.2} direction="right">
          <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden glass-card">
            {/* Inner glow border */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none z-10"
                 style={{ boxShadow: 'inset 0 0 60px rgba(6,182,212,0.08)' }} />

            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-12 h-12 border-2 border-cyan rounded-full animate-spin border-t-transparent" />
                </div>
              }
            >
              <AboutCanvas />
            </Suspense>

            {/* Corner labels */}
            <div className="absolute bottom-4 left-4 z-20 text-xs text-slate-500 font-mono">
              Interactive · Drag to rotate
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
