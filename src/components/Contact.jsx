import { PORTFOLIO_CONFIG, PROFILE } from "../data/portfolioData";

export default function Contact({ onNotify }) {
  const email = PORTFOLIO_CONFIG.email.trim();
  const linkedin = PORTFOLIO_CONFIG.linkedinUrl.trim();
  const github = PORTFOLIO_CONFIG.githubUrl.trim();

  const handleMissingLink = (e, label) => {
    e.preventDefault();
    onNotify(`Add your ${label} in src/data/portfolioData.js (PORTFOLIO_CONFIG).`);
  };

  return (
    <section id="contact" className="section container">
      <div className="contact-banner card">
        <div className="contact-copy">
          <span className="section-eyebrow">05 / Connect</span>
          <h2>Ready to contribute in an interview &amp; team setting.</h2>
          <p>
            Looking for internships, junior React/front-end roles, or project collaborations where I can apply my
            Computer Science foundation, IITM Data Science training, and client project experience.
          </p>
        </div>

        <div className="contact-details">
          <div className="contact-row">
            <span className="contact-label">Candidate</span>
            <span className="contact-value">{PROFILE.name}</span>
          </div>

          <div className="contact-row">
            <span className="contact-label">Location</span>
            <span className="contact-value">{PROFILE.location}</span>
          </div>

          <div className="contact-row">
            <span className="contact-label">Email</span>
            {email ? (
              <a className="contact-value link-editable" href={`mailto:${email}`}>
                {email}
              </a>
            ) : (
              <a
                className="contact-value link-editable"
                href="#email"
                onClick={(e) => handleMissingLink(e, "email address")}
              >
                gopikashree@example.com <small>(update in portfolioData.js)</small>
              </a>
            )}
          </div>

          <div className="contact-row">
            <span className="contact-label">LinkedIn / GitHub</span>
            <span className="contact-value">
              <a
                href={linkedin || "#linkedin"}
                target={linkedin ? "_blank" : undefined}
                rel={linkedin ? "noopener noreferrer" : undefined}
                onClick={linkedin ? undefined : (e) => handleMissingLink(e, "LinkedIn URL")}
              >
                LinkedIn
              </a>
              {" · "}
              <a
                href={github || "#github"}
                target={github ? "_blank" : undefined}
                rel={github ? "noopener noreferrer" : undefined}
                onClick={github ? undefined : (e) => handleMissingLink(e, "GitHub URL")}
              >
                GitHub
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

