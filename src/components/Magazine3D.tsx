import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import {
  X,
  ShoppingBag,
  Check,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { Product } from '../types';
import { playPageTurnSound, playConfirmSound } from '../utils/audioEffects';

interface Magazine3DProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onOpenCart: () => void;
  cartCount?: number;
}

interface Hotspot {
  id: string;
  product: Product;
  action: 'add' | 'customize';
  page: 'left' | 'right';
  uMin: number;
  uMax: number;
  vMin: number;
  vMax: number;
}

// 6 Spreads:
// 0: Closed Book Front Cover
// 1: Chapter I - Manifesto & Cold-Pressed Super-Elixirs
// 2: Chapter II - High-Protein Muscle Fuel & Shakes
// 3: Chapter III - Detox Cleanses & Bioactive Nitro Shots
// 4: Chapter IV - Prescription Lab & Clinical Standards
// 5: Closed Book Back Cover
const TOTAL_SPREADS = 6;

const SPREAD_NAMES = [
  'Cover (Closed)',
  'Ch. 1',
  'Ch. 2',
  'Ch. 3',
  'Ch. 4',
  'Back Cover (Closed)',
];

const CATEGORY_IMAGES: Record<string, string> = {
  elixir: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=1200&q=85',
  shake: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=85',
  cleanse: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1200&q=85',
  shot: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=1200&q=85',
  cover: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85',
  lab: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=85',
  default: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1200&q=85',
};

const getProductImage = (product: Product): string => {
  if (product.imageUrl && typeof product.imageUrl === 'string' && product.imageUrl.startsWith('http')) {
    return product.imageUrl;
  }
  if (product.image && typeof product.image === 'string' && product.image.startsWith('http')) {
    return product.image;
  }
  const categoryKey = product.category ? product.category.toLowerCase() : 'default';
  return CATEGORY_IMAGES[categoryKey] || CATEGORY_IMAGES.default;
};

// Pre-load images helper
const imageCache: Record<string, HTMLImageElement> = {};
const preloadImage = (url: string): Promise<HTMLImageElement> => {
  if (imageCache[url] && imageCache[url].complete) {
    return Promise.resolve(imageCache[url]);
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageCache[url] = img;
      resolve(img);
    };
    img.onerror = () => {
      resolve(img);
    };
    img.src = url;
  });
};

/* -------------------------------------------------------------
 * PROCEDURAL REALISTIC WOOD TABLE TOP TEXTURE GENERATOR
 * Generates authentic walnut/oak wood planks with grain and studio lighting
 * ------------------------------------------------------------- */
function createWoodTextureCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Base rich dark walnut wood tone
  ctx.fillStyle = '#2A170E';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Planks across height (running horizontally across the desk)
  const plankHeight = 190;
  const numPlanks = Math.ceil(canvas.height / plankHeight) + 1;

  for (let p = 0; p < numPlanks; p++) {
    const py = p * plankHeight;
    // Plank color nuances
    const plankTones = ['#382317', '#2F1B11', '#3D2619', '#2C180E', '#342014'];
    ctx.fillStyle = plankTones[p % plankTones.length];
    ctx.fillRect(0, py, canvas.width, plankHeight - 4);

    // Fine wood grain fibers within plank
    for (let f = 0; f < 140; f++) {
      const fy = py + Math.random() * (plankHeight - 6);
      const isLight = Math.random() > 0.6;
      ctx.strokeStyle = isLight ? 'rgba(235, 190, 140, 0.05)' : 'rgba(12, 5, 2, 0.45)';
      ctx.lineWidth = 0.8 + Math.random() * 2.4;
      ctx.beginPath();
      ctx.moveTo(0, fy);
      const cp1y = fy + (Math.random() - 0.5) * 16;
      const cp2y = fy + (Math.random() - 0.5) * 16;
      ctx.bezierCurveTo(
        canvas.width * 0.33,
        cp1y,
        canvas.width * 0.66,
        cp2y,
        canvas.width,
        fy + (Math.random() - 0.5) * 10
      );
      ctx.stroke();
    }

    // Plank seam / bevel groove (deep dark shadow)
    ctx.fillStyle = '#0B0401';
    ctx.fillRect(0, py + plankHeight - 4, canvas.width, 4);

    // Plank top highlight edge (light bounce)
    ctx.fillStyle = 'rgba(255, 235, 205, 0.08)';
    ctx.fillRect(0, py, canvas.width, 1.5);
  }

  // Warm studio overhead lighting vignette (soft central glow on desk)
  const grad = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height * 0.5,
    140,
    canvas.width / 2,
    canvas.height * 0.5,
    canvas.width * 0.75
  );
  grad.addColorStop(0, 'rgba(255, 240, 220, 0.28)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.05)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.72)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  return canvas;
}

/* -------------------------------------------------------------
 * PROCEDURAL REALISTIC CONTACT DROP SHADOW ON TABLE
 * ------------------------------------------------------------- */
function createTableContactShadowCanvas(type: 'closed' | 'open'): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  if (type === 'closed') {
    // Tight dark core contact shadow under closed book + diffuse penumbra
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 240);
    grad.addColorStop(0, 'rgba(8, 3, 1, 0.92)');
    grad.addColorStop(0.25, 'rgba(12, 5, 2, 0.65)');
    grad.addColorStop(0.55, 'rgba(12, 5, 2, 0.28)');
    grad.addColorStop(0.85, 'rgba(12, 5, 2, 0.06)');
    grad.addColorStop(1, 'rgba(12, 5, 2, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  } else {
    // Dual wing contact shadow under open double page spread
    const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 250);
    grad.addColorStop(0, 'rgba(8, 3, 1, 0.88)');
    grad.addColorStop(0.3, 'rgba(12, 5, 2, 0.55)');
    grad.addColorStop(0.65, 'rgba(12, 5, 2, 0.22)');
    grad.addColorStop(0.9, 'rgba(12, 5, 2, 0.04)');
    grad.addColorStop(1, 'rgba(12, 5, 2, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  return canvas;
}

/* -------------------------------------------------------------
 * 3D PARAMETRIC OPEN MAGAZINE CURVED GEOMETRY BUILDER
 * Generates natural open magazine spine arch & edge curl
 * ------------------------------------------------------------- */
function createCurvedPageGeometry(
  side: 'left' | 'right',
  width = 1.48,
  height = 2.12,
  segmentsX = 64,
  segmentsY = 32
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, height, segmentsX, segmentsY);
  const pos = geo.attributes.position;
  const v3 = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);

    let distFromSpine: number;
    let newX: number;

    if (side === 'left') {
      distFromSpine = (width / 2 - v3.x) / width;
      newX = v3.x - width / 2;
    } else {
      distFromSpine = (v3.x + width / 2) / width;
      newX = v3.x + width / 2;
    }

    const d = Math.max(0, Math.min(1, distFromSpine));
    const vNorm = (v3.y + height / 2) / height;

    const spineRecess = -0.09 * Math.pow(1 - d, 2.5);
    const archForward = Math.sin(d * Math.PI * 0.95) * 0.12 * (1 - d * 0.35);
    const cornerLift = Math.pow(d, 3) * 0.04 * (1 - Math.abs(vNorm - 0.5) * 0.6);

    const newZ = spineRecess + archForward + cornerLift;

    pos.setXYZ(i, newX, v3.y, newZ);
  }

  geo.computeVertexNormals();
  return geo;
}

/* -------------------------------------------------------------
 * 3D TURNING PAGE GEOMETRY BUILDER (DYNAMIC BENDING WAVE)
 * ------------------------------------------------------------- */
