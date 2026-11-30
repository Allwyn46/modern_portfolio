import "./PhilosophyTerminal.css";

export default function PhilosophyTerminal() {
  return (
    <section className="philosophy-terminal" id="philosophy">
      <div className="section-container">
        <div className="grid">
          <div className="philosophy-col">
            <div className="kicker">
              <span className="kicker-dot" />
              <span>Core Engineering Philosophy</span>
            </div>
            <blockquote className="manifesto">
              “I don't just write code. I{" "}
              <span className="build-systems">build systems</span>{" "}
              that solve real problems.
            </blockquote>
            <p className="philosophy-desc">
              Every line of code serves a business objective. My approach
              synthesizes mechanical sympathy—optimizing resource usage,
              network latency, and memory footprints—with an obsession for
              intuitive user interfaces.
            </p>
            <p className="philosophy-desc">
              From robust state management in distributed frontend
              architectures to fault-tolerant microservices, I build software
              engineered for verifiable uptime, high concurrency, and rapid
              iteration.
            </p>
            <div className="philosophy-stats">
              <div className="stat">
                <div className="stat-value">1.5 YRS</div>
                <div className="stat-label">Production Experience</div>
              </div>
              <div className="stat">
                <div className="stat-value">&lt; 150ms</div>
                <div className="stat-label">Target P95 Latency</div>
              </div>
            </div>
          </div>
          <div className="terminal-col">
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-controls">
                  <span className="dot error" />
                  <span className="dot tertiary" />
                  <span className="dot success" />
                </div>
                <div className="terminal-title">
                  <span className="prompt-user">allwyn@runtime</span>:{" "}
                  <span className="prompt-dir">~/config</span>
                </div>
                <div className="terminal-status">
                  <span className="status-dot live" />
                  <span className="status-label">LIVE REPL</span>
                </div>
              </div>
              <div className="terminal-body">
                <div className="code-line">
                  <span className="kw">const</span> engineer: <span className="type">DeveloperProfile</span> = {'{'}</div>
                <div className="code-line indent">name: <span className="str">"Allwyn"</span>,</div>
                <div className="code-line indent">
                  role: <span className="str">"Full Stack &amp; AI Systems Engineer"</span>,
                </div>
                <div className="code-line indent">
                  experienceYears: <span className="num">1.5</span>,
                </div>
                <div className="code-line indent">
                  location: <span className="str">"Remote / Global"</span>,
                </div>
                <div className="code-line indent">currentFocus: [</div>
                <div className="code-line indent2 comment">
                  "LLM Orchestration &amp; Vector Databases",
                </div>
                <div className="code-line indent2 comment">
                  "Next.js App Router &amp; Server Actions",
                </div>
                <div className="code-line indent2 comment">
                  "Distributed State &amp; Zero-Trust Auth"
                </div>
                <div className="code-line indent">],</div>
                <div className="code-line indent">
                  status: <span className="comment">"Ready for High-Impact Roles"</span>,
                </div>
                <div className="code-line indent">verifiedMetrics: {'{'}</div>
                <div className="code-line indent2">
                  cleanArchScore: <span className="num">99.8</span>,
                </div>
                <div className="code-line indent2">
                  typeCoverage: <span className="str">"Strict 100%"</span>
                </div>
                <div className="code-line indent">{'}'}</div>
                <div className="code-line">{'};'}</div>
                <div className="code-line cmd">
                  <span className="prompt">$</span> run audit --profile allwyn
                </div>
                <div className="code-line result">
                  <span className="comment">&gt; Architecture optimal.</span>{" "}
                  <span className="comment">Systems standing by for deployment.</span>{" "}
                  <span className="cursor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
