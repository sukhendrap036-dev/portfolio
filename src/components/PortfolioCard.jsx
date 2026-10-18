import React, { useState } from "react";
import { ArrowUpRight, Play, Eye, Film, Sparkles, Layers } from "lucide-react";

export default function PortfolioCard({ item, onSelect }) {
  const [imageError, setImageError] = useState(false);

  const isVideo = item.type === "video";

  return (
    <article
      className="portfolio-card"
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-haspopup="dialog"
      aria-label={`View details for ${item.title}`}
    >
      {/* Media Preview Box */}
      <div className={`media-frame aspect-${item.aspectRatio.replace("/", "-")}`}>
        {item.image && !imageError ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            onError={() => setImageError(true)}
            className="card-media-img"
          />
        ) : (
          /* Editorial Architectural Canvas Placeholder */
          <div
            className="editorial-canvas"
            style={{
              backgroundColor: item.previewTheme?.palette?.bg || "#F5F6F8",
              borderColor: item.previewTheme?.palette?.border || "#E2E5E8",
            }}
          >
            {/* Architectural Grid Lines */}
            <div className="canvas-grid-lines" />

            {/* Top Bar inside canvas */}
            <div className="canvas-header">
              <span className="canvas-category-tag">
                {isVideo ? <Film size={11} className="tag-icon" /> : <Layers size={11} className="tag-icon" />}
                {item.previewTheme?.tag || item.categoryLabel}
              </span>
              <span className="canvas-year">{item.year}</span>
            </div>

            {/* Center Editorial Visual */}
            <div className="canvas-body">
              <div
                className="canvas-accent-pill"
                style={{
                  color: item.previewTheme?.palette?.accent || "#0C4A54",
                  borderColor: item.previewTheme?.palette?.accent || "#0C4A54",
                }}
              >
                {item.previewTheme?.accentText || item.title}
              </div>
              <div className="canvas-subtitle">
                {item.previewTheme?.subtitle || "Editorial Creative Specification"}
              </div>
            </div>

            {/* Video Play Overlay Indicator if Video */}
            {isVideo && (
              <div className="video-play-indicator" aria-label="Video Project">
                <Play size={16} fill="currentColor" />
                <span>VIDEO PREVIEW</span>
              </div>
            )}

            {/* Bottom Meta Bar */}
            <div className="canvas-footer">
              <span className="slot-hint">Ready for Project Asset</span>
              <span className="canvas-tools-count">{item.tools.length} Tools</span>
            </div>
          </div>
        )}

        {/* Hover Action Badge */}
        <div className="media-hover-overlay">
          <div className="hover-view-badge">
            <span>Explore Case</span>
            <ArrowUpRight size={14} />
          </div>
        </div>
      </div>

      {/* Card Information */}
      <div className="card-info">
        <div className="info-meta">
          <span className="category-pill">{item.categoryLabel}</span>
          <span className="year-pill">{item.year}</span>
        </div>

        <h3 className="card-title">{item.title}</h3>
        <p className="card-description">{item.description}</p>

        {/* Tools Tags */}
        <div className="card-tools">
          {item.tools.map((tool, idx) => (
            <span key={idx} className="tool-tag">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .portfolio-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.3s var(--ease-editorial),
                      border-color 0.3s var(--ease-editorial),
                      box-shadow 0.3s var(--ease-editorial);
          position: relative;
        }

        .portfolio-card:hover, .portfolio-card:focus-visible {
          transform: translateY(-4px);
          border-color: var(--accent-primary);
          box-shadow: var(--shadow-lg);
        }

        .media-frame {
          position: relative;
          width: 100%;
          overflow: hidden;
          background-color: var(--bg-surface-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }

        .aspect-16-9 {
          aspect-ratio: 16 / 9;
        }
        .aspect-4-5 {
          aspect-ratio: 4 / 5;
        }
        .aspect-1-1 {
          aspect-ratio: 1 / 1;
        }
        .aspect-9-16 {
          aspect-ratio: 9 / 16;
          max-height: 480px;
        }

        .card-media-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s var(--ease-editorial);
        }

        .portfolio-card:hover .card-media-img {
          transform: scale(1.03);
        }

        /* Editorial Canvas Placeholder */
        .editorial-canvas {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.25rem;
          position: relative;
          transition: transform 0.3s var(--ease-editorial);
        }

        .portfolio-card:hover .editorial-canvas {
          transform: scale(1.015);
        }

        .canvas-grid-lines {
          position: absolute;
          inset: 0;
          background-size: 20px 20px;
          background-image:
            linear-gradient(to right, rgba(209, 213, 219, 0.35) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(209, 213, 219, 0.35) 1px, transparent 1px);
          opacity: 0.7;
          pointer-events: none;
        }

        .canvas-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 1;
        }

        .canvas-category-tag {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-secondary);
          background-color: rgba(255, 255, 255, 0.9);
          border: 1px solid var(--border-subtle);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-xs);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
        }

        .tag-icon {
          color: var(--accent-primary);
        }

        .canvas-year {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .canvas-body {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.4rem;
        }

        .canvas-accent-pill {
          font-family: var(--font-editorial);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          background-color: #FFFFFF;
          border: 1px solid;
          padding: 0.4rem 0.75rem;
          border-radius: var(--radius-xs);
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
          line-height: 1.25;
        }

        .canvas-subtitle {
          font-size: 0.725rem;
          color: var(--text-secondary);
          font-weight: 500;
          background-color: rgba(255, 255, 255, 0.85);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-xs);
        }

        .video-play-indicator {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background-color: var(--accent-primary);
          color: #FFFFFF;
          padding: 0.4rem 0.8rem;
          border-radius: 999px;
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          box-shadow: var(--shadow-md);
          z-index: 2;
        }

        .canvas-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 1;
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        .slot-hint {
          font-family: var(--font-editorial);
          font-size: 0.6rem;
          color: var(--text-muted);
          letter-spacing: 0.04em;
        }

        .canvas-tools-count {
          font-family: var(--font-editorial);
          font-weight: 600;
        }

        /* Hover Overlay */
        .media-hover-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(18, 19, 22, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.25s var(--ease-editorial);
          z-index: 3;
        }

        .portfolio-card:hover .media-hover-overlay {
          opacity: 1;
        }

        .hover-view-badge {
          background-color: #FFFFFF;
          color: var(--text-primary);
          font-family: var(--font-main);
          font-size: 0.825rem;
          font-weight: 600;
          padding: 0.6rem 1.1rem;
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          box-shadow: var(--shadow-md);
          transform: translateY(6px);
          transition: transform 0.25s var(--ease-editorial);
        }

        .portfolio-card:hover .hover-view-badge {
          transform: translateY(0);
        }

        /* Card Info */
        .card-info {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .info-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .category-pill {
          font-family: var(--font-editorial);
          font-size: 0.675rem;
          font-weight: 700;
          color: var(--accent-primary);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .year-pill {
          font-family: var(--font-editorial);
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.4rem;
          line-height: 1.35;
        }

        .card-description {
          font-size: 0.85rem;
          line-height: 1.55;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          flex-grow: 1;
        }

        .card-tools {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-subtle);
        }

        .tool-tag {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          color: var(--text-secondary);
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-xs);
        }
      `}</style>
    </article>
  );
}
