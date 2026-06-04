import { motion } from 'framer-motion'

interface Internship {
  num: string
  role: string
  company: string
  companyInitial: string
  companyColor: string
  period: string
  location: string
  description: string
  skills: string[]
}

const internships: Internship[] = [
  {
    num: '01',
    role: 'Machine Learning, Deep Learning & Generative AI Intern',
    company: 'CellStrat',
    companyInitial: 'CS',
    companyColor: '#00cfff',
    period: 'May 2025 – Jun 2025',
    location: 'Remote',
    description:
      'Worked on real-world AI projects involving machine learning pipelines, deep learning model training, and generative AI applications in the healthcare domain.',
    skills: ['Python', 'Machine Learning', 'Deep Learning', 'Generative AI', 'Healthcare AI'],
  },
  {
    num: '02',
    role: 'AI & Full Stack Development Intern',
    company: 'Verzeo',
    companyInitial: 'VZ',
    companyColor: '#38bdf8',
    period: 'May 2024 – Jul 2024',
    location: 'Remote',
    description:
      'Built AI-powered web applications and integrated machine learning models into full-stack solutions using modern JavaScript frameworks and Python backends.',
    skills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'AI/ML'],
  },
]

/* Stair illustration — pure CSS/SVG, no external asset needed */
function StairIllustration() {
  const steps = [6, 5, 4, 3, 2, 1]
  return (
    <div className="stair-wrap" aria-hidden>
      {steps.map((step, i) => (
        <motion.div
          key={step}
          className="stair-step"
          style={{ height: `${step * 14}px` }}
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            delay: i * 0.18,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="exp-section">

      {/* ── Header row ── */}
      <div className="exp-header-row">
        <motion.div
          className="exp-title-wrap"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="exp-tag">EXPERIENCE</p>
          <h2 className="exp-heading">
            My <span>Experience</span>
          </h2>
          <div className="exp-line" />
          <p className="exp-desc">
            A journey of learning, collaborating, and building impactful
            solutions through real-world experience.
          </p>
        </motion.div>

        {/* Stair art — top right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <StairIllustration />
        </motion.div>
      </div>

      {/* ── Timeline ── */}
      <div className="exp-timeline">
        <div className="exp-timeline-line" />

        {internships.map((item, i) => (
          <motion.div
            key={item.num}
            className="exp-card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -5, transition: { duration: 0.22 } }}
          >
            {/* Date box */}
            <div className="exp-date-box">
              <span className="exp-date-num">{item.num}</span>
              <span className="exp-date-period">{item.period.replace(' – ', '\n–\n')}</span>
              <span className="exp-date-loc">{item.location}</span>
            </div>

            {/* Glowing dot on the line */}
            <div className="exp-dot-wrap">
              <div className="exp-dot" />
            </div>

            {/* Card body */}
            <div className="exp-body">
              {/* Company circle + info */}
              <div className="exp-body-top">
                <div
                  className="exp-company-circle"
                  style={{ borderColor: item.companyColor, boxShadow: `0 0 22px ${item.companyColor}55` }}
                >
                  <span style={{ color: item.companyColor }}>{item.companyInitial}</span>
                </div>

                <div className="exp-info">
                  <h3 className="exp-role">{item.role}</h3>
                  <h4 className="exp-company">{item.company}</h4>
                  <p className="exp-desc-text">{item.description}</p>

                  {/* Skill pills */}
                  <div className="exp-pills">
                    {item.skills.map(skill => (
                      <span key={skill} className="exp-pill">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        ))}
      </div>

    </section>
  )
}
