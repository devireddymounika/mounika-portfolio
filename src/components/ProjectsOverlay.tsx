import { useState } from "react";
import { PROJECTS } from "../data/portfolioData";
import type { Project } from "../data/portfolioData";
import { ExternalLink, Sparkles } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import ProjectModal from "./ProjectModal";
import "./Overlays.css";

export default function ProjectsOverlay({ onClose }: { onClose: () => void }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="overlay-backdrop">
      <div className="overlay-window projects-window-wide">
        <div className="overlay-header">
          <div className="header-title-group">
            <Sparkles className="header-icon-sparkle" />
            <div>
              <h2 className="ref-header-title">Featured Projects ({PROJECTS.length})</h2>
              <p className="ref-header-subtitle">Real solutions. Real impact.</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="projects-grid-ref">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="ref-project-card"
              onClick={() => setSelectedProject(proj)}
            >
              {/* Top Image Preview Banner */}
              <div className="ref-card-banner">
                {proj.image ? (
                  <img src={proj.image} alt={proj.title} className="ref-banner-img" />
                ) : (
                  <div className="ref-banner-placeholder" />
                )}
                {proj.badge && <span className="ref-banner-badge">{proj.badge}</span>}
              </div>

              <div className="ref-card-body">
                <h3 className="ref-card-title">{proj.title}</h3>
                <p className="ref-card-desc">{proj.description}</p>

                <div className="ref-tech-pills">
                  {proj.techStack.map((tech, idx) => (
                    <span key={idx} className="ref-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="ref-card-footer">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-link-btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={14} />
                      <span>Live App</span>
                    </a>
                  )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ref-link-btn secondary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GithubIcon size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
