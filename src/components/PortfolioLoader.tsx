import { useState, useEffect } from "react";
import { useProgress } from "@react-three/drei";

export default function PortfolioLoader() {
  const { progress, active, loaded, total } = useProgress();
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  const isDone = (!active && progress >= 100) || (total > 0 && loaded >= total) || progress >= 100;

  useEffect(() => {
    if (isDone) {
      setFading(true);
      const timer = setTimeout(() => setVisible(false), 450);
      return () => clearTimeout(timer);
    }
  }, [isDone]);

  // Fallback safety timeout so user is never blocked
  useEffect(() => {
    const safety = setTimeout(() => {
      setFading(true);
      setTimeout(() => setVisible(false), 450);
    }, 2200);
    return () => clearTimeout(safety);
  }, []);

  if (!visible) return null;

  return (
    <div className={`portfolio-preloader ${fading ? "fade-out" : ""}`}>
      <div className="loader-content">
        <div className="loader-brand">
          <div className="loader-logo">MD</div>
          <div className="loader-title">MOUNIKA DEVIREDDY</div>
          <div className="loader-subtitle">Full Stack & Mobile Developer • 3D Portfolio</div>
        </div>

        <div className="loader-bar-wrap">
          <div className="loader-bar-fill" style={{ width: `${Math.round(progress)}%` }} />
        </div>

        <div className="loader-meta">
          <span className="loader-status">
            {progress < 100 ? "Loading 3D Workspace..." : "Ready!"}
          </span>
          <span className="loader-pct">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
