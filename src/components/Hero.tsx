import "./Hero.css";
import WayglimBackground from "./WayglimBackground";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <WayglimBackground className="" style={{}} label={undefined} />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="status-dot">
            <span className="ping" />
            <span className="dot" />
          </span>
          <span>OPEN FOR OPPORTUNITIES</span>
        </div>
        <h1 className="hero-title">
          I Build Full Stack &amp; <br className="hidden sm:inline" />
          <span className="highlight">AI Systems</span> That Drive Results
        </h1>
        <p className="hero-subtitle">
          Specializing in high-performance React, Next.js, and Node.js
          applications with 1.5 years of rigorous production engineering,
          building resilient architectures and clean telemetry-driven
          interfaces.
        </p>
        <div className="hero-tech">
          <span className="tech-badge">Next.js 15</span>
          <span className="tech-badge">React 19</span>
          <span className="tech-badge">TypeScript</span>
          <span className="tech-badge">Node.js</span>
          <span className="tech-badge">Tailwind CSS</span>
        </div>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Work <span className="arrow">arrow_downward</span>
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
