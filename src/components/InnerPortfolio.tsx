import { useState } from "react";
import "./InnerPortfolio.css";
import {
  Mail,
  FileText,
  ArrowRight,
  Maximize2,
  Minimize2,
  X,
  MapPin,
} from "lucide-react";
import { PROJECTS, PERSONAL_INFO } from "../data/portfolioData";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2m1.39 9.74v-8.37H5.07v8.37h2.78z" />
    </svg>
  );
}

interface InnerPortfolioProps {
  mode: "desktop" | "mobile";
  onExit?: () => void;
  onExpand?: () => void;
  isExpanded?: boolean;
}

export default function InnerPortfolio({
  mode,
  onExit,
  onExpand,
  isExpanded,
}: InnerPortfolioProps) {
  const [activeTab, setActiveTab] = useState<"about" | "projects" | "skills" | "contact">("about");
  const [hoveredProjectIndex, setHoveredProjectIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeProject = PROJECTS[hoveredProjectIndex] || PROJECTS[0];

  return (
    <div className={`ashutosh-style-portfolio ${mode} ${isExpanded ? "expanded" : ""}`}>
      {/* Top Floating White Pill Navbar (Matching Ashutosh's Room_Portfolio-rmain) */}
      <header className="room-nav-header">
        <div className="nav-pill-wrapper">
          <div className="nav-brand" onClick={() => setActiveTab("about")}>
            <span className="brand-title">Mounika</span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="desktop-nav-links">
            <button
              className={`pill-nav-item ${activeTab === "about" ? "active" : ""}`}
              onClick={() => setActiveTab("about")}
            >
              <span>About</span>
            </button>
            <span className="nav-divider">/</span>
            <button
              className={`pill-nav-item ${activeTab === "projects" ? "active" : ""}`}
              onClick={() => setActiveTab("projects")}
            >
              <span>Projects</span>
            </button>
            <span className="nav-divider">/</span>
            <button
              className={`pill-nav-item ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => setActiveTab("skills")}
            >
              <span>Skills</span>
            </button>
            <span className="nav-divider">/</span>
            <button
              className={`pill-nav-item ${activeTab === "contact" ? "active" : ""}`}
              onClick={() => setActiveTab("contact")}
            >
              <span>Contact</span>
            </button>
          </nav>

          {/* Action Buttons: Fullscreen & Exit */}
          <div className="nav-actions-right">
            {onExpand && (
              <button
                className="btn-icon-nav"
                onClick={onExpand}
                title={isExpanded ? "Restore" : "Fullscreen"}
              >
                {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            )}
            {onExit && (
              <button
                className="btn-exit-room"
                onClick={onExit}
                title="Return to 3D Room"
              >
                <X size={15} />
                <span className="exit-text">Exit Room</span>
              </button>
            )}

            {/* Mobile Menu Hamburger Toggle */}
            <button
              className="mobile-hamburger-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              <span className={`hamburger-bar ${mobileMenuOpen ? "open" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="mobile-dropdown-menu">
            <button
              className={`mobile-menu-item ${activeTab === "about" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("about");
                setMobileMenuOpen(false);
              }}
            >
              About Me
            </button>
            <button
              className={`mobile-menu-item ${activeTab === "projects" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("projects");
                setMobileMenuOpen(false);
              }}
            >
              Projects
            </button>
            <button
              className={`mobile-menu-item ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("skills");
                setMobileMenuOpen(false);
              }}
            >
              Skills & Tech
            </button>
            <button
              className={`mobile-menu-item ${activeTab === "contact" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("contact");
                setMobileMenuOpen(false);
              }}
            >
              Contact & Resume
            </button>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="room-portfolio-main-body">
        {/* =========================================================================
            1. ABOUT ME TAB (Matching Image 1: Bio on Left + Hanging Lanyard ID Badge on Right)
            ========================================================================= */}
        {activeTab === "about" && (
          <section className="about-me-section">
            <div className="about-content-left">
              <h1 className="hero-page-title">About Me</h1>

              <div className="about-paragraphs">
                <p>
                  Hello! I'm <strong>Mounika</strong>, a passionate web developer and mobile
                  engineer who enjoys developing unique, robust, and user-friendly software solutions.
                  Over the years, I've honed my skills in web development, cross-platform mobile apps,
                  scalable backend microservices, and modern UI/UX design. I take joy in bringing
                  ideas to life with clean, efficient, and visually appealing systems.
                </p>

                <p>
                  My journey as a developer began with a deep curiosity to connect intuitive frontend
                  experiences with high-performance distributed architectures. That fascination
                  led me to specialize in Flutter for responsive mobile applications, Java &amp; Spring
                  Boot for microservices, and React with Three.js for interactive web applications.
                  I have built real-world AI-driven agricultural platforms, meteorological advisory
                  dashboards, and geospatial systems with PostgreSQL and Leaflet.
                </p>

                <p>
                  I'm driven by continuous learning, clean code principles, and performance optimization.
                  Whether architecting scalable REST APIs or creating immersive 3D web environments,
                  I love creating software that makes a real, measurable impact.
                </p>
              </div>

              <div className="about-tech-summary">
                <span className="summary-pill">Flutter</span>
                <span className="summary-pill">Java 21</span>
                <span className="summary-pill">Spring Boot</span>
                <span className="summary-pill">React</span>
                <span className="summary-pill">PostgreSQL</span>
                <span className="summary-pill">AI &amp; ML</span>
                <span className="summary-pill">Three.js</span>
              </div>

              {/* Social Connect Channels: GitHub, LinkedIn, Email */}
              <div className="about-social-channels">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-chip github"
                  title="View GitHub Profile"
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-chip linkedin"
                  title="View LinkedIn Profile"
                >
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="about-social-chip email"
                  title="Send Direct Email"
                >
                  <Mail size={16} />
                  <span>Email</span>
                </a>
              </div>

              <div className="about-actions-row">
                <button
                  className="btn-primary-yellow"
                  onClick={() => setActiveTab("projects")}
                >
                  <span>Explore My Projects</span>
                  <ArrowRight size={16} />
                </button>
                <a
                  href={PERSONAL_INFO.resumeDocxUrl}
                  download
                  className="btn-secondary-outline"
                >
                  <FileText size={16} />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Hanging Lanyard ID Badge on the Right (EXACT visual match to Ashutosh's lanyard!) */}
            <div className="about-lanyard-right">
              {/* Black Lanyard Strap with Metal Clasp */}
              <div className="lanyard-strap-wrap">
                <div className="lanyard-strap" />
                <div className="lanyard-clip" />
                <div className="lanyard-ring" />
              </div>

              {/* ID Badge Card */}
              <div className="id-badge-card">
                <div className="badge-header">
                  <div className="badge-chip" />
                  <span className="badge-status-dot" />
                </div>

                <div className="badge-photo-wrap">
                  <div className="badge-avatar-circle">
                    <span>MD</span>
                  </div>
                </div>

                <div className="badge-info">
                  <h3 className="badge-name">Mounika Devireddy</h3>
                  <p className="badge-role">Full Stack &amp; Mobile Developer</p>
                </div>

                <div className="badge-details-list">
                  <div className="badge-detail-item">
                    <MapPin size={12} />
                    <span>Hyderabad, India</span>
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="badge-detail-item"
                    style={{ textDecoration: "none", color: "inherit" }}
                    title="Send Email"
                  >
                    <Mail size={12} />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </div>

                {/* Badge Quick Social Links */}
                <div className="badge-social-bar">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge-social-btn"
                    title="GitHub Profile"
                  >
                    <GithubIcon size={15} />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge-social-btn"
                    title="LinkedIn Profile"
                  >
                    <LinkedinIcon size={15} />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="badge-social-btn"
                    title="Send Email"
                  >
                    <Mail size={15} />
                  </a>
                </div>

                {/* Elegant Signature */}
                <div className="badge-signature">
                  <span>Mounika Devireddy</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================================
            2. PROJECTS TAB (Matching Image 2 & 3: Clean List + Floating Image Preview on Hover)
            ========================================================================= */}
        {activeTab === "projects" && (
          <section className="projects-section">
            <div className="projects-header-block">
              <h1 className="hero-page-title">Projects</h1>
              <p className="projects-subtitle">
                Here are some of my favorite software projects from the past few years.
              </p>
            </div>

            <div className="projects-interactive-container">
              {/* Project List Column */}
              <ul className="ashutosh-project-list">
                {PROJECTS.map((proj, idx) => {
                  const isHovered = hoveredProjectIndex === idx;
                  return (
                    <li
                      key={proj.id}
                      className={`project-list-row ${isHovered ? "active" : ""}`}
                      onMouseEnter={() => setHoveredProjectIndex(idx)}
                      onClick={() => setHoveredProjectIndex(idx)}
                    >
                      <div className="row-text-group">
                        <h2 className="project-row-title">{proj.title}</h2>
                        <div className="project-row-tech">
                          {proj.techStack.map((tech, tIdx) => (
                            <span key={tech} className="tech-item-yellow">
                              {tech.toLowerCase()}
                              {tIdx < proj.techStack.length - 1 && (
                                <span className="tech-dot">•</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="row-view-action">
                        {proj.id === "portfolio-website" ? (
                          <button
                            type="button"
                            className="view-project-link"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onExit) {
                                onExit();
                              } else {
                                window.location.hash = "home";
                              }
                            }}
                          >
                            <span>View Project</span>
                            <span className="arrow-up-right">↗</span>
                          </button>
                        ) : proj.liveUrl ? (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="view-project-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>View Project</span>
                            <span className="arrow-up-right">↗</span>
                          </a>
                        ) : (
                          <span className="view-project-link disabled">
                            <span>Production</span>
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Floating Project Image Preview (Pops up with slight rotation, matching Image 2 & 3) */}
              <div className="floating-preview-holder">
                <div
                  className="floating-preview-card"
                  key={activeProject.id}
                >
                  <img
                    src={activeProject.image || "/assets/projects/raise-iirr.jpg"}
                    alt={activeProject.title}
                    className="floating-preview-img"
                  />
                  <div className="floating-preview-overlay">
                    <span className="floating-badge">{activeProject.badge || "Live Project"}</span>
                    <span className="floating-project-name">{activeProject.title}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================================
            3. SKILLS TAB
            ========================================================================= */}
        {activeTab === "skills" && (
          <section className="skills-section">
            <h1 className="hero-page-title">Skills &amp; Technologies</h1>
            <p className="projects-subtitle">
              Tools, frameworks, and technologies I work with to build scalable applications.
            </p>

            <div className="skills-category-columns">
              <div className="skill-category-box">
                <h3 className="category-header">Frontend &amp; Mobile</h3>
                <div className="category-tags">
                  <span className="skill-pill">Flutter</span>
                  <span className="skill-pill">Dart</span>
                  <span className="skill-pill">React.js</span>
                  <span className="skill-pill">TypeScript</span>
                  <span className="skill-pill">Three.js / R3F</span>
                  <span className="skill-pill">Tailwind CSS</span>
                  <span className="skill-pill">HTML5 / CSS3</span>
                </div>
              </div>

              <div className="skill-category-box">
                <h3 className="category-header">Backend &amp; Microservices</h3>
                <div className="category-tags">
                  <span className="skill-pill">Java 21</span>
                  <span className="skill-pill">Spring Boot 3</span>
                  <span className="skill-pill">RESTful APIs</span>
                  <span className="skill-pill">Kafka</span>
                  <span className="skill-pill">FastAPI / Flask</span>
                  <span className="skill-pill">Node.js</span>
                </div>
              </div>

              <div className="skill-category-box">
                <h3 className="category-header">Databases &amp; Cloud</h3>
                <div className="category-tags">
                  <span className="skill-pill">PostgreSQL</span>
                  <span className="skill-pill">MySQL</span>
                  <span className="skill-pill">MongoDB</span>
                  <span className="skill-pill">Redis</span>
                  <span className="skill-pill">Docker</span>
                  <span className="skill-pill">Git &amp; GitHub</span>
                </div>
              </div>

              <div className="skill-category-box">
                <h3 className="category-header">AI, ML &amp; GIS</h3>
                <div className="category-tags">
                  <span className="skill-pill">PyTorch</span>
                  <span className="skill-pill">TensorFlow</span>
                  <span className="skill-pill">CNNs / Computer Vision</span>
                  <span className="skill-pill">Leaflet / GIS</span>
                  <span className="skill-pill">Python</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =========================================================================
            4. CONTACT TAB
            ========================================================================= */}
        {activeTab === "contact" && (
          <section className="contact-section">
            <h1 className="hero-page-title">Get In Touch</h1>
            <p className="projects-subtitle">
              Have a project, opportunity, or idea in mind? Let's connect!
            </p>

            <div className="contact-cards-grid">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="contact-card"
              >
                <div className="contact-card-icon">
                  <Mail size={24} />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">Email Me</span>
                  <span className="contact-card-val">{PERSONAL_INFO.email}</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="contact-card-icon">
                  <LinkedinIcon size={24} />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">LinkedIn</span>
                  <span className="contact-card-val">Mounika Devireddy</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="contact-card-icon">
                  <GithubIcon size={24} />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">GitHub</span>
                  <span className="contact-card-val">@devireddymounika</span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.resumeDocxUrl}
                download
                className="contact-card highlight"
              >
                <div className="contact-card-icon">
                  <FileText size={24} />
                </div>
                <div className="contact-card-text">
                  <span className="contact-card-label">Resume Download</span>
                  <span className="contact-card-val">Updated Professional Resume (.docx)</span>
                </div>
              </a>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
