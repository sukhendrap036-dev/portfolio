import React from "react";
import { Briefcase, CheckCircle, Calendar, MapPin, Building2 } from "lucide-react";
import { experienceData } from "../data/experienceData";

export default function Experience() {
  return (
    <section id="experience" className="section-wrapper experience-section" aria-label="Professional Experience">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>CAREER TRAJECTORY</span>
          </div>
          <h2>Professional Experience</h2>
          <p className="section-subtitle">
            A chronological record of hands-on responsibilities in social media marketing, creative production, and video editing.
          </p>
        </div>

        {/* Elegant Vertical Timeline */}
        <div className="timeline-container">
          <div className="timeline-spine" aria-hidden="true" />

          <div className="timeline-entries">
            {experienceData.map((exp, idx) => (
              <div key={exp.id} className="timeline-entry">
                {/* Node marker on spine */}
                <div className="timeline-node" aria-hidden="true">
                  <div className={`node-dot ${idx === 0 ? "current" : ""}`} />
                </div>

                {/* Entry Card */}
                <div className="timeline-card">
                  <div className="entry-header">
                    <div className="entry-title-wrap">
                      <div className="role-status-badge">
                        <span>{exp.status}</span>
                      </div>
                      <h3 className="entry-role">{exp.role}</h3>
                      <div className="entry-company-line">
                        <span className="entry-company">{exp.company}</span>
                        <span className="entry-sep">•</span>
                        <span className="entry-location">{exp.location}</span>
                      </div>
                    </div>

                    <div className="entry-period-pill">
                      <Calendar size={13} className="period-icon" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="entry-summary">{exp.summary}</p>

                  {/* Core Verified Responsibilities */}
                  <div className="entry-responsibilities">
                    <div className="resp-heading">VERIFIED RESPONSIBILITIES</div>
                    <ul className="resp-list">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="resp-item">
                          <CheckCircle size={15} className="resp-icon" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applied Skills Footer */}
                  <div className="entry-skills-footer">
                    <span className="skills-label">Focus Areas:</span>
                    <div className="skills-pills">
                      {exp.skillsApplied.map((skill, sIdx) => (
                        <span key={sIdx} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .experience-section {
          background-color: var(--bg-surface-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }

        .timeline-container {
          position: relative;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 2rem;
        }

        .timeline-spine {
          position: absolute;
          left: 7px;
          top: 15px;
          bottom: 25px;
          width: 2px;
          background-color: var(--border-medium);
        }

        .timeline-entries {
          display: flex;
          flex-direction: column;
          gap: 2.75rem;
        }

        .timeline-entry {
          position: relative;
        }

        .timeline-node {
          position: absolute;
          left: -2rem;
          top: 18px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: #FFFFFF;
          border: 2px solid var(--border-strong);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .node-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--text-muted);
        }

        .node-dot.current {
          background-color: var(--accent-primary);
          width: 8px;
          height: 8px;
        }

        .timeline-entry:first-child .timeline-node {
          border-color: var(--accent-primary);
        }

        .timeline-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 2rem;
          box-shadow: var(--shadow-sm);
          transition: transform 0.3s var(--ease-editorial),
                      border-color 0.3s var(--ease-editorial),
                      box-shadow 0.3s var(--ease-editorial);
        }

        .timeline-card:hover {
          transform: translateY(-3px);
          border-color: var(--border-medium);
          box-shadow: var(--shadow-md);
        }

        .entry-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 1rem;
          flex-wrap: wrap;
        }

        .role-status-badge {
          display: inline-block;
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-primary);
          background-color: var(--accent-subtle);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-xs);
          margin-bottom: 0.4rem;
        }

        .entry-role {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.25;
        }

        .entry-company-line {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.25rem;
        }

        .entry-company {
          font-size: 1rem;
          font-weight: 600;
          color: var(--accent-primary);
        }

        .entry-sep {
          color: var(--border-strong);
        }

        .entry-location {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .entry-period-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-editorial);
          font-size: 0.775rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-xs);
          white-space: nowrap;
        }

        .period-icon {
          color: var(--accent-primary);
        }

        .entry-summary {
          font-size: 0.95rem;
          line-height: 1.62;
          color: var(--text-secondary);
          margin-bottom: 1.35rem;
        }

        .entry-responsibilities {
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .resp-heading {
          font-family: var(--font-editorial);
          font-size: 0.675rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }

        .resp-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .resp-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.885rem;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .resp-icon {
          color: var(--accent-primary);
          flex-shrink: 0;
          margin-top: 0.2rem;
        }

        .entry-skills-footer {
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px dashed var(--border-subtle);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .skills-label {
          font-family: var(--font-editorial);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .skills-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .skill-pill {
          font-size: 0.725rem;
          color: var(--text-secondary);
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-xs);
        }

        @media (max-width: 640px) {
          .timeline-container {
            padding-left: 1.5rem;
          }
          .timeline-node {
            left: -1.5rem;
          }
          .timeline-card {
            padding: 1.35rem;
          }
        }
      `}</style>
    </section>
  );
}
