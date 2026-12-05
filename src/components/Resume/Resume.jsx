import { useReducedMotion, motion } from "motion/react"
import { ArrowDownToLine, ArrowUpRight, GraduationCap } from "lucide-react"
import { internship } from "../../data/experience"
import heroStats from "../../data/heroStats"
import { projects } from "../../data/projects"
import { skillCategories } from "../../data/skills"
import { TechnologyMark } from "../Projects/ProjectCard"
import "./Resume.css"

const selectedProjectIds = [
  "marketing-response-prediction",
  "smart-file-organizer",
  "football-player-showcase",
  "sales-management-system",
]

const projectDisplayTitles = {
  "football-player-showcase": "Football Player Showcase Platform",
}

const internshipProjects = [
  "Sales Management System — Power Platform",
  "Coffee Machine Management Canvas App",
  "Copilot Studio project-data summarization agent",
]

const excludedResumeSkills = new Set(["FastAPI", "Figma", "Postman"])
const careerInterests = ["Machine Learning", "Data Science", "AI Engineering"]

const education = {
  degree: "B.Tech in Artificial Intelligence & Data Science",
}

const resumeProjects = selectedProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter(Boolean)

const reveal = (reduceMotion, delay = 0) => reduceMotion
  ? { initial: false, whileInView: undefined }
  : {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.16 },
      transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] },
    }

function ThemeIcon({ theme }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {theme === "dark" ? (
        <path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.8 8.8 0 1 0 20.2 15.1Z" />
      ) : (
        <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>
      )}
    </svg>
  )
}

function setTilt(event) {
  const card = event.currentTarget
  if (event.pointerType !== "mouse") {
    resetTilt(card)
    return
  }
  const bounds = card.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
  card.style.setProperty("--resume-tilt-x", `${((0.5 - y) * 6).toFixed(2)}deg`)
  card.style.setProperty("--resume-tilt-y", `${((x - 0.5) * 6).toFixed(2)}deg`)
  card.style.setProperty("--resume-depth", "3px")
  card.style.setProperty("--resume-pointer-x", `${(x * 100).toFixed(1)}%`)
  card.style.setProperty("--resume-pointer-y", `${(y * 100).toFixed(1)}%`)
  card.dataset.pointerActive = "true"
}

function resetTilt(card) {
  card.dataset.pointerActive = "false"
  card.style.setProperty("--resume-tilt-x", "0deg")
  card.style.setProperty("--resume-tilt-y", "0deg")
  card.style.setProperty("--resume-depth", "0px")
}

