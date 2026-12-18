import { materials } from '../materials'
import { Block, Cyl, Soft } from '../parts'
import type { PieceProps } from './types'

// A bin with a lid that overhangs it a little.
export function TrashBin({ size: [w, d, h] }: PieceProps) {
  const lid = 0.03
  return (
    <group>
      <Soft size={[w - 0.02, h - lid, d - 0.02]} position={[0, (h - lid) / 2, 0]} material={materials.stone} />
      <Soft size={[w, lid, d]} position={[0, h - lid / 2, 0]} material={materials.charcoal} radius={0.01} />
    </group>
  )
}

// Hung on the wall behind it, with its top at the piece's height.
export function AirConditioner({ size: [w, d, top] }: PieceProps) {
  const body = 0.28
  return (
    <group position={[0, top - body, 0]}>
      <Soft size={[w, body, d]} position={[0, body / 2, 0]} material={materials.cotton} radius={0.04} />
      <Block size={[w - 0.08, 0.012, 0.07]} position={[0, 0.012, d / 2 - 0.06]} material={materials.wool} />
    </group>
  )
}

// Drawn back to either side of the window, under a rail.
export function Curtain({ size: [w, d, h] }: PieceProps) {
  const gathered = 0.3
  return (
    <group>
      <Cyl
        radius={0.012}
        height={w + gathered * 2}
        position={[0, h, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={materials.steel}
      />
      {[-1, 1].map((side) => (
        <Soft
          key={side}
          size={[gathered, h - 0.04, d]}
          position={[side * (w / 2 + gathered / 2 - 0.06), (h - 0.04) / 2 + 0.02, 0]}
          material={materials.linen}
          radius={0.04}
        />
      ))}
    </group>
  )
}

// A pair left where the corridor begins, toes to the front (+z).
export function Slippers({ size: [w, d, h] }: PieceProps) {
  const each = w / 2 - 0.03
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} position={[side * (w / 4 + 0.01), 0, 0]}>
          <Soft size={[each, h * 0.4, d]} position={[0, h * 0.2, 0]} material={materials.wool} radius={0.008} />
          <Soft
            size={[each, h * 0.7, d * 0.55]}
            position={[0, h * 0.65, d * 0.225]}
            material={materials.linen}
            radius={0.02}
          />
        </group>
      ))}
    </group>
  )
}

// A robot vacuum parked on its dock, which stands at the back against a wall.
export function RobotVacuum({ size: [w, d, h] }: PieceProps) {
  const dock = 0.06
  const radius = Math.min(w, d - dock) / 2
  return (
    <group>
      <Block
        size={[0.16, h + 0.04, dock]}
        position={[0, (h + 0.04) / 2, -d / 2 + dock / 2]}
        material={materials.steel}
      />
      <Cyl radius={radius} height={h} position={[0, h / 2 + 0.005, d / 2 - radius]} material={materials.charcoal} />
      <Cyl radius={0.04} height={0.012} position={[0, h + 0.011, d / 2 - radius]} material={materials.steel} />
    </group>
  )
}
