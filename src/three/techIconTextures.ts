import * as THREE from "three";

const textureCache: Record<string, THREE.CanvasTexture> = {};

const SKILL_LOGO_IMAGES: Record<string, { src: string; lightBackdrop?: boolean }> = {
  Python: { src: "/assets/skills/python.png" },
  TensorFlow: { src: "/assets/skills/tensorflow.png" },
  PyTorch: { src: "/assets/skills/pytorch.png" },
  MongoDB: { src: "/assets/skills/mongodb.png" },
  MySQL: { src: "/assets/skills/mysql.png" },
  "pgAdmin 4": { src: "/assets/skills/pgadmin4.png" },
  QGIS: { src: "/assets/skills/qgis.png" },
  Flutter: { src: "/assets/skills/flutter.png" },
  HTML: { src: "/assets/skills/html.png" },
  CSS: { src: "/assets/skills/css.png" },
  GitHub: { src: "/assets/skills/github.png" },
};

function drawTileBackdrop(ctx: CanvasRenderingContext2D, lightInnerBackdrop = false) {
  ctx.clearRect(0, 0, 512, 512);

  // Dark rounded tile background badge
  ctx.fillStyle = "#0c1322";
  ctx.beginPath();
  ctx.roundRect(16, 16, 480, 480, 80);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = "#334155";
  ctx.stroke();

  if (lightInnerBackdrop) {
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.roundRect(44, 44, 424, 424, 62);
    ctx.fill();
  }
}

export function getTechIconTexture(name: string): THREE.CanvasTexture {
  if (textureCache[name]) return textureCache[name];

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  textureCache[name] = texture;

  const customLogo = SKILL_LOGO_IMAGES[name];

  if (ctx) {
    drawTileBackdrop(ctx, Boolean(customLogo?.lightBackdrop));

    if (customLogo) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = customLogo.src;
      img.onload = () => {
        drawTileBackdrop(ctx, Boolean(customLogo.lightBackdrop));
        const pad = customLogo.lightBackdrop ? 64 : 48;
        ctx.drawImage(img, pad, pad, 512 - pad * 2, 512 - pad * 2);
        texture.needsUpdate = true;
      };
      texture.needsUpdate = true;
      return texture;
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    switch (name) {
      case "JavaScript":
        ctx.fillStyle = "#F7DF1E";
        ctx.beginPath();
        ctx.roundRect(60, 60, 392, 392, 48);
        ctx.fill();
        ctx.fillStyle = "#000000";
        ctx.font = "900 220px sans-serif";
        ctx.fillText("JS", 270, 290);
        break;

      case "React":
        ctx.strokeStyle = "#61DAFB";
        ctx.lineWidth = 26;
        ctx.beginPath();
        ctx.ellipse(256, 256, 175, 70, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(256, 256, 175, 70, Math.PI / 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(256, 256, 175, 70, -Math.PI / 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#61DAFB";
        ctx.beginPath();
        ctx.arc(256, 256, 38, 0, Math.PI * 2);
        ctx.fill();
        break;

      case "Node.js":
        ctx.fillStyle = "#339933";
        ctx.beginPath();
        ctx.moveTo(256, 60);
        ctx.lineTo(425, 155);
        ctx.lineTo(425, 355);
        ctx.lineTo(256, 450);
        ctx.lineTo(87, 355);
        ctx.lineTo(87, 155);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 150px sans-serif";
        ctx.fillText("JS", 256, 270);
        break;

      case "FastAPI":
        ctx.fillStyle = "#009688";
        ctx.font = "900 240px sans-serif";
        ctx.fillText("⚡", 256, 256);
        break;

      case "OpenAI":
        ctx.fillStyle = "#10A37F";
        ctx.font = "900 220px sans-serif";
        ctx.fillText("✴", 256, 256);
        break;

      default:
        ctx.fillStyle = "#38bdf8";
        ctx.font = "900 200px sans-serif";
        ctx.fillText(name.substring(0, 2), 256, 256);
    }
  }

  texture.needsUpdate = true;
  return texture;
}
