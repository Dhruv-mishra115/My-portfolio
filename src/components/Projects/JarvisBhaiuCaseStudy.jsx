import { useEffect } from "react"
import { ArrowLeft, ArrowRight, Bot, BrainCircuit, Cpu, Database, MessageSquareText, Server, Workflow } from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./JarvisBhaiuCaseStudy.css"

const project = projects.find((item) => item.id === "jarvis-bhaiu")

const technologyMarks = {
  Python: "Python",
  Ollama: "Ollama",
}

const architectureSteps = [
  { icon: Workflow, title: "Python application", detail: "Builds the conversation messages and sends the request." },
  { icon: ArrowRight, title: "HTTP request", detail: "Communicates with the locally running Ollama service." },
  { icon: Server, title: "Ollama", detail: "Provides the local model runtime." },
  { icon: Cpu, title: "Qwen3:4b", detail: "Generates a response from the current conversation context." },
  { icon: BrainCircuit, title: "Response handling", detail: "The Python application processes the returned response." },
  { icon: MessageSquareText, title: "Generated response", detail: "The response is presented within the current conversation." },
]

const implemented = [
  "Local Ollama integration using the Qwen3:4b model.",
  "HTTP-based communication between the Python application and local Ollama service.",
  "Structured handling of model responses before presentation.",
  "Separate message histories for independent conversations.",
  "Contextual follow-up questions using earlier messages from the same conversation.",
]

const inDevelopment = [
  "Exploration and development of memory-related functionality.",
  "Additional assistant capabilities.",
  "Future interface and application improvements.",
]

const learningPoints = [
  "Integrating locally hosted language models into Python applications.",
  "Managing conversational context and independent chat sessions.",
  "Designing the foundations of a personal AI assistant and memory system.",
]

