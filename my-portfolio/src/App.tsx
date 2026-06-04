import { useEffect, useState, useRef, type MouseEvent } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaInstagram, FaHome, FaArrowRight, FaDownload } from 'react-icons/fa'
import { SiReact as _SiReact } from 'react-icons/si'
import {
  FiMail,
  FiMapPin,
  FiPhoneCall,
  FiUser,
  FiCode,
  FiFolder,
  FiBriefcase,
  FiAward
} from 'react-icons/fi'

import AboutSection from './components/AboutSection'
import AchievementCarousel from './components/AchievementCarousel'
import ExperienceSection from './components/ExperienceSection'
import CursorLiquid from './components/CursorLiquid'

import profilePng from './assets/portfolio.png'
import achieveIIT from './assets/achievements/iit-mardrs.jpeg'
import achieveSona from './assets/achievements/sona-winner.jpeg'
import achieveKEC from './assets/achievements/kec-winner.png'
import achieveIrish from './assets/achievements/irish-winner.png'
import achieveSECE from './assets/achievements/sece-winner.jpeg'
import verveVideo         from './assets/projects/verve.mp4'
import ecoTraceVideo      from './assets/projects/eco-trace.mp4'
import dataExtractorVideo from './assets/projects/data-extractor.mp4'
import PremiumSkillGalaxy from './components/PremiumSkillGalaxy/index'
import CoverflowCarousel from './components/CoverflowCarousel/CoverflowCarousel'
import oxocare from './assets/projects/oxocare.mp4'

const navItems = [
  { id:'home', label:'Home', icon:<FaHome/> },
  { id:'about', label:'About', icon:<FiUser/> },
  { id:'skills', label:'Skills', icon:<FiCode/> },
  { id:'projects', label:'Projects', icon:<FiFolder/> },
  { id:'experience', label:'Experience', icon:<FiBriefcase/> },
  { id:'achievements', label:'Achievements', icon:<FiAward/> },
  { id:'contact', label:'Contact', icon:<FiMail/> }
]
const stats = [
  { value: '5+', label: 'Projects' },
  { value: '2+', label: 'Internships' },
  { value: '5+', label: 'Wins' },
  { value: '500+', label: 'Problems Solved' },
]

const projectItems = [
  {
    title: 'OxoCare',
    description: 'Mobile application that converts medical reports into structured patient records.',
    tech: ['Kotlin', 'Android', 'Firebase'],
    github: 'https://github.com/Akshaya1215/OXOCARE',
    demo: '#',
    type: 'mobile' as const,
    video: oxocare,
    image: undefined,
  },
  
  {
    title: 'Data-Extractor',
    description: 'is an AI-powered bank statement processing platform that automatically extracts transaction data from PDFs and images, categorizes financial records, and generates structured reports, insights, and spreadsheets.',
    tech: ['React.js',
'Vite',
'JavaScript (ES6+)',
'CSS3','Node.js', 'MySQL','Python','doctr OCR'],
    github: 'https://github.com/Akshaya1215/Agentica-Data-Extractor',
    demo: '#',
    type: 'web' as const,
    video: dataExtractorVideo,
    image: undefined,
  },
  
    
  {
    title: 'Verve',
    description: 'Nutrition and wellness application providing personalized meal recommendations and health management support.',
    tech: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/akshayak06/verve',
    demo: '#',
    type: 'mobile' as const,
    video: verveVideo,
    image: undefined,
  },

  {
    title: 'Eco Trace',
    description: 'Sustainability-focused platform for monitoring and analyzing environmental impact.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
    github: 'https://github.com/Akshaya1215/EcoTrace',
    demo: '#',
    type: 'web' as const,
    video: ecoTraceVideo,
    image: undefined,
  },
]

