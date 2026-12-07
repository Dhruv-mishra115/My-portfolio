import { useEffect, useState } from "react"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { useReducedMotion } from "motion/react"
import { projects } from "../../data/projects"
import { resetPointerTilt, updatePointerTilt } from "../../utils/pointerTilt"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./SmartFileOrganizerCaseStudy.css"

const project = projects.find((item) => item.id === "smart-file-organizer")

const screenshots = [
  { src: "/images/projects/smart-file-organizer/01-dashboard-initial.webp", title: "Application dashboard", description: "Initial desktop view with folder selection and available operations.", alt: "Smart File Organizer desktop dashboard before a folder is selected." },
  { src: "/images/projects/smart-file-organizer/02-organization-results.webp", title: "Organization results", description: "Summary of files processed and the resulting organization operation.", alt: "Organization results displayed by the Smart File Organizer desktop application." },
  { src: "/images/projects/smart-file-organizer/03-folder-watch-active.webp", title: "Folder watch active", description: "Status feedback while the application monitors a folder for new files.", alt: "Smart File Organizer showing an active Watchdog folder monitor." },
  { src: "/images/projects/smart-file-organizer/04-dry-run-preview.webp", title: "Dry-run preview", description: "A preview of proposed file handling without moving files.", alt: "Dry-run preview in Smart File Organizer before any files are moved." },
  { src: "/images/projects/smart-file-organizer/05-operation-history.webp", title: "Operation history", description: "Recorded file operations available for review in the application.", alt: "Smart File Organizer operation history view." },
  { src: "/images/projects/smart-file-organizer/06-undo-last-result.webp", title: "Undo result", description: "Feedback after requesting an undo of an eligible successful move.", alt: "Smart File Organizer showing the result of an undo operation." },
]

const features = [
  { number: "01", title: "Content-based duplicate checks", body: "MD5 hashes are compared with recorded successful moves. Matching content can be identified even when filenames differ; MD5 is used for duplicate detection, not security." },
  { number: "02", title: "Dry-run before moving", body: "Preview the proposed category and destination before file movement. A dry-run does not create the category folder or move the file." },
  { number: "03", title: "Real-time folder watching", body: "Watchdog observes newly created files, checks for stable size, and then calls the shared processing function. Configured category folders are ignored." },
  { number: "04", title: "Traceable operation history", body: "SQLite records filenames, paths, categories, hashes, operation types, timestamps, and statuses. The GUI also presents operation statistics." },
  { number: "05", title: "Guarded undo", body: "Undo targets the latest successful move that has not already been undone, and stops if the moved file is missing or the original path is occupied." },
]

const modules = [
  ["main.py", "Parses CLI arguments and invokes organization or watch workflows."],
  ["gui.py", "Provides the PySide6 desktop interface for folder selection, dry-run, watch, history, statistics, and undo."],
  ["organizer.py", "Contains the shared processing flow, including `process_file()`, organization, collision handling, and undo."],
  ["watcher.py", "Handles Watchdog create events, file stabilization, category-folder exclusions, and calls the organizer."],
  ["database.py", "Creates and queries SQLite operation history, duplicate records, statistics, and undo eligibility."],
  ["utils.py", "Provides extension, category, and file-hash utilities."],
  ["config.py + categories.json", "Loads application configuration and the editable extension-to-category mapping."],
  ["logger.py", "Configures application logging for file operations and errors."],
]

const testAreas = [
  "File extension and category detection",
  "Files without extensions",
  "File movement and dry-run behavior",
  "Content-based duplicate detection",
  "SQLite database operations",
]

const refinedPointerTilt = { maxTilt: 1.4, depth: 1.5, scale: 1.001, transition: 120 }

function setCardTilt(event) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  updatePointerTilt(event.currentTarget, event.clientX, event.clientY, refinedPointerTilt)
}

function resetCardTilt(event) {
  resetPointerTilt(event.currentTarget)
}

function updateFeatureGlow(event) {
  if (event.pointerType !== "mouse") return
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty("--glow-x", `${event.clientX - bounds.left}px`)
  event.currentTarget.style.setProperty("--glow-y", `${event.clientY - bounds.top}px`)
}

