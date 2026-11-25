import { internship } from "../../data/experience"
import { projects } from "../../data/projects"
import { skillCategories } from "../../data/skills"
import "./Resume.css"

const careerInterests = ["Machine Learning", "Data Science", "AI Engineering"]

function Resume() {
  return (
    <main className="resume-page">
      <header className="resume-header">
        <a className="resume-brand" href="/#top" aria-label="DM Portfolio, return home">DM<span>.</span></a>
        <a className="resume-back-link" href="/#top">Back to portfolio <span aria-hidden="true">↗</span></a>
      </header>

      <article className="resume-content" aria-labelledby="resume-title">
        <div className="resume-eyebrow">PERSONAL PROFILE <span>/</span> ENGINEERING</div>
        <h1 id="resume-title">Dhruv <span>Mishra</span></h1>
        <p className="resume-role">AI &amp; Data Science Graduate <span>/</span> Developer</p>
        <p className="resume-intro">
          An AI &amp; Data Science graduate focused on building practical software and data-driven applications,
          with development experience across Python, web technologies, databases and Microsoft Power Platform.
        </p>

        <section className="resume-section" aria-labelledby="resume-education">
          <h2 id="resume-education">Education</h2>
          <div className="resume-entry">
            <h3>B.Tech in Artificial Intelligence &amp; Data Science</h3>
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-experience">
          <h2 id="resume-experience">Experience</h2>
          <div className="resume-entry">
            <div className="resume-entry-heading">
              <h3>{internship.position}</h3>
              <span>{internship.arrangement}</span>
            </div>
            <p className="resume-company">{internship.company}</p>
            <p className="resume-muted">{internship.startDate} – Present</p>
            <p>Professional focus: {internship.focus.join(", ")}.</p>
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-skills">
          <h2 id="resume-skills">Technical skills</h2>
          <div className="resume-skill-groups">
            {skillCategories.map((category) => (
              <div className="resume-skill-group" key={category.id}>
                <h3>{category.title}</h3>
                <ul>
                  {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-projects">
          <h2 id="resume-projects">Selected projects</h2>
          <div className="resume-project-list">
            {projects.map((project) => (
              <article className="resume-entry resume-project" key={project.id}>
                <div className="resume-entry-heading">
                  <h3>{project.title}</h3>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on GitHub (opens in a new tab)`}>
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <p>{project.description}</p>
                <p className="resume-muted">{project.technologies.join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-interests">
          <h2 id="resume-interests">Career interests</h2>
          <ul className="resume-interest-list">
            {careerInterests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </section>

        <footer className="resume-footer">
          <a href="/#top">Return to the portfolio <span aria-hidden="true">↑</span></a>
          <span>DM. <span aria-hidden="true">/</span> India</span>
        </footer>
      </article>
    </main>
  )
}

export default Resume
