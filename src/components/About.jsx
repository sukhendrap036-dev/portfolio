import React from "react";
import { MapPin, GraduationCap, Briefcase, Award, CheckCircle2 } from "lucide-react";
import { profileData } from "../data/profileData";

export default function About() {
  return (
    <section id="about" className="section-wrapper about-section" aria-label="About Sukhendra Patel">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>ABOUT & PROFILE</span>
          </div>
          <h2>{profileData.about.lead}</h2>
          <p className="section-subtitle">
            Bridging the gap between aesthetic visual craft and measurable marketing communication.
          </p>
        </div>

        {/* Content Grid: Narrative on Left, Factual Profile Dossier on Right */}
        <div className="about-grid">
          {/* Narrative Column */}
          <div className="about-narrative">
            {profileData.about.paragraphs.map((p, idx) => (
              <p key={idx} className="about-paragraph">
                {p}
              </p>
            ))}

            {/* Core Competency Highlights */}
            <div className="about-values-grid">
              <div className="value-item">
                <div className="value-header">
                  <CheckCircle2 size={16} className="value-icon" />
                  <h4>Creative Thinking</h4>
                </div>
                <p>Developing intentional concepts rooted in visual clarity and brand identity.</p>
              </div>

              <div className="value-item">
                <div className="value-header">
                  <CheckCircle2 size={16} className="value-icon" />
                  <h4>Video Craft</h4>
                </div>
                <p>Directing shoots and cutting high-retention video content designed for modern digital attention spans.</p>
              </div>

              <div className="value-item">
                <div className="value-header">
                  <CheckCircle2 size={16} className="value-icon" />
                  <h4>Performance Focus</h4>
                </div>
                <p>Designing with purpose—testing hooks, optimizing layouts, and supporting measurable outcomes.</p>
              </div>

              <div className="value-item">
                <div className="value-header">
                  <CheckCircle2 size={16} className="value-icon" />
                  <h4>Continuous Learning</h4>
                </div>
                <p>Continuously experimenting with modern workflows, emerging video styles, and evolving social platforms.</p>
              </div>
            </div>
          </div>

          {/* Dossier Column: Professional Profile Card */}
          <aside className="about-dossier" aria-label="Professional Profile Details">
            <div className="dossier-card">
              <div className="dossier-header">
                <div className="dossier-badge">PROFILE OVERVIEW</div>
                <span className="dossier-id">REF // SP-2026</span>
              </div>

              <div className="dossier-body">
                {/* Full Name */}
                <div className="dossier-row">
                  <span className="dossier-label">Full Name</span>
                  <span className="dossier-value strong">{profileData.name}</span>
                </div>

                {/* Location */}
                <div className="dossier-row">
                  <span className="dossier-label">
                    <MapPin size={13} className="label-icon" /> Location
                  </span>
                  <span className="dossier-value">{profileData.location}</span>
                </div>

                {/* Current Role */}
                <div className="dossier-row highlight">
                  <span className="dossier-label">
                    <Briefcase size={13} className="label-icon" /> Current Role
                  </span>
                  <div className="dossier-value-group">
                    <span className="dossier-value strong">{profileData.currentRole.title}</span>
                    <span className="dossier-company">{profileData.currentRole.company}</span>
                    <span className="dossier-period">{profileData.currentRole.period}</span>
                  </div>
                </div>

                {/* Previous Role */}
                <div className="dossier-row">
                  <span className="dossier-label">
                    <Briefcase size={13} className="label-icon" /> Previous Role
                  </span>
                  <div className="dossier-value-group">
                    <span className="dossier-value">{profileData.previousRole.title}</span>
                    <span className="dossier-company">{profileData.previousRole.company}</span>
                    <span className="dossier-period">{profileData.previousRole.period}</span>
                  </div>
                </div>

                {/* Education */}
                <div className="dossier-row">
                  <span className="dossier-label">
                    <GraduationCap size={13} className="label-icon" /> Education
                  </span>
                  <div className="dossier-value-group">
                    <span className="dossier-value strong">
                      {profileData.education.degree} — Class of {profileData.education.year}
                    </span>
                    <span className="dossier-sub">{profileData.education.institution}</span>
                    <span className="dossier-meta">Academic CGPA: {profileData.education.cgpa}</span>
                  </div>
                </div>

                {/* Specialization Areas */}
                <div className="dossier-row">
                  <span className="dossier-label">Focus Areas</span>
                  <div className="dossier-tags">
                    <span className="tag-badge accent">Graphic Design</span>
                    <span className="tag-badge accent">Video Editing</span>
                    <span className="tag-badge accent">Digital Marketing</span>
                    <span className="tag-badge accent">Social Media</span>
                  </div>
                </div>
              </div>

              {/* Dossier Footer */}
              <div className="dossier-footer">
                <span className="dossier-status-dot" />
                <span className="dossier-status-text">Available for Projects & Full-Time Opportunities</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: var(--bg-surface-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.95fr;
          gap: clamp(2rem, 5vw, 4rem);
          align-items: start;
        }

        .about-narrative {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .about-paragraph {
          font-size: 1.05rem;
          line-height: 1.75;
          color: var(--text-secondary);
        }

        .about-values-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-top: 1.5rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border-subtle);
        }

        .value-item {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .value-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .value-icon {
          color: var(--accent-primary);
          flex-shrink: 0;
        }

        .value-header h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .value-item p {
          font-size: 0.85rem;
          line-height: 1.55;
          color: var(--text-secondary);
        }

        /* Dossier Card */
        .dossier-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        .dossier-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.25rem;
          background-color: #F8F9FA;
          border-bottom: 1px solid var(--border-subtle);
        }

        .dossier-badge {
          font-family: var(--font-editorial);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--accent-primary);
        }

        .dossier-id {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        .dossier-body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .dossier-row {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          padding-bottom: 0.95rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .dossier-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .dossier-row.highlight {
          background-color: var(--bg-surface-tint);
          margin: -0.25rem -0.5rem;
          padding: 0.75rem 0.5rem;
          border-radius: var(--radius-xs);
          border-bottom: 1px solid var(--accent-border);
        }

        .dossier-label {
          font-family: var(--font-editorial);
          font-size: 0.675rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .label-icon {
          color: var(--accent-primary);
        }

        .dossier-value {
          font-size: 0.925rem;
          color: var(--text-primary);
        }

        .dossier-value.strong {
          font-weight: 600;
        }

        .dossier-value-group {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .dossier-company {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-primary);
        }

        .dossier-period {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: var(--font-editorial);
        }

        .dossier-sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .dossier-meta {
          font-size: 0.75rem;
          font-family: var(--font-editorial);
          color: var(--text-muted);
        }

        .dossier-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-top: 0.25rem;
        }

        .dossier-footer {
          padding: 0.85rem 1.25rem;
          background-color: #F8F9FA;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .dossier-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: #10B981;
          flex-shrink: 0;
        }

        .dossier-status-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
          }

          .about-values-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }
      `}</style>
    </section>
  );
}
