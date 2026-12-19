import { useState } from "react";
import { Moon, Sun, Menu, X, Printer } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Client Work", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Capabilities", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Gopikashree Home">
          <span className="brand-mark">G</span>
          <span className="brand-text">Gopikashree</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title="Toggle Light / Dark theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="btn btn-sm btn-outline print-hide"
            type="button"
            onClick={() => window.print()}
            title="Save or Print Interview Summary"
          >
            <Printer size={14} />
            <span>Save PDF</span>
          </button>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

