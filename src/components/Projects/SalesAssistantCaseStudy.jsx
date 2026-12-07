import { useEffect } from "react"
import { ArrowLeft, Bot, CheckCheck, Database, FileSearch, ShieldCheck, Sparkles } from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./SalesAssistantCaseStudy.css"

const project = projects.find((item) => item.id === "copilot-studio-project-summarizer")
const imageBase = "/images/projects/sales-assistant-copilot-studio/"

const technologyMarks = {
  "Microsoft Copilot Studio": "Copilot Studio",
  "Microsoft Dataverse": "Dataverse",
  "AI Agent": "Copilot Studio",
}

const configurationRules = [
  { icon: FileSearch, title: "Ground answers in retrieved records", text: "Use Dataverse rows for live sales facts and configured knowledge sources for business rules." },
  { icon: CheckCheck, title: "Be clear about evidence", text: "Distinguish retrieved facts from interpretations and say when required information is unavailable." },
  { icon: ShieldCheck, title: "Stay within defined bounds", text: "Limit each retrieval call to 10 records, avoid unsupported pipeline-completeness claims, and respect configured data access." },
  { icon: Database, title: "Read-only access", text: "The agent does not create, modify, or delete business records." },
]

const learningPoints = [
  "Configuring AI agents with structured instructions.",
  "Connecting Copilot Studio to Dataverse tools.",
  "Grounding AI responses in business records and rules.",
]

function AgentScreenshot({ src, title, alt, index }) {
  return (
    <figure className="case-screenshot-card sales-assistant-screenshot">
      <div className="case-screenshot-frame sales-assistant-image-frame">
        <img src={`${imageBase}${src}`} alt={alt} loading="lazy" decoding="async" />
      </div>
      <figcaption><span className="case-screenshot-number">0{index} / COPILOT STUDIO</span><strong>{title}</strong></figcaption>
    </figure>
  )
}

function SalesAssistantCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]') ?? document.createElement("meta")
    const createdDescription = !description.isConnected
    const previousDescription = createdDescription ? null : description.content
    if (createdDescription) {
      description.name = "description"
      document.head.append(description)
    }
    const socialMetadata = ["og:title", "og:description"].map((property) => {
      const element = document.querySelector(`meta[property="${property}"]`)
      return { property, element, content: element?.content }
    })
    const socialTitle = socialMetadata[0].element ?? document.createElement("meta")
    socialTitle.setAttribute("property", "og:title")
    socialTitle.content = "Sales Assistant · Microsoft Copilot Studio | Dhruv Mishra"
    if (!socialMetadata[0].element) document.head.append(socialTitle)
    const socialDescription = socialMetadata[1].element ?? document.createElement("meta")
    socialDescription.setAttribute("property", "og:description")
    socialDescription.content = "A configured Microsoft Copilot Studio agent that retrieves sales records from Dataverse to answer opportunity and pipeline questions. Not yet published."
    if (!socialMetadata[1].element) document.head.append(socialDescription)
    document.title = "Sales Assistant · Microsoft Copilot Studio | Dhruv Mishra"
    description.content = "An AI-powered sales assistant built in Microsoft Copilot Studio, connected to the Sales Management Dataverse environment to retrieve and explain opportunity and pipeline information. The agent is configured and working in its current environment but not published."
    return () => {
      document.title = previousTitle
      if (createdDescription) description.remove()
      else description.content = previousDescription
      socialMetadata.forEach(({ property, element, content }) => {
        if (element) element.content = content
        else document.head.querySelector(`meta[property="${property}"]`)?.remove()
      })
    }
  }, [])

  if (!project) return null

  return (
    <article className="case-study sales-assistant-case" aria-labelledby="sales-assistant-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>MICROSOFT COPILOT STUDIO</span></p>
            <h1 id="sales-assistant-title">Sales <span>Assistant</span></h1>
            <p className="case-lede">An AI-powered sales assistant built with Microsoft Copilot Studio, connected to Dataverse to retrieve and explain sales opportunity and pipeline information.</p>
            <div className="sales-assistant-status" role="status"><span aria-hidden="true" /><strong>Configured and working</strong><span className="sales-assistant-status-divider" aria-hidden="true">·</span><span>Not yet published</span></div>
            <ul className="case-technologies" aria-label="Project technologies and focus">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technologyMarks[technology] ?? technology} /><span>{technology.replace(/^Microsoft /, "")}</span></li>)}
            </ul>
          </div>
          <aside className="sales-assistant-hero-card" aria-label="Agent status">
            <div className="sales-assistant-hero-icon"><Bot aria-hidden="true" /></div>
            <p className="sales-assistant-hero-label">COPILOT STUDIO AGENT</p>
            <h2>sale-assistant</h2>
            <div className="sales-assistant-hero-state"><span /> Active in its current environment</div>
            <div className="sales-assistant-hero-state is-unpublished"><span /> Not published</div>
            <p className="sales-assistant-hero-note">Connected to sales records through a configured Dataverse tool.</p>
          </aside>
        </div>
      </header>

      <section className="case-section" aria-labelledby="sales-assistant-overview-title">
        <div className="case-section-heading"><p className="case-kicker">01 / OVERVIEW</p><h2 id="sales-assistant-overview-title">Sales information, grounded in records</h2></div>
        <div className="case-prose sales-assistant-prose"><p>The `sale-assistant` agent helps users understand sales opportunities and pipeline information using connected Dataverse records and configured business knowledge.</p><p>Its Dataverse tool retrieves selected sales records for answers and summaries. The agent is configured to communicate concisely, distinguish retrieved facts from interpretations, and state when information is unavailable.</p></div>
      </section>

      <section className="case-section sales-assistant-configuration" aria-labelledby="sales-assistant-config-title">
        <div className="case-section-heading"><p className="case-kicker">02 / AGENT SETUP</p><h2 id="sales-assistant-config-title">Agent Configuration</h2></div>
        <div className="sales-assistant-config-content">
          <p className="sales-assistant-section-intro">The agent has configured instructions and a Dataverse “List rows from selected environment” tool. Its rules constrain retrieval and keep answers tied to available information.</p>
          <div className="sales-assistant-rules-grid">
            {configurationRules.map(({ icon: Icon, title, text }) => <article key={title}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
          <AgentScreenshot index={1} src="01-agent-configuration.webp" title="Agent instructions and Dataverse tool" alt="Microsoft Copilot Studio configuration for the sale-assistant agent, including its instructions, Dataverse tool, and test pane." />
        </div>
      </section>

      <section className="case-section sales-assistant-dataverse" aria-labelledby="sales-assistant-dataverse-title">
        <div className="case-section-heading"><p className="case-kicker">03 / CONNECTED DATA</p><h2 id="sales-assistant-dataverse-title">Dataverse Integration</h2></div>
        <div className="sales-assistant-dataverse-content">
          <div className="sales-assistant-dataverse-copy">
            <p>The agent is connected to the same Dataverse environment used by the Sales Management Power Platform applications. It retrieves actual sales records through its configured List rows tool rather than relying only on general AI knowledge.</p>
            <div className="sales-assistant-data-callout"><Database aria-hidden="true" /><div><strong>Shared sales data environment</strong><span>Dataverse records inform answers about opportunities and pipeline information.</span></div></div>
          </div>
          <AgentScreenshot index={2} src="02-agent-overview-testing.webp" title="Agent overview and testing interface" alt="Sales Assistant agent overview in Copilot Studio, showing configured instructions, a Dataverse List rows tool, and its test interface." />
        </div>
      </section>

      <section className="case-section case-architecture-section sales-assistant-learning" aria-labelledby="sales-assistant-learning-title">
        <div className="case-section-heading"><p className="case-kicker">04 / REFLECTION</p><h2 id="sales-assistant-learning-title">What I Learned</h2></div>
        <div className="sales-assistant-learning-grid">
          {learningPoints.map((point, index) => <article key={point}><span>0{index + 1}</span><Sparkles aria-hidden="true" /><p>{point}</p></article>)}
        </div>
      </section>

      <footer className="case-footer sales-assistant-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><span>Microsoft Copilot Studio · Microsoft Dataverse</span></footer>
    </article>
  )
}

export default SalesAssistantCaseStudy
