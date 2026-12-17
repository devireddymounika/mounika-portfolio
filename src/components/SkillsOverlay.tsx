import { useState } from "react";
import { SKILLS } from "../data/portfolioData";
import type { Skill } from "../data/portfolioData";
import { Sparkles, Code, Smartphone, Server, Database, GitBranch, Box, Globe, Cpu, Atom } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./Overlays.css";

const iconMap: Record<string, LucideIcon> = {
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

export default function SkillsOverlay({ onClose }: { onClose: () => void }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Frontend", "Backend", "Database", "Tools", "AI & ML"];

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <div className="overlay-backdrop">
      <div className="overlay-window skills-window">
        <div className="overlay-header">
          <div className="header-title-group">
            <Sparkles className="header-icon" />
            <div>
              <h2>Technical Skills & Expertise</h2>
              <p>Core engineering proficiencies & technology stack</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-tab ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill: Skill, idx: number) => {
            const IconComponent: LucideIcon = iconMap[skill.iconName] || Code;
            return (
              <div
                key={idx}
                className="skill-card clickable-skill-card"
                onClick={() => skill.officialUrl && window.open(skill.officialUrl, "_blank")}
                title={`Open official ${skill.name} documentation`}
              >
                <div className="skill-card-top">
                  <div className="skill-icon-box" style={{ background: `${skill.color}22`, color: skill.color }}>
                    <IconComponent size={24} />
                  </div>
                  <span className="skill-category-badge">{skill.category}</span>
                </div>

                <h3 className="skill-name">{skill.name}</h3>

                <div className="skill-progress-bar">
                  <div
                    className="skill-progress-fill"
                    style={{ width: `${skill.level}%`, background: skill.color }}
                  />
                </div>

                <div className="skill-footer">
                  <span className="skill-level-text">Proficiency</span>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
