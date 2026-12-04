"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type CoreRenderMode = "studio" | "wireframe" | "obsidian";

interface NeuralCoreSceneProps {
  actRef: RefObject<HTMLElement | null>;
  renderMode: CoreRenderMode;
  className?: string;
}

export function NeuralCoreScene({
  actRef,
  renderMode,
  className = "",
}: NeuralCoreSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CoreRenderMode>(renderMode);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = renderMode;
  }, [renderMode]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.25, 8.6);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Lighting
    const ambient = new THREE.AmbientLight(0xcbd5e1, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 22, 18, 1.4);
    cyanLight.position.set(-4, 2.5, 4);
    scene.add(cyanLight);

    const emeraldLight = new THREE.PointLight(0x34d399, 10, 16, 1.5);
    emeraldLight.position.set(4, -3, 3);
    scene.add(emeraldLight);

    // Master Sculpture Rig (positioned slightly right on wide screens so left copy breathes)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // Shared Materials
    const uiGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.2,
      roughness: 0.12,
      transmission: 0.55,
      ior: 1.45,
      thickness: 0.4,
      clearcoat: 1,
      transparent: true,
      opacity: 0.85,
    });

    const uiEdgeMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
    });

    const latticeCubeMat = new THREE.MeshStandardMaterial({
      color: 0x16202e,
      metalness: 0.88,
      roughness: 0.22,
    });

    const latticeAccentMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.9,
      metalness: 0.65,
      roughness: 0.2,
    });

    const gyroMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.96,
      roughness: 0.16,
    });

    const aiCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 1.0,
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1,
      iridescence: 1,
    });

    const aiCoreWireMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });

    // -------------------------------------------------------------------------
    // LAYER A: Interface Craft — 3 Layered Precision Glass UI Planes
    // -------------------------------------------------------------------------
    const uiGroup = new THREE.Group();
    const uiPlanes: THREE.Group[] = [];
    const planeDims: [number, number][] = [
      [2.85, 1.8],
      [2.25, 1.38],
      [1.65, 1.02],
    ];

    planeDims.forEach(([w, h], idx) => {
      const cardGroup = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(w, h, 0.05);
      const mesh = new THREE.Mesh(boxGeo, uiGlassMat);
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(boxGeo),
        uiEdgeMat,
      );
      cardGroup.add(mesh);
      cardGroup.add(edges);

      // Subtle architectural header rule inside each glass plane
      const barGeo = new THREE.BoxGeometry(w * 0.56, 0.04, 0.065);
      const bar = new THREE.Mesh(barGeo, latticeAccentMat);
      bar.position.set(-w * 0.14, h * 0.28, 0.01);
      cardGroup.add(bar);

      cardGroup.position.set((idx - 1) * 0.22, (1 - idx) * 0.16, (idx - 1) * 0.52);
      uiGroup.add(cardGroup);
      uiPlanes.push(cardGroup);
    });
    sculpture.add(uiGroup);

    // -------------------------------------------------------------------------
    // LAYER B: Systems at Scale — 27-Node Distributed Cube Lattice (3x3x3)
    // -------------------------------------------------------------------------
    const latticeGroup = new THREE.Group();
    const nodes: { mesh: THREE.Mesh; base: THREE.Vector3; isCore: boolean }[] = [];
    const cubeGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const isCenter = x === 0 && y === 0 && z === 0;
          const isAccent = (Math.abs(x) + Math.abs(y) + Math.abs(z)) === 3;
          const mesh = new THREE.Mesh(
            cubeGeo,
            isAccent ? latticeAccentMat : latticeCubeMat,
          );
          const base = new THREE.Vector3(x * 0.92, y * 0.92, z * 0.92);
          mesh.position.copy(base);
          latticeGroup.add(mesh);
          nodes.push({ mesh, base, isCore: isCenter });
        }
      }
    }

    // Structural connecting frame around lattice
    const latticeFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.15, 2.15, 2.15)),
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.38,
      }),
    );
    latticeGroup.add(latticeFrame);
    sculpture.add(latticeGroup);

    // -------------------------------------------------------------------------
    // LAYER C: Production AI — Suspended Icosahedral Neural Core + 3 Gyro Rings
    // -------------------------------------------------------------------------
    const aiGroup = new THREE.Group();

    const aiCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 1),
      aiCoreMat,
    );
    aiGroup.add(aiCore);

    const aiShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.22, 1),
      aiCoreWireMat,
    );
    aiGroup.add(aiShell);

    const gyro1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.032, 18, 96),
      gyroMat,
    );
    const gyro2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.94, 0.024, 18, 96),
      gyroMat,
    );
    const gyro3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.26, 0.016, 16, 96),
      latticeAccentMat,
    );
    aiGroup.add(gyro1, gyro2, gyro3);
    sculpture.add(aiGroup);

    // Pointer interactivity
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Responsive sizing + desktop right-offset framing
    const handleResize = () => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      // Offset right on wide viewports so left-aligned narrative statements stay crisp
      sculpture.position.x = w >= 1024 ? 1.75 : 0;
      sculpture.scale.setScalar(w >= 1024 ? 1.02 : w >= 640 ? 0.85 : 0.68);
    };
    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Offscreen rAF pause
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    let smoothP = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      // Read ScrollCraft's live --sc-p directly from the pinned act element (zero React re-renders!)
      let targetP = 0;
      const actEl = actRef.current;
      if (actEl) {
        const raw = parseFloat(actEl.style.getPropertyValue("--sc-p"));
        if (!Number.isNaN(raw)) targetP = THREE.MathUtils.clamp(raw, 0, 1);
      }
      smoothP += (targetP - smoothP) * (prefersReduced ? 1 : 0.1);

      // Apply Render Mode (Studio / Wireframe / Obsidian)
      const rm = modeRef.current;
      const isWire = rm === "wireframe";
      const isObsidian = rm === "obsidian";

      uiGlassMat.wireframe = isWire;
      latticeCubeMat.wireframe = isWire;
      latticeAccentMat.wireframe = isWire;
      aiCoreMat.wireframe = isWire;
      gyroMat.wireframe = isWire;

      keyLight.intensity = isObsidian ? 0.9 : 2.1;
      cyanLight.intensity = isWire ? 28 : isObsidian ? 15 : 22;
      emeraldLight.intensity = isObsidian ? 4 : 11;

      // Phase weights across scroll progress [0..1]
      const uiWeight = 1 - smoothstep(0.24, 0.44, smoothP);
      const latticeIn = smoothstep(0.22, 0.42, smoothP);
      const latticeExplode = smoothstep(0.62, 0.85, smoothP);
      const aiWeight = smoothstep(0.56, 0.78, smoothP);

      // 1. UI Planes choreography (Phase 1)
      uiGroup.visible = uiWeight > 0.01;
      uiGroup.scale.setScalar(0.75 + uiWeight * 0.25);
      uiPlanes.forEach((plane, idx) => {
        const spread = 0.45 + smoothP * 1.4;
        plane.position.z = (idx - 1) * spread;
        plane.rotation.y = (idx - 1) * 0.08 * (1 - uiWeight);
      });
      uiGlassMat.opacity = 0.85 * uiWeight;
      uiEdgeMat.opacity = 0.75 * uiWeight;

      // 2. Distributed 3x3x3 Lattice choreography (Phase 2 -> expands into orbital shell in Phase 3)
      latticeGroup.visible = latticeIn > 0.01;
      const expandFactor = 1 + latticeExplode * 1.35;
      nodes.forEach(({ mesh, base, isCore }) => {
        if (isCore) {
          mesh.visible = aiWeight < 0.2;
        }
        const s = latticeIn * (1 - latticeExplode * 0.45);
        mesh.scale.setScalar(Math.max(s, 0.001));
        mesh.position.set(
          base.x * expandFactor,
          base.y * expandFactor,
          base.z * expandFactor,
        );
      });
      latticeFrame.scale.setScalar(latticeIn * (1 + latticeExplode * 0.45));

      // 3. AI Neural Core & Gyro Rings choreography (Phase 3)
      aiGroup.visible = aiWeight > 0.01;
      aiGroup.scale.setScalar(Math.max(aiWeight, 0.001));
      if (!prefersReduced) {
        aiCore.rotation.x = t * 0.55;
        aiCore.rotation.y = t * 0.75;
        aiShell.rotation.y = -t * 0.4;
        gyro1.rotation.x = t * 0.6 + smoothP * Math.PI;
        gyro1.rotation.y = t * 0.35;
        gyro2.rotation.y = -t * 0.5 - smoothP * Math.PI;
        gyro2.rotation.z = t * 0.25;
        gyro3.rotation.x = -t * 0.35;
        gyro3.rotation.z = t * 0.45 + smoothP * Math.PI * 0.5;
      }

      // Global camera-like sculpture rotation driven by BOTH scroll & pointer
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      sculpture.rotation.y =
        -0.35 +
        smoothP * Math.PI * 1.15 +
        pointer.x * 0.38 +
        (prefersReduced ? 0 : Math.sin(t * 0.35) * 0.08);
      sculpture.rotation.x =
        0.18 +
        Math.sin(smoothP * Math.PI) * 0.24 -
        pointer.y * 0.26;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      envTex.dispose();
      pmrem.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [actRef]);

  if (webglFailed) return null;

  return <div ref={hostRef} className={`neural-core-host ${className}`} />;
}

export default NeuralCoreScene;
