import { ExternalLink } from "lucide-react";
import { PORTFOLIO_CONFIG, PROJECTS } from "../data/portfolioData";

function ProjectPreview({ type }) {
  if (type === "luxe") {
    return (
      <div className="project-preview preview-luxe" aria-hidden="true">
        <div className="browser-bar">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="url-pill">luxethread.studio</span>
        </div>
        <div className="luxe-mockup">
          <div className="luxe-badge">BESPOKE TAILORING</div>
          <div className="luxe-headline">
            Crafted Fit.
            <br />
            Timeless Silhouette.
          </div>
          <div className="luxe-cards-row">
            <div className="mini-box">
              <span className="mini-label">Custom Suits</span>
              <span className="mini-sub">Tailored Measure</span>
            </div>
            <div className="mini-box">
              <span className="mini-label">Bridal &amp; Ethnic</span>
              <span className="mini-sub">Precision Stitch</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview preview-flowers" aria-hidden="true">
      <div className="browser-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="url-pill">prarthana-flowers // usa-orders</span>
      </div>
      <div className="flowers-mockup">
        <div className="flowers-header">
          <span>Order Queue &bull; USA</span>
          <span className="status-chip">Active Workflow</span>
        </div>
        <div className="order-rows">
          <div className="order-row">
            <span className="ord-id">#PF-204</span>
            <span className="ord-item">Jasmine Garland Set</span>
            <span className="ord-state state-prep">Preparing</span>
          </div>
          <div className="order-row">
            <span className="ord-id">#PF-205</span>
            <span className="ord-item">Temple Pooja Box</span>
            <span className="ord-state state-ready">Dispatched</span>
          </div>
          <div className="order-row">
            <span className="ord-id">#PF-206</span>
            <span className="ord-item">Festive Floral Pack</span>
            <span className="ord-state state-new">Scheduled</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onSelectCaseStudy, onNotify }) {
  const luxeUrl = PORTFOLIO_CONFIG.luxeThreadPublishUrl.trim();

  return (
    <section id="projects" className="section container">
      <div className="section-header">
        <span className="section-eyebrow">02 / Featured Client Work</span>
        <h2 className="section-title">Projects &amp; Case Studies</h2>
        <p className="section-desc">
          Real-world client engagements demonstrating UI design, web presentation, and operational system thinking.
        </p>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <article key={project.id} className="project-card card">
            <ProjectPreview type={project.previewType} />

            <div className="project-body">
              <div className="project-meta">
                <span className={`badge badge-${project.badgeVariant}`}>{project.badge}</span>
                <span className="project-scope">{project.scope}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>

              <ul className="project-tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="project-actions">
                <button
                  className="btn btn-primary btn-sm"
                  type="button"
                  onClick={() => onSelectCaseStudy(project)}
                >
                  View Case Study
                </button>

                {project.id === "luxe-thread" ? (
                  luxeUrl ? (
                    <a
                      href={luxeUrl}
                      className="btn btn-outline btn-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() =>
                        onNotify(
                          "Luxe Thread publish link is ready to connect — paste it in src/data/portfolioData.js (PORTFOLIO_CONFIG.luxeThreadPublishUrl)."
                        )
                      }
                    >
                      <span>Add Publish Link</span>
                      <ExternalLink size={14} />
                    </button>
                  )
                ) : (
                  <span className="status-note">In Active Development</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

