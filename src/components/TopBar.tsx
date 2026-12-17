import { Mail, FileText, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import "./TopBar.css";

interface TopBarProps {
  onOpenResume?: () => void;
}

export default function TopBar({ onOpenResume }: TopBarProps) {
  return (
    <header className="topbar-container">
      <div className="topbar-tagline">
        <Sparkles size={16} className="sparkle-icon" />
        <span>"{PERSONAL_INFO.tagline}"</span>
      </div>

      <div className="topbar-actions">
        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
          title="GitHub Profile"
        >
          <GithubIcon size={18} />
        </a>

        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
          title="LinkedIn Profile"
        >
          <LinkedinIcon size={18} />
        </a>

        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="social-btn"
          title="Send Email"
        >
          <Mail size={18} />
        </a>

        <button
          onClick={onOpenResume}
          className="resume-download-btn"
          title="View and download professional resume"
        >
          <FileText size={16} />
          <span>Resume</span>
        </button>
      </div>
    </header>
  );
}