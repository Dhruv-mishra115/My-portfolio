import { useState } from "react"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { projects } from "../../data/projects"
import { TechnologyMark } from "./ProjectCard"
import "./BankMarketingCaseStudy.css"

const project = projects.find((item) => item.id === "marketing-response-prediction")

const stages = [
  { id: "dataset", title: "Dataset", subtitle: "UCI Bank Marketing · 41,188 rows", detail: "The UCI Bank Marketing dataset contains 41,188 records and 20 original predictor columns. The target records whether a customer subscribed to a term deposit; positive responses are the minority class." },
  { id: "processing", title: "Data processing", subtitle: "Chronological split", detail: "Keep observations in chronological order and partition them into training, validation, and a final segment. This preserves the temporal sequence for evaluation." },
  { id: "features", title: "Feature engineering", subtitle: "Impute · encode · scale", detail: "Impute missing numeric and categorical values, standardize numeric inputs, and one-hot encode categories inside the model pipeline." },
  { id: "pipeline", title: "ML pipeline", subtitle: "Random Forest", detail: "Compare Logistic Regression and tree-based candidates, including multiple Random Forest configurations and class-balanced approaches." },
  { id: "model", title: "Trained model", subtitle: "Saved joblib artifact", detail: "Persist the fitted preprocessing and estimator together as a joblib artifact so inference uses the same transformations as training." },
  { id: "fastapi", title: "FastAPI", subtitle: "Validate · predict", detail: "The backend validates request fields, loads the saved pipeline, and returns the predicted class and probability." },
  { id: "react", title: "React frontend", subtitle: "Form · dashboard", detail: "The React application collects customer features and requests predictions from the API; model inference remains on the backend." },
  { id: "result", title: "Prediction result", subtitle: "Class · probability", detail: "The service response supplies the predicted class and probability for presentation in the application." },
]

function resetTilt(card) {
  if (!card) return
  card.dataset.pointerActive = "false"
  card.style.setProperty("--pointer-tilt-x", "0deg")
  card.style.setProperty("--pointer-tilt-y", "0deg")
  card.style.setProperty("--pointer-depth", "0px")
  card.style.setProperty("--pointer-scale", "1")
  card.style.setProperty("--pointer-glow-opacity", "0")
  card.style.setProperty("--pointer-transition", "240ms")
}

