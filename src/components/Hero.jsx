import { ArrowRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { AsciiArtDemo } from "./AsciiArtDemo";

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-content">
        <div className="status-pill">
          <span className="pulse-dot" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </div>

        <h1 className="hero-title">
          Designing &amp; building <span className="serif-accent">client-ready</span> digital products.
        </h1>

        <p className="hero-subtitle">
          I&apos;m <strong>{PROFILE.name}</strong> — a 3rd-year <strong>B.Sc. Computer Science</strong> undergraduate at
          Nachiappa Swamigal Arts and Science College, Koviloor, and a <strong>B.S. in Data Science</strong>{" "}
          (Foundational Level) student at <strong>IIT Madras</strong>. I bridge clean UI design, React web
          development, and structured workflows for real-world clients.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            <span>Explore Client Projects</span>
            <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Interview &amp; Contact Info
          </a>
        </div>

        <div className="hero-highlights">
          <div className="highlight-item">
            <span className="highlight-label">Primary Degree</span>
            <span className="highlight-value">{PROFILE.primaryDegree}</span>
          </div>
          <div className="highlight-divider" aria-hidden="true" />
          <div className="highlight-item">
            <span className="highlight-label">Dual Program</span>
            <span className="highlight-value">{PROFILE.dualProgram}</span>
          </div>
          <div className="highlight-divider" aria-hidden="true" />
          <div className="highlight-item">
            <span className="highlight-label">Client Experience</span>
            <span className="highlight-value">{PROFILE.clientFocus}</span>
          </div>
        </div>
      </div>

      <div className="hero-showcase">
        <div className="ascii-frame">
          <AsciiArtDemo />
        </div>

        <aside className="hero-card" aria-label="Candidate Quick Profile">
          <div className="profile-card-header">
            <div className="avatar-monogram" aria-hidden="true">
              {PROFILE.initials}
            </div>
            <div>
              <h2 className="profile-name">{PROFILE.name}</h2>
              <p className="profile-role">{PROFILE.role}</p>
            </div>
          </div>

          <div className="profile-divider" />

          <ul className="profile-facts">
            {PROFILE.quickFacts.map((fact) => (
              <li key={fact.key}>
                <span className="fact-key">{fact.key}</span>
                <span className="fact-val">{fact.value}</span>
              </li>
            ))}
          </ul>

          <div className="profile-card-footer">
            <span className="mono-tag">INTERVIEW PORTFOLIO // 2026</span>
            <a href="#projects" className="inline-link">
              See case studies &rarr;
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
