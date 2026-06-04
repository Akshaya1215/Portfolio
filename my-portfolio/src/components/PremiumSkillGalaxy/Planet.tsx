import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

type Props = {
  icon: string
  radius: number
  speed: number
  angle: number
  zOffset: number
}

export default function Planet({
  icon,
  radius,
  speed,
  angle,
  zOffset
}: Props) {

  const group = useRef<THREE.Group>(null!)

  useFrame(({ clock }) => {

    const t =
      clock.getElapsedTime() *
      speed +
      angle

    group.current.position.x =
  Math.cos(t) * radius

group.current.position.z =
  Math.sin(t) * (radius * 0.55) +
  zOffset

    group.current.position.y =
      Math.sin(
        clock.getElapsedTime() +
        angle
      ) * 0.05

    group.current.rotation.y += 0.003
  })

  return (
    <group ref={group}>

      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.48, 64, 64]} />

        <meshPhysicalMaterial
          color="#07131F"
  roughness={0.08}
  metalness={0.15}
  transmission={0.85}
  thickness={1.2}
  clearcoat={1}
  clearcoatRoughness={0}
  emissive="#00CFFF"
  emissiveIntensity={0.18}
        />
      </mesh>

      <Html
  center
  style={{
    pointerEvents: 'none',
    userSelect: 'none',
  }}
>
  <div
    style={{
      width: '60px',
height: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <img
      src={icon}
      alt=""
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        filter: `
          drop-shadow(0 0 4px #00CFFF)
          drop-shadow(0 0 10px #00CFFF)
          drop-shadow(0 0 20px #00CFFF)
        `,
      }}
    />
  </div>
</Html>
    </group>
  )
}