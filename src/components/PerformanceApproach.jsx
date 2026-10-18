import React from "react";
import { Sliders, Target, Eye, BarChart3, Repeat, Sparkles } from "lucide-react";
import { profileData } from "../data/profileData";

export default function PerformanceApproach() {
  const { performanceApproach } = profileData;

  const pillarIcons = [
    <Eye size={20} />,
    <Sliders size={20} />,
    <Target size={20} />,
    <BarChart3 size={20} />,
    <Repeat size={20} />,
    <Sparkles size={20} />
  ];

  return (
    <section className="section-wrapper performance-section" aria-label="Performance Marketing Philosophy">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>{performanceApproach.eyebrow}</span>
          </div>
          <h2>{performanceApproach.heading}</h2>
          <p className="section-subtitle">
            {performanceApproach.description}
          </p>
        </div>

        {/* 6 Strategic Pillars Grid */}
        <div className="pillars-grid">
          {performanceApproach.pillars.map((pillar, idx) => (
            <div key={idx} className="pillar-card">
              <div className="pillar-top">
                <span className="pillar-num">{pillar.number}</span>
                <span className="pillar-icon-box">{pillarIcons[idx]}</span>
              </div>

              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.description}</p>

              <div className="pillar-border-accent" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .performance-section {
          background-color: var(--bg-surface-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }

        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1.5rem;
        }

        .pillar-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
          position: relative;
          overflow: hidden;
          transition: transform 0.3s var(--ease-editorial),
                      border-color 0.3s var(--ease-editorial),
                      box-shadow 0.3s var(--ease-editorial);
        }

        .pillar-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-md);
        }

        .pillar-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .pillar-num {
          font-family: var(--font-editorial);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .pillar-icon-box {
          color: var(--accent-primary);
          background-color: var(--accent-subtle);
          width: 36px;
          height: 36px;
          border-radius: var(--radius-xs);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pillar-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.6rem;
        }

        .pillar-desc {
          font-size: 0.9rem;
          line-height: 1.62;
          color: var(--text-secondary);
        }

        .pillar-border-accent {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--accent-primary);
          transition: width 0.3s var(--ease-editorial);
        }

        .pillar-card:hover .pillar-border-accent {
          width: 100%;
        }

        @media (max-width: 640px) {
          .pillars-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
