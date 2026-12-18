import { RoundedBox } from '@react-three/drei'
import { useMemo } from 'react'
import { type Material, Vector2 } from 'three'
import { light } from '../plan/palette'
import { materials } from './materials'
import { useSceneState } from './SceneState'

export type V3 = readonly [x: number, y: number, z: number]

type PartProps = {
  size: V3
  position: V3
  material: Material
  rotation?: V3
}

const mutable = (v: V3): [number, number, number] => [v[0], v[1], v[2]]

export function Block({ size, position, material, rotation }: PartProps) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={mutable(position)}
      rotation={rotation && mutable(rotation)}
      material={material}
    >
      <boxGeometry args={mutable(size)} />
    </mesh>
  )
}

export function Soft({ size, position, material, rotation, radius }: PartProps & { radius?: number }) {
  return (
    <RoundedBox
      castShadow
      receiveShadow
      args={mutable(size)}
      radius={radius ?? Math.min(...size) * 0.3}
      smoothness={3}
      position={mutable(position)}
      rotation={rotation && mutable(rotation)}
      material={material}
    />
  )
}

export function Cyl({
  radius,
  height,
  position,
  material,
  rotation,
  topRadius,
}: {
  radius: number
  height: number
  position: V3
  material: Material
  rotation?: V3
  topRadius?: number
}) {
  return (
    <mesh
      castShadow
      receiveShadow
      position={mutable(position)}
      rotation={rotation && mutable(rotation)}
      material={material}
    >
      <cylinderGeometry args={[topRadius ?? radius, radius, height, 32]} />
    </mesh>
  )
}

/** An outline to turn about the vertical, as points of radius and height, from the middle of the underside round to the top. */
export type Profile = readonly (readonly [radius: number, height: number])[]

/**
 * The outline of an open vessel with a wall of even thickness: across the
 * foot, up the outside to the rim, and down the inside to its floor.
 * `round` is how far the side is a bowl's, from 0, straight, to 1.
 */
export function vessel({
  foot,
  rim,
  height,
  wall = 0.004,
  round = 0,
}: {
  foot: number
  rim: number
  height: number
  wall?: number
  round?: number
}): Profile {
  const steps = 8
  const floor = Math.max(wall, 0.006)
  const side = (t: number) => foot + (rim - foot) * ((1 - round) * t + round * Math.sin((t * Math.PI) / 2))
  const up = Array.from({ length: steps + 1 }, (_, i) => i / steps)
  return [
    [0, 0],
    ...up.map((t): [number, number] => [side(t), height * t]),
    ...up
      .toReversed()
      .filter((t) => height * t > floor)
      .map((t): [number, number] => [side(t) - wall, height * t]),
    [side(floor / height) - wall, floor],
    [0, floor],
  ]
}

/** A cup without a handle, the same on whichever table it stands. */
export const CUP = vessel({ foot: 0.03, rim: 0.04, height: 0.085, round: 0.3 })

/** A profile turned about the vertical: a bowl, a cup, a pot. */
export function Turned({ profile, position, material }: { profile: Profile; position: V3; material: Material }) {
  const points = useMemo(() => profile.map(([radius, height]) => new Vector2(radius, height)), [profile])
  return (
    <mesh castShadow receiveShadow position={mutable(position)} material={material}>
      <latheGeometry args={[points, 40]} />
    </mesh>
  )
}

/** A warm lamp that is switched on only in the evening. */
function LampLight({ power, castShadow = false }: { power: number; castShadow?: boolean }) {
  const { night } = useSceneState()
  if (!night) return null
  return (
    <pointLight
      color={light.lamp}
      intensity={power}
      // A lamp without shadows shines through walls, so it reaches no
      // further than its own corner of the room.
      distance={castShadow ? 7 : 2.5}
      decay={2}
      castShadow={castShadow}
      shadow-mapSize={[1024, 1024]}
      // Walls stand closer to a lamp than the default near plane, and
      // anything nearer than that plane casts no shadow.
      shadow-camera-near={0.1}
      shadow-bias={-0.0005}
    />
  )
}

/** A washi paper shade with its lamp inside. */
export function WashiShade({
  size,
  position,
  power,
  castShadow,
}: {
  size: V3
  position: V3
  power: number
  castShadow?: boolean
}) {
  const { night } = useSceneState()
  return (
    <group position={mutable(position)}>
      <mesh scale={[size[0] / 2, size[1] / 2, size[2] / 2]}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshStandardMaterial
          color={materials.washi.color}
          roughness={1}
          emissive={light.lamp}
          emissiveIntensity={night ? 6 : 0}
        />
      </mesh>
      <LampLight power={power} castShadow={castShadow} />
    </group>
  )
}