function ArchitectureDiagram() {
  const reducedMotion = useReducedMotion()
  const [activeFlow, setActiveFlow] = useState("")
  const flowRoutes = {
    users: ["users-cli", "users-gui", "users-watcher"],
    cli: ["cli-engine", "engine-filesystem", "engine-sqlite"],
    gui: ["gui-engine", "engine-filesystem", "engine-sqlite"],
    watcher: ["watcher-engine", "engine-filesystem", "engine-sqlite"],
    engine: ["engine-filesystem", "engine-sqlite"],
  }
  const activateFlow = (source) => {
    setActiveFlow(source)
    if (!reducedMotion) flowRoutes[source]?.forEach((route) => {
      const animation = document.querySelector(`[data-flow-route="${route}"]`)
      animation?.endElement?.()
      animation?.beginElement?.()
    })
  }
  const deactivateFlow = (source) => {
    setActiveFlow("")
    flowRoutes[source]?.forEach((route) => document.querySelector(`[data-flow-route="${route}"]`)?.endElement?.())
  }
  const cardEvents = (source) => ({
    onPointerEnter: (event) => { if (event.pointerType === "mouse") { setCardTilt(event); activateFlow(source) } },
    onPointerMove: setCardTilt,
    onPointerLeave: (event) => { resetCardTilt(event); deactivateFlow(source) },
    onFocus: () => activateFlow(source),
    onBlur: () => deactivateFlow(source),
  })

  return (
    <figure className="sfo-architecture">
      <div className="sfo-architecture-diagram" role="group" aria-label="Interactive system architecture" data-flow-source={activeFlow}>
        <div className="sfo-architecture-node sfo-architecture-user" tabIndex={0} aria-label="Users entry point; hover or focus to trace paths to all three interfaces" {...cardEvents("users")}>
          <span className="case-flow-number">ENTRY</span><strong>Users</strong><span>Choose an interface</span>
        </div>
        <div className="sfo-architecture-connectors sfo-branch-connectors" aria-hidden="true"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><defs><marker id="sfo-arrow-branch" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7" /></marker></defs><path d="M500 0 V36 M170 36 H830 M170 36 V96 M500 36 V96 M830 36 V96" markerEnd="url(#sfo-arrow-branch)" /><circle className="sfo-flow-particle sfo-flow-users" r="4"><animateMotion data-flow-route="users-cli" begin="indefinite" dur="1.9s" repeatCount="indefinite" path="M500 0 V36 H170 V96" /></circle><circle className="sfo-flow-particle sfo-flow-users" r="4"><animateMotion data-flow-route="users-gui" begin="indefinite" dur="2.1s" repeatCount="indefinite" path="M500 0 V96" /></circle><circle className="sfo-flow-particle sfo-flow-users" r="4"><animateMotion data-flow-route="users-watcher" begin="indefinite" dur="2s" repeatCount="indefinite" path="M500 0 V36 H830 V96" /></circle></svg></div>
        <div className="sfo-architecture-interfaces">
          <div className="sfo-architecture-node" tabIndex={0} aria-label="Command line interface" {...cardEvents("cli")}><span className="case-flow-number">01 / CLI</span><strong>Command line</strong><span>argparse</span></div>
          <div className="sfo-architecture-node" tabIndex={0} aria-label="PySide6 desktop graphical interface" {...cardEvents("gui")}><span className="case-flow-number">02 / DESKTOP</span><strong>Desktop GUI</strong><span>PySide6</span></div>
          <div className="sfo-architecture-node" tabIndex={0} aria-label="Watchdog folder event monitor" {...cardEvents("watcher")}><span className="case-flow-number">03 / WATCHER</span><strong>Folder events</strong><span>Watchdog</span></div>
        </div>
        <div className="sfo-architecture-connectors sfo-merge-connectors" aria-hidden="true"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><defs><marker id="sfo-arrow-merge" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7" /></marker></defs><path d="M170 2 V48 H500 M500 2 V48 M830 2 V48 H500 V96" markerEnd="url(#sfo-arrow-merge)" /><circle className="sfo-flow-particle sfo-flow-cli" r="4"><animateMotion data-flow-route="cli-engine" begin="indefinite" dur="1.9s" repeatCount="indefinite" path="M170 2 V48 H500 V96" /></circle><circle className="sfo-flow-particle sfo-flow-gui" r="4"><animateMotion data-flow-route="gui-engine" begin="indefinite" dur="2.1s" repeatCount="indefinite" path="M500 2 V96" /></circle><circle className="sfo-flow-particle sfo-flow-watcher" r="4"><animateMotion data-flow-route="watcher-engine" begin="indefinite" dur="2s" repeatCount="indefinite" path="M830 2 V48 H500 V96" /></circle></svg></div>
        <div className="sfo-architecture-node sfo-architecture-engine" tabIndex={0} aria-label="Shared organizer engine using process_file" {...cardEvents("engine")}>
          <span className="case-flow-number">SHARED CORE</span><strong>Organizer Engine</strong><code>process_file()</code><span>Hash · categorize · check · move · record</span>
        </div>
        <div className="sfo-architecture-connectors sfo-output-connectors" aria-hidden="true"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><defs><marker id="sfo-arrow-output" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 7 3.5 0 7" /></marker></defs><path d="M500 2 V42 M300 42 H700 M300 42 V96 M700 42 V96" markerEnd="url(#sfo-arrow-output)" /><circle className="sfo-flow-particle sfo-flow-engine" r="4"><animateMotion data-flow-route="engine-filesystem" begin="indefinite" dur="1.9s" repeatCount="indefinite" path="M500 2 V42 H300 V96" /></circle><circle className="sfo-flow-particle sfo-flow-engine" r="4"><animateMotion data-flow-route="engine-sqlite" begin="indefinite" dur="2.1s" repeatCount="indefinite" path="M500 2 V42 H700 V96" /></circle></svg></div>
        <div className="sfo-architecture-outputs">
          <div className="sfo-architecture-node" tabIndex={0} aria-label="File system output" onPointerMove={setCardTilt} onPointerLeave={resetCardTilt}><span className="case-flow-number">OUTPUT</span><strong>File system</strong><span>Organized files and safe destinations</span></div>
          <div className="sfo-architecture-node" tabIndex={0} aria-label="SQLite operation history persistence" onPointerMove={setCardTilt} onPointerLeave={resetCardTilt}><span className="case-flow-number">PERSISTENCE</span><strong>SQLite history</strong><span>Operations, outcomes, and undo records</span></div>
        </div>
      </div>
      <figcaption className="case-figure-caption">All three entry points share the same file-processing logic. The engine handles file movement and records operation history in SQLite.</figcaption>
    </figure>
  )
}

function ScreenshotItem({ image, index }) {
  const [unavailable, setUnavailable] = useState(false)
  return (
    <figure className="case-screenshot-card">
      <div className="case-screenshot-frame">
        {unavailable ? <div className="case-screenshot-error" role="alert">Screenshot could not be loaded: {image.src}</div> : <img src={image.src} alt={image.alt} loading="lazy" decoding="async" onError={() => setUnavailable(true)} />}
      </div>
      <figcaption><span className="case-screenshot-number">{String(index + 1).padStart(2, "0")} / APP SCREENSHOT</span><strong>{image.title}</strong><span>{image.description}</span></figcaption>
    </figure>
  )
}

function SmartFileOrganizerCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title
    let description = document.querySelector('meta[name="description"]')
    const createdDescription = !description
    if (!description) {
      description = document.createElement("meta")
      description.name = "description"
      document.head.append(description)
    }
    const previousDescription = description.content
    document.title = "Smart File Organizer | Dhruv Mishra"
    if (description) description.content = "A Python desktop and CLI file organizer with content-based duplicate checks, Watchdog monitoring, SQLite operation history, dry-run, and undo."
    return () => {
      document.title = previousTitle
      if (createdDescription) description.remove()
      else description.content = previousDescription
    }
  }, [])

  return (
    <article className="case-study smart-file-organizer-case" aria-labelledby="case-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>PYTHON / DESKTOP + CLI</span></p>
            <h1 id="case-title">Smart File <span>Organizer</span></h1>
            <p className="case-lede">A modular Python application that organizes files by type, checks duplicate content, monitors folders, and keeps a recoverable record of file operations.</p>
            <div className="case-hero-actions">
              <a className="case-action-primary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub repository <ExternalLink aria-hidden="true" /></a>
              <a className="case-action-secondary" href="https://github.com/Dhruv-mishra115/smart-file-organizer/releases" target="_blank" rel="noopener noreferrer">Windows releases <ExternalLink aria-hidden="true" /></a>
            </div>
            <div className="case-status"><span /> Python desktop application <small>GUI · CLI · folder watcher</small></div>
            <ul className="case-technologies" aria-label="Project technologies">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technology} />{technology}</li>)}
            </ul>
          </div>
          <figure className="case-cover">
            <img src={project.coverImage} alt={project.coverImageAlt} width="1200" height="900" fetchPriority="high" decoding="async" />
            <figcaption>SMART FILE ORGANIZER / DESKTOP APPLICATION</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section case-overview" aria-labelledby="case-problem-title">
        <div className="case-section-heading"><p className="case-kicker">01 / CONTEXT</p><h2 id="case-problem-title">Problem &amp; objective</h2></div>
        <div className="case-prose"><p>Downloads and working folders accumulate files with mixed extensions, repeated content, and unclear destinations. Sorting them by hand is repetitive, and a mistaken move or overwrite can make recovery difficult.</p><p>The objective was to make organization repeatable and safer: use configurable extension categories, preview changes before moving files, detect matching content, avoid name collisions, and record operation outcomes for review and eligible undo.</p></div>
      </section>

      <section className="case-section case-architecture-section" aria-labelledby="case-architecture-title">
        <div className="case-section-heading"><p className="case-kicker">02 / SYSTEM</p><h2 id="case-architecture-title">Shared processing architecture</h2></div>
        <ArchitectureDiagram />
      </section>

      <section className="case-section sfo-features-section" aria-labelledby="case-features-title">
        <div className="case-section-heading"><p className="case-kicker">03 / CAPABILITIES</p><h2 id="case-features-title">Core features</h2></div>
        <div className="sfo-feature-grid">
          {features.map((feature) => <article className="sfo-feature-card" key={feature.number} onPointerMove={updateFeatureGlow}><span className="case-flow-number">{feature.number} / FEATURE</span><h3>{feature.title}</h3><p>{feature.body}</p></article>)}
        </div>
      </section>

      <section className="case-section" aria-labelledby="case-implementation-title">
        <div className="case-section-heading"><p className="case-kicker">04 / BUILD</p><h2 id="case-implementation-title">Modular implementation</h2></div>
        <div className="case-implementation-scroll sfo-implementation-scroll" role="region" aria-label="Scrollable module responsibilities" tabIndex={0}>
          <ol className="case-implementation-list">
            {modules.map(([name, responsibility], index) => <li key={name}><span>{String(index + 1).padStart(2, "0")}</span><div><h3><code>{name}</code></h3><p>{responsibility}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="case-section case-gallery-section" aria-labelledby="case-gallery-title">
        <div className="case-section-heading"><p className="case-kicker">05 / PRODUCT</p><h2 id="case-gallery-title">Application screenshots</h2></div>
        <p className="case-gallery-intro">A look at the desktop application’s folder workflow, monitoring, preview, history, and recovery screens.</p>
        <div className="case-screenshot-grid sfo-screenshot-grid">
          {screenshots.map((image, index) => <ScreenshotItem key={image.src} image={image} index={index} />)}
        </div>
      </section>

      <section className="case-section" aria-labelledby="case-results-title">
        <div className="case-section-heading"><p className="case-kicker">06 / EVIDENCE</p><h2 id="case-results-title">Testing &amp; results</h2></div>
        <div className="case-results-layout sfo-results-layout">
          <div className="case-metrics" aria-label="Reported test result"><div><strong>7 passed</strong><span>Current reported Pytest result<br />7 tests in 0.14 seconds</span></div></div>
          <div className="case-prose"><p>The reported test run covers extension and category detection, files without extensions, file movement, dry-run behavior, duplicate detection, and SQLite database operations.</p><p>This is the current reported result, not a claim of exhaustive test coverage. The README lists broader testing and stronger error handling as future work.</p><ul className="sfo-test-areas">{testAreas.map((area) => <li key={area}>{area}</li>)}</ul></div>
        </div>
      </section>

      <section className="case-section case-lessons sfo-decisions-section" aria-labelledby="case-decisions-title">
        <div className="case-section-heading"><p className="case-kicker">07 / ENGINEERING</p><h2 id="case-decisions-title">Decisions &amp; Learnings + Future Scope</h2></div>
        <div className="case-reflection-grid sfo-reflection-grid">
          <article className="case-reflection-card sfo-interactive-reflection" onPointerMove={setCardTilt} onPointerLeave={resetCardTilt}>
            <h3>Decisions &amp; Learnings</h3>
            <div className="sfo-learning-copy"><p>Separating the interfaces from the organizer keeps file-processing rules in one reusable path. The CLI, GUI, and watcher call the shared core rather than maintaining separate move logic.</p><p>File-system operations need explicit safeguards: wait for watched files to stabilize, skip known category folders, use content hashes for duplicate checks, choose a suffixed destination when names collide, and stop undo when restoring could overwrite a file.</p><p>SQLite history supports operation review and helps determine which successful move is still eligible for undo. Dry-run provides a way to inspect a proposed destination before mutation.</p></div>
          </article>
          <article className="case-reflection-card sfo-interactive-reflection" onPointerMove={setCardTilt} onPointerLeave={resetCardTilt}>
            <p className="case-card-kicker">PLANNED / NOT IMPLEMENTED</p><h3>Future Scope</h3>
            <ul className="case-future-list"><li>Expand automated tests and error handling.</li><li>Add a FastAPI REST API and API-based remote control.</li><li>Explore AI assistant integration and natural-language organization commands.</li></ul>
            <p className="sfo-roadmap-note">The delivered application is a local desktop and CLI utility. The API and AI items are roadmap ideas, not existing product features.</p>
          </article>
        </div>
      </section>

      <footer className="case-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><a href={project.githubUrl} target="_blank" rel="noopener noreferrer">View source <ExternalLink aria-hidden="true" /></a></footer>
    </article>
  )
}

export default SmartFileOrganizerCaseStudy
