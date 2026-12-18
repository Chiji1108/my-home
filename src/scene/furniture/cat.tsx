import { materials } from '../materials'
import { Block, Cyl, Soft, Turned, vessel } from '../parts'
import type { PieceProps } from './types'

const QUARTER = Math.PI / 2

/** A round opening on a face that looks along +z. */
function Entry({ radius, position }: { radius: number; position: readonly [number, number, number] }) {
  return (
    <group position={[position[0], position[1], position[2]]}>
      <Cyl
        radius={radius + 0.02}
        height={0.012}
        position={[0, 0, 0]}
        rotation={[QUARTER, 0, 0]}
        material={materials.linen}
      />
      <Cyl
        radius={radius}
        height={0.014}
        position={[0, 0, 0]}
        rotation={[QUARTER, 0, 0]}
        material={materials.charcoal}
      />
    </group>
  )
}

// Hooded litter box; the entry is at the front (+z).
export function CatLitter({ size: [w, d, h] }: PieceProps) {
  const tray = 0.16
  return (
    <group>
      <Soft size={[w, tray, d]} position={[0, tray / 2, 0]} material={materials.linen} radius={0.04} />
      <Soft
        size={[w - 0.02, h - tray + 0.04, d - 0.02]}
        position={[0, (h + tray) / 2 - 0.02, 0]}
        material={materials.cotton}
        radius={0.08}
      />
      <Entry radius={0.1} position={[0, tray + 0.12, d / 2 - 0.012]} />
      <Soft size={[0.14, 0.02, 0.04]} position={[0, h + 0.005, 0]} material={materials.linen} radius={0.008} />
    </group>
  )
}

const BOWL = vessel({ foot: 0.045, rim: 0.07, height: 0.045, round: 0.6 })

// Kibble in one bowl and water in the other.
export function CatFood({ size: [w, d, h] }: PieceProps) {
  const board = 0.02
  return (
    <group>
      <Soft size={[w, board, d]} position={[0, h - board / 2, 0]} material={materials.oak} radius={0.008} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block
            size={[0.03, h - board, d - 0.04]}
            position={[side * (w / 2 - 0.06), (h - board) / 2, 0]}
            material={materials.oak}
          />
          <Turned profile={BOWL} position={[side * 0.12, h, 0]} material={materials.porcelain} />
          <Cyl
            radius={0.058}
            height={0.004}
            position={[side * 0.12, h + 0.03, 0]}
            material={side < 0 ? materials.walnut : materials.water}
          />
        </group>
      ))}
    </group>
  )
}

// Sits looking to the front (+z).
export function Cat() {
  const fur = materials.charcoal
  return (
    <group>
      <mesh castShadow position={[0, 0.1, 0]} scale={[0.08, 0.11, 0.1]} material={fur}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      <mesh castShadow position={[0, 0.235, 0.05]} scale={0.058} material={fur}>
        <sphereGeometry args={[1, 20, 14]} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} castShadow position={[side * 0.034, 0.295, 0.045]} material={fur}>
          <coneGeometry args={[0.02, 0.045, 4]} />
        </mesh>
      ))}
      <Cyl radius={0.014} height={0.2} position={[0.07, 0.016, -0.03]} rotation={[QUARTER, 0, 0.5]} material={fur} />
    </group>
  )
}
