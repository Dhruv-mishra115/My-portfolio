import { useEffect, useState } from "react"
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, BarChart3, Bot, BriefcaseBusiness,
  Building2, CheckCheck, Database, ExternalLink, FileText, GitBranch,
  LockKeyhole, Package, Quote, ShieldCheck, ShoppingCart, Target, UserRound, UsersRound,
} from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./SalesFlowCaseStudy.css"

const project = projects.find((item) => item.id === "sales-management-system")
const githubUrl = "https://github.com/Dhruv-mishra115/SalesFlow"
const liveUrl = "https://sales-flow-green.vercel.app/"

const galleryGroups = [
  {
    title: "Authentication",
    items: [
      { src: "01-authentication.webp", title: "Sign in", alt: "SalesFlow sign-in interface. The email and password fields are obscured in the gallery." , redact: "auth" },
    ],
  },
  {
    title: "Dashboard",
    items: [{ src: "02-dashboard.webp", title: "Sales dashboard", alt: "SalesFlow dashboard overview with sales KPIs, recent activity and navigation." }],
  },
  {
    title: "Sales Operations",
    items: [
      { src: "03-lead-management.webp", title: "Lead management", alt: "Lead management with lead records and lead-to-opportunity workflow; lower record details are obscured.", redact: "leads" },
      { src: "04-opportunity-management.webp", title: "Opportunity management", alt: "Opportunity management with customer links, sales stage, value and expected close date." },
      { src: "05-quote-management.webp", title: "Quote management", alt: "Quote list showing quote, opportunity, customer, amount, status, validity and available actions." },
      { src: "06-order-management.webp", title: "Order management", alt: "Order list with quote links, order amount, date, status and actions." },
    ],
  },
  {
    title: "Customer & Product Management",
    items: [
      { src: "07-customer-management.webp", title: "Customer management", alt: "Customer records. Email and phone columns are obscured in this gallery image.", redact: "customer-contact" },
      { src: "08-product-management.webp", title: "Product management", alt: "Product catalogue with product, SKU, category, price, stock and status." },
    ],
  },
  {
    title: "Analytics & Access",
    items: [
      { src: "09-sales-analytics.webp", title: "Sales analytics", alt: "Sales analytics with filters, summary cards, revenue and opportunity charts." },
      { src: "10-user-management.webp", title: "User management", alt: "Admin user management screen for creating Sales Rep accounts." },
    ],
  },
  {
    title: "AI Assistant",
    items: [{ src: "11-ai-assistant.webp", title: "AI Sales Assistant", alt: "SalesFlow assistant interface showing a conversation and question field." }],
  },
]

const features = [
  { icon: BarChart3, title: "Dashboard", text: "Sales overview across leads, opportunities, pending quotes, created orders, customers, inventory value and won opportunities, with recent activity." },
  { icon: Target, title: "Lead management", text: "Create and manage leads. A qualified lead can be converted into a customer and opportunity through the linked workflow." },
  { icon: Building2, title: "Customer management", text: "Create and update customer records, archive and restore customers, and link customers to opportunities." },
  { icon: Package, title: "Product management", text: "Maintain product details and inventory information. Selected sensitive operations, including product deletion, have role restrictions." },
  { icon: BriefcaseBusiness, title: "Opportunity management", text: "Track opportunity values and stages, with links to customers and optional originating leads." },
  { icon: Quote, title: "Quote management", text: "Create quotes for opportunities. Admins approve or reject pending quotes; finalized quotes cannot have their core fields edited." },
  { icon: ShoppingCart, title: "Order management", text: "Create orders from approved quotes, derive order amounts from the approved quote, and track Pending through Delivered or Cancelled." },
  { icon: Activity, title: "Sales analytics", text: "Explore revenue trends, opportunity value by stage and quote status with filters. KPI and chart calculations run in the React frontend on API records." },
  { icon: UsersRound, title: "User management", text: "Admins can view users and create Sales Rep accounts. The API applies Admin and Sales Rep role rules to selected operations." },
  { icon: Bot, title: "AI Sales Assistant", text: "A read-only assistant sends an aggregate sales summary and conversation context to Gemini. It answers questions and does not modify sales records." },
]

