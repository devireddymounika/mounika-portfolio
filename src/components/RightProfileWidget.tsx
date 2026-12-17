import { PERSONAL_INFO } from "../data/portfolioData";
import { User, Sparkles } from "lucide-react";
import "./RightProfileWidget.css";

interface RightProfileWidgetProps {
  onOpenContact: () => void;
}

export default function RightProfileWidget({ onOpenContact }: RightProfileWidgetProps) {
  return (
    <div className="right-profile-widget-container">
      <div className="top-right-tagline-card">
        <Sparkles size={16} className="tagline-sparkle" />
        <p>"{PERSONAL_INFO.tagline}"</p>
      </div>

      <div className="profile-widget-card">
        <div className="profile-avatar-circle">
          <User size={44} className="avatar-icon-svg" />
        </div>

        <h3 className="widget-profile-name">{PERSONAL_INFO.name}</h3>
        <span className="widget-profile-title">{PERSONAL_INFO.title}</span>

        <p className="widget-profile-bio">{PERSONAL_INFO.bio}</p>

        <div className="widget-stats-row">
          <div className="widget-stat">
            <span className="stat-num">{PERSONAL_INFO.stats.projectsCount}</span>
            <span className="stat-txt">Projects</span>
          </div>
          <div className="widget-stat">
            <span className="stat-num">{PERSONAL_INFO.stats.experienceYears}</span>
            <span className="stat-txt">Years Exp.</span>
          </div>
          <div className="widget-stat">
            <span className="stat-num">{PERSONAL_INFO.stats.certificationsCount}</span>
            <span className="stat-txt">Certs</span>
          </div>
        </div>

        <button className="widget-contact-btn" onClick={onOpenContact}>
          Get In Touch
        </button>
      </div>

      <div className="bottom-left-slogan-tag">
        <span>"{PERSONAL_INFO.slogan2}"</span>
      </div>
    </div>
  );
}
