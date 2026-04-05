/**
 * HeroCanvas.jsx
 * Full-screen Three.js scene for the hero section.
 * Features: animated torus knot, floating icosahedra, star field,
 *           particle sparkles, dynamic coloured lighting, mouse parallax,
 *           and post-processing bloom.
 */
import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  Stars,
  Float,
  MeshDistortMaterial,
  Sparkles,
  Environment,
  MeshWobbleMaterial,
} from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { useMousePosition } from '../../hooks/useMousePosition'

// ── Central torus knot ───────────────────────────────────────────────────────
function TorusKnot() {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    meshRef.current.rotation.x = t * 0.08
    meshRef.current.rotation.y = t * 0.12
  })

  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.5}>
      <mesh ref={meshRef} castShadow>
        {/* p=2,q=3 → classic torus knot shape */}
        <torusKnotGeometry args={[1.1, 0.38, 180, 20, 2, 3]} />
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#5b21b6"
          emissiveIntensity={0.6}
          distort={0.25}
          speed={3}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>

      {/* Wireframe overlay for extra depth */}
      <mesh>
        <torusKnotGeometry args={[1.15, 0.39, 80, 12, 2, 3]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </Float>
  )
}

// ── Floating satellite objects ───────────────────────────────────────────────
function FloatingSatellite({ position, color, speed = 1, scale = 1, shape = 'ico' }) {
  const meshRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed
    meshRef.current.rotation.x = t * 0.5
    meshRef.current.rotation.z = t * 0.3
  })

  const geometry = useMemo(() => {
    if (shape === 'ico')    return <icosahedronGeometry args={[0.4 * scale, 0]} />
    if (shape === 'oct')    return <octahedronGeometry  args={[0.45 * scale]} />
    if (shape === 'tetra')  return <tetrahedronGeometry args={[0.5 * scale]} />
    return                         <dodecahedronGeometry args={[0.4 * scale]} />
  }, [shape, scale])

  return (
    <Float speed={speed * 0.8} floatIntensity={2} rotationIntensity={1}>
      <mesh ref={meshRef} position={position} castShadow>
        {geometry}
        <MeshWobbleMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          factor={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  )
}

// ── Mouse-reactive camera rig ────────────────────────────────────────────────
function CameraRig() {
  const { camera } = useThree()
  const mouse = useMousePosition()
  const targetRef = useRef({ x: 0, y: 0 })

  useFrame(() => {
    // Smooth interpolation (lerp) toward mouse position
    targetRef.current.x += (mouse.x * 0.4 - targetRef.current.x) * 0.05
    targetRef.current.y += (mouse.y * 0.2 - targetRef.current.y) * 0.05
    camera.position.x = targetRef.current.x
    camera.position.y = targetRef.current.y
    camera.lookAt(0, 0, 0)
  })

  return null
}

// ── Scene contents ───────────────────────────────────────────────────────────
function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[-4, 3, 2]}  color="#7c3aed" intensity={6} distance={20} />
      <pointLight position={[ 4, -2, 2]} color="#06b6d4" intensity={6} distance={20} />
      <pointLight position={[ 0, 0, -5]} color="#ec4899" intensity={4} distance={15} />
      <pointLight position={[ 0, 6, 0]}  color="#ffffff" intensity={1} distance={30} />

      {/* Background starfield */}
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={4}
        saturation={0.5}
        fade
        speed={0.6}
      />

      {/* Ambient sparkles around the scene */}
      <Sparkles
        count={200}
        scale={12}
        size={1.5}
        speed={0.3}
        opacity={0.7}
        color="#a78bfa"
      />

      {/* Central hero object */}
      <TorusKnot />

      {/* Orbiting satellites */}
      <FloatingSatellite position={[-3.5, 1.5,  -1]} color="#06b6d4" speed={0.8} scale={1.1} shape="ico"   />
      <FloatingSatellite position={[ 3.2, 2,    -2]} color="#ec4899" speed={1.2} scale={0.8} shape="oct"   />
      <FloatingSatellite position={[-2.8, -2.2,  1]} color="#7c3aed" speed={0.6} scale={1.3} shape="tetra" />
      <FloatingSatellite position={[ 3.5, -1.8, -1]} color="#a78bfa" speed={1.0} scale={0.9} shape="dod"   />
      <FloatingSatellite position={[ 0.5, 3.2,  -3]} color="#06b6d4" speed={0.7} scale={0.7} shape="ico"   />
      <FloatingSatellite position={[-1.2, -3,    2]} color="#f472b6" speed={1.4} scale={0.6} shape="oct"   />

      {/* Mouse-reactive camera */}
      <CameraRig />
    </>
  )
}

// ── Exported Canvas wrapper ──────────────────────────────────────────────────
export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      dpr={[1, 1.5]}            // cap pixel ratio for performance
      gl={{ antialias: true, alpha: false }}
      style={{ background: 'transparent' }}
    >
      <Scene />
      <EffectComposer>
        {/* Bloom creates the glowing neon aura */}
        <Bloom
          intensity={1.6}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
          mipmapBlur
        />
        {/* Subtle chromatic aberration for a cinematic lens feel */}
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0004, 0.0004]}
        />
      </EffectComposer>
    </Canvas>
  )
}
