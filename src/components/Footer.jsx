import React from "react";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { profileData } from "../data/profileData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="editorial-footer" role="contentinfo">
      <div className="container footer-container">
        {/* Main Footer Row */}
        <div className="footer-main-row">
          <div className="footer-brand-col">
            <span className="footer-logo">SUKHENDRA PATEL</span>
            <p className="footer-disciplines">
              Graphic Design · Video Editing · Digital Marketing
            </p>
            <span className="footer-location">
              <MapPin size={12} className="footer-icon" />
              {profileData.location}
            </span>
          </div>

          <div className="footer-email-col">
            <span className="footer-label">Direct Communication</span>
            <a href={`mailto:${profileData.email}`} className="footer-email-link">
              <Mail size={14} className="footer-icon" />
              {profileData.email}
            </a>
          </div>

          <div className="footer-back-top-col">
            <button
              onClick={scrollToTop}
              className="btn btn-secondary back-to-top-btn"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-hairline" />

        {/* Bottom Credits & Copyright */}
        <div className="footer-bottom-row">
          <div className="footer-copyright">
            © 2026 {profileData.name}. All Rights Reserved.
          </div>
          <div className="footer-note">
            Editorial Portfolio Architecture · Crafted with Clean Performance & Typography
          </div>
        </div>
      </div>

      <style>{`
        .editorial-footer {
          background-color: var(--bg-surface);
          border-top: 1px solid var(--border-subtle);
          padding-top: 3.5rem;
          padding-bottom: 2.5rem;
        }

        .footer-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .footer-main-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .footer-logo {
          font-family: var(--font-editorial);
          font-size: 1.1rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }

        .footer-disciplines {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .footer-location {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.775rem;
          color: var(--text-muted);
          font-family: var(--font-editorial);
        }

        .footer-icon {
          color: var(--accent-primary);
        }

        .footer-email-col {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .footer-label {
          font-family: var(--font-editorial);
          font-size: 0.675rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .footer-email-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--accent-primary);
          transition: color var(--duration-fast);
        }

        .footer-email-link:hover {
          color: var(--accent-hover);
        }

        .back-to-top-btn {
          font-size: 0.825rem;
          padding: 0.6rem 1.1rem;
        }

        .footer-hairline {
          height: 1px;
          background-color: var(--border-subtle);
          width: 100%;
        }

        .footer-bottom-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.775rem;
          color: var(--text-muted);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-copyright {
          font-family: var(--font-editorial);
        }

        .footer-note {
          font-size: 0.75rem;
        }

        @media (max-width: 768px) {
          .footer-main-row {
            flex-direction: column;
            gap: 1.5rem;
          }
          .footer-bottom-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
