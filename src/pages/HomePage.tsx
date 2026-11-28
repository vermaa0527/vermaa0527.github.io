import {
  ArrowUpRight,
  Binary,
  CircuitBoard,
  Cpu,
  Gauge,
  Radio,
  Zap,
} from "lucide-react"
import { useEffect } from "react"
import { Link } from "react-router-dom"

const interests = [
  {
    icon: Cpu,
    title: "Embedded systems",
    text: "Microcontrollers, firmware, and the sensors that tie software to physical hardware.",
  },
  {
    icon: CircuitBoard,
    title: "Circuit design",
    text: "Analog and digital circuits, from a schematic through to a board that can be built.",
  },
  {
    icon: Radio,
    title: "Signals and systems",
    text: "How information moves through hardware, and how those signals are shaped and read.",
  },
  {
    icon: Binary,
    title: "Computer architecture",
    text: "Processors, memory, and the boundary where software meets the machine.",
  },
  {
    icon: Gauge,
    title: "Controls",
    text: "Feedback and stability in systems that have to respond to the physical world.",
  },
  {
    icon: Zap,
    title: "Power electronics",
    text: "Energy conversion and the circuits that deliver power where a design needs it.",
  },
]

export function HomePage() {
  useEffect(() => {
    document.title = "Aaryan Verma · Electrical and Computer Engineering"
  }, [])

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Aspiring ECE student
          </p>
          <h1 id="hero-title">Aaryan Verma</h1>
          <p className="lede">
            Electrical and computer engineering, approached from the circuit up. This
            site will hold projects, research notes, a journal, and a gallery as that
            work is ready to share.
          </p>
          <div className="hero-actions">
            <a className="button" href="#featured">
              Featured project
            </a>
            <a className="button button-ghost" href="#interests">
              Engineering interests
            </a>
          </div>
        </div>

        <div className="schematic" aria-hidden="true">
          <div className="schematic-label">
            <span>REF</span>
            <span>ECE-HOME</span>
          </div>
          <svg viewBox="0 0 360 240">
            <g fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M28 48 H120 V96 H200" />
              <path d="M200 96 H280 V48 H332" />
              <path d="M48 168 H140 V120 H200" />
              <path d="M200 144 V192 H300" />
              <rect x="168" y="78" width="64" height="84" rx="2" />
            </g>
            <g fill="currentColor">
              <circle cx="28" cy="48" r="4" />
              <circle cx="120" cy="96" r="3.5" />
              <circle cx="280" cy="48" r="3.5" />
              <circle cx="332" cy="48" r="4" />
              <circle cx="48" cy="168" r="4" />
              <circle cx="140" cy="120" r="3.5" />
              <circle cx="300" cy="192" r="4" />
            </g>
            <text x="180" y="126" textAnchor="middle" fill="currentColor" fontSize="13">
              ECE
            </text>
          </svg>
          <p className="schematic-caption">Signal path · study board</p>
        </div>
      </section>

      <section id="featured" className="section" aria-labelledby="featured-title">
        <div className="section-heading">
          <p className="eyebrow">01 — Spotlight</p>
          <h2 id="featured-title">Featured project</h2>
        </div>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            <CircuitBoard />
          </div>
          <div className="feature-body">
            <p className="status">Not yet published</p>
            <h3>A first project will be featured here</h3>
            <p>
              This card is reserved for one piece of engineering work. Nothing has been
              added yet, so there is no build, result, or write-up to show.
            </p>
            <Link className="text-link" to="/projects">
              Projects
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      <section id="interests" className="section" aria-labelledby="interests-title">
        <div className="section-heading">
          <p className="eyebrow">02 — Focus</p>
          <h2 id="interests-title">Engineering interests</h2>
          <p className="section-note">
            Areas of study and curiosity while coursework and projects are still taking
            shape.
          </p>
        </div>
        <ul className="interest-grid">
          {interests.map((interest) => {
            const Icon = interest.icon
            return (
              <li key={interest.title} className="interest-card">
                <Icon aria-hidden="true" />
                <h3>{interest.title}</h3>
                <p>{interest.text}</p>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
