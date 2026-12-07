import { useMemo, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react"
import { projects } from "../../data/projects"
import { resetPointerTilt, updatePointerTilt } from "../../utils/pointerTilt"
import ProjectCard, { ProjectIcon } from "./ProjectCard"
import "./Projects.css"

const categoryOptions = [
  { id: "all", label: "All", icon: "layers" },
  { id: "ml-ai", label: "ML / AI", icon: "brain" },
  { id: "web-apps", label: "Web Apps", icon: "code" },
  { id: "tools", label: "Tools", icon: "folder" },
  { id: "power-platform", label: "Power Platform", icon: "workflow" },
  { id: "data-analytics", label: "Data Analytics", icon: "chart" },
]

function ProjectListRow({ project, index, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`project-list-row${selected ? " is-selected" : ""}`}
      onClick={() => project.caseStudyPath ? window.location.assign(project.caseStudyPath) : onSelect(project.id)}
      aria-pressed={selected}
      aria-label={`Select project ${String(index + 1).padStart(2, "0")}: ${project.title}, ${project.categoryLabel}, ${project.status}`}
    >
      <span className="project-row-number">{String(index + 1).padStart(2, "0")}</span>
      <span className="project-row-copy">
        <span className="project-row-title">{project.title}</span>
        <span className="project-category-badge"><ProjectIcon name={project.icon} />{project.categoryLabel}</span>
      </span>
      <span className={`project-row-status status-${project.status.toLowerCase().replaceAll(" ", "-").replace(/[()]/g, "")}`}>
        <span aria-hidden="true" />{project.status}
      </span>
      <ChevronRight className="project-row-arrow" aria-hidden="true" />
    </button>
  )
}

