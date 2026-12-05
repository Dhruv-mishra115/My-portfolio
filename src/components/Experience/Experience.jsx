import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { TechnologyMark } from "../Projects/ProjectCard"
import { experienceProjects, internship } from "../../data/experience"
import { resetPointerTilt, subtlePointerTilt, updatePointerTilt } from "../../utils/pointerTilt"
import "./Experience.css"

const technologyMarkNames = {
  "Microsoft Power Apps (Canvas and Model-driven)": "Power Apps",
  "Microsoft Dataverse": "Dataverse",
  "Business Process Flows (BPF)": "Business Process Flows",
  "React.js": "React",
  "Google Gemini API": "Gemini",
  "Microsoft Power BI": "Power BI",
  "Microsoft Copilot Studio": "Copilot Studio",
}

function Experience() {
  const [expandedProjectId, setExpandedProjectId] = useState(null)
  const projectButtonRefs = useRef({})
  const reduceMotion = useReducedMotion()

  function handleProjectPointerMove(event) {
    const card = event.currentTarget
    if (reduceMotion || event.pointerType !== "mouse") {
      resetPointerTilt(card, 300)
      return
    }
    updatePointerTilt(card, event.clientX, event.clientY, subtlePointerTilt)
  }

  useEffect(() => {
    if (!expandedProjectId) return undefined

    function handleKeyDown(event) {
      const expandedCard = projectButtonRefs.current[expandedProjectId]?.closest("article")

      if (event.key === "Escape" && expandedCard?.contains(document.activeElement)) {
        setExpandedProjectId(null)
        projectButtonRefs.current[expandedProjectId]?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [expandedProjectId])

  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="experience-heading">
        <p className="eyebrow">PROFESSIONAL EXPERIENCE <span>/</span> 01</p>
        <h2 id="experience-title">EXPERIENCE<span className="red-dot">.</span></h2>
        <p className="experience-intro">
          Internship experience across business applications, full-stack development, AI integration and analytics.
        </p>
      </div>

      <div className="experience-layout">
      <div className="experience-internship-column">
      <motion.div
        className="internship-timeline"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="timeline-marker" aria-hidden="true" />
        <div className="internship-content">
          <div className="internship-topline">
            <span className="internship-arrangement">{internship.arrangement}</span>
            <p className="internship-period"><span>STARTED </span><time dateTime="2026-09">{internship.startDate}</time>
            </p>
          </div>
          <h3>{internship.position}</h3>
          <p className="internship-company">{internship.company}</p>

          <div className="internship-focus">
            <h4>PROFESSIONAL FOCUS</h4>
            <ul>
              {internship.focus.map((area) => <li key={area}>{area}</li>)}
            </ul>
          </div>
        </div>
      </motion.div>
      </div>

      <div className="experience-projects-column">
      <div className="experience-projects-heading">
        <h3>PROJECT HIGHLIGHTS</h3>
        <span>04 PROJECTS</span>
      </div>

      <div className="experience-project-viewport" role="region" aria-label="Project highlights, scrollable list" tabIndex={0}>
      <div className="experience-project-grid">
        {experienceProjects.map((project, index) => {
          const expanded = expandedProjectId === project.id
          const detailsId = `experience-details-${project.id}`
          const titleId = `${detailsId}-title`

          return (
            <motion.div
              className="experience-project-reveal"
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.42, delay: reduceMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
            <article
              className={`experience-project${expanded ? " is-expanded" : ""}`}
              onPointerMove={handleProjectPointerMove}
              onPointerLeave={(event) => resetPointerTilt(event.currentTarget, 300)}
            >
              <div className="experience-project-topline">
                <span>PROJECT / {project.number}</span>
                <span className="experience-project-marker" aria-hidden="true" />
              </div>

              <h4>{project.title}</h4>

              <ul className="experience-technologies" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}><TechnologyMark name={technologyMarkNames[technology] ?? technology} /><span>{technology}</span></li>
                ))}
              </ul>

              <p className="experience-project-description">{project.description}</p>
              {project.note && <p className="experience-note">{project.note}</p>}

              <div className="experience-project-actions">
                {project.status && <p className="experience-status">{project.status}</p>}
                <button
                  ref={(element) => {
                    projectButtonRefs.current[project.id] = element
                  }}
                  className="experience-details-button"
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={detailsId}
                  onClick={() => setExpandedProjectId(expanded ? null : project.id)}
                >
                  {expanded ? "Hide contributions" : "View contributions"}
                  <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                </button>
              </div>

              <div
                className="experience-details"
                id={detailsId}
                role="region"
                aria-labelledby={titleId}
                hidden={!expanded}
              >
                <h5 id={titleId}>Contributions</h5>
                <ul>
                  {project.contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </div>
            </article>
            </motion.div>
          )
        })}
      </div>
      </div>
      </div>
      </div>
    </section>
  )
}

export default Experience
