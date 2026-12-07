import { useEffect, useState } from "react"
import {
  ArrowLeft, ArrowRight, AppWindow, BriefcaseBusiness, Building2, Database,
  FileText, GitBranch, Layers3, List, Package, Quote, ShoppingCart,
  Sparkles, Tag, Target, UsersRound, Workflow,
} from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./PowerPlatformSalesManagementCaseStudy.css"

const project = projects.find((item) => item.id === "power-platform-sales-management")
const imageBase = "/images/projects/sales-management-power-platform/"

const technologyMarks = {
  "Microsoft Power Apps Canvas App": "Power Apps",
  "Microsoft Power Apps Model-driven App": "Power Apps",
  "Microsoft Dataverse": "Dataverse",
}

const canvasScreens = [
  { src: "01-canvas-dashboard.webp", title: "Canvas dashboard", alt: "Canvas App dashboard with sales KPIs, charts, lead and order counts, and recent activity." },
  { src: "02-canvas-lead-management.webp", title: "Lead management", alt: "Canvas App lead management list with lead records and status fields." },
  { src: "03-canvas-opportunity-management.webp", title: "Opportunity management", alt: "Canvas App opportunity list with opportunity records, owners, stages, and values." },
  { src: "05-canvas-order-management.webp", title: "Order management", alt: "Canvas App order list with order records and their statuses." },
  { src: "07-canvas-collapsible-navigation.webp", title: "Collapsible navigation", alt: "Canvas App showing its compact collapsible navigation sidebar." },
]

const modelScreens = [
  { src: "12-model-driven-app-leads.webp", title: "Model-driven app · Leads", alt: "Power Apps Model-driven App showing the Leads table view and record form navigation." },
  { src: "13-model-driven-process-flows.webp", title: "Model-driven app · Process flows", alt: "Power Apps Model-driven App with its process-flow navigation and lead view." },
]

const modules = [
  { icon: UsersRound, name: "Leads" },
  { icon: Target, name: "Opportunities" },
  { icon: Quote, name: "Quotes" },
  { icon: ShoppingCart, name: "Orders" },
  { icon: Building2, name: "Customers" },
  { icon: Package, name: "Products" },
  { icon: Tag, name: "Lead Sources" },
  { icon: List, name: "Order Lines" },
  { icon: FileText, name: "Quote Lines" },
]

const processStages = [
  { name: "Lead", requirement: "Complete the Lead stage before moving to Opportunity." },
  { name: "Opportunity", requirement: "Qualify the opportunity before progressing to Quote." },
  { name: "Quotation", requirement: "Approve the quote before moving to Order." },
  { name: "Order", requirement: "Confirm the order to complete the process." },
]

const aiSteps = [
  { icon: AppWindow, title: "Power Apps (V2)", detail: "Canvas App sends the selected opportunity to the flow." },
  { icon: Database, title: "Get a row by ID", detail: "Dataverse retrieves the selected opportunity record." },
  { icon: Sparkles, title: "Run a prompt", detail: "AI Builder summarizes the selected opportunity details." },
  { icon: ArrowRight, title: "Respond to a Power App or flow", detail: "The flow returns the generated summary to the app." },
]

function Screenshot({ image, index, className = "" }) {
  return (
    <figure className={`case-screenshot-card pp-sales-screenshot ${className}`}>
      <div className="case-screenshot-frame pp-sales-screenshot-frame">
        <img src={`${imageBase}${image.src}`} alt={image.alt} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
      </div>
      <figcaption>
        <span className="case-screenshot-number">{String(index + 1).padStart(2, "0")} / APPLICATION SCREEN</span>
        <strong>{image.title}</strong>
      </figcaption>
    </figure>
  )
}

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
  card.style.setProperty("--pointer-depth", "5px")
  card.style.setProperty("--pointer-scale", "1.006")
  card.style.setProperty("--pointer-lift", "-2px")
  card.style.setProperty("--pointer-glow-opacity", "1")
  card.style.setProperty("--pointer-transition", "70ms")
}

function resetLearningPointer(event) {
  const card = event.currentTarget
  card.style.setProperty("--pointer-tilt-x", "0deg")
  card.style.setProperty("--pointer-tilt-y", "0deg")
  card.style.setProperty("--pointer-depth", "0px")
  card.style.setProperty("--pointer-scale", "1")
  card.style.setProperty("--pointer-lift", "0px")
  card.style.setProperty("--pointer-glow-opacity", "0")
  card.style.setProperty("--pointer-transition", "260ms")
}

