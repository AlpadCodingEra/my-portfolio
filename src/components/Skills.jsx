import { skillsList } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skillsList.map((group, index) => (
          <div key={index} className="skill-card">
            <h3>{group.category}</h3>
            <div className="skill-tags">
              {group.items.map((skill, idx) => (
                <span key={idx} className="tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}