import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-copyright">
            &copy; {year} ALLWYN. ALL RIGHTS RESERVED.
          </span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/allwyn-dev" className="footer-link" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/allwyn-dev" className="footer-link" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://x.com/allwyn_dev" className="footer-link" target="_blank" rel="noreferrer">
            Twitter/X
          </a>
        </div>
        <div className="footer-status">
          <span className="status-dot live" />
          <span className="status-text">ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>
    </footer>
  );
}
