const timelineData = [
  { title: "DSA with Java", org: "Apna College", status: "Completed" },
  { title: "Full Stack Development", org: "Apna College", status: "Completed" },
  { title: "Programming in Java", org: "NPTEL", status: "Completed" },
  { title: "DSA using Java", org: "NPTEL", status: "Completed" },
  { title: "Generative AI", org: "SkillUp", status: "Completed" },
  { title: "Prompt Engineering", org: "SkillUp", status: "Completed" },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section section-timeline">
      <div className="section-head centered" data-reveal="zoom">
        <p className="eyebrow">Certifications</p>
        <h2>Certifications & Achievements</h2>
      </div>

      <div className="timeline-wrap">
        {timelineData.map((item, index) => (
          <article
            key={`${item.title}-${index}`}
            className="timeline-item"
            data-reveal={index % 2 === 0 ? "left" : "right"}
            data-delay={index * 80}
          >
            <span className="timeline-dot" />
            <div className="timeline-card">
              <h3>{item.title}</h3>
              <p>{item.org}</p>
              <span className="status-badge">{item.status}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
