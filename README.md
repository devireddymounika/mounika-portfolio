<div align="center">

<!-- ==================== HEADER ==================== -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:060913,50:0f2247,100:005f73&height=200&section=header&text=Interactive%203D%20Developer%20Portfolio&fontSize=38&fontColor=ffffff&fontAlignY=38&desc=React%2019%20%E2%80%A2%20Three.js%20%E2%80%A2%20React%20Three%20Fiber%20%E2%80%A2%20GSAP&descAlignY=60&descSize=16" width="100%" alt="Header" />

<p align="center">
  <a href="https://mounika-portfolio-sable.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-mounika--portfolio--sable.vercel.app-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://play.google.com/store/apps/details?id=com.iirr.raise&hl=en_IN">
    <img src="https://img.shields.io/badge/RAISE_App-Google_Play-16A34A?style=for-the-badge&logo=googleplay&logoColor=white" alt="Play Store" />
  </a>
  <a href="https://github.com/devireddymounika/fintrack">
    <img src="https://img.shields.io/badge/FinTrack-GitHub_Repo-181717?style=for-the-badge&logo=github&logoColor=white" alt="FinTrack" />
  </a>
  <a href="https://www.linkedin.com/in/mounika-devireddy-9a57851b3/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect_Now-0A66C2?style=for-the-badge" alt="LinkedIn" />
  </a>
</p>

<!-- Technology Badges -->
<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,threejs,vite,tailwind,html,css&theme=dark" alt="Core Stack" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Three.js-r186-000000?style=flat-square&logo=three.js&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/R3F-v9.8-black?style=flat-square&logo=react&logoColor=white" alt="R3F" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Performance-60_FPS-success?style=flat-square&logo=speedtest&logoColor=white" alt="Performance" />
</p>

</div>

---

## 🌟 Overview

Welcome to the source repository for **Mounika Devireddy's Interactive 3D Developer Workspace**. 

This application reimagines the traditional developer portfolio as a **photorealistic 3D isometric room**, allowing recruiters and visitors to interactively explore projects, skills, certifications, and research work in a spatial 3D experience.

### 🎯 Key Highlights:
- **Spatial Storytelling:** Interactive 3D workstation featuring triple monitors, realistic PBR materials, and draggable desktop objects.
- **Cinematic Transitions:** GSAP-powered camera choreography smoothly gliding between isometric overview, screen zooms, and focus zones.
- **Dual-Mode Resume:** Built-in interactive tech résumé and print-accurate A4 document view with instant PDF/DOCX downloads.
- **Ultra-Fast Performance:** Built on React 19, TypeScript, and Vite 8 with optimized asset loading maintaining a smooth 60 FPS.

---

## 🏗️ Architecture & Interaction Flow

```mermaid
flowchart TD
    User["👤 Visitor / Recruiter"] --> AppRoot["🌌 App.tsx Root"]
    
    subgraph ThreeCanvas["3D Scene Engine (R3F Canvas)"]
        Scene["Scene.tsx (Lighting & Orbit Controls)"]
        Room["RoomEnvironment.tsx (PBR Walls & Ambient Lighting)"]
        Desk["TripleMonitorsDesk.tsx (Interactive Emissive Monitors)"]
        Holo["HolographicBoards.tsx (Floating 3D Tech Displays)"]
        Scene --> Room
        Scene --> Desk
        Scene --> Holo
    end
    
    subgraph UIOverlays["Glassmorphic UI Overlay System"]
        Nav["Navigation.tsx (3D Camera Quick Jump)"]
        About["AboutOverlay.tsx (Bio & National Research Experience)"]
        Projects["ProjectsOverlay.tsx (Filterable Showcase Grid)"]
        Modal["ProjectModal.tsx (Deep-Dive Project Specs)"]
        Resume["ResumeOverlay.tsx (Dual-Mode Interactive / Print CV)"]
        Contact["ContactOverlay.tsx (Direct Messaging & Socials)"]
    end
    
    AppRoot --> ThreeCanvas
    AppRoot --> UIOverlays
    Desk -- "Trigger Click" --> Modal
    Nav -- "Animate Camera" --> Scene
```

---

## ✨ Features & Capabilities

| Feature | Description |
|---|---|
| **🎮 Real-Time 3D Rendering** | Photorealistic room with PBR textures (wood, leather, brushed metal, glass) using Three.js and `@react-three/drei`. |
| **🎥 GSAP Camera Choreography** | Smooth interpolation between inspection angles, monitor zoom-ins, and wide isometric views. |
| **💡 Dynamic Lighting Rig** | Realistic directional sunlight, soft ambient occlusion, emissive screen glows, and interactive day/night modes. |
| **🖥️ Interactive Triple Monitors** | Working in-scene screens showcasing live code, statistics dashboards, and terminal feeds. |
| **📄 Dual-Mode CV Modal** | **Interactive Tech View** with skill chips and **A4 Document View** with one-click print and PDF/DOCX exports. |
| **📱 Mobile Responsive** | Dynamic touch-orbit gestures, adaptive pixel ratio, and automated fallback UI for smaller screens. |

