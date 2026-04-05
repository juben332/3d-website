/**
 * ProjectsSection.jsx
 * 3D tilt-card project grid with hover glow, category filter,
 * and GSAP-powered stagger reveal.
 */
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const CATEGORIES = ['All', 'WebGL', 'Branding', 'UX Design', 'Motion']

const PROJECTS = [
  {
    id: 1,
    title: 'Aurora Dashboard',
    category: 'WebGL',
    tags: ['Three.js', 'React', 'GSAP'],
    description: 'Real-time 3D data visualisation platform for financial analytics.',
    color: '#7c3aed',
    accent: '#a78bfa',
    icon: '◈',
    year: '2024',
  },
  {
    id: 2,
    title: 'Flux Brand Identity',
    category: 'Branding',
    tags: ['Identity', 'Motion', 'Print'],
    description: 'Full brand system with animated logo and 3D product renders.',
    color: '#06b6d4',
    accent: '#67e8f9',
    icon: '◉',
    year: '2024',
  },
  {
    id: 3,
    title: 'Orbit eCommerce',
    category: 'UX Design',
    tags: ['Figma', 'Prototyping', 'React'],
    description: 'Conversion-optimised storefront with immersive product viewer.',
    color: '#ec4899',
    accent: '#f9a8d4',
    icon: '⬡',
    year: '2023',
  },
  {
    id: 4,
    title: 'Vertex Music App',
    category: 'Motion',
    tags: ['Framer Motion', 'WebAudio', 'TypeScript'],
    description: 'Music streaming interface with real-time audio-reactive visuals.',
    color: '#f59e0b',
    accent: '#fde68a',
    icon: '◇',
    year: '2023',
  },
  {
    id: 5,
    title: 'Prism WebGL Gallery',
    category: 'WebGL',
    tags: ['Three.js', 'Custom Shaders', 'GLSL'],
    description: 'Immersive virtual art gallery with custom GLSL light scattering.',
    color: '#10b981',
    accent: '#6ee7b7',
    icon: '△',
    year: '2024',
  },
  {
    id: 6,
    title: 'Nova SaaS Platform',
    category: 'UX Design',
    tags: ['Design System', 'Figma', 'React'],
    description: 'End-to-end design system and frontend for a B2B analytics SaaS.',
    color: '#8b5cf6',
    accent: '#c4b5fd',
    icon: '✦',
    year: '2023',
  },
]

// ── 3D tilt card ─────────────────────────────────────────────────────────────
function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const { ref: inViewRef, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const setRef = (el) => {
    cardRef.current = el
    inViewRef(el)
  }

  // Mouse-driven 3D tilt
  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    card.style.transform = `perspective(800px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale3d(1.04,1.04,1.04)`
    card.style.transition = 'transform 0.1s ease'
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)'
      cardRef.current.style.transition = 'transform 0.4s ease'
    }
  }

  return (
    <motion.div
      ref={setRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card glass-card overflow-hidden group cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Coloured top accent */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${project.color}, ${project.accent})` }}
      />

      {/* Card inner glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ boxShadow: `inset 0 0 40px ${project.color}22` }}
      />

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold"
            style={{ background: `${project.color}22`, color: project.accent }}
          >
            {project.icon}
          </div>
          <span className="text-xs text-slate-500 font-mono mt-1">{project.year}</span>
        </div>

        <h3 className="font-display font-bold text-xl mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-xs font-medium"
              style={{ background: `${project.color}22`, color: project.accent }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* "View case study" CTA */}
        <div className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
             style={{ color: project.accent }}>
          View Case Study
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function ProjectsSection() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === active)

  return (
    <section id="work" className="relative py-32 px-6 lg:px-12 overflow-hidden bg-space">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-purple-light px-3 py-1 rounded-full border border-purple/30 bg-purple/5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple animate-pulse" />
            SELECTED WORK
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-4xl lg:text-6xl mb-4"
          >
            Projects That{' '}
            <span className="gradient-text">Redefine</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            A selection of our most impactful digital experiences, products, and campaigns.
          </motion.p>
        </div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-purple to-cyan text-white'
                  : 'glass-card text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <button className="group px-8 py-4 rounded-full font-semibold glass-card border border-white/10 hover:border-purple/50 hover:bg-purple/10 transition-all duration-300 flex items-center gap-2 mx-auto">
            View All Projects
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
