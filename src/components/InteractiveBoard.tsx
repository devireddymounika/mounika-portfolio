import { useState } from "react";
import { PROJECTS, SKILLS } from "../data/portfolioData";
import type { Project, Skill } from "../data/portfolioData";
import {
  ArrowRight,
  Sparkles,
  ChevronDown,
  Code,
  Smartphone,
  Server,
  Database,
  Atom,
  GitBranch,
  Box,
  Globe,
  Cpu,
  Heart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./InteractiveBoard.css";

const skillIconMap: Record<string, LucideIcon> = {
  Smartphone,
  Code,
  Server,
  Database,
  Atom,
  GitBranch,
  Box,
  Globe,
  Cpu,
};

interface InteractiveBoardProps {
  onExploreWork: () => void;
  onOpenProject: (project: Project) => void;
  onOpenSkillModal: () => void;
  onOpenContact: () => void;
}

export default function InteractiveBoard({
  onExploreWork,
  onOpenProject,
  onOpenSkillModal,
  onOpenContact,
}: InteractiveBoardProps) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const smartRiceProject = PROJECTS.find((p) => p.id === "smart-rice-doctor") || PROJECTS[0];

  return (
    <div className="board-container">
      {/* 1. LEFT HERO TYPOGRAPHY WALL */}
      <div className="hero-wall-section">
        <span className="hero-wall-greeting">Hello, I'm</span>
        <h1 className="hero-wall-name">
          MOUNIKA <br />
          <span className="hero-wall-green">DEVIREDDY</span>
        </h1>
        <h2 className="hero-wall-role">Software Developer</h2>

        <div className="hero-wall-techs">
          <span>Flutter</span>
          <span className="divider">|</span>
          <span>Java</span>
          <span className="divider">|</span>
          <span>Spring Boot</span>
          <span className="divider">|</span>
          <span>PostgreSQL</span>
          <span className="divider">|</span>
          <span>React</span>
          <span className="divider">|</span>
          <span>MySQL</span>
          <span className="divider">|</span>
          <span>Git</span>
          <span className="divider">|</span>
          <span>REST APIs</span>
        </div>

        <button className="hero-wall-btn" onClick={onExploreWork}>
          <span>Explore My Work</span>
          <ArrowRight size={18} />
        </button>
      </div>

      {/* 2. CENTER "MY SKILLS" GLASS BOARD */}
      <div className="skills-board-section">
        <div className="board-header" onClick={onOpenSkillModal}>
          <Sparkles size={16} className="board-icon" />
          <span>My Skills</span>
          <span className="click-hint">Click to expand</span>
        </div>

        <div className="skills-nodes-container">
          <div className="center-glowing-core" />
          
          <div className="skills-hex-grid">
            {SKILLS.slice(0, 8).map((skill: Skill) => {
              const IconComp: LucideIcon = skillIconMap[skill.iconName] || Code;
              const isHovered = hoveredSkill === skill.name;
              return (
                <div
                  key={skill.name}
                  className={`skill-node-badge ${isHovered ? "active" : ""}`}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={onOpenSkillModal}
                  style={{ "--skill-color": skill.color } as React.CSSProperties}
                >
                  <div className="skill-node-icon" style={{ color: skill.color }}>
                    <IconComp size={20} />
                  </div>
                  <span className="skill-node-name">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. TOP RIGHT "FEATURED PROJECTS" GLASS BOARD */}
      <div className="projects-board-section">
        <div className="board-header">
          <span>Featured Projects</span>
        </div>

        <div className="projects-board-list">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="project-board-item"
              onClick={() => onOpenProject(proj)}
            >
              <div className="project-board-item-top">
                <h3 className="project-board-title">{proj.title}</h3>
                <span className="project-board-sub">{proj.subtitle.split(" ")[0]}</span>
              </div>

              <div className="project-board-tags">
                {proj.techStack.map((t, idx) => (
                  <span key={idx} className="project-board-tag">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-board-link">
                <span>View Project</span>
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. BOTTOM LEFT SMART AGRICULTURE TERRARIUM HOTSPOT */}
      <div className="terrarium-hotspot" onClick={() => onOpenProject(smartRiceProject)}>
        <div className="terrarium-badge">
          <span className="terrarium-title">Smart Agriculture</span>
          <span className="terrarium-sub">Better Tomorrow</span>
        </div>
      </div>

      {/* 5. BOTTOM RIGHT ROBOT BUDDY HOTSPOT */}
      <div className="robot-hotspot" onClick={onOpenContact}>
        <div className="robot-sign-card">
          <span className="robot-sign-text">Let's Build Together</span>
          <Heart size={14} className="robot-heart-icon" />
        </div>
      </div>

      {/* 6. BOTTOM CENTER SCROLL PROMPT */}
      <div className="bottom-scroll-prompt" onClick={onExploreWork}>
        <div className="scroll-mouse-pill">
          <div className="scroll-wheel-dot" />
        </div>
        <span className="scroll-prompt-text">Scroll to Explore</span>
        <ChevronDown size={18} className="scroll-prompt-arrow" />
      </div>
    </div>
  );
}
