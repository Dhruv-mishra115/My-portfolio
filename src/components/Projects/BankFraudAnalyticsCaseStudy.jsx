import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, BarChart3, CalendarDays, Database, FileSpreadsheet, Filter, MousePointerClick } from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"
import "./BankFraudAnalyticsCaseStudy.css"

const project = projects.find((item) => item.id === "bank-fraud-analytics")
const imageBase = "/images/projects/bank-fraud-analytics/"

const technologyMarks = {
  "Microsoft Power BI Desktop": "Power BI",
  "Power BI Service": "Power BI",
  Python: "Python",
  SQL: "SQL",
  "Power Query": "Power BI",
  DAX: "Power BI",
}

const reportPages = [
  {
    src: "01-fraud-overview.webp",
    title: "Overview",
    description: "A dashboard overview with transaction and fraud summary indicators, a fraud trend, distribution visuals, and interactive filters.",
    alt: "Power BI Bank Fraud Analytics overview with transaction and fraud indicators, a year trend, fraud distributions, and date, channel, and transaction-type filters.",
  },
  {
    src: "02-fraud-patterns.webp",
    title: "Fraud Patterns",
    description: "Visual exploration across trusted status, high-risk-area indicators, transaction types, devices, and channels.",
    alt: "Power BI fraud patterns report showing charts for trusted status, high-risk-area indicators, transaction types, device types, and channels.",
  },
  {
    src: "03-transaction-details.webp",
    title: "Transaction Details",
    description: "A transaction-level table with date, channel, and transaction-type filters for inspecting individual records.",
    alt: "Power BI transaction details report with a transaction table and date, channel, and transaction-type filters.",
  },
  {
    src: "04-customer-accounts.webp",
    title: "Customer & Accounts",
    description: "Account status summaries and customer/account details, including account type and balance fields.",
    alt: "Power BI customer and accounts report with account status charts, trust and high-risk summaries, and a customer account table with balances.",
  },
]

const modelImages = [
  {
    src: "05-data-model.webp",
    title: "Relational data model",
    description: "Manually created relationships connect the six report tables.",
    alt: "Power BI model view showing relationships between Accounts, Customers, Transactions, Devices, Locations, and DateTable.",
  },
  {
    src: "06-date-table.webp",
    title: "DateTable and calculations",
    description: "A dedicated DateTable supports date-based reporting and visible report calculations.",
    alt: "Power BI DateTable view with its date column and report calculations in the fields pane.",
  },
  {
    src: "07-source-datasets.webp",
    title: "Selected source subsets",
    description: "The project used selected CSV subsets prepared from the Kaggle source dataset.",
    alt: "File Explorer showing the selected accounts, customers, transactions, devices, and locations CSV subset files.",
  },
]

const tables = ["Accounts", "Customers", "Transactions", "Devices", "Locations", "DateTable"]

const workflow = [
  "Kaggle dataset",
  "Python & SQL subset preparation",
  "CSV files",
  "Power BI Desktop",
  "Data modelling",
  "Interactive reports",
  "Power BI Service",
]

const functionality = [
  { icon: CalendarDays, title: "Date-range filtering", text: "Adjust the date range to explore the available transaction period.", context: "Adjust the selected date range to explore transaction activity across the available reporting period." },
  { icon: Filter, title: "Channel filtering", text: "Filter report visuals by transaction channel.", context: "Filter the report by transaction channel and inspect how activity changes across related visuals." },
  { icon: FileSpreadsheet, title: "Transaction-type filtering", text: "Focus on transaction types represented in the selected data.", context: "Focus on specific transaction types to explore their distribution and related transaction records." },
  { icon: MousePointerClick, title: "Cross-visual interactions", text: "Interact with charts and tables to filter related visuals across report pages.", context: "Selecting a chart or table context updates related visuals, supporting connected exploration across the report pages." },
]

const defaultInteractionContext = "Selecting a chart or table context updates related visuals, supporting connected exploration across the report pages."

const learnings = [
  "Working with a real-world banking dataset and selected data subsets.",
  "Preparing subsets with Python and SQL for CSV-based reporting.",
  "Building a relational model and manually creating table relationships.",
  "Using calculated columns, a DateTable, and report calculations in Power BI.",
  "Designing interactive business intelligence reports for transaction exploration.",
  "Publishing a Power BI report through Power BI Service.",
]

function ScreenshotItem({ image, index }) {
  return (
    <figure className="case-screenshot-card bank-fraud-screenshot">
      <div className="case-screenshot-frame">
        <img src={`${imageBase}${image.src}`} alt={image.alt} loading="lazy" decoding="async" />
      </div>
      <figcaption>
        <span className="case-screenshot-number">0{index + 1} / POWER BI REPORT</span>
        <strong>{image.title}</strong>
        <span>{image.description}</span>
      </figcaption>
    </figure>
  )
}

