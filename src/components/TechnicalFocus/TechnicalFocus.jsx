import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Mouse } from "lucide-react"
import {
  siCss, siDotnet, siFastapi, siFlask, siGit, siGithub, siGooglegemini, siHtml5,
  siJavascript, siNumpy, siOllama, siPandas, siPostgresql, siPython, siReact,
  siScikitlearn, siSqlite, siVite,
} from "simple-icons"
import {
  Bot, Braces, ChartNoAxesCombined, ChartSpline, Database, DatabaseZap,
  Gauge, GitBranch, Grid2X2, MessagesSquare, PanelsTopLeft, Tags, WandSparkles, Workflow,
} from "lucide-react"
import { environmentGroups, getFocusWindow, technicalFocusCategories, wrapFocusIndex } from "./technicalFocusData"
import "./TechnicalFocus.css"

const technologyIcons = {
  Python: siPython,
  Flask: siFlask,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  React: siReact,
  Vite: siVite,
  "ASP.NET Core": siDotnet,
  ".NET": siDotnet,
  FastAPI: siFastapi,
  "FastAPI Model Deployment": siFastapi,
  SQLite: siSqlite,
  PostgreSQL: siPostgresql,
  Git: siGit,
  GitHub: siGithub,
  Pandas: siPandas,
  NumPy: siNumpy,
  "Scikit-learn": siScikitlearn,
  Gemini: siGooglegemini,
  Ollama: siOllama,
}

const conceptualTechnologyIcons = {
  Matplotlib: ChartSpline,
  SQL: Database,
  "Logistic Regression": ChartSpline,
  "Random Forest": GitBranch,
  Classification: Tags,
  "Model Evaluation": Gauge,
  "Personal AI Agent": Bot,
  "Session Context": MessagesSquare,
  "Persistent Memory": DatabaseZap,
  "Copilot Studio": Bot,
  "Power Apps Canvas": PanelsTopLeft,
  "Model-driven Apps": Grid2X2,
  "Power Automate": Workflow,
  Dataverse: Database,
  "Power Fx": Braces,
  "AI Builder": WandSparkles,
  "Power BI": ChartNoAxesCombined,
}

const alternateBrandInk = {
  GitHub: { dark: "#f0efed", light: "#24292f" },
  Ollama: { dark: "#e8e5df", light: "#242424" },
  JavaScript: { dark: "#f7df1e", light: "#a67d00" },
}

function FocusIcon({ name, className = "" }) {
  const iconPaths = {
    code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
    chart: <><path d="M3 3v18h18M7 14l4-4 4 3 6-7" /><path d="M7 18v-4m5 4v-8m5 8v-5m5 5V8" /></>,
    brain: <><path d="M12 4a3 3 0 0 0-5.8 1.1A3.5 3.5 0 0 0 5 11a3.5 3.5 0 0 0 2.2 6.1A3 3 0 0 0 12 19Z" /><path d="M12 4a3 3 0 0 1 5.8 1.1A3.5 3.5 0 0 1 19 11a3.5 3.5 0 0 1-2.2 6.1A3 3 0 0 1 12 19M12 4v16M7 10h3m4 3h3m-7 3h2" /></>,
    workflow: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><circle cx="18" cy="6" r="3" /><path d="M9 6h6M6 9v5a3 3 0 0 0 3 3h6" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    folder: <><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" /><path d="M3 9h18" /></>,
  }
  return <svg className={`focus-icon ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">{iconPaths[name] ?? iconPaths.code}</svg>
}

function TechnologyIcon({ name }) {
  const brand = technologyIcons[name]
  if (brand) {
    const ink = alternateBrandInk[name]
    const brandColor = `#${brand.hex}`
    return (
      <svg
        className="focus-tech-icon focus-tech-icon-brand"
        style={{ "--focus-tech-icon-dark": ink?.dark ?? brandColor, "--focus-tech-icon-light": ink?.light ?? brandColor }}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={brand.path} />
      </svg>
    )
  }

  const Icon = conceptualTechnologyIcons[name] ?? Braces
  return <Icon className="focus-tech-icon" aria-hidden="true" />
}

function TechnologyChip({ name }) {
  return (
    <span className="focus-tag">
      <TechnologyIcon name={name} />
      <span>{name}</span>
    </span>
  )
}

function EvidenceItem({ item }) {
  return (
    <div className="focus-evidence-item">
      <span className="focus-evidence-icon"><FocusIcon name={item.icon} /></span>
      <span className="focus-evidence-copy">
        {item.href
          ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}<span aria-hidden="true"> ↗</span></a>
          : <strong>{item.title}</strong>}
        <span>{item.description}</span>
        {item.secondaryHref && <a className="focus-evidence-secondary" href={item.secondaryHref} target="_blank" rel="noopener noreferrer">View GitHub repository ↗</a>}
      </span>
    </div>
  )
}

