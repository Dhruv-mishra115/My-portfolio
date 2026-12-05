import { useReducedMotion } from "motion/react"
import { resetPointerTilt, updatePointerTilt } from "../../utils/pointerTilt"
import "./Contact.css"

const contactEmail = "dhruvmishra.19611@gmail.com"

const contactLinks = [
  {
    label: "GitHub",
    detail: "Explore my code and repositories",
    href: "https://github.com/Dhruv-mishra115",
    external: true,
  },
  {
    label: "LinkedIn",
    detail: "Connect with me professionally",
    href: "https://www.linkedin.com/in/dhruv-mishradhruv-mishra117/",
    external: true,
  },
]

const contactCards = [
  ...contactLinks,
  {
    label: "Email",
    detail: "Send me an email",
    address: contactEmail,
    href: `mailto:${contactEmail}`,
    external: false,
  },
]

const contactCardPointerEffect = { maxTilt: 0, depth: 0, scale: 1.015, transition: 150 }

function Contact() {
  const currentYear = new Date().getFullYear()
  const reduceMotion = useReducedMotion()

  function handleContactPointerMove(event) {
    const card = event.currentTarget
    if (reduceMotion || event.pointerType !== "mouse") {
      resetPointerTilt(card, 250)
      return
    }
    updatePointerTilt(card, event.clientX, event.clientY, contactCardPointerEffect)
  }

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
          <a className="contact-cta" href={`mailto:${contactEmail}`}>
            GET IN TOUCH <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className="contact-links" aria-label="Contact methods and profiles">
          {contactCards.map((link) => (
            <a
              className="contact-link"
              href={link.href}
              key={link.label}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onPointerMove={handleContactPointerMove}
              onPointerLeave={(event) => resetPointerTilt(event.currentTarget, 250)}
              aria-label={link.address
                ? `${link.label}: ${link.detail} at ${link.address}`
                : `${link.label}: ${link.detail} (opens in a new tab)`}
            >
              <span className="contact-link-copy">
                <strong>{link.label}</strong>
                <span>{link.detail}</span>
                {link.address && <span className="contact-link-address">{link.address}</span>}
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
              <li><a href="#technical-focus">Technical Focus</a></li>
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
