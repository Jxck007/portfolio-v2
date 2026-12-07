import { useEffect, useRef, useState } from "react";
import { PerspectiveCamera } from "three/src/cameras/PerspectiveCamera.js";
import { ACESFilmicToneMapping } from "three/src/constants.js";
import { BoxGeometry } from "three/src/geometries/BoxGeometry.js";
import { CylinderGeometry } from "three/src/geometries/CylinderGeometry.js";
import { TorusGeometry } from "three/src/geometries/TorusGeometry.js";
import { AmbientLight } from "three/src/lights/AmbientLight.js";
import { DirectionalLight } from "three/src/lights/DirectionalLight.js";
import { PointLight } from "three/src/lights/PointLight.js";
import { MeshStandardMaterial } from "three/src/materials/MeshStandardMaterial.js";
import { Group } from "three/src/objects/Group.js";
import { Mesh } from "three/src/objects/Mesh.js";
import { WebGLRenderer } from "three/src/renderers/WebGLRenderer.js";
import { Scene } from "three/src/scenes/Scene.js";

export default function OrbitalScene({
  active,
  dark,
  reduced,
  onReady,
  onLost,
}: {
  active: boolean;
  dark: boolean;
  reduced: boolean;
  onReady: () => void;
  onLost: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const update = useRef<(() => void) | null>(null);
  const callbacks = useRef({ onReady, onLost });
  callbacks.current = { onReady, onLost };
  const settings = useRef({ active, dark, reduced });
  const [lost, setLost] = useState(false);
  useEffect(() => {
    settings.current = { active, dark, reduced };
    update.current?.();
  }, [active, dark, reduced]);

  useEffect(() => {
    const container = host.current;
    if (!container || lost) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      callbacks.current.onLost();
      setLost(true);
      return;
    }
    renderer.toneMapping = ACESFilmicToneMapping;
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    container.append(canvas);
    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 1000);
    camera.position.set(4, 3, 5);
    camera.lookAt(0, 0, 0);
    const group = new Group();
    group.rotation.set(0.3, -0.35, -0.15);
    scene.add(group);
    // Repeated slabs and rods share GPU buffers and shader materials.
    const slabGeometry = new BoxGeometry(2.8, 0.22, 1.65);
    const ringGeometry = new TorusGeometry(1.15, 0.12, 16, 64);
    const rodGeometry = new CylinderGeometry(0.055, 0.055, 2, 12);
    const slabMaterial = new MeshStandardMaterial({
      roughness: 0.5,
      metalness: 0.12,
    });
    const ringMaterial = new MeshStandardMaterial({
      color: "#f15b2a",
      roughness: 0.3,
      metalness: 0.35,
    });
    const rodMaterial = new MeshStandardMaterial({
      roughness: 0.3,
      metalness: 0.7,
    });
    const slabs = [0, 1, 2].map((n) => {
      const slab = new Mesh(slabGeometry, slabMaterial);
      slab.position.y = (n - 1) * 0.68;
      group.add(slab);
      return slab;
    });
    const ring = new Mesh(ringGeometry, ringMaterial);
    ring.rotation.y = Math.PI / 2;
    group.add(ring);
    for (const x of [-0.9, 0.9]) {
      const rod = new Mesh(rodGeometry, rodMaterial);
      rod.position.x = x;
      group.add(rod);
    }
    const ambient = new AmbientLight();
    const sun = new DirectionalLight(0xffffff, 3);
    sun.position.set(4, 6, 5);
    const accent = new PointLight("#f15b2a", 7);
    accent.position.set(-3, 1, -2);
    scene.add(ambient, sun, accent);
    let frame = 0;
    let previous = 0;
    let elapsed = 0;
    let stopped = false;
    let announcedReady = false;
    let pointerX = 0;
    let pointerY = 0;
    let scroll = window.scrollY;
    let bounds = container.getBoundingClientRect();
    const render = (now: number) => {
      frame = 0;
      const { active, reduced } = settings.current;
      if (stopped || !active || document.hidden) return;
      // Thirty rendered frames/second bounds GPU work without slowing motion.
      if (!reduced && previous && now - previous < 1000 / 30 - 1) {
        frame = requestAnimationFrame(render);
        return;
      }
      const delta = previous ? Math.min((now - previous) / 1000, 0.1) : 1 / 30;
      previous = now;
      elapsed += delta;
      const blend = 1 - Math.exp(-3.08 * delta);
      group.rotation.y +=
        ((reduced
          ? -0.35
          : -0.35 + Math.sin(elapsed * 0.22) * 0.18 + pointerX * 0.15) -
          group.rotation.y) *
        blend;
      group.rotation.x +=
        ((reduced
          ? 0.3
          : 0.3 - pointerY * 0.1 + Math.min(scroll / 1800, 0.35)) -
          group.rotation.x) *
        blend;
      const assembly = reduced ? 1 : Math.min(elapsed / 1.8, 1);
      slabs.forEach((slab, i) => {
        slab.position.y = (i - 1) * (0.68 + (1 - assembly) * 1.1);
      });
      renderer.render(scene, camera);
      if (!announcedReady) {
        announcedReady = true;
        callbacks.current.onReady();
      }
      if (!reduced) frame = requestAnimationFrame(render);
    };
    const refresh = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      const { dark, reduced } = settings.current;
      slabMaterial.color.set(dark ? "#b8b2a5" : "#e9e3d7");
      rodMaterial.color.set(dark ? "#f4f0e7" : "#191916");
      ambient.intensity = dark ? 1 : 1.5;
      if (reduced) group.rotation.set(0.3, -0.35, -0.15);
      render(performance.now());
    };
    const resize = () => {
      bounds = container.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(bounds.width, bounds.height);
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
      refresh();
    };
    const pointer = (event: PointerEvent) => {
      bounds = container.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointerY = 1 - ((event.clientY - bounds.top) / bounds.height) * 2;
    };
    const leave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const onScroll = () => {
      scroll = window.scrollY;
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      stopped = true;
      cancelAnimationFrame(frame);
      callbacks.current.onLost();
      setLost(true);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    canvas.addEventListener("pointermove", pointer);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("webglcontextlost", contextLost);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", refresh);
    update.current = refresh;
    resize();
    return () => {
      stopped = true;
      update.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", pointer);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("webglcontextlost", contextLost);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", refresh);
      for (const geometry of [slabGeometry, ringGeometry, rodGeometry])
        geometry.dispose();
      for (const material of [slabMaterial, ringMaterial, rodMaterial])
        material.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [lost]);
  return lost ? null : (
    <div ref={host} style={{ width: "100%", height: "100%" }} />
  );
}
