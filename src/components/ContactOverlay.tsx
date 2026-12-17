import React, { useState } from "react";
import { Mail, Send, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import "./Overlays.css";

export default function ContactOverlay({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setErrorMsg(null);

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(PERSONAL_INFO.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
            _subject: `New Portfolio Message from ${formData.name.trim()}`,
            _template: "table",
          }),
        }
      );

      const data = await res.json().catch(() => null);
      if (!res.ok || (data && data.success !== true && data.success !== "true")) {
        throw new Error(data?.message || "Failed to send message. Please try again.");
      }

      setFormData({ name: "", email: "", message: "" });
      setSubmitted(true);
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "Unable to send message right now.";
      setErrorMsg(msg);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="overlay-backdrop">
      <div className="overlay-window contact-window">
        <div className="overlay-header">
          <div className="header-title-group">
            <Mail className="header-icon" />
            <div>
              <h2>Get In Touch</h2>
              <p>Have a project, opportunity, or idea? Let's build together!</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Let's Connect</h3>
            <p>
              I am open to software development opportunities, freelance projects, and AI/Mobile application collaborations.
            </p>

            <div className="contact-item">
              <Mail className="item-icon" />
              <div>
                <span className="item-label">Email</span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="item-value">
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            <div className="social-links-group">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
              >
                <GithubIcon size={20} />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card"
              >
                <LinkedinIcon size={20} />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="robot-dialogue-box">
              <MessageSquare size={18} className="dialogue-icon" />
              <p>"Let's code something amazing together! - Mini Robot Companion"</p>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="success-message">
                <CheckCircle size={48} className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out, Mounika will get back to you shortly.</p>
                <button
                  className="reset-form-btn"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your project or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {errorMsg && (
                  <div className="form-error-banner" role="alert">
                    <AlertCircle size={16} />
                    <span>
                      {errorMsg} You can also email{" "}
                      <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a> directly.
                    </span>
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={sending}>
                  <Send size={16} />
                  <span>{sending ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
