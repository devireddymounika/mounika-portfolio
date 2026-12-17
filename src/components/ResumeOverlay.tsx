import { useState, useEffect } from "react";
import {
  FileText,
  Download,
  FileDown,
  Printer,
  ExternalLink,
  X,
  MapPin,
  Phone,
  Mail,
  Globe,
  Briefcase,
  GraduationCap,
  Layers,
  BookOpen,
  Eye,
  LayoutGrid,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PERSONAL_INFO } from "../data/portfolioData";
import "./ResumeOverlay.css";

interface ResumeOverlayProps {
  onClose: () => void;
}

export default function ResumeOverlay({ onClose }: ResumeOverlayProps) {
  const [viewMode, setViewMode] = useState<"interactive" | "document">("interactive");

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const docxUrl = "/resume/Devireddy_Mounika_Reddy_Professional_Resume_Updated.docx";
  const pdfUrl = "/resume/Devireddy_Mounika_Reddy_Professional_Resume_Updated.pdf";

  return (
    <div className="resume-backdrop" onClick={onClose}>
      <div className="resume-modal" onClick={(e) => e.stopPropagation()}>
        {/* Top Control Bar */}
        <div className="resume-modal-header">
          <div className="resume-header-title">
            <div className="resume-icon-badge">
              <FileText size={22} />
            </div>
            <div>
              <h2>Professional Resume & CV</h2>
              <p>Devireddy Mounika Reddy • Senior Web GIS & Full-Stack AI Engineer</p>
            </div>
          </div>

          <div className="resume-header-actions">
            {/* View Mode Toggle */}
            <div className="view-mode-toggle">
              <button
                className={`mode-btn ${viewMode === "interactive" ? "active" : ""}`}
                onClick={() => setViewMode("interactive")}
                title="Interactive Tech View"
              >
                <LayoutGrid size={14} />
                <span>Interactive</span>
              </button>
              <button
                className={`mode-btn ${viewMode === "document" ? "active" : ""}`}
                onClick={() => setViewMode("document")}
                title="Standard Document View"
              >
                <Eye size={14} />
                <span>Document</span>
              </button>
            </div>

            {/* Quick Action Buttons */}
            <button
              onClick={() => window.print()}
              className="action-btn print-btn"
              title="Print or Save as PDF"
            >
              <Printer size={15} />
              <span className="btn-text">Print</span>
            </button>

            <a
              href={pdfUrl}
              download="Devireddy_Mounika_Reddy_Resume.pdf"
              className="action-btn download-pdf-btn"
              title="Download official PDF version"
            >
              <FileDown size={15} />
              <span className="btn-text">PDF</span>
            </a>

            <a
              href={docxUrl}
              download="Devireddy_Mounika_Reddy_Professional_Resume_Updated.docx"
              className="action-btn download-docx-btn"
              title="Download official Microsoft Word document (.docx)"
            >
              <Download size={15} />
              <span className="btn-text">DOCX</span>
            </a>

            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="action-btn open-tab-btn"
              title="Open full page in new tab"
            >
              <ExternalLink size={15} />
              <span className="btn-text">Full Page</span>
            </a>

            <button
              onClick={onClose}
              className="resume-close-btn"
              title="Close Resume View (Esc)"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="resume-modal-body">
          {viewMode === "interactive" ? (
            /* ================= INTERACTIVE VIEW ================= */
            <div className="interactive-resume-view">
              {/* Header / Intro Card */}
              <div className="resume-hero-card">
                <div className="hero-main-info">
                  <h1 className="hero-name">DEVIREDDY MOUNIKA REDDY</h1>
                  <p className="hero-subtitle">
                    Senior Web GIS & Full-Stack AI Engineer <span>•</span> Mobile & Cloud Solutions
                  </p>
                </div>

                <div className="hero-contact-chips">
                  <div className="chip">
                    <MapPin size={14} className="chip-icon" />
                    <span>Hyderabad, Telangana, India</span>
                  </div>
                  <a href="tel:+919010853679" className="chip">
                    <Phone size={14} className="chip-icon" />
                    <span>+91-9010853679</span>
                  </a>
                  <a href="mailto:devireddymounikareddy9@gmail.com" className="chip">
                    <Mail size={14} className="chip-icon" />
                    <span>devireddymounikareddy9@gmail.com</span>
                  </a>
                  <a
                    href="https://mounika-portfolio-sable.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip"
                  >
                    <Globe size={14} className="chip-icon" />
                    <span>mounika-portfolio-sable.vercel.app</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip"
                  >
                    <GithubIcon size={14} />
                    <span>github.com/devireddymounika</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip"
                  >
                    <LinkedinIcon size={14} />
                    <span>linkedin.com/in/mounika-devireddy</span>
                  </a>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="resume-section-card">
                <div className="card-section-header">
                  <Layers size={18} className="section-icon" />
                  <h3>Professional Summary</h3>
                </div>
                <p className="summary-paragraph">
                  Versatile, impact-driven Software Engineer with <strong>5+ years</strong> of
                  hands-on experience designing and deploying production-grade Web GIS architectures,
                  full-stack microservices, edge AI computer vision systems, and cross-platform
                  mobile applications. Proven engineering success across premier national research
                  institutes—<strong>ICAR-Indian Institute of Rice Research (IIRR)</strong> and{" "}
                  <strong>ICAR-Central Research Institute for Dryland Agriculture (CRIDA)</strong>—spearheading
                  high-impact systems including <strong>RAISE</strong> (Rice AI Stress Evaluator,
                  published on Google Play Store), the <strong>Rice Pest Pheno-Forecasting Portal</strong>,
                  and the <strong>IIRR Geo-Rice Decision Support Portal</strong>. Deep expertise
                  bridging spatial database modeling (OpenLayers, GeoServer, PostGIS) with deep
                  learning vision classifiers (PyTorch, EfficientNetV2, custom Attention, Grad-CAM XAI,
                  quantized ONNX/TFLite on-device inference) and scalable web services (Java Spring
                  Boot, Python FastAPI, Node.js, React). Adept at transforming complex agricultural,
                  scientific, and enterprise requirements into reliable, user-friendly digital solutions.
                </p>
              </div>

              {/* Technical Skills Categorized */}
              <div className="resume-section-card">
                <div className="card-section-header">
                  <LayoutGrid size={18} className="section-icon" />
                  <h3>Technical Skills</h3>
                </div>

                <div className="skills-interactive-grid">
                  <div className="skill-cat-box">
                    <span className="cat-title">GIS & Geospatial:</span>
                    <div className="cat-tags">
                      {[
                        "OpenLayers",
                        "GeoServer",
                        "PostGIS",
                        "QGIS",
                        "ArcGIS",
                        "Leaflet",
                        "Mapbox GL",
                        "Shapefiles",
                        "GeoJSON",
                        "Choropleth Maps",
                        "Heatmaps",
                        "Spatial SQL",
                        "CRS / EPSG",
                      ].map((s) => (
                        <span key={s} className="tag tag-gis">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-cat-box">
                    <span className="cat-title">Mobile & Frontend:</span>
                    <div className="cat-tags">
                      {[
                        "Flutter (Dart)",
                        "Android SDK (Java)",
                        "React.js",
                        "TypeScript",
                        "JavaScript (ES6+)",
                        "Three.js (R3F)",
                        "HTML5 / CSS3",
                        "Tailwind CSS",
                        "Vite",
                        "GSAP",
                        "Glassmorphic UI",
                      ].map((s) => (
                        <span key={s} className="tag tag-fe">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-cat-box">
                    <span className="cat-title">Backend & Cloud:</span>
                    <div className="cat-tags">
                      {[
                        "Java (Spring Boot)",
                        "Hibernate / JPA",
                        "Python (FastAPI, Flask)",
                        "Node.js (Express)",
                        "REST APIs",
                        "JWT Auth",
                        "Microservices",
                        "Batch Schedulers",
                      ].map((s) => (
                        <span key={s} className="tag tag-be">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-cat-box">
                    <span className="cat-title">AI & Edge Computer Vision:</span>
                    <div className="cat-tags">
                      {[
                        "PyTorch",
                        "EfficientNetV2",
                        "InceptionV3",
                        "MobileNetV2",
                        "VGG19",
                        "Custom Attention",
                        "Explainable AI (Grad-CAM)",
                        "Vector Similarity (1280-dim)",
                        "ONNX Runtime",
                        "TFLite Quantization",
                        "OpenCV",
                      ].map((s) => (
                        <span key={s} className="tag tag-ai">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-cat-box">
                    <span className="cat-title">Databases & Spatial Storage:</span>
                    <div className="cat-tags">
                      {[
                        "PostgreSQL",
                        "PostGIS",
                        "MySQL",
                        "SQLite (Offline Sync)",
                        "Prisma ORM",
                        "Spatial Indexing",
                      ].map((s) => (
                        <span key={s} className="tag tag-db">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-cat-box">
                    <span className="cat-title">Statistical & Forecasting:</span>
                    <div className="cat-tags">
                      {[
                        "R Programming",
                        "ARIMA Modeling",
                        "Neural Networks (ANN)",
                        "Weather Forecasting",
                        "RMSE Evaluation",
                      ].map((s) => (
                        <span key={s} className="tag tag-stat">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-cat-box">
                    <span className="cat-title">DevOps & Tooling:</span>
                    <div className="cat-tags">
                      {[
                        "Git & GitHub",
                        "Docker & Docker Compose",
                        "Vercel",
                        "Neon DB",
                        "Tomcat SSL",
                        "pgAdmin 4",
                        "RStudio",
                        "Maven",
                        "VS Code",
                      ].map((s) => (
                        <span key={s} className="tag tag-devops">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Experience */}
              <div className="resume-section-card">
                <div className="card-section-header">
                  <Briefcase size={18} className="section-icon" />
                  <h3>Professional Experience</h3>
                </div>

                <div className="experience-timeline">
                  {/* ICAR-IIRR */}
                  <div className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <div>
                          <h4 className="org-name">
                            Indian Institute of Rice Research (ICAR-IIRR)
                          </h4>
                          <span className="org-location">Hyderabad, India</span>
                        </div>
                        <div className="timeline-badge-date">
                          <span className="date-badge">March 2022 – Present</span>
                        </div>
                      </div>
                      <p className="job-role-highlight">
                        Web GIS & Full-Stack AI / Mobile Developer
                      </p>

                      <ul className="exp-bullet-points">
                        <li>
                          <strong>RAISE (Rice AI Stress Evaluator) – Mobile & Cloud Platform</strong>
                          <a
                            href="https://play.google.com/store/apps/details?id=com.iirr.raise&hl=en_IN"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-chip-link"
                          >
                            Google Play Store Live ↗
                          </a>
                          : Architected an end-to-end Human-in-the-Loop (HITL) smart agriculture platform
                          comprising a Flutter cross-platform mobile client, Spring Boot microservices,
                          and a Python FastAPI deep learning service, delivering real-time diagnosis
                          across 32 stress classes (diseases, insects, weeds, nutrient deficiencies) to
                          protect smallholder farmer crop yields.
                        </li>
                        <li>
                          <strong>Dual Edge-Cloud AI Inference Engine:</strong> Trained and exported
                          PyTorch deep learning models (EfficientNetV2 with custom attention mechanisms)
                          to quantized ONNX and TFLite formats, achieving real-time offline on-device
                          inference (&lt;350ms latency) without internet connectivity, alongside
                          high-throughput cloud API fallback.
                        </li>
                        <li>
                          <strong>Explainable AI & Visual Similarity Retrieval:</strong> Integrated
                          Grad-CAM diagnostic saliency heatmaps and an embedding-based visual search
                          engine (1280-dimensional feature representations) to retrieve matching
                          reference evidence from historical databases, providing transparent diagnostic
                          rationale to agricultural scientists and farmers.
                        </li>
                        <li>
                          <strong>Scientist Collaboration & Active Learning Pipeline:</strong> Built a
                          role-based workflow (Farmer, Scientist, Administrator) routing low-confidence
                          AI scans to an interactive tele-consultation workspace for expert verification,
                          seamlessly pushing validated samples into a continuous model retraining queue.
                        </li>
                        <li>
                          <strong>Rice Pest Pheno – Spatial Forecasting Portal (IRRI Collaboration)</strong>
                          <a
                            href="http://www.iirrricepest.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-chip-link"
                          >
                            iirrricepest.org ↗
                          </a>
                          : Developed interactive Web GIS portals using OpenLayers, GeoServer, and
                          PostGIS to map nationwide pest outbreaks and meteorological vulnerability zones;
                          implemented hybrid Flutter WebView integration for mobile access.
                        </li>
                        <li>
                          <strong>Multi-Model Weather & Pest Predictive Pipelines:</strong> Formulated
                          automated forecasting pipelines integrating ARIMA, Artificial Neural Networks
                          (ANN), and regression models in R and Python, evaluating RMSE across multi-year
                          parameters (temperature, humidity, precipitation, wind speed); automated data
                          ingestion via Java Spring batch schedulers.
                        </li>
                        <li>
                          <strong>IIRR Geo-Rice Decision Support Portal</strong>
                          <a
                            href="http://iirr-grid.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="live-chip-link"
                          >
                            iirr-grid.in ↗
                          </a>
                          : Published multi-decadal agricultural GIS datasets over real-world spatial
                          coordinates with interactive choropleth layers, spatial queries, and
                          multi-parameter filtering across Indian states.
                        </li>
                        <li>
                          <strong>Administrative GIS & Operations Management:</strong> Engineered a
                          comprehensive admin dashboard featuring interactive India GIS maps, language
                          breakdown charts, direct database table editing, and automated broadcast push
                          notifications for farmers.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* ICAR-CRIDA */}
                  <div className="timeline-item">
                    <div className="timeline-dot secondary-dot" />
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <div>
                          <h4 className="org-name">
                            Central Research Institute for Dryland Agriculture (ICAR-CRIDA)
                          </h4>
                          <span className="org-location">Hyderabad, India</span>
                        </div>
                        <div className="timeline-badge-date">
                          <span className="date-badge">February 2021 – February 2022</span>
                        </div>
                      </div>
                      <p className="job-role-highlight">Web Developer & GIS Associate</p>

                      <ul className="exp-bullet-points">
                        <li>
                          <strong>AICRPDA National Research Portal:</strong> Spearheaded web portal
                          design and feature enhancements for the All India Coordinated Research
                          Project for Dryland Agriculture using JavaScript, HTML5, CSS3, jQuery, AJAX,
                          and JSP.
                        </li>
                        <li>
                          <strong>Geospatial Data Publishing:</strong> Published geographic shapefiles
                          and spatial layers via GeoServer and ArcGIS, integrating dynamic web map views
                          for dryland soil and crop research.
                        </li>
                        <li>
                          <strong>Database Engineering & Query Optimization:</strong> Managed and
                          maintained PostgreSQL and MySQL relational databases, developing optimized
                          spatial and tabular queries to extract multi-year agro-climatic trial statistics.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Featured Projects */}
              <div className="resume-section-card">
                <div className="card-section-header">
                  <BookOpen size={18} className="section-icon" />
                  <h3>Featured Software Projects</h3>
                </div>

                <div className="projects-card-grid">
                  <div className="project-highlight-box">
                    <div className="proj-box-top">
                      <h4>FinTrack – Full-Stack Personal Finance & Budget Management SaaS</h4>
                      <div className="proj-links">
                        <a
                          href="https://fintrack-xi-dun.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-btn"
                        >
                          Live App ↗
                        </a>
                        <a
                          href="https://github.com/devireddymounika/fintrack"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-btn"
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </div>
                    <p className="proj-stack-line">
                      React, TypeScript, Node.js, Express, PostgreSQL, Prisma ORM, Tailwind CSS, Vercel, Neon DB
                    </p>
                    <ul className="proj-bullets">
                      <li>
                        Architected a production-ready personal finance platform enabling users to track
                        live transactions, manage category budgets, track milestone savings targets, and
                        visualize expense trends using Chart.js.
                      </li>
                      <li>
                        Engineered an Express backend with Prisma ORM deployed serverless on Vercel with
                        Neon PostgreSQL; built JWT auth with password recovery workflows.
                      </li>
                    </ul>
                  </div>

                  <div className="project-highlight-box">
                    <div className="proj-box-top">
                      <h4>Interactive 3D Web Workspace Portfolio</h4>
                      <div className="proj-links">
                        <a
                          href="https://mounika-portfolio-sable.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-btn"
                        >
                          Live Demo ↗
                        </a>
                        <a
                          href="https://github.com/devireddymounika/mounika-portfolio"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="proj-btn"
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </div>
                    <p className="proj-stack-line">
                      Three.js, React Three Fiber (R3F), GSAP, TypeScript, Vite, Tailwind CSS
                    </p>
                    <ul className="proj-bullets">
                      <li>
                        Designed an immersive 3D developer portfolio showcasing projects and skills
                        within a photorealistic isometric room environment.
                      </li>
                      <li>
                        Leveraged Three.js and React Three Fiber to build custom PBR lighting, interactive
                        3D monitor screens, draggable models, and camera orbit choreography optimized for
                        60 FPS performance across desktop and mobile browsers.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Research Publications */}
              <div className="resume-section-card">
                <div className="card-section-header">
                  <FileText size={18} className="section-icon" />
                  <h3>Research Publications & Scholarly Work</h3>
                </div>
                <ul className="exp-bullet-points">
                  <li>
                    <strong>
                      "RAISE: A Three-Tier Human-in-the-Loop Smart Agriculture System for Rice Crop
                      Stress Diagnosis, Expert Collaboration, and Dataset Governance"
                    </strong>{" "}
                    — <em>Co-Author | Targeted for Smart Agriculture & Computer Vision Journal Publication.</em>{" "}
                    Details the architecture, 32-class EfficientNetV2 model benchmark, Grad-CAM
                    interpretability, and active-learning data curation pipeline implemented in the
                    RAISE platform.
                  </li>
                  <li>
                    <strong>
                      "Comparative Evaluation of Deep Learning Architectures for Multiclass Crop
                      Stress Diagnosis"
                    </strong>{" "}
                    — <em>Co-Author | ICAR-IIRR Technical Research Series.</em> Evaluated ensemble
                    architectures (ICAI-v4: InceptionV3 + MobileNetV2, VGG19, and EfficientNetV2)
                    across 23–32 stress classes, analyzing precision-recall metrics and on-device
                    quantization trade-offs.
                  </li>
                </ul>
              </div>

              {/* Education & Credentials */}
              <div className="resume-section-card">
                <div className="card-section-header">
                  <GraduationCap size={18} className="section-icon" />
                  <h3>Education & Credentials</h3>
                </div>

                <div className="edu-card-content">
                  <div className="edu-main-row">
                    <div>
                      <h4 className="edu-title">
                        Bachelor of Engineering (B.E.) — Computer Science & Engineering
                      </h4>
                      <p className="edu-school">
                        Brilliant Institute of Engineering & Technology, affiliated with JNTUH |
                        Hyderabad, India (2016 – 2020)
                      </p>
                    </div>
                    <span className="cgpa-pill">CGPA: 7.37 / 10</span>
                  </div>

                  <div className="cert-tags-row">
                    <span className="cert-label">Key Certifications:</span>
                    <div className="cert-chips">
                      {[
                        "Flutter & Mobile App Architecture",
                        "Java SE & Spring Boot Microservices",
                        "Applied Deep Learning & Computer Vision",
                        "PostGIS Spatial Database Systems",
                        "Advanced Web GIS Development",
                      ].map((c) => (
                        <span key={c} className="cert-chip">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ================= DOCUMENT VIEW (PRINT-ACCURATE A4 FORMAT) ================= */
            <div className="document-resume-view">
              <div className="document-paper">
                <div className="doc-header">
                  <h1 className="doc-name">DEVIREDDY MOUNIKA REDDY</h1>
                  <div className="doc-title">
                    Senior Web GIS & Full-Stack AI Engineer | Mobile & Cloud Solutions
                  </div>
                  <div className="doc-contact">
                    Hyderabad, Telangana, India | +91-9010853679 | devireddymounikareddy9@gmail.com
                    <br />
                    Portfolio: mounika-portfolio-sable.vercel.app | GitHub: github.com/devireddymounika | LinkedIn: linkedin.com/in/mounika-devireddy
                  </div>
                </div>

                <div className="doc-section">
                  <div className="doc-section-heading">PROFESSIONAL SUMMARY</div>
                  <p className="doc-text">
                    Versatile, impact-driven Software Engineer with <strong>5+ years</strong> of hands-on
                    experience designing and deploying production-grade Web GIS architectures,
                    full-stack microservices, edge AI computer vision systems, and cross-platform
                    mobile applications. Proven engineering success across premier national research
                    institutes—<strong>ICAR-Indian Institute of Rice Research (IIRR)</strong> and{" "}
                    <strong>ICAR-Central Research Institute for Dryland Agriculture (CRIDA)</strong>—spearheading
                    high-impact systems including <strong>RAISE</strong> (Rice AI Stress Evaluator,
                    published on Google Play Store), the <strong>Rice Pest Pheno-Forecasting Portal</strong>,
                    and the <strong>IIRR Geo-Rice Decision Support Portal</strong>. Deep expertise
                    bridging spatial database modeling (OpenLayers, GeoServer, PostGIS) with deep
                    learning vision classifiers (PyTorch, EfficientNetV2, custom Attention, Grad-CAM XAI,
                    quantized ONNX/TFLite on-device inference) and scalable web services (Java Spring
                    Boot, Python FastAPI, Node.js, React). Adept at transforming complex agricultural,
                    scientific, and enterprise requirements into reliable, user-friendly digital
                    solutions.
                  </p>
                </div>

                <div className="doc-section">
                  <div className="doc-section-heading">TECHNICAL SKILLS</div>
                  <div className="doc-skill-row">
                    <strong>GIS & Geospatial:</strong> OpenLayers, GeoServer, PostGIS, QGIS, ArcGIS,
                    Leaflet, Mapbox GL, Shapefiles, GeoJSON, Choropleth/Heatmap/Cluster Maps, Spatial
                    Indexing & SQL Queries, CRS/EPSG Transformations.
                  </div>
                  <div className="doc-skill-row">
                    <strong>Mobile & Frontend:</strong> Flutter (Dart), Android SDK (Java), React.js,
                    TypeScript, JavaScript (ES6+), Three.js (React Three Fiber), HTML5, CSS3, Tailwind
                    CSS, Vite, GSAP, Responsive & Glassmorphic UI Design.
                  </div>
                  <div className="doc-skill-row">
                    <strong>Backend & Microservices:</strong> Java (Spring Boot, Hibernate, JPA), Python
                    (FastAPI, Flask), Node.js (Express), RESTful APIs, JWT Authentication, Microservices
                    Architecture, Batch Schedulers & Cron Jobs.
                  </div>
                  <div className="doc-skill-row">
                    <strong>AI, Vision & Edge ML:</strong> PyTorch, EfficientNetV2, InceptionV3,
                    MobileNetV2, VGG19, Custom Attention Mechanisms, Explainable AI (Grad-CAM), 1280-dim
                    Vector Similarity Search, ONNX Runtime, TFLite Quantization, Scikit-learn, OpenCV.
                  </div>
                  <div className="doc-skill-row">
                    <strong>Databases & Storage:</strong> PostgreSQL, PostGIS, MySQL, SQLite
                    (Offline-First Mobile Sync), Prisma ORM, Spatial SQL & Query Optimization.
                  </div>
                  <div className="doc-skill-row">
                    <strong>Predictive Modeling:</strong> R (ARIMA, Artificial Neural Networks / ANN,
                    Multi-Year Weather Forecasting, RMSE Evaluation).
                  </div>
                  <div className="doc-skill-row">
                    <strong>DevOps & Tooling:</strong> Git, GitHub, Docker, Docker Compose, Vercel, Neon
                    DB, Tomcat/Keystore SSL (TLS), pgAdmin 4, RStudio, Maven, VS Code, Eclipse.
                  </div>
                </div>

                <div className="doc-section">
                  <div className="doc-section-heading">PROFESSIONAL EXPERIENCE</div>

                  <div className="doc-job">
                    <div className="doc-job-head">
                      <span className="doc-bold">Indian Institute of Rice Research (ICAR-IIRR) | Hyderabad, India</span>
                      <span className="doc-date">March 2022 – Present</span>
                    </div>
                    <div className="doc-job-sub">Web GIS & Full-Stack AI / Mobile Developer</div>
                    <ul className="doc-list">
                      <li>
                        <strong>RAISE (Rice AI Stress Evaluator) – Mobile & Cloud Platform:</strong>{" "}
                        Architected an end-to-end Human-in-the-Loop (HITL) smart agriculture platform
                        comprising a Flutter cross-platform mobile client, Spring Boot microservices,
                        and a Python FastAPI deep learning service, delivering real-time diagnosis
                        across 32 stress classes (diseases, insects, weeds, nutrient deficiencies) to
                        protect smallholder farmer crop yields (Google Play Store Live).
                      </li>
                      <li>
                        <strong>Dual Edge-Cloud AI Inference Engine:</strong> Trained and exported PyTorch
                        deep learning models (EfficientNetV2 with custom attention mechanisms) to
                        quantized ONNX and TFLite formats, achieving real-time offline on-device inference
                        (&lt;350ms latency) without internet connectivity, alongside high-throughput
                        cloud API fallback.
                      </li>
                      <li>
                        <strong>Explainable AI & Visual Similarity Retrieval:</strong> Integrated
                        Grad-CAM diagnostic saliency heatmaps and an embedding-based visual search engine
                        (1280-dimensional feature representations) to retrieve matching reference
                        evidence from historical databases, providing transparent diagnostic rationale to
                        agricultural scientists and farmers.
                      </li>
                      <li>
                        <strong>Scientist Collaboration & Active Learning Pipeline:</strong> Built a
                        role-based workflow (Farmer, Scientist, Administrator) routing low-confidence AI
                        scans to an interactive tele-consultation workspace for expert verification,
                        seamlessly pushing validated samples into a continuous model retraining queue.
                      </li>
                      <li>
                        <strong>Rice Pest Pheno – Spatial Forecasting Portal (IRRI Collaboration):</strong>{" "}
                        Developed interactive Web GIS portals using OpenLayers, GeoServer, and PostGIS
                        to map nationwide pest outbreaks and meteorological vulnerability zones;
                        implemented hybrid Flutter WebView integration for mobile access (iirrricepest.org).
                      </li>
                      <li>
                        <strong>Multi-Model Weather & Pest Predictive Pipelines:</strong> Formulated
                        automated forecasting pipelines integrating ARIMA, Artificial Neural Networks
                        (ANN), and regression models in R and Python, evaluating RMSE across multi-year
                        parameters (temperature, humidity, precipitation, wind speed); automated data
                        ingestion via Java Spring batch schedulers.
                      </li>
                      <li>
                        <strong>IIRR Geo-Rice Decision Support Portal:</strong> Published multi-decadal
                        agricultural GIS datasets over real-world spatial coordinates with interactive
                        choropleth layers, spatial queries, and multi-parameter filtering across Indian
                        states (iirr-grid.in).
                      </li>
                      <li>
                        <strong>Administrative GIS & Operations Management:</strong> Engineered a
                        comprehensive admin dashboard featuring interactive India GIS maps, language
                        breakdown charts, direct database table editing, and automated broadcast push
                        notifications for farmers.
                      </li>
                    </ul>
                  </div>

                  <div className="doc-job" style={{ marginTop: "14px" }}>
                    <div className="doc-job-head">
                      <span className="doc-bold">
                        Central Research Institute for Dryland Agriculture (ICAR-CRIDA) | Hyderabad, India
                      </span>
                      <span className="doc-date">February 2021 – February 2022</span>
                    </div>
                    <div className="doc-job-sub">Web Developer & GIS Associate</div>
                    <ul className="doc-list">
                      <li>
                        <strong>AICRPDA National Research Portal:</strong> Spearheaded web portal design
                        and feature enhancements for the All India Coordinated Research Project for
                        Dryland Agriculture using JavaScript, HTML5, CSS3, jQuery, AJAX, and JSP.
                      </li>
                      <li>
                        <strong>Geospatial Data Publishing:</strong> Published geographic shapefiles and
                        spatial layers via GeoServer and ArcGIS, integrating dynamic web map views for
                        dryland soil and crop research.
                      </li>
                      <li>
                        <strong>Database Engineering & Query Optimization:</strong> Managed and
                        maintained PostgreSQL and MySQL relational databases, developing optimized
                        spatial and tabular queries to extract multi-year agro-climatic trial statistics.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="doc-section">
                  <div className="doc-section-heading">FEATURED SOFTWARE PROJECTS</div>
                  <div className="doc-job">
                    <div className="doc-job-head">
                      <span className="doc-bold">FinTrack – Full-Stack Personal Finance & Budget Management SaaS</span>
                      <span className="doc-date">React, TypeScript, Express, PostgreSQL, Prisma, Vercel</span>
                    </div>
                    <ul className="doc-list">
                      <li>
                        Architected a production-ready personal finance platform enabling users to track live
                        transactions, manage category budgets, track milestone savings targets, and
                        visualize expense trends using Chart.js.
                      </li>
                      <li>
                        Engineered an Express backend with Prisma ORM deployed serverless on Vercel with Neon
                        PostgreSQL; built JWT auth with password recovery workflows.
                      </li>
                    </ul>
                  </div>

                  <div className="doc-job" style={{ marginTop: "10px" }}>
                    <div className="doc-job-head">
                      <span className="doc-bold">Interactive 3D Web Workspace Portfolio</span>
                      <span className="doc-date">Three.js, React Three Fiber, GSAP, TypeScript, Vite</span>
                    </div>
                    <ul className="doc-list">
                      <li>
                        Designed an immersive 3D developer portfolio showcasing projects and skills within a
                        photorealistic isometric room environment.
                      </li>
                      <li>
                        Leveraged Three.js and React Three Fiber to build custom PBR lighting, interactive
                        3D monitor screens, draggable models, and camera orbit choreography optimized for 60
                        FPS performance across desktop and mobile browsers.
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="doc-section">
                  <div className="doc-section-heading">RESEARCH PUBLICATIONS & SCHOLARLY WORK</div>
                  <ul className="doc-list">
                    <li>
                      <strong>
                        "RAISE: A Three-Tier Human-in-the-Loop Smart Agriculture System for Rice Crop Stress
                        Diagnosis, Expert Collaboration, and Dataset Governance"
                      </strong>{" "}
                      — <em>Co-Author | Targeted for Smart Agriculture & Computer Vision Journal Publication.</em>
                    </li>
                    <li>
                      <strong>
                        "Comparative Evaluation of Deep Learning Architectures for Multiclass Crop Stress
                        Diagnosis"
                      </strong>{" "}
                      — <em>Co-Author | ICAR-IIRR Technical Research Series.</em>
                    </li>
                  </ul>
                </div>

                <div className="doc-section" style={{ borderBottom: "none" }}>
                  <div className="doc-section-heading">EDUCATION & CREDENTIALS</div>
                  <div className="doc-job-head">
                    <span className="doc-bold">
                      Bachelor of Engineering (B.E.) — Computer Science & Engineering
                    </span>
                    <span className="doc-date">CGPA: 7.37 / 10 | 2016 – 2020</span>
                  </div>
                  <div className="doc-job-sub">
                    Brilliant Institute of Engineering & Technology, affiliated with JNTUH | Hyderabad, India
                  </div>
                  <div style={{ marginTop: "6px", fontSize: "12px", color: "#475569" }}>
                    <strong>Key Certifications:</strong> Flutter & Mobile App Architecture • Java SE & Spring
                    Boot Microservices • Applied Deep Learning & Computer Vision • PostGIS Spatial Database
                    Systems • Advanced Web GIS Development
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
