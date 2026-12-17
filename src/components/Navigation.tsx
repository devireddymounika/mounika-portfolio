import {
  Home,
  User,
  Monitor,
  Mail,
  Code2,
  FileText,
} from "lucide-react";
import "./Navigation.css";

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About Me", icon: User },
  { id: "projects", label: "Projects", icon: Monitor },
  { id: "skills", label: "Technologies", icon: Code2 },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "contact", label: "Get In Touch", icon: Mail },
];

export default function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const handleItemClick = (item: typeof navItems[0]) => {
    setActiveSection(item.id);
  };

  return (
    <div className="bottom-right-pill-nav">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            className={`pill-nav-btn ${isActive ? "active" : ""}`}
            onClick={() => handleItemClick(item)}
          >
            <Icon size={16} className="pill-btn-icon" />
            <span className="pill-btn-label">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}