const projects = [
  {
    name: "Voice For Voiceless",
    desc: "Real-time animal rescue platform using MERN stack.",
    img: "/voice.png",
  },
  {
    name: "Zerodha Clone",
    desc: "Stock trading dashboard with live market data.",
    img: "/zerodha.png",
    link: "https://github.com/Purva152004/Zerodha",
  },
  {
    name: "Student Management System",
    desc:
      "A full-stack web application to manage student records, courses, and academic data with secure authentication and efficient CRUD operations.",
    img: "/student.jpg",
    link: "https://github.com/Purva152004/ccProject.git",
  },
  {
    name: "WanderLust",
    desc: "Travel platform with authentication, search, and Cloudinary image uploads.",
    img: "/wanderlust.png",
    link: "https://github.com/Purva152004/wanderlust_Mproject",
  },
  {
    name: "WeatherFarm",
    desc:
      "Weather forecasting platform for farmers providing real-time weather data, alerts, and crop-friendly insights.",
    img: "/weather.jpeg",
    link: "https://github.com/Purva152004/MernWeatherAdvisory.git",
  },
  {
    name: "ChatAI",
    desc:
      "AI-powered chat application with real-time responses, modern UI, and API-based intelligence integration.",
    img: "/chatai.jpeg",
    link: "https://github.com/Purva152004/ChatAI.git",
  },
  {
    name: "Real-Time Polling System",
    desc:
      "Live polling web application with real-time vote updates, multi-select support, and anti-abuse mechanisms using Socket.IO.",
    img: "/polling.png",
    link: "https://github.com/Purva152004/realtime-polling-app.git",
  },
  {
    name: "FuelEU Marine Platform",
    desc:
      "A sustainability-focused platform to monitor FuelEU Maritime compliance, emissions data, and marine fuel regulations.",
    img: "/fueleu.png",
    link: "https://github.com/Purva152004/FuelEU-Maritime-Project.git",
  },
  {
    name: "Persona Prospect Finder",
    desc: "it finds the data in apollo seed and stores in the Excel Sheet",
    img: "/persona.png",
    link: "https://github.com/Purva152004/persona-prospect-finder.git",
  },
];

export default function Projects() {
  const projectAnim = ["up", "flip", "rotate"];

  return (
    <section id="projects" className="section section-projects">
      <div className="section-head" data-reveal="left">
        <p className="eyebrow">Projects</p>
        <h2>Featured work</h2>
      </div>

      <div className="card-grid card-grid-3">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="project-card"
            data-reveal={projectAnim[index % projectAnim.length]}
            data-delay={index * 70}
          >
            <div className="project-thumb-wrap">
              <img src={project.img} alt={project.name} className="project-thumb" />
            </div>
            <div className="project-copy">
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                  View Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
