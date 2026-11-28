export const technicalFocusCategories = [
  {
    id: "software",
    number: "01",
    title: "Software Engineering",
    label: "APPLICATION DEVELOPMENT",
    icon: "code",
    description: "Building web applications, backend services and desktop tools across different technology stacks.",
    technologyGroups: [
      { label: "Practical development", items: ["Python", "Flask", "HTML", "CSS", "FastAPI"] },
      { label: "Working familiarity", items: ["JavaScript", "React", "Vite"] },
      { label: "Project exposure", items: ["ASP.NET Core", "SQLite", "PostgreSQL"] },
      { label: "Version control", items: ["Git", "GitHub"] },
    ],
    evidenceLabel: "APPLICATIONS & TOOLS",
    experienceType: "Web, API and desktop development",
    evidence: [
      { title: "Football Player Showcase Platform", description: "Flask and SQLite web application", icon: "code" },
      { title: "Sales Management System", description: "React frontend with ASP.NET Core Web API", icon: "layers" },
      { title: "Smart File Organizer", description: "Python desktop, CLI and folder-monitoring tool", icon: "folder", href: "https://github.com/Dhruv-mishra115/smart-file-organizer" },
    ],
  },
  {
    id: "data",
    number: "02",
    title: "Data & Analytics",
    label: "DATA PROCESSING & VISUALIZATION",
    icon: "chart",
    description: "Working with data manipulation, analysis, visualization and database queries.",
    technologies: ["Pandas", "NumPy", "Matplotlib", "SQL", "Power BI"],
    evidenceLabel: "RELATED WORK",
    experienceType: "Analytics with demonstration data",
    evidence: [
      { title: "Bank Fraud Analytics", description: "Power BI dashboard using demonstration data", icon: "chart" },
    ],
  },
  {
    id: "machine-learning",
    number: "03",
    title: "Machine Learning & AI",
    label: "MODELING & EVALUATION",
    icon: "brain",
    description: "Developing, evaluating and deploying machine learning models through practical projects.",
    technologies: ["Scikit-learn", "Logistic Regression", "Random Forest", "Classification", "Model Evaluation", "FastAPI Model Deployment"],
    evidenceLabel: "FEATURED PROJECT",
    experienceType: "Deployed project · evaluation-focused",
    evidence: [
      { title: "Bank Marketing Response Prediction", description: "Trained Scikit-learn model with a FastAPI backend and React interface", icon: "chart", href: "https://bank-marketing-response-prediction.vercel.app/", secondaryHref: "https://github.com/Dhruv-mishra115/bank-marketing-response-prediction" },
    ],
  },
  {
    id: "agents",
    number: "04",
    title: "AI Agents & Automation",
    label: "CONVERSATIONAL AI SYSTEMS",
    icon: "workflow",
    description: "Building conversational AI systems with memory capabilities and developing project-data summarization agents.",
    technologies: ["Personal AI Agent", "Session Context", "Persistent Memory", "Gemini", "Ollama", "Copilot Studio"],
    evidenceLabel: "SEPARATE AGENT WORK",
    experienceType: "Personal project and internship prototype",
    evidence: [
      { title: "Personal AI Agent — In Development", description: "Conversational responses, in-session context and persistent memory", icon: "workflow" },
      { title: "Project Data Summarization Agent — Copilot Studio", description: "Separate project-data summarization agent, built and tested", icon: "layers" },
    ],
  },
  {
    id: "power-platform",
    number: "05",
    title: "Microsoft Power Platform",
    label: "BUSINESS APPLICATIONS & AUTOMATION",
    icon: "layers",
    description: "Developing and publishing business applications and workflow automation solutions during internship work.",
    technologies: ["Power Apps Canvas", "Model-driven Apps", "Power Automate", "Dataverse", "Power Fx", "AI Builder"],
    evidenceLabel: "INTERNSHIP WORK",
    experienceType: "Built and published in Power Platform",
    evidence: [
      { title: "Sales Management System (Power Platform)", description: "Canvas and model-driven apps with Dataverse and workflow automation", icon: "layers" },
      { title: "Published internship applications", description: "Business applications developed and published within Power Platform", icon: "workflow" },
    ],
  },
]

export function wrapFocusIndex(index, length = technicalFocusCategories.length) {
  return ((index % length) + length) % length
}

export function getFocusWindow(index, categories = technicalFocusCategories) {
  const wrap = (value) => wrapFocusIndex(value, categories.length)
  return [categories[wrap(index - 1)], categories[wrap(index)], categories[wrap(index + 1)]]
}

export const environmentGroups = [
  { label: "Development", items: ["VS Code", "Git", "GitHub", "Codex"] },
  { label: "AI Tools", items: ["ChatGPT", "Claude", "Gemini", "Ollama"] },
  { label: "Design & Prototyping", items: ["Lovable", "Figma (Basic)"] },
  { label: "Currently Learning", items: ["Docker"] },
]
