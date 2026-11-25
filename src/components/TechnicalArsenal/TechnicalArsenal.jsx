import { useMemo, useState } from "react"
import { skillCategories } from "../../data/skills"
import "./TechnicalArsenal.css"

function TechnicalArsenal() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const visibleCategories = useMemo(
    () => selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((category) => category.id === selectedCategory),
    [selectedCategory],
  )

  const visibleSkillCount = visibleCategories.reduce(
    (total, category) => total + category.skills.length,
    0,
  )

  return (
    <section className="arsenal-section" id="technical-arsenal" aria-labelledby="arsenal-title">
      <div className="arsenal-heading">
        <p className="eyebrow">CAPABILITIES <span>/</span> TECHNICAL TOOLKIT</p>
        <h2 id="arsenal-title">TECHNICAL <span className="outline-text">ARSENAL</span><span className="red-dot">.</span></h2>
        <p className="arsenal-intro">
          Technologies and areas of experience across software development, data and AI.
        </p>
      </div>

      <div className="arsenal-filters" role="group" aria-label="Filter skills by category">
        <button
          type="button"
          className="arsenal-filter"
          aria-pressed={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </button>
        {skillCategories.map((category) => (
          <button
            type="button"
            className="arsenal-filter"
            key={category.id}
            aria-pressed={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.title}
          </button>
        ))}
      </div>

      <p className="arsenal-announcement" aria-live="polite" aria-atomic="true">
        Showing {visibleSkillCount} skills in {selectedCategory === "all"
          ? "all categories"
          : skillCategories.find((category) => category.id === selectedCategory)?.title}
      </p>

      <div className="arsenal-grid">
        {visibleCategories.map((category) => (
          <article className="arsenal-category" key={category.id} aria-labelledby={`arsenal-category-${category.id}`}>
            <div className="arsenal-category-heading">
              <span className="arsenal-category-indicator" aria-hidden="true" />
              <h3 id={`arsenal-category-${category.id}`}>{category.title}</h3>
              <span className="arsenal-category-count" aria-label={`${category.skills.length} skills`}>
                {String(category.skills.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="arsenal-skills">
              {category.skills.map((skill) => (
                <li className="arsenal-skill" key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TechnicalArsenal
