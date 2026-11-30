import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr, Preload } from '@react-three/drei'
import * as THREE from 'three'

const COUNT = 1100

/** Two palettes: neon-on-void for dark, ink-on-paper for light. */
const PALETTES = {
  dark: {
    points: ['#C6FF3D', '#FF6B4A', '#F3F1EA'],
    pointOpacity: 0.92,
    pointSize: 0.036,
    line: '#C6FF3D',
    lineOpacity: 0.1,
    wire: '#C6FF3D',
    wireOpacity: 0.12,
    // The globe is drawn as a wire net over a barely-there fill, otherwise the
    // near-black surface reads as a hole punched in the particle field.
    globeOpacity: 0.16,
    sphere: '#0A0A0F',
    sphereOpacity: 0.18,
    additive: true,
  },
  light: {
    // Much quieter than dark: on cream the same density competes with the type.
    points: ['#3F7A08', '#C2410C', '#5A5A66'],
    pointOpacity: 0.42,
    pointSize: 0.018,
    line: '#346C08',
    lineOpacity: 0.06,
    wire: '#346C08',
    wireOpacity: 0.12,
    globeOpacity: 0.16,
    sphere: '#FFFFFF',
    sphereOpacity: 0.14,
    additive: false,
  },
} as const

type Palette = (typeof PALETTES)['dark'] | (typeof PALETTES)['light']

function useLightTheme() {
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === 'light',
  )

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setLight(document.documentElement.dataset.theme === 'light'),
    )
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  return light
}

/** Point cloud + neural edges on a shell, drifting and reacting to pointer. */
function NeuralField({ palette }: { palette: Palette }) {
  const group = useRef<THREE.Group>(null)

  const { pointGeometry, lineGeometry } = useMemo(() => {
    const [primary, secondary, tertiary] = palette.points.map((hex) => new THREE.Color(hex))
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)

    for (let i = 0; i < COUNT; i += 1) {
      // Fibonacci-ish shell so the density reads as a sphere, not a cube.
      const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const radius = 2.25 + Math.sin(i * 1.7) * 0.32
      positions[i * 3] = Math.cos(theta) * Math.sin(phi) * radius
      positions[i * 3 + 1] = Math.cos(phi) * radius
      positions[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * radius

      const pick = i % 9
      const color = pick === 0 ? secondary : pick < 4 ? primary : tertiary
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    const points = new THREE.BufferGeometry()
    points.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    points.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    // Connect nearby points to suggest a network. Computed once.
    const edges: number[] = []
    for (let i = 0; i < COUNT; i += 1) {
      for (let j = i + 1; j < i + 9 && j < COUNT; j += 1) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
        if (dx * dx + dy * dy + dz * dz < 0.42) {
          edges.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2],
          )
        }
      }
    }

    const lines = new THREE.BufferGeometry()
    lines.setAttribute('position', new THREE.BufferAttribute(new Float32Array(edges), 3))

    return { pointGeometry: points, lineGeometry: lines }
  }, [palette])

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    const scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)

    // Ease toward the pointer for a weighted, cinematic parallax.
    const targetX = state.pointer.y * 0.26 - scrollFactor * 0.35
    const targetY = state.pointer.x * 0.42 + t * 0.055
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, 0.045)
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, 0.045)
    g.scale.setScalar(1 + scrollFactor * 0.18)
    g.position.y = Math.sin(t * 0.4) * 0.06 - scrollFactor * 0.4
  })

  const blending = palette.additive ? THREE.AdditiveBlending : THREE.NormalBlending

  return (
    <group ref={group}>
      <points geometry={pointGeometry}>
        <pointsMaterial
          vertexColors
          size={palette.pointSize}
          sizeAttenuation
          transparent
          opacity={palette.pointOpacity}
          depthWrite={false}
          blending={blending}
        />
      </points>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color={palette.line}
          transparent
          opacity={palette.lineOpacity}
          depthWrite={false}
          blending={blending}
        />
      </lineSegments>
      {/* Faint fill first so the nets below always draw on top of it. */}
      <mesh>
        <sphereGeometry args={[1.0, 32, 32]} />
        <meshBasicMaterial
          color={palette.sphere}
          transparent
          opacity={palette.sphereOpacity}
          depthWrite={false}
        />
      </mesh>
      {/* Latitude/longitude net: this is what makes the sphere read as a globe
          of lines rather than a solid disc. */}
      <mesh>
        <sphereGeometry args={[1.06, 20, 12]} />
        <meshBasicMaterial
          color={palette.wire}
          wireframe
          transparent
          opacity={palette.globeOpacity}
          depthWrite={false}
          blending={blending}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.16, 1]} />
        <meshBasicMaterial
          color={palette.wire}
          wireframe
          transparent
          opacity={palette.wireOpacity}
          depthWrite={false}
          blending={blending}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

/**
 * Lazy-loaded hero scene. Mounted only while the hero is on screen (the parent
 * unmounts it), which stops the render loop entirely off-screen.
 */
export default function HeroCanvas() {
  const light = useLightTheme()
  const palette = PALETTES[light ? 'light' : 'dark']

  return (
    <Canvas
      dpr={[1, 1.7]}
      camera={{ position: [0, 0, 6], fov: 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
      aria-hidden="true"
    >
      <NeuralField palette={palette} />
      <AdaptiveDpr pixelated />
      <Preload all />
    </Canvas>
  )
}