---

## 📁 Project Structure

```plaintext
mounika-portfolio/
├── public/                 # Static assets & 3D models
│   ├── resume/             # Official PDF and DOCX resume files
│   └── textures/           # PBR material textures (wood planks, leather upholstery)
├── src/
│   ├── assets/             # Brand logos & preview snapshots
│   ├── components/         # Glassmorphic UI Overlays
│   │   ├── AboutOverlay.tsx        # Bio, institutes (ICAR-IIRR/CRIDA) & timeline
│   │   ├── ContactOverlay.tsx      # Contact form & social connections
│   │   ├── Navigation.tsx          # Camera angle jump controls
│   │   ├── ProjectModal.tsx        # In-depth project view with tech badges
│   │   ├── ProjectsOverlay.tsx     # Full project grid
│   │   ├── ResumeOverlay.tsx       # Dual-view interactive/document CV
│   │   ├── SkillsOverlay.tsx       # Categorized competencies & skill bars
│   │   └── TopBar.tsx              # Quick navigation header
│   ├── data/
│   │   └── portfolioData.ts        # Central data source for projects, skills & bio
│   ├── three/              # Three.js 3D Scene Modules
│   │   ├── Desk.tsx                # Workstation 3D geometry
│   │   ├── HolographicBoards.tsx   # Hologram boards with floating text
│   │   ├── RoomEnvironment.tsx    # Isometric room architecture & lighting
│   │   ├── Scene.tsx               # R3F Canvas root & camera controller
│   │   └── TripleMonitorsDesk.tsx  # Workstation monitors & screens
│   ├── App.tsx             # Main application orchestrator
│   └── main.tsx            # React DOM entry
├── package.json            # Project dependencies & scripts
├── tsconfig.json           # Strict TypeScript configuration
└── vite.config.ts          # Vite build configuration
```

---

## 🚀 Quickstart & Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or 20+ recommended)
- [npm](https://www.npmjs.com/) or `pnpm` / `yarn`

### 1. Clone the repository
```bash
git clone https://github.com/devireddymounika/mounika-portfolio.git
cd mounika-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

### 4. Build for production
```bash
npm run build
```
Generates optimized production assets in the `dist/` directory.

### 5. Preview production build
```bash
npm run preview
```

---

## 🌟 Featured Engineering Projects Highlighted

1. **[RAISE – Rice AI Stress Evaluator](https://play.google.com/store/apps/details?id=com.iirr.raise&hl=en_IN)**: Production Edge-Cloud AI platform on Google Play Store diagnosing 32 rice crop stresses with offline on-device TFLite inference (&lt;350ms) and Grad-CAM explainability.
2. **[IIRR Geo-Rice Portal](http://iirr-grid.in/)**: National Web GIS decision support portal mapping multi-decadal rice datasets across India using OpenLayers, GeoServer, and PostGIS.
3. **[Rice Pest Pheno-Forecasting Portal](http://www.iirrricepest.org/)**: AI-driven meteorological & pest phenological forecasting platform with ARIMA and neural network pipelines.
4. **[FinTrack SaaS](https://fintrack-xi-dun.vercel.app/)**: Full-stack personal finance and budget analytics web application built with React, Node.js, Express, and PostgreSQL.

---

## 👩‍💻 Author & Contact

**Devireddy Mounika Reddy**  
*Senior Web GIS & Full-Stack AI Engineer • Mobile & Cloud Solutions*  
Hyderabad, Telangana, India

<div align="center">

<a href="https://mounika-portfolio-sable.vercel.app/">
  <img src="https://img.shields.io/badge/Portfolio-mounika--portfolio--sable.vercel.app-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" />
</a>
&nbsp;
<a href="https://www.linkedin.com/in/mounika-devireddy-9a57851b3/">
  <img src="https://img.shields.io/badge/LinkedIn-Mounika_Devireddy-0A66C2?style=for-the-badge" alt="LinkedIn" />
</a>
&nbsp;
<a href="mailto:devireddymounikareddy9@gmail.com">
  <img src="https://img.shields.io/badge/Email-devireddymounikareddy9@gmail.com-DC2626?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
</a>
&nbsp;
<a href="https://github.com/devireddymounika">
  <img src="https://img.shields.io/badge/GitHub-devireddymounika-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
</a>

<br /><br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:060913,50:0f2247,100:005f73&height=100&section=footer" width="100%" alt="Footer Wave" />

</div>
