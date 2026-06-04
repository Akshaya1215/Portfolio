import { motion } from 'framer-motion'
import { FaReact, FaNodeJs } from 'react-icons/fa'
import { SiFigma, SiPython } from 'react-icons/si'

/* ── Timeline skills ── */
const timelineSkills = [
  { title: 'UI/UX Design',            desc: 'Designing intuitive and engaging user experiences that delight.' },
  { title: 'Frontend Development',    desc: 'Building responsive, modern interfaces with React & Tailwind.' },
  { title: 'Full Stack Development',  desc: 'Creating scalable applications from database to UI.' }
  
]

/* ── Stats ── */
const aboutStats = [
  { value: '5+',   label: 'Projects Built' },
  { value: '2+',   label: 'Internships' },
  { value: '500+', label: 'Problems Solved' },
  { value: '5+',   label: 'Hackathon Wins' },
]

/* ── Tech stack categories ── */
const techStack = [
  {
    cat: 'Frontend',
    color: '#00cfff',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    icon: <FaReact />,
  },
  {
    cat: 'Backend',
    color: '#38bdf8',
    items: ['Node.js', 'Java', 'Spring Boot', 'Python'],
    icon: <FaNodeJs />,
  },
  {
    cat: 'Design',
    color: '#a78bfa',
    items: ['Figma', 'UI/UX', 'Prototyping', 'Wireframing'],
    icon: <SiFigma />,
  },
  {
    cat: 'Data',
    color: '#34d399',
    items: ['MySql', 'MongoDB'],
    icon: <SiPython />,
  },
]

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: "easeOut" as const } },
})

export default function AboutSection() {
  return (
    <section id="about" className="about-section">

      {/* ── Heading ── */}
      <motion.div
        className="about-heading-wrap"
        variants={fadeUp(0)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="about-label">ABOUT ME</p>
        <h2 className="about-title">
          Crafting Digital Experiences<br />
          with <span>Design &amp; Technology</span>
        </h2>
      </motion.div>

      {/* ── Main 2-col grid ── */}
      <div className="about-grid">

        {/* LEFT — Timeline */}
        <motion.div
          className="about-timeline"
          variants={fadeUp(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {timelineSkills.map((item, i) => (
            <motion.div
              key={item.title}
              className="about-tl-item"
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: "easeOut" as const }}
            >
              <div className="about-tl-icon">{i + 1}</div>
              <div className="about-tl-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* RIGHT — Bio card */}
        <motion.div
          className="bio-card"
          variants={fadeUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p>I'm Akshaya K, an Electronics and Communication Engineering student at Sri Eshwar College of Engineering, passionate about building modern digital products.</p>
          <p>My journey began with UI/UX design and gradually evolved into frontend engineering, full-stack development, and AI-powered applications.</p>
          <p>I enjoy transforming ideas into visually engaging, user-focused, and scalable solutions that make a real impact.</p>
          <p>Through internships, hackathons, competitive programming, and personal projects, I continue to learn, build, and grow every day.</p>
          <div className="bio-signature">Akshaya K</div>
        </motion.div>

      </div>

      {/* ── Stats row ── */}
      <motion.div
        className="about-stats-row"
        variants={fadeUp(0.35)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {aboutStats.map((s, i) => (
          <motion.div
            key={s.label}
            className="about-stat-box"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4, scale: 1.04, transition: { duration: 0.18 } }}
          >
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Tech stack footer ── */}
      <motion.div
        className="about-tech-row"
        variants={fadeUp(0.45)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {techStack.map((t, i) => (
          <motion.div
            key={t.cat}
            className="about-tech-card"
            style={{ '--tc': t.color } as React.CSSProperties}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.18 } }}
          >
            <div className="about-tech-icon" style={{ color: t.color }}>{t.icon}</div>
            <h4 className="about-tech-cat" style={{ color: t.color }}>{t.cat}</h4>
            <ul className="about-tech-list">
              {t.items.map(it => <li key={it}>{it}</li>)}
            </ul>
          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}
