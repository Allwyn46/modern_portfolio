import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-container">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="section-header">
              <div className="kicker">
                <span className="kicker-dot" />
                <span>START A PROJECT</span>
              </div>
              <h2 className="section-title">
                READY TO BUILD <br />
                <span className="accent">TOGETHER?</span>
              </h2>
              <p className="section-desc">
                Currently accepting full-time opportunities, high-throughput
                contracts, and technical advisory roles. Let&rsquo;s build an
                uncompromising, fast-loading digital product.
              </p>
            </div>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <div className="contact-label">Direct Email</div>
                  <a href="mailto:allwyn.dev@gmail.com" className="contact-value">
                    allwyn.dev@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <span className="material-symbols-outlined">terminal</span>
                </div>
                <div>
                  <div className="contact-label">GitHub Workstation</div>
                  <a
                    href="https://github.com/allwyn-dev"
                    className="contact-value"
                    rel="noreferrer"
                    target="_blank"
                  >
                    github.com/allwyn-dev
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <span className="material-symbols-outlined">share</span>
                </div>
                <div>
                  <div className="contact-label">Network</div>
                  <a
                    href="https://linkedin.com/in/allwyn-dev"
                    className="contact-value"
                    rel="noreferrer"
                    target="_blank"
                  >
                    linkedin.com/in/allwyn-dev
                  </a>
                </div>
              </div>
            </div>
            <div className="availability-tag">
              <span className="status-dot live" />
              <span className="availability-text">
                Based in Global Remote &bull; Available for immediate start &bull;
                Open to relocation
              </span>
            </div>
          </div>
          <div className="contact-right">
            <div className="contact-form-wrap">
              <div className="form-header">
                <div className="form-kicker">
                  <span className="form-label-sm">SECURE COMMUNICATION CHANNEL</span>
                  <span className="ssl-badge">SSL ENCRYPTED</span>
                </div>
              </div>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      IDENTIFIER / NAME
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Alex Vance"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      RETURN ADDRESS / EMAIL
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="form-input"
                      placeholder="alex@company.com"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="scope" className="form-label">
                    PROJECT NATURE / SUBJECT
                  </label>
                  <input
                    id="scope"
                    type="text"
                    className="form-input"
                    placeholder="Full Stack Web App / Next.js Migration / Technical Role"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    SPECIFICATIONS / MESSAGE
                  </label>
                  <textarea
                    id="message"
                    className="form-input form-textarea"
                    placeholder="Provide project overview, timeline, tech stack prerequisites, or job specifications..."
                    rows={5}
                    required
                  />
                </div>
                <div className="form-actions">
                  <span className="sla-note">P99 SLA: Response within 24h</span>
                  <button type="submit" className="btn btn-primary">
                    SEND MESSAGE
                    <span className="arrow material-symbols-outlined">send</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
