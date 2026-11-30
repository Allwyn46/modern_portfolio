import "./Experience.css";

const EXPERIENCE = [
  {
    period: "2024 — PRESENT // 1.5 YEARS EXP",
    periodColor: "primary",
    role: "Full Stack Web Developer & Systems Engineer",
    description:
      "Architected and maintained client-facing full stack applications with React 19, Next.js, and Node.js. Reduced application bundle sizes by 38%, migrated legacy states to concurrent React paradigms, and spearheaded RBAC security models across enterprise tools.",
    highlights: [
      "✔ 15+ production milestones hit",
      "• Zero critical regressions",
      "• High-velocity sprints",
    ],
  },
  {
    period: "2023 — 2024 // FOUNDATIONS",
    periodColor: "surface",
    role: "Applied Systems Engineering & Modern Web Specialization",
    description:
      "Intensive immersion in systems engineering, distributed computation, and modern cloud deployment pipelines. Built extensive open source components and microservices with TypeScript, PostgreSQL, and Docker.",
    highlights: [
      "Algorithms & Data Structures",
      "• REST & GraphQL Architectures",
      "• Cloud Primitives",
    ],
  },
  {
    period: "ACADEMIC // COMPUTING CORE",
    periodColor: "surface",
    role: "Computer Science & Software Engineering Focus",
    description:
      "Formal training in computing fundamentals, relational database management systems, network protocols (HTTP/TCP), and software life-cycle methodologies.",
    highlights: [],
  },
];

const METRICS = [
  { value: "1.5+", label: "Years Production Experience", color: "primary" },
  { value: "15+", label: "Deployed Solutions", color: "primary" },
  { value: "99.9%", label: "Uptime & Reliability Index", color: "secondary" },
  { value: "100%", label: "Type-Safe Strict Codebases", color: "surface" },
];

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="section-container">
        <div className="section-header">
          <div className="kicker">
            <span className="kicker-dot" />
            <span>ENGINEERING CHRONICLE</span>
          </div>
          <h2 className="section-title">
            HOW I GOT <span className="accent">HERE.</span>
          </h2>
        </div>
        <div className="timeline">
          {EXPERIENCE.map((job, i) => (
            <article key={i} className="timeline-item">
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="job-header">
                  <span className={`job-period ${job.periodColor}`}>
                    {job.period}
                  </span>
                </div>
                <h3 className="job-title">{job.role}</h3>
                <p className="job-desc">{job.description}</p>
                {job.highlights.length > 0 && (
                  <div className="job-highlights">
                    {job.highlights.map((h, j) => (
                      <span key={j} className="highlight">
                        {h}
                        {j < job.highlights.length - 1 && <span className="sep">•</span>}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="metrics-row">
          {METRICS.map((m) => (
            <div key={m.label} className={`metric-card color-${m.color}`}>
              <div className="metric-value">{m.value}</div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
