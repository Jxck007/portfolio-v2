import { Canvas } from "@react-three/fiber";

export default function SmokeScene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={1}
      camera={{ position: [2, 2, 4], fov: 38 }}
      onCreated={({ gl, scene, camera }) => {
        gl.render(scene, camera);
        onReady();
      }}
    >
      <color attach="background" args={["#e2e8f0"]} />
      <mesh rotation={[0.2, 0.4, 0]}>
        <boxGeometry args={[1.35, 1.35, 1.35]} />
        <meshNormalMaterial />
      </mesh>
    </Canvas>
  );
}
