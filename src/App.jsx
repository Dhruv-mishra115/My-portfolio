import EngineeringCore from "./components/EngineeringCore/EngineeringCore"
import Projects from "./components/Projects/Projects"
import About from "./components/About/About"
import TechnicalArsenal from "./components/TechnicalArsenal/TechnicalArsenal"
import Experience from "./components/Experience/Experience"
import Contact from "./components/Contact/Contact"
import Resume from "./components/Resume/Resume"
import GlobalCursor from "./components/GlobalCursor/GlobalCursor"
import { useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react"
import './App.css'

const enterUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] } },
}

const staggeredHero = {
  hidden: {},
  visible: { transition: { delayChildren: 0.16, staggerChildren: 0.12 } },
}

function App() {
  const reduceMotion = useReducedMotion()
  const isResumePage = window.location.pathname.replace(/\/+$/, "") === "/resume"
  const [theme, setTheme] = useState("dark")
  const { scrollYProgress } = useScroll()
  const smoothScrollProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.35 })
  if (isResumePage) return <><GlobalCursor /><Resume /></>

  return (
    <main id="top" data-theme={theme}>
      <GlobalCursor />
      <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: reduceMotion ? scrollYProgress : smoothScrollProgress }} />
      <motion.nav
        className="navbar"
        aria-label="Main navigation"
        initial={reduceMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
      >
        <div className="brand-lockup">
          <a href="#top" className="brand" aria-label="DM Portfolio home">
            <span className="brand-initial">D</span><span className="brand-outline">M</span><span className="brand-period">.</span>
          </a>
          <span className="brand-tagline">Curious by design. Building with purpose.</span>
        </div>

        <div className="nav-links">
          <a href="#top">Home</a>
          <a href="#projects">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-tools">
          <a className="nav-resume" href="/resume">
            Resume <span aria-hidden="true">&#8599;</span>
          </a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={theme === "light"}
            onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {theme === "dark" ? (
                <path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.8 8.8 0 1 0 20.2 15.1Z" />
              ) : (
                <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>
              )}
            </svg>
          </button>
        </div>
      </motion.nav>

      <section className="hero">
        <svg className="hero-light-traces" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hero-ambient-gradient" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#9c303a" stopOpacity="0.036" />
              <stop offset="0.48" stopColor="#c14b51" stopOpacity="0.171" />
              <stop offset="0.78" stopColor="#d8bd9e" stopOpacity="0.36" />
              <stop offset="1" stopColor="#d8bd9e" stopOpacity="0.52" />
            </linearGradient>
          </defs>
          <g className="ambient-light-traces">
            <path className="ambient-trace trace-one" d="M1060 280 C1150 230 1200 150 1368 128" />
            <path className="ambient-trace trace-two" d="M1090 390 C1204 364 1310 308 1448 322" />
            <path className="ambient-trace trace-three" d="M1060 536 C1196 576 1292 650 1395 782" />
            <path className="ambient-trace trace-four" d="M1018 244 C940 190 880 174 790 184" />
          </g>
        </svg>
        <div className="hero-topline">
          <span>PORTFOLIO / 2026</span>
          <span className="availability">
            <span className="status-dot" aria-hidden="true"></span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        <div className="hero-content">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={staggeredHero}
          >
            <motion.p className="hero-role" variants={enterUp}>
              AI &amp; DATA SCIENCE GRADUATE <span aria-hidden="true">/</span> DEVELOPER
            </motion.p>
            <motion.h1 variants={enterUp}>
              DHRUV <span className="hero-name-outline">MISHRA</span>
            </motion.h1>

            <motion.div className="hero-bottom" variants={enterUp}>
              <p className="hero-description">
                Building practical software and exploring intelligent systems &mdash; from data-driven applications to machine learning.
              </p>

              <motion.div className="hero-actions" variants={enterUp}>
                <a href="#projects" className="primary-button">
                  EXPLORE MY WORK <span aria-hidden="true">&#8599;</span>
                </a>
                <a href="#contact" className="text-button">
                  LET&apos;S CONNECT <span aria-hidden="true">&#8599;</span>
                </a>
              </motion.div>

              <div className="hero-social-links" aria-label="Social profiles and resume">
                <a href="mailto:dhruvmishra.19611@gmail.com?subject=Request%20for%20resume">Resume available on request</a>
                <a href="https://github.com/Dhruv-mishra115" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile, opens in a new tab">GitHub</a>
                <a href="https://www.linkedin.com/in/dhruvmishradhruv-mishra117/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile, opens in a new tab">LinkedIn</a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="portrait-stage"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg className="portrait-accents" viewBox="0 0 520 520" aria-hidden="true">
              <defs>
                <linearGradient id="portrait-bezel-light" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#d8bd9e" stopOpacity="0.35" />
                  <stop offset="0.44" stopColor="#d8bd9e" stopOpacity="0.96" />
                  <stop offset="0.78" stopColor="#d74747" stopOpacity="0.88" />
                  <stop offset="1" stopColor="#d8bd9e" stopOpacity="0.32" />
                </linearGradient>
              </defs>
              <g className="portrait-bezel-inner">
                <rect className="portrait-outline-champagne" x="48" y="101" width="424" height="318" rx="32" />
                <rect className="portrait-outline-point portrait-point-inner" x="48" y="101" width="424" height="318" rx="32" />
              </g>
              <g className="portrait-bezel-mid">
                <rect className="portrait-outline-gold-secondary" x="40" y="55" width="440" height="410" rx="40" />
              </g>
              <g className="portrait-bezel-outer">
                <rect className="portrait-outline-crimson" x="30" y="42" width="460" height="436" rx="44" />
                <rect className="portrait-outline-trail" x="30" y="42" width="460" height="436" rx="44" />
                <rect className="portrait-outline-point portrait-point-outer" x="30" y="42" width="460" height="436" rx="44" />
              </g>
            </svg>

            <div className="portrait-frame">
              <img src="/images/hero-portrait.png" alt="Portrait of Dhruv Mishra" fetchPriority="high" loading="eager" decoding="async" />
            </div>
          </motion.div>
        </div>

        <div className="hero-footer">
          <span>BASED IN INDIA</span>
          <span>SOFTWARE / DATA / AI</span>
          <a href="#engineering-core">SCROLL TO EXPLORE <span aria-hidden="true">&#8595;</span></a>
        </div>
      </section>
      <section className="core-section" id="engineering-core" aria-labelledby="core-section-title">
        <div className="core-section-heading">
          <p className="eyebrow">HOW I BUILD <span>/</span> SYSTEMS</p>
          <h2 id="core-section-title">ENGINEERING <span className="outline-text">CORE</span><span className="red-dot">.</span></h2>
          <p className="core-intro">Explore the disciplines and projects that shape my work.</p>
        </div>
        <EngineeringCore />
      </section>
      <Projects />
      <About />
      <TechnicalArsenal />
      <Experience />
      <Contact />
    </main>
  )
}

export default App
