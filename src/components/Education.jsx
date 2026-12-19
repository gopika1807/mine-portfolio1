import { EDUCATION } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section container">
      <div className="section-header">
        <span className="section-eyebrow">03 / Academic Foundation</span>
        <h2 className="section-title">Education</h2>
      </div>

      <div className="timeline">
        {EDUCATION.map((item) => (
          <article key={item.degree} className="timeline-item card">
            <div className="timeline-marker" aria-hidden="true" />
            <div className="timeline-content">
              <div className="timeline-top">
                <span className="badge badge-edu">{item.badge}</span>
                <span className="timeline-level">{item.level}</span>
              </div>
              <h3>{item.degree}</h3>
              <p className="timeline-org">{item.institution}</p>
              <p className="timeline-desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

