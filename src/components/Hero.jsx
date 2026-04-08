const metrics = [
  { value: "9.0", label: "CGPA" },
  { value: "9 Live", label: "Projects" },
  { value: "100+", label: "LeetCode" },
];

export default function Hero() {
  const metricAnim = ["pop", "rotate", "flip"];

  return (
    <section id="home" className="hero section section-hero">
      <div className="hero-grid">
        <div className="hero-copy" data-reveal="left">
          <p className="eyebrow">Open to Full Stack Developer opportunities</p>
          <h1>
            Purva <span>Potbhare</span>
          </h1>
          <p className="hero-title">MERN Stack Developer | Core Java | 100+ LeetCode</p>
          <p className="hero-text">
            I build scalable, production-ready web applications with clean,
            maintainable code and real-world impact.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn">
              Explore Projects
            </a>
            <a href="/resume.pdf" download className="btn btn-ghost">
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-card" data-reveal="zoom" data-delay="120">
          <img src="/profile.jpeg" alt="Purva Potbhare" className="hero-image" />
        </div>
      </div>

      <div className="metric-grid">
        {metrics.map((metric, index) => (
          <article
            key={metric.label}
            className="metric-card"
            data-reveal={metricAnim[index % metricAnim.length]}
            data-delay={180 + index * 80}
          >
            <p className="metric-value">{metric.value}</p>
            <p className="metric-label">{metric.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
