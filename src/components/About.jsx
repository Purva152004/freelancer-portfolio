const stats = [
  ["CGPA", "9.0"],
  ["LeetCode", "100+"],
  ["Projects", "9 Live"],
  ["Availability", " Open to Work"],
];

export default function About() {
  return (
    <section id="about" className="section section-about">
      <div className="section-head" data-reveal="right">
        <p className="eyebrow">About</p>
        <h2>About Me</h2>
      </div>

      <div className="about-grid">
        <article className="panel profile-panel" data-reveal="rotate">
          <img src="/profile.jpeg" alt="Purva Potbhare" className="about-image" />
        </article>

        <article className="panel" data-reveal="left" data-delay="120">
          <p>
            Final-year Computer Science student passionate about building
            scalable, production-ready applications. Strong in MERN stack, Core
            Java, and Data Structures with proven problem-solving skills.
          </p>
          <div className="stat-grid">
            {stats.map(([label, value], index) => (
              <div key={label} className="stat-box" data-reveal="pop" data-delay={180 + index * 70}>
                <p className="stat-value">{value}</p>
                <p className="stat-label">{label}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
