/**
 * AboutCanvas.jsx
 * Compact 3D scene for the About section.
 * A slowly rotating icosahedron with glowing edges and orbiting rings.
 */
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Torus, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

function CoreSphere() {
  const ref = useRef()

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.25
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2
  })

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.4, 1]} />
      <MeshDistortMaterial
        color="#06b6d4"
        emissive="#0891b2"
        emissiveIntensity={0.8}
        distort={0.2}
        speed={2}
        roughness={0.05}
        metalness={0.95}
        wireframe={false}
      />
    </mesh>
  )
}

function WireframeSphere() {
  const ref = useRef()

  useFrame(({ clock }) => {
    ref.current.rotation.y = -clock.elapsedTime * 0.18
    ref.current.rotation.x = clock.elapsedTime * 0.12
  })

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.6, 1]} />
      <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.15} />
    </mesh>
  )
}

function OrbitRing({ radius, color, speed, tiltX = 0, tiltZ = 0 }) {
  const ref = useRef()

  useFrame(({ clock }) => {
    ref.current.rotation.z = clock.elapsedTime * speed
  })

  return (
    <Torus
      ref={ref}
      args={[radius, 0.012, 8, 80]}
      rotation={[tiltX, 0, tiltZ]}
    >
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </Torus>
  )
}

export default function AboutCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.1} />
      <pointLight position={[3, 3, 3]}   color="#06b6d4" intensity={8} />
      <pointLight position={[-3, -2, 2]} color="#7c3aed" intensity={5} />

      <CoreSphere />
      <WireframeSphere />

      {/* Orbital rings at different tilts */}
      <OrbitRing radius={2.1} color="#06b6d4" speed={0.4}  tiltX={Math.PI / 2}      />
      <OrbitRing radius={2.4} color="#7c3aed" speed={-0.3} tiltX={Math.PI / 4}      />
      <OrbitRing radius={2.6} color="#ec4899" speed={0.2}  tiltX={Math.PI / 6} tiltZ={Math.PI / 4} />

      <Sparkles count={60} scale={5} size={1.2} speed={0.2} opacity={0.5} color="#06b6d4" />

      <EffectComposer>
        <Bloom
          intensity={2}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  )
}
