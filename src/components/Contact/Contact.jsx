import "./Contact.css"

const contactLinks = [
  {
    label: "GitHub",
    detail: "Explore my code and repositories",
    href: "https://github.com/Dhruv-mishra115",
  },
  {
    label: "LinkedIn",
    detail: "Connect with me professionally",
    href: "https://www.linkedin.com/in/dhruv-mishradhruv-mishra117/",
  },
]

function Contact() {
  const currentYear = new Date().getFullYear()

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-content">
        <div className="contact-copy">
          <p className="eyebrow">CONTACT <span>/</span> OPEN TO CONNECT</p>
          <h2 id="contact-title">LET'S CONNECT<span className="red-dot">.</span></h2>
          <p className="contact-intro">
            I’m an AI &amp; Data Science graduate interested in practical software, data and AI.
            Recruiters, developers and collaborators are welcome to get in touch.
          </p>
          <a className="contact-cta" href="mailto:dhruvmishra.19611@gmail.com">
            GET IN TOUCH <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className="contact-links" aria-label="Contact profiles">
          {contactLinks.map((link) => (
            <a
              className="contact-link"
              href={link.href}
              key={link.label}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label}: ${link.detail} (opens in a new tab)`}
            >
              <span className="contact-link-copy">
                <strong>{link.label}</strong>
                <span>{link.detail}</span>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="#top" aria-label="DM Portfolio, back to home">
            DM<span>.</span>
          </a>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <ul>
              <li><a href="#top">Home</a></li>
              <li><a href="#engineering-core">Engineering Core</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#technical-arsenal">Technical Arsenal</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <div className="footer-social" aria-label="Social profiles">
            {contactLinks.map((link) => (
              <a
                href={link.href}
                key={link.label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} profile (opens in a new tab)`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-meta">
          <span>BASED IN INDIA</span>
          <span>© {currentYear} DM Portfolio</span>
          <a href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </section>
  )
}

export default Contact
