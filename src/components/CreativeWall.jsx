import React, { useState, useEffect } from "react";
import { Sparkles, Play, Hash, MoveRight, Eye, Film, Type, Layout } from "lucide-react";

export default function CreativeWall() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mediaQuery.matches) {
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="section-wrapper creative-wall-section" aria-label="Visual Creative Playground">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>VISUAL PLAYGROUND</span>
          </div>
          <h2>Creative Moodboard & Fragments</h2>
          <p className="section-subtitle">
            An editorial canvas showcasing ongoing typographic studies, micro-content experiments, and video framing fragments.
          </p>
        </div>

        {/* Asymmetrical Editorial Moodboard Grid */}
        <div className="wall-grid">
          {/* Tile 1: Typographic Specimen */}
          <div
            className="wall-tile tile-type"
            style={{
              transform: `translateY(${(scrollY % 400) * 0.04 - 8}px)`,
            }}
          >
            <div className="tile-badge">
              <Type size={11} />
              <span>TYPOGRAPHY STUDY</span>
            </div>
            <div className="type-hero-char">Aa</div>
            <div className="type-meta">
              <span className="type-name">Space Grotesk</span>
              <span className="type-rule">Monospaced Clarity · 0.08em Kerning</span>
            </div>
            <div className="type-specimen-text">
              "Clarity is the ultimate sophistication in performance creative."
            </div>
          </div>

          {/* Tile 2: Video Timeline Frame Fragment */}
          <div
            className="wall-tile tile-video"
            style={{
              transform: `translateY(${(scrollY % 500) * -0.05 + 5}px)`,
            }}
          >
            <div className="tile-badge">
              <Film size={11} />
              <span>MOTION & PACING</span>
            </div>
            <div className="video-cut-frame">
              <div className="cut-header">
                <span className="cut-title">HOOK SEQUENCER</span>
                <span className="cut-time">00:02.14</span>
              </div>
              <div className="cut-waveforms">
                <div className="wave-bar h-1" />
                <div className="wave-bar h-3" />
                <div className="wave-bar h-5 active" />
                <div className="wave-bar h-4" />
                <div className="wave-bar h-2" />
                <div className="wave-bar h-6 active" />
                <div className="wave-bar h-3" />
              </div>
              <div className="cut-annotation">
                <span>Beat-Synchronized Cut</span>
                <span>Sub-frame audio alignment</span>
              </div>
            </div>
          </div>

          {/* Tile 3: Social Frame Mockup */}
          <div
            className="wall-tile tile-social"
            style={{
              transform: `translateY(${(scrollY % 600) * 0.03 - 4}px)`,
            }}
          >
            <div className="tile-badge">
              <Layout size={11} />
              <span>SOCIAL RATIO TEST</span>
            </div>
            <div className="social-frame-box">
              <div className="social-mock-header">
                <div className="mock-avatar" />
                <div className="mock-handle">@iquanta_community</div>
              </div>
              <div className="social-mock-body">
                <div className="mock-headline">7 Principles of Visual Retention</div>
                <div className="mock-tags">#DigitalMarketing #DesignSystems</div>
              </div>
              <div className="social-mock-footer">
                <span className="mock-metric">High Save Target</span>
                <span className="mock-ratio">4:5 Aspect</span>
              </div>
            </div>
          </div>

          {/* Tile 4: Palette & Tone Architecture */}
          <div
            className="wall-tile tile-palette"
            style={{
              transform: `translateY(${(scrollY % 450) * -0.04 + 6}px)`,
            }}
          >
            <div className="tile-badge">
              <span>COLOR DISCIPLINE</span>
            </div>
            <div className="swatch-strip">
              <div className="swatch-item">
                <div className="swatch-box" style={{ backgroundColor: "#0C4A54" }} />
                <span className="swatch-hex">#0C4A54</span>
                <span className="swatch-name">Deep Teal</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-box" style={{ backgroundColor: "#121316" }} />
                <span className="swatch-hex">#121316</span>
                <span className="swatch-name">Charcoal</span>
              </div>
              <div className="swatch-item">
                <div className="swatch-box" style={{ backgroundColor: "#FBFBFA" }} />
                <span className="swatch-hex">#FBFBFA</span>
                <span className="swatch-name">Warm Base</span>
              </div>
            </div>
            <div className="palette-note">
              No decorative gradients. Pure solid pigments engineered for high readability and contrast.
            </div>
          </div>

          {/* Tile 5: Performance Metric Principle */}
          <div
            className="wall-tile tile-quote"
            style={{
              transform: `translateY(${(scrollY % 550) * 0.05 - 6}px)`,
            }}
          >
            <div className="tile-badge">
              <span>FOUNDATIONAL PRINCIPLE</span>
            </div>
            <blockquote className="quote-text">
              "Great design isn't about adding elements until there is nothing left to add, but removing friction until the message is unmistakable."
            </blockquote>
            <div className="quote-author">— Sukhendra Patel</div>
          </div>
        </div>
      </div>

      <style>{`
        .creative-wall-section {
          background-color: var(--bg-page);
          border-bottom: 1px solid var(--border-subtle);
          overflow: hidden;
        }

        .wall-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .wall-tile {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s ease-out, border-color var(--duration-fast), box-shadow var(--duration-fast);
        }

        .wall-tile:hover {
          border-color: var(--border-medium);
          box-shadow: var(--shadow-md);
        }

        .tile-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-primary);
          background-color: var(--accent-subtle);
          padding: 0.2rem 0.55rem;
          border-radius: var(--radius-xs);
          align-self: flex-start;
          margin-bottom: 1.25rem;
        }

        /* Tile 1: Typographic */
        .tile-type {
          grid-column: span 5;
        }

        .type-hero-char {
          font-family: var(--font-editorial);
          font-size: 3.75rem;
          font-weight: 700;
          color: var(--accent-primary);
          line-height: 1;
          margin-bottom: 0.75rem;
        }

        .type-meta {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          margin-bottom: 0.85rem;
        }

        .type-name {
          font-family: var(--font-editorial);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .type-rule {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .type-specimen-text {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-style: italic;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-subtle);
        }

        /* Tile 2: Video */
        .tile-video {
          grid-column: span 7;
        }

        .video-cut-frame {
          background-color: #F8F9FA;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .cut-header {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-editorial);
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-secondary);
        }

        .cut-time {
          color: var(--accent-primary);
        }

        .cut-waveforms {
          display: flex;
          align-items: flex-end;
          gap: 6px;
          height: 36px;
          padding: 0.25rem 0;
        }

        .wave-bar {
          flex: 1;
          background-color: var(--border-medium);
          border-radius: 2px;
          transition: height 0.3s;
        }

        .wave-bar.h-1 { height: 25%; }
        .wave-bar.h-2 { height: 40%; }
        .wave-bar.h-3 { height: 60%; }
        .wave-bar.h-4 { height: 75%; }
        .wave-bar.h-5 { height: 90%; }
        .wave-bar.h-6 { height: 100%; }

        .wave-bar.active {
          background-color: var(--accent-primary);
        }

        .cut-annotation {
          display: flex;
          justify-content: space-between;
          font-size: 0.725rem;
          color: var(--text-muted);
          font-family: var(--font-editorial);
          border-top: 1px dashed var(--border-subtle);
          padding-top: 0.5rem;
        }

        /* Tile 3: Social Frame */
        .tile-social {
          grid-column: span 4;
        }

        .social-frame-box {
          background-color: #FFFFFF;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .social-mock-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .mock-avatar {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background-color: var(--accent-primary);
        }

        .mock-handle {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .mock-headline {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
        }

        .mock-tags {
          font-size: 0.725rem;
          color: var(--accent-primary);
        }

        .social-mock-footer {
          display: flex;
          justify-content: space-between;
          font-size: 0.675rem;
          font-family: var(--font-editorial);
          color: var(--text-muted);
          border-top: 1px solid var(--border-subtle);
          padding-top: 0.5rem;
        }

        /* Tile 4: Palette */
        .tile-palette {
          grid-column: span 4;
        }

        .swatch-strip {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .swatch-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .swatch-box {
          height: 48px;
          border-radius: var(--radius-xs);
          border: 1px solid var(--border-subtle);
        }

        .swatch-hex {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .swatch-name {
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        .palette-note {
          font-size: 0.775rem;
          color: var(--text-secondary);
          line-height: 1.45;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-subtle);
        }

        /* Tile 5: Quote */
        .tile-quote {
          grid-column: span 4;
          justify-content: space-between;
        }

        .quote-text {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-primary);
          font-weight: 500;
          margin-bottom: 1rem;
        }

        .quote-author {
          font-family: var(--font-editorial);
          font-size: 0.725rem;
          font-weight: 700;
          color: var(--accent-primary);
          letter-spacing: 0.05em;
        }

        @media (max-width: 980px) {
          .tile-type { grid-column: span 12; }
          .tile-video { grid-column: span 12; }
          .tile-social { grid-column: span 6; }
          .tile-palette { grid-column: span 6; }
          .tile-quote { grid-column: span 12; }
        }

        @media (max-width: 640px) {
          .tile-social { grid-column: span 12; }
          .tile-palette { grid-column: span 12; }
        }
      `}</style>
    </section>
  );
}
