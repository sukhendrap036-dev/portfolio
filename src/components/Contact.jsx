import React, { useState } from "react";
import { Mail, MapPin, Send, ArrowDown, CheckCircle2, ArrowUpRight } from "lucide-react";
import { profileData } from "../data/profileData";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "Social Media / Creative Campaign",
    message: ""
  });
  const [formStatus, setFormStatus] = useState("idle"); // 'idle' | 'sending' | 'success'
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setErrorMessage("Please complete all required fields before submitting.");
      return;
    }

    setFormStatus("sending");
    // Simulate frontend submission feedback
    setTimeout(() => {
      setFormStatus("success");
      setFormState({
        name: "",
        email: "",
        projectType: "Social Media / Creative Campaign",
        message: ""
      });
    }, 600);
  };

  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="contact" className="section-wrapper contact-section" aria-label="Contact and Inquiries">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="editorial-eyebrow">
            <span>GET IN TOUCH</span>
          </div>
          <h2>Have a project in mind? Let's create something meaningful.</h2>
          <p className="section-subtitle">
            Whether it's a creative campaign, social media content, visual design or digital marketing project, I'd be happy to connect.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="contact-grid">
          {/* Left Column: Direct Inquiries & Details */}
          <div className="contact-info-panel">
            <div className="info-block">
              <span className="info-block-label">DIRECT EMAIL</span>
              <a
                href={`mailto:${profileData.email}`}
                className="info-email-link"
                aria-label={`Send email to ${profileData.email}`}
              >
                <Mail size={18} className="email-icon" />
                <span>{profileData.email}</span>
                <ArrowUpRight size={15} className="arrow-icon" />
              </a>
            </div>

            <div className="info-block">
              <span className="info-block-label">LOCATION & BASE</span>
              <div className="info-location">
                <MapPin size={18} className="location-icon" />
                <span>{profileData.location}</span>
              </div>
            </div>

            <div className="info-block">
              <span className="info-block-label">CURRENT AVAILABILITY</span>
              <div className="info-availability">
                <span className="avail-dot" aria-hidden="true" />
                <span>Open for Full-Time Roles, Creative Projects & Brand Collaborations</span>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="contact-direct-actions">
              <a
                href={`mailto:${profileData.email}?subject=Project Collaboration Inquiry`}
                className="btn btn-primary"
              >
                <span>Start a Conversation</span>
                <Mail size={16} />
              </a>

              <button
                type="button"
                onClick={scrollToWork}
                className="btn btn-secondary"
              >
                <span>View My Work</span>
                <ArrowDown size={16} className="arrow-icon" />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="contact-form-panel">
            <div className="form-card">
              <div className="form-card-header">
                <h3 className="form-title">Send a Direct Message</h3>
                <p className="form-sub">Feel free to share brief details regarding your project scope or opportunity.</p>
              </div>

              {formStatus === "success" ? (
                <div className="form-success-box" role="alert">
                  <CheckCircle2 size={32} className="success-icon" />
                  <h4>Message Sent Successfully</h4>
                  <p>Thank you for reaching out! Your message has been received and Sukhendra will respond promptly.</p>
                  <button
                    onClick={() => setFormStatus("idle")}
                    className="btn btn-secondary"
                    style={{ marginTop: "1rem" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  {errorMessage && (
                    <div className="form-error-alert" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  <div className="form-field">
                    <label htmlFor="name" className="field-label">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="field-input"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="field-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@example.com"
                      className="field-input"
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="projectType" className="field-label">
                      Inquiry Category
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formState.projectType}
                      onChange={handleChange}
                      className="field-select"
                    >
                      <option value="Social Media / Creative Campaign">Social Media / Creative Campaign</option>
                      <option value="Video Editing & Short-Form Reels">Video Editing & Short-Form Reels</option>
                      <option value="Graphic Design / Brand Assets">Graphic Design / Brand Assets</option>
                      <option value="Performance Digital Marketing">Performance Digital Marketing</option>
                      <option value="Full-Time / Freelance Opportunity">Full-Time / Freelance Opportunity</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="message" className="field-label">
                      Project Details or Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell me about your brand, goals, or role requirement..."
                      className="field-textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "sending"}
                    className="btn btn-primary form-submit-btn"
                  >
                    <span>{formStatus === "sending" ? "Transmitting..." : "Send Message"}</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-surface-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: clamp(2rem, 5vw, 4rem);
          align-items: start;
        }

        .contact-info-panel {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .info-block {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .info-block-label {
          font-family: var(--font-editorial);
          font-size: 0.685rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .info-email-link {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--accent-primary);
          text-decoration: none;
          transition: color var(--duration-fast);
        }

        .info-email-link:hover {
          color: var(--accent-hover);
        }

        .email-icon {
          color: var(--accent-primary);
        }

        .info-location {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .location-icon {
          color: var(--accent-primary);
        }

        .info-availability {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.925rem;
          color: var(--text-secondary);
        }

        .avail-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #10B981;
          flex-shrink: 0;
        }

        .contact-direct-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          padding-top: 1rem;
          border-top: 1px solid var(--border-subtle);
        }

        /* Form Panel */
        .form-card {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: clamp(1.5rem, 3vw, 2.25rem);
          box-shadow: var(--shadow-sm);
        }

        .form-card-header {
          margin-bottom: 1.5rem;
        }

        .form-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .form-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .field-label {
          font-family: var(--font-editorial);
          font-size: 0.725rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }

        .field-input, .field-select, .field-textarea {
          font-family: var(--font-main);
          font-size: 0.925rem;
          color: var(--text-primary);
          background-color: var(--bg-surface-subtle);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xs);
          padding: 0.75rem 0.95rem;
          transition: border-color var(--duration-fast), background-color var(--duration-fast);
        }

        .field-input:focus, .field-select:focus, .field-textarea:focus {
          outline: none;
          border-color: var(--accent-primary);
          background-color: #FFFFFF;
        }

        .field-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .form-submit-btn {
          width: 100%;
          padding: 0.9rem;
          margin-top: 0.5rem;
        }

        .form-error-alert {
          padding: 0.75rem 1rem;
          background-color: #FEF2F2;
          border: 1px solid #FCA5A5;
          color: #991B1B;
          font-size: 0.825rem;
          border-radius: var(--radius-xs);
        }

        .form-success-box {
          text-align: center;
          padding: 2.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .success-icon {
          color: #10B981;
        }

        .form-success-box h4 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .form-success-box p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          max-width: 400px;
        }

        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
