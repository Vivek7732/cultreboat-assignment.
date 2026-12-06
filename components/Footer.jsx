
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-logo">
            CULTRE<span>BOAT</span>
          </Link>

          <p className="footer-tagline">
            CREATIVITY. CULTURE. CONNECTION.
          </p>
        </div>

        <div className="footer-links">
          <p>EXPLORE</p>
          <Link to="/">Design</Link>
          <Link to="/pr">PR</Link>
          <a href="mailto:hello@cultreboat.com">Contact</a>
        </div>

        <div className="footer-links">
          <p>GET IN TOUCH</p>
          <a href="mailto:hello@cultreboat.com">
            hello@cultreboat.com
          </a>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CULTRE BOAT</p>
        <p>MADE WITH CREATIVITY</p>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
