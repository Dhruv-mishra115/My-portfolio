import { motion } from "motion/react"
import { Activity, Bot, ChartNoAxesCombined, ChartSpline, Database, DatabaseZap, FileText, Layers3, PanelsTopLeft, Workflow } from "lucide-react"
import {
  siDotnet, siFastapi, siFlask, siGithub, siGooglegemini, siHtml5, siPostgresql,
  siPython, siReact, siScikitlearn, siSqlite, siVite,
} from "simple-icons"

const brandMarks = {
  Python: siPython,
  FastAPI: siFastapi,
  "Scikit-learn": siScikitlearn,
  React: siReact,
  "React 18": siReact,
  Vite: siVite,
  SQLite: siSqlite,
  PostgreSQL: siPostgresql,
  GitHub: siGithub,
  ".NET": siDotnet,
  "ASP.NET Core Web API": siDotnet,
  Flask: siFlask,
  HTML: siHtml5,
  Gemini: siGooglegemini,
}

const conceptualMarks = {
  PySide6: PanelsTopLeft,
  Watchdog: Activity,
  "Power Apps": PanelsTopLeft,
  Dataverse: Database,
  "Power Automate": Workflow,
  "Copilot Studio": Bot,
  "Microsoft Copilot Studio": Bot,
  "Microsoft Dataverse": Database,
  "Power Fx": FileText,
  "Business Process Flows": Workflow,
  "Entity Framework Core": DatabaseZap,
  "Power BI": ChartNoAxesCombined,
  "Data modelling": Database,
  "Data visualization": ChartSpline,
  "AI Builder": Bot,
  LLM: Bot,
  Ollama: Bot,
}

const iconTitle = (name) => name.replace("Microsoft ", "")

export function TechnologyMark({ name, className = "" }) {
  const brand = brandMarks[name]
  if (brand) {
    return (
      <svg className={`technology-mark technology-mark-brand ${className}`} viewBox="0 0 24 24" fill="currentColor" style={{ color: `#${brand.hex}` }} aria-hidden="true">
        <path d={brand.path} />
      </svg>
    )
  }

  const Icon = conceptualMarks[name] ?? Layers3
  return <Icon className={`technology-mark ${className}`} strokeWidth={1.8} aria-hidden="true" />
}

export function ProjectIcon({ name }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }
  const icons = {
    code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
    workflow: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 6h3a3 3 0 0 1 3 3v3a3 3 0 0 0 3 3M6 9v5a3 3 0 0 0 3 3h6" /></>,
    folder: <><path d="M4 11.5V8a2 2 0 0 1 2-2h7l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /><path d="M4.5 11h18" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    football: <><circle cx="12" cy="12" r="9" /><path d="m12 7 3 2v4l-3 2-3-2V9l3-2Zm0 0-1.4-3.8M15 9l3.8-1.3M15 13l2.7 3.2M9 13l-2.7 3.2M9 9 5.2 7.7M12 15v6" /></>,
    brain: <><path d="M12 4a3 3 0 0 0-5.7 1.2A3.4 3.4 0 0 0 4 11a3.5 3.5 0 0 0 1.4 5.8A3.2 3.2 0 0 0 11 19v-7" /><path d="M12 4a3 3 0 0 1 5.7 1.2A3.4 3.4 0 0 1 20 11a3.5 3.5 0 0 1-1.4 5.8A3.2 3.2 0 0 1 13 19v-7M8 9h3m-4 4h4m6-4h-3m4 4h-4" /></>,
    chart: <><path d="M4 20h17" /><rect x="6" y="12" width="3" height="8" rx=".5" /><rect x="11" y="8" width="3" height="12" rx=".5" /><rect x="16" y="4" width="3" height="16" rx=".5" /></>,
  }

  return <svg className="project-icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>{icons[name] ?? icons.layers}</svg>
}

function ProjectStatus({ status }) {
  const statusClass = status.toLowerCase().replaceAll(" ", "-").replace(/[()]/g, "")
  return <span className={`project-status status-${statusClass}`}><span className="project-status-dot" aria-hidden="true" />{status}</span>
}

function ProjectLinks({ project }) {
  return (
    <div className="project-card-links">
      {project.githubUrl && <a className="project-card-link project-github-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub (opens in a new tab)`}><TechnologyMark name="GitHub" /> <span>GitHub</span></a>}
      {project.liveDemoUrl && <a className="project-card-link" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo (opens in a new tab)`}>Live demo <span aria-hidden="true">↗</span></a>}
    </div>
  )
}

function ProjectCard({ project, index, total, position, reduceMotion, onSelect }) {
  const isActive = position === 0
  const marks = project.technologyMarks ?? project.technologies.slice(0, 4)

  return (
    <motion.article
      className={`project-card${isActive ? " is-active" : " is-adjacent"} position-${position < 0 ? "previous" : position > 0 ? "next" : "active"}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}: ${project.title}`}
      aria-current={isActive ? "true" : undefined}
      aria-hidden={!isActive}
      inert={!isActive}
      initial={false}
      animate={{
        x: "-50%",
        y: "-50%",
        scale: position === 0 ? 1 : 0.9,
        rotateY: position < 0 ? -8 : position > 0 ? 8 : 0,
        opacity: 1,
        zIndex: position === 0 ? 3 : 1,
      }}
      transition={{ duration: reduceMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="project-card-glass">
        <div className="project-card-visual" aria-hidden="true">
          <img src={project.coverImage} alt="" className="project-card-cover" loading={isActive ? "eager" : "lazy"} decoding="async" />
          <div className="project-card-visual-meta">
            <span className="project-category-badge"><ProjectIcon name={project.icon} />{project.categoryLabel}</span>
            <ProjectStatus status={project.status} />
          </div>
        </div>

        <div className="project-card-copy">
          <span className="project-card-index">PROJECT / {String(index + 1).padStart(2, "0")}</span>
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
          {marks.length > 0 && (
            <ul className="project-technologies" aria-label={`${project.title} highlighted technologies`}>
              {marks.slice(0, 4).map((name) => <li className="project-technology-badge" key={name}><TechnologyMark name={name} /><span>{iconTitle(name)}</span></li>)}
              {project.technologies.length > marks.length && <li className="project-technology-more">+{project.technologies.length - marks.length}</li>}
            </ul>
          )}
          <div className="project-card-footer">
            <ProjectLinks project={project} />
            {project.caseStudyPath ? (
              <a className="project-details-button" href={project.caseStudyPath}>
                View Details <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <button className="project-details-button" type="button" onClick={() => onSelect(project)}>
                View Details <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
