import React, { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setIsScrolled(scrollPos > 30);

      const sections = ["home", "about", "work", "experience", "contact"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const scrollTo = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`navbar-header ${isScrolled ? "scrolled" : ""}`}
      role="banner"
    >
      <div className="container nav-container">
        {/* Brand / Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("home");
          }}
          className="brand-logo"
          aria-label="Sukhendra Patel - Back to top"
        >
          <span className="brand-name">SUKHENDRA PATEL</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`nav-link ${activeSection === link.id ? "active" : ""}`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="active-indicator" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Header Right Action */}
        <div className="nav-actions">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="btn btn-secondary nav-cta"
          >
            <span>Let's Work Together</span>
            <ArrowUpRight size={15} className="arrow-icon" />
          </a>

          {/* Mobile Hamburger Button */}
          <button
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-drawer glass-panel" role="dialog" aria-modal="true">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  className={`mobile-nav-link ${activeSection === link.id ? "active" : ""}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mobile-cta-item">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                <span>Let's Work Together</span>
                <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: var(--nav-height);
          background-color: rgba(251, 251, 250, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-bottom: 1px solid transparent;
          transition: height var(--duration-normal) var(--ease-editorial),
                      background-color var(--duration-normal) var(--ease-editorial),
                      border-color var(--duration-normal) var(--ease-editorial);
          display: flex;
          align-items: center;
        }

        .navbar-header.scrolled {
          height: var(--nav-height-scrolled);
          background-color: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border-subtle);
          box-shadow: 0 2px 10px rgba(18, 19, 22, 0.03);
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          text-decoration: none;
        }

        .brand-name {
          font-family: var(--font-editorial);
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }

        .brand-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: var(--accent-primary);
        }

        .desktop-nav {
          display: flex;
          align-items: center;
        }

        .nav-list {
          display: flex;
          align-items: center;
          list-style: none;
          gap: 2rem;
        }

        .nav-link {
          font-size: 0.885rem;
          font-weight: 500;
          color: var(--text-secondary);
          position: relative;
          padding: 0.4rem 0;
          transition: color var(--duration-fast);
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-link.active {
          color: var(--text-primary);
          font-weight: 600;
        }

        .active-indicator {
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 1.5px;
          background-color: var(--accent-primary);
          border-radius: 1px;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .nav-cta {
          padding: 0.6rem 1.15rem;
          font-size: 0.825rem;
          font-weight: 600;
        }

        .mobile-toggle {
          display: none;
          color: var(--text-primary);
          padding: 0.4rem;
          border-radius: var(--radius-xs);
          border: 1px solid var(--border-subtle);
          background-color: var(--bg-surface);
        }

        .mobile-menu-drawer {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          padding: 1.5rem;
          background-color: #FFFFFF;
          border-bottom: 1px solid var(--border-subtle);
          box-shadow: var(--shadow-lg);
        }

        .mobile-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .mobile-nav-link {
          display: block;
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
          padding: 0.5rem 0;
        }

        .mobile-nav-link.active {
          color: var(--accent-primary);
        }

        .mobile-cta-item {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-subtle);
        }

        @media (max-width: 860px) {
          .desktop-nav {
            display: none;
          }
          .nav-cta {
            display: none;
          }
          .mobile-toggle {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
