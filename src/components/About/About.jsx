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
  { id: "understand", label: "UNDERSTAND", description: "Understand the problem, requirements and underlying system before choosing a solution.", icon: "understand" },
  { id: "build", label: "BUILD", description: "Turn ideas into practical solutions through structured development.", icon: "build" },
  { id: "validate", label: "VALIDATE", description: "Test assumptions, evaluate results and identify what needs improvement.", icon: "validate" },
  { id: "improve", label: "IMPROVE", description: "Learn from feedback, refine implementations and iterate.", icon: "improve" },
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
      {name === "validate" && <><path d="m8 16 5 5L25 9" /><path d="M21 19v5H5V5h12" /><path d="M5 10h7M5 14h4" /></>}
      {name === "improve" && <><path d="M25.5 12a9.8 9.8 0 0 0-17-5L5 10.5M5 5.5v5h5" /><path d="M6.5 20a9.8 9.8 0 0 0 17 5l3.5-3.5M27 26.5v-5h-5" /><path d="M16 10v6l4 2" /></>}
    </svg>
  )
}

function About() {
  const reduceMotion = useReducedMotion()

  function resetApproachPointer(card) {
    if (!card) return
    card.dataset.pointerActive = "false"
    card.style.setProperty("--pointer-tilt-x", "0deg")
    card.style.setProperty("--pointer-tilt-y", "0deg")
    card.style.setProperty("--pointer-depth", "0px")
    card.style.setProperty("--pointer-scale", "1")
    card.style.setProperty("--pointer-glow-opacity", "0")
    card.style.setProperty("--pointer-transition", "260ms")
  }

  function handleApproachPointerMove(event) {
    const card = event.currentTarget
    if (reduceMotion || event.pointerType !== "mouse") {
      resetApproachPointer(card)
      return
    }
    const bounds = card.getBoundingClientRect()
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    card.dataset.pointerActive = "true"
    card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`)
    card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`)
    card.style.setProperty("--pointer-tilt-x", `${((0.5 - y) * 8).toFixed(2)}deg`)
    card.style.setProperty("--pointer-tilt-y", `${((x - 0.5) * 8).toFixed(2)}deg`)
    card.style.setProperty("--pointer-depth", "4px")
    card.style.setProperty("--pointer-scale", "1.006")
    card.style.setProperty("--pointer-glow-opacity", "1")
    card.style.setProperty("--pointer-transition", "80ms")
  }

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
          <h2 id="about-title"><span className="about-title-primary">ABOUT</span> <span className="outline-text">ME</span><span className="red-dot">.</span></h2>
          <p className="about-subtitle">A practical foundation in software, with curiosity for data and intelligent systems.</p>
        </div>
      </motion.header>

      <div className="about-layout">
        <motion.figure className="about-portrait-frame" variants={portraitReveal}>
          <img
            className="about-portrait-image"
            src="/images/about/about-portrait-professional.png"
            alt="Professional portrait of Dhruv Mishra"
            loading="lazy"
            decoding="async"
          />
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
          <span className="approach-index">FOUR PRINCIPLES</span>
        </div>
        <div className="about-approach-grid">
          {approaches.map((item, index) => (
            <article
              className="about-approach-card"
              key={item.id}
              aria-labelledby={`approach-title-${item.id}`}
              tabIndex={0}
              data-principle={item.id}
              onPointerMove={handleApproachPointerMove}
              onPointerLeave={(event) => resetApproachPointer(event.currentTarget)}
            >
              <span className="approach-card-index">0{index + 1}</span>
              <ApproachIcon name={item.icon} />
              <div>
                <h3 id={`approach-title-${item.id}`}>{item.label}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </motion.section>
  )
}

export default About
