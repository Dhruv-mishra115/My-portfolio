import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useCallback, useEffect, useRef, useState } from "react"
import { projects } from "../../data/projects"
import "./Projects.css"

const waveDots = [
  [80, 206], [141, 220], [204, 232], [272, 244], [343, 250], [418, 245],
  [490, 225], [558, 201], [630, 185], [701, 186], [774, 202], [846, 217],
  [922, 218], [998, 201], [1076, 173], [1150, 148], [1225, 137], [1300, 145],
  [1374, 161], [1450, 172], [1525, 168],
]

function ProjectIcon({ name }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }
  const icons = {
    folder: <><path d="M4 11.5V8a2 2 0 0 1 2-2h7l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /><path d="M4.5 11h18" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    football: <><circle cx="12" cy="12" r="9" /><path d="m12 7 3 2v4l-3 2-3-2V9l3-2Zm0 0-1.4-3.8M15 9l3.8-1.3M15 13l2.7 3.2M9 13l-2.7 3.2M9 9 5.2 7.7M12 15v6" /></>,
    brain: <><path d="M12 4a3 3 0 0 0-5.7 1.2A3.4 3.4 0 0 0 4 11a3.5 3.5 0 0 0 1.4 5.8A3.2 3.2 0 0 0 11 19v-7" /><path d="M12 4a3 3 0 0 1 5.7 1.2A3.4 3.4 0 0 1 20 11a3.5 3.5 0 0 1-1.4 5.8A3.2 3.2 0 0 1 13 19v-7M8 9h3m-4 4h4m6-4h-3m4 4h-4" /></>,
    chart: <><path d="M4 20h17" /><rect x="6" y="12" width="3" height="8" rx=".5" /><rect x="11" y="8" width="3" height="12" rx=".5" /><rect x="16" y="4" width="3" height="16" rx=".5" /></>,
  }

  return <svg className="project-icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>{icons[name] ?? icons.layers}</svg>
}

function ProjectStatus({ status }) {
  const statusClass = status.toLowerCase().replaceAll(" ", "-")
  return <span className={`project-status status-${statusClass}`}><span className="project-status-dot" aria-hidden="true" />{status}</span>
}

