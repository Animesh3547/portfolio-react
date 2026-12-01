import { useState, useEffect } from "react";
import { FiMenu, FiX, FiSun, FiMoon, FiGithub, FiLinkedin, FiExternalLink } from "react-icons/fi";

function Navbar({ toggleTheme, theme }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Engineering Focus", href: "#engineering" },
    { label: "Featured Systems", href: "#featured" },
    { label: "Research Prototype", href: "#research" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner container">

          {/* Left section: Hamburger button, Brand title & Desktop Nav */}
          <div className="navbar-left">
            <button
              className="sidebar-toggle-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              title="Open Navigation Menu"
            >
              <FiMenu className="toggle-icon" />
            </button>

            <div className="nav-brand">
              <a href="#" className="brand-link">
                <h3>Animesh</h3>
              </a>
            </div>

            <nav className="desktop-nav">
              <ul className="nav-links">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Right section: Compact Social Icons & Theme Toggle Icon */}
          <div className="navbar-actions">
            <a
              href="https://github.com/Animesh3547"
              target="_blank"
              rel="noreferrer"
              className="nav-social-icon"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <FiGithub />
            </a>
            <a
              href="https://linkedin.com/in/animesh-singh-ab1353366"
              target="_blank"
              rel="noreferrer"
              className="nav-social-icon"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <FiLinkedin />
            </a>
            <button
              className="theme-icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Toggle dark mode" : "Toggle dark mode"}
            >
              {theme === "dark" ? (
                <FiSun className="theme-icon sun" />
              ) : (
                <FiMoon className="theme-icon moon" />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Backdrop Overlay */}
      <div
        className={`sidebar-overlay ${drawerOpen ? "open" : ""}`}
        onClick={() => setDrawerOpen(false)}
      />

      {/* Slide-out Left Drawer Panel (ChatGPT / Gemini style) */}
      <aside className={`sidebar-drawer ${drawerOpen ? "open" : ""}`} aria-hidden={!drawerOpen}>
        <div className="drawer-header">
          <div className="drawer-identity">
            <div className="drawer-avatar">A</div>
            <div>
              <h4 className="drawer-name">Animesh</h4>
              <p className="drawer-role">IIITDM Kurnool · 2nd Year</p>
            </div>
          </div>
          <button
            className="drawer-close-btn"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation panel"
            title="Close Panel"
          >
            <FiX />
          </button>
        </div>

        <div className="drawer-badge">
          <span className="pulse-dot"></span>
          CPS & Digital Twin Researcher
        </div>

        <div className="drawer-divider" />

        <div className="drawer-label">NAVIGATION</div>

        <ul className="drawer-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="drawer-link-item"
              >
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="drawer-divider" />

        <div className="drawer-label">SCHOLARLY PROFILES</div>

        <div className="drawer-socials">
          <a
            href="https://github.com/Animesh3547"
            target="_blank"
            rel="noreferrer"
            className="drawer-social-link"
          >
            <FiGithub />
            <span>GitHub Profile</span>
            <FiExternalLink className="ext-icon" />
          </a>
          <a
            href="https://linkedin.com/in/animesh-singh-ab1353366"
            target="_blank"
            rel="noreferrer"
            className="drawer-social-link"
          >
            <FiLinkedin />
            <span>LinkedIn Profile</span>
            <FiExternalLink className="ext-icon" />
          </a>
        </div>

        <div className="drawer-footer">
          <p>© {new Date().getFullYear()} Animesh</p>
          <p className="drawer-subtext">Mechanical Engineering Department</p>
        </div>
      </aside>
    </>
  );
}

export default Navbar;