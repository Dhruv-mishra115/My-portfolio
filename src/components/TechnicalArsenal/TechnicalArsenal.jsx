import { useMemo, useState } from "react"
import { useReducedMotion } from "motion/react"
import {
  Activity, Brain, Braces, ChartSpline, Code2, Database, DatabaseZap,
  Gauge, PanelsTopLeft, Workflow,
} from "lucide-react"
import {
  siCss, siDotnet, siFlask, siGit, siGithub, siGooglegemini, siHtml5,
  siJavascript, siPostgresql, siPython, siReact, siSqlite, siVite,
} from "simple-icons"
import { skillCategories } from "../../data/skills"
import { resetPointerTilt, subtlePointerTilt, updatePointerTilt } from "../../utils/pointerTilt"
import "./TechnicalArsenal.css"

const categoryNumbers = Object.fromEntries(
  skillCategories.map((category, index) => [category.id, String(index + 1).padStart(2, "0")]),
)

const skillMarks = {
  Python: siPython,
  JavaScript: siJavascript,
  "C#": Braces,
  HTML: siHtml5,
  CSS: siCss,
  React: siReact,
  Vite: siVite,
  Flask: siFlask,
  "ASP.NET Core Web API": siDotnet,
  SQLite: siSqlite,
  PostgreSQL: siPostgresql,
  SQL: Database,
  "Entity Framework Core": DatabaseZap,
  "Machine Learning fundamentals": Brain,
  "Regression and Classification": ChartSpline,
  "Gradient Descent and Optimization": Gauge,
  "Generative AI API integration (Gemini)": siGooglegemini,
  "Git and GitHub": [siGit, siGithub],
  "VS Code": Code2,
  "Microsoft Power Apps": PanelsTopLeft,
  "Power Automate": Workflow,
  Dataverse: Database,
  "Power Fx": Braces,
}

function ArsenalSkillMark({ skill }) {
  const mark = skillMarks[skill]
  const marks = Array.isArray(mark) ? mark : [mark]

  return (
    <span className="arsenal-skill-marks" aria-hidden="true">
      {marks.map((item, index) => {
        if (item.path) {
          const isGithub = item.title === "GitHub"
          return (
            <svg
              className={`arsenal-skill-mark${isGithub ? " arsenal-mark-github" : ""}`}
              key={`${item.title}-${index}`}
              viewBox="0 0 24 24"
              fill="currentColor"
              style={isGithub ? undefined : { color: `#${item.hex}` }}
            >
              <path d={item.path} />
            </svg>
          )
        }

        const Icon = item ?? Activity
        return <Icon className="arsenal-skill-mark" key={`${skill}-${index}`} aria-hidden="true" strokeWidth={1.8} />
      })}
    </span>
  )
}

function TechnicalArsenal() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const reduceMotion = useReducedMotion()

  const visibleCategories = useMemo(
    () => selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((category) => category.id === selectedCategory),
    [selectedCategory],
  )

  const visibleSkillCount = visibleCategories.reduce(
    (total, category) => total + category.skills.length,
    0,
  )

  function handleCategoryPointerMove(event) {
    const card = event.currentTarget
    if (reduceMotion || event.pointerType !== "mouse") {
      resetPointerTilt(card, 300)
      return
    }
    updatePointerTilt(card, event.clientX, event.clientY, subtlePointerTilt)
  }

  return (
    <section className="arsenal-section" id="technical-arsenal" aria-labelledby="arsenal-title">
      <div className="arsenal-heading">
        <p className="eyebrow">CAPABILITIES <span>/</span> TECHNICAL TOOLKIT</p>
        <h2 id="arsenal-title"><span className="arsenal-title-primary">TECHNICAL</span> <span className="arsenal-title-outline">ARSENAL</span><i>.</i></h2>
        <p className="arsenal-intro">
          Technologies and areas of experience across software development, data and AI.
        </p>
      </div>

      <div className="arsenal-filters" role="group" aria-label="Filter skills by category">
        <button
          type="button"
          className="arsenal-filter"
          aria-pressed={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </button>
        {skillCategories.map((category) => (
          <button
            type="button"
            className="arsenal-filter"
            key={category.id}
            aria-pressed={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.title}
          </button>
        ))}
      </div>

      <p className="arsenal-announcement" aria-live="polite" aria-atomic="true">
        Showing {visibleSkillCount} skills in {selectedCategory === "all"
          ? "all categories"
          : skillCategories.find((category) => category.id === selectedCategory)?.title}
      </p>

      <div className="arsenal-grid">
        {visibleCategories.map((category) => (
          <article
            className="arsenal-category"
            key={category.id}
            aria-labelledby={`arsenal-category-${category.id}`}
            onPointerMove={handleCategoryPointerMove}
            onPointerLeave={(event) => resetPointerTilt(event.currentTarget, 300)}
          >
            <div className="arsenal-category-heading">
              <span className="arsenal-category-indicator" aria-hidden="true" />
              <h3 id={`arsenal-category-${category.id}`}>{category.title}</h3>
              <span className="arsenal-category-count" aria-label={`Category ${categoryNumbers[category.id]}`}>
                {categoryNumbers[category.id]}
              </span>
            </div>

            <ul className="arsenal-skills">
              {category.skills.map((skill) => (
                <li className="arsenal-skill" key={skill}><ArsenalSkillMark skill={skill} /><span>{skill}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TechnicalArsenal
