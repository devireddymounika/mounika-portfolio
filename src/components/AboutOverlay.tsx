import { useState } from "react";
import {
  PERSONAL_INFO,
  EXPERIENCES,
  EDUCATION,
  CERTIFICATIONS,
} from "../data/portfolioData";
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  CheckCircle2,
  Mail,
  MapPin,
  Calendar,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import "./Overlays.css";

export default function AboutOverlay({ onClose }: { onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<"experience" | "education" | "certifications">("experience");

  return (
    <div className="overlay-backdrop">
      <div className="overlay-window about-window">
        <div className="overlay-header">
          <div className="header-title-group">
            <User className="header-icon" />
            <div>
              <h2>About & Career Journey</h2>
              <p>Passionate software developer turning ideas into real solutions</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="about-content-layout">
          <div className="about-profile-card">
            <div className="profile-avatar">
              <div className="avatar-inner">
                <User size={48} className="avatar-icon" />
              </div>
            </div>

            <h3 className="profile-name">{PERSONAL_INFO.name}</h3>
            <p className="profile-title">{PERSONAL_INFO.title}</p>
            <p className="profile-location">
              <MapPin size={14} />
              <span>{PERSONAL_INFO.location}</span>
            </p>

            <p className="profile-bio-text">{PERSONAL_INFO.bio}</p>

            <div className="stats-container">
              <div className="stat-box">
                <span className="stat-num">{PERSONAL_INFO.stats.projectsCount}</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">{PERSONAL_INFO.stats.experienceYears}</span>
                <span className="stat-label">Years Exp.</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">{PERSONAL_INFO.stats.certificationsCount}</span>
                <span className="stat-label">Certs</span>
              </div>
            </div>

            <div className="about-overlay-socials">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="about-overlay-social-btn github"
                title="GitHub Profile"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="about-overlay-social-btn linkedin"
                title="LinkedIn Profile"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="about-overlay-social-btn email"
                title="Send Email"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="about-details-panel">
            <div className="subtabs-bar">
              <button
                className={`subtab ${activeTab === "experience" ? "active" : ""}`}
                onClick={() => setActiveTab("experience")}
              >
                <Briefcase size={16} />
                <span>Experience</span>
              </button>

              <button
                className={`subtab ${activeTab === "education" ? "active" : ""}`}
                onClick={() => setActiveTab("education")}
              >
                <GraduationCap size={16} />
                <span>Education</span>
              </button>

              <button
                className={`subtab ${activeTab === "certifications" ? "active" : ""}`}
                onClick={() => setActiveTab("certifications")}
              >
                <Award size={16} />
                <span>Certifications</span>
              </button>
            </div>

            <div className="tab-content-area">
              {activeTab === "experience" && (
                <div className="timeline-list">
                  {EXPERIENCES.map((exp, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-card">
                        <div className="timeline-header">
                          <h4>{exp.role}</h4>
                          <span className="timeline-period">
                            <Calendar size={12} />
                            {exp.period}
                          </span>
                        </div>
                        <h5 className="timeline-company">{exp.company}</h5>
                        <ul className="timeline-bullet-list">
                          {exp.description.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "education" && (
                <div className="education-list">
                  {EDUCATION.map((edu, idx) => (
                    <div key={idx} className="edu-card">
                      <GraduationCap size={28} className="edu-icon" />
                      <div>
                        <h4>{edu.degree}</h4>
                        <h5 className="edu-institution">{edu.institution}</h5>
                        <span className="edu-period">{edu.period}</span>
                        <p className="edu-details">{edu.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "certifications" && (
                <div className="certs-list">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div key={idx} className="cert-item">
                      <CheckCircle2 size={18} className="cert-icon" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
