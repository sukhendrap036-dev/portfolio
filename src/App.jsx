import React from "react";
import "./App.css";

// Components
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Portfolio from "./components/Portfolio";
import CreativeWall from "./components/CreativeWall";
import PerformanceApproach from "./components/PerformanceApproach";
import CreativeProcess from "./components/CreativeProcess";
import Experience from "./components/Experience";
import ToolsSection from "./components/ToolsSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="portfolio-app">
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* Subtle Desktop Custom Cursor */}
      <CustomCursor />

      {/* Sticky Editorial Header */}
      <Navbar />

      {/* Main Landmark */}
      <main id="main-content">
        <Hero />
        <About />
        <Capabilities />
        <Portfolio />
        <CreativeWall />
        <PerformanceApproach />
        <CreativeProcess />
        <Experience />
        <ToolsSection />
        <Contact />
      </main>

      {/* Minimal Editorial Footer */}
      <Footer />
    </div>
  );
}
