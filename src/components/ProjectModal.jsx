import React, { useEffect, useRef, useState } from "react";
import { X, Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, Layers, Tag, Calendar, UserCheck, ArrowRight } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    // Handle Escape key
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    // Prevent body scrolling while modal is open
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    // Focus close button on mount for accessibility
    const closeBtn = modalRef.current?.querySelector(".modal-close-btn");
    closeBtn?.focus();

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const isVideo = project.type === "video";

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-container glass-panel" ref={modalRef}>
        {/* Modal Top Control Bar */}
        <div className="modal-top-bar">
          <div className="modal-header-meta">
            <span className="modal-category">{project.categoryLabel}</span>
            <span className="modal-sep">/</span>
            <span className="modal-year">{project.year}</span>
          </div>

          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close project modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-scroll-area">
          {/* Main Media Showcase */}
          <div className="modal-media-showcase">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="modal-img-full"
              />
            ) : isVideo ? (
              /* High-End Video Player Preview Simulation */
              <div className="video-player-frame">
                <div className="video-viewport">
                  {/* Video Stage Graphic */}
                  <div className="video-stage">
                    <div className="video-stage-badge">
                      <Play size={18} fill="currentColor" />
                      <span>{project.previewTheme?.tag || "45s High-Retention Reel"}</span>
                    </div>
                    <div className="video-stage-title">{project.title}</div>
                    <div className="video-stage-sub">
                      {isPlaying ? "Simulated Video Playback Active" : "Click Play to Preview Timeline Motion"}
                    </div>
                  </div>

                  {/* Player Overlay Controls */}
                  <div className="player-controls-bar">
                    <button
                      className="player-btn"
                      onClick={() => setIsPlaying(!isPlaying)}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" />}
                    </button>

                    {/* Timeline Scrubber */}
                    <div className="player-timeline" role="progressbar" aria-valuenow={isPlaying ? 60 : 25}>
                      <div
                        className="player-progress"
                        style={{ width: isPlaying ? "65%" : "30%" }}
                      />
                    </div>

                    <span className="player-time">00:15 / 00:45</span>

                    <button
                      className="player-btn"
                      onClick={() => setIsMuted(!isMuted)}
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  </div>
                </div>

                <div className="player-notice">
                  <span>To connect a live video, provide an MP4 file path or video embed URL in <code>/src/data/portfolioData.js</code>.</span>
                </div>
              </div>
            ) : (
              /* Graphic Design / Editorial Showcase Frame */
              <div className="design-showcase-frame">
                <div className="design-viewport" style={{ backgroundColor: project.previewTheme?.palette?.bg || "#F5F6F8" }}>
                  <div className="viewport-lines" />
                  <div className="viewport-center">
                    <div className="viewport-pill">{project.previewTheme?.accentText || project.title}</div>
                    <p className="viewport-sub">{project.previewTheme?.subtitle || "Editorial Visual Specification"}</p>
                  </div>
                </div>
                <div className="player-notice">
                  <span>To showcase your actual design files, place images in <code>/public/portfolio/</code> and update <code>image</code> in <code>portfolioData.js</code>.</span>
                </div>
              </div>
            )}
          </div>

          {/* Project Details Content */}
          <div className="modal-content-grid">
            <div className="modal-main-column">
              <h2 id="modal-title" className="modal-title">
                {project.title}
              </h2>

              <div className="modal-section-block">
                <h4 className="modal-section-heading">Project Overview</h4>
                <p className="modal-text">{project.overview}</p>
              </div>

              <div className="modal-section-block">
                <h4 className="modal-section-heading">Creative Approach & Execution</h4>
                <p className="modal-text">{project.creativeApproach}</p>
              </div>
            </div>

            {/* Sidebar Metadata */}
            <aside className="modal-sidebar">
              <div className="sidebar-group">
                <span className="sidebar-label">
                  <UserCheck size={13} className="sidebar-icon" /> Role
                </span>
                <span className="sidebar-val">{project.role}</span>
              </div>

              <div className="sidebar-group">
                <span className="sidebar-label">
                  <Calendar size={13} className="sidebar-icon" /> Year
                </span>
                <span className="sidebar-val">{project.year}</span>
              </div>

              <div className="sidebar-group">
                <span className="sidebar-label">
                  <Tag size={13} className="sidebar-icon" /> Category
                </span>
                <span className="sidebar-val">{project.categoryLabel}</span>
              </div>

              <div className="sidebar-group">
                <span className="sidebar-label">
                  <Layers size={13} className="sidebar-icon" /> Tools Used
                </span>
                <div className="sidebar-tools-list">
                  {project.tools.map((t, idx) => (
                    <span key={idx} className="tag-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="sidebar-cta-box">
                <div className="cta-box-title">Need a similar project?</div>
                <p className="cta-box-text">Let's discuss creative direction and campaign execution.</p>
                <a
                  href={`mailto:sp7114889@gmail.com?subject=Project Inquiry: ${encodeURIComponent(project.title)}`}
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "0.65rem 1rem", fontSize: "0.85rem" }}
                >
                  <span>Inquire via Email</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background-color: rgba(18, 19, 22, 0.6);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: modalFadeIn 0.25s var(--ease-editorial);
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-container {
          background-color: #FFFFFF;
          border-radius: var(--radius-lg);
          max-width: 900px;
          width: 100%;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-modal);
          overflow: hidden;
          animation: modalScaleUp 0.28s var(--ease-editorial);
        }

        @keyframes modalScaleUp {
          from { transform: scale(0.96); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .modal-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-subtle);
          background-color: #FFFFFF;
        }

        .modal-header-meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-editorial);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .modal-category {
          color: var(--accent-primary);
        }

        .modal-sep {
          color: var(--border-medium);
        }

        .modal-year {
          color: var(--text-muted);
        }

        .modal-close-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: var(--radius-xs);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          background-color: var(--bg-surface-subtle);
          transition: all var(--duration-fast);
        }

        .modal-close-btn:hover {
          color: var(--text-primary);
          background-color: #ECEEF2;
          border-color: var(--border-medium);
        }

        .modal-scroll-area {
          overflow-y: auto;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        /* Showcase Media */
        .modal-media-showcase {
          width: 100%;
          border-radius: var(--radius-md);
          overflow: hidden;
          border: 1px solid var(--border-subtle);
          background-color: var(--bg-surface-subtle);
        }

        .modal-img-full {
          width: 100%;
          max-height: 480px;
          object-fit: cover;
          display: block;
        }

        /* Video Simulation */
        .video-player-frame {
          display: flex;
          flex-direction: column;
        }

        .video-viewport {
          position: relative;
          min-height: 320px;
          background-color: #0E1013;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          color: #FFFFFF;
        }

        .video-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin-top: auto;
          margin-bottom: auto;
          text-align: center;
          gap: 0.75rem;
        }

        .video-stage-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--accent-primary);
          color: #FFFFFF;
          padding: 0.4rem 0.9rem;
          border-radius: 999px;
          font-family: var(--font-editorial);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .video-stage-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        .video-stage-sub {
          font-size: 0.8rem;
          color: #9CA3AF;
        }

        .player-controls-bar {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          background-color: rgba(26, 28, 33, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.6rem 1rem;
          border-radius: var(--radius-sm);
        }

        .player-btn {
          color: #FFFFFF;
          display: flex;
          align-items: center;
          padding: 0.2rem;
        }

        .player-timeline {
          flex: 1;
          height: 4px;
          background-color: rgba(255, 255, 255, 0.25);
          border-radius: 2px;
          overflow: hidden;
          cursor: pointer;
        }

        .player-progress {
          height: 100%;
          background-color: var(--accent-primary);
        }

        .player-time {
          font-family: var(--font-editorial);
          font-size: 0.725rem;
          color: #D1D5DB;
        }

        .player-notice {
          padding: 0.65rem 1rem;
          background-color: #F8F9FA;
          border-top: 1px solid var(--border-subtle);
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .player-notice code {
          background-color: #EAECEF;
          padding: 0.1rem 0.35rem;
          border-radius: 3px;
          color: var(--accent-primary);
          font-family: monospace;
        }

        /* Design Viewport */
        .design-showcase-frame {
          display: flex;
          flex-direction: column;
        }

        .design-viewport {
          min-height: 280px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .viewport-lines {
          position: absolute;
          inset: 0;
          background-size: 24px 24px;
          background-image:
            linear-gradient(to right, rgba(209, 213, 219, 0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(209, 213, 219, 0.4) 1px, transparent 1px);
        }

        .viewport-center {
          position: relative;
          z-index: 1;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .viewport-pill {
          font-family: var(--font-editorial);
          font-size: 1.15rem;
          font-weight: 700;
          background-color: #FFFFFF;
          border: 1px solid var(--border-medium);
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-xs);
          color: var(--accent-primary);
          box-shadow: var(--shadow-sm);
        }

        .viewport-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        /* Content Grid */
        .modal-content-grid {
          display: grid;
          grid-template-columns: 1.4fr 0.85fr;
          gap: 2rem;
          align-items: start;
        }

        .modal-main-column {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }

        .modal-title {
          font-size: 1.65rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.25;
        }

        .modal-section-block {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .modal-section-heading {
          font-family: var(--font-editorial);
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-primary);
        }

        .modal-text {
          font-size: 0.925rem;
          line-height: 1.65;
          color: var(--text-secondary);
        }

        /* Sidebar */
        .modal-sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          padding: 1.25rem;
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-sm);
        }

        .sidebar-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .sidebar-label {
          font-family: var(--font-editorial);
          font-size: 0.675rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .sidebar-icon {
          color: var(--accent-primary);
        }

        .sidebar-val {
          font-size: 0.885rem;
          color: var(--text-primary);
          font-weight: 600;
        }

        .sidebar-tools-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-top: 0.2rem;
        }

        .sidebar-cta-box {
          margin-top: 0.5rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .cta-box-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .cta-box-text {
          font-size: 0.775rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        @media (max-width: 768px) {
          .modal-container {
            max-height: 98vh;
            border-radius: var(--radius-sm);
          }
          .modal-backdrop {
            padding: 0.5rem;
          }
          .modal-content-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
