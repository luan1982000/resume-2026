"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type LensMode = "ai" | "fullstack" | "creative";

interface OpticalLensSceneProps {
  mode: LensMode;
  className?: string;
}

const MODE_CONFIG: Record<
  LensMode,
  { aperture: number; color: number; secondary: number; barrelSpin: number }
> = {
  ai: {
    aperture: 0.92,
    color: 0xfcee0a,
    secondary: 0x00f0ff,
    barrelSpin: 0.0,
  },
  fullstack: {
    aperture: 0.52,
    color: 0x00f0ff,
    secondary: 0xff2a6d,
    barrelSpin: 0.65,
  },
  creative: {
    aperture: 0.22,
    color: 0xff2a6d,
    secondary: 0xfcee0a,
    barrelSpin: 1.35,
  },
};

export function OpticalLensScene({ mode, className = "" }: OpticalLensSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<LensMode>(mode);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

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
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Procedural Studio Environment Map for crisp metallic & glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Studio Lighting Rig
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(4.5, 5.5, 6);
    scene.add(keyLight);

    const accentLight = new THREE.PointLight(0xfcee0a, 18, 16, 1.5);
    accentLight.position.set(-3.4, 2.2, 3.6);
    scene.add(accentLight);

    const rimLight = new THREE.PointLight(0x00f0ff, 14, 16, 1.6);
    rimLight.position.set(3.8, -2.8, 2.5);
    scene.add(rimLight);

    // Root Assembly
    const rig = new THREE.Group();
    scene.add(rig);

    // Materials
    const anodizedMat = new THREE.MeshStandardMaterial({
      color: 0x11161f,
      metalness: 0.9,
      roughness: 0.28,
    });

    const matteBarrelMat = new THREE.MeshStandardMaterial({
      color: 0x0b0e14,
      metalness: 0.72,
      roughness: 0.44,
    });

    const chromeRingMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.97,
      roughness: 0.14,
    });

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x19212e,
      metalness: 0.88,
      roughness: 0.26,
      side: THREE.DoubleSide,
    });

    const accentRingMat = new THREE.MeshStandardMaterial({
      color: 0xfcee0a,
      emissive: 0xfcee0a,
      emissiveIntensity: 1.4,
      metalness: 0.4,
      roughness: 0.2,
    });

    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff6ff,
      metalness: 0.05,
      roughness: 0.06,
      transmission: 0.78,
      ior: 1.52,
      thickness: 0.9,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.92,
    });

    const corePrismMat = new THREE.MeshPhysicalMaterial({
      color: 0xfcee0a,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.55,
      metalness: 0.25,
      roughness: 0.08,
      clearcoat: 1.0,
      iridescence: 1.0,
    });

    // 1. Outer Machined Angular Octagonal Cyber Lens Housing
    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(2.05, 2.18, 1.45, 12, 1, true),
      anodizedMat,
    );
    outerBarrel.rotation.x = Math.PI / 2;
    outerBarrel.position.z = -0.35;
    rig.add(outerBarrel);

    // Front chamfered angular bezel ring
    const frontBezel = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.11, 6, 12),
      anodizedMat,
    );
    frontBezel.position.z = 0.36;
    rig.add(frontBezel);

    // Thin chrome precision lip
    const chromeLip = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.028, 4, 12),
      chromeRingMat,
    );
    chromeLip.position.z = 0.42;
    rig.add(chromeLip);

    // Accent indicator ring (changes color smoothly with LensMode)
    const accentBand = new THREE.Mesh(
      new THREE.TorusGeometry(2.14, 0.026, 4, 12),
      accentRingMat,
    );
    accentBand.position.z = 0.06;
    rig.add(accentBand);

    // 2. Knurled Focus Ring (rotates when mode changes!)
    const focusRingGroup = new THREE.Group();
    const knurlCount = 64;
    const knurlGeo = new THREE.BoxGeometry(0.035, 0.05, 0.56);
    const knurlMesh = new THREE.InstancedMesh(knurlGeo, matteBarrelMat, knurlCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < knurlCount; i++) {
      const a = (i / knurlCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 2.13, Math.sin(a) * 2.13, -0.38);
      dummy.rotation.set(0, 0, a);
      dummy.updateMatrix();
      knurlMesh.setMatrixAt(i, dummy.matrix);
    }
    focusRingGroup.add(knurlMesh);
    rig.add(focusRingGroup);

    // Inner dark baffle cylinder
    const innerBaffle = new THREE.Mesh(
      new THREE.CylinderGeometry(1.78, 1.52, 1.4, 64, 1, true),
      matteBarrelMat,
    );
    innerBaffle.rotation.x = Math.PI / 2;
    innerBaffle.position.z = -0.45;
    rig.add(innerBaffle);

    // 3. Nine Physically Actuating Mechanical Aperture Blades
    const bladeCount = 9;
    const bladePivots: THREE.Group[] = [];
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.85, 0.14, 1.56, -0.22);
    bladeShape.lineTo(1.42, -0.84);
    bladeShape.quadraticCurveTo(0.55, -0.58, -0.05, -0.36);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.025,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });

    const irisGroup = new THREE.Group();
    irisGroup.position.z = -0.18;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const anchor = new THREE.Group();
      anchor.position.set(
        Math.cos(angle) * 1.55,
        Math.sin(angle) * 1.55,
        i * 0.004,
      );
      anchor.rotation.z = angle + Math.PI * 0.72;

      const pivot = new THREE.Group();
      const mesh = new THREE.Mesh(bladeGeo, bladeMat);
      pivot.add(mesh);
      anchor.add(pivot);
      irisGroup.add(anchor);
      bladePivots.push(pivot);
    }
    rig.add(irisGroup);

    // 4. Inner Optical Neural Core (visible through the aperture!)
    const coreGroup = new THREE.Group();
    coreGroup.position.z = -0.68;

    const corePrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.68, 0),
      corePrismMat,
    );
    coreGroup.add(corePrism);

    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 0),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      }),
    );
    coreGroup.add(coreWire);

    const innerHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.016, 4, 8),
      accentRingMat,
    );
    coreGroup.add(innerHalo);
    rig.add(coreGroup);

    // 5. Front Convex Multi-Coated Optical Glass Element
    const frontGlass = new THREE.Mesh(
      new THREE.SphereGeometry(2.35, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.31),
      opticalGlassMat,
    );
    frontGlass.rotation.x = Math.PI / 2;
    frontGlass.position.z = -1.78;
    rig.add(frontGlass);

    // Subtle floating angular calibration orbit ring around barrel
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.58, 0.012, 4, 8),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.34,
      }),
    );
    rig.add(orbitRing);

    // Pointer tracking
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.tx = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      pointer.ty = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    // Resize handling
    const handleResize = () => {
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Pause rendering when scrolled out of view
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    // Animation State
    let curAperture = MODE_CONFIG[modeRef.current].aperture;
    let curBarrelSpin = MODE_CONFIG[modeRef.current].barrelSpin;
    const curColor = new THREE.Color(MODE_CONFIG[modeRef.current].color);
    const targetColor = new THREE.Color(MODE_CONFIG[modeRef.current].color);
    const curSecondary = new THREE.Color(MODE_CONFIG[modeRef.current].secondary);
    const targetSecondary = new THREE.Color(MODE_CONFIG[modeRef.current].secondary);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const cfg = MODE_CONFIG[modeRef.current];

      // Smooth spring interpolation for aperture, barrel spin, and studio accent lighting
      const k = prefersReduced ? 1 : 0.08;
      curAperture += (cfg.aperture - curAperture) * k;
      curBarrelSpin += (cfg.barrelSpin - curBarrelSpin) * k;

      targetColor.setHex(cfg.color);
      targetSecondary.setHex(cfg.secondary);
      curColor.lerp(targetColor, k);
      curSecondary.lerp(targetSecondary, k);

      accentLight.color.copy(curColor);
      rimLight.color.copy(curSecondary);
      accentRingMat.color.copy(curColor);
      accentRingMat.emissive.copy(curColor);
      corePrismMat.color.copy(curColor);
      (coreWire.material as THREE.MeshBasicMaterial).color.copy(curColor);

      // Actuate the 9 physical iris blades
      const bladeAngle = THREE.MathUtils.lerp(0.56, -0.06, curAperture);
      for (let i = 0; i < bladePivots.length; i++) {
        bladePivots[i].rotation.z = bladeAngle;
      }

      // Spin focus ring & core
      focusRingGroup.rotation.z = curBarrelSpin;
      if (!prefersReduced) {
        corePrism.rotation.x = t * 0.45;
        corePrism.rotation.y = t * 0.65;
        coreWire.rotation.y = -t * 0.28;
        coreWire.rotation.z = t * 0.18;
        orbitRing.rotation.x = Math.sin(t * 0.35) * 0.28;
        orbitRing.rotation.y = Math.cos(t * 0.3) * 0.28;
      }

      // Pointer response with organic float
      pointer.x += (pointer.tx - pointer.x) * 0.065;
      pointer.y += (pointer.ty - pointer.y) * 0.065;

      const idleX = prefersReduced ? 0 : Math.sin(t * 0.5) * 0.06;
      const idleY = prefersReduced ? 0 : Math.cos(t * 0.4) * 0.08;

      rig.rotation.y = -0.22 + pointer.x * 0.34 + idleY;
      rig.rotation.x = 0.08 - pointer.y * 0.26 + idleX;
      rig.position.y = prefersReduced ? 0 : Math.sin(t * 0.9) * 0.07;

      // Dynamic key specular follow
      accentLight.position.x = -3.2 + pointer.x * 2.4;
      accentLight.position.y = 2.0 + pointer.y * 2.0;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      envTex.dispose();
      pmrem.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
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
  }, []);

  if (webglFailed) {
    return (
      <div className={`optical-fallback ${className}`} aria-hidden="true">
        <div className="optical-fallback__ring" />
      </div>
    );
  }

  return <div ref={hostRef} className={`optical-canvas-host ${className}`} />;
}

export default OpticalLensScene;