function handleTiltMove(event) {
  const card = event.currentTarget
  if (event.pointerType !== "mouse") {
    resetTilt(card)
    return
  }
  const bounds = card.getBoundingClientRect()
  const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
  const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
  card.dataset.pointerActive = "true"
  card.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`)
  card.style.setProperty("--pointer-tilt-x", `${((0.5 - y) * 8).toFixed(2)}deg`)
  card.style.setProperty("--pointer-tilt-y", `${((x - 0.5) * 8).toFixed(2)}deg`)
  card.style.setProperty("--pointer-depth", "4px")
  card.style.setProperty("--pointer-scale", "1.006")
  card.style.setProperty("--pointer-glow-opacity", "1")
  card.style.setProperty("--pointer-transition", "80ms")
}

function Architecture() {
  const [active, setActive] = useState(null)
  const selected = stages.find((stage) => stage.id === active)
  function clearPointer(event) {
    if (event.pointerType === "mouse") setActive(null)
  }
  return (
    <div className="case-architecture" onPointerLeave={clearPointer}>
      <div className="case-flow" role="group" aria-label="Project system architecture">
        {stages.map((stage, index) => (
          <div className="case-flow-step" key={stage.id}>
            <button
              className={`case-flow-node${active === stage.id ? " is-active" : ""}`}
              data-stage={index + 1}
              type="button"
              aria-pressed={active === stage.id}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(stage.id) }}
              onFocus={() => setActive(stage.id)}
              onBlur={(event) => { if (!event.currentTarget.closest(".case-architecture")?.contains(event.relatedTarget)) setActive(null) }}
              onClick={() => setActive(stage.id)}
            >
              <span className="case-flow-number">0{index + 1}</span>
              <span className="case-flow-title">{stage.title}</span>
              <span className="case-flow-subtitle">{stage.subtitle}</span>
            </button>
            {index < stages.length - 1 && (
              <span className={`case-flow-edge${active === stage.id || active === stages[index + 1].id ? " is-active" : ""}${active === stages[index + 1].id ? " is-incoming" : ""}${active === stage.id ? " is-outgoing" : ""}`} data-edge={index + 1} aria-hidden="true">
                <ArrowRight />{active === stage.id || active === stages[index + 1].id ? <i key={`${active}-${index}`} className="case-flow-particle" /> : null}
              </span>
            )}
          </div>
        ))}
      </div>
      <p className="case-flow-description" aria-live="polite">{selected ? <><strong>{selected.title}</strong>{selected.detail}</> : <span>Hover over, focus, or tap a component to read what it does.</span>}</p>
      <p className="case-figure-caption">Directional links describe the application flow; they do not imply that every stage runs synchronously for each prediction.</p>
    </div>
  )
}

function ScreenshotItem({ image, index }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="case-screenshot-card">
      <div className="case-screenshot-frame">
        {failed
          ? <div className="case-screenshot-error" role="alert">Screenshot could not be loaded: {image.src}</div>
          : <img src={image.src} alt={image.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />}
      </div>
      <figcaption><span className="case-screenshot-number">0{index + 1} / APP SCREENSHOT</span><strong>{image.title}</strong><span>{image.description}</span></figcaption>
    </figure>
  )
}

const screenshots = [
  { src: "/images/projects/bank-marketing-prediction/bank-marketing-overview.png", title: "Dashboard overview", description: "Landing dashboard for exploring the response prediction application.", alt: "Bank marketing response prediction dashboard overview." },
  { src: "/images/projects/bank-marketing-prediction/bank-marketing-prediction-form.png", title: "Customer prediction form", description: "Customer and campaign fields entered before requesting a prediction.", alt: "Prediction form in the deployed bank marketing application." },
  { src: "/images/projects/bank-marketing-prediction/bank-marketing-prediction-result.png", title: "Actual prediction result", description: "The application result view with predicted class and probability.", alt: "Prediction result displayed by the deployed application." },
  { src: "/images/projects/bank-marketing-prediction/bank-marketing-model-performance.png", title: "Model performance", description: "The model evaluation and performance dashboard.", alt: "Model performance dashboard in the application." },
  { src: "/images/projects/bank-marketing-prediction/bank-marketing-dataset-insights.png", title: "Dataset insights", description: "Dataset exploration and response distribution insights.", alt: "Dataset insights view in the deployed application." },
]

const learnings = [
  "Chronological validation matters when the order of observations reflects real-world campaign conditions.",
  "Average Precision provides a more informative comparison when positive outcomes are relatively rare.",
  "A strong ranking metric does not automatically produce useful precision at the chosen decision threshold.",
]

const futureImprovements = [
  "Investigate class-weighting and resampling strategies.",
  "Improve model discrimination and probability calibration.",
  "Select an operating threshold against explicit precision and recall requirements.",
  "Strengthen evaluation using more robust validation or external data.",
  "Reassess model readiness before considering any real-world targeting use.",
]

function BankMarketingCaseStudy() {
  if (!project) return null
  return (
    <article className="case-study" aria-labelledby="case-title">
      <header className="case-hero">
        <a className="case-back-link" href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a>
        <div className="case-hero-grid">
          <div className="case-hero-copy">
            <p className="case-eyebrow"><span>PROJECT / 01</span><span>ML / AI</span></p>
            <h1 id="case-title">Bank Marketing <span>Response Prediction</span></h1>
            <p className="case-lede">An end-to-end classification application that estimates whether a customer will subscribe to a bank term deposit, with a scikit-learn pipeline, FastAPI service, and React dashboard.</p>
            <div className="case-hero-actions">
              <a className="case-action-primary" href={project.liveDemoUrl} target="_blank" rel="noreferrer">Open live demo <ExternalLink aria-hidden="true" /></a>
              <a className="case-action-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><TechnologyMark name="GitHub" /> GitHub repository <ExternalLink aria-hidden="true" /></a>
            </div>
            <div className="case-status"><span /> Deployed demo <small>Render API · Vercel interface</small></div>
            <ul className="case-technologies" aria-label="Project technologies">
              {project.technologies.map((technology) => <li key={technology}><TechnologyMark name={technology} /><span>{technology}</span></li>)}
            </ul>
          </div>
          <figure className="case-cover">
            <img src={project.coverImage} alt={project.coverImageAlt} />
            <figcaption>Project cover artwork</figcaption>
          </figure>
        </div>
      </header>

      <section className="case-section case-overview" aria-labelledby="case-problem-title">
        <div className="case-section-heading"><p className="case-kicker">01 / CONTEXT</p><h2 id="case-problem-title">Problem &amp; objective</h2></div>
        <div className="case-prose"><p>Bank marketing campaigns contact customers to offer term deposits. For each customer, the application estimates the campaign response: whether the customer subscribes. The target is a yes/no outcome, so this is a binary classification task.</p><p>The project goal was to build an end-to-end ML application: prepare campaign data, compare classification models, expose predictions through an API, and make the result accessible in a React interface. This is a demonstration project; it does not establish changes to real campaign conversion.</p></div>
      </section>

      <section className="case-section case-architecture-section" aria-labelledby="case-architecture-title">
        <div className="case-section-heading"><p className="case-kicker">02 / SYSTEM</p><h2 id="case-architecture-title">System Architecture</h2></div>
        <Architecture />
      </section>

      <section className="case-section" aria-labelledby="case-implementation-title">
        <div className="case-section-heading"><p className="case-kicker">03 / BUILD</p><h2 id="case-implementation-title">Implementation</h2></div>
        <div className="case-implementation-scroll" role="region" aria-label="Implementation stages, scroll to view all eight" tabIndex="0">
        <ol className="case-implementation-list">
          <li><span>01</span><div><h3>Define the business problem</h3><p>Predict whether a customer subscribes to a bank term deposit using only information available before the current marketing call. The prediction target is the binary subscription outcome.</p></div></li>
          <li><span>02</span><div><h3>Understand the dataset</h3><p>Use the UCI Bank Marketing dataset: 41,188 records and 20 original predictor columns. Subscription is a binary target, with positive responses forming the minority class.</p></div></li>
          <li><span>03</span><div><h3>Prevent data leakage</h3><p>Exclude <code>duration</code> because it is only known after the call. Exclude <code>campaign</code> under the project's strict pre-call prediction policy.</p></div></li>
          <li><span>04</span><div><h3>Preserve chronological order</h3><p>Split the ordered observations into 64% training, 16% validation, and a 20% final segment. This is a chronological split, not a random split.</p></div></li>
          <li><span>05</span><div><h3>Prepare features inside the pipeline</h3><p>Impute and standardize numerical features, and most-frequent impute and one-hot encode categorical features. Fit preprocessing within the training pipeline to avoid information leakage.</p></div></li>
          <li><span>06</span><div><h3>Compare classification models</h3><p>Compare a Logistic Regression baseline, Decision Tree, and multiple Random Forest configurations, including class-balanced approaches such as Balanced Random Forest.</p></div></li>
          <li><span>07</span><div><h3>Evaluate the operating threshold</h3><p>Review Average Precision, ROC-AUC, precision, recall, and threshold trade-offs. The requested validation precision floor was 50%; no tested candidate achieved it.</p></div></li>
          <li><span>08</span><div><h3>Build and serve predictions</h3><p>Save the fitted preprocessing and model pipeline as a joblib artifact, expose inference through FastAPI, and connect the API to the React dashboard. Prediction runs in the backend; the browser does not recreate model logic.</p></div></li>
        </ol>
        </div>
      </section>

      <section className="case-section" aria-labelledby="case-results-title">
        <div className="case-section-heading"><p className="case-kicker">04 / EVIDENCE</p><h2 id="case-results-title">Results &amp; Limitations</h2></div>
        <div className="case-results-layout">
          <div className="case-metrics" aria-label="Validation findings">
            <div className="case-metric-card" onPointerMove={handleTiltMove} onPointerLeave={(event) => resetTilt(event.currentTarget)}><strong>0.1572</strong><span>Best validation Average Precision<br />Balanced Random Forest</span></div>
            <div className="case-metric-card" onPointerMove={handleTiltMove} onPointerLeave={(event) => resetTilt(event.currentTarget)}><strong>0.6000</strong><span>Best validation ROC-AUC<br />Unweighted Random Forest</span></div>
            <div className="case-metric-card" onPointerMove={handleTiltMove} onPointerLeave={(event) => resetTilt(event.currentTarget)}><strong>{"\u2248"}18.3%</strong><span>Maximum validation precision<br />shown in the dashboard</span></div>
          </div>
          <div className="case-prose"><p>Balanced Random Forest achieved the best validation Average Precision (0.1572). Unweighted Random Forest achieved the best validation ROC-AUC (0.6000); these are different candidates. The maximum validation precision shown in the dashboard is approximately 18.3%, below the requested 50% precision floor. No tested candidate met that requirement.</p><p>The deployed application is an experimental demonstration, is not approved for real customer targeting, and is not production-ready. A final-segment diagnostic was previously exposed, so that segment cannot be treated as an untouched final test estimate.</p></div>
        </div>
      </section>

      <section className="case-section case-gallery-section" aria-labelledby="case-gallery-title">
        <div className="case-section-heading"><p className="case-kicker">05 / PRODUCT</p><h2 id="case-gallery-title">Application Screenshots</h2></div>
        <p className="case-gallery-intro">Screenshots from the deployed application, shown in the order visitors encounter the analysis and prediction workflow.</p>
        <div className="case-screenshot-grid">
          {screenshots.map((image, index) => <ScreenshotItem key={image.src} image={image} index={index} />)}
        </div>
      </section>

      <section className="case-section case-lessons" aria-labelledby="case-lessons-title">
        <div className="case-section-heading"><p className="case-kicker">06 / REFLECTION</p><h2 id="case-lessons-title">Learning &amp; Future Scope</h2></div>
        <div className="case-reflection-grid">
          <section className="case-reflection-card" aria-labelledby="case-learning-title" onPointerMove={handleTiltMove} onPointerLeave={(event) => resetTilt(event.currentTarget)}>
            <p className="case-card-kicker">COMPLETED WORK / TAKEAWAYS</p><h3 id="case-learning-title">Key Learnings</h3>
            <ul className="case-learning-list">{learnings.map((learning) => <li key={learning}><q>{learning}</q></li>)}</ul>
          </section>
          <section className="case-reflection-card" aria-labelledby="case-future-title" onPointerMove={handleTiltMove} onPointerLeave={(event) => resetTilt(event.currentTarget)}>
            <p className="case-card-kicker">PROPOSED / NOT YET IMPLEMENTED</p><h3 id="case-future-title">Future Scope</h3>
            <ul className="case-future-list">{futureImprovements.map((improvement) => <li key={improvement}>{improvement}</li>)}</ul>
          </section>
        </div>
      </section>
      <footer className="case-footer"><a href="/#projects"><ArrowLeft aria-hidden="true" /> Back to Projects</a><a href={project.githubUrl} target="_blank" rel="noreferrer">View source <ExternalLink aria-hidden="true" /></a></footer>
    </article>
  )
}

export default BankMarketingCaseStudy
