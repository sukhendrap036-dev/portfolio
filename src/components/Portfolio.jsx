import React, { useState, useMemo } from "react";
import { portfolioCategories, portfolioItems } from "../data/portfolioData";
import PortfolioCard from "./PortfolioCard";
import ProjectModal from "./ProjectModal";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeProject, setActiveProject] = useState(null);

  // Filter items dynamically
  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return portfolioItems;
    return portfolioItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Compute counts per category
  const categoryCounts = useMemo(() => {
    const counts = { all: portfolioItems.length };
    portfolioCategories.forEach((cat) => {
      if (cat.id !== "all") {
        counts[cat.id] = portfolioItems.filter((i) => i.category === cat.id).length;
      }
    });
    return counts;
  }, []);

  return (
    <section id="work" className="section-wrapper portfolio-section" aria-label="Selected Creative Work">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>PORTFOLIO ARCHIVE</span>
          </div>
          <h2>Selected Work</h2>
          <p className="section-subtitle">
            A collection of creative work across design, video, social media and digital marketing.
          </p>

          {/* Category Filter Tabs */}
          <div className="portfolio-filter-nav" role="tablist" aria-label="Portfolio Category Filter">
            {portfolioCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`filter-tab-btn ${selectedCategory === cat.id ? "active" : ""}`}
              >
                <span>{cat.label}</span>
                <span className="count-tag">{categoryCounts[cat.id] || 0}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Editorial Grid */}
        <div className="portfolio-editorial-grid">
          {filteredItems.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onSelect={(proj) => setActiveProject(proj)}
            />
          ))}
        </div>

        {/* Empty state fallback (defensive coding) */}
        {filteredItems.length === 0 && (
          <div className="portfolio-empty-state">
            <p>No projects currently listed in this category.</p>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}

      <style>{`
        .portfolio-section {
          background-color: var(--bg-surface-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }

        .portfolio-filter-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1.75rem;
        }

        .filter-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 1.15rem;
          font-family: var(--font-editorial);
          font-size: 0.775rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-secondary);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xs);
          transition: all var(--duration-fast) var(--ease-editorial);
        }

        .filter-tab-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-medium);
        }

        .filter-tab-btn.active {
          background-color: var(--accent-primary);
          color: #FFFFFF;
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-sm);
        }

        .count-tag {
          font-size: 0.65rem;
          opacity: 0.75;
          padding: 0.1rem 0.35rem;
          border-radius: 2px;
          background-color: rgba(0, 0, 0, 0.06);
        }

        .filter-tab-btn.active .count-tag {
          background-color: rgba(255, 255, 255, 0.2);
          opacity: 1;
        }

        .portfolio-editorial-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 1.75rem;
        }

        .portfolio-empty-state {
          text-align: center;
          padding: 4rem 1rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .portfolio-editorial-grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
}
