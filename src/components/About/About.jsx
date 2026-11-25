import { motion, useReducedMotion } from "motion/react"
import "./About.css"

const journey = [
  {
    label: "Education",
    title: "B.Tech in Artificial Intelligence & Data Science",
    description: "Academic foundation in Artificial Intelligence and Data Science.",
  },
  {
    label: "Industry Experience",
    title: "Jr. Consultant Intern",
    description: "HOSHO DIGITAL PTE. LTD.",
  },
  {
    label: "Current Interests",
    title: "Machine Learning · Data Science · AI Engineering",
    description: "Areas I’m interested in exploring through engineering practice.",
  },
]

const developmentAreas = ["Python", "Flask", "React", ".NET", "SQL", "Microsoft Power Platform"]

const approaches = [
  { id: "build", label: "BUILD", description: "Turn ideas into practical solutions.", icon: "build" },
  { id: "understand", label: "UNDERSTAND", description: "Go deeper into concepts and understand how systems work.", icon: "understand" },
  { id: "improve", label: "IMPROVE", description: "Keep learning, testing and iterating.", icon: "improve" },
]

const stagger = {
  hidden: {},
  visible: { transition: { delayChildren: 0.06, staggerChildren: 0.11 } },
}

const enter = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] } },
}

const portraitReveal = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)" },
  visible: { opacity: 1, clipPath: "inset(0 0 0% 0)", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

function ApproachIcon({ name }) {
  return (
    <svg className="approach-icon" viewBox="0 0 32 32" aria-hidden="true">
      {name === "build" && <><path d="M19.4 4.5a7 7 0 0 0-8.9 8.9L4.8 19a3.2 3.2 0 0 0 4.5 4.5l5.6-5.7a7 7 0 0 0 8.9-8.9l-4.2 4.2-4.8-4.8 4.6-3.8Z" /><path d="m7.2 21.1 2.1-2.1" /></>}
      {name === "understand" && <><path d="M3.2 16s4.4-7.2 12.8-7.2S28.8 16 28.8 16 24.4 23.2 16 23.2 3.2 16 3.2 16Z" /><circle cx="16" cy="16" r="3.6" /><path d="M16 4v2M5.8 6.2l1.4 1.4M26.2 6.2l-1.4 1.4" /></>}
      {name === "improve" && <><path d="M25.5 12a9.8 9.8 0 0 0-17-5L5 10.5M5 5.5v5h5" /><path d="M6.5 20a9.8 9.8 0 0 0 17 5l3.5-3.5M27 26.5v-5h-5" /><path d="M16 10v6l4 2" /></>}
    </svg>
  )
}

function About() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="about-section"
      id="about"
      aria-labelledby="about-title"
      variants={stagger}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.12 }}
    >
      <motion.header className="about-heading" variants={enter}>
        <p className="eyebrow">BACKGROUND <span>/</span> ENGINEERING JOURNEY</p>
        <div className="about-heading-row">
          <h2 id="about-title">ABOUT <span className="outline-text">ME</span><span className="red-dot">.</span></h2>
          <p className="about-subtitle">A practical foundation in software, with curiosity for data and intelligent systems.</p>
        </div>
      </motion.header>

      <div className="about-layout">
        <motion.figure className="about-portrait-frame" variants={portraitReveal}>
          <div className="about-portrait-image">
            <img
              src="/images/about/about-portrait-art.png"
              alt="Illustration of Dhruv Mishra seated at a chessboard under crimson lighting"
              loading="lazy"
              decoding="async"
            />
          </div>
          <svg className="about-frame-details" viewBox="0 0 500 625" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="about-frame-metal" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#e9c58f" />
                <stop offset=".46" stopColor="#8e534a" />
                <stop offset=".82" stopColor="#cb4b45" />
                <stop offset="1" stopColor="#d9ae78" />
              </linearGradient>
              <filter id="about-frame-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.2" result="glow" />
                <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path className="about-frame-outer-line" d="M40 3H460L497 40V585L458 622H42L3 583V41Z" />
            <path className="about-frame-inner-line" d="M51 12H451L488 49V576L450 612H50L12 574V51Z" />
            <path className="about-frame-accent-line" d="M58 6H176M325 6H443L493 56M6 118V204M6 428V568L58 618H116M383 618H449L493 577V510" />
            <path className="about-frame-joints" d="M198 7H247L256 13H302M201 617H247L256 611H294M486 224V278M13 295V348" />
            <circle className="about-frame-light" cx="48" cy="13" r="2.4" />
            <circle className="about-frame-light about-frame-light-red" cx="489" cy="50" r="2.2" />
            <circle className="about-frame-light" cx="54" cy="611" r="2" />
          </svg>
          <figcaption className="about-portrait-caption">
            <span>PROFILE / 01</span>
            <span>AI &amp; DATA SCIENCE</span>
          </figcaption>
        </motion.figure>

        <div className="about-story">
          <motion.div className="about-introduction" variants={enter}>
            <span className="about-kicker">CURIOUS BY DESIGN</span>
            <p className="about-lead">
              I’m an AI &amp; Data Science graduate interested in building practical software and data-driven systems.
            </p>
            <p className="about-experience">
              My practical development experience includes Python, Flask, React, .NET, SQL and Microsoft Power Platform. I’m currently focused on Machine Learning, Data Science and AI Engineering.
            </p>
            <ul className="about-skills" aria-label="Development technologies">
              {developmentAreas.map((area) => <li key={area}>{area}</li>)}
            </ul>
          </motion.div>

          <motion.div className="about-journey" variants={enter}>
            <div className="about-journey-heading-row">
              <h3 className="about-journey-heading">ENGINEERING JOURNEY</h3>
              <span className="about-journey-index">01 — 03</span>
            </div>
            <motion.ol className="journey-timeline" variants={stagger}>
              {journey.map((step, index) => (
                <motion.li className="journey-step" key={step.label} variants={enter}>
                  <span className="journey-marker" aria-hidden="true">0{index + 1}</span>
                  <div className="journey-copy">
                    <span className="journey-label">{step.label}</span>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          </motion.div>
        </div>
      </div>

      <motion.div className="about-approach" variants={enter}>
        <div className="about-approach-heading">
          <p className="eyebrow">HOW I APPROACH <span>/</span> ENGINEERING</p>
          <span className="approach-index">THREE PRINCIPLES</span>
        </div>
        <motion.div className="about-approach-grid" variants={stagger}>
          {approaches.map((item, index) => (
            <motion.article className="about-approach-card" key={item.id} variants={enter} custom={index}>
              <span className="approach-card-index">0{index + 1}</span>
              <ApproachIcon name={item.icon} />
              <div>
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default About