function Projects() {
  const reduceMotion = useReducedMotion()
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [showDetailPanel, setShowDetailPanel] = useState(false)
  const [panelExiting, setPanelExiting] = useState(false)
  const [cardLayoutComplete, setCardLayoutComplete] = useState(false)
  const [cardFlipComplete, setCardFlipComplete] = useState(false)
  const [activePageIndex, setActivePageIndex] = useState(0)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [canScrollPrevious, setCanScrollPrevious] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)
  const galleryViewportRef = useRef(null)
  const sectionRef = useRef(null)
  const projectCardRefs = useRef({})
  const projectSelectRefs = useRef({})
  const allProjectsRef = useRef(null)
  const tabRefs = useRef([])
  const lastSelectedProjectId = useRef(null)
  const savedScrollLeft = useRef(0)
  const touchStart = useRef(null)
  const navigationLocked = useRef(false)
  const navigationTimer = useRef(null)
  const selectionPhase = useRef("idle")
  const transitionProjectId = useRef(null)
  const closePanelOnExit = useRef(false)

  const activeProject = projects.find((project) => project.id === selectedProjectId) ?? null
  const pages = activeProject?.pages ?? []
  const activePage = pages[activePageIndex] ?? pages[0]

  useEffect(() => () => window.clearTimeout(navigationTimer.current), [])

  useEffect(() => {
    if (selectionPhase.current === "selecting" && cardLayoutComplete && cardFlipComplete) {
      selectionPhase.current = "selected"
      setShowDetailPanel(true)
    } else if (selectionPhase.current === "returning" && cardLayoutComplete && cardFlipComplete) {
      selectionPhase.current = "idle"
      transitionProjectId.current = null
    }
  }, [cardLayoutComplete, cardFlipComplete])

  const handleGalleryScroll = useCallback(() => {
    const viewport = galleryViewportRef.current
    if (!viewport || selectedProjectId) return
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
    const scrollLeft = Math.max(0, Math.min(viewport.scrollLeft, maxScroll))
    setCanScrollPrevious(scrollLeft > 1)
    setCanScrollNext(scrollLeft < maxScroll - 1)

    let closestIndex = 0
    if (maxScroll > 1 && scrollLeft >= maxScroll - 1) {
      closestIndex = projects.length - 1
    } else if (scrollLeft > 1) {
      const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2
      let closestDistance = Number.POSITIVE_INFINITY
      projects.forEach((project, index) => {
        const card = projectCardRefs.current[project.id]
        if (!card) return
        const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2
        const distance = Math.abs(cardCenter - viewportCenter)
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })
    }
    setGalleryIndex((current) => current === closestIndex ? current : closestIndex)
  }, [selectedProjectId])

  useEffect(() => {
    const viewport = galleryViewportRef.current
    if (!viewport) return undefined
    handleGalleryScroll()
    window.addEventListener("resize", handleGalleryScroll)
    return () => window.removeEventListener("resize", handleGalleryScroll)
  }, [handleGalleryScroll])

  useEffect(() => {
    if (!activeProject) {
      if (!lastSelectedProjectId.current) return undefined
      const frame = window.requestAnimationFrame(() => {
        if (galleryViewportRef.current) {
          galleryViewportRef.current.scrollTo({ left: savedScrollLeft.current, behavior: reduceMotion ? "auto" : "smooth" })
        }
        projectSelectRefs.current[lastSelectedProjectId.current]?.focus({ preventScroll: true })
        lastSelectedProjectId.current = null
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (!showDetailPanel) return undefined
    const frame = window.requestAnimationFrame(() => allProjectsRef.current?.focus({ preventScroll: true }))
    return () => window.cancelAnimationFrame(frame)
  }, [selectedProjectId, activeProject, showDetailPanel, reduceMotion])

  const returnToGallery = useCallback(() => {
    if (selectionPhase.current === "selecting") {
      selectionPhase.current = "returning"
      setShowDetailPanel(false)
      setPanelExiting(false)
      setSelectedProjectId(null)
      setCardLayoutComplete(false)
      setCardFlipComplete(false)
      setActivePageIndex(0)
      return
    }
    if (selectionPhase.current !== "selected") return
    if (reduceMotion) {
      selectionPhase.current = "idle"
      transitionProjectId.current = null
      setShowDetailPanel(false)
      setPanelExiting(false)
      setSelectedProjectId(null)
      setCardLayoutComplete(false)
      setCardFlipComplete(false)
      setActivePageIndex(0)
      return
    }
    selectionPhase.current = "closing-panel"
    closePanelOnExit.current = true
    setPanelExiting(true)
    setShowDetailPanel(false)
  }, [reduceMotion])

  function handleDetailPanelExitComplete() {
    if (!closePanelOnExit.current) return
    closePanelOnExit.current = false
    setPanelExiting(false)
    selectionPhase.current = "returning"
    setCardLayoutComplete(false)
    setCardFlipComplete(false)
    setSelectedProjectId(null)
    setActivePageIndex(0)
  }

  useEffect(() => {
    if (!activeProject) return undefined

    function handleEscape(event) {
      const focusIsInProjects = sectionRef.current?.contains(document.activeElement)
      if (event.key !== "Escape" || (!focusIsInProjects && selectionPhase.current !== "selecting")) return
      event.preventDefault()
      returnToGallery()
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [activeProject, returnToGallery])

  function selectProject(project) {
    if (selectionPhase.current !== "idle") return
    selectionPhase.current = reduceMotion ? "selected" : "selecting"
    transitionProjectId.current = project.id
    window.clearTimeout(navigationTimer.current)
    navigationLocked.current = false
    savedScrollLeft.current = galleryViewportRef.current?.scrollLeft ?? 0
    lastSelectedProjectId.current = project.id
    closePanelOnExit.current = false
    setPanelExiting(false)
    setCardLayoutComplete(false)
    setCardFlipComplete(false)
    setShowDetailPanel(reduceMotion)
    setActivePageIndex(0)
    setSelectedProjectId(project.id)
    if (!reduceMotion) {
      window.requestAnimationFrame(() => projectCardRefs.current[project.id]?.focus({ preventScroll: true }))
    }
  }

  function scrollGalleryTo(target) {
    const viewport = galleryViewportRef.current
    if (!viewport || navigationLocked.current) return
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
    const boundedTarget = Math.max(0, Math.min(target, maxScroll))
    if (Math.abs(boundedTarget - viewport.scrollLeft) < 1) {
      handleGalleryScroll()
      return
    }

    navigationLocked.current = true
    viewport.scrollTo({ left: boundedTarget, behavior: reduceMotion ? "auto" : "smooth" })
    window.clearTimeout(navigationTimer.current)
    navigationTimer.current = window.setTimeout(() => {
      navigationLocked.current = false
      handleGalleryScroll()
    }, reduceMotion ? 0 : 760)
  }

  function moveGallery(direction) {
    const viewport = galleryViewportRef.current
    if (!viewport || (direction < 0 && !canScrollPrevious) || (direction > 0 && !canScrollNext)) return
    const firstCard = projectCardRefs.current[projects[0].id]
    const gallery = viewport.querySelector(".projects-gallery")
    if (!firstCard || !gallery) return
    const gap = Number.parseFloat(window.getComputedStyle(gallery).columnGap) || 0
    scrollGalleryTo(viewport.scrollLeft + direction * (firstCard.offsetWidth + gap))
  }

  function handleGalleryKeyDown(event) {
    if (selectedProjectId || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return
    event.preventDefault()
    moveGallery(event.key === "ArrowRight" ? 1 : -1)
  }

  function changePage(index) {
    setActivePageIndex(Math.max(0, Math.min(pages.length - 1, index)))
  }

  function handleTabKeyDown(event, index) {
    let nextIndex
    if (event.key === "ArrowRight") nextIndex = (index + 1) % pages.length
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + pages.length) % pages.length
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = pages.length - 1
    else return
    event.preventDefault()
    changePage(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  function handleDetailTouchStart(event) {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function handleDetailTouchEnd(event) {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.15) changePage(activePageIndex + (dx < 0 ? 1 : -1))
    touchStart.current = null
  }

  function scrollToProject(index) {
    const nextCard = projectCardRefs.current[projects[index]?.id]
    if (!nextCard || !galleryViewportRef.current) return
    const viewport = galleryViewportRef.current
    const target = viewport.scrollLeft + nextCard.getBoundingClientRect().left - viewport.getBoundingClientRect().left
    scrollGalleryTo(target)
  }

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title" ref={sectionRef}>
      <svg className="projects-wave projects-wave-top" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true">
        <path className="projects-wave-glow" d="M-30 211 C205 204 267 277 457 238 S700 116 857 147 S1091 252 1250 195 S1446 79 1640 93" />
        <path className="projects-wave-line" d="M-30 211 C205 204 267 277 457 238 S700 116 857 147 S1091 252 1250 195 S1446 79 1640 93" />
        <path className="projects-wave-points" d="M-30 211 C205 204 267 277 457 238 S700 116 857 147 S1091 252 1250 195 S1446 79 1640 93" />
        {waveDots.map(([cx, cy], index) => <circle key={index} className="projects-wave-particle" cx={cx} cy={cy} r={index % 4 === 0 ? 1.6 : 1} />)}
      </svg>
      <svg className="projects-wave projects-wave-bottom" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true">
        <path className="projects-wave-glow" d="M-30 95 C154 85 283 208 465 203 S702 111 848 143 S1098 249 1268 203 S1454 84 1640 104" />
        <path className="projects-wave-line" d="M-30 95 C154 85 283 208 465 203 S702 111 848 143 S1098 249 1268 203 S1454 84 1640 104" />
        <path className="projects-wave-points" d="M-30 95 C154 85 283 208 465 203 S702 111 848 143 S1098 249 1268 203 S1454 84 1640 104" />
        {waveDots.map(([cx, cy], index) => <circle key={index} className="projects-wave-particle" cx={cx} cy={cy} r={index % 4 === 0 ? 1.5 : 0.9} />)}
      </svg>

      <div className="projects-heading">
        <p className="eyebrow">SELECTED WORK <span>/</span> 05</p>
        <h2 id="projects-title">PROJECTS<span className="red-dot">.</span></h2>
        <p className="projects-intro">A selection of software and data projects built with practical tools.</p>
      </div>

      <div className={`projects-showcase${activeProject ? " is-selected" : ""}`}>
        <div
          className="projects-gallery-viewport"
          ref={galleryViewportRef}
          onScroll={handleGalleryScroll}
          onKeyDown={handleGalleryKeyDown}
          role="region"
          aria-label="Selected projects gallery"
          aria-roledescription="carousel"
          tabIndex={activeProject ? -1 : 0}
        >
          <div className="projects-gallery">
            <AnimatePresence initial={false}>
              {projects.map((project, index) => {
                if (activeProject && project.id !== selectedProjectId) return null
                const selected = project.id === selectedProjectId
                return (
                  <motion.article
                    key={project.id}
                    layout
                    layoutId={`project-card-${project.id}`}
                    ref={(element) => { projectCardRefs.current[project.id] = element }}
                    className={`project-card${selected ? " is-selected" : ""}`}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
                    tabIndex={selected ? -1 : undefined}
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                    onLayoutAnimationComplete={() => {
                      if (project.id === transitionProjectId.current && ["selecting", "returning"].includes(selectionPhase.current)) {
                        setCardLayoutComplete(true)
                      }
                    }}
                    transition={{
                      layout: { duration: reduceMotion ? 0 : 1.08, ease: [0.42, 0, 0.2, 1] },
                      opacity: { duration: reduceMotion ? 0 : 0.52, ease: "easeInOut" },
                      scale: { duration: reduceMotion ? 0 : 0.72, ease: [0.42, 0, 0.2, 1] },
                    }}
                  >
                    <motion.div
                      className="project-card-flipper"
                      initial={false}
                      animate={{ rotateY: selected ? 180 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 1.08, ease: [0.42, 0, 0.2, 1] }}
                      onAnimationComplete={() => {
                        if (project.id === transitionProjectId.current && ((selected && selectionPhase.current === "selecting") || (!selected && selectionPhase.current === "returning"))) {
                          setCardFlipComplete(true)
                        }
                      }}
                    >
                      <div
                        className="project-card-face project-card-front"
                        ref={(element) => { projectSelectRefs.current[project.id] = element }}
                        role="button"
                        aria-label={`Open details for ${project.title}`}
                        aria-hidden={selected}
                        inert={selected}
                        tabIndex={selected ? -1 : 0}
                        onClick={() => !selected && selectProject(project)}
                        onKeyDown={(event) => {
                          if (!selected && (event.key === "Enter" || event.key === " ")) {
                            event.preventDefault()
                            selectProject(project)
                          }
                        }}
                      >
                        <div className="project-card-topline">
                          <span>PROJECT / {project.number}</span>
                          <ProjectStatus status={project.status} />
                        </div>
                        <div className="project-card-icon-wrap"><ProjectIcon name={project.icon} /></div>
                        <div className="project-card-select-content">
                          <span className="project-card-title">{project.title}</span>
                          <span className="project-description">{project.description}</span>
                          <span className="project-technologies" aria-label={`${project.title} technologies`}>
                            {project.technologies.map((technology) => <span className="project-technology" key={technology}>{technology}</span>)}
                          </span>
                          <span className="project-open-label">VIEW CASE STUDY <span aria-hidden="true">↗</span></span>
                        </div>
                      </div>

                      <div className="project-card-face project-card-back" aria-hidden={!selected} inert={!selected}>
                        <div className="project-card-topline">
                          <span>PROJECT / {project.number}</span>
                          <ProjectStatus status={project.status} />
                        </div>
                        <div className="project-card-back-icon"><ProjectIcon name={project.icon} /></div>
                        <h3 className="project-card-back-title">{project.title}</h3>
                        <div className="project-card-back-links">
                          {project.githubUrl && <a className="project-outbound" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub (opens in a new tab)`}>GitHub <span aria-hidden="true">↗</span></a>}
                          {project.liveDemoUrl && <a className="project-outbound" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo (opens in a new tab)`}>Live demo <span aria-hidden="true">↗</span></a>}
                        </div>
                      </div>
                    </motion.div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </div>
        </div>

        {!activeProject && (
          <div className="project-gallery-controls" aria-label="Project gallery navigation">
            <button className="gallery-arrow gallery-arrow-previous" type="button" onClick={() => moveGallery(-1)} disabled={!canScrollPrevious} aria-label="Previous projects">←</button>
            <div className="gallery-progress" role="group" aria-label="Choose project slide">
              {projects.map((project, index) => (
                <button key={project.id} className={`gallery-progress-step${index === galleryIndex ? " is-current" : ""}`} type="button" onClick={() => scrollToProject(index)} aria-label={`Show project ${project.number}: ${project.title}`} aria-current={index === galleryIndex ? "true" : undefined} />
              ))}
            </div>
            <button className="gallery-arrow gallery-arrow-next" type="button" onClick={() => moveGallery(1)} disabled={!canScrollNext} aria-label="Next projects">→</button>
          </div>
        )}

        <AnimatePresence initial={false} onExitComplete={handleDetailPanelExitComplete}>
          {showDetailPanel && activeProject && activePage && (
            <motion.article
              key={`detail-${activeProject.id}`}
              className={`project-detail-panel${panelExiting ? " is-exiting" : ""}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: reduceMotion ? 0 : 0.74, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="project-detail-title"
            >
              <div className="project-detail-header">
                <button ref={allProjectsRef} className="all-projects-button" type="button" onClick={returnToGallery}>← <span>All Projects</span></button>
                <span className="project-detail-count">{String(activePageIndex + 1).padStart(2, "0")} <span>/</span> {String(pages.length).padStart(2, "0")}</span>
              </div>
              <h3 id="project-detail-title">{activeProject.title}</h3>

              <div className="project-detail-technologies" aria-label="Project technologies">
                <span className="detail-section-label">TECHNOLOGIES</span>
                <ul>{activeProject.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              </div>

              <div className="project-detail-tabs" role="tablist" aria-label={`${activeProject.title} case study pages`}>
                {pages.map((page, index) => (
                  <button
                    key={page.id}
                    ref={(element) => { tabRefs.current[index] = element }}
                    id={`project-tab-${activeProject.id}-${page.id}`}
                    className={`project-detail-tab${index === activePageIndex ? " is-active" : ""}`}
                    type="button"
                    role="tab"
                    aria-selected={index === activePageIndex}
                    aria-controls={`project-page-${activeProject.id}`}
                    tabIndex={index === activePageIndex ? 0 : -1}
                    onClick={() => changePage(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span> {page.label}
                  </button>
                ))}
              </div>

              <div
                className="project-detail-content"
                onTouchStart={handleDetailTouchStart}
                onTouchEnd={handleDetailTouchEnd}
                onTouchCancel={() => { touchStart.current = null }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activePage.id}
                    id={`project-page-${activeProject.id}`}
                    className={`project-detail-page${activePage.images ? " has-images" : ""}${activePage.images?.length > 1 ? " has-image-gallery" : ""}${activePage.textOnly ? " is-text-only" : ""}`}
                    role="tabpanel"
                    aria-labelledby={`project-tab-${activeProject.id}-${activePage.id}`}
                    tabIndex={0}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: reduceMotion ? 0 : 0.26, ease: "easeOut" }}
                  >
                    <div className="project-detail-copy">
                      <h4>{activePage.heading}</h4>
                      {activePage.body && <p>{activePage.body}</p>}
                      {activePage.objective && (
                        <div className="project-detail-objective">
                          <h5>Objective</h5>
                          <p>{activePage.objective}</p>
                        </div>
                      )}
                      {activePage.points && <ul className="project-detail-points">{activePage.points.map((point) => <li key={point}>{point}</li>)}</ul>}
                      {activePage.placeholder && <p className="project-detail-placeholder">{activePage.placeholder}</p>}
                    </div>
                    {activePage.images ? (
                      <div className={`project-detail-image-grid${activePage.images.length === 1 ? " is-single" : ""}`} aria-label={`${activePage.heading} images`}>
                        {activePage.images.map((image) => (
                          <figure className="project-detail-image" key={image.src}>
                            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                            <figcaption>{image.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : activePage.textOnly ? null : (
                      <div className="project-detail-visual" aria-label="Project visual information">
                        <div className="project-visual-mark">
                          <ProjectIcon name={activeProject.icon} />
                          <span className="project-visual-orbit project-visual-orbit-one" />
                          <span className="project-visual-orbit project-visual-orbit-two" />
                        </div>
                        <span className="project-visual-kicker">PROJECT VISUAL / NOT SUPPLIED</span>
                        <p>Screenshots and diagrams have not been provided for this case study.</p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="project-detail-footer">
                <span>SWIPE OR USE CONTROLS TO EXPLORE</span>
                <div>
                  <button type="button" onClick={() => changePage(activePageIndex - 1)} disabled={activePageIndex === 0} aria-label="Previous case study page">←</button>
                  <button type="button" onClick={() => changePage(activePageIndex + 1)} disabled={activePageIndex === pages.length - 1} aria-label="Next case study page">→</button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      <svg className="projects-wave projects-wave-bottom-edge" viewBox="0 0 1600 300" preserveAspectRatio="none" aria-hidden="true">
        <path className="projects-wave-glow" d="M-30 95 C154 85 283 208 465 203 S702 111 848 143 S1098 249 1268 203 S1454 84 1640 104" />
        <path className="projects-wave-line" d="M-30 95 C154 85 283 208 465 203 S702 111 848 143 S1098 249 1268 203 S1454 84 1640 104" />
        <path className="projects-wave-points" d="M-30 95 C154 85 283 208 465 203 S702 111 848 143 S1098 249 1268 203 S1454 84 1640 104" />
        {waveDots.map(([cx, cy], index) => <circle key={index} className="projects-wave-particle" cx={cx} cy={cy} r={index % 4 === 0 ? 1.5 : 0.9} />)}
      </svg>
    </section>
  )
}

export default Projects
