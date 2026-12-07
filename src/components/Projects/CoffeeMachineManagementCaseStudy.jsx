import { useEffect } from "react"
import { ArrowLeft, Database, FilePlus2, Search, ShoppingBag, Tags } from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./CoffeeMachineManagementCaseStudy.css"

const project = projects.find((item) => item.id === "coffee-machine-management")

const screenshots = [
  {
    src: "01-Dashboard.png",
    title: "Home Screen",
    description: "Navigation to the application's main modules.",
    alt: "Coffee Machine Management Canvas App home screen with buttons for machine creation, machine listing, inventory, master data, and sales.",
  },
  {
    src: "02-add-machine.png",
    title: "New Machine",
    description: "Form for entering machine information.",
    alt: "New machine form with fields for machine name, price, color, description, features, usage, and review information.",
  },
  {
    src: "03-machine-list.png",
    title: "Machine Inventory",
    description: "Machine listing with search controls.",
    alt: "Machine listing with a search field, machine records, and available record actions.",
  },
  {
    src: "04.png",
    title: "Master Data",
    description: "Reference categories including brands, machine types, colors, suppliers, and warehouses.",
    alt: "Master Data screen with navigation to brands, machine types, colors, suppliers, and warehouses.",
  },
  {
    src: "05.png",
    title: "Machine Sales",
    description: "Screen for viewing and managing machine sales records.",
    alt: "Machine sales screen with a list of sales and fields for sale details and customer information.",
  },
]

const capabilities = [
  { icon: FilePlus2, title: "Machine Management", description: "Create and manage coffee machine records through the Canvas App." },
  { icon: Search, title: "Inventory Search", description: "View machine records and search through the available inventory." },
  { icon: Tags, title: "Master Data Management", description: "Manage reference categories such as brands, machine types, colors, suppliers, and warehouses." },
  { icon: ShoppingBag, title: "Machine Sales", description: "Work with machine sales records through the application interface." },
]

const stack = [
  { name: "Power Apps Canvas", description: "Builds the app screens and user interface." },
  { name: "Microsoft Dataverse", description: "Provides the application's data source." },
  { name: "Power Fx", description: "Implements application logic and data operations." },
]

function updateLearningPointer(event) {
  const card = event.currentTarget
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const bounds = card.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
  card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-tilt-x", `${((0.5 - y) * 6).toFixed(2)}deg`)
  card.style.setProperty("--pointer-tilt-y", `${((x - 0.5) * 6).toFixed(2)}deg`)
  card.style.setProperty("--pointer-depth", "4px")
  card.style.setProperty("--pointer-scale", "1.004")
  card.style.setProperty("--pointer-lift", "-1.5px")
  card.style.setProperty("--pointer-glow-opacity", "1")
  card.style.setProperty("--pointer-transition", "55ms")
}

function resetLearningPointer(event) {
  const card = event.currentTarget
  card.style.setProperty("--pointer-tilt-x", "0deg")
  card.style.setProperty("--pointer-tilt-y", "0deg")
  card.style.setProperty("--pointer-depth", "0px")
  card.style.setProperty("--pointer-scale", "1")
  card.style.setProperty("--pointer-lift", "0px")
  card.style.setProperty("--pointer-glow-opacity", "0")
  card.style.setProperty("--pointer-transition", "280ms")
}

function CoffeeMachineManagementCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]') ?? document.createElement("meta")
    const createdDescription = !description.isConnected
    const previousDescription = createdDescription ? null : description.content
    if (createdDescription) {
      description.name = "description"
      document.head.append(description)
    }
    document.title = "Coffee Machine Management | Dhruv Mishra"
    description.content = "A published Power Apps Canvas learning project using Microsoft Dataverse and Power Fx for coffee machine management, basic data operations, and search."
    return () => {
      document.title = previousTitle
      if (createdDescription) description.remove()
      else description.content = previousDescription
    }
  }, [])

  if (!project) return null

  return (
    <article className="case-study coffee-case" aria-labelledby="coffee-case-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>MICROSOFT POWER PLATFORM</span></p>
            <h1 id="coffee-case-title">Coffee Machine <span>Management</span></h1>
            <p className="case-lede">A published Power Apps Canvas application built to explore Microsoft Power Platform, integrate Dataverse, and implement basic machine management operations using Power Fx.</p>
            <p className="coffee-published-status"><span aria-hidden="true" /> Published Canvas application · learning project</p>
            <ul className="case-technologies" aria-label="Project technologies">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technology === "Power Apps Canvas" ? "Power Apps" : technology} /><span>{technology}</span></li>)}
            </ul>
          </div>
          <figure className="case-cover coffee-hero-shot">
            <img src={project.coverImage} alt={project.coverImageAlt} />
            <figcaption>Project cover artwork</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section case-gallery-section coffee-gallery-section" aria-labelledby="coffee-screens-title">
        <div className="case-section-heading"><p className="case-kicker">01 / APPLICATION</p><h2 id="coffee-screens-title">Application Screens</h2></div>
        <p className="coffee-gallery-intro">Screens from the published Canvas application show its machine, reference-data, inventory, and sales interfaces.</p>
        <div className="coffee-screenshot-grid">
          {screenshots.map((screenshot, index) => (
            <figure className="case-screenshot-card coffee-screenshot-card" key={screenshot.src}>
              <div className="case-screenshot-frame coffee-screenshot-frame">
                <img src={`/images/projects/coffee-machine-management/${screenshot.src}`} alt={screenshot.alt} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
              </div>
              <figcaption>
                <span className="case-screenshot-number">0{index + 1} / CANVAS APP</span>
                <strong>{screenshot.title}</strong>
                <span>{screenshot.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="case-section case-architecture-section coffee-capabilities-section" aria-labelledby="coffee-capabilities-title">
        <div className="case-section-heading"><p className="case-kicker">02 / FUNCTIONALITY</p><h2 id="coffee-capabilities-title">Core Functionality</h2></div>
        <div className="coffee-capability-grid">
          {capabilities.map(({ icon: Icon, title, description }) => (
            <article className="coffee-capability-card" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-architecture-section coffee-stack-section" aria-labelledby="coffee-stack-title">
        <div className="case-section-heading"><p className="case-kicker">03 / TOOLKIT</p><h2 id="coffee-stack-title">Technology Stack</h2></div>
        <div className="coffee-stack-grid">
          {stack.map(({ name, description }) => (
            <article className="coffee-stack-card" key={name}>
              <div className="coffee-stack-card-title"><TechnologyMark name={name === "Power Apps Canvas" ? "Power Apps" : name} /><h3>{name}</h3></div>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section case-architecture-section coffee-learning-section" aria-labelledby="coffee-learning-title">
        <div className="case-section-heading"><p className="case-kicker">04 / LEARNING</p><h2 id="coffee-learning-title">Learning Outcomes</h2></div>
        <div className="coffee-learning-card" onPointerMove={updateLearningPointer} onPointerLeave={resetLearningPointer}>
          <p>This hands-on project introduced practical Canvas App development: building screens, connecting Microsoft Dataverse, and using Power Fx for application logic and basic CRUD and search operations.</p>
          <p>It offered a practical starting point for understanding how business application screens work with their underlying data.</p>
        </div>
      </section>

      <footer className="case-footer coffee-case-footer">
        <a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <span><Database aria-hidden="true" /> Power Apps Canvas · Dataverse · Power Fx</span>
      </footer>
    </article>
  )
}

export default CoffeeMachineManagementCaseStudy
