import "./About.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-desc">
            I craft digital experiences that are not only visually appealing but
            also performant and accessible.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-image">
            <div className="image-placeholder" />
          </div>
          <div className="about-content">
            <h3>Building for the web since 2023</h3>
            <p>
              I&rsquo;m Allwyn, a web developer with 1.6 years of professional
              experience turning ideas into interactive web products. I enjoy
              solving problems with clean code, modern tooling, and a strong
              focus on user experience.
            </p>
            <p>
              My journey started with a curiosity for how websites work, which
              quickly turned into a passion for frontend development. I specialize
              in building responsive interfaces with React, TypeScript, and
              modern CSS, and I&rsquo;m always exploring new ways to improve
              performance and accessibility.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-dot" />
                <span>Responsive, mobile-first design</span>
              </div>
              <div className="feature">
                <span className="feature-dot" />
                <span>Clean, maintainable code</span>
              </div>
              <div className="feature">
                <span className="feature-dot" />
                <span>Performance optimization</span>
              </div>
              <div className="feature">
                <span className="feature-dot" />
                <span>Accessibility best practices</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
