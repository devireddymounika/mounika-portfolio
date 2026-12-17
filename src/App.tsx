import { useState, useEffect } from "react";
import { ArrowLeft, Maximize2, Minimize2, Smartphone } from "lucide-react";
import Scene from "./three/Scene";
import Navigation from "./components/Navigation";
import SkillsOverlay from "./components/SkillsOverlay";
import ProjectsOverlay from "./components/ProjectsOverlay";
import AboutOverlay from "./components/AboutOverlay";
import ContactOverlay from "./components/ContactOverlay";
import ResumeOverlay from "./components/ResumeOverlay";
import ProjectModal from "./components/ProjectModal";
import InnerPortfolio from "./components/InnerPortfolio";
import PortfolioLoader from "./components/PortfolioLoader";
import type { Project } from "./data/portfolioData";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [phoneViewMode, setPhoneViewMode] = useState<"frame" | "full">("frame");

  // Sync with URL hash (e.g. /#resume, /#projects, /#skills, /#contact)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (hash === "resume") {
        setActiveSection("resume");
      } else if (
        ["about", "projects", "contact", "skills", "certifications", "experience", "education", "monitor", "phone"].includes(hash)
      ) {
        setActiveSection(hash);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleSectionChange = (sec: string) => {
    setActiveSection(sec);
    if (sec === "home") {
      setIsFullScreen(false);
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    } else {
      window.location.hash = sec;
    }
  };

  const closeOverlay = () => {
    handleSectionChange("home");
    setSelectedProject(null);
    setIsFullScreen(false);
  };

  return (
    <main className="portfolio-app">
      <PortfolioLoader />
      <Scene
        activeSection={activeSection}
        onExploreWork={() => handleSectionChange("projects")}
        onOpenProject={(proj: Project) => setSelectedProject(proj)}
        onOpenSkillModal={() => handleSectionChange("skills")}
        onOpenContact={() => handleSectionChange("contact")}
        onFocusMonitor={() => handleSectionChange("monitor")}
        onFocusPhone={() => handleSectionChange("phone")}
        onExpandScreen={() => setIsFullScreen(true)}
      />

      {/* Cinematic Camera Focus Control Bar (when zoomed in to Monitor or Phone) */}
      {(activeSection === "monitor" || activeSection === "phone") && !isFullScreen && (
        <div className="camera-focus-bar">
          <button
            className="focus-btn back-btn"
            onClick={() => handleSectionChange("home")}
          >
            <ArrowLeft size={16} />
            <span>Back to Room View</span>
          </button>

          <button
            className="focus-btn action-btn fullscreen-trigger-btn"
            onClick={() => setIsFullScreen(true)}
            title="Open Fullscreen (Crisp & High-Res Text)"
          >
            <Maximize2 size={16} />
            <span>⛶ Open Fullscreen Mode</span>
          </button>
        </div>
      )}

      {/* High-Definition Native Fullscreen Portfolio Overlay */}
      {isFullScreen && (activeSection === "monitor" || activeSection === "phone") && (
        <div className={`fullscreen-portfolio-overlay ${activeSection}`}>
          {activeSection === "phone" ? (
            <div className={`fullscreen-phone-device-wrap ${phoneViewMode === "full" ? "full-width" : ""}`}>
              <div className="phone-device-bezel">
                {phoneViewMode === "frame" && (
                  <div className="phone-island">
                    <div className="phone-camera-lens" />
                    <div className="phone-speaker" />
                  </div>
                )}
                <div className="phone-screen-inner">
                  <InnerPortfolio
                    mode="mobile"
                    isExpanded={true}
                    onExit={() => {
                      setIsFullScreen(false);
                      handleSectionChange("home");
                    }}
                    onExpand={() => setIsFullScreen(false)}
                  />
                </div>
              </div>

              <div className="fullscreen-device-controls">
                <button
                  className="device-control-btn toggle-btn"
                  onClick={() => setPhoneViewMode((prev) => (prev === "frame" ? "full" : "frame"))}
                  title={phoneViewMode === "frame" ? "Expand to Full-Width Mobile View" : "Switch to Realistic Smartphone Frame"}
                >
                  <Smartphone size={16} />
                  <span>{phoneViewMode === "frame" ? "Full Width View" : "Device Bezel Frame"}</span>
                </button>
                <button
                  className="device-control-btn close-btn"
                  onClick={() => setIsFullScreen(false)}
                  title="Minimize to 3D Room"
                >
                  <Minimize2 size={16} />
                  <span>Minimize to 3D Room</span>
                </button>
                <button
                  className="device-control-btn exit-btn"
                  onClick={() => {
                    setIsFullScreen(false);
                    handleSectionChange("home");
                  }}
                  title="Exit to Room"
                >
                  <ArrowLeft size={16} />
                  <span>Exit to Room</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="fullscreen-desktop-wrap">
              <InnerPortfolio
                mode="desktop"
                isExpanded={true}
                onExit={() => {
                  setIsFullScreen(false);
                  handleSectionChange("home");
                }}
                onExpand={() => setIsFullScreen(false)}
              />
              <button
                className="desktop-floating-exit"
                onClick={() => setIsFullScreen(false)}
                title="Minimize to 3D Monitor"
              >
                <Minimize2 size={18} />
                <span>Minimize to 3D Monitor</span>
              </button>
            </div>
          )}
        </div>
      )}


      {/* Navigation Pills Bar */}
      <Navigation
        activeSection={activeSection}
        setActiveSection={(sec) => handleSectionChange(sec)}
      />

      {/* Glassmorphic Drawer Overlays */}
      {(activeSection === "skills" || activeSection === "certifications") && (
        <SkillsOverlay onClose={closeOverlay} />
      )}

      {activeSection === "projects" && (
        <ProjectsOverlay onClose={closeOverlay} />
      )}

      {(activeSection === "about" ||
        activeSection === "experience" ||
        activeSection === "education") && (
        <AboutOverlay onClose={closeOverlay} />
      )}

      {activeSection === "contact" && (
        <ContactOverlay onClose={closeOverlay} />
      )}

      {activeSection === "resume" && (
        <ResumeOverlay onClose={closeOverlay} />
      )}

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </main>
  );
}

export default App;
