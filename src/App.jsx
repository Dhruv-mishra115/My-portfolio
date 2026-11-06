import EngineeringCore from "./components/EngineeringCore/EngineeringCore"
import './App.css'


function App() {
  return (
    <main id="top">
      <nav className="navbar">
        <a href="#top" className="brand">
          DM<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#top">Home</a>
          <a href="https://github.com/Dhruv-mishra115" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/in/dhruv-mishradhruv-mishra117/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

        <a className="nav-contact" href="mailto:dhruvmishra.19611@gmail.com">
          Let's talk <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <div className="hero-topline">
          <span>PORTFOLIO — 2026</span>
          <span className="availability">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </span>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow">
              AI & DATA SCIENCE GRADUATE <span> / </span> DEVELOPER
            </p>

            <h1>
              BUILDING
              <br />
              <span className="outline-text">DIGITAL</span>
              <br />
              SYSTEMS<span className="red-dot">.</span>
            </h1>

            <div className="hero-bottom">
              <p className="hero-description">
                I build practical software, explore intelligent systems,
                and turn ideas into working applications.
              </p>

              <div className="hero-actions">
                <a href="https://github.com/Dhruv-mishra115" target="_blank" rel="noreferrer" className="primary-button">
                  EXPLORE MY WORK <span>↗</span>
                </a>

                <a href="mailto:dhruvmishra.19611@gmail.com" className="text-button">
                  GET IN TOUCH ↗
                </a>
              </div>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>
            <div className="art-core">
              <span>DM</span>
            </div>
            <div className="art-cross cross-one"></div>
            <div className="art-cross cross-two"></div>
            <span className="art-index">01 / 07</span>
            <span className="art-caption">ENGINEERING<br />MEETS CREATIVITY</span>
          </div>
        </div>

        <div className="hero-footer">
          <span>BASED IN INDIA</span>
          <span>SOFTWARE · DATA · AI</span>
          <a href="#top">SCROLL TO EXPLORE ↑</a>
        </div>
      </section>
    </main>
  )
}

export default App