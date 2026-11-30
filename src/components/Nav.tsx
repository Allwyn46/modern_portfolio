import { useState, useEffect } from "react";
import "./Nav.css";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${isScrolled ? "scrolled" : ""} ${isOpen ? "open" : ""}`}>
      <div className="nav-container">
        <a href="#" className="logo" onClick={(e) => e.preventDefault()}>
          ALLWYN
        </a>
        <div className="available-badge">
          <span className="status-dot">
            <span className="ping" />
            <span className="dot" />
          </span>
          <span className="status-text">available for work</span>
        </div>
        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((o) => !o)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} className="nav-link" onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a href="#contact" className="resume-link" onClick={(e) => e.preventDefault()}>
            [ RESUME ]
          </a>
          <div className="avatar">
            <span className="material-symbols-outlined">person</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