function BankFraudAnalyticsCaseStudy() {
  const [activeFilterIndex, setActiveFilterIndex] = useState(null)
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(null)
  const [workflowGeometry, setWorkflowGeometry] = useState({ width: 0, height: 0, centers: [], routes: [] })
  const workflowRef = useRef(null)

  useLayoutEffect(() => {
    const surface = workflowRef.current
    if (!surface) return undefined

    const measureWorkflow = () => {
      const bounds = surface.getBoundingClientRect()
      const cards = [...surface.querySelectorAll(".bank-fraud-workflow > li")]
      const centers = cards.map((card) => {
        const cardBounds = card.getBoundingClientRect()
        return {
          x: cardBounds.left - bounds.left + cardBounds.width / 2,
          y: cardBounds.top - bounds.top + cardBounds.height / 2,
        }
      })
      const routes = centers.map((_, destination) => centers
        .slice(0, destination + 1)
        .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)},${point.y.toFixed(1)}`)
        .join(" "))
      setWorkflowGeometry({ width: bounds.width, height: bounds.height, centers, routes })
    }

    measureWorkflow()
    const observer = new ResizeObserver(measureWorkflow)
    observer.observe(surface)
    return () => observer.disconnect()
  }, [])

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
    socialTitle.content = "Bank Fraud Analytics Dashboard | Dhruv Mishra"
    if (!socialMetadata[0].element) document.head.append(socialTitle)
    const socialDescription = socialMetadata[1].element ?? document.createElement("meta")
    socialDescription.setAttribute("property", "og:description")
    socialDescription.content = "An interactive Power BI internship report exploring selected banking transaction data, fraud patterns, and customer and account information."
    if (!socialMetadata[1].element) document.head.append(socialDescription)
    document.title = "Bank Fraud Analytics Dashboard | Dhruv Mishra"
    description.content = "An interactive Bank Fraud Analytics Power BI report built from selected Kaggle banking dataset subsets prepared with Python and SQL, then modelled in Power BI Desktop and published to Power BI Service."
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
    <article className="case-study bank-fraud-case" aria-labelledby="bank-fraud-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / {project.number}</span><span>DATA ANALYTICS / BUSINESS INTELLIGENCE</span></p>
            <h1 id="bank-fraud-title">Bank Fraud <span>Analytics</span></h1>
            <p className="bank-fraud-subtitle">Interactive Banking Transaction Monitoring &amp; Fraud Risk Dashboard</p>
            <p className="case-lede">An internship project exploring selected banking transaction data through an interactive Power BI report. The work covered Python and SQL subset preparation, Power BI data modelling, report development, and publication to Power BI Service.</p>
            <div className="bank-fraud-publication" role="status"><span aria-hidden="true" /> Published to Power BI Service <small>Internship project</small></div>
            <ul className="case-technologies" aria-label="Project technologies">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technologyMarks[technology] ?? technology} /><span>{technology}</span></li>)}
            </ul>
          </div>
          <figure className="case-cover bank-fraud-cover">
            <img src={project.coverImage} alt={project.coverImageAlt} />
            <figcaption>Bank Fraud Analytics / Power BI</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section" aria-labelledby="bank-fraud-overview-title">
        <div className="case-section-heading"><p className="case-kicker">01 / PROJECT OVERVIEW</p><h2 id="bank-fraud-overview-title">Explore transaction activity and fraud patterns</h2></div>
        <div className="case-prose bank-fraud-prose">
          <p>The dashboard provides an interactive view of banking transactions and fraud-related indicators. Its four report pages support exploration of transaction activity, fraud patterns, and customer and account information.</p>
          <p>The dataset was acquired from Kaggle. Selected subsets were prepared with Python and SQL, saved as CSV files, and imported into Power BI Desktop. The original dataset is not described as cleaned, and this project is an analytics report rather than a production fraud detection system or machine learning model.</p>
        </div>
      </section>

      <section className="case-section case-gallery-section bank-fraud-dashboard-section" aria-labelledby="bank-fraud-pages-title">
        <div className="case-section-heading"><p className="case-kicker">02 / REPORT EXPERIENCE</p><h2 id="bank-fraud-pages-title">Four dashboard pages</h2></div>
        <p className="case-gallery-intro">The published report groups transaction monitoring and account exploration into four connected views.</p>
        <div className="case-screenshot-grid bank-fraud-dashboard-grid">
          {reportPages.map((image, index) => <ScreenshotItem key={image.src} image={image} index={index} />)}
        </div>
      </section>

      <section className="case-section case-gallery-section bank-fraud-model-section" aria-labelledby="bank-fraud-model-title">
        <div className="case-section-heading"><p className="case-kicker">03 / DATA MODEL</p><h2 id="bank-fraud-model-title">From selected CSV subsets to a report model</h2></div>
        <p className="case-gallery-intro">Kaggle source data was reduced to selected subsets with Python and SQL before CSV import. The report model uses manually created relationships between these visible tables:</p>
        <ul className="bank-fraud-table-list" aria-label="Power BI model tables">
          {tables.map((table) => <li key={table}><Database aria-hidden="true" />{table}</li>)}
        </ul>
        <p className="case-gallery-intro bank-fraud-calculation-note">A DateTable supports date-based reporting. The model view also shows report calculations such as Amount at Risk, Completed Transactions, Failed Transactions, and Fraud Cases. No unsupported DAX formula details are claimed here.</p>
        <div className="case-screenshot-grid bank-fraud-model-grid">
          {modelImages.map((image, index) => <ScreenshotItem key={image.src} image={image} index={index + 4} />)}
        </div>
      </section>

      <section className="case-section case-architecture-section bank-fraud-function-section" aria-labelledby="bank-fraud-function-title">
        <div className="case-section-heading"><p className="case-kicker">04 / INTERACTION</p><h2 id="bank-fraud-function-title">Filters and report interactions</h2></div>
        <p className="case-gallery-intro">Filters work with the dashboard visuals to help users narrow the report and inspect the available records.</p>
        <div className="bank-fraud-function-grid" onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveFilterIndex(null) }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveFilterIndex(null) }}>
          {functionality.map(({ icon: Icon, title, text }, index) => <article key={title} tabIndex={0} className={activeFilterIndex === index ? "is-active" : ""} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveFilterIndex(index) }} onFocus={() => setActiveFilterIndex(index)}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
        <div className="bank-fraud-interaction-note"><MousePointerClick aria-hidden="true" /><p key={activeFilterIndex ?? "default"} aria-live="polite" aria-atomic="true">{activeFilterIndex === null ? defaultInteractionContext : functionality[activeFilterIndex].context}</p></div>
      </section>

      <section className="case-section case-architecture-section bank-fraud-workflow-section" aria-labelledby="bank-fraud-workflow-title">
        <div className="case-section-heading"><p className="case-kicker">05 / WORKFLOW</p><h2 id="bank-fraud-workflow-title">Project workflow</h2></div>
        <p className="case-gallery-intro">The implemented path from source data through report publication:</p>
        <div className="bank-fraud-workflow-surface" ref={workflowRef} onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveWorkflowIndex(null) }} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveWorkflowIndex(null) }}>
          <svg className="bank-fraud-workflow-connections" viewBox={`0 0 ${Math.max(workflowGeometry.width, 1)} ${Math.max(workflowGeometry.height, 1)}`} preserveAspectRatio="none" aria-hidden="true">
            {workflowGeometry.centers.slice(0, -1).map((point, index) => <path key={`edge-${index}`} d={`M${point.x},${point.y} L${workflowGeometry.centers[index + 1].x},${workflowGeometry.centers[index + 1].y}`} />)}
            {activeWorkflowIndex !== null && activeWorkflowIndex > 0 && workflowGeometry.routes[activeWorkflowIndex] && (
              <path className="bank-fraud-workflow-active-route" d={workflowGeometry.routes[activeWorkflowIndex]} />
            )}
            {activeWorkflowIndex !== null && activeWorkflowIndex > 0 && workflowGeometry.routes[activeWorkflowIndex] && (
              <circle className="bank-fraud-workflow-pulse" r="4" aria-hidden="true">
                <animateMotion key={`workflow-pulse-${activeWorkflowIndex}`} path={workflowGeometry.routes[activeWorkflowIndex]} dur={`${Math.max(1.6, activeWorkflowIndex * 0.58)}s`} repeatCount="indefinite" />
              </circle>
            )}
          </svg>
          <ol className="bank-fraud-workflow">
            {workflow.map((step, index) => <li key={step} tabIndex={0} aria-current={activeWorkflowIndex === index ? "step" : undefined} className={activeWorkflowIndex === index ? "is-active" : ""} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveWorkflowIndex(index) }} onFocus={() => setActiveWorkflowIndex(index)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong>{index < workflow.length - 1 && <ArrowRight aria-hidden="true" />}</li>)}
          </ol>
        </div>
        <p className="bank-fraud-fabric-note">Microsoft Fabric processing was not performed because Fabric processing access was unavailable.</p>
      </section>

      <section className="case-section case-architecture-section bank-fraud-learning-section" aria-labelledby="bank-fraud-learning-title">
        <div className="case-section-heading"><p className="case-kicker">06 / INTERNSHIP TAKEAWAYS</p><h2 id="bank-fraud-learning-title">Practical experience</h2></div>
        <div className="bank-fraud-learnings">
          {learnings.map((learning, index) => <article key={learning}><span>0{index + 1}</span><BarChart3 aria-hidden="true" /><p>{learning}</p></article>)}
        </div>
      </section>

      <footer className="case-footer bank-fraud-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><span>Internship project / Power BI Service publication</span></footer>
    </article>
  )
}

export default BankFraudAnalyticsCaseStudy
