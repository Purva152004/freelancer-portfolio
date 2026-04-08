const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="#home">
          Purva <span>Potbhare</span>
        </a>

        <nav className="nav-links">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="/resume.pdf" download className="btn btn-sm">
          Resume
        </a>
      </div>
    </header>
  );
}