function ProjectDetails({ project, onClose, reduceMotion }) {
  const [activePageIndex, setActivePageIndex] = useState(0)
  const pages = project.pages ?? []
  const page = pages[activePageIndex] ?? pages[0]

  function handleTabKeyDown(event, index) {
    let nextIndex
    if (event.key === "ArrowRight") nextIndex = (index + 1) % pages.length
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + pages.length) % pages.length
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = pages.length - 1
    else return
    event.preventDefault()
    setActivePageIndex(nextIndex)
    event.currentTarget.parentElement?.querySelectorAll('[role="tab"]')[nextIndex]?.focus()
  }

  if (!page) return null

  return (
    <motion.section
      className="project-detail-panel"
      aria-labelledby="project-detail-title"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
    >
      <div className="project-detail-header">
        <button className="all-projects-button" type="button" onClick={onClose}><ArrowLeft aria-hidden="true" /> <span>Back to Projects</span></button>
        <span className="project-detail-count">{String(activePageIndex + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}</span>
      </div>
      <h3 id="project-detail-title">{project.title}</h3>
      <div className="project-detail-technologies">
        <span className="detail-section-label">TECHNOLOGIES</span>
        {project.technologies.length ? (
          <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        ) : <p className="project-detail-placeholder">Technology details have not been documented.</p>}
      </div>
      {pages.length > 1 && (
        <div className="project-detail-tabs" role="tablist" aria-label={`${project.title} details`}>
          {pages.map((item, index) => (
            <button key={item.id} type="button" role="tab" tabIndex={index === activePageIndex ? 0 : -1} aria-selected={index === activePageIndex} className={`project-detail-tab${index === activePageIndex ? " is-active" : ""}`} onClick={() => setActivePageIndex(index)} onKeyDown={(event) => handleTabKeyDown(event, index)}>
              {item.label}
            </button>
          ))}
        </div>
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page.id}
          className="project-detail-page"
          role="tabpanel"
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <div className="project-detail-copy">
            <h4>{page.heading}</h4>
            {page.body && <p>{page.body}</p>}
            {page.objective && <div className="project-detail-objective"><h5>Objective</h5><p>{page.objective}</p></div>}
            {page.points && <ul className="project-detail-points">{page.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            {page.placeholder && <p className="project-detail-placeholder">{page.placeholder}</p>}
          </div>
          {page.images?.length > 0 && (
            <div className="project-detail-image-grid">
              {page.images.map((image) => (
                <figure className="project-detail-image" key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="project-detail-footer">
        <span>PROJECT INFORMATION</span>
        <div>
          <button type="button" onClick={() => setActivePageIndex((index) => Math.max(0, index - 1))} disabled={activePageIndex === 0} aria-label="Previous project detail"><ArrowLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => setActivePageIndex((index) => Math.min(pages.length - 1, index + 1))} disabled={activePageIndex >= pages.length - 1} aria-label="Next project detail"><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
    </motion.section>
  )
}

function Projects() {
  const reduceMotion = useReducedMotion()
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [activeProjectId, setActiveProjectId] = useState("marketing-response-prediction")
  const [detailProjectId, setDetailProjectId] = useState(null)
  const touchStartX = useRef(null)
  const pointerEffectCard = useRef(null)

  const availableCategories = useMemo(() => new Set(projects.map((project) => project.category)), [])
  const filters = categoryOptions.filter((option) => option.id === "all" || availableCategories.has(option.id))
  const visibleProjects = useMemo(() => [...projects]
    .filter((project) => categoryFilter === "all" || project.category === categoryFilter)
    .sort((first, second) => first.galleryOrder - second.galleryOrder), [categoryFilter])
  const activeProject = visibleProjects.find((project) => project.id === activeProjectId) ?? visibleProjects[0] ?? null
  const activeIndex = activeProject ? visibleProjects.findIndex((project) => project.id === activeProject.id) : 0
  const detailProject = projects.find((project) => project.id === detailProjectId)

  function selectCategory(categoryId) {
    const nextProjects = [...projects]
      .filter((project) => categoryId === "all" || project.category === categoryId)
      .sort((first, second) => first.galleryOrder - second.galleryOrder)
    setCategoryFilter(categoryId)
    setActiveProjectId((selectedId) => nextProjects.some((project) => project.id === selectedId)
      ? selectedId
      : nextProjects[0]?.id ?? null)
    setDetailProjectId(null)
  }

  function selectProject(projectId) {
    setActiveProjectId(projectId)
  }

  function moveCarousel(direction) {
    if (visibleProjects.length < 2) return
    const nextIndex = (activeIndex + direction + visibleProjects.length) % visibleProjects.length
    setActiveProjectId(visibleProjects[nextIndex].id)
  }

  function handleCarouselKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    event.preventDefault()
    moveCarousel(event.key === "ArrowLeft" ? -1 : 1)
  }

  function handleTouchStart(event) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 45) moveCarousel(delta < 0 ? 1 : -1)
    touchStartX.current = null
  }

  function resetCardPointerEffect(card) {
    if (!card) return
    resetPointerTilt(card)
    pointerEffectCard.current = null
  }

  function handleCarouselPointerMove(event) {
    if (reduceMotion || event.pointerType !== "mouse") {
      resetCardPointerEffect(pointerEffectCard.current)
      return
    }

    const { clientX, clientY } = event
    const card = [...event.currentTarget.querySelectorAll(".project-card")]
      .filter((candidate) => {
        const bounds = candidate.getBoundingClientRect()
        return getComputedStyle(candidate).display !== "none"
          && clientX >= bounds.left && clientX <= bounds.right
          && clientY >= bounds.top && clientY <= bounds.bottom
      })
      .sort((first, second) => Number(getComputedStyle(second).zIndex) - Number(getComputedStyle(first).zIndex))[0]

    if (pointerEffectCard.current !== card) resetCardPointerEffect(pointerEffectCard.current)
    if (!card) return

    updatePointerTilt(card, clientX, clientY)
    pointerEffectCard.current = card
  }

  const carouselCards = []
  if (visibleProjects.length === 2) {
    carouselCards.push({ project: visibleProjects[(activeIndex + 1) % 2], position: activeIndex === 0 ? 1 : -1 })
  } else if (visibleProjects.length > 2) {
    carouselCards.push({ project: visibleProjects[(activeIndex - 1 + visibleProjects.length) % visibleProjects.length], position: -1 })
  }
  if (activeProject) carouselCards.push({ project: activeProject, position: 0 })
  if (visibleProjects.length > 2) {
    carouselCards.push({ project: visibleProjects[(activeIndex + 1) % visibleProjects.length], position: 1 })
  }

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-heading">
        <p className="projects-eyebrow"><span aria-hidden="true" />PROJECTS</p>
        <h2 id="projects-title"><span className="projects-title-primary">SELECTED</span> <span className="projects-title-outline">WORK</span><span className="projects-title-dot">.</span></h2>
        <p className="projects-intro">A collection of projects that show how I turn ideas into working applications, data solutions, and intelligent systems.</p>
      </div>

      <div className="projects-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => {
            const count = filter.id === "all" ? projects.length : projects.filter((project) => project.category === filter.id).length
            return (
              <button key={filter.id} className={`project-filter${categoryFilter === filter.id ? " is-active" : ""}`} type="button" aria-pressed={categoryFilter === filter.id} onClick={() => selectCategory(filter.id)}>
                <ProjectIcon name={filter.icon} /><span>{filter.label}</span><b>{count}</b>
              </button>
            )
          })}
        </div>
        <p className="project-visible-count" aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
      </div>

      <div className={`projects-gallery-layout${detailProject ? " has-details" : ""}`}>
        <section className="projects-carousel-panel" aria-label="Featured project carousel">
          <div className="projects-carousel-stage" role="region" aria-roledescription="carousel" aria-label="Featured projects" tabIndex={0} onKeyDown={handleCarouselKeyDown} onPointerMoveCapture={handleCarouselPointerMove} onPointerLeave={() => resetCardPointerEffect(pointerEffectCard.current)} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStartX.current = null }}>
            <div className="projects-carousel-track">
              <AnimatePresence initial={false}>
                {carouselCards.map(({ project, position }) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={visibleProjects.findIndex((item) => item.id === project.id)}
                    total={visibleProjects.length}
                    position={position}
                    reduceMotion={reduceMotion}
                    onSelect={() => setDetailProjectId(project.id)}
                  />
                ))}
              </AnimatePresence>
            </div>
            <button className="carousel-arrow carousel-arrow-previous" type="button" onClick={() => moveCarousel(-1)} disabled={visibleProjects.length < 2} aria-label="Previous project"><ArrowLeft aria-hidden="true" /></button>
            <button className="carousel-arrow carousel-arrow-next" type="button" onClick={() => moveCarousel(1)} disabled={visibleProjects.length < 2} aria-label="Next project"><ArrowRight aria-hidden="true" /></button>
          </div>
          <div className="carousel-position-row">
            <span className="carousel-position-count">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(visibleProjects.length).padStart(2, "0")}</span>
            <div className="carousel-position-dots" role="group" aria-label="Choose a project">
              {visibleProjects.map((project, index) => (
                <button key={project.id} type="button" className={`carousel-position-dot${project.id === activeProject?.id ? " is-active" : ""}`} onClick={() => selectProject(project.id)} aria-label={`Show project ${index + 1}: ${project.title}`} aria-current={project.id === activeProject?.id ? "true" : undefined} />
              ))}
            </div>
            <span className="carousel-swipe-hint">SWIPE OR USE ARROWS</span>
          </div>
        </section>

        <section className="project-list-panel" aria-label="All projects">
          <div className="project-list-header"><span>PROJECT INDEX</span><span>{String(visibleProjects.length).padStart(2, "0")} WORKS</span></div>
          <div className="project-list-rows">
            {visibleProjects.map((project, index) => (
              <ProjectListRow key={project.id} project={project} index={index} selected={project.id === activeProject?.id} onSelect={selectProject} />
            ))}
          </div>
        </section>
      </div>

      <AnimatePresence initial={false}>
        {detailProject && <ProjectDetails key={detailProject.id} project={detailProject} onClose={() => setDetailProjectId(null)} reduceMotion={reduceMotion} />}
      </AnimatePresence>
    </section>
  )
}

export default Projects
