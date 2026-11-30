import "./Skills.css";

const SKILLS = [
  {
    title: "React 19 & Next.js 15",
    badge: "PRIMARY",
    badgeColor: "secondary",
    desc:
      "Mastery of modern rendering primitives: Server Components (RSC), Server Actions, Suspense boundaries, and selective client hydration. Zero layout shifts, optimal Core Web Vitals.",
    proficiency: "98%",
    status: "PRODUCTION VERIFIED",
    statusColor: "secondary",
    span: 2,
  },
  {
    title: "TypeScript",
    icon: "verified",
    desc:
      "Strict type configuration, generic schemas (Zod/Valibot), utility types, and full end-to-end typed contracts.",
    mode: "STRICT MODE",
    version: "v5.5+",
    span: 1,
  },
  {
    title: "Node / Express",
    icon: "dns",
    desc:
      "REST APIs, stream handling, rate limiters, token validation, and secure cryptographic password hashing pipelines.",
    mode: "RUNTIME",
    version: "EVENT LOOP",
    span: 1,
  },
  {
    title: "PostgreSQL",
    icon: "database",
    desc:
      "Relational schema design, migrations with Prisma/Drizzle, indexing strategies, and connection pooling.",
    mode: "DATA STORE",
    version: "ACID",
    span: 1,
  },
  {
    title: "Tailwind CSS",
    icon: "brush",
    desc:
      "Design token architectures, bespoke dark themes, zero-runtime CSS, fluid layouts, and brutalist design execution.",
    mode: "STYLING",
    version: "v3.4 / v4",
    span: 1,
  },
  {
    title: "DevOps & Infrastructure",
    badge: "PIPELINE",
    badgeColor: "surface",
    desc: "",
    items: ["Docker", "Containers", "Vercel", "Edge Network", "Git/CI", "Actions", "Postman", "API Suite"],
    mode: "DEPLOYMENT SPEED",
    version: "AUTOMATED CI/CD",
    versionColor: "secondary",
    span: 2,
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-container">
        <div className="section-header">
          <div className="kicker">
            <span className="kicker-dot" />
            <span>CAPABILITIES &amp; RUNTIME</span>
          </div>
          <h2 className="section-title">
            TECHNICAL <span className="accent">MATRIX.</span>
          </h2>
        </div>
        <div className="filter-tabs">
          <button className="tab active">ALL</button>
          <button className="tab">FRONTEND</button>
          <button className="tab">BACKEND</button>
          <button className="tab">DEVOPS</button>
        </div>
        <div className="matrix-grid">
          {SKILLS.map((skill) => (
            <div
              key={skill.title}
              className={`skill-card span-${skill.span}`}
            >
              <div className="skill-header">
                <span className="skill-title">{skill.title}</span>
                {skill.badge && (
                  <span className={`skill-badge badge-${skill.badgeColor}`}>
                    {skill.badge}
                  </span>
                )}
                {skill.icon && (
                  <span className="skill-icon material-symbols-outlined">
                    {skill.icon}
                  </span>
                )}
              </div>
              {skill.desc ? (
                <p className="skill-desc">{skill.desc}</p>
              ) : skill.items ? (
                <div className="skill-items">
                  {skill.items.map((item, i) => {
                    const parts = item.split(" ");
                    return (
                      <div key={i} className="skill-item">
                        <span className="skill-item-title">{parts[0]}</span>
                        <span className="skill-item-sub">{parts.slice(1).join(" ")}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
              <div className="skill-footer">
                {skill.proficiency ? (
                  <>
                    <span className="footer-label">PROFICIENCY:</span>
                    <span className="footer-value">{skill.proficiency}</span>
                  </>
                ) : (
                  <>
                    <span className="footer-label">{skill.mode}</span>
                    <span className={`footer-value ${skill.versionColor ? "accent" : ""}`}>
                      {skill.version}
                    </span>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
