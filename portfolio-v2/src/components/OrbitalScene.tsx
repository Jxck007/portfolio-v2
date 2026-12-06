import { Canvas } from "@react-three/fiber";
export default function OrbitalScene() {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      fallback={<span>Static orbital study</span>}
    >
      <ambientLight intensity={2} />
      <directionalLight position={[3, 4, 5]} intensity={3} />
      <group rotation={[0.6, 0.4, 0.3]}>
        {[0, 1, 2].map((n) => (
          <mesh key={n} rotation={[n * 0.7, n * 0.6, 0]}>
            <torusGeometry args={[1.5, 0.025, 8, 90]} />
            <meshStandardMaterial color="#c94d25" />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[0.45, 24, 16]} />
          <meshStandardMaterial color="#282922" roughness={0.3} />
        </mesh>
      </group>
    </Canvas>
  );
}
