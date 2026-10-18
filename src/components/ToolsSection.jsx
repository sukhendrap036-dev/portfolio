import React, { useState } from "react";
import { Film, Video, Palette, Share2, Layers, Cpu } from "lucide-react";
import { allToolsList } from "../data/skillsData";

export default function ToolsSection() {
  const [selectedTool, setSelectedTool] = useState(0);

  const primaryTools = [
    {
      name: "Adobe Premiere Pro",
      role: "Non-Linear Video Editing Workstation",
      icon: <Film size={24} />,
      ecosystem: "Desktop Production",
      useCase: "Long-form assembly, multi-camera sequences, fine-tuned audio mastering, and color treatment for major promotional campaigns.",
      features: ["Multi-Track Timeline", "Keyframe Animation", "Color Grading", "Audio Equalization"]
    },
    {
      name: "CapCut",
      role: "Agile Mobile & Desktop Social Editor",
      icon: <Video size={24} />,
      ecosystem: "Social Video Fast-Track",
      useCase: "Short-form vertical video cuts, auto-captions, rhythmic beat syncing, and high-frequency content production for Reels and Shorts.",
      features: ["Dynamic Captions", "Trending Sound Sync", "Speed Ramping", "Vertical Aspect Reframing"]
    },
    {
      name: "Canva",
      role: "Digital Design & Brand Collateral Suite",
      icon: <Palette size={24} />,
      ecosystem: "Visual Asset Creation",
      useCase: "Promotional graphics, social media announcement banners, infographic cards, and quick visual prototyping.",
      features: ["Brand Kit Consistency", "Multi-Format Export", "Social Post Grids", "Typographic Collateral"]
    }
  ];

  const broaderCompetencies = [
    { name: "Graphic Design", context: "Hierarchy, Grid Systems, Visual Balance" },
    { name: "Video Editing", context: "Pacing, Narrative Rhythm, Retention Hooks" },
    { name: "Content Creation", context: "Ideation, Storyboarding, Media Packaging" },
    { name: "Social Media Marketing", context: "Content Calendars, Publishing, Community" },
    { name: "Digital Marketing", context: "Campaign Execution, Creative Testing, CTR" }
  ];

  return (
    <section className="section-wrapper tools-section" aria-label="Tools and Production Stack">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>PRODUCTION ARSENAL</span>
          </div>
          <h2>Tools & Core Competencies</h2>
          <p className="section-subtitle">
            Every software application and discipline mastered for practical production delivery. No arbitrary percentage bars.
          </p>
        </div>

        {/* Primary 3 Tools Showcase */}
        <div className="primary-tools-grid">
          {primaryTools.map((tool, idx) => (
            <div
              key={idx}
              className={`primary-tool-card ${selectedTool === idx ? "active" : ""}`}
              onClick={() => setSelectedTool(idx)}
              tabIndex={0}
              role="button"
              aria-label={`View tool details: ${tool.name}`}
            >
              <div className="tool-card-top">
                <div className="tool-icon-frame">{tool.icon}</div>
                <span className="tool-ecosystem">{tool.ecosystem}</span>
              </div>

              <h3 className="tool-card-name">{tool.name}</h3>
              <div className="tool-card-role">{tool.role}</div>

              <p className="tool-card-usecase">{tool.useCase}</p>

              <div className="tool-features-box">
                <span className="features-label">WORKFLOW CAPABILITIES</span>
                <div className="features-pills">
                  {tool.features.map((feat, fIdx) => (
                    <span key={fIdx} className="feature-pill">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Broader Competency Bar */}
        <div className="broader-stack-bar">
          <div className="stack-bar-title">BROADER PRACTICAL DOMAINS</div>
          <div className="domains-grid">
            {broaderCompetencies.map((domain, dIdx) => (
              <div key={dIdx} className="domain-chip">
                <span className="domain-name">{domain.name}</span>
                <span className="domain-context">{domain.context}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .tools-section {
          background-color: var(--bg-page);
          border-bottom: 1px solid var(--border-subtle);
        }

        .primary-tools-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }

        .primary-tool-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
          cursor: pointer;
          transition: transform 0.3s var(--ease-editorial),
                      border-color 0.3s var(--ease-editorial),
                      box-shadow 0.3s var(--ease-editorial);
        }

        .primary-tool-card:hover, .primary-tool-card:focus-visible {
          transform: translateY(-4px);
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-md);
        }

        .primary-tool-card.active {
          border-color: var(--accent-primary);
          background-color: #FFFFFF;
        }

        .tool-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .tool-icon-frame {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-sm);
          background-color: var(--accent-subtle);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--accent-border);
        }

        .tool-ecosystem {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .tool-card-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .tool-card-role {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-primary);
          margin-bottom: 1rem;
        }

        .tool-card-usecase {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }

        .tool-features-box {
          padding-top: 1rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .features-label {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }

        .features-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }

        .feature-pill {
          font-size: 0.725rem;
          color: var(--text-secondary);
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-xs);
        }

        /* Broader Domains Bar */
        .broader-stack-bar {
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.5rem 1.75rem;
        }

        .stack-bar-title {
          font-family: var(--font-editorial);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .domains-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 0.85rem;
        }

        .domain-chip {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          background-color: #FFFFFF;
          border: 1px solid var(--border-subtle);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-xs);
        }

        .domain-name {
          font-size: 0.885rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .domain-context {
          font-size: 0.725rem;
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .primary-tools-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