function CategoryDetail({ category, reduceMotion }) {
  return (
    <motion.div
      key={category.id}
      className="focus-detail-content"
      role="region"
      aria-labelledby={`focus-detail-title-${category.id}`}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
    >
      <div className="focus-detail-topline">
        <span>{category.number} <i>/</i> 05</span>
        <span>{category.label}</span>
      </div>
      <div className="focus-detail-heading">
        <span className="focus-detail-icon"><FocusIcon name={category.icon} /></span>
        <div>
          <h3 id={`focus-detail-title-${category.id}`}>{category.title}</h3>
          <p>{category.description}</p>
        </div>
      </div>

      <div className="focus-detail-section">
        <h4><span className="focus-detail-marker" aria-hidden="true" /> TECHNICAL TOOLKIT</h4>
        {category.technologyGroups ? (
          <div className="focus-technology-groups">
            {category.technologyGroups.map((group) => (
              <div className="focus-technology-group" key={group.label}>
                <span>{group.label}</span>
                <div className="focus-tags">{group.items.map((item) => <TechnologyChip key={item} name={item} />)}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="focus-tags">{category.technologies.map((item) => <TechnologyChip key={item} name={item} />)}</div>
        )}
      </div>

      <div className="focus-detail-section focus-evidence-section">
        <div className="focus-evidence-heading">
          <h4><span className="focus-detail-marker" aria-hidden="true" /> {category.evidenceLabel}</h4>
          <span>{category.experienceType}</span>
        </div>
        <div className="focus-evidence-list">
          {category.evidence.map((item) => <EvidenceItem item={item} key={item.title} />)}
        </div>
      </div>
    </motion.div>
  )
}

function TechnicalFocus() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [travelDirection, setTravelDirection] = useState(0)
  const [travelPhase, setTravelPhase] = useState("idle")
  const reduceMotion = useReducedMotion()
  const galleryRef = useRef(null)
  const transitionTimerRef = useRef(0)
  const wheelHandlerRef = useRef(null)
  const touchStartYRef = useRef(null)
  const swipingRef = useRef(false)
  const selectionLockedRef = useRef(false)

  const activeCategory = technicalFocusCategories[activeIndex]
  const displayedCards = getFocusWindow(activeIndex)

  function selectIndex(nextIndex) {
    const normalizedIndex = wrapFocusIndex(nextIndex)
    if (normalizedIndex === activeIndex || selectionLockedRef.current) return

    const forward = wrapFocusIndex(normalizedIndex - activeIndex)
    const backward = wrapFocusIndex(activeIndex - normalizedIndex)
    const direction = forward <= backward ? 1 : -1
    const isAdjacent = Math.min(forward, backward) === 1

    if (reduceMotion || !isAdjacent) {
      setActiveIndex(normalizedIndex)
      setTravelPhase("idle")
      return
    }

    selectionLockedRef.current = true
    setTravelDirection(direction)
    setTravelPhase("moving")
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveIndex(normalizedIndex)
      setTravelPhase("rebase")
      window.requestAnimationFrame(() => {
        setTravelPhase("idle")
        selectionLockedRef.current = false
      })
    }, 260)
  }

  function moveBy(offset) {
    selectIndex(activeIndex + offset)
  }

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return undefined
    let accumulatedDelta = 0
    let lastStepAt = Number.NEGATIVE_INFINITY

    function handleWheel(event) {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      const now = performance.now()
      if (now - lastStepAt > 480) accumulatedDelta = 0
      accumulatedDelta += event.deltaY
      if (Math.abs(accumulatedDelta) < 64) return
      event.preventDefault()
      if (now - lastStepAt < 420) return
      const direction = accumulatedDelta > 0 ? 1 : -1
      accumulatedDelta = 0
      lastStepAt = now
      wheelHandlerRef.current?.(direction)
    }

    gallery.addEventListener("wheel", handleWheel, { passive: false })
    return () => gallery.removeEventListener("wheel", handleWheel)
  }, [])

  useEffect(() => {
    wheelHandlerRef.current = moveBy
  })

  useEffect(() => () => window.clearTimeout(transitionTimerRef.current), [])

  function handleGalleryKeyDown(event) {
    if (["ArrowDown", "ArrowRight"].includes(event.key)) {
      event.preventDefault()
      moveBy(1)
    } else if (["ArrowUp", "ArrowLeft"].includes(event.key)) {
      event.preventDefault()
      moveBy(-1)
    } else if (event.key === "Home") {
      event.preventDefault()
      selectIndex(0)
    } else if (event.key === "End") {
      event.preventDefault()
      selectIndex(technicalFocusCategories.length - 1)
    }
  }

  function handleTouchStart(event) {
    touchStartYRef.current = event.touches[0]?.clientY ?? null
    swipingRef.current = false
  }

  function handleTouchEnd(event) {
    if (touchStartYRef.current === null) return
    const endY = event.changedTouches[0]?.clientY
    const delta = touchStartYRef.current - endY
    touchStartYRef.current = null
    if (Math.abs(delta) < 42) return
    swipingRef.current = true
    moveBy(delta > 0 ? 1 : -1)
    window.setTimeout(() => { swipingRef.current = false }, 220)
  }

  return (
    <section className="technical-focus-section" id="technical-focus" aria-labelledby="technical-focus-title">
      <div className="technical-focus-shell">
        <div className="technical-focus-layout">
          <div className="technical-focus-left">
            <header className="focus-section-heading">
              <p className="focus-eyebrow"><span aria-hidden="true" /> HOW I BUILD <b>/</b> SYSTEMS</p>
              <h2 id="technical-focus-title"><span className="focus-title-primary">TECHNICAL</span> <span className="focus-title-second">FOCUS</span><i>.</i></h2>
              <p className="focus-section-intro">The core areas I work with, the tools I use, and how they come together to build practical, data-driven systems.</p>
            </header>

            <div
              className="focus-gallery"
              ref={galleryRef}
              role="region"
              aria-label="Technical focus category gallery"
              aria-roledescription="vertical carousel"
              onKeyDown={handleGalleryKeyDown}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="focus-gallery-viewport">
                <motion.div
                  className="focus-gallery-track"
                  animate={{ y: travelPhase === "moving" ? -travelDirection * 86 : 0 }}
                  transition={{ duration: travelPhase === "moving" ? (reduceMotion ? 0 : 0.26) : 0, ease: [0.22, 1, 0.36, 1] }}
                >
                  {displayedCards.map((category, position) => {
                    const selected = position === 1
                    const categoryIndex = technicalFocusCategories.findIndex((item) => item.id === category.id)
                    return (
                      <motion.button
                        className={`focus-gallery-card${selected ? " is-selected" : " is-preview"}`}
                        key={category.id}
                        type="button"
                        aria-pressed={selected}
                        aria-label={`${selected ? "Selected" : "Select"} ${category.title}`}
                        onClick={() => {
                          if (swipingRef.current) return
                          selectIndex(categoryIndex)
                        }}
                        initial={false}
                        animate={{ opacity: selected ? 1 : 0.62, scale: selected ? 1.015 : 0.96 }}
                        transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
                      >
                        <span className="focus-gallery-icon"><FocusIcon name={category.icon} /></span>
                        <span className="focus-gallery-copy"><strong>{category.title}</strong><span>{category.description}</span></span>
                        <span className="focus-gallery-number">{category.number}</span>
                      </motion.button>
                    )
                  })}
                </motion.div>
              </div>
              <p className="focus-gallery-hint"><Mouse aria-hidden="true" /><span>SCROLL, SWIPE OR SELECT A CATEGORY</span></p>
              <div className="focus-position-indicators" role="group" aria-label="Choose a technical focus category">
                {technicalFocusCategories.map((category, index) => (
                  <button
                    className={`focus-position-indicator${activeIndex === index ? " is-active" : ""}`}
                    key={category.id}
                    type="button"
                    aria-label={`Show ${category.number}: ${category.title}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => selectIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          <aside className="focus-detail-panel" aria-label="Selected technical focus details">
            <AnimatePresence mode="wait" initial={false}>
              <CategoryDetail category={activeCategory} reduceMotion={reduceMotion} key={activeCategory.id} />
            </AnimatePresence>
          </aside>
        </div>

        <div className="focus-environment" aria-labelledby="focus-environment-title">
          <div className="focus-environment-heading">
            <h2 className="focus-eyebrow" id="focus-environment-title"><span aria-hidden="true" /> TOOLS &amp; ENVIRONMENT</h2>
            <span>SUPPORTING TOOLKIT</span>
          </div>
          <div className="focus-environment-grid">
            {environmentGroups.map((group) => (
              <div className="focus-environment-group" key={group.label}>
                <h3>{group.label}</h3>
                <div className="focus-tags">{group.items.map((item) => <span className="focus-tag" key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechnicalFocus
