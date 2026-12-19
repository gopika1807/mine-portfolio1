import { PILLARS } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section container">
      <div className="section-header">
        <span className="section-eyebrow">01 / Profile &amp; Approach</span>
        <h2 className="section-title">Combining Computer Science, Data Thinking, and Real Client Delivery</h2>
      </div>

      <div className="about-grid">
        <div className="about-lead card">
          <h3>Why Dual-Track Learning Matters in My Work</h3>
          <p>
            Pursuing my <strong>B.Sc. in Computer Science</strong> alongside the{" "}
            <strong>IIT Madras B.S. in Data Science</strong> has trained me to look at every project from two angles:
            how users experience an interface on the surface, and how information flows reliably underneath.
          </p>
          <p>
            Instead of waiting until graduation to work on real problems, I have taken on live client projects —
            translating business requirements into clean, intuitive web interfaces and organized operational workflows.
          </p>
        </div>

        <div className="pillar-stack">
          {PILLARS.map((pillar) => (
            <article key={pillar.num} className="pillar-card card">
              <div className="pillar-num">{pillar.num}</div>
              <div>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

