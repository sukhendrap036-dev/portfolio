import React, { useEffect, useState } from "react";

/**
 * CustomCursor - Subtle, non-intrusive cursor indicator for desktop devices.
 * Automatically disabled on touch screens and when prefers-reduced-motion is active.
 */
export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable for devices with fine pointer (mouse)
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!mediaQuery.matches || motionQuery.matches) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleElementHover = (e) => {
      const target = e.target;
      const isInteractive = target.closest("a, button, input, textarea, select, [role='button'], .interactive-hover");
      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleElementHover, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    let animationFrameId;
    const updateTrailing = () => {
      setTrailingPos((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.22,
          y: prev.y + dy * 0.22,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrailing);
    };
    animationFrameId = requestAnimationFrame(updateTrailing);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [position.x, position.y, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Primary Dot */}
      <div
        className="custom-cursor-dot"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      />
      {/* Trailing Ring */}
      <div
        className={`custom-cursor-ring ${isHovered ? "hovered" : ""}`}
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0) translate(-50%, -50%)`,
        }}
        aria-hidden="true"
      />
      <style>{`
        .custom-cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 5px;
          height: 5px;
          background-color: var(--accent-primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transition: width 0.2s, height 0.2s, opacity 0.2s;
        }
        .custom-cursor-ring {
          position: fixed;
          top: 0;
          left: 0;
          width: 26px;
          height: 26px;
          border: 1px solid rgba(12, 74, 84, 0.45);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transition: width 0.25s var(--ease-editorial), height 0.25s var(--ease-editorial), border-color 0.25s;
        }
        .custom-cursor-ring.hovered {
          width: 44px;
          height: 44px;
          border-color: var(--accent-primary);
          background-color: rgba(12, 74, 84, 0.05);
        }
        @media (max-width: 1024px), (hover: none) {
          .custom-cursor-dot, .custom-cursor-ring {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
