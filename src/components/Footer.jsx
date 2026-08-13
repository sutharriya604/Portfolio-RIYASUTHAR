import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks.jsx";

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

/**
 * Global footer. Rendered once in App.jsx.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <Link to="/" className="nav__logo">
          RIYA SUTHAR <span className="text-gold">.</span>
        </Link>

        <nav className="footer__links" aria-label="Footer">
          {FOOTER_LINKS.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>

        <SocialLinks />
      </div>
      <p className="footer__copy">© 2026 Riya Suthar. All Rights Reserved.</p>
    </footer>
  );
}
