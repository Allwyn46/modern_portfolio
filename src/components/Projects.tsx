import "./Projects.css";

const PROJECTS = [
  {
    number: "01",
    title: "Agent Vector // AI Automation Hub",
    category: "Production AI",
    stack: ["Next.js 15", "FastAPI", "Pinecone", "Tailwind"],
    description:
      "Autonomous agent orchestration control plane. Features streaming completions, real-time embeddings visualizer, vector DB querying, and resilient fallbacks.",
    latency: "42ms",
    status: "READY",
    link: "#",
  },
  {
    number: "02",
    title: "Employee Management System",
    category: "Enterprise SaaS",
    stack: ["React", "Node.js", "PostgreSQL", "Prisma"],
    description:
      "Granular Role-Based Access Control (RBAC) panel featuring multi-tenant isolation, payroll workflow triggers, and continuous security audit logging.",
    users: "1,420",
    roles: "6 Tiers",
    audit: "ACTIVE",
    link: "#",
  },
  {
    number: "03",
    title: "Realtime Banking Engine",
    category: "Fintech Core",
    stack: ["Node.js", "Redis", "PostgreSQL", "Docker"],
    description:
      "Ledger orchestration microservice designed for zero-data-loss transactions, atomic transfers, idempotency keys, and instant webhook dispatches.",
    throughput: "1.8k TPS",
    uptime: "99.99% UP",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-container">
        <div className="section-header">
          <div className="kicker">
            <span className="kicker-dot" />
            <span>PORTFOLIO LOGS</span>
          </div>
          <h2 className="section-title">
            THINGS I&rsquo;VE <span className="accent">SHIPPED.</span>
          </h2>
          <p className="section-desc">
            Production systems built for real-world stress, reliability, and
            precision telemetry.
          </p>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.number} className="project-card">
              <div className="project-preview">
                <div className="preview-frame">
                  <div className="preview-header">
                    <div className="preview-status">
                      <span className="dot live" />
                      <span className="label">{project.category}</span>
                    </div>
                    <span className="preview-tech tech-label">
                      {project.stack[0]} // {project.stack[1]}
                    </span>
                  </div>
                  <div className="preview-body">
                    {project.latency ? (
                      <div className="meters">
                        <div className="meter" />
                        <div className="meter active" />
                        <div className="meter" />
                      </div>
                    ) : (
                      <div className="metrics-grid">
                        <div className="metric">
                          <div className="metric-label">{project.users ? "USERS" : "ROLES"}</div>
                          <div className="metric-value">{project.users || project.roles}</div>
                        </div>
                        <div className="metric">
                          <div className="metric-label">{project.users ? "ROLES" : "AUDIT"}</div>
                          <div className="metric-value accent">{project.roles || project.audit}</div>
                        </div>
                        <div className="metric">
                          <div className="metric-label">AUDIT</div>
                          <div className="metric-value success">{project.audit}</div>
                        </div>
                      </div>
                    )}
                    <div className="preview-footer">
                      {project.latency ? (
                        <span className="footer-label">LATENCY:</span>
                      ) : (
                        <span className="footer-label">THROUGHPUT:</span>
                      )}
                      <span className="footer-value">
                        {project.latency || project.throughput}
                      </span>
                      <span className="footer-status accent">
                        {project.status || project.uptime}
                      </span>
                    </div>
                  </div>
                  <span className="card-number">{project.number}</span>
                </div>
              </div>
              <div className="project-content">
                <div className="project-meta">
                  <span className="tag">{project.category}</span>
                  <span className="stack-label">{project.stack[project.stack.length - 1]}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.stack.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  <a href={project.link} className="action-link" onClick={(e) => e.preventDefault()}>
                    GITHUB <span className="arrow">arrow_outward</span>
                  </a>
                  <a href={project.link} className="action-link accent" onClick={(e) => e.preventDefault()}>
                    LIVE DEMO <span className="arrow">arrow_forward</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
