import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import OrbitRing from './OrbitRing'
import Planet from './Planet'
import { skills } from './SkillData'

import reactImg    from '../../assets/skills/react.png'
import tsImg       from '../../assets/skills/typescript.png'
import jsImg       from '../../assets/skills/javascript.png'
import nextImg     from '../../assets/skills/nextjs.png'
import mongoImg    from '../../assets/skills/mongodb.png'
import mysqlImg    from '../../assets/skills/mysql.png'
import githubImg   from '../../assets/skills/github.png'
import javaImg     from '../../assets/skills/java.png'
import htmlImg     from '../../assets/skills/html.png'
import cssImg      from '../../assets/skills/css.png'
import tailwindImg from '../../assets/skills/tailwind.png'
import springImg   from '../../assets/skills/springboot.png'
import figmaImg    from '../../assets/skills/figma.png'
import nodeImg     from '../../assets/skills/node.svg'

const showcaseSkills = [
  { img: reactImg,    name: 'React.js' },
  { img: nextImg,     name: 'Next.js' },
  { img: tsImg,       name: 'TypeScript' },
  { img: jsImg,       name: 'JavaScript' },
  { img: tailwindImg, name: 'Tailwind CSS' },
  { img: nodeImg,     name: 'Node.js' },
  { img: mongoImg,    name: 'MongoDB' },
  { img: mysqlImg,    name: 'MySQL' },
  { img: javaImg,     name: 'Java' },
  { img: springImg,   name: 'Spring Boot' },
  { img: htmlImg,     name: 'HTML5' },
  { img: cssImg,      name: 'CSS3' },
  { img: githubImg,   name: 'Git & GitHub' },
  { img: figmaImg,    name: 'Figma' },
]

const rings = [
  { radius: 4,   z: -1.5 },
  { radius: 6,   z: -0.5 },
  { radius: 8.5, z:  0.5 },
  { radius: 11,  z:  1.5 },
]

export default function PremiumSkillGalaxy() {
  const [exploreMode, setExploreMode] = useState(false)

  return (
    <div className="galaxy-shell">

      {/* ── GALAXY CANVAS ── */}
      <AnimatePresence>
        {!exploreMode && (
          <motion.div
            key="canvas"
            className="galaxy-canvas-wrap"
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.88,
              transition: { duration: 0.55, ease: 'easeInOut' },
            }}
          >
            <Canvas
              gl={{ alpha: true }}
              camera={{ position: [0, 8, 18], fov: 45 }}
            >
              <ambientLight intensity={0.45} />
              <pointLight position={[0, 0, 0]} color="#00CFFF" intensity={6} />
              <directionalLight position={[5, 5, 5]} intensity={1} />

              {/* Core sphere */}
              <mesh>
                <sphereGeometry args={[0.85, 64, 64]} />
                <meshBasicMaterial color="#00CFFF" />
              </mesh>

              {rings.map((ring, i) => (
                <OrbitRing key={i} radius={ring.radius} />
              ))}

              {skills.map((skill, i) => {
                const ring = rings[skill.orbit - 1]
                return (
                  <Planet
                    key={i}
                    icon={skill.icon}
                    radius={ring.radius}
                    speed={0.15}
                    angle={(skill.angle * Math.PI) / 180}
                    zOffset={ring.z}
                  />
                )
              })}
            </Canvas>

            {/* Explore button centered over the canvas */}
            <button
              className="explore-btn"
              onClick={() => setExploreMode(true)}
              aria-label="Explore Skills"
            >
              <span className="explore-btn-pulse" />
              <span className="explore-btn-label">Explore<br />Skills</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SKILL SHOWCASE ── */}
      <AnimatePresence>
        {exploreMode && (
          <motion.div
            key="showcase"
            className="skill-showcase-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            {/* Header */}
            <motion.div
              className="skill-showcase-header"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.05, duration: 0.5 } }}
            >
              <p className="skill-showcase-sub">TECHNICAL SKILLS</p>
              <h3 className="skill-showcase-title">Full Stack Arsenal</h3>
            </motion.div>

            {/* Skill cards grid */}
            <div className="skill-showcase-grid">
              {showcaseSkills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  className="skill-showcase-card"
                  initial={{ opacity: 0, y: 40, scale: 0.82 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.12 + i * 0.07,
                    duration: 0.44,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -5,
                    scale: 1.06,
                    transition: { duration: 0.18 },
                  }}
                >
                  <div className="skill-showcase-icon">
                    <img src={skill.img} alt={skill.name} draggable={false} />
                  </div>
                  <span className="skill-showcase-name">{skill.name}</span>
                </motion.div>
              ))}
            </div>

            {/* Back button */}
            <motion.button
              className="back-galaxy-btn"
              onClick={() => setExploreMode(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.4 } }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
            >
              ← Back To Galaxy
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
