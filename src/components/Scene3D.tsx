import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import { Suspense } from 'react';

function Orb() {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh>
        <icosahedronGeometry args={[1.35, 4]} />
        <MeshDistortMaterial
          color="#C4452B"
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
    </Float>
  );
}

export function Scene3D() {
  return (
    <section id="scene3d" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold tracking-widest text-[#7A6F64] uppercase">
            Folio 06 · 3D Playground
          </span>
          <span className="font-mono text-xs text-[#8C8074]">Drag to orbit</span>
        </div>
        <div className="paper-sheet overflow-hidden rounded-2xl" style={{ height: 420 }}>
          <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} dpr={[1, 2]}>
            <color attach="background" args={['#141312']} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[3, 3, 3]} intensity={1.2} />
            <pointLight position={[-3, -2, -2]} intensity={0.6} color="#E5B96F" />
            <Stars radius={60} depth={40} count={1200} factor={3} saturation={0} fade speed={0.6} />
            <Suspense fallback={null}>
              <Orb />
            </Suspense>
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
          </Canvas>
        </div>
      </div>
    </section>
  );
}