function Resume({ theme, onToggleTheme }) {
  const reduceMotion = useReducedMotion()
  const resumePdfAvailable = false

  return (
    <div className="resume-page">
      <header className="resume-header">
        <a className="resume-brand" href="/#top" aria-label="DM Portfolio, return home">DM<span>.</span></a>
        <div className="resume-header-actions">
          <a className="resume-back-link" href="/#top">Back to portfolio <ArrowUpRight aria-hidden="true" /></a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={theme === "light"}
            onClick={onToggleTheme}
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </header>

      <article className="resume-content" aria-labelledby="resume-title">
        <section className="resume-introduction" aria-label="Professional introduction">
          <div className="resume-eyebrow">PERSONAL PROFILE <span>/</span> ENGINEERING</div>
          <h1 id="resume-title">Dhruv <span>Mishra</span></h1>
          <p className="resume-role">AI &amp; Data Science Graduate <span>/</span> Developer</p>
          <p className="resume-intro">
            An AI &amp; Data Science graduate focused on building practical software and data-driven applications,
            with development experience across Python, web technologies, databases and Microsoft Power Platform.
          </p>
          <div className="resume-intro-actions">
            <button className="resume-download-button" type="button" disabled={!resumePdfAvailable} aria-describedby="resume-pdf-status">
              <ArrowDownToLine aria-hidden="true" /> Download Resume PDF
            </button>
            <span id="resume-pdf-status" className="resume-pdf-status">
              {resumePdfAvailable ? "PDF ready" : "PDF file is not present in the project assets yet."}
            </span>
          </div>
          <div className="resume-highlights" aria-label="Portfolio highlights">
            {heroStats.map((stat) => (
              <div className="resume-highlight" key={stat.id}>
                <strong>{stat.value}</strong><span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <motion.section className="resume-section resume-experience-section" aria-labelledby="resume-experience" {...reveal(reduceMotion)}>
          <div className="resume-section-heading">
            <p className="resume-section-kicker">01 / PROFESSIONAL EXPERIENCE</p>
            <h2 id="resume-experience">Experience</h2>
          </div>
          <div className="resume-timeline">
            <motion.article className="resume-timeline-entry" {...reveal(reduceMotion, 0.04)}>
              <span className="resume-timeline-node" aria-hidden="true" />
              <div className="resume-timeline-card">
                <div className="resume-entry-heading">
                  <h3>{internship.position}</h3>
                  <span className="resume-entry-arrangement">{internship.arrangement}</span>
                </div>
                <p className="resume-company">{internship.company}</p>
                <p className="resume-entry-date">{internship.startDate} <span aria-hidden="true">/</span> Internship completed</p>
                <p className="resume-entry-description">
                  Worked on Microsoft Power Platform solutions, developing business applications and workflow automation using Power Apps, Dataverse, Power Automate, and Power Fx.
                </p>
                <div className="resume-supporting-projects">
                  <h4>SUPPORTING INTERNSHIP PROJECTS</h4>
                  <ul>{internshipProjects.map((title) => <li key={title}>{title}</li>)}</ul>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.section>

        <motion.section className="resume-section" aria-labelledby="resume-projects" {...reveal(reduceMotion)}>
          <div className="resume-section-heading">
            <p className="resume-section-kicker">02 / SELECTED WORK</p>
            <h2 id="resume-projects">Selected Projects</h2>
          </div>
          <div className="resume-project-grid">
            {resumeProjects.map((project, index) => (
              <motion.article
                className="resume-project-card"
                key={project.id}
                {...reveal(reduceMotion, index * 0.04)}
                onPointerMove={setTilt}
                onPointerLeave={(event) => resetTilt(event.currentTarget)}
              >
                <div className="resume-project-cover">
                  <img src={project.coverImage} alt={project.coverImageAlt} loading="lazy" decoding="async" />
                  <span className="resume-project-status">{project.status}</span>
                </div>
                <div className="resume-project-copy">
                  <p className="resume-project-number">PROJECT / {project.number}</p>
                  <h3>{projectDisplayTitles[project.id] ?? project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="resume-project-technologies" aria-label={`${project.title} technologies`}>
                    {project.technologies.slice(0, 5).map((technology) => (
                      <li key={technology}><TechnologyMark name={technology} /><span>{technology}</span></li>
                    ))}
                  </ul>
                  {(project.githubUrl || project.liveDemoUrl || project.id === "marketing-response-prediction") && (
                    <div className="resume-project-links">
                      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>}
                      {project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight aria-hidden="true" /></a>}
                      {project.id === "marketing-response-prediction" && <a href={project.caseStudyPath}>Case study <ArrowUpRight aria-hidden="true" /></a>}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section className="resume-section" aria-labelledby="resume-skills" {...reveal(reduceMotion)}>
          <div className="resume-section-heading">
            <p className="resume-section-kicker">03 / TOOLKIT</p>
            <h2 id="resume-skills">Technical Skills</h2>
          </div>
          <div className="resume-skill-groups">
            {skillCategories.map((category) => {
              const skills = category.skills.filter((skill) => !excludedResumeSkills.has(skill))
              return (
                <article className="resume-skill-group" key={category.id}>
                  <h3>{category.title}</h3>
                  <ul>
                    {skills.map((skill) => (
                      <li key={skill}><TechnologyMark name={skill} /><span>{skill}</span></li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </motion.section>

        <motion.section className="resume-section resume-education-section" aria-labelledby="resume-education" {...reveal(reduceMotion)}>
          <div className="resume-section-heading">
            <p className="resume-section-kicker">04 / EDUCATION</p>
            <h2 id="resume-education">Education</h2>
          </div>
          <article className="resume-education-card">
            <span className="resume-education-icon"><GraduationCap aria-hidden="true" /></span>
            <div><h3>{education.degree}</h3><p>Academic foundation in Artificial Intelligence and Data Science.</p></div>
          </article>
        </motion.section>

        <motion.section className="resume-section resume-interest-section" aria-labelledby="resume-interests" {...reveal(reduceMotion)}>
          <div className="resume-section-heading">
            <p className="resume-section-kicker">05 / CAREER INTERESTS</p>
            <h2 id="resume-interests">Areas of Interest</h2>
          </div>
          <ul className="resume-interest-list">{careerInterests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
        </motion.section>

        <footer className="resume-footer">
          <a href="/#top">Return to the portfolio <span aria-hidden="true">↑</span></a>
          <span>DM. <span aria-hidden="true">/</span> India</span>
        </footer>
      </article>
    </div>
  )
}

export default Resume
