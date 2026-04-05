/**
 * VideoSection.jsx
 * Lazy-loaded YouTube embed with a custom play button overlay,
 * decorative 3D-looking frame, and a process timeline.
 *
 * VIDEO IDs — replace these with your own YouTube video IDs.
 * Current IDs are publicly available Creative Commons / promotional videos.
 */
import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Replace with any YouTube video IDs you want to feature
const FEATURED_VIDEO = {
  id: 'LXb3EKWsInQ',   // Replace: Big Bang Theory clip used as placeholder
  title: 'The NEXUS Process — How We Build Digital Experiences',
  description:
    'A behind-the-scenes look at how our team approaches creative challenges, from the first sketch to the final pixel.',
}

const PROCESS_STEPS = [
  { num: '01', title: 'Discover',  desc: 'Deep-dive research into your brand, users, and competitive landscape.' },
  { num: '02', title: 'Design',    desc: '3D prototypes, motion explorations, and interactive wireframes.' },
  { num: '03', title: 'Develop',   desc: 'High-performance frontend built for 60fps on every device.' },
  { num: '04', title: 'Deliver',   desc: 'Rigorous QA, zero-downtime deployment, and ongoing support.' },
]

// ── Lazy YouTube player ───────────────────────────────────────────────────────
function YouTubeEmbed({ videoId, title }) {
  const [loaded, setLoaded] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  // Only render the iframe after user clicks play (true lazy load)
  return (
    <div
      ref={ref}
      className="relative w-full aspect-video rounded-2xl overflow-hidden glass-card group"
    >
      {/* Decorative gradient border */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(6,182,212,0.3) 50%, rgba(236,72,153,0.3) 100%)',
          padding: '1px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Thumbnail & play button (shown before iframe loads) */}
      {!loaded && inView && (
        <>
          {/* YouTube thumbnail via CDN */}
          <img
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              // Fall back to hqdefault if maxresdefault doesn't exist
              e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
            }}
          />

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-space/60 group-hover:bg-space/40 transition-colors" />

          {/* Play button */}
          <button
            onClick={() => setLoaded(true)}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center z-20"
          >
            <div className="relative">
              {/* Pulsing ring */}
              <div className="absolute inset-0 rounded-full bg-purple/30 animate-ping scale-110" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple to-cyan flex items-center justify-center shadow-2xl glow-purple hover:scale-110 transition-transform duration-300">
                {/* Play triangle */}
                <svg className="w-8 h-8 ml-1 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </button>

          {/* Label */}
          <div className="absolute bottom-6 left-6 z-20">
            <p className="text-xs text-slate-400 font-mono mb-1">▶ WATCH FILM</p>
            <p className="font-display font-semibold text-white text-sm max-w-xs">{title}</p>
          </div>
        </>
      )}

      {/* Iframe — only rendered after click (true lazy load) */}
      {loaded && (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&color=white`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      )}

      {/* Skeleton while thumbnail hasn't loaded yet */}
      {!inView && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple/10 to-cyan/10 animate-pulse" />
      )}
    </div>
  )
}

// ── Main section ──────────────────────────────────────────────────────────────
export default function VideoSection() {
  return (
    <section id="story" className="relative py-32 px-6 lg:px-12 overflow-hidden bg-space">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-pink/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-pink px-3 py-1 rounded-full border border-pink/30 bg-pink/5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-pink animate-pulse" />
            OUR STORY
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl lg:text-6xl mb-4"
          >
            Crafted With{' '}
            <span className="gradient-text">Purpose</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Watch how we transform abstract briefs into breathtaking digital realities.
          </motion.p>
        </div>

        {/* Video player */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <YouTubeEmbed videoId={FEATURED_VIDEO.id} title={FEATURED_VIDEO.title} />
          <p className="text-center text-slate-500 text-sm mt-4">{FEATURED_VIDEO.description}</p>
        </motion.div>

        {/* Process timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-purple/40 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-center group"
              >
                {/* Number circle */}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full glass-card border border-purple/30 mb-4 group-hover:border-purple/70 group-hover:glow-purple transition-all duration-300 mx-auto">
                  <span className="font-display font-bold text-sm gradient-text">{step.num}</span>
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
