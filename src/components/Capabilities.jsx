import { LayoutGrid, BarChart3, Users } from "lucide-react";
import { CAPABILITIES } from "../data/portfolioData";

const ICONS = {
  layout: LayoutGrid,
  chart: BarChart3,
  users: Users
};

export default function Capabilities() {
  return (
    <section id="skills" className="section container">
      <div className="section-header">
        <span className="section-eyebrow">04 / Toolkit &amp; Strengths</span>
        <h2 className="section-title">Capabilities</h2>
      </div>

      <div className="skills-grid">
        {CAPABILITIES.map((cap) => {
          const IconComponent = ICONS[cap.icon] || LayoutGrid;
          return (
            <article key={cap.title} className="skill-card card">
              <div className="skill-icon" aria-hidden="true">
                <IconComponent size={22} />
              </div>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className="skill-chips">
                {cap.chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

