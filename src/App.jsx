import TechnicalFocus from "./components/TechnicalFocus/TechnicalFocus"
import Projects from "./components/Projects/Projects"
import About from "./components/About/About"
import TechnicalArsenal from "./components/TechnicalArsenal/TechnicalArsenal"
import Experience from "./components/Experience/Experience"
import Contact from "./components/Contact/Contact"
import Resume from "./components/Resume/Resume"
import BankMarketingCaseStudy from "./components/Projects/BankMarketingCaseStudy"
import BankFraudAnalyticsCaseStudy from "./components/Projects/BankFraudAnalyticsCaseStudy"
import JarvisBhaiuCaseStudy from "./components/Projects/JarvisBhaiuCaseStudy"
import SmartFileOrganizerCaseStudy from "./components/Projects/SmartFileOrganizerCaseStudy"
import FootballPlayerShowcaseCaseStudy from "./components/Projects/FootballPlayerShowcaseCaseStudy"
import SalesFlowCaseStudy from "./components/Projects/SalesFlowCaseStudy"
import CoffeeMachineManagementCaseStudy from "./components/Projects/CoffeeMachineManagementCaseStudy"
import PowerPlatformSalesManagementCaseStudy from "./components/Projects/PowerPlatformSalesManagementCaseStudy"
import SalesAssistantCaseStudy from "./components/Projects/SalesAssistantCaseStudy"
import GlobalCursor from "./components/GlobalCursor/GlobalCursor"
import NetworkBackground from "./components/NetworkBackground/NetworkBackground"
import heroStats from "./data/heroStats"
import { useLayoutEffect, useState } from "react"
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

const statVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, delay: index * 0.08, ease: "easeOut" },
  }),
}