function PowerPlatformSalesManagementCaseStudy() {
  const [activeProcessStage, setActiveProcessStage] = useState(null)
  const [activeAiStep, setActiveAiStep] = useState(null)
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]') ?? document.createElement("meta")
    const createdDescription = !description.isConnected
    const previousDescription = createdDescription ? null : description.content
    if (createdDescription) {
      description.name = "description"
      document.head.append(description)
    }
    const previousSocial = ["og:title", "og:description"].map((property) => {
      const element = document.querySelector(`meta[property="${property}"]`)
      return { property, element, content: element?.content }
    })
    const socialTitle = previousSocial[0].element ?? document.createElement("meta")
    socialTitle.setAttribute("property", "og:title")
    socialTitle.content = "Sales Management System · Microsoft Power Platform | Dhruv Mishra"
    if (!previousSocial[0].element) document.head.append(socialTitle)
    const socialDescription = previousSocial[1].element ?? document.createElement("meta")
    socialDescription.setAttribute("property", "og:description")
    socialDescription.content = "Published Canvas and Model-driven sales applications using shared Dataverse data, a Business Process Flow, and Power Automate with AI Builder."
    if (!previousSocial[1].element) document.head.append(socialDescription)
    document.title = "Sales Management System · Microsoft Power Platform | Dhruv Mishra"
    description.content = "A published Microsoft Power Platform sales management solution with Canvas and Model-driven apps over shared Dataverse tables, a guided sales process, and AI Builder opportunity summaries through Power Automate."
    return () => {
      document.title = previousTitle
      if (createdDescription) description.remove()
      else description.content = previousDescription
      previousSocial.forEach(({ element, property, content }) => {
        if (element) element.content = content
        else document.head.querySelector(`meta[property="${property}"]`)?.remove()
      })
    }
  }, [])

  if (!project) return null

  return (
    <article className="case-study pp-sales-case" aria-labelledby="pp-sales-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>MICROSOFT POWER PLATFORM</span></p>
            <h1 id="pp-sales-title">Sales Management <span>System</span></h1>
            <p className="case-lede">An integrated sales management solution built with Power Apps, Dataverse, and Power Automate, featuring Canvas and Model-driven applications, guided sales processes, and AI-powered opportunity summarization.</p>
            <div className="pp-sales-status"><span aria-hidden="true" /> Published Canvas App and Model-driven App</div>
            <ul className="case-technologies" aria-label="Project technologies">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technologyMarks[technology] ?? technology} /><span>{technology.replace(/^Microsoft /, "")}</span></li>)}
            </ul>
          </div>
          <figure className="case-cover pp-sales-cover">
            <img src={project.coverImage} alt={project.coverImageAlt} />
            <figcaption>Project cover artwork</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section pp-sales-overview" aria-labelledby="pp-overview-title">
        <div className="case-section-heading"><p className="case-kicker">01 / OVERVIEW</p><h2 id="pp-overview-title">One sales solution, two app experiences</h2></div>
        <div className="pp-sales-overview-content">
          <p>The solution supports sales operations through a customized Canvas App and a Model-driven App. Both applications use the same Dataverse environment and underlying tables, presenting different ways to work with the shared sales data.</p>
          <div className="pp-shared-data-diagram" role="img" aria-label="Canvas App and Model-driven App both connect to the same Microsoft Dataverse environment and tables.">
            <div className="pp-app-source"><Layers3 aria-hidden="true" /><span>Canvas App</span></div>
            <div className="pp-app-source"><AppWindow aria-hidden="true" /><span>Model-driven App</span></div>
            <div className="pp-shared-connectors" aria-hidden="true"><svg viewBox="0 0 100 38" preserveAspectRatio="none"><path d="M25 0v11L50 27M75 0v11L50 27v11" /></svg></div>
            <div className="pp-dataverse-core"><Database aria-hidden="true" /><span>Shared Dataverse</span><small>One environment · shared tables</small></div>
          </div>
        </div>
      </section>

      <section className="case-section case-gallery-section pp-experiences" aria-labelledby="pp-experiences-title">
        <div className="case-section-heading"><p className="case-kicker">02 / APPLICATIONS</p><h2 id="pp-experiences-title">Application Experiences</h2></div>
        <div className="pp-experiences-grid">
          <article className="pp-experience-card">
            <div className="pp-experience-heading"><Layers3 aria-hidden="true" /><div><p>POWER APPS</p><h3>Canvas App</h3></div></div>
            <p>A customized interface with a KPI and chart dashboard, collapsible navigation, sales modules, and an AI Opportunity Summary screen.</p>
            <div className="pp-screen-grid">{canvasScreens.map((image, index) => <Screenshot key={image.src} image={image} index={index} className={image.src.includes("collapsible") ? "is-narrow" : ""} />)}</div>
          </article>
          <article className="pp-experience-card">
            <div className="pp-experience-heading"><AppWindow aria-hidden="true" /><div><p>POWER APPS</p><h3>Model-driven App</h3></div></div>
            <p>A Dataverse-oriented experience with table views, forms, navigation across the sales modules, and Business Process Flow support.</p>
            <div className="pp-screen-grid pp-model-screens">{modelScreens.map((image, index) => <Screenshot key={image.src} image={image} index={index + canvasScreens.length} />)}</div>
          </article>
        </div>
      </section>

      <section className="case-section case-architecture-section pp-modules-section" aria-labelledby="pp-modules-title">
        <div className="case-section-heading"><p className="case-kicker">03 / SALES OPERATIONS</p><h2 id="pp-modules-title">Core Sales Modules</h2></div>
        <div className="pp-module-grid">
          {modules.map(({ icon: Icon, name }, index) => <div className="pp-module-card" key={name}><span>{String(index + 1).padStart(2, "0")}</span><Icon aria-hidden="true" /><strong>{name}</strong></div>)}
        </div>
        <p className="case-figure-caption">The modules operate over the shared Dataverse foundation; available create, view, and edit operations vary by application and record.</p>
      </section>

      <section className="case-section case-gallery-section pp-bpf-section" aria-labelledby="pp-bpf-title">
        <div className="case-section-heading"><p className="case-kicker">04 / GUIDED PROCESS</p><h2 id="pp-bpf-title">Business Process Flow</h2></div>
        <p className="pp-section-intro">The implemented process guides a sales record through required stages. Each gate must be satisfied before the user can continue.</p>
        <figure className="pp-bpf-figure">
          <div className="case-screenshot-frame pp-bpf-frame"><img src={`${imageBase}08-business-process-flow.webp`} alt="Business Process Flow record showing the Lead stage followed by the Opportunity and Quote stages." loading="lazy" decoding="async" /></div>
          <figcaption><span className="case-screenshot-number">BUSINESS PROCESS FLOW</span><strong>Sales lifecycle in the Model-driven App</strong></figcaption>
        </figure>
        <div className="pp-process-grid" role="list" aria-label="Business Process Flow stages and progression requirements">
          {processStages.map(({ name, requirement }, index) => <article className={`pp-process-stage${activeProcessStage === index ? " is-active" : ""}`} role="listitem" tabIndex="0" key={name} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveProcessStage(index) }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveProcessStage(null) }} onFocus={() => setActiveProcessStage(index)} onBlur={(event) => { if (!event.currentTarget.parentElement.contains(event.relatedTarget)) setActiveProcessStage(null) }}><span>0{index + 1}</span><h3>{name}</h3><p>{requirement}</p>{index < processStages.length - 1 && <><span className={`pp-process-connector${activeProcessStage !== null && index <= Math.min(activeProcessStage, 2) ? " is-active" : ""}`} aria-hidden="true"><i /></span><ArrowRight aria-hidden="true" /></>}</article>)}
        </div>
        <p className="case-figure-caption">This is a functional guided business process, not a decorative progress indicator. It helps keep the sales lifecycle structured from lead through confirmed order.</p>
      </section>

      <section className="case-section case-architecture-section pp-ai-section" aria-labelledby="pp-ai-title">
        <div className="case-section-heading"><p className="case-kicker">05 / AUTOMATION + AI BUILDER</p><h2 id="pp-ai-title">AI Opportunity Summary</h2></div>
        <p className="pp-section-intro">From the Canvas App, a user selects an opportunity and chooses Generate AI Summary. Power Automate retrieves that Dataverse record, sends its details to an AI Builder prompt, and returns the generated summary to the app.</p>
        <ol className="pp-ai-flow" aria-label="AI opportunity summary flow steps">
          {aiSteps.map(({ icon: Icon, title, detail }, index) => <li className={`pp-ai-step${activeAiStep === index ? " is-active" : ""}`} key={title} tabIndex="0" onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveAiStep(index) }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveAiStep(null) }} onFocus={() => setActiveAiStep(index)} onBlur={(event) => { if (!event.currentTarget.parentElement.contains(event.relatedTarget)) setActiveAiStep(null) }}><span className="pp-ai-step-number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{detail}</p>{index < aiSteps.length - 1 && <><span className={`pp-ai-connector${activeAiStep === index ? " is-active" : ""}`} aria-hidden="true"><i /></span><ArrowRight className="pp-ai-next" aria-hidden="true" /></>}</li>)}
        </ol>
        <div className="pp-ai-evidence-grid">
          <Screenshot image={{ src: "09-ai-builder-power-automate-flow.webp", title: "Power Automate + AI Builder flow", alt: "Power Automate flow with Power Apps V2 trigger, Get a row by ID from Dataverse, Run a prompt using AI Builder, and Respond to a Power App or flow." }} index={0} />
          <Screenshot image={{ src: "06-canvas-ai-opportunity-summary.webp", title: "Canvas App summary experience", alt: "Canvas App AI Opportunity Assistant showing a selected opportunity, estimated value, expected close date, and generated opportunity summary." }} index={1} />
        </div>
      </section>

      <section className="case-section case-architecture-section pp-dataverse-section" aria-labelledby="pp-data-title">
        <div className="case-section-heading"><p className="case-kicker">06 / DATA FOUNDATION</p><h2 id="pp-data-title">Dataverse &amp; Automation</h2></div>
        <div className="pp-data-content">
          <div className="pp-data-explanations">
            <article><h3>What is Dataverse?</h3><p>Microsoft Dataverse is the shared cloud data platform used to store and manage sales records, including leads, opportunities, customers, quotes, and orders. It provides a common foundation for both Power Apps experiences.</p></article>
            <article><h3>How was it used here?</h3><p>Both applications connect to the same Dataverse environment and tables, so users work with the same underlying sales records through different interfaces.</p></article>
            <article><h3>What is Power Automate?</h3><p>Power Automate connects applications and services through workflows. In this project, it bridges the Canvas App, Dataverse, and AI Builder.</p></article>
            <article><h3>How was automation integrated?</h3><p>For an AI opportunity summary, Power Automate retrieves the selected Dataverse record, sends its details to an AI Builder prompt, and returns the generated summary to the Canvas App. This is an AI Builder integration, not a Copilot Studio agent.</p></article>
          </div>
          <Screenshot image={{ src: "10-dataverse-tables.webp", title: "Dataverse tables", alt: "Dataverse table list showing custom and standard tables, including customer, lead, lead source, opportunity, order, and product records." }} index={0} />
        </div>
      </section>

      <section className="case-section case-architecture-section pp-outcomes-section" aria-labelledby="pp-outcomes-title">
        <div className="case-section-heading"><p className="case-kicker">07 / ENGINEERING OUTCOMES</p><h2 id="pp-outcomes-title">What this project demonstrates</h2></div>
        <div className="pp-outcomes-grid">
          <article><GitBranch aria-hidden="true" /><p>Building Canvas and Model-driven Power Apps over shared Dataverse data.</p></article>
          <article><Workflow aria-hidden="true" /><p>Connecting sales modules and guiding progression through a Business Process Flow.</p></article>
          <article><Sparkles aria-hidden="true" /><p>Integrating an AI Builder prompt with Power Automate and a Canvas App action.</p></article>
          <article><BriefcaseBusiness aria-hidden="true" /><p>Applying low-code tools to a structured business workflow and its data.</p></article>
        </div>
      </section>

      <section className="case-section case-architecture-section pp-learning-section" aria-labelledby="pp-learning-title">
        <div className="case-section-heading"><p className="case-kicker">08 / REFLECTION</p><h2 id="pp-learning-title">What I Learned</h2></div>
        <div className="pp-learning-card" onPointerMove={updateLearningPointer} onPointerLeave={resetLearningPointer}>
          <article><span>01</span><h3>Power Platform Architecture</h3><p>Building Canvas and Model-driven Apps over shared Dataverse data.</p></article>
          <article><span>02</span><h3>Business Process Automation</h3><p>Connecting Power Automate with Power Apps to create structured workflows.</p></article>
          <article><span>03</span><h3>AI Integration</h3><p>Using AI Builder to generate opportunity summaries from Dataverse records.</p></article>
        </div>
      </section>

      <footer className="case-footer pp-sales-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><span>Power Apps · Dataverse · Power Automate</span></footer>
    </article>
  )
}

export default PowerPlatformSalesManagementCaseStudy
