import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useReducedMotion } from "motion/react"
import "./HeroScene.css"

function OrbitalReactor({ reduceMotion }) {
  const parallaxRef = useRef(null)
  const outerRingRef = useRef(null)
  const middleRingRef = useRef(null)
  const innerRingRef = useRef(null)
  const particleFieldRef = useRef(null)

  const particles = useMemo(() => {
    const positions = new Float32Array(180 * 3)
    for (let index = 0; index < 180; index += 1) {
      const angle = index * 2.39996
      const radius = 1.8 + ((index * 37) % 100) / 34
      positions[index * 3] = Math.cos(angle) * radius
      positions[index * 3 + 1] = Math.sin(angle * 1.17) * radius * 0.68
      positions[index * 3 + 2] = Math.sin(angle) * 1.1 - 0.4
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (reduceMotion) return

    const settle = 1 - Math.exp(-2.2 * delta)
    if (parallaxRef.current) {
      parallaxRef.current.rotation.y += (state.pointer.x * 0.12 - parallaxRef.current.rotation.y) * settle
      parallaxRef.current.rotation.x += (-state.pointer.y * 0.08 - parallaxRef.current.rotation.x) * settle
    }

    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.12
    if (middleRingRef.current) middleRingRef.current.rotation.y -= delta * 0.16
    if (innerRingRef.current) innerRingRef.current.rotation.x += delta * 0.2
    if (particleFieldRef.current) particleFieldRef.current.rotation.z += delta * 0.008
  })

  return (
    <group ref={parallaxRef} position={[1.65, 0, 0]}>
      <group ref={outerRingRef} rotation={[0.78, 0.1, 0.1]} scale={[1.45, 0.82, 1]}>
        <mesh>
          <torusGeometry args={[1.2, 0.009, 6, 120]} />
          <meshBasicMaterial color="#8e292d" transparent opacity={0.8} />
        </mesh>
        <mesh position={[1.2, 0, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#f16a6a" />
        </mesh>
      </group>

      <group ref={middleRingRef} rotation={[1.08, 0.22, 0.72]} scale={[1.16, 0.78, 1]}>
        <mesh>
          <torusGeometry args={[0.94, 0.012, 8, 112]} />
          <meshBasicMaterial color="#bb3c42" transparent opacity={0.76} />
        </mesh>
        <mesh position={[0.94, 0, 0]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshBasicMaterial color="#e77873" />
        </mesh>
      </group>

      <group ref={innerRingRef} rotation={[0.48, 0.92, -0.42]} scale={[0.78, 0.67, 1]}>
        <mesh>
          <torusGeometry args={[0.7, 0.015, 8, 96]} />
          <meshBasicMaterial color="#f16a6a" transparent opacity={0.82} />
        </mesh>
      </group>

      <mesh>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshStandardMaterial
          color="#42191d"
          emissive="#9d262e"
          emissiveIntensity={0.72}
          metalness={0.68}
          roughness={0.28}
        />
      </mesh>
      <mesh scale={0.64}>
        <sphereGeometry args={[0.34, 24, 24]} />
        <meshBasicMaterial color="#f16a6a" transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <pointLight color="#d74747" intensity={1.15} distance={4.5} />

      <points ref={particleFieldRef} position={[0, 0, -0.5]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#c78080"
          size={0.018}
          transparent
          opacity={0.46}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

function SceneFallback() {
  return (
    <div className="hero-scene-fallback" aria-hidden="true">
      <span className="hero-scene-fallback-ring" />
      <span className="hero-scene-fallback-ring" />
      <span className="hero-scene-fallback-core">DM</span>
    </div>
  )
}

function HeroScene() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.6], fov: 40 }}
        dpr={[1, 1.5]}
        frameloop={reduceMotion ? "demand" : "always"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        fallback={<SceneFallback />}
      >
        <ambientLight intensity={0.52} />
        <directionalLight position={[-3, 4, 5]} intensity={0.7} color="#e9d5d2" />
        <OrbitalReactor reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  )
}

export default HeroScene