function HeroIcon({ name }) {
  const paths = {
    arrow: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    down: <><path d="M12 4v16" /><path d="m5 13 7 7 7-7" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    github: <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.96 2.27 3.46 1.6.1-.73.4-1.23.72-1.52-2.5-.29-5.14-1.25-5.14-5.55 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.44.1-2.99 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.12 2.99.72.79 1.15 1.79 1.15 3.02 0 4.31-2.64 5.26-5.16 5.54.41.36.77 1.03.77 2.08v3.06c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />,
    linkedin: <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.99 0 1.78-.77 1.78-1.72V1.72C24 .77 23.21 0 22.22 0Z" />,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    workflow: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 6h3a3 3 0 0 1 3 3v3a3 3 0 0 0 3 3h0M6 9v6a3 3 0 0 0 3 3h6" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" /></>,
  }

  const brandIcon = name === "github" || name === "linkedin"
  return <svg className={`hero-icon${brandIcon ? " hero-icon-brand" : ""}`} viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const reduceMotion = useReducedMotion()
  const isResumePage = window.location.pathname.replace(/\/+$/, "") === "/resume"
  const isBankMarketingCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/bank-marketing-response-prediction"
  const isBankFraudAnalyticsCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/bank-fraud-analytics"
  const isJarvisBhaiuCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/jarvis-bhaiu"
  const isSmartFileOrganizerCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/smart-file-organizer"
  const isFootballPlayerShowcaseCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/football-player-showcase"
  const isSalesFlowCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/sales-management-system"
  const isCoffeeMachineManagementCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/coffee-machine-management"
  const isPowerPlatformSalesManagementCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/power-platform-sales-management"
  const isCopilotStudioSalesAssistantCaseStudy = window.location.pathname.replace(/\/+$/, "") === "/projects/copilot-studio-project-summarizer"
  const isProjectCaseStudy = isBankMarketingCaseStudy || isBankFraudAnalyticsCaseStudy || isJarvisBhaiuCaseStudy || isSmartFileOrganizerCaseStudy || isFootballPlayerShowcaseCaseStudy || isSalesFlowCaseStudy || isCoffeeMachineManagementCaseStudy || isPowerPlatformSalesManagementCaseStudy || isCopilotStudioSalesAssistantCaseStudy
  const [theme, setTheme] = useState("dark")
  const [portraitSrc, setPortraitSrc] = useState("/images/portrait-cutout.png")
  const [portraitUnavailable, setPortraitUnavailable] = useState(false)
  const { scrollYProgress } = useScroll()
  const smoothScrollProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.35 })
  useLayoutEffect(() => {
    if (isProjectCaseStudy || isResumePage || window.location.hash !== "#projects") return undefined
    const frame = window.requestAnimationFrame(() => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      document.getElementById("projects")?.scrollIntoView({ block: "start", behavior })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [isProjectCaseStudy, isResumePage])
  if (isResumePage) return (
    <main id="top" className="resume-route" data-theme={theme}>
      <NetworkBackground theme={theme} />
      <GlobalCursor />
      <Resume theme={theme} onToggleTheme={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")} />
    </main>
  )

  return (
    <main id="top" data-theme={theme}>
      <NetworkBackground theme={theme} />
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
            <a href={isProjectCaseStudy ? "/#top" : "#top"} className="brand" aria-label="DM Portfolio home">
            <span className="brand-initial">D</span><span className="brand-outline">M</span><span className="brand-period">.</span>
          </a>
          <span className="brand-tagline">Curious by design. Building with purpose.</span>
        </div>

        <div className="nav-links">
          <a href={isProjectCaseStudy ? "/#top" : "#top"}>Home</a>
          <a href={isProjectCaseStudy ? "/#projects" : "#projects"}>Work</a>
          <a href={isProjectCaseStudy ? "/#experience" : "#experience"}>Experience</a>
          <a href={isProjectCaseStudy ? "/#contact" : "#contact"}>Contact</a>
        </div>

        <div className="nav-tools">
          <a className="nav-resume" href="/resume">
            Resume <HeroIcon name="arrow" />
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

      {isProjectCaseStudy ? (
        isBankMarketingCaseStudy ? <BankMarketingCaseStudy /> :
        isBankFraudAnalyticsCaseStudy ? <BankFraudAnalyticsCaseStudy /> :
        isJarvisBhaiuCaseStudy ? <JarvisBhaiuCaseStudy /> :
        isSmartFileOrganizerCaseStudy ? <SmartFileOrganizerCaseStudy /> :
        isSalesFlowCaseStudy ? <SalesFlowCaseStudy /> :
        isCoffeeMachineManagementCaseStudy ? <CoffeeMachineManagementCaseStudy /> :
        isPowerPlatformSalesManagementCaseStudy ? <PowerPlatformSalesManagementCaseStudy /> :
        isCopilotStudioSalesAssistantCaseStudy ? <SalesAssistantCaseStudy /> :
        <FootballPlayerShowcaseCaseStudy />
      ) : <>
      <section className="hero">
        <svg className="hero-light-traces" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hero-ambient-gradient" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="var(--trace-accent)" stopOpacity="0.04" />
              <stop offset="0.48" stopColor="var(--trace-accent)" stopOpacity="0.12" />
              <stop offset="0.78" stopColor="var(--trace-warm)" stopOpacity="0.2" />
              <stop offset="1" stopColor="var(--trace-warm)" stopOpacity="0.3" />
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
                  EXPLORE MY WORK <HeroIcon name="arrow" />
                </a>
                <a href="#contact" className="text-button">
                  LET&apos;S CONNECT <HeroIcon name="mail" />
                </a>
              </motion.div>

              <nav className="hero-social-links" aria-label="Social links and resume">
                <a href="mailto:dhruvmishra.19611@gmail.com?subject=Request%20for%20resume"><HeroIcon name="mail" /><span>Resume available on request</span></a>
                <a href="https://github.com/Dhruv-mishra115" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile, opens in a new tab"><HeroIcon name="github" /></a>
                <a href="https://www.linkedin.com/in/dhruvmishradhruv-mishra117/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile, opens in a new tab"><HeroIcon name="linkedin" /></a>
              </nav>
            </motion.div>
          </motion.div>

          <motion.div
            className="portrait-stage"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {!portraitUnavailable && <img
              className="portrait-image"
              src={portraitSrc}
              alt="Portrait of Dhruv Mishra"
              width="1254"
              height="1254"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              onError={() => {
                if (portraitSrc !== "/images/hero-portrait.png") setPortraitSrc("/images/hero-portrait.png")
                else setPortraitUnavailable(true)
              }}
            />}
          </motion.div>
        </div>

        <motion.div
          className="hero-stats"
          role="list"
          aria-label="Portfolio statistics"
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.45 }}
        >
          {heroStats.map((stat, index) => (
            <motion.div
              className="hero-stat"
              key={stat.id}
              role="listitem"
              custom={index}
              variants={statVariants}
            >
              <HeroIcon name={stat.icon} />
              <div className="hero-stat-copy">
                <div className="hero-stat-primary"><strong>{stat.value}</strong><span>{stat.label}</span></div>
                <span className="hero-stat-detail">{stat.detail}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="hero-footer">
          <span>BASED IN INDIA</span>
          <span>SOFTWARE / DATA / AI</span>
          <a href="#technical-focus">SCROLL TO EXPLORE <HeroIcon name="down" /></a>
        </div>
      </section>
      <TechnicalFocus />
      <Projects />
      <About />
      <TechnicalArsenal />
      <Experience />
      <Contact />
      </>}
    </main>
  )
}

export default App
