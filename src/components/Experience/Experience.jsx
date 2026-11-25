import { useEffect, useRef, useState } from "react"
import { experienceProjects, internship } from "../../data/experience"
import "./Experience.css"

function Experience() {
  const [expandedProjectId, setExpandedProjectId] = useState(null)
  const projectButtonRefs = useRef({})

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

      <div className="internship-timeline">
        <div className="timeline-marker" aria-hidden="true" />
        <div className="internship-content">
          <div className="internship-topline">
            <span className="internship-arrangement">{internship.arrangement}</span>
            <p className="internship-period">
              <time dateTime="2026-09">{internship.startDate}</time> – Present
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
      </div>

      <div className="experience-projects-heading">
        <h3>PROJECT HIGHLIGHTS</h3>
        <span>04 PROJECTS</span>
      </div>

      <div className="experience-project-grid">
        {experienceProjects.map((project) => {
          const expanded = expandedProjectId === project.id
          const detailsId = `experience-details-${project.id}`
          const titleId = `${detailsId}-title`

          return (
            <article className={`experience-project${expanded ? " is-expanded" : ""}`} key={project.id}>
              <div className="experience-project-topline">
                <span>PROJECT / {project.number}</span>
                <span className="experience-project-marker" aria-hidden="true" />
              </div>

              <h4>{project.title}</h4>

              <ul className="experience-technologies" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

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
          )
        })}
      </div>
    </section>
  )
}

export default Experience