const technologyGroups = [
  { title: "Frontend", items: ["React 19", "Vite 8"] },
  { title: "Backend", items: ["ASP.NET Core Web API", ".NET 10"] },
  { title: "Database & ORM", items: ["PostgreSQL", "Neon", "Entity Framework Core 10", "Npgsql"] },
  { title: "Authentication & Security", items: ["ASP.NET Core Identity", "JWT Bearer"] },
  { title: "AI Integration", items: ["Google Gemini API"] },
  { title: "Deployment", items: ["Vercel", "Render"] },
]

function GalleryImage({ image, group }) {
  const src = `/images/projects/sales-management/${image.src}`
  const narrow = image.src === "01-authentication.webp" || image.src === "11-ai-assistant.webp"
  return (
    <figure className={`case-screenshot-card salesflow-shot${narrow ? " is-portrait" : ""}`}>
      <div className={`case-screenshot-frame salesflow-shot-frame${image.redact ? ` redact-${image.redact}` : ""}`}>
        <img src={src} alt={image.alt} loading="lazy" decoding="async" />
        {image.redact && <span className="salesflow-redaction" aria-hidden="true">Private details hidden</span>}
      </div>
      <figcaption><span className="case-screenshot-number">{group.toUpperCase()}</span><strong>{image.title}</strong></figcaption>
    </figure>
  )
}

