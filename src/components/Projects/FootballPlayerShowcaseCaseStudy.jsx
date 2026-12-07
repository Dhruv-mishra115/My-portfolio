import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, ExternalLink, Image, Search, ShieldCheck, UserRound } from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./FootballPlayerShowcaseCaseStudy.css"

const project = projects.find((item) => item.id === "football-player-showcase")
const githubUrl = "https://github.com/Dhruv-mishra115/football-player-showcase"
const demoUrl = "https://football-player-showcase.onrender.com"

const technologies = ["Python", "Flask", "SQLite", "Jinja", "HTML", "CSS", "JavaScript", "Pillow", "Gunicorn", "Render", "Git", "GitHub"]

const screenshots = [
  { src: "/images/projects/football-player-showcase/01-homepage.webp", title: "Homepage", description: "Main landing page and entry point to player discovery.", alt: "Football Player Showcase homepage; account contact detail is obscured.", redaction: "homepage-account" },
  { src: "/images/projects/football-player-showcase/02-player-dashboard.webp", title: "Player Dashboard", description: "A signed-in player can review profile visibility and continue to editing.", alt: "Player dashboard; the account identifier is obscured.", redaction: "dashboard-account" },
  { src: "/images/projects/football-player-showcase/03-player-discovery.webp", title: "Player Discovery", description: "The signed-in directory presents discoverable profiles with search, position and sort controls.", alt: "Football player discovery page with search, position and sorting filters and discoverable player cards." },
  { src: "/images/projects/football-player-showcase/04-player-profile.webp", title: "Player Profile", description: "An individual profile presents football attributes, with private contact detail obscured.", alt: "Individual football player profile page; private contact detail is obscured.", redaction: "profile-contact" },
  { src: "/images/projects/football-player-showcase/05-edit-profile-form.webp", title: "Edit Profile", description: "Players can update position and other profile information.", alt: "Player profile editing form with football and personal profile fields.", portrait: true },
  { src: "/images/projects/football-player-showcase/06-profile-privacy-and-save.webp", title: "Profile Privacy & Save", description: "Profile visibility is opt-in; the private contact field is obscured in this screenshot.", alt: "Profile editing form with a discovery visibility control; private contact detail is obscured.", redaction: "privacy-contact", portrait: true },
]

const featureCards = [
  { icon: UserRound, title: "Player accounts and profiles", text: "Players can register an account, create a profile, and edit their football and personal profile fields from the dashboard." },
  { icon: Search, title: "Search and discovery", text: "Signed-in visitors can search by player name, filter by position, sort results, and move through paginated discoverable profiles." },
  { icon: ShieldCheck, title: "Visibility and private contact", text: "Profiles are private by default. Owners can opt into discovery; private contact information is only included for the profile owner." },
  { icon: Image, title: "Profile media", text: "A profile can include a validated photo upload, normalized to WebP and served through an application route, plus an optional HTTPS highlight-video link." },
]

function updateReflectionPointer(event) {
  const card = event.currentTarget
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const bounds = card.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
  card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-depth", "5px")
  card.style.setProperty("--pointer-scale", "1.008")
  card.style.setProperty("--pointer-glow-opacity", "1")
}

function resetReflectionPointer(event) {
  const card = event.currentTarget
  card.style.setProperty("--pointer-depth", "0px")
  card.style.setProperty("--pointer-scale", "1")
  card.style.setProperty("--pointer-glow-opacity", "0")
}

