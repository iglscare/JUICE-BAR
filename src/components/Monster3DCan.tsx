import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

interface Monster3DCanProps {
  className?: string;
}

export const Monster3DCanComponent: React.FC<Monster3DCanProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 580;

    // 1. Scene & Camera (Positioned to comfortably fit entire can on screen)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 0, 6.2);

    // 2. WebGL Renderer
    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    container.appendChild(renderer.domElement);

    // 3. Studio Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.5);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.6);
    fillLight.position.set(-5, 3, 5);
    scene.add(fillLight);

    const greenRimLight = new THREE.DirectionalLight(0x00ff88, 4.2);
    greenRimLight.position.set(-6, -2, -3);
    scene.add(greenRimLight);

    // 4. Can Pivot Group - Mounted on central vertical axle (0, 0, 0)
    const canGroup = new THREE.Group();
    canGroup.position.set(0, 0, 0); // Strict zero position
    canGroup.rotation.z = -0.22;    // Base tilt angle (-12° side)
    canGroup.rotation.x = 0.12;     // Base tilt angle (7° forward)
    scene.add(canGroup);

    // Texture Loader
    const textureLoader = new THREE.TextureLoader();
    const texture = textureLoader.load('/white-monster-texture.jpg', () => {
      renderer.render(scene, camera);
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;

    // Procedural Fallback Cylinder (renders instantly while OBJ loads)
    const fallbackGeo = new THREE.CylinderGeometry(1.0, 1.0, 3.2, 64);
    const fallbackMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.28,
      metalness: 0.25,
    });
    const fallbackMesh = new THREE.Mesh(fallbackGeo, fallbackMat);
    fallbackMesh.name = 'fallbackMesh';
    canGroup.add(fallbackMesh);

    // Load Scanned 3D OBJ Model from public/white-monster.obj
    const objLoader = new OBJLoader();
    objLoader.load(
      '/white-monster.obj',
      (obj) => {
        // Remove procedural fallback mesh once scanned OBJ is ready
        const oldFallback = canGroup.getObjectByName('fallbackMesh');
        if (oldFallback) canGroup.remove(oldFallback);

        const objMaterial = new THREE.MeshStandardMaterial({
          map: texture,
          roughness: 0.28,
          metalness: 0.2,
        });

        // Traverse mesh geometry: rotate -90deg on X and center around (0,0,0)
        obj.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.material = objMaterial;
            if (mesh.geometry) {
              mesh.geometry.rotateX(-Math.PI / 2);
              mesh.geometry.center();
              mesh.geometry.computeVertexNormals();
            }
          }
        });

        // Position model strictly at (0,0,0) origin
        obj.position.set(0, 0, 0);

        // Scale height to fit comfortably on screen (3.1 units height)
        const box = new THREE.Box3().setFromObject(obj);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 0) {
          const scaleFactor = 3.1 / maxDim;
          obj.scale.set(scaleFactor, scaleFactor, scaleFactor);
        }

        canGroup.add(obj);
        setIsLoading(false);
      },
      undefined,
      (error) => {
        console.warn('OBJ load error, using high-res textured fallback cylinder:', error);
        setIsLoading(false);
      }
    );

    // 5. Linear Infinite Y-Axis Rotation + Subtle Idle Movement Render Loop
    let animationFrameId: number;
    const startTime = performance.now();
    const DEG_TO_RAD = Math.PI / 180;

    const renderLoop = () => {
      const elapsedTime = (performance.now() - startTime) / 1000;

      // 1. Constant speed linear easing Y-axis rotation (360° / 8 seconds = Math.PI / 4 rad/s)
      canGroup.rotation.y = elapsedTime * (Math.PI / 4);

      // 2. Subtle idle movement: ±1° on X-axis over 4 seconds, ±1° on Z-axis over 5 seconds
      const idleX = Math.sin(elapsedTime * (2 * Math.PI / 4)) * DEG_TO_RAD;
      const idleZ = Math.sin(elapsedTime * (2 * Math.PI / 5)) * DEG_TO_RAD;

      // 3. Maintain current base tilt angle
      canGroup.rotation.x = 0.12 + idleX;
      canGroup.rotation.z = -0.22 + idleZ;

      // 4. Strict position preservation (0, 0, 0) - zero translation, float, orbit or drift
      canGroup.position.set(0, 0, 0);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      texture.dispose();
      fallbackGeo.dispose();
      fallbackMat.dispose();
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full min-h-[380px] md:min-h-[550px] flex items-center justify-center relative ${className}`}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-8 h-8 border-2 border-slate-300 border-t-[#051A24] rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
};

export const Monster3DCan = React.memo(Monster3DCanComponent);
export default Monster3DCan;
