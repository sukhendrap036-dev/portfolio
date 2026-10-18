import React, { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight, Play, Sparkles, Layers, Sliders } from "lucide-react";
import { profileData } from "../data/profileData";

export default function Hero() {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate mouse position relative to window center (-1 to 1)
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x, y });
    };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mediaQuery.matches) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="hero-section" aria-label="Hero Introduction">
      <div className="container hero-container">
        {/* Left Column: Editorial Content */}
        <div className="hero-content">
          <div className="editorial-eyebrow">
            <span>SUKHENDRA PATEL · NAGPUR, IN</span>
          </div>

          <h1 className="hero-headline">
            Creative Thinking.
            <span className="hero-headline-sub"> Visual Storytelling.</span>
            <span className="hero-headline-focus"> Performance-Driven Marketing.</span>
          </h1>

          <p className="hero-lead">
            {profileData.bio}
          </p>

          {/* Descriptors Tags */}
          <div className="hero-descriptors" aria-label="Core Competencies">
            {profileData.descriptors.map((desc, idx) => (
              <span key={idx} className="descriptor-pill">
                {desc}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-actions">
            <button
              onClick={() => scrollTo("work")}
              className="btn btn-primary"
            >
              <span>View My Work</span>
              <ArrowDown size={16} className="arrow-icon" />
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="btn btn-secondary"
            >
              <span>Let's Connect</span>
              <ArrowUpRight size={16} className="arrow-icon" />
            </button>
          </div>

          {/* Role Status Meta */}
          <div className="hero-status-bar">
            <div className="status-indicator">
              <span className="status-dot" aria-hidden="true" />
              <span className="status-label">
                Social Media Marketing Executive at <strong>iQuanta</strong>
              </span>
            </div>
            <span className="status-divider">|</span>
            <span className="status-sub">BCCA 2026</span>
          </div>
        </div>

        {/* Right Column: Designer's Workspace / Creative Board */}
        <div className="hero-board-wrapper" aria-hidden="true">
          <div
            className="creative-board"
            style={{
              transform: `translate3d(${mouseOffset.x * 12}px, ${mouseOffset.y * 12}px, 0)`,
            }}
          >
            {/* Background Subtle Grid Canvas */}
            <div className="board-grid-bg" />

            {/* Layer 1: Editorial Typography Specimen Card */}
            <div
              className="board-card card-typography"
              style={{
                transform: `translate3d(${mouseOffset.x * -18}px, ${mouseOffset.y * -14}px, 0)`,
              }}
            >
              <div className="card-header-bar">
                <span className="card-dot" />
                <span className="card-label">TYPOGRAPHY & COMPOSITION</span>
                <span className="card-meta">01/04</span>
              </div>
              <div className="type-specimen">
                <span className="type-char">Aa</span>
                <div className="type-details">
                  <div className="type-lead">Visual Hierarchy</div>
                  <div className="type-sub">Swiss 8pt Grid · Space Grotesk</div>
                </div>
              </div>
              <div className="card-hairlines">
                <div className="hairline-bar" style={{ width: "88%" }} />
                <div className="hairline-bar" style={{ width: "64%" }} />
              </div>
            </div>

            {/* Layer 2: Video Editing Timeline Card */}
            <div
              className="board-card card-video"
              style={{
                transform: `translate3d(${mouseOffset.x * 16}px, ${mouseOffset.y * 20}px, 0)`,
              }}
            >
              <div className="card-header-bar">
                <span className="card-icon"><Play size={10} fill="currentColor" /></span>
                <span className="card-label">NLE TIMELINE · PREMIERE PRO</span>
                <span className="badge-reel">00:45:00</span>
              </div>
              <div className="timeline-tracks">
                <div className="track track-video">
                  <span className="track-title">V1</span>
                  <div className="track-block clip-1">Hook Cut</div>
                  <div className="track-block clip-2">Curriculum B-Roll</div>
                  <div className="track-block clip-3">CTA</div>
                </div>
                <div className="track track-audio">
                  <span className="track-title">A1</span>
                  <div className="waveform-bar" />
                  <div className="waveform-bar active" />
                  <div className="waveform-bar" />
                </div>
              </div>
              <div className="timeline-meta">
                <span>4K / 9:16 Vertical</span>
                <span>CapCut & Premiere Pro</span>
              </div>
            </div>

            {/* Layer 3: Social & Performance Marketing Frame */}
            <div
              className="board-card card-marketing"
              style={{
                transform: `translate3d(${mouseOffset.x * -10}px, ${mouseOffset.y * 18}px, 0)`,
              }}
            >
              <div className="card-header-bar">
                <Sliders size={12} />
                <span className="card-label">PERFORMANCE CREATIVE</span>
                <span className="card-meta">A/B TEST</span>
              </div>
              <div className="marketing-preview">
                <div className="preview-tile active">
                  <div className="tile-eyebrow">VARIANT A</div>
                  <div className="tile-title">High Retention Hook</div>
                  <div className="tile-tag">Save-Rate Focus</div>
                </div>
                <div className="preview-tile">
                  <div className="tile-eyebrow">VARIANT B</div>
                  <div className="tile-title">Direct Benefit</div>
                  <div className="tile-tag">Click Focus</div>
                </div>
              </div>
            </div>

            {/* Layer 4: Minimal Geometric Architectural Accent */}
            <div
              className="board-card card-accent"
              style={{
                transform: `translate3d(${mouseOffset.x * 24}px, ${mouseOffset.y * -16}px, 0)`,
              }}
            >
              <div className="accent-inner">
                <span className="accent-brand">SP</span>
                <span className="accent-label">CREATIVE ARCHIVE 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: calc(100vh - var(--nav-height));
          padding-top: calc(var(--nav-height) + clamp(2.5rem, 5vw, 4.5rem));
          padding-bottom: clamp(3rem, 6vw, 6rem);
          display: flex;
          align-items: center;
          border-bottom: 1px solid var(--border-subtle);
          background-color: var(--bg-page);
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: center;
        }

        .hero-content {
          max-width: 650px;
        }

        .hero-headline {
          font-family: var(--font-main);
          font-size: clamp(2.35rem, 4.2vw, 3.6rem);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.035em;
          color: var(--text-primary);
          margin-bottom: 1.35rem;
        }

        .hero-headline-sub {
          display: block;
          color: var(--text-primary);
          font-weight: 700;
        }

        .hero-headline-focus {
          display: block;
          color: var(--accent-primary);
          font-weight: 700;
        }

        .hero-lead {
          font-size: clamp(1.05rem, 1.2vw, 1.2rem);
          color: var(--text-secondary);
          line-height: 1.62;
          margin-bottom: 1.75rem;
          max-width: 580px;
        }

        .hero-descriptors {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2.25rem;
        }

        .descriptor-pill {
          font-family: var(--font-editorial);
          font-size: 0.685rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--text-secondary);
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-xs);
          transition: border-color var(--duration-fast), color var(--duration-fast);
        }

        .descriptor-pill:hover {
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .hero-status-bar {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          font-size: 0.825rem;
          color: var(--text-muted);
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
        }

        .status-indicator {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          background-color: #10B981;
          border-radius: 50%;
        }

        .status-label strong {
          color: var(--text-primary);
          font-weight: 600;
        }

        .status-divider {
          color: var(--border-medium);
        }

        .status-sub {
          font-family: var(--font-editorial);
          font-size: 0.75rem;
        }

        /* Right Column: Creative Board */
        .hero-board-wrapper {
          position: relative;
          width: 100%;
          min-height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .creative-board {
          position: relative;
          width: 100%;
          max-width: 480px;
          height: 460px;
          transition: transform 0.15s ease-out;
        }

        .board-grid-bg {
          position: absolute;
          inset: 0;
          border: 1px dashed var(--border-subtle);
          border-radius: var(--radius-lg);
          background-size: 24px 24px;
          background-image:
            linear-gradient(to right, rgba(229, 231, 235, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(229, 231, 235, 0.4) 1px, transparent 1px);
          opacity: 0.8;
        }

        .board-card {
          position: absolute;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-md);
          transition: transform 0.2s ease-out, box-shadow var(--duration-fast);
        }

        .board-card:hover {
          box-shadow: var(--shadow-lg);
          border-color: var(--border-medium);
        }

        .card-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.6rem 0.85rem;
          border-bottom: 1px solid var(--border-subtle);
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }

        .card-dot {
          width: 6px;
          height: 6px;
          background-color: var(--accent-primary);
          border-radius: 50%;
        }

        /* Typography Card */
        .card-typography {
          top: 25px;
          left: 20px;
          width: 250px;
          padding: 0.25rem 0.25rem 0.85rem 0.25rem;
          z-index: 2;
        }

        .type-specimen {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem;
        }

        .type-char {
          font-family: var(--font-editorial);
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--accent-primary);
          line-height: 1;
        }

        .type-lead {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .type-sub {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .card-hairlines {
          padding: 0 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .hairline-bar {
          height: 3px;
          background-color: var(--bg-surface-subtle);
          border-radius: 1px;
        }

        /* Video Card */
        .card-video {
          bottom: 25px;
          right: 15px;
          width: 280px;
          padding: 0.25rem;
          z-index: 3;
        }

        .badge-reel {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          color: var(--accent-primary);
          background-color: var(--accent-subtle);
          padding: 0.15rem 0.4rem;
          border-radius: 2px;
        }

        .timeline-tracks {
          padding: 0.75rem 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .track {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .track-title {
          font-family: var(--font-editorial);
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--text-muted);
          width: 16px;
        }

        .track-block {
          font-size: 0.65rem;
          font-weight: 500;
          padding: 0.35rem 0.6rem;
          border-radius: 3px;
          white-space: nowrap;
        }

        .clip-1 {
          background-color: var(--accent-subtle);
          color: var(--accent-primary);
          border: 1px solid var(--accent-border);
        }

        .clip-2 {
          background-color: var(--bg-surface-subtle);
          color: var(--text-secondary);
          border: 1px solid var(--border-subtle);
        }

        .clip-3 {
          background-color: #F3F4F6;
          color: var(--text-primary);
          border: 1px solid var(--border-medium);
        }

        .track-audio {
          height: 14px;
          display: flex;
          gap: 4px;
          align-items: center;
        }

        .waveform-bar {
          flex: 1;
          height: 4px;
          background-color: var(--border-subtle);
          border-radius: 1px;
        }

        .waveform-bar.active {
          height: 10px;
          background-color: var(--accent-primary);
        }

        .timeline-meta {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0.85rem;
          border-top: 1px solid var(--border-subtle);
          font-size: 0.675rem;
          color: var(--text-muted);
        }

        /* Marketing Preview Card */
        .card-marketing {
          bottom: 155px;
          left: 10px;
          width: 230px;
          padding: 0.25rem;
          z-index: 1;
        }

        .marketing-preview {
          padding: 0.65rem 0.75rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
        }

        .preview-tile {
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xs);
          padding: 0.5rem;
        }

        .preview-tile.active {
          border-color: var(--accent-primary);
          background-color: var(--accent-subtle);
        }

        .tile-eyebrow {
          font-family: var(--font-editorial);
          font-size: 0.585rem;
          font-weight: 700;
          color: var(--accent-primary);
          margin-bottom: 0.2rem;
        }

        .tile-title {
          font-size: 0.675rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.25;
          margin-bottom: 0.25rem;
        }

        .tile-tag {
          font-size: 0.6rem;
          color: var(--text-muted);
        }

        /* Accent Card */
        .card-accent {
          top: 15px;
          right: 20px;
          padding: 0.65rem 0.85rem;
          background-color: var(--accent-primary);
          color: #FFFFFF;
          border-color: var(--accent-primary);
          z-index: 4;
        }

        .accent-inner {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .accent-brand {
          font-family: var(--font-editorial);
          font-size: 0.95rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }

        .accent-label {
          font-family: var(--font-editorial);
          font-size: 0.625rem;
          letter-spacing: 0.08em;
          opacity: 0.85;
        }

        @media (max-width: 980px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .hero-board-wrapper {
            min-height: 380px;
          }

          .creative-board {
            max-width: 100%;
            height: 380px;
          }

          .card-typography {
            left: 0;
            top: 10px;
            width: 220px;
          }

          .card-video {
            right: 0;
            bottom: 10px;
            width: 250px;
          }

          .card-marketing {
            left: 10px;
            bottom: 90px;
            width: 200px;
          }
        }

        @media (max-width: 540px) {
          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .hero-actions .btn {
            width: 100%;
          }

          .hero-status-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.4rem;
          }

          .status-divider {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