function updateTurningPageGeometry(
  geo: THREE.BufferGeometry,
  progress: number, // 0 = right page, 1 = left page
  direction: 'next' | 'prev',
  width = 1.48,
  height = 2.12
) {
  const pos = geo.attributes.position;
  const segmentsX = 64;
  const segmentsY = 32;

  const angle = progress * Math.PI;
  const isLifting = Math.sin(angle);

  let index = 0;
  for (let iy = 0; iy <= segmentsY; iy++) {
    const vNorm = iy / segmentsY;
    const yCoord = (vNorm - 0.5) * height;

    for (let ix = 0; ix <= segmentsX; ix++) {
      const uNorm = ix / segmentsX;
      const radius = uNorm * width;

      const flexLag = Math.sin(Math.PI * uNorm) * 0.32 * isLifting;
      const effectiveAngle = angle + (direction === 'next' ? -flexLag : flexLag);

      const px = Math.cos(effectiveAngle) * radius;
      const pz = -0.09 + Math.sin(effectiveAngle) * radius + Math.sin(uNorm * Math.PI) * isLifting * 0.18;
      const py = yCoord + Math.sin(uNorm * Math.PI) * isLifting * 0.04 * (vNorm - 0.5);

      pos.setXYZ(index++, px, py, pz);
    }
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

export const Magazine3D: React.FC<Magazine3DProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onOpenCart,
  cartCount = 0,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [currentSpread, setCurrentSpread] = useState<number>(0);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Customizer modal state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customQty, setCustomQty] = useState<number>(1);
  const [addExtraProtein, setAddExtraProtein] = useState<boolean>(false);
  const [addChiaSeeds, setAddChiaSeeds] = useState<boolean>(false);
  const [addGingerBoost, setAddGingerBoost] = useState<boolean>(false);

  // Hotspots Registry for raycast click & hover
  const hotspotsRef = useRef<Record<number, Hotspot[]>>({});
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);
  const [isHoveringCover, setIsHoveringCover] = useState<boolean>(false);
  const [isHoveringBackCover, setIsHoveringBackCover] = useState<boolean>(false);

  // Three.js internal references
  const threeState = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    rootGroup: THREE.Group;
    closedFrontBookGroup: THREE.Group;
    closedBackBookGroup: THREE.Group;
    openMagazineGroup: THREE.Group;
    frontCoverMesh: THREE.Mesh;
    frontCoverMat: THREE.MeshStandardMaterial;
    backCoverMesh: THREE.Mesh;
    backCoverMat: THREE.MeshStandardMaterial;
    leftPageMesh: THREE.Mesh;
    rightPageMesh: THREE.Mesh;
    turningPageMesh: THREE.Mesh;
    turningPageMatFront: THREE.MeshStandardMaterial;
    turningPageMatBack: THREE.MeshStandardMaterial;
    leftMat: THREE.MeshStandardMaterial;
    rightMat: THREE.MeshStandardMaterial;
    raycaster: THREE.Raycaster;
    mouse: THREE.Vector2;
    isDragging: boolean;
    prevMousePos: { x: number; y: number };
    targetRotation: { x: number; y: number };
    currentRotation: { x: number; y: number };
    targetCameraPos: THREE.Vector3;
    animationFrameId: number;
    flipStartTime: number;
    flipDuration: number;
    flipDirection: 'next' | 'prev';
    flipTargetSpread: number;
  } | null>(null);

  // Categorized products
  const elixirs = useMemo(
    () => products.filter((p) => p.category?.toLowerCase().includes('elixir')),
    [products]
  );
  const shakes = useMemo(
    () => products.filter((p) => p.category?.toLowerCase().includes('shake')),
    [products]
  );
  const cleanses = useMemo(
    () => products.filter((p) => p.category?.toLowerCase().includes('cleanse')),
    [products]
  );
  const shots = useMemo(
    () => products.filter((p) => p.category?.toLowerCase().includes('shot')),
    [products]
  );

  /* -------------------------------------------------------------
   * HIGH-DPI CANVAS 2D TEXTURE GENERATOR
   * ------------------------------------------------------------- */
  const renderSpreadCanvas = useCallback(
    async (spreadIndex: number, side: 'left' | 'right' | 'cover' | 'backCover'): Promise<HTMLCanvasElement> => {
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 2262; // A4 Editorial Aspect Ratio
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return canvas;

      // Base background: Luxurious warm cream paper
      ctx.fillStyle = '#FAF8F5';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (side === 'left') {
        const spineGrad = ctx.createLinearGradient(canvas.width - 120, 0, canvas.width, 0);
        spineGrad.addColorStop(0, 'rgba(0,0,0,0)');
        spineGrad.addColorStop(1, 'rgba(0,0,0,0.18)');
        ctx.fillStyle = spineGrad;
        ctx.fillRect(canvas.width - 120, 0, 120, canvas.height);
      } else if (side === 'right') {
        const spineGrad = ctx.createLinearGradient(0, 0, 120, 0);
        spineGrad.addColorStop(0, 'rgba(0,0,0,0.18)');
        spineGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = spineGrad;
        ctx.fillRect(0, 0, 120, canvas.height);
      }

      if (!hotspotsRef.current[spreadIndex]) {
        hotspotsRef.current[spreadIndex] = [];
      }

      const addHotspot = (
        product: Product,
        action: 'add' | 'customize',
        x: number,
        y: number,
        w: number,
        h: number
      ) => {
        const uMin = x / canvas.width;
        const uMax = (x + w) / canvas.width;
        const vMin = 1 - (y + h) / canvas.height;
        const vMax = 1 - y / canvas.height;

        hotspotsRef.current[spreadIndex].push({
          id: `${product.id}-${action}-${side}`,
          product,
          action,
          page: side === 'left' ? 'left' : 'right',
          uMin,
          uMax,
          vMin,
          vMax,
        });
      };

      /* -----------------------------------------
       * SPREAD 0: CLOSED BOOK FRONT COVER ARTWORK
       * ----------------------------------------- */
      if (spreadIndex === 0 || side === 'cover') {
        const coverImg = await preloadImage(CATEGORY_IMAGES.cover);
        if (coverImg.complete && coverImg.naturalWidth > 0) {
          ctx.drawImage(coverImg, 0, 0, canvas.width, canvas.height);
        }

        // Dark luxury gradient overlay with warm vignette
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, 'rgba(4, 20, 29, 0.82)');
        grad.addColorStop(0.4, 'rgba(4, 20, 29, 0.35)');
        grad.addColorStop(1, 'rgba(4, 20, 29, 0.95)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Luxury double hairline gold/emerald border with corner notches
        ctx.strokeStyle = 'rgba(0, 255, 136, 0.5)';
        ctx.lineWidth = 3;
        ctx.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.strokeRect(74, 74, canvas.width - 148, canvas.height - 148);

        // Corner decorative accents
        const drawCorner = (x: number, y: number) => {
          ctx.fillStyle = '#00FF88';
          ctx.fillRect(x - 5, y - 5, 10, 10);
        };
        drawCorner(60, 60);
        drawCorner(canvas.width - 60, 60);
        drawCorner(60, canvas.height - 60);
        drawCorner(canvas.width - 60, canvas.height - 60);

        // Top Header Masthead
        ctx.fillStyle = '#00FF88';
        ctx.font = 'bold 24px monospace';
        ctx.letterSpacing = '8px';
        ctx.fillText('EST. 2026 • VOLUME VIII', 110, 150);

        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 20px monospace';
        ctx.letterSpacing = '4px';
        ctx.fillText('EDITION NO. 08', canvas.width - 400, 150);

        // Huge Editorial Masthead
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 120px serif';
        ctx.fillText('FITNESS', 110, 290);

        ctx.fillStyle = '#00FF88';
        ctx.font = 'italic 400 105px serif';
        ctx.fillText('JUICE BAR', 110, 400);

        // Divider rule with center diamond
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(110, 440);
        ctx.lineTo(canvas.width - 110, 440);
        ctx.stroke();

        // Main Story Box
        ctx.fillStyle = 'rgba(4, 20, 29, 0.88)';
        ctx.fillRect(90, canvas.height - 840, canvas.width - 180, 620);
        ctx.strokeStyle = 'rgba(0, 255, 136, 0.6)';
        ctx.lineWidth = 2;
        ctx.strokeRect(90, canvas.height - 840, canvas.width - 180, 620);

        ctx.fillStyle = '#00FF88';
        ctx.font = 'bold 22px monospace';
        ctx.letterSpacing = '4px';
        ctx.fillText('+ THE PERFORMANCE & LONGEVITY ISSUE', 130, canvas.height - 770);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 58px serif';
        ctx.fillText('The Architecture of Clean Energy', 130, canvas.height - 685);
        ctx.fillText('& Macro Fuel.', 130, canvas.height - 615);

        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('15,000 PSI hydraulic extraction, zero added sugar,', 130, canvas.height - 530);
        ctx.fillText('bioactive adaptogens & micro-filtered whey isolate.', 130, canvas.height - 480);

        // Click to open prompt CTA
        ctx.fillStyle = '#00FF88';
        ctx.fillRect(130, canvas.height - 390, 460, 80);
        ctx.fillStyle = '#051A24';
        ctx.font = '900 24px monospace';
        ctx.fillText('⚡ OPEN 3D MAGAZINE →', 180, canvas.height - 340);
      }

      /* -----------------------------------------
       * SPREAD 1: MANIFESTO (LEFT) & CH. I ELIXIRS (RIGHT)
       * ----------------------------------------- */
      else if (spreadIndex === 1) {
        if (side === 'left') {
          // Left page: Manifesto & Editorial Letter
          ctx.fillStyle = '#051821';
          ctx.fillRect(60, 60, canvas.width - 120, canvas.height - 120);

          ctx.strokeStyle = 'rgba(0, 255, 136, 0.5)';
          ctx.lineWidth = 3;
          ctx.strokeRect(80, 80, canvas.width - 160, canvas.height - 160);

          ctx.fillStyle = '#00FF88';
          ctx.font = 'bold 26px monospace';
          ctx.letterSpacing = '6px';
          ctx.fillText('EDITORIAL / ESSAY • VOL. 08', 120, 160);

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'italic 900 68px serif';
          ctx.fillText('The Cold-Press', 120, 270);
          ctx.fillText('Manifesto.', 120, 350);

          // Gold Quote Box
          ctx.fillStyle = 'rgba(0, 255, 136, 0.08)';
          ctx.fillRect(120, 390, canvas.width - 240, 100);
          ctx.strokeStyle = '#00FF88';
          ctx.lineWidth = 2;
          ctx.strokeRect(120, 390, canvas.width - 240, 100);
          ctx.fillStyle = '#00FF88';
          ctx.font = 'italic bold 26px serif';
          ctx.fillText('"Cellular vitality is forged in molecular purity."', 150, 450);

          ctx.fillStyle = '#CBD5E1';
          ctx.font = 'bold 26px sans-serif';
          const lines = [
            'We believe that optimal human performance starts with cellular purity.',
            'Every bottle in this collection is cold-pressed under 15,000 PSI of',
            'hydraulic force—never heated, never pasteurized, zero added sugars.',
            '',
            'From adaptogenic nitro elixirs to grass-fed whey recovery blends,',
            'our recipes are formulated by sports nutritionists and master mixologists',
            'to ignite metabolic energy and accelerate muscle repair.',
          ];
          let ty = 540;
          lines.forEach((line) => {
            ctx.fillStyle = '#CBD5E1';
            ctx.font = '26px sans-serif';
            ctx.fillText(line, 120, ty);
            ty += 46;
          });

          // 3 Formulation Pillars
          const pillars = [
            '01. 100% Certified Regenerative Organic Produce',
            '02. Pure Hydraulic Cold Extraction (15,000 PSI)',
            '03. Bioactive Adaptogens & Clean Macro Fuel',
          ];
          ty += 20;
          pillars.forEach((p) => {
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 28px monospace';
            ctx.fillText(p, 120, ty);
            ty += 52;
          });

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'italic bold 34px serif';
          ctx.fillText('Dr. Marcus Vance, Head of Formulations', 120, ty + 60);
          ctx.fillStyle = '#94A3B8';
          ctx.font = 'bold 20px monospace';
          ctx.fillText('FJB Performance Labs • Zurich & Austin', 120, ty + 105);
        } else {
          // Right page: Chapter I Super-Elixirs
          const items = elixirs.length > 0 ? elixirs : products.slice(0, 4);
          const pageItems = items.slice(0, 2);

          ctx.fillStyle = '#051821';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('CHAPTER I • RAW SUPER-ELIXIRS', 100, 110);

          ctx.fillStyle = '#051821';
          ctx.font = '900 64px serif';
          ctx.fillText('Cold-Pressed Elixirs', 100, 180);

          ctx.strokeStyle = '#051821';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(100, 210);
          ctx.lineTo(canvas.width - 100, 210);
          ctx.stroke();

          let itemY = 240;
          for (const item of pageItems) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(80, itemY, canvas.width - 160, 930);
            ctx.strokeStyle = 'rgba(5, 24, 33, 0.14)';
            ctx.lineWidth = 2;
            ctx.strokeRect(80, itemY, canvas.width - 160, 930);

            const imgUrl = getProductImage(item);
            const pImg = await preloadImage(imgUrl);
            if (pImg.complete && pImg.naturalWidth > 0) {
              ctx.drawImage(pImg, 110, itemY + 30, canvas.width - 220, 400);
            }

            if (item.badge) {
              ctx.fillStyle = '#051821';
              ctx.fillRect(110, itemY + 30, 240, 48);
              ctx.fillStyle = '#00FF88';
              ctx.font = 'bold 20px monospace';
              ctx.fillText(item.badge, 130, itemY + 62);
            }

            // Price Tag
            ctx.fillStyle = '#051821';
            ctx.font = '900 62px serif';
            ctx.fillText(`$${item.price.toFixed(2)}`, canvas.width - 320, itemY + 500);

            // Title
            ctx.fillStyle = '#051821';
            ctx.font = '900 52px serif';
            ctx.fillText(item.name, 110, itemY + 500);

            // Subtext / Description
            ctx.fillStyle = '#334155';
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText(item.subtext || 'Pure hydraulic cold-pressed formula.', 110, itemY + 560);

            // Macro Pills
            const p = item.specs?.protein || '20g Whey';
            const c = item.specs?.calories ? `${item.specs.calories} kcal` : '140 kcal';
            ctx.fillStyle = '#051821';
            ctx.fillRect(110, itemY + 610, 220, 56);
            ctx.fillRect(360, itemY + 610, 190, 56);

            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 26px monospace';
            ctx.fillText(`⚡ ${p}`, 130, itemY + 648);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(`🔥 ${c}`, 380, itemY + 648);

            // Ingredients
            if (item.ingredients) {
              ctx.fillStyle = '#475569';
              ctx.font = 'italic 24px serif';
              ctx.fillText('Formula: ' + item.ingredients.slice(0, 4).join(' • '), 110, itemY + 725);
            }

            // Buttons
            const btnAddX = 110;
            const btnAddY = itemY + 790;
            const btnAddW = 340;
            const btnAddH = 84;

            ctx.fillStyle = '#051821';
            ctx.fillRect(btnAddX, btnAddY, btnAddW, btnAddH);
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 26px monospace';
            ctx.fillText('+ ADD TO BAG', btnAddX + 60, btnAddY + 53);
            addHotspot(item, 'add', btnAddX, btnAddY, btnAddW, btnAddH);

            const btnCustX = 480;
            const btnCustY = itemY + 790;
            const btnCustW = 280;
            const btnCustH = 84;

            ctx.strokeStyle = '#051821';
            ctx.lineWidth = 3;
            ctx.strokeRect(btnCustX, btnCustY, btnCustW, btnCustH);
            ctx.fillStyle = '#051821';
            ctx.font = 'bold 26px monospace';
            ctx.fillText('CUSTOMIZE ⚙', btnCustX + 38, btnCustY + 53);
            addHotspot(item, 'customize', btnCustX, btnCustY, btnCustW, btnCustH);

            itemY += 980;
          }
        }
      }

      /* -----------------------------------------
       * SPREAD 2: CHAPTER II - HIGH-PROTEIN SHAKES
       * ----------------------------------------- */
      else if (spreadIndex === 2) {
        const items = shakes.length > 0 ? shakes : products.slice(2, 6);
        const pageItems = side === 'left' ? items.slice(0, 2) : items.slice(2, 4);

        ctx.fillStyle = '#051821';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(side === 'left' ? 'CHAPTER II • MACRO RECOVERY' : 'CHAPTER II • ANABOLIC FUEL', 100, 110);

        ctx.fillStyle = '#051821';
        ctx.font = '900 64px serif';
        ctx.fillText(side === 'left' ? 'Muscle Fuel Shakes' : 'Grass-Fed Whey Blends', 100, 180);

        ctx.strokeStyle = '#051821';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(100, 210);
        ctx.lineTo(canvas.width - 100, 210);
        ctx.stroke();

        let itemY = 240;
        for (const item of pageItems) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(80, itemY, canvas.width - 160, 930);
          ctx.strokeStyle = 'rgba(5, 24, 33, 0.14)';
          ctx.lineWidth = 2;
          ctx.strokeRect(80, itemY, canvas.width - 160, 930);

          const imgUrl = getProductImage(item);
          const pImg = await preloadImage(imgUrl);
          if (pImg.complete && pImg.naturalWidth > 0) {
            ctx.drawImage(pImg, 110, itemY + 30, canvas.width - 220, 400);
          }

          if (item.badge) {
            ctx.fillStyle = '#051821';
            ctx.fillRect(110, itemY + 30, 240, 48);
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 20px monospace';
            ctx.fillText(item.badge, 130, itemY + 62);
          }

          ctx.fillStyle = '#051821';
          ctx.font = '900 62px serif';
          ctx.fillText(`$${item.price.toFixed(2)}`, canvas.width - 320, itemY + 500);

          ctx.fillStyle = '#051821';
          ctx.font = '900 52px serif';
          ctx.fillText(item.name, 110, itemY + 500);

          ctx.fillStyle = '#334155';
          ctx.font = 'bold 28px sans-serif';
          ctx.fillText(item.subtext || 'Grass-fed whey protein with raw amino fuel.', 110, itemY + 560);

          const p = item.specs?.protein || '30g Whey';
          const c = item.specs?.calories ? `${item.specs.calories} kcal` : '320 kcal';
          ctx.fillStyle = '#051821';
          ctx.fillRect(110, itemY + 610, 240, 56);
          ctx.fillRect(380, itemY + 610, 190, 56);

          ctx.fillStyle = '#00FF88';
          ctx.font = 'bold 26px monospace';
          ctx.fillText(`⚡ ${p}`, 130, itemY + 648);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(`🔥 ${c}`, 400, itemY + 648);

          if (item.ingredients) {
            ctx.fillStyle = '#475569';
            ctx.font = 'italic 24px serif';
            ctx.fillText('Formula: ' + item.ingredients.slice(0, 4).join(' • '), 110, itemY + 725);
          }

          const btnAddX = 110;
          const btnAddY = itemY + 790;
          const btnAddW = 340;
          const btnAddH = 84;

          ctx.fillStyle = '#051821';
          ctx.fillRect(btnAddX, btnAddY, btnAddW, btnAddH);
          ctx.fillStyle = '#00FF88';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('+ ADD TO BAG', btnAddX + 60, btnAddY + 53);
          addHotspot(item, 'add', btnAddX, btnAddY, btnAddW, btnAddH);

          const btnCustX = 480;
          const btnCustY = itemY + 790;
          const btnCustW = 280;
          const btnCustH = 84;

          ctx.strokeStyle = '#051821';
          ctx.lineWidth = 3;
          ctx.strokeRect(btnCustX, btnCustY, btnCustW, btnCustH);
          ctx.fillStyle = '#051821';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('CUSTOMIZE ⚙', btnCustX + 38, btnCustY + 53);
          addHotspot(item, 'customize', btnCustX, btnCustY, btnCustW, btnCustH);

          itemY += 980;
        }
      }

      /* -----------------------------------------
       * SPREAD 3: CHAPTER III - DETOX & NITRO SHOTS
       * ----------------------------------------- */
      else if (spreadIndex === 3) {
        if (side === 'left') {
          ctx.fillStyle = '#051821';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('CHAPTER III • SYSTEMIC CLEANSES', 100, 110);

          ctx.fillStyle = '#051821';
          ctx.font = '900 64px serif';
          ctx.fillText('Detox Cleanse Protocols', 100, 180);

          ctx.strokeStyle = '#051821';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(100, 210);
          ctx.lineTo(canvas.width - 100, 210);
          ctx.stroke();

          const cleanseItems = cleanses.length > 0 ? cleanses : products.slice(0, 2);
          let cY = 240;
          for (const item of cleanseItems) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(80, cY, canvas.width - 160, 930);
            ctx.strokeStyle = 'rgba(5, 24, 33, 0.14)';
            ctx.lineWidth = 2;
            ctx.strokeRect(80, cY, canvas.width - 160, 930);

            const imgUrl = getProductImage(item);
            const pImg = await preloadImage(imgUrl);
            if (pImg.complete && pImg.naturalWidth > 0) {
              ctx.drawImage(pImg, 110, cY + 30, canvas.width - 220, 400);
            }

            ctx.fillStyle = '#051821';
            ctx.font = '900 62px serif';
            ctx.fillText(`$${item.price.toFixed(2)}`, canvas.width - 320, cY + 500);

            ctx.fillStyle = '#051821';
            ctx.font = '900 52px serif';
            ctx.fillText(item.name, 110, cY + 500);

            ctx.fillStyle = '#334155';
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText(item.subtext || 'Multi-day systemic reset cleanse protocol.', 110, cY + 560);

            ctx.fillStyle = '#051821';
            ctx.fillRect(110, cY + 610, 360, 56);
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 26px monospace';
            ctx.fillText('🌱 6 Elixirs + 2 Shots/Day', 130, cY + 648);

            const btnAddX = 110;
            const btnAddY = cY + 790;
            const btnAddW = 380;
            const btnAddH = 84;

            ctx.fillStyle = '#051821';
            ctx.fillRect(btnAddX, btnAddY, btnAddW, btnAddH);
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 26px monospace';
            ctx.fillText('+ ORDER CLEANSE', btnAddX + 60, btnAddY + 53);
            addHotspot(item, 'add', btnAddX, btnAddY, btnAddW, btnAddH);

            cY += 980;
          }
        } else {
          ctx.fillStyle = '#051821';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('CHAPTER III • CONCENTRATED NITRO', 100, 110);

          ctx.fillStyle = '#051821';
          ctx.font = '900 64px serif';
          ctx.fillText('Bioactive Wellness Shots', 100, 180);

          ctx.strokeStyle = '#051821';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(100, 210);
          ctx.lineTo(canvas.width - 100, 210);
          ctx.stroke();

          const shotItems = shots.length > 0 ? shots : products.slice(2, 4);
          let sY = 240;
          for (const item of shotItems) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(80, sY, canvas.width - 160, 930);
            ctx.strokeStyle = 'rgba(5, 24, 33, 0.14)';
            ctx.lineWidth = 2;
            ctx.strokeRect(80, sY, canvas.width - 160, 930);

            const imgUrl = getProductImage(item);
            const pImg = await preloadImage(imgUrl);
            if (pImg.complete && pImg.naturalWidth > 0) {
              ctx.drawImage(pImg, 110, sY + 30, canvas.width - 220, 400);
            }

            ctx.fillStyle = '#051821';
            ctx.font = '900 62px serif';
            ctx.fillText(`$${item.price.toFixed(2)}`, canvas.width - 320, sY + 500);

            ctx.fillStyle = '#051821';
            ctx.font = '900 52px serif';
            ctx.fillText(item.name, 110, sY + 500);

            ctx.fillStyle = '#334155';
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText(item.subtext || 'Concentrated raw adaptogenic shot.', 110, sY + 560);

            ctx.fillStyle = '#051821';
            ctx.fillRect(110, sY + 610, 380, 56);
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 26px monospace';
            ctx.fillText('🔥 2 fl oz Concentrated Surge', 130, sY + 648);

            const btnAddX = 110;
            const btnAddY = sY + 790;
            const btnAddW = 340;
            const btnAddH = 84;

            ctx.fillStyle = '#051821';
            ctx.fillRect(btnAddX, btnAddY, btnAddW, btnAddH);
            ctx.fillStyle = '#00FF88';
            ctx.font = 'bold 26px monospace';
            ctx.fillText('+ ADD SHOT', btnAddX + 80, btnAddY + 53);
            addHotspot(item, 'add', btnAddX, btnAddY, btnAddW, btnAddH);

            sY += 980;
          }
        }
      }

      /* -----------------------------------------
       * SPREAD 4: PRESCRIPTION LAB & CLINICAL STANDARDS
       * ----------------------------------------- */
      else if (spreadIndex === 4) {
        if (side === 'left') {
          // Left page: Custom Prescription Lab
          ctx.fillStyle = '#051821';
          ctx.fillRect(60, 60, canvas.width - 120, canvas.height - 120);

          ctx.strokeStyle = 'rgba(0, 255, 136, 0.5)';
          ctx.lineWidth = 3;
          ctx.strokeRect(80, 80, canvas.width - 160, canvas.height - 160);

          ctx.fillStyle = '#00FF88';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('CHAPTER IV • CUSTOM FORMULATION', 120, 160);

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '900 64px serif';
          ctx.fillText('Prescription Lab.', 120, 250);

          ctx.fillStyle = '#CBD5E1';
          ctx.font = 'bold 28px sans-serif';
          ctx.fillText('Formulate your custom base with high-potency adaptogens.', 120, 310);

          const steps = [
            { step: '01', title: 'Select Base Extract', desc: 'Hydraulic Green Apple, Golden Pineapple, or Pure Alkaline' },
            { step: '02', title: 'Choose Clean Protein', desc: 'Grass-Fed Whey (30g) or Organic Pea/Spirulina (28g)' },
            { step: '03', title: 'Infuse Bioactive Boosters', desc: 'Ashwagandha, Raw Ginger Nitro, Chia Seeds, or Marine Collagen' },
          ];

          let sy = 400;
          steps.forEach((s) => {
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.fillRect(120, sy, canvas.width - 240, 180);
            ctx.strokeStyle = 'rgba(0,255,136,0.4)';
            ctx.lineWidth = 2;
            ctx.strokeRect(120, sy, canvas.width - 240, 180);

            ctx.fillStyle = '#00FF88';
            ctx.font = '900 48px monospace';
            ctx.fillText(s.step, 160, sy + 80);

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '900 36px serif';
            ctx.fillText(s.title, 260, sy + 75);

            ctx.fillStyle = '#CBD5E1';
            ctx.font = 'bold 26px sans-serif';
            ctx.fillText(s.desc, 260, sy + 125);

            sy += 230;
          });
        } else {
          // Right page: Clinical Standards & Pure Science
          ctx.fillStyle = '#051821';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('CHAPTER IV • CLINICAL STANDARDS', 100, 110);

          ctx.fillStyle = '#051821';
          ctx.font = '900 64px serif';
          ctx.fillText('The Clinical Standard', 100, 180);

          ctx.strokeStyle = '#051821';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(100, 210);
          ctx.lineTo(canvas.width - 100, 210);
          ctx.stroke();

          const labImg = await preloadImage(CATEGORY_IMAGES.lab);
          if (labImg.complete && labImg.naturalWidth > 0) {
            ctx.drawImage(labImg, 100, 250, canvas.width - 200, 480);
          }

          const pillars = [
            { title: '15,000 PSI Hydraulic Force', desc: 'Cold-extracted under pure pressure. Zero heat, maximum enzyme bio-availability.' },
            { title: '100% Certified Organic', desc: 'Harvested from certified regenerative soil farms within 24 hours of pressing.' },
            { title: 'Sports Nutritionist Verified', desc: 'Calculated macro splits designed specifically for cellular energy & athletic repair.' },
          ];

          let py = 780;
          pillars.forEach((p, idx) => {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(90, py, canvas.width - 180, 160);
            ctx.strokeStyle = 'rgba(5, 24, 33, 0.14)';
            ctx.lineWidth = 2;
            ctx.strokeRect(90, py, canvas.width - 180, 160);

            ctx.fillStyle = '#051821';
            ctx.font = '900 32px serif';
            ctx.fillText(`0${idx + 1}. ${p.title}`, 120, py + 60);

            ctx.fillStyle = '#475569';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText(p.desc, 120, py + 110);

            py += 190;
          });

          // Next page cue
          ctx.fillStyle = '#051821';
          ctx.fillRect(90, canvas.height - 320, canvas.width - 180, 90);
          ctx.fillStyle = '#00FF88';
          ctx.font = 'bold 26px monospace';
          ctx.fillText('TURN PAGE TO CLOSE BOOK →', 420, canvas.height - 265);
        }
      }

      /* -----------------------------------------
       * SPREAD 5: CLOSED BOOK BACK COVER
       * ----------------------------------------- */
      else if (spreadIndex === 5 || side === 'backCover') {
        ctx.fillStyle = '#051821';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Gold / emerald outer luxury border
        ctx.strokeStyle = 'rgba(0, 255, 136, 0.5)';
        ctx.lineWidth = 4;
        ctx.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.strokeRect(74, 74, canvas.width - 148, canvas.height - 148);

        ctx.fillStyle = '#00FF88';
        ctx.font = 'bold 28px monospace';
        ctx.letterSpacing = '6px';
        ctx.fillText('FITNESS JUICE BAR • OFFICIAL CATALOG', 120, 180);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 96px serif';
        ctx.fillText('DRINK CLEAN.', 120, 320);
        ctx.fillStyle = '#00FF88';
        ctx.fillText('LIVE LIMITLESS.', 120, 425);

        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('Available at flagship health clubs, elite training', 120, 530);
        ctx.fillText('centers, and direct to door nationwide.', 120, 580);

        // Reopen button CTA
        ctx.fillStyle = 'rgba(0, 255, 136, 0.15)';
        ctx.fillRect(120, 670, 520, 80);
        ctx.strokeStyle = '#00FF88';
        ctx.lineWidth = 2;
        ctx.strokeRect(120, 670, 520, 80);
        ctx.fillStyle = '#00FF88';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('⚡ CLICK TO REOPEN MENU ←', 160, 720);

        // Barcode block
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(120, canvas.height - 520, 460, 180);
        ctx.fillStyle = '#000000';
        let bx = 150;
        for (let i = 0; i < 35; i++) {
          const barW = i % 3 === 0 ? 7 : i % 2 === 0 ? 4 : 9;
          ctx.fillRect(bx, canvas.height - 490, barW, 100);
          bx += barW + (i % 4 === 0 ? 7 : 4);
        }
        ctx.font = 'bold 20px monospace';
        ctx.fillText('8 49302 91823 4', 270, canvas.height - 365);

        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('FSC-CERTIFIED 100% RECYCLED PAPER • EDITION 2026', 120, canvas.height - 220);
        ctx.fillText('INSTAGRAM: @FITNESSJUICEBAR • FITNESSJUICEBAR.COM', 120, canvas.height - 180);
      }

      return canvas;
    },
    [products, elixirs, shakes, cleanses, shots]
  );

  /* -------------------------------------------------------------
   * SPREAD TEXTURE UPDATER
   * ------------------------------------------------------------- */
  const updateSpreadTextures = useCallback(
    async (spreadIdx: number) => {
      if (!threeState.current) return;
      const { leftMat, rightMat, frontCoverMat, backCoverMat, renderer } = threeState.current;
      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      if (spreadIdx === 0) {
        const coverCanvas = await renderSpreadCanvas(0, 'cover');
        const coverTex = new THREE.CanvasTexture(coverCanvas);
        coverTex.colorSpace = THREE.SRGBColorSpace;
        coverTex.anisotropy = maxAniso;

        if (frontCoverMat.map) frontCoverMat.map.dispose();
        frontCoverMat.map = coverTex;
        frontCoverMat.needsUpdate = true;
      } else if (spreadIdx === 5) {
        const backCanvas = await renderSpreadCanvas(5, 'backCover');
        const backTex = new THREE.CanvasTexture(backCanvas);
        backTex.colorSpace = THREE.SRGBColorSpace;
        backTex.anisotropy = maxAniso;

        if (backCoverMat.map) backCoverMat.map.dispose();
        backCoverMat.map = backTex;
        backCoverMat.needsUpdate = true;
      } else {
        const [leftCanvas, rightCanvas] = await Promise.all([
          renderSpreadCanvas(spreadIdx, 'left'),
          renderSpreadCanvas(spreadIdx, 'right'),
        ]);

        const leftTex = new THREE.CanvasTexture(leftCanvas);
        leftTex.colorSpace = THREE.SRGBColorSpace;
        leftTex.anisotropy = maxAniso;
        leftTex.generateMipmaps = true;

        const rightTex = new THREE.CanvasTexture(rightCanvas);
        rightTex.colorSpace = THREE.SRGBColorSpace;
        rightTex.anisotropy = maxAniso;
        rightTex.generateMipmaps = true;

        if (leftMat.map) leftMat.map.dispose();
        if (rightMat.map) rightMat.map.dispose();

        leftMat.map = leftTex;
        leftMat.needsUpdate = true;

        rightMat.map = rightTex;
        rightMat.needsUpdate = true;
      }
    },
    [renderSpreadCanvas]
  );

  /* -------------------------------------------------------------
   * 3D PAGE FLIP / OPEN-CLOSE TRANSITION
   * ------------------------------------------------------------- */
  const flipToSpread = useCallback(
    async (targetSpread: number, direction: 'next' | 'prev') => {
      if (
        !threeState.current ||
        isFlipping ||
        targetSpread < 0 ||
        targetSpread >= TOTAL_SPREADS ||
        targetSpread === currentSpread
      ) {
        return;
      }

      setIsFlipping(true);
      playPageTurnSound(false);

      const state = threeState.current;
      state.flipStartTime = performance.now();
      state.flipDuration = 600;
      state.flipDirection = direction;
      state.flipTargetSpread = targetSpread;

      // Handle transitions between Closed Book Front (0), Open Spreads (1-4), and Closed Book Back (5)
      if (currentSpread === 0 || targetSpread === 0 || currentSpread === 5 || targetSpread === 5) {
        await updateSpreadTextures(targetSpread);
        setCurrentSpread(targetSpread);

        if (targetSpread === 0) {
          state.closedFrontBookGroup.visible = true;
          state.closedBackBookGroup.visible = false;
          state.openMagazineGroup.visible = false;
          state.targetRotation.x = 0.14;
          state.targetRotation.y = -0.22;
          state.targetCameraPos.set(0, 0.45, 4.3);
        } else if (targetSpread === 5) {
          state.closedFrontBookGroup.visible = false;
          state.closedBackBookGroup.visible = true;
          state.openMagazineGroup.visible = false;
          state.targetRotation.x = 0.14;
          state.targetRotation.y = 0.22;
          state.targetCameraPos.set(0, 0.45, 4.3);
        } else {
          state.closedFrontBookGroup.visible = false;
          state.closedBackBookGroup.visible = false;
          state.openMagazineGroup.visible = true;
          state.targetRotation.x = 0.08;
          state.targetRotation.y = -0.02;
          state.targetCameraPos.set(0, 0.45, 4.3);
        }

        setTimeout(() => {
          setIsFlipping(false);
        }, 300);
        return;
      }

      // Normal open page flip between spreads 1..4
      const [frontCanvas, backCanvas] = await Promise.all([
        renderSpreadCanvas(direction === 'next' ? currentSpread : targetSpread, direction === 'next' ? 'right' : 'left'),
        renderSpreadCanvas(direction === 'next' ? targetSpread : currentSpread, direction === 'next' ? 'left' : 'right'),
      ]);

      const maxAniso = state.renderer.capabilities.getMaxAnisotropy();

      const frontTex = new THREE.CanvasTexture(frontCanvas);
      frontTex.colorSpace = THREE.SRGBColorSpace;
      frontTex.anisotropy = maxAniso;

      const backTex = new THREE.CanvasTexture(backCanvas);
      backTex.colorSpace = THREE.SRGBColorSpace;
      backTex.anisotropy = maxAniso;

      if (state.turningPageMatFront.map) state.turningPageMatFront.map.dispose();
      if (state.turningPageMatBack.map) state.turningPageMatBack.map.dispose();

      state.turningPageMatFront.map = frontTex;
      state.turningPageMatFront.needsUpdate = true;
      state.turningPageMatBack.map = backTex;
      state.turningPageMatBack.needsUpdate = true;

      state.turningPageMesh.visible = true;

      setTimeout(async () => {
        await updateSpreadTextures(targetSpread);
        setCurrentSpread(targetSpread);
        state.turningPageMesh.visible = false;
        setIsFlipping(false);
      }, state.flipDuration);
    },
    [currentSpread, isFlipping, renderSpreadCanvas, updateSpreadTextures]
  );

  /* -------------------------------------------------------------
   * THREE.JS SCENE INITIALIZATION & RENDER LOOP
   * ------------------------------------------------------------- */
  useEffect(() => {
    if (!isOpen) return;

    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 4.3);
    camera.lookAt(0, -0.05, 0);

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 3. Lighting Setup (Warm Natural Studio Environment on Wood Table)
    const ambientLight = new THREE.AmbientLight(0xfff7ed, 2.6);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.8);
    keyLight.position.set(3.5, 6.0, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfef3c7, 1.2);
    fillLight.position.set(-4.0, 3.0, 3.5);
    scene.add(fillLight);

    const softRimLight = new THREE.DirectionalLight(0xffedd5, 1.4);
    softRimLight.position.set(-3.0, -1.5, 2.5);
    scene.add(softRimLight);

    // 4. Realistic 3D Horizontal Wooden Table Plane
    const woodCanvas = createWoodTextureCanvas();
    const woodTex = new THREE.CanvasTexture(woodCanvas);
    woodTex.colorSpace = THREE.SRGBColorSpace;
    woodTex.wrapS = THREE.RepeatWrapping;
    woodTex.wrapT = THREE.RepeatWrapping;
    woodTex.repeat.set(2, 2);

    const tableGeo = new THREE.PlaneGeometry(32, 28);
    const tableMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.45,
      metalness: 0.05,
    });
    const tableMesh = new THREE.Mesh(tableGeo, tableMat);
    tableMesh.rotation.x = -Math.PI / 2;
    tableMesh.position.set(0, -1.14, 0);
    scene.add(tableMesh);

    // 5. Root Pivot Group (The 3D Book)
    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, 0, 0);
    scene.add(rootGroup);

    // Shared edge & spine materials
    const closedEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xf2eee6,
      roughness: 0.85,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      color: 0x051a24,
      roughness: 0.5,
      metalness: 0.1,
    });

    // Dedicated Table Contact Shadows
    const shadowClosedCanvas = createTableContactShadowCanvas('closed');
    const shadowClosedTex = new THREE.CanvasTexture(shadowClosedCanvas);
    const shadowClosedMat = new THREE.MeshBasicMaterial({
      map: shadowClosedTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.88,
    });

    const shadowOpenCanvas = createTableContactShadowCanvas('open');
    const shadowOpenTex = new THREE.CanvasTexture(shadowOpenCanvas);
    const shadowOpenMat = new THREE.MeshBasicMaterial({
      map: shadowOpenTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.88,
    });

    // ---------------------------------------------------------
    // 5. CLOSED FRONT BOOK GROUP (Spread 0)
    // ---------------------------------------------------------
    const closedFrontBookGroup = new THREE.Group();
    closedFrontBookGroup.position.set(0, 0, 0);
    closedFrontBookGroup.visible = true;
    rootGroup.add(closedFrontBookGroup);

    const frontCoverGeo = new THREE.PlaneGeometry(1.52, 2.18);
    const frontCoverMat = new THREE.MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.1,
      side: THREE.FrontSide,
    });
    const frontCoverMesh = new THREE.Mesh(frontCoverGeo, frontCoverMat);
    frontCoverMesh.position.set(0, 0, 0.04);
    closedFrontBookGroup.add(frontCoverMesh);

    const backPlateFrontGeo = new THREE.PlaneGeometry(1.52, 2.18);
    const backPlateFrontMat = new THREE.MeshStandardMaterial({
      color: 0x051a24,
      roughness: 0.45,
      side: THREE.BackSide,
    });
    const backPlateFrontMesh = new THREE.Mesh(backPlateFrontGeo, backPlateFrontMat);
    backPlateFrontMesh.position.set(0, 0, -0.04);
    closedFrontBookGroup.add(backPlateFrontMesh);

    const spineGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.18, 32, 1, false, Math.PI / 2, Math.PI);
    const closedSpineFront = new THREE.Mesh(spineGeo, spineMat);
    closedSpineFront.position.set(-0.76, 0, 0);
    closedFrontBookGroup.add(closedSpineFront);

    const edgeRightFront = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.16, 0.076), closedEdgeMat);
    edgeRightFront.position.set(0.75, 0, 0);
    closedFrontBookGroup.add(edgeRightFront);

    const edgeTopFront = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.02, 0.076), closedEdgeMat);
    edgeTopFront.position.set(0, 1.08, 0);
    closedFrontBookGroup.add(edgeTopFront);

    const edgeBottomFront = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.02, 0.076), closedEdgeMat);
    edgeBottomFront.position.set(0, -1.08, 0);
    closedFrontBookGroup.add(edgeBottomFront);

    // Realistic flat contact shadow on the wooden table under front cover
    const shadowMeshFront = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), shadowClosedMat);
    shadowMeshFront.rotation.x = -Math.PI / 2;
    shadowMeshFront.position.set(0.12, -1.135, 0.15);
    closedFrontBookGroup.add(shadowMeshFront);

    // ---------------------------------------------------------
    // 6. CLOSED BACK BOOK GROUP (Spread 5)
    // ---------------------------------------------------------
    const closedBackBookGroup = new THREE.Group();
    closedBackBookGroup.position.set(0, 0, 0);
    closedBackBookGroup.visible = false;
    rootGroup.add(closedBackBookGroup);

    const backCoverGeo = new THREE.PlaneGeometry(1.52, 2.18);
    const backCoverMat = new THREE.MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.1,
      side: THREE.FrontSide,
    });
    const backCoverMesh = new THREE.Mesh(backCoverGeo, backCoverMat);
    backCoverMesh.position.set(0, 0, 0.04);
    closedBackBookGroup.add(backCoverMesh);

    const frontPlateBackGeo = new THREE.PlaneGeometry(1.52, 2.18);
    const frontPlateBackMesh = new THREE.Mesh(frontPlateBackGeo, backPlateFrontMat);
    frontPlateBackMesh.position.set(0, 0, -0.04);
    closedBackBookGroup.add(frontPlateBackMesh);

    // Spine on the Right Edge when looking at the back cover
    const closedSpineBack = new THREE.Mesh(spineGeo, spineMat);
    closedSpineBack.position.set(0.76, 0, 0);
    closedSpineBack.rotation.y = Math.PI;
    closedBackBookGroup.add(closedSpineBack);

    const edgeLeftBack = new THREE.Mesh(new THREE.BoxGeometry(0.02, 2.16, 0.076), closedEdgeMat);
    edgeLeftBack.position.set(-0.75, 0, 0);
    closedBackBookGroup.add(edgeLeftBack);

    const edgeTopBack = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.02, 0.076), closedEdgeMat);
    edgeTopBack.position.set(0, 1.08, 0);
    closedBackBookGroup.add(edgeTopBack);

    const edgeBottomBack = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.02, 0.076), closedEdgeMat);
    edgeBottomBack.position.set(0, -1.08, 0);
    closedBackBookGroup.add(edgeBottomBack);

    // Realistic flat contact shadow on table under back cover
    const shadowMeshBack = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.4), shadowClosedMat);
    shadowMeshBack.rotation.x = -Math.PI / 2;
    shadowMeshBack.position.set(-0.12, -1.135, 0.15);
    closedBackBookGroup.add(shadowMeshBack);

    // ---------------------------------------------------------
    // 7. OPEN MAGAZINE GROUP (Spreads 1..4)
    // ---------------------------------------------------------
    const openMagazineGroup = new THREE.Group();
    openMagazineGroup.position.set(0, 0, 0);
    openMagazineGroup.visible = false;
    rootGroup.add(openMagazineGroup);

    const leftGeo = createCurvedPageGeometry('left', 1.48, 2.12, 64, 32);
    const rightGeo = createCurvedPageGeometry('right', 1.48, 2.12, 64, 32);

    const leftMat = new THREE.MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.05,
      side: THREE.FrontSide,
    });
    const rightMat = new THREE.MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.05,
      side: THREE.FrontSide,
    });

    const leftPageMesh = new THREE.Mesh(leftGeo, leftMat);
    leftPageMesh.name = 'leftPage';
    openMagazineGroup.add(leftPageMesh);

    const rightPageMesh = new THREE.Mesh(rightGeo, rightMat);
    rightPageMesh.name = 'rightPage';
    openMagazineGroup.add(rightPageMesh);

    // Turning Page Sheet
    const turningGeo = new THREE.PlaneGeometry(1.48, 2.12, 64, 32);
    const turningPageMatFront = new THREE.MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.05,
      side: THREE.FrontSide,
    });
    const turningPageMatBack = new THREE.MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.05,
      side: THREE.BackSide,
    });

    const turningPageMesh = new THREE.Mesh(turningGeo, turningPageMatFront);
    turningPageMesh.visible = false;
    openMagazineGroup.add(turningPageMesh);

    // Center Spine Cylinder
    const openSpineGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.14, 32);
    const openSpineMesh = new THREE.Mesh(openSpineGeo, spineMat);
    openSpineMesh.position.set(0, 0, -0.095);
    openMagazineGroup.add(openSpineMesh);

    // Paper Edges of Open Magazine
    const edgeGeoSide = new THREE.BoxGeometry(0.03, 2.12, 0.06);
    const edgeLeft = new THREE.Mesh(edgeGeoSide, closedEdgeMat);
    edgeLeft.position.set(-1.485, 0, -0.03);
    openMagazineGroup.add(edgeLeft);

    const edgeRight = new THREE.Mesh(edgeGeoSide, closedEdgeMat);
    edgeRight.position.set(1.485, 0, -0.03);
    openMagazineGroup.add(edgeRight);

    const edgeGeoTB = new THREE.BoxGeometry(2.97, 0.03, 0.06);
    const edgeBottom = new THREE.Mesh(edgeGeoTB, closedEdgeMat);
    edgeBottom.position.set(0, -1.065, -0.03);
    openMagazineGroup.add(edgeBottom);

    const edgeTop = new THREE.Mesh(edgeGeoTB, closedEdgeMat);
    edgeTop.position.set(0, 1.065, -0.03);
    openMagazineGroup.add(edgeTop);

    // Open Contact Shadow on Wooden Table
    const shadowMeshOpen = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.5), shadowOpenMat);
    shadowMeshOpen.rotation.x = -Math.PI / 2;
    shadowMeshOpen.position.set(0, -1.135, 0.12);
    openMagazineGroup.add(shadowMeshOpen);

    // Raycaster & Mouse
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    threeState.current = {
      scene,
      camera,
      renderer,
      rootGroup,
      closedFrontBookGroup,
      closedBackBookGroup,
      openMagazineGroup,
      frontCoverMesh,
      frontCoverMat,
      backCoverMesh,
      backCoverMat,
      leftPageMesh,
      rightPageMesh,
      turningPageMesh,
      turningPageMatFront,
      turningPageMatBack,
      leftMat,
      rightMat,
      raycaster,
      mouse,
      isDragging: false,
      prevMousePos: { x: 0, y: 0 },
      targetRotation: { x: 0.14, y: -0.22 }, // Closed Book Front 3D isometric angle
      currentRotation: { x: 0.14, y: -0.22 },
      targetCameraPos: new THREE.Vector3(0, 0.45, 4.3),
      animationFrameId: 0,
      flipStartTime: 0,
      flipDuration: 600,
      flipDirection: 'next',
      flipTargetSpread: 1,
    };

    // Load initial cover texture
    updateSpreadTextures(0);

    // Render loop
    const renderLoop = () => {
      const state = threeState.current;
      if (!state) return;

      state.currentRotation.x += (state.targetRotation.x - state.currentRotation.x) * 0.12;
      state.currentRotation.y += (state.targetRotation.y - state.currentRotation.y) * 0.12;

      state.rootGroup.rotation.x = state.currentRotation.x;
      state.rootGroup.rotation.y = state.currentRotation.y;

      state.camera.position.lerp(state.targetCameraPos, 0.1);

      if (state.turningPageMesh.visible) {
        const elapsed = performance.now() - state.flipStartTime;
        const progress = Math.min(1, Math.max(0, elapsed / state.flipDuration));

        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        const effectiveProgress = state.flipDirection === 'next' ? eased : 1 - eased;
        updateTurningPageGeometry(
          state.turningPageMesh.geometry,
          effectiveProgress,
          state.flipDirection
        );
      }

      state.renderer.render(state.scene, state.camera);
      state.animationFrameId = requestAnimationFrame(renderLoop);
    };

    if (threeState.current) {
      threeState.current.animationFrameId = requestAnimationFrame(renderLoop);
    }

    const handleResize = () => {
      if (!container || !threeState.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      threeState.current.camera.aspect = w / h;
      threeState.current.camera.updateProjectionMatrix();
      threeState.current.renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (threeState.current) {
        cancelAnimationFrame(threeState.current.animationFrameId);
        if (container && renderer.domElement) {
          container.removeChild(renderer.domElement);
        }
        frontCoverGeo.dispose();
        backPlateFrontGeo.dispose();
        backCoverGeo.dispose();
        frontPlateBackGeo.dispose();
        spineGeo.dispose();
        leftGeo.dispose();
        rightGeo.dispose();
        turningGeo.dispose();
        openSpineGeo.dispose();
        edgeGeoSide.dispose();
        edgeGeoTB.dispose();
        shadowGeoOpen.dispose();
        frontCoverMat.dispose();
        backCoverMat.dispose();
        backPlateFrontMat.dispose();
        spineMat.dispose();
        closedEdgeMat.dispose();
        leftMat.dispose();
        rightMat.dispose();
        turningPageMatFront.dispose();
        turningPageMatBack.dispose();
        shadowMat.dispose();
        shadowTex.dispose();
        scene.clear();
        renderer.dispose();
        threeState.current = null;
      }
    };
  }, [isOpen, updateSpreadTextures]);

  /* -------------------------------------------------------------
   * POINTER & RAYCAST INTERACTION HANDLERS
   * ------------------------------------------------------------- */
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!threeState.current) return;
    threeState.current.isDragging = true;
    threeState.current.prevMousePos = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!threeState.current || !mountRef.current) return;
    const state = threeState.current;

    if (state.isDragging) {
      const dx = e.clientX - state.prevMousePos.x;
      const dy = e.clientY - state.prevMousePos.y;

      state.targetRotation.y += dx * 0.007;
      state.targetRotation.x = Math.max(-0.55, Math.min(0.55, state.targetRotation.x + dy * 0.007));

      state.prevMousePos = { x: e.clientX, y: e.clientY };
      return;
    }

    const rect = mountRef.current.getBoundingClientRect();
    state.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    state.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    state.raycaster.setFromCamera(state.mouse, state.camera);

    // If on Cover (Closed Front Book)
    if (currentSpread === 0) {
      const intersects = state.raycaster.intersectObject(state.frontCoverMesh);
      if (intersects.length > 0) {
        setIsHoveringCover(true);
        mountRef.current.style.cursor = 'pointer';
        return;
      }
      setIsHoveringCover(false);
      mountRef.current.style.cursor = 'grab';
      return;
    }

    // If on Back Cover (Closed Back Book)
    if (currentSpread === 5) {
      const intersects = state.raycaster.intersectObject(state.backCoverMesh);
      if (intersects.length > 0) {
        setIsHoveringBackCover(true);
        mountRef.current.style.cursor = 'pointer';
        return;
      }
      setIsHoveringBackCover(false);
      mountRef.current.style.cursor = 'grab';
      return;
    }

    // If on Open Magazine Spreads (1..4)
    const intersects = state.raycaster.intersectObjects([state.leftPageMesh, state.rightPageMesh]);
    if (intersects.length > 0 && intersects[0].uv) {
      const hit = intersects[0];
      const pageSide = hit.object.name === 'leftPage' ? 'left' : 'right';
      const uv = hit.uv!;

      const currentHotspots = hotspotsRef.current[currentSpread] || [];
      const matched = currentHotspots.find(
        (h) =>
          h.page === pageSide &&
          uv.x >= h.uMin &&
          uv.x <= h.uMax &&
          uv.y >= h.vMin &&
          uv.y <= h.vMax
      );

      if (matched) {
        setHoveredHotspot(matched);
        mountRef.current.style.cursor = 'pointer';
        return;
      }
    }

    setHoveredHotspot(null);
    mountRef.current.style.cursor = 'grab';
  };

  const handlePointerUp = () => {
    if (threeState.current) {
      threeState.current.isDragging = false;
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!threeState.current || !mountRef.current) return;
    const state = threeState.current;

    const rect = mountRef.current.getBoundingClientRect();
    state.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    state.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    state.raycaster.setFromCamera(state.mouse, state.camera);

    // If clicking closed front cover, open to Spread 1
    if (currentSpread === 0) {
      const intersects = state.raycaster.intersectObject(state.frontCoverMesh);
      if (intersects.length > 0) {
        flipToSpread(1, 'next');
      }
      return;
    }

    // If clicking closed back cover, flip back to Spread 4
    if (currentSpread === 5) {
      const intersects = state.raycaster.intersectObject(state.backCoverMesh);
      if (intersects.length > 0) {
        flipToSpread(4, 'prev');
      }
      return;
    }

    // If on Open Spreads
    const intersects = state.raycaster.intersectObjects([state.leftPageMesh, state.rightPageMesh]);
    if (intersects.length > 0 && intersects[0].uv) {
      const hit = intersects[0];
      const pageSide = hit.object.name === 'leftPage' ? 'left' : 'right';
      const uv = hit.uv!;

      const currentHotspots = hotspotsRef.current[currentSpread] || [];
      const matched = currentHotspots.find(
        (h) =>
          h.page === pageSide &&
          uv.x >= h.uMin &&
          uv.x <= h.uMax &&
          uv.y >= h.vMin &&
          uv.y <= h.vMax
      );

      if (matched) {
        if (matched.action === 'add') {
          onAddToCart(matched.product);
          playConfirmSound(false);
          setToastMessage(`✓ Added 1x ${matched.product.name} to order bag`);
          setTimeout(() => setToastMessage(null), 2500);
        } else if (matched.action === 'customize') {
          setSelectedProduct(matched.product);
          setCustomQty(1);
          setAddExtraProtein(false);
          setAddChiaSeeds(false);
          setAddGingerBoost(false);
        }
        return;
      }

      // Turn page by clicking page outer margins
      if (pageSide === 'right' && uv.x > 0.82) {
        flipToSpread(currentSpread + 1, 'next');
      } else if (pageSide === 'left' && uv.x < 0.18) {
        flipToSpread(currentSpread - 1, 'prev');
      }
    }
  };

  const handleConfirmCustomizedOrder = () => {
    if (!selectedProduct) return;

    let finalPrice = selectedProduct.price;
    if (addExtraProtein) finalPrice += 2.0;
    if (addChiaSeeds) finalPrice += 1.0;
    if (addGingerBoost) finalPrice += 1.0;

    const modifiedProduct: Product = {
      ...selectedProduct,
      price: finalPrice,
    };

    for (let i = 0; i < customQty; i++) {
      onAddToCart(modifiedProduct);
    }

    playConfirmSound(false);
    setToastMessage(`✓ Added ${customQty}x ${selectedProduct.name} to order bag`);
    setSelectedProduct(null);
    setTimeout(() => setToastMessage(null), 2500);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
      style={{
        backgroundColor: '#1E120A',
        backgroundImage: `
          radial-gradient(ellipse at 50% 35%, rgba(255, 240, 220, 0.22) 0%, rgba(30, 16, 9, 0.85) 75%, rgba(10, 5, 2, 0.98) 100%),
          repeating-linear-gradient(0deg, #2E1C12 0px, #2E1C12 118px, #140A05 120px, #24150D 121px, #24150D 240px)
        `,
      }}
    >
      {/* Warm Ambient Table Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 160px rgba(0, 0, 0, 0.75)',
        }}
      />

      {/* 3D WebGL Canvas Viewport */}
      <div
        ref={mountRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onClick={handleClick}
        className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
      />

      {/* Top Right Clean Action Buttons */}
      <div className="absolute top-5 right-6 flex items-center gap-3 z-30 pointer-events-auto">
        {/* Cart Bag Button */}
        <button
          onClick={onOpenCart}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#051821]/90 hover:bg-[#00FF88] text-[#00FF88] hover:text-[#051821] border border-white/15 font-bold text-xs font-mono shadow-2xl backdrop-blur-md transition-all hover:scale-105"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>BAG ({cartCount})</span>
        </button>

        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-[#051821]/80 hover:bg-[#051821] text-white/90 hover:text-rose-400 border border-white/15 shadow-2xl backdrop-blur-md transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Spread Selector Pills (Desktop) */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-1 bg-[#051821]/85 border border-white/15 backdrop-blur-md p-1.5 rounded-full shadow-2xl z-20">
        {SPREAD_NAMES.map((name, idx) => (
          <button
            key={name}
            onClick={() => flipToSpread(idx, idx > currentSpread ? 'next' : 'prev')}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
              currentSpread === idx
                ? 'bg-[#00FF88] text-[#051821] font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Floating Left / Right Page Turn Controls */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 pointer-events-auto">
        <button
          onClick={() => flipToSpread(currentSpread - 1, 'prev')}
          disabled={currentSpread === 0 || isFlipping}
          className="w-12 h-12 rounded-full bg-[#051821]/80 hover:bg-[#00FF88] text-white hover:text-[#051821] border border-white/15 flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed transition-all hover:scale-110 shadow-2xl backdrop-blur-md"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 pointer-events-auto">
        <button
          onClick={() => flipToSpread(currentSpread + 1, 'next')}
          disabled={currentSpread === TOTAL_SPREADS - 1 || isFlipping}
          className="w-12 h-12 rounded-full bg-[#051821]/80 hover:bg-[#00FF88] text-white hover:text-[#051821] border border-white/15 flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed transition-all hover:scale-110 shadow-2xl backdrop-blur-md"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Hovered Cover Tooltip */}
      {isHoveringCover && currentSpread === 0 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-[#051A24] text-[#00FF88] border border-[#00FF88]/30 px-6 py-2.5 rounded-full text-xs font-mono font-bold shadow-2xl pointer-events-none z-30 animate-bounce flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          <span>Click to Open 3D Magazine</span>
        </div>
      )}

      {/* Hovered Back Cover Tooltip */}
      {isHoveringBackCover && currentSpread === 5 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-[#051A24] text-[#00FF88] border border-[#00FF88]/30 px-6 py-2.5 rounded-full text-xs font-mono font-bold shadow-2xl pointer-events-none z-30 animate-bounce flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          <span>Click to Reopen 3D Menu</span>
        </div>
      )}

      {/* Hovered Item Floating Tooltip on Open Spread */}
      {hoveredHotspot && currentSpread > 0 && currentSpread < 5 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 bg-[#051A24] text-[#00FF88] border border-[#00FF88]/30 px-5 py-2 rounded-full text-xs font-mono font-bold shadow-2xl pointer-events-none z-30 animate-bounce">
          {hoveredHotspot.action === 'add'
            ? `+ Quick Add: ${hoveredHotspot.product.name} ($${hoveredHotspot.product.price.toFixed(2)})`
            : `⚙ Customize: ${hoveredHotspot.product.name}`}
        </div>
      )}

      {/* Success Notification Toast */}
      {toastMessage && (
        <div className="absolute top-20 right-6 bg-emerald-500 text-black font-bold font-mono text-xs px-5 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-slide-in">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Product Customization Modal */}
      {selectedProduct && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#051A24] border border-white/15 rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest">
                  Custom Prescription Lab
                </span>
                <h3 className="text-2xl font-bold font-serif">{selectedProduct.name}</h3>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-300 mt-3">{selectedProduct.subtext}</p>

            <div className="mt-5 space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Select Bioactive Boosters:
              </span>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={addExtraProtein}
                    onChange={(e) => setAddExtraProtein(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500 rounded"
                  />
                  <div>
                    <div className="text-sm font-bold text-white">+15g Grass-Fed Whey Isolate</div>
                    <div className="text-xs text-slate-400">Micro-filtered instant absorption</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">+$2.00</span>
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={addChiaSeeds}
                    onChange={(e) => setAddChiaSeeds(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500 rounded"
                  />
                  <div>
                    <div className="text-sm font-bold text-white">Organic Sprouted Chia Seeds</div>
                    <div className="text-xs text-slate-400">Omega-3 & soluble fiber matrix</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">+$1.00</span>
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={addGingerBoost}
                    onChange={(e) => setAddGingerBoost(e.target.checked)}
                    className="w-4 h-4 accent-emerald-500 rounded"
                  />
                  <div>
                    <div className="text-sm font-bold text-white">Ginger-Cayenne Nitro Shot</div>
                    <div className="text-xs text-slate-400">Thermogenic metabolic ignition</div>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">+$1.00</span>
              </label>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={handleConfirmCustomizedOrder}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm font-mono shadow-xl transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  ADD TO BAG • $
                  {(
                    (selectedProduct.price +
                      (addExtraProtein ? 2.0 : 0) +
                      (addChiaSeeds ? 1.0 : 0) +
                      (addGingerBoost ? 1.0 : 0)) *
                    customQty
                  ).toFixed(2)}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Magazine3D;
