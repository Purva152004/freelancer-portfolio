const skillGroups = [
  {
    title: "Frontend",
    items: [
      ["HTML", 95],
      ["CSS", 90],
      ["JavaScript", 92],
      ["React", 95],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", 90],
      ["Express.js", 90],
      ["Core Java", 95],
    ],
  },
  {
    title: "Databases",
    items: [
      ["MySQL", 92],
      ["MongoDB", 88],
    ],
  },
  {
    title: "Tools",
    items: [
      ["Git", 90],
      ["GitHub", 90],
    ],
  },
];

const getLevel = (score) => {
  if (score >= 93) return "Expert";
  if (score >= 89) return "Advanced";
  return "Proficient";
};

export default function Skills() {
  return (
    <section id="skills" className="section section-skills">
      <div className="section-head" data-reveal="up">
        <p className="eyebrow">Skills</p>
        <h2>Technical Skills</h2>
        <p>
          Core technologies used to build scalable, production-ready web
          applications.
        </p>
      </div>

      <div className="card-grid card-grid-2">
        {skillGroups.map((group, groupIndex) => (
          <article
            key={group.title}
            className="panel"
            data-reveal={groupIndex % 2 === 0 ? "left" : "right"}
            data-delay={groupIndex * 90}
          >
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.items.map(([skill, score]) => (
                <div key={skill} className="skill-row">
                  <div className="skill-meta">
                    <p>{skill}</p>
                    <div className="skill-meta-right">
                      <span className="chip">{getLevel(score)}</span>
                      <span>{score}%</span>
                    </div>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