function SalesFlowCaseStudy() {
  const [activeWorkflowStage, setActiveWorkflowStage] = useState(null)
  const [activeArchitectureNode, setActiveArchitectureNode] = useState(null)
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]') ?? document.createElement("meta")
    const descriptionWasCreated = !description.isConnected
    if (descriptionWasCreated) {
      description.name = "description"
      document.head.append(description)
    }
    const socialMetadata = [
      ["og:title", "SalesFlow — Sales Management System | Dhruv Mishra"],
      ["og:description", "A full-stack sales management application with React, ASP.NET Core, PostgreSQL, and a read-only Gemini-powered assistant."],
    ].map(([property, content]) => {
      const existing = document.querySelector(`meta[property="${property}"]`)
      const element = existing ?? document.createElement("meta")
      if (!existing) {
        element.setAttribute("property", property)
        document.head.append(element)
      }
      const previousContent = element.content
      element.content = content
      return { element, existing: Boolean(existing), previousContent }
    })
    const previousDescription = descriptionWasCreated ? null : description.content
    document.title = "SalesFlow — Sales Management System | Dhruv Mishra"
    description.content = "SalesFlow is a full-stack sales management application built with React, ASP.NET Core, PostgreSQL and a read-only Gemini-powered sales assistant."
    return () => {
      document.title = previousTitle
      if (descriptionWasCreated) description.remove()
      else description.content = previousDescription
      socialMetadata.forEach(({ element, existing, previousContent }) => {
        if (existing) element.content = previousContent
        else element.remove()
      })
    }
  }, [])

  if (!project) return null

  return (
    <article className="case-study salesflow-case" aria-labelledby="case-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>FULL-STACK WEB APPLICATION</span></p>
            <h1 id="case-title">SalesFlow <span>Sales Management System</span></h1>
            <p className="case-lede">An end-to-end sales management application built with React and ASP.NET Core, bringing sales records, role-based access, analytics and a read-only AI assistant into one workspace.</p>
            <div className="case-hero-actions">
              <a className="case-action-primary" href={liveUrl} target="_blank" rel="noopener noreferrer">Open live application <ExternalLink aria-hidden="true" /></a>
              <a className="case-action-secondary" href={githubUrl} target="_blank" rel="noopener noreferrer"><TechnologyMark name="GitHub" /> GitHub repository <ExternalLink aria-hidden="true" /></a>
            </div>
            <div className="case-status"><span /> Deployed application <small>Vercel frontend · Render API · Neon PostgreSQL</small></div>
            <ul className="case-technologies" aria-label="Project technology highlights">
              {["React 19", ".NET 10", "PostgreSQL", "JWT", "Gemini API"].map((name) => <li key={name}><TechnologyMark name={name} /><span>{name}</span></li>)}
            </ul>
          </div>
          <figure className="case-cover salesflow-cover">
            <img src={project.coverImage} alt={project.coverImageAlt} />
            <figcaption>Project cover artwork</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section case-overview" aria-labelledby="salesflow-overview-title">
        <div className="case-section-heading"><p className="case-kicker">01 / OVERVIEW</p><h2 id="salesflow-overview-title">A connected sales workflow</h2></div>
        <div className="case-prose"><p>SalesFlow centralizes leads, customers, products, opportunities, quotes and orders in one application. The modules connect through saved relationships so a qualified lead can progress into a customer and opportunity, then through quote review and order creation.</p><p>The React frontend sends HTTP requests to an ASP.NET Core Web API. The API applies application rules and uses Entity Framework Core with Npgsql to read and write PostgreSQL records hosted on Neon. The Google Gemini integration follows a separate backend assistant path.</p></div>
      </section>

      <section className="case-section case-architecture-section" aria-labelledby="salesflow-architecture-title">
        <div className="case-section-heading"><p className="case-kicker">02 / SYSTEM</p><h2 id="salesflow-architecture-title">System Architecture</h2></div>
        <div className="salesflow-architecture" role="group" aria-label="SalesFlow deployment and application architecture" onPointerLeave={() => setActiveArchitectureNode(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveArchitectureNode(null) }}>
          <div className="salesflow-architecture-row">
            <div className={`salesflow-node salesflow-user${activeArchitectureNode === "user" ? " is-active" : ""}`} tabIndex="0" onPointerEnter={() => setActiveArchitectureNode("user")} onFocus={() => setActiveArchitectureNode("user")}><span>CLIENT</span><strong>User</strong><small>Admin or Sales Rep</small></div>
            <div className={`salesflow-edge${["user", "frontend"].includes(activeArchitectureNode) ? " is-active" : ""}${activeArchitectureNode === "frontend" ? " is-reverse" : ""}`}><ArrowRight aria-hidden="true" /><span className="salesflow-edge-particle" aria-hidden="true" /><small>HTTPS</small></div>
            <div className={`salesflow-node salesflow-frontend${activeArchitectureNode === "frontend" ? " is-active" : ""}`} tabIndex="0" onPointerEnter={() => setActiveArchitectureNode("frontend")} onFocus={() => setActiveArchitectureNode("frontend")}><span>VERCEL / FRONTEND</span><strong>React 19 + Vite 8</strong><small>Workspace UI · forms · dashboard calculations</small></div>
            <div className={`salesflow-edge${["frontend", "api"].includes(activeArchitectureNode) ? " is-active" : ""}${activeArchitectureNode === "api" ? " is-reverse" : ""}`}><ArrowRight aria-hidden="true" /><span className="salesflow-edge-particle" aria-hidden="true" /><small>HTTP API + JWT</small></div>
            <div className={`salesflow-node salesflow-api${activeArchitectureNode === "api" ? " is-active" : ""}`} tabIndex="0" onPointerEnter={() => setActiveArchitectureNode("api")} onFocus={() => setActiveArchitectureNode("api")}><span>RENDER / BACKEND</span><strong>ASP.NET Core Web API · .NET 10</strong><small>Controllers · validation · authorization · business rules</small></div>
          </div>
          <div className="salesflow-branches">
            <div className="salesflow-branch">
              <div className={`salesflow-edge vertical${["api", "frontend", "identity"].includes(activeArchitectureNode) ? " is-active" : ""}${activeArchitectureNode === "identity" ? " is-reverse" : ""}`}><ArrowDown aria-hidden="true" /><span className="salesflow-edge-particle" aria-hidden="true" /><small>Identity + JWT</small></div>
              <div className={`salesflow-node${activeArchitectureNode === "identity" ? " is-active" : ""}`} tabIndex="0" onFocus={() => setActiveArchitectureNode("identity")}><span>AUTHENTICATION</span><strong>ASP.NET Core Identity</strong><small>Admin / Sales Rep roles · token issuance and validation</small></div>
            </div>
            <div className="salesflow-branch">
              <div className={`salesflow-edge vertical${["api", "database"].includes(activeArchitectureNode) ? " is-active" : ""}${activeArchitectureNode === "database" ? " is-reverse" : ""}`}><ArrowDown aria-hidden="true" /><span className="salesflow-edge-particle" aria-hidden="true" /><small>EF Core 10 · Npgsql</small></div>
              <div className={`salesflow-node salesflow-database${activeArchitectureNode === "database" ? " is-active" : ""}`} tabIndex="0" onFocus={() => setActiveArchitectureNode("database")}><span>NEON / DATABASE</span><strong>PostgreSQL</strong><small>Six core sales entities and Identity records</small></div>
            </div>
            <div className="salesflow-branch">
              <div className={`salesflow-edge vertical${["api", "assistant", "gemini"].includes(activeArchitectureNode) ? " is-active" : ""}`}><ArrowDown aria-hidden="true" /><span className="salesflow-edge-particle" aria-hidden="true" /><small>Aggregate summary</small></div>
              <div className={`salesflow-node salesflow-ai${activeArchitectureNode === "assistant" ? " is-active" : ""}`} tabIndex="0" onPointerEnter={() => setActiveArchitectureNode("assistant")} onFocus={() => setActiveArchitectureNode("assistant")}><span>BACKEND ASSISTANT SERVICE</span><strong>Aggregate summary + prompt controls</strong><small>Read-only question answering with aggregate sales context</small></div>
              <div className={`salesflow-edge vertical salesflow-gemini-edge${["assistant", "gemini"].includes(activeArchitectureNode) ? " is-active" : ""}${activeArchitectureNode === "gemini" ? " is-reverse" : ""}`}><ArrowDown aria-hidden="true" /><span className="salesflow-edge-particle" aria-hidden="true" /><small>Prompt / response</small></div>
              <div className={`salesflow-node salesflow-gemini${activeArchitectureNode === "gemini" ? " is-active" : ""}`} tabIndex="0" onPointerEnter={() => setActiveArchitectureNode("gemini")} onFocus={() => setActiveArchitectureNode("gemini")}><span>EXTERNAL AI</span><strong>Google Gemini API</strong><small>Receives aggregate context through the backend service</small></div>
            </div>
          </div>
          <p className="case-figure-caption">The assistant receives an aggregate summary prepared by the backend. Gemini has no direct database connection and the assistant does not perform record changes.</p>
        </div>
      </section>

      <section className="case-section salesflow-features-section" aria-labelledby="salesflow-features-title">
        <div className="case-section-heading"><p className="case-kicker">03 / CAPABILITIES</p><h2 id="salesflow-features-title">Key Features</h2></div>
        <div className="salesflow-feature-grid">
          {features.map(({ icon: Icon, title, text }) => <article className="salesflow-feature-card" key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="case-section case-gallery-section" aria-labelledby="salesflow-gallery-title">
        <div className="case-section-heading"><p className="case-kicker">04 / PRODUCT</p><h2 id="salesflow-gallery-title">Application Screenshots</h2></div>
        <p className="case-gallery-intro">Screens from the SalesFlow workspace. Contact fields in supplied customer screenshots and sign-in credentials are obscured in this presentation.</p>
        <div className="salesflow-gallery-groups">
          {galleryGroups.map((group) => <section className="salesflow-gallery-group" key={group.title} aria-label={group.title}>
            <h3>{group.title}</h3>
            <div className="salesflow-gallery-grid">{group.items.map((image) => <GalleryImage image={image} group={group.title} key={image.src} />)}</div>
          </section>)}
        </div>
      </section>

      <section className="case-section case-architecture-section" aria-labelledby="salesflow-workflow-title">
        <div className="case-section-heading"><p className="case-kicker">05 / PROCESS</p><h2 id="salesflow-workflow-title">From lead to order</h2></div>
        <div className="salesflow-workflow" role="list" aria-label="SalesFlow sales workflow" onPointerLeave={() => setActiveWorkflowStage(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveWorkflowStage(null) }}>
          {[
            { icon: UserRound, title: "Lead", text: "Create and qualify a lead." },
            { icon: Building2, title: "Customer + opportunity", text: "Convert a qualified lead into linked records." },
            { icon: Target, title: "Opportunity stages", text: "Manage stage, value and customer relationship." },
            { icon: FileText, title: "Quote review", text: "Create a quote; an Admin approves or rejects it." },
            { icon: CheckCheck, title: "Order", text: "Create an order from an approved quote and track its status." },
          ].map(({ icon: Icon, title, text }, index) => <article className={`salesflow-workflow-step${activeWorkflowStage === index ? " is-active" : ""}`} role="listitem" tabIndex="0" key={title} onPointerEnter={() => setActiveWorkflowStage(index)} onFocus={() => setActiveWorkflowStage(index)} onClick={() => setActiveWorkflowStage(index)}><span className="salesflow-workflow-index">0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p>{index < 4 && <><span className={`salesflow-workflow-connector${activeWorkflowStage !== null && index < [1, 2, 2, 3, 4][activeWorkflowStage] ? " is-active" : ""}`} aria-hidden="true"><i /></span><ArrowRight className="salesflow-workflow-next" aria-hidden="true" /></>}</article>)}
        </div>
        <p className="case-figure-caption">The interface follows persisted relationships; it does not imply a record can be advanced without meeting its validation and approval rules.</p>
      </section>

      <section className="case-section" aria-labelledby="salesflow-engineering-title">
        <div className="case-section-heading"><p className="case-kicker">06 / ENGINEERING</p><h2 id="salesflow-engineering-title">Backend &amp; Data Integrity</h2></div>
        <div className="salesflow-engineering-grid">
          <article><LockKeyhole aria-hidden="true" /><h3>Authentication and authorization</h3><p>ASP.NET Core Identity stores users and role assignments; JWT Bearer tokens authenticate API requests. The API defines Admin and Sales Rep roles, with role checks on selected sensitive operations such as user administration and quote decisions. The frontend clears its local session on logout; an already-issued token remains valid until its expiry.</p></article>
          <article><Database aria-hidden="true" /><h3>Relational data model</h3><p>Entity Framework Core 10 and Npgsql connect the API to PostgreSQL. Leads, customers, products, opportunities, quotes and orders are related records, with Identity tables stored through the same database context.</p></article>
          <article><GitBranch aria-hidden="true" /><h3>Transactional workflows</h3><p>Serializable database transactions protect lead conversion and order create/update workflows. Server-side checks prevent duplicate conversions and orders, validate relationships, and derive order amounts from approved quotes.</p></article>
          <article><ShieldCheck aria-hidden="true" /><h3>API safeguards</h3><p>The API validates JWT issuer, audience, signature and lifetime, uses explicit CORS origins, and rate-limits login and assistant requests. Assistant input and history are bounded; Gemini calls use timeouts, transient-failure retries and a configured fallback model.</p></article>
        </div>
      </section>

      <section className="case-section salesflow-stack-section" aria-labelledby="salesflow-stack-title">
        <div className="case-section-heading"><p className="case-kicker">07 / TOOLKIT</p><h2 id="salesflow-stack-title">Technology Stack</h2></div>
        <div className="salesflow-stack-grid">{technologyGroups.map((group) => <article className="salesflow-stack-card" key={group.title}><h3>{group.title}</h3><ul>{group.items.map((name) => <li key={name}><TechnologyMark name={name} /><span>{name}</span></li>)}</ul></article>)}</div>
      </section>

      <section className="case-section salesflow-outcomes-section" aria-labelledby="salesflow-reflection-title">
        <div className="case-section-heading"><p className="case-kicker">08 / REFLECTION</p><h2 id="salesflow-reflection-title">Engineering Outcomes</h2></div>
        <div className="salesflow-outcomes-grid">
          <article className="salesflow-outcome-card"><p className="case-card-kicker">ENGINEERING OUTCOMES</p><h3>Connected workflows</h3><p>SalesFlow brings together full-stack application development, REST API integration and relational data modeling across six connected business entities. Its workflows demonstrate where server-side validation and serializable transactions matter: converting leads, enforcing quote decisions and creating orders from approved quote amounts.</p></article>
          <article className="salesflow-outcome-card salesflow-lesson-card"><p className="case-card-kicker">LESSONS LEARNED</p><h3>Separating responsibilities</h3><p>The project also separates responsibilities deliberately: dashboard and analytics calculations run in the React client on API data, while the Gemini assistant receives a backend-built aggregate summary through its own API path. The application is deployed across Vercel, Render and Neon; no business performance or adoption outcome is inferred from that deployment.</p></article>
        </div>
      </section>      <footer className="case-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><div className="salesflow-footer-links"><a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub repository <ExternalLink aria-hidden="true" /></a><a href={liveUrl} target="_blank" rel="noopener noreferrer">Live application <ExternalLink aria-hidden="true" /></a></div></footer>
    </article>
  )
}

export default SalesFlowCaseStudy
