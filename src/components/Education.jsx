export default function Education() {
  return (
    <section id="education" className="section section-education">
      <div className="section-head" data-reveal="right">
        <p className="eyebrow">Education</p>
        <h2>Education</h2>
      </div>

      <div className="panel education-panel" data-reveal="zoom" data-delay="80">
        <h3>Rashtrasant Tukadoji Maharaj Nagpur University</h3>
        <p>B.Tech in Computer Science Engineering</p>
        <p>
          Expected Graduation: <strong>May 2026</strong>
        </p>

        <div className="education-badges">
          <div className="badge-card" data-reveal="flip" data-delay="130">
            <p className="badge-main">9.0</p>
            <p>CGPA (7 Semesters)</p>
          </div>
          <div className="badge-card" data-reveal="pop" data-delay="200">
            <p className="badge-main">Top Performer</p>
            <p>Consistent Academic Excellence</p>
          </div>
        </div>
      </div>
    </section>
  );
}
