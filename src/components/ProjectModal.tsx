import type { Project } from "../data/portfolioData";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import "./Overlays.css";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="overlay-backdrop modal-backdrop" onClick={onClose}>
      <div className="overlay-window project-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-badge">{project.badge || "Featured Project"}</span>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <h2 className="modal-title">{project.title}</h2>
        <h3 className="modal-subtitle">{project.subtitle}</h3>

        {project.image && (
          <div
            style={{
              margin: "16px 0",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              backgroundColor: "#0d1424",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{
                width: "100%",
                maxHeight: "260px",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        )}

        <p className="modal-description">{project.description}</p>

        <div className="modal-section">
          <h4>Key Technical Features</h4>
          <ul className="modal-features-list">
            {project.features.map((feat, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} className="check-icon" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Technology Stack</h4>
          <div className="modal-tech-stack">
            {project.techStack.map((tech, idx) => (
              <span key={idx} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn secondary"
            >
              <GithubIcon size={18} />
              <span>View Source Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-btn primary"
            >
              <ExternalLink size={18} />
              <span>Live Application</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
