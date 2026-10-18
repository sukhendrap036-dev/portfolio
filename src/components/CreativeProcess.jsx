import React from "react";
import { ArrowRight, Search, PenTool, BarChart2, RefreshCw } from "lucide-react";
import { profileData } from "../data/profileData";

export default function CreativeProcess() {
  const stepIcons = [
    <Search size={18} />,
    <PenTool size={18} />,
    <BarChart2 size={18} />,
    <RefreshCw size={18} />
  ];

  return (
    <section className="section-wrapper process-section" aria-label="Creative Methodology">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>METHODOLOGY</span>
          </div>
          <h2>Creative Process & Execution Loop</h2>
          <p className="section-subtitle">
            A disciplined four-phase approach marrying intuitive visual storytelling with data-informed continuous iteration.
          </p>
        </div>

        {/* Linear 4-Step Process Grid */}
        <div className="process-grid">
          {profileData.processSteps.map((step, idx) => (
            <div key={idx} className="process-card">
              <div className="process-top">
                <span className="step-number">{step.step}</span>
                <span className="step-icon-wrap">{stepIcons[idx]}</span>
              </div>

              <div className="step-badge">{step.tagline}</div>
              <h3 className="step-name">{step.name}</h3>
              <p className="step-desc">{step.description}</p>

              {idx < profileData.processSteps.length - 1 && (
                <div className="process-connector" aria-hidden="true">
                  <ArrowRight size={14} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .process-section {
          background-color: var(--bg-page);
          border-bottom: 1px solid var(--border-subtle);
        }

        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          position: relative;
        }

        .process-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.75rem 1.5rem;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
          position: relative;
          transition: transform 0.3s var(--ease-editorial),
                      border-color 0.3s var(--ease-editorial),
                      box-shadow 0.3s var(--ease-editorial);
        }

        .process-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-md);
        }

        .process-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .step-number {
          font-family: var(--font-editorial);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--accent-primary);
          line-height: 1;
        }

        .step-icon-wrap {
          color: var(--text-secondary);
          background-color: var(--bg-surface-subtle);
          width: 34px;
          height: 34px;
          border-radius: var(--radius-xs);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .step-badge {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-primary);
          margin-bottom: 0.35rem;
        }

        .step-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.65rem;
        }

        .step-desc {
          font-size: 0.885rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .process-connector {
          position: absolute;
          right: -14px;
          top: 36px;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-medium);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
          z-index: 2;
        }

        @media (max-width: 1024px) {
          .process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .process-connector {
            display: none;
          }
        }

        @media (max-width: 600px) {
          .process-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
