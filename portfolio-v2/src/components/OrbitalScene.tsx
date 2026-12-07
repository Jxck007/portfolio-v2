import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Group } from "three";

function Sculpture({ dark, reduced }: { dark: boolean; reduced: boolean }) {
  const group = useRef<Group>(null);
  const elapsed = useRef(0);
  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    elapsed.current += Math.min(delta, 0.05);
    const t = elapsed.current;
    const assembly = reduced ? 1 : Math.min(t / 1.8, 1);
    group.current.rotation.y +=
      ((reduced
        ? -0.35
        : -0.35 + Math.sin(t * 0.22) * 0.18 + pointer.x * 0.15) -
        group.current.rotation.y) *
      0.05;
    group.current.rotation.x +=
      ((reduced
        ? 0.3
        : 0.3 - pointer.y * 0.1 + Math.min(window.scrollY / 1800, 0.35)) -
        group.current.rotation.x) *
      0.05;
    group.current.children.forEach((child, i) => {
      if (i < 3) child.position.y = (i - 1) * (0.68 + (1 - assembly) * 1.1);
    });
  });
  return (
    <group ref={group} rotation={[0.3, -0.35, -0.15]}>
      {[0, 1, 2].map((n) => (
        <mesh
          key={n}
          position={[0, (n - 1) * 0.68, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.8, 0.22, 1.65]} />
          <meshStandardMaterial
            color={dark ? "#b8b2a5" : "#e9e3d7"}
            roughness={0.5}
            metalness={0.12}
          />
        </mesh>
      ))}
      <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[1.15, 0.12, 16, 64]} />
        <meshStandardMaterial
          color="#f15b2a"
          roughness={0.3}
          metalness={0.35}
        />
      </mesh>
      {[-0.9, 0.9].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 2, 12]} />
          <meshStandardMaterial
            color={dark ? "#f4f0e7" : "#191916"}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}
export default function OrbitalScene({
  active,
  dark,
  reduced,
}: {
  active: boolean;
  dark: boolean;
  reduced: boolean;
}) {
  const [lost, setLost] = useState(false);
  if (lost) return null;
  return (
    <Canvas
      frameloop={active ? (reduced ? "demand" : "always") : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [4, 3, 5], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (event) => {
            event.preventDefault();
            setLost(true);
          },
          { once: true },
        );
      }}
    >
      <ambientLight intensity={dark ? 1 : 1.5} />
      <directionalLight position={[4, 6, 5]} intensity={3} />
      <pointLight position={[-3, 1, -2]} color="#f15b2a" intensity={7} />
      <Sculpture dark={dark} reduced={reduced} />
    </Canvas>
  );
}