function JarvisBhaiuCaseStudy() {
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
    socialTitle.content = "JARVIS_Bhaiu · Personal AI Assistant | Dhruv Mishra"
    if (!socialMetadata[0].element) document.head.append(socialTitle)
    const socialDescription = socialMetadata[1].element ?? document.createElement("meta")
    socialDescription.setAttribute("property", "og:description")
    socialDescription.content = "An in-progress local conversational AI assistant built with Python, Ollama, and Qwen3:4b, with separate conversation histories and contextual follow-ups."
    if (!socialMetadata[1].element) document.head.append(socialDescription)
    document.title = "JARVIS_Bhaiu · Personal AI Assistant | Dhruv Mishra"
    description.content = "JARVIS_Bhaiu is an in-progress local conversational assistant using Python, Ollama, and Qwen3:4b. Conversation context is maintained within separate sessions; persistent long-term memory is not confirmed."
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
    <article className="case-study jarvis-bhaiu-case" aria-labelledby="jarvis-bhaiu-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>LOCAL AI / PYTHON</span></p>
            <h1 id="jarvis-bhaiu-title">JARVIS_<span>Bhaiu</span></h1>
            <p className="jarvis-bhaiu-subtitle">Personal AI Assistant</p>
            <p className="case-lede">A locally powered conversational AI assistant built with Python and Ollama, featuring session-based conversation management, contextual follow-ups, and an evolving memory system.</p>
            <div className="jarvis-bhaiu-status" role="status"><span aria-hidden="true" /><strong>In Progress</strong><span>Early-stage personal project</span></div>
            <ul className="case-technologies" aria-label="Confirmed technologies and focus areas">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technologyMarks[technology] ?? technology} /><span>{technology}</span></li>)}
            </ul>
          </div>
          <aside className="jarvis-hero-panel" aria-label="Current implementation summary">
            <div className="jarvis-hero-icon"><Bot aria-hidden="true" /></div>
            <p className="jarvis-hero-kicker">IMPLEMENTATION SNAPSHOT</p>
            <h2>Local inference</h2>
            <div className="jarvis-hero-detail"><Cpu aria-hidden="true" /><span>Ollama / Qwen3:4b</span></div>
            <div className="jarvis-hero-detail"><Database aria-hidden="true" /><span>Conversation context in process memory</span></div>
            <p className="jarvis-hero-note">Persistent memory across separate conversations or restarts is not confirmed.</p>
          </aside>
        </div>
      </header>

      <section className="case-section" aria-labelledby="jarvis-overview-title">
        <div className="case-section-heading"><p className="case-kicker">01 / PROJECT OVERVIEW</p><h2 id="jarvis-overview-title">A personal assistant, running locally</h2></div>
        <div className="case-prose jarvis-prose">
          <p>JARVIS_Bhaiu explores a personal conversational assistant powered by a language model running locally through Ollama. The current work focuses on Python integration, structured response handling, and keeping conversation context organized by session.</p>
          <p>It is an in-progress project, not a finished autonomous assistant or a publicly released application. No graphical interface, hosted deployment, or autonomous tool execution is claimed.</p>
        </div>
      </section>

      <section className="case-section case-architecture-section jarvis-architecture-section" aria-labelledby="jarvis-architecture-title">
        <div className="case-section-heading"><p className="case-kicker">02 / LOCAL MODEL FLOW</p><h2 id="jarvis-architecture-title">Python to local response</h2></div>
        <p className="case-gallery-intro">The current response path uses the locally running Ollama service and Qwen3:4b.</p>
        <ol className="jarvis-architecture-flow" aria-label="Python application sends an HTTP request to local Ollama, which runs Qwen3:4b and returns a generated response for Python response handling.">
          {architectureSteps.map(({ icon: Icon, title, detail }, index) => (
            <li key={title}>
              <span className="jarvis-flow-number">0{index + 1}</span>
              <Icon className="jarvis-flow-icon" aria-hidden="true" />
              <strong>{title}</strong>
              <p>{detail}</p>
              {index < architectureSteps.length - 1 && <ArrowRight className="jarvis-flow-arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </section>

      <section className="case-section case-architecture-section jarvis-conversation-section" aria-labelledby="jarvis-conversation-title">
        <div className="case-section-heading"><p className="case-kicker">03 / SESSION CONTEXT</p><h2 id="jarvis-conversation-title">Separate histories, relevant follow-ups</h2></div>
        <div className="jarvis-conversation-layout">
          <div className="case-prose jarvis-prose">
            <p>Each conversation maintains its own message array. When a follow-up arrives, the assistant uses earlier messages from that same conversation as context.</p>
            <p>Starting another conversation creates a separate history, rather than mixing messages between sessions. This is conversation-level context; persistent long-term memory across chats or application restarts is not confirmed.</p>
          </div>
          <div className="jarvis-conversation-example" aria-label="Illustrative same-session follow-up sequence, not a transcript">
            <p className="jarvis-example-kicker">ILLUSTRATIVE SEQUENCE / ONE CONVERSATION</p>
            <ol>
              <li><span>USER</span><p>My name is Dhruv.</p></li>
              <li><span>USER</span><p>What is my name?</p></li>
              <li><span>USER</span><p>How do you know?</p></li>
            </ol>
            <div className="jarvis-history-note"><Database aria-hidden="true" /><span>Earlier messages remain available as context within this conversation history.</span></div>
          </div>
        </div>
      </section>

      <section className="case-section case-architecture-section jarvis-progress-section" aria-labelledby="jarvis-progress-title">
        <div className="case-section-heading"><p className="case-kicker">04 / CURRENT SCOPE</p><h2 id="jarvis-progress-title">Implemented and in development</h2></div>
        <div className="jarvis-progress-grid">
          <article className="jarvis-progress-card">
            <div className="jarvis-progress-heading"><span className="jarvis-progress-dot is-done" /><h3>Implemented</h3></div>
            <ul>{implemented.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
          <article className="jarvis-progress-card">
            <div className="jarvis-progress-heading"><span className="jarvis-progress-dot is-active" /><h3>Under development</h3></div>
            <ul>{inDevelopment.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="jarvis-progress-note">Memory development is exploratory; persistent cross-session memory is not presented as complete.</p>
          </article>
        </div>
      </section>

      <section className="case-section case-architecture-section jarvis-learning-section" aria-labelledby="jarvis-learning-title">
        <div className="case-section-heading"><p className="case-kicker">05 / REFLECTION</p><h2 id="jarvis-learning-title">What I Am Learning</h2></div>
        <div className="jarvis-learning-grid">
          {learningPoints.map((point, index) => <article key={point}><span>0{index + 1}</span><BrainCircuit aria-hidden="true" /><p>{point}</p></article>)}
        </div>
      </section>

      <footer className="case-footer jarvis-bhaiu-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><span>In progress / Local Python + Ollama assistant</span></footer>
    </article>
  )
}

export default JarvisBhaiuCaseStudy
