import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

export type ProjectItem = {
  title: string
  description: string
  tech: string[]
  github: string
  demo?: string
  type?: 'mobile' | 'web'   // controls device frame
  video?: string             // mp4 — shown in device frame
  image?: string             // fallback static image
}

/* ── Mobile phone frame ── */
function MobileFrame({ video, isActive }: { video: string; isActive: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (!ref.current) return
    isActive ? ref.current.play().catch(() => {}) : ref.current.pause()
  }, [isActive])

  return (
    <div className="device-mobile">
      <div className="device-mobile__notch" />
      <video
        ref={ref}
        src={video}
        className="device-mobile__screen"
        loop muted playsInline preload="metadata"
      />
    </div>
  )
}

/* ── Laptop frame ── */
function LaptopFrame({ video, isActive }: { video: string; isActive: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    if (!ref.current) return
    isActive ? ref.current.play().catch(() => {}) : ref.current.pause()
  }, [isActive])

  return (
    <div className="device-laptop">
      <div className="device-laptop__lid">
        <video
          ref={ref}
          src={video}
          className="device-laptop__screen"
          loop muted playsInline preload="metadata"
        />
      </div>
      <div className="device-laptop__base">
        <div className="device-laptop__notch" />
      </div>
    </div>
  )
}

/* ── Placeholder (no media yet) ── */
function Placeholder() {
  return (
    <div className="cf-placeholder">
      <span>📁</span>
      <p>Preview Coming Soon</p>
    </div>
  )
}

type Props = { items: ProjectItem[] }

export default function CoverflowCarousel({ items }: Props) {
  const [active, setActive] = useState(0)

  const prev = () => setActive(a => (a === 0 ? items.length - 1 : a - 1))
  const next = () => setActive(a => (a === items.length - 1 ? 0 : a + 1))

  return (
    <div className="cf-root">

      {/* ── 3-D card track ── */}
      <div className="cf-track">
        {items.map((item, index) => {
          const offset   = index - active
          const isActive = offset === 0
          const hidden   = Math.abs(offset) > 2

          return (
            <motion.div
              key={index}
              className={`cf-card ${isActive ? 'cf-card--active' : ''}`}
              animate={{
                x:       offset * 340,
                rotateY: offset * -45,
                scale:   isActive ? 1 : 0.72,
                opacity: hidden ? 0 : isActive ? 1 : 0.38,
                zIndex:  isActive ? 10 : 5 - Math.abs(offset),
              }}
              transition={{ duration: 0.7, ease: "easeOut" as const }}
              onClick={() => !isActive && setActive(index)}
              style={{ cursor: isActive ? 'default' : 'pointer' }}
            >

              {/* ── Preview area ── */}
              <div className="cf-preview">
                {item.video && item.type === 'mobile' ? (
                  <MobileFrame video={item.video} isActive={isActive} />
                ) : item.video && item.type === 'web' ? (
                  <LaptopFrame video={item.video} isActive={isActive} />
                ) : item.image ? (
                  <img src={item.image} alt={item.title} className="cf-image" />
                ) : (
                  <Placeholder />
                )}
              </div>

              {/* ── Info ── */}
              <div className="cf-info">
                <h3 className="cf-title">{item.title}</h3>
                <p className="cf-desc">{item.description}</p>

                <div className="cf-tech-row">
                  {item.tech.map(t => (
                    <span key={t} className="cf-tech-pill">{t}</span>
                  ))}
                </div>

                <div className="cf-links">
                  {item.github && item.github !== '#' && (
                    <a href={item.github} target="_blank" rel="noreferrer"
                      className="cf-link cf-link--github"
                      onClick={e => e.stopPropagation()}>
                      <FaGithub /> GitHub
                    </a>
                  )}
                  {item.demo && item.demo !== '#' && (
                    <a href={item.demo} target="_blank" rel="noreferrer"
                      className="cf-link cf-link--demo"
                      onClick={e => e.stopPropagation()}>
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          )
        })}
      </div>

      {/* Nav */}
      <button className="cf-nav cf-nav--prev" onClick={prev} aria-label="Previous"><FaChevronLeft /></button>
      <button className="cf-nav cf-nav--next" onClick={next} aria-label="Next"><FaChevronRight /></button>

      {/* Dots */}
      <div className="cf-dots">
        {items.map((_, i) => (
          <button key={i}
            className={`cf-dot ${i === active ? 'cf-dot--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

    </div>
  )
}