const achievementItems = [
  {
    title: 'Techgyan Android App Development Hackathon',
    place: 'IIT Madras',
    year: '2025',
    image: achieveIIT,
  },
  {
    title: "Appathon'25",
    place: 'Sona College of Technology',
    year: '2025',
    image: achieveSona,
  },
  {
    title: 'Mescia 2k25',
    place: 'KEC Perundurai',
    year: '2025',
    image: achieveKEC,
  },
  {
    title: 'IRISH 2025',
    place: 'P.A. College Pollachi',
    year: '2025',
    image: achieveIrish,
  },
  {
    title: 'SECE Annual Event - "youngest team for active involvement & outstanding achievements in high-level competitions."',
    place: 'Sri Eshwar College of Engineering',
    year: '2025',
    image: achieveSECE,
  },
]

const motionFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function App() {
  const [loading, setLoading] = useState(true)
  const [mouse, setMouse] = useState({ x: 0, y: 0, show: false })
  const seeded = (n: number) => {
    return Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1
  }
  const initialParticles = Array.from({ length: 18 }).map((_, i) => {
    const r1 = seeded(i + 1)
    const r2 = seeded(i + 37)
    const r3 = seeded(i + 73)
    const r4 = seeded(i + 97)
    return {
      left: `${Math.round(r1 * 100)}%`,
      top: `${Math.round(80 + r2 * 40)}%`,
      size: Math.round(4 + r3 * 8),
      delay: `${Math.round(r4 * 6)}s`,
    }
  })
  const [particles] = useState<{ left: string; top: string; size: number; delay: string }[]>(initialParticles)
  const mainRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850)
    return () => window.clearTimeout(timer)
  }, [])

  
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    setMouse({ x: e.clientX, y: e.clientY, show: true })
  }
  const handleMouseLeave = () => setMouse((s) => ({ ...s, show: false }))
  const [pulse, setPulse] = useState(false)
  const handleClick = () => {
    setPulse(true)
    window.setTimeout(() => setPulse(false), 640)
  }

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary text-primary">
        <div className="flex items-center gap-4 rounded-[28px] border border-cyan/15 bg-[#071421]/95 px-7 py-6 shadow-[0_0_80px_rgba(0,207,255,0.18)]">
          <span className="inline-flex h-14 w-14 animate-spin rounded-full border-4 border-cyan/20 border-t-cyan-400" />
          <div>
            <p className="text-sm uppercase tracking-[0.33em] text-secondary">Loading portfolio</p>
            <p className="text-xs text-secondary/80">Preparing neon experience...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div ref={mainRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} onClick={handleClick} className="min-h-screen bg-primary text-primary">
      <CursorLiquid />
      {/* CSS fallback grid */}
      <div className="bg-grid" aria-hidden />
      {/* background subtle particles (CSS) */}
      <div className="particles">
        {particles.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={{ left: p.left, top: p.top, width: `${p.size}px`, height: `${p.size}px`, animationDelay: p.delay }}
          />
        ))}
      </div>
      <div className={`mouse-glow ${pulse ? 'pulse' : ''}`} style={{ left: mouse.x, top: mouse.y, opacity: mouse.show ? 1 : 0 }} />
      

      <main className="relative min-h-screen">
       
  
  {/* LEFT SIDEBAR */}
  <aside className="fixed left-0 top-0 h-screen w-[220px] bg-[#060d18] border-r border-white/8 flex flex-col items-center pt-10 pb-6 z-50">

    {/* Profile image with glow ring */}
    <div className="relative">
      <div className="absolute inset-0 rounded-full bg-cyan/20 blur-xl" />
      <div className="relative w-[100px] h-[100px] rounded-full border-2 border-cyan/60 p-[3px] bg-gradient-to-b from-cyan/30 to-transparent">
        <img
          src={profilePng}
          alt="Profile"
          className="w-full h-full rounded-full object-cover"
        />
      </div>
    </div>

    {/* Name */}
    <h2 className="mt-5 text-[20px] font-bold text-white text-center leading-tight">
      Akshaya K
    </h2>

    {/* Role */}
    <p className="mt-1 text-cyan text-[11px] tracking-wide text-center px-4 leading-snug">
      UI/UX Designer | Full Stack Developer
    </p>

    {/* Divider */}
    <div className="w-full border-t border-white/8 mt-6" />

    {/* NAV */}
    <nav className="mt-4 flex flex-col gap-1 w-full px-3">
      {navItems.map((item) => (
        <ScrollLink
          key={item.id}
          to={item.id}
          smooth={true}
          duration={600}
          spy={true}
          offset={-20}
          activeClass="sidebar-active"
          className="sidebar-link cursor-pointer"
        >
          {item.icon}
          <span>{item.label}</span>
        </ScrollLink>
      ))}
    </nav>

    {/* SOCIALS */}
    <div className="mt-auto w-full px-6">
      <div className="border-t border-white/8 mb-5" />
      <div className="flex justify-center gap-3">
        <a href="https://linkedin.com" aria-label="LinkedIn" className="social-icon">
          <FaLinkedin />
        </a>
        <a href="https://instagram.com" aria-label="Instagram" className="social-icon">
          <FaInstagram />
        </a>
        <a href="https://github.com" aria-label="GitHub" className="social-icon">
          <FaGithub />
        </a>
      </div>
    </div>

  </aside>

  {/* RIGHT CONTENT */}
  <div className="ml-[220px] min-h-screen px-16 pt-0">

    {/* HERO */}
    <section id="home" className="min-h-screen flex items-center">
      <div className="w-full grid lg:grid-cols-[1fr_1fr] gap-12 items-center max-w-[1200px]">

        {/* LEFT CONTENT */}
        <div className="flex flex-col">

          {/* Hello label */}
          <p className="hero-hello">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-[68px] font-bold leading-[1.0] tracking-[-1px] text-white hero-name">
            Akshaya K
          </h1>

          {/* Role */}
          <h2 className="text-[28px] font-light leading-[1.3] text-[#e2e8f0] mt-3">
           UI/UX Designer  & Full Stack<br />Developer
          </h2>

          {/* Description */}
          <p className="mt-6 text-[15px] text-[#8fa5be] leading-[1.8] max-w-[420px]">
            Building Frontend Design, modern web<br />
            applications and futuristic digital experiences.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8 items-center">
            <ScrollLink
              to="projects"
              smooth={true}
              duration={700}
              offset={-20}
              className="hero-btn-primary flex items-center gap-2 cursor-pointer"
            >
              View Projects <FaArrowRight className="text-[13px] transition-transform duration-300 group-hover:translate-x-1" />
            </ScrollLink>
            <a
              href="/resume.pdf"
              download
              className="hero-btn-outline flex items-center gap-2"
            >
              Download Resume <FaDownload className="text-[13px]" />
            </a>
          </div>

          {/* STATS */}
          <div className="mt-10 grid grid-cols-4 gap-3">
            {stats.map(stat => (
              <div key={stat.label} className="stat-card">
                <h3 className="text-[28px] text-white font-bold leading-none">{stat.value}</h3>
                <p className="text-cyan text-[12px] mt-2 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT — Portfolio image */}
        <div className="hero-img-wrap">
          <div className="hero-img-glow" />
          <img
            src={profilePng}
            alt="Akshaya K"
            className="hero-img"
          />
        </div>

      </div>
    </section>

  


        <AboutSection />

        <section id="skills" className="mt-24 space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={motionFade}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="section-subtitle text-sm uppercase tracking-[0.36em] text-cyan/70">Skills</p>
            <h2 className="section-title text-3xl font-semibold text-white md:text-4xl">Skill Galaxy</h2>
          </motion.div>

          <PremiumSkillGalaxy />
        </section>

          

        <section id="projects" className="mt-24 space-y-8">
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={motionFade}
    transition={{ duration: 0.8 }}
    className="space-y-4"
  >
    <p className="section-subtitle text-sm uppercase tracking-[0.36em] text-cyan/70">
      Projects
    </p>

    <h2 className="section-title text-3xl font-semibold text-white md:text-4xl">
      Selected Work
    </h2>
  </motion.div>

  <CoverflowCarousel items={projectItems} />
</section>

        <ExperienceSection />
<section id="achievements" className="mt-24 space-y-8">
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={motionFade}
    transition={{ duration: 0.8 }}
    className="space-y-4"
  >
    <p className="section-subtitle text-sm uppercase tracking-[0.36em] text-cyan/70">
      Achievements
    </p>

    <h2 className="section-title text-3xl font-semibold text-white md:text-4xl">
      Awards & Honors
    </h2>
  </motion.div>

  <AchievementCarousel
    items={achievementItems.map(item => ({
      title: item.title,
      image: item.image,
      year: item.year,
    }))}
  />
</section>
        <section id="contact" className="mt-24 space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={motionFade}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="section-subtitle text-sm uppercase tracking-[0.36em] text-cyan/70">Contact</p>
            <h2 className="section-title text-3xl font-semibold text-white md:text-4xl">Let’s Build The Future</h2>
          </motion.div>

          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-[36px] border border-cyan/15 p-8 shadow-[0_30px_80px_rgba(0,207,255,0.1)]"
            >
              <h3 className="text-xl font-semibold text-white">Get In Touch</h3>
              <p className="mt-4 text-base leading-8 text-secondary">
                Reach out for frontend development, UI/UX design, or mobile application projects.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-3xl border border-cyan/10 bg-[#061523]/80 p-4">
                  <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                    <FiPhoneCall className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-secondary">Phone</p>
                    <p className="font-medium text-white">6380488045</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-3xl border border-cyan/10 bg-[#061523]/80 p-4">
                  <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                    <FiMail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-secondary">Email</p>
                    <p className="font-medium text-white">akshaya.k2024ece@sece.ac.in</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-3xl border border-cyan/10 bg-[#061523]/80 p-4">
                  <span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                    <FiMapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-secondary">Location</p>
                    <p className="font-medium text-white">Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan/15 bg-cyan/10 px-4 py-3 text-sm font-medium text-cyan transition hover:bg-cyan/15">
                  <FaGithub className="h-4 w-4" />
                  GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan/15 bg-[#081421]/90 px-4 py-3 text-sm font-medium text-secondary transition hover:border-cyan/40 hover:text-white">
                  <FaLinkedin className="h-4 w-4" />
                  LinkedIn
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan/15 bg-[#081421]/90 px-4 py-3 text-sm font-medium text-secondary transition hover:border-cyan/40 hover:text-white">
                  <FaInstagram className="h-4 w-4" />
                  Instagram
                </a>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-[36px] border border-cyan/15 p-8 shadow-[0_30px_80px_rgba(0,207,255,0.1)]"
            >
              <div className="grid gap-5">
                <label className="space-y-2 text-sm text-secondary">
                  <span>Name</span>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full rounded-3xl border border-cyan/15 bg-[#061421]/90 px-4 py-3 text-white outline-none transition focus:border-cyan"
                  />
                </label>
                <label className="space-y-2 text-sm text-secondary">
                  <span>Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-3xl border border-cyan/15 bg-[#061421]/90 px-4 py-3 text-white outline-none transition focus:border-cyan"
                  />
                </label>
                <label className="space-y-2 text-sm text-secondary">
                  <span>Message</span>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project"
                    className="w-full rounded-3xl border border-cyan/15 bg-[#061421]/90 px-4 py-3 text-white outline-none transition focus:border-cyan"
                  />
                </label>
                <button
                  type="submit"
                  className="neon-button inline-flex items-center justify-center rounded-full bg-cyan px-6 py-3 text-sm font-semibold text-white shadow-[0_0_32px_rgba(56,189,248,0.25)] transition hover:-translate-y-0.5 hover:bg-cyan/90"
                >
                  Send Message
                </button>
              </div>
            </motion.form>
          </div>
        </section>
        </div>
      </main>
    </div>
  )
}

export default App