function ArchitectureDiagram() {
  const [active, setActive] = useState(null)
  const clearOnBlur = (event) => {
    if (!event.currentTarget.closest(".football-architecture")?.contains(event.relatedTarget)) setActive(null)
  }
  const nodeEvents = (id) => ({
    onPointerEnter: (event) => { if (event.pointerType === "mouse") setActive(id) },
    onPointerLeave: (event) => { if (event.pointerType === "mouse") setActive(null) },
    onFocus: () => setActive(id),
    onBlur: clearOnBlur,
  })
  const flow = (ids, label, reverse = false) => {
    const flowing = Array.isArray(ids) ? ids.includes(active) : active === ids
    return (
    <div className={`football-flow-arrow${flowing ? " is-flowing" : ""}${reverse ? " is-reverse" : ""}`} aria-hidden="true">
      <ArrowRight /><i />{label ? <span>{label}</span> : null}
    </div>
    )
  }

  return (
    <div className="football-architecture" role="group" aria-label="Football Player Showcase application architecture">
      <div className={`football-architecture-node football-architecture-browser${active === "browser" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("browser")}>
        <span className="football-node-index">01 / INTERFACE</span>
        <strong>Browser</strong>
        <span>HTML, CSS, JavaScript forms and rendered pages</span>
      </div>
      {flow("browser", "REQUEST")}
      <div className={`football-architecture-node football-architecture-app${active === "app" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("app")}>
        <span className="football-node-index">02 / APPLICATION</span>
        <strong>Flask routes and application logic</strong>
        <span>Request validation · sessions · access checks · profile and directory operations</span>
      </div>
      {flow("app", "APPLICATION SERVICES")}
      <div className="football-architecture-branches">
        <div className="football-service-column">
          <div className={`football-architecture-node${active === "auth" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("auth")}>
            <span className="football-node-index">03A / ACCOUNTS</span><strong>Authentication and sessions</strong><span>Signup, login, logout, and protected routes</span>
          </div>
          {flow("auth", "USER RECORDS")}
        </div>
        <div className="football-service-column">
          <div className={`football-architecture-node${active === "profiles" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("profiles")}>
            <span className="football-node-index">03B / PLAYER DATA</span><strong>Profiles and discovery</strong><span>Ownership, visibility, search, filters, sorting and pagination</span>
          </div>
          {flow("profiles", "PLAYER RECORDS")}
        </div>
        <div className="football-service-column">
          <div className={`football-architecture-node${active === "media" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("media")}>
            <span className="football-node-index">03C / MEDIA</span><strong>Photo handling</strong><span>Validate, normalize with Pillow, and store outside the static directory</span>
          </div>
          {flow("media", "PHOTO FILES")}
        </div>
      </div>
      <div className="football-architecture-dataflow">
        <div className={`football-architecture-node football-data-node${active === "sqlite" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("sqlite")}>
          <span className="football-node-index">04 / PERSISTENCE</span>
          <strong>SQLite</strong>
          <span>User and player records</span>
        </div>
        <div className={`football-architecture-node football-data-node${active === "uploads" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("uploads")}>
          <span className="football-node-index">04 / LOCAL MEDIA</span>
          <strong>Configured upload folder</strong>
          <span>Player photos are stored as files, not in SQLite or the static directory</span>
        </div>
      </div>
      {flow(["sqlite", "uploads"], "RENDERED RESPONSE")}
      <div className={`football-architecture-node football-architecture-render${active === "render" ? " is-active" : ""}`} tabIndex="0" {...nodeEvents("render")}>
        <span className="football-node-index">05 / RESPONSE</span>
        <strong>Jinja templates and static assets</strong>
        <span>Flask returns rendered HTML; the browser displays dashboards, discovery and profile views</span>
      </div>
      {flow("render", "HTML RESPONSE TO BROWSER", true)}
      <p className="case-figure-caption">One Flask application handles the web routes. SQLite stores account and player records; uploaded photos use the configured local file storage path.</p>
    </div>
  )
}

function FootballPlayerShowcaseCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.content
    document.title = "Football Player Showcase | Dhruv Mishra"
    if (description) description.content = "A Flask and SQLite football player profile and discovery platform, with account access, visibility controls, search, and profile media."
    return () => {
      document.title = previousTitle
      if (description && previousDescription !== undefined) description.content = previousDescription
    }
  }, [])

  if (!project) return null

  return (
    <article className="case-study football-case" aria-labelledby="case-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>WEB APPLICATION</span></p>
            <h1 id="case-title">Football Player <span>Showcase</span></h1>
            <p className="case-lede">A football talent discovery platform where players can present structured profiles and choose whether to appear in a searchable directory.</p>
            <div className="case-hero-actions">
              <a className="case-action-primary" href={demoUrl} target="_blank" rel="noopener noreferrer">Open live demo <ExternalLink aria-hidden="true" /></a>
              <a className="case-action-secondary" href={githubUrl} target="_blank" rel="noopener noreferrer"><TechnologyMark name="GitHub" /> GitHub repository <ExternalLink aria-hidden="true" /></a>
            </div>
            <div className="case-status"><span /> Deployed demo <small>Flask · Render</small></div>
            <ul className="case-technologies" aria-label="Project technologies">
              {technologies.map((technology) => <li key={technology}><TechnologyMark name={technology} /><span>{technology}</span></li>)}
            </ul>
          </div>
          <figure className="case-cover football-cover">
            <img src={project.coverImage} alt={project.coverImageAlt} />
            <figcaption>Project cover artwork</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section case-overview" aria-labelledby="football-problem-title">
        <div className="case-section-heading"><p className="case-kicker">01 / CONTEXT</p><h2 id="football-problem-title">Problem &amp; objective</h2></div>
        <div className="case-prose">
          <p>Emerging players need a clear way to present their playing information, while people browsing for talent need a structured way to find profiles. This project brings those tasks into a small web application.</p>
          <p>Players can manage a profile and control whether it appears in discovery. Signed-in visitors can search and filter the directory. The application supports profile presentation and discovery; it does not provide verified recruitment, scouting workflows, or placement services.</p>
        </div>
      </section>

      <section className="case-section case-architecture-section" aria-labelledby="football-architecture-title">
        <div className="case-section-heading"><p className="case-kicker">02 / SYSTEM</p><h2 id="football-architecture-title">System Architecture</h2></div>
        <ArchitectureDiagram />
      </section>

      <section className="case-section football-features-section" aria-labelledby="football-features-title">
        <div className="case-section-heading"><p className="case-kicker">03 / CAPABILITIES</p><h2 id="football-features-title">Key Features</h2></div>
        <div className="football-feature-grid">
          {featureCards.map(({ icon: Icon, title, text }) => (
            <article className="football-feature-card" key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section" aria-labelledby="football-implementation-title">
        <div className="case-section-heading"><p className="case-kicker">04 / BUILD</p><h2 id="football-implementation-title">Implementation</h2></div>
        <div className="case-prose football-implementation">
          <div><strong>Flask routes and sessions</strong><p>A single Flask application handles registration, sign-in, dashboard, profile editing, player discovery, individual profiles, and photo requests. Protected routes use Flask sessions, with CSRF protection enabled for forms.</p></div>
          <div><strong>Player data and discovery</strong><p>SQLite stores user and player records. Each account can own one profile. Directory results include only profiles whose owners opted in and support name search, position filtering, sorting, and pagination.</p></div>
          <div><strong>Profile fields and validation</strong><p>Profiles include football attributes such as position, preferred foot, height, city, experience and biography. Form values and optional HTTPS video links are validated before saving.</p></div>
          <div><strong>Photo uploads and contact privacy</strong><p>Uploaded photos are size-limited, decoded and normalized to WebP with Pillow, then stored under a configured upload folder outside the static asset directory. Contact details are reserved for the profile owner and are not shown in discovery cards.</p></div>
        </div>
      </section>

      <section className="case-section case-gallery-section" aria-labelledby="football-gallery-title">
        <div className="case-section-heading"><p className="case-kicker">05 / PRODUCT</p><h2 id="football-gallery-title">Application Screenshots</h2></div>
        <p className="case-gallery-intro">Application views from the supplied screenshots. Private account identifiers and contact fields are obscured in images that contain them.</p>
        <div className="case-screenshot-grid football-screenshot-grid">
          {screenshots.map((image, index) => (
            <figure className="case-screenshot-card" key={image.src}>
              <div className={`case-screenshot-frame football-screenshot-frame${image.redaction ? ` has-redaction redaction-${image.redaction}` : ""}${image.portrait ? " portrait-screenshot" : ""}`}>
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                {image.redaction && <span className="football-screenshot-redaction" aria-label="Private account or contact detail obscured">Private detail hidden</span>}
              </div>
              <figcaption><span className="case-screenshot-number">0{index + 1} / APP SCREENSHOT</span><strong>{image.title}</strong><span>{image.description}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="case-section football-limitations-section" aria-labelledby="football-testing-title">
        <div className="case-section-heading"><p className="case-kicker">06 / EVIDENCE</p><h2 id="football-testing-title">Testing &amp; Limitations</h2></div>
        <div className="football-limitations-grid">
          <article className="football-limit-card football-test-card">
            <p className="case-card-kicker">VERIFIED TEST RUN</p><strong className="football-test-result">11 <span>passed</span> / 1 <span>skipped</span></strong>
            <p>Repository test suite result. This is not exhaustive coverage or independent production verification.</p>
          </article>
          <article className="football-limit-card">
            <p className="case-card-kicker">DEPLOYMENT / STORAGE LIMITATION</p><h3>Temporary demo storage</h3>
            <p>The supplied Render Free configuration stores SQLite data and uploaded photos under <code>/tmp</code>. Free services have no persistent disk, so accounts, profiles and photos may be lost after restart, spin-down or redeploy.</p>
            <p>The demo should not be treated as durable storage.</p>
          </article>
          <article className="football-limit-card">
            <p className="case-card-kicker">FUNCTIONAL SCOPE</p><h3>Player profile discovery</h3>
            <p>The application supports player accounts and opt-in profile discovery. It does not implement separate club or scout roles, recruiter dashboards, or player statistics tracking; those are documented as future ideas.</p>
          </article>
        </div>
      </section>

      <section className="case-section case-lessons" aria-labelledby="football-learnings-title">
        <div className="case-section-heading"><p className="case-kicker">07 / REFLECTION</p><h2 id="football-learnings-title">Learning &amp; Future Scope</h2></div>
        <div className="case-reflection-grid">
          <section className="case-reflection-card" aria-labelledby="football-learning-card-title" onPointerMove={updateReflectionPointer} onPointerLeave={resetReflectionPointer}>
            <p className="case-card-kicker">IMPLEMENTED WORK / TAKEAWAYS</p><h3 id="football-learning-card-title">Learning from This Project</h3>
            <ul className="case-learning-list">
              <li><q>Profile ownership and opt-in visibility need to be enforced in server-side queries, not only described in the interface.</q></li>
              <li><q>Uploads require validation, normalized storage and access checks alongside the profile form.</q></li>
              <li><q>Deployment storage behavior is part of the product: temporary files affect both database records and player media.</q></li>
            </ul>
          </section>
          <section className="case-reflection-card" aria-labelledby="football-future-card-title" onPointerMove={updateReflectionPointer} onPointerLeave={resetReflectionPointer}>
            <p className="case-card-kicker">PROPOSED / NOT YET IMPLEMENTED</p><h3 id="football-future-card-title">Future scope</h3>
            <ul className="case-future-list">
              <li>Add distinct club accounts and scout dashboards.</li>
              <li>Track player statistics and progress over time.</li>
              <li>Use persistent, managed storage for deployed database and media when long-term retention is required.</li>
            </ul>
          </section>
        </div>
      </section>
      <footer className="case-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><a href={githubUrl} target="_blank" rel="noopener noreferrer">View source <ExternalLink aria-hidden="true" /></a></footer>
    </article>
  )
}

export default FootballPlayerShowcaseCaseStudy
