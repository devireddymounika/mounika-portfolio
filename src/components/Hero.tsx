import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import "./Hero.css";

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section className="hero-overlay">
      <div className="hero-card">
        <div className="greeting-badge">
          <span>Hello, I'm</span>
        </div>

        <h1 className="hero-name">
          MOUNIKA <br />
          <span className="hero-highlight">DEVIREDDY</span>
        </h1>

        <div className="role-pill">
          <span className="role-text">{PERSONAL_INFO.title}</span>
        </div>

        <p className="hero-bio">{PERSONAL_INFO.bio}</p>

        <div className="hero-skills-row">
          {["Flutter", "Java", "Spring Boot", "PostgreSQL", "React", "MySQL", "Git", "REST APIs"].map(
            (tech, idx) => (
              <span key={idx} className="tech-chip">
                {tech}
              </span>
            )
          )}
        </div>

        <div className="hero-cta-group">
          <button className="cta-explore-btn" onClick={onExplore}>
            <span>Explore My Work</span>
            <ArrowRight size={18} />
          </button>

          <a href={PERSONAL_INFO.resumeUrl} download className="cta-secondary-btn">
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      <div className="scroll-indicator" onClick={onExplore}>
        <div className="mouse-icon">
          <div className="mouse-wheel" />
        </div>
        <span className="scroll-text">Scroll to Explore</span>
        <ChevronDown size={18} className="scroll-arrow" />
      </div>
    </section>
  );
}