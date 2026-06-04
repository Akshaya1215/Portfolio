import { Line } from '@react-three/drei'
import * as THREE from 'three'

type Props = {
  radius: number
}

export default function OrbitRing({
  radius
}: Props) {

  const curve =
    new THREE.EllipseCurve(
      0,
      0,
      radius,
      radius * 0.55,
      0,
      Math.PI * 2
    )

  const points =
    curve
      .getPoints(150)
      .map(
        p =>
          new THREE.Vector3(
            p.x,
            0,
            p.y
          )
      )

  return (
    <Line
      points={points}
      color="#00CFFF"
      transparent
      opacity={0.15}
      lineWidth={0.6}
    />
  )
}