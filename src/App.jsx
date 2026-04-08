import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? (top / height) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    nodes.forEach((node) => {
      const delay = node.getAttribute("data-delay");
      if (delay) node.style.setProperty("--reveal-delay", `${delay}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -12% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="bg-shape bg-shape-a" style={{ transform: `translateY(${scrollProgress * 0.5}px)` }} />
      <div className="bg-shape bg-shape-b" style={{ transform: `translateY(${-scrollProgress * 0.35}px)` }} />
      <div className="bg-grid" style={{ backgroundPosition: `0px ${scrollProgress * 0.55}px` }} />

      <div className="floating-graphics" aria-hidden="true">
        <span className="fg fg-1" />
        <span className="fg fg-2" />
        <span className="fg fg-3" />
        <span className="fg fg-4" />
      </div>

      <Navbar />

      <main className="container">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
