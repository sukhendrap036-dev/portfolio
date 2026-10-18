import React, { useState } from "react";
import { Palette, TrendingUp, Cpu, Sparkles, Check, ArrowRight } from "lucide-react";
import { skillsCategories } from "../data/skillsData";

export default function Capabilities() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categoryIcons = {
    creative: <Palette size={18} />,
    marketing: <TrendingUp size={18} />,
    tools: <Cpu size={18} />
  };

  const filteredCategories = activeCategory === "all"
    ? skillsCategories
    : skillsCategories.filter(cat => cat.id === activeCategory);

  return (
    <section id="capabilities" className="section-wrapper capabilities-section" aria-label="Skills and Capabilities">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>CORE CAPABILITIES</span>
          </div>
          <h2>Interactive Skill Architecture</h2>
          <p className="section-subtitle">
            A comprehensive matrix of creative execution, performance marketing strategy, and production software. Real competencies, zero inflated percentages.
          </p>

          {/* Category Filter Pills */}
          <div className="category-filters" role="tablist">
            <button
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`filter-btn ${activeCategory === "all" ? "active" : ""}`}
            >
              All Capabilities
            </button>
            {skillsCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`filter-btn ${activeCategory === cat.id ? "active" : ""}`}
              >
                <span className="filter-icon">{categoryIcons[cat.id]}</span>
                {cat.categoryTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Matrix */}
        <div className="capabilities-matrix">
          {filteredCategories.map((catGroup) => (
            <div key={catGroup.id} className="category-group">
              <div className="group-header">
                <div className="group-title-wrap">
                  <span className="group-icon">{categoryIcons[catGroup.id]}</span>
                  <h3 className="group-title">{catGroup.categoryTitle}</h3>
                </div>
                <p className="group-sub">{catGroup.categorySubtitle}</p>
              </div>

              <div className="skills-grid">
                {catGroup.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="capability-card" tabIndex={0}>
                    <div className="card-top">
                      <span className="skill-tag">{skill.tag}</span>
                      <span className="skill-focus">{skill.focus}</span>
                    </div>

                    <h4 className="skill-name">{skill.name}</h4>
                    <p className="skill-desc">{skill.description}</p>

                    <div className="card-deliverables">
                      <div className="deliverables-title">
                        <span>KEY DELIVERABLES</span>
                      </div>
                      <ul className="deliverables-list">
                        {skill.deliverables.map((item, dIdx) => (
                          <li key={dIdx} className="deliverable-item">
                            <Check size={12} className="check-icon" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="card-hover-indicator" aria-hidden="true">
                      <span>Applied in Production</span>
                      <ArrowRight size={13} className="hover-arrow" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .capabilities-section {
          background-color: var(--bg-page);
          border-bottom: 1px solid var(--border-subtle);
        }

        .category-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1.5rem;
        }

        .filter-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.55rem 1rem;
          font-family: var(--font-main);
          font-size: 0.825rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          transition: all var(--duration-fast) var(--ease-editorial);
        }

        .filter-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-medium);
        }

        .filter-btn.active {
          background-color: var(--accent-primary);
          color: #FFFFFF;
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-sm);
        }

        .filter-icon {
          display: flex;
          align-items: center;
        }

        .capabilities-matrix {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
        }

        .category-group {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .group-header {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .group-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .group-icon {
          color: var(--accent-primary);
          display: flex;
        }

        .group-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .group-sub {
          font-size: 0.885rem;
          color: var(--text-secondary);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
        }

        .capability-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
          transition: transform 0.3s var(--ease-editorial),
                      border-color 0.3s var(--ease-editorial),
                      box-shadow 0.3s var(--ease-editorial),
                      background-color 0.3s var(--ease-editorial);
          position: relative;
        }

        .capability-card:hover, .capability-card:focus-visible {
          transform: translateY(-4px);
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-md);
          background-color: #FFFFFF;
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.85rem;
        }

        .skill-tag {
          font-family: var(--font-editorial);
          font-size: 0.685rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-primary);
          background-color: var(--accent-subtle);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-xs);
        }

        .skill-focus {
          font-size: 0.725rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .skill-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .skill-desc {
          font-size: 0.875rem;
          line-height: 1.58;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          flex-grow: 1;
        }

        .card-deliverables {
          padding-top: 1rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .deliverables-title {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }

        .deliverables-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.4rem;
        }

        .deliverable-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .check-icon {
          color: var(--accent-primary);
          flex-shrink: 0;
        }

        .card-hover-indicator {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.85rem;
          margin-top: 0.85rem;
          border-top: 1px dashed var(--border-subtle);
          font-family: var(--font-editorial);
          font-size: 0.685rem;
          color: var(--accent-primary);
          font-weight: 600;
          opacity: 0.85;
          transition: opacity var(--duration-fast);
        }

        .hover-arrow {
          transition: transform var(--duration-fast);
        }

        .capability-card:hover .hover-arrow {
          transform: translateX(4px);
        }

        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
          .deliverables-list {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
