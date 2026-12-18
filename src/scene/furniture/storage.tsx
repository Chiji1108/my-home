import type { ReactNode } from 'react'
import { type Group, type Material, MathUtils } from 'three'
import { materials } from '../materials'
import { Block, Cyl, type Profile, Soft, Turned } from '../parts'
import { useTravel } from '../useTravel'
import { ClothesRack } from './bedroom'
import type { KnownPieceProps, PieceProps } from './types'

const BOARD = 0.022

// Open shelving. `fill` draws what stands on each board, given the board's
// top height and the clear height above it.
function Shelving({
  size: [w, d, h],
  levels,
  fill,
}: PieceProps & { levels: number; fill: (level: number, top: number, clear: number) => ReactNode }) {
  const pitch = (h - BOARD) / levels
  return (
    <group>
      {[-1, 1].map((side) => (
        <Block
          key={side}
          size={[BOARD, h, d]}
          position={[side * (w / 2 - BOARD / 2), h / 2, 0]}
          material={materials.oak}
        />
      ))}
      {Array.from({ length: levels + 1 }, (_, level) => (
        <group key={level}>
          <Block
            size={[w - BOARD * 2, BOARD, d]}
            position={[0, level * pitch + BOARD / 2, 0]}
            material={materials.oak}
          />
          {level < levels && fill(level, level * pitch + BOARD, pitch - BOARD)}
        </group>
      ))}
    </group>
  )
}

const spines = [
  materials.linen,
  materials.olive,
  materials.charcoal,
  materials.terracotta,
  materials.cotton,
  materials.walnut,
]

function BookRow({
  width,
  top,
  clear,
  depth,
  seed,
}: {
  width: number
  top: number
  clear: number
  depth: number
  seed: number
}) {
  const books: ReactNode[] = []
  let x = -width / 2
  for (let i = 0; x < width / 2 - 0.05; i++) {
    const pick = (i * 7 + seed * 13) % 11
    const thickness = 0.022 + (pick % 4) * 0.008
    const height = clear * (0.62 + (pick % 5) * 0.06)
    // Leave a gap now and then so the row does not read as a solid block.
    if (pick !== 3) {
      books.push(
        <Block
          key={i}
          size={[thickness - 0.002, height, depth * 0.72]}
          position={[x + thickness / 2, top + height / 2, 0]}
          material={spines[pick % spines.length]!}
        />,
      )
    }
    x += pick === 3 ? 0.12 : thickness
  }
  return <>{books}</>
}

export function DisplayShelf({ size }: PieceProps) {
  const [w, d] = size
  const displays: ReactNode[] = [
    <BookRow key="books" width={w * 0.5} top={0} clear={0.26} depth={d} seed={2} />,
    <>
      <Cyl radius={0.07} height={0.2} topRadius={0.04} position={[-w / 4, 0.1, 0]} material={materials.terracotta} />
      <Block size={[0.24, 0.04, 0.18]} position={[w / 5, 0.02, 0]} material={materials.linen} />
      <Block size={[0.2, 0.035, 0.16]} position={[w / 5, 0.058, 0]} material={materials.olive} />
    </>,
    <>
      <Block
        size={[0.3, 0.22, 0.02]}
        position={[-w / 6, 0.11, -d / 2 + 0.04]}
        rotation={[-0.12, 0, 0]}
        material={materials.walnut}
      />
      <Cyl radius={0.05} height={0.12} position={[w / 4, 0.06, 0]} material={materials.porcelain} />
    </>,
    <>
      <Cyl radius={0.06} height={0.1} position={[0, 0.05, 0]} material={materials.steel} />
      <mesh position={[0, 0.2, 0]} scale={[0.11, 0.13, 0.11]} material={materials.leaf} castShadow>
        <icosahedronGeometry args={[1, 1]} />
      </mesh>
    </>,
  ]
  return (
    <Shelving size={size} levels={4} fill={(level, top) => <group position={[0, top, 0]}>{displays[level]}</group>} />
  )
}

// A closed cabinet with a pair of doors on the front (+z).
function Cabinet({ size: [w, d, h], doors }: PieceProps & { doors: Material }) {
  return (
    <group>
      <Block size={[w, h, d - 0.02]} position={[0, h / 2, -0.01]} material={materials.panel} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block size={[w / 2, h - 0.012, 0.02]} position={[(side * w) / 4, h / 2, d / 2 - 0.01]} material={doors} />
          <Block
            size={[0.012, Math.min(0.3, h * 0.3), 0.012]}
            position={[side * 0.04, Math.min(1.0, h * 0.72), d / 2 + 0.006]}
            material={materials.steel}
          />
        </group>
      ))}
    </group>
  )
}

/** Thickness of a cabinet door, and how far it stands open, in radians. */
const DOOR = 0.02
const DOOR_SWING = MathUtils.degToRad(80)

// A wardrobe: a carcass of boards with a shelf and a rail of clothes in
// it, behind a pair of doors that lie over its front (+z). Each door turns
// about its outer front edge, so that neither the wall the wardrobe may
// stand against nor the carcass is in the way of the open leaf.
export function Closet({ id, size: [w, d, h] }: KnownPieceProps) {
  const depth = d - DOOR
  const inside = [w - BOARD * 2, depth - BOARD] as const
  const middle = (BOARD - DOOR) / 2
  const shelf = h - 0.4
  const doors = useTravel<Group>(id, (doors, travel) => {
    doors.children.forEach((door, index) => {
      door.rotation.y = (index === 0 ? -1 : 1) * DOOR_SWING * travel
    })
  })
  return (
    <group>
      {[-1, 1].map((side) => (
        <Block
          key={side}
          size={[BOARD, h, depth]}
          position={[side * (w / 2 - BOARD / 2), h / 2, -DOOR / 2]}
          material={materials.panel}
        />
      ))}
      <Block size={[inside[0], h, BOARD]} position={[0, h / 2, (BOARD - d) / 2]} material={materials.panel} />
      {[BOARD / 2, h - BOARD / 2].map((y) => (
        <Block key={y} size={[inside[0], BOARD, inside[1]]} position={[0, y, middle]} material={materials.panel} />
      ))}
      <group position={[0, 0, middle]}>
        <ClothesRack size={[inside[0], inside[1], shelf]} />
      </group>
      <group ref={doors}>
        {[-1, 1].map((side) => (
          <group key={side} position={[(side * w) / 2, 0, d / 2]}>
            <Block
              size={[w / 2, h - 0.012, DOOR]}
              position={[(-side * w) / 4, h / 2, -DOOR / 2]}
              material={materials.panel}
            />
            <Block
              size={[0.012, 0.3, 0.012]}
              position={[-side * (w / 2 - 0.04), 1.0, 0.006]}
              material={materials.steel}
            />
          </group>
        ))}
      </group>
    </group>
  )
}
export const ShoeCabinet = ({ size }: PieceProps) => <Cabinet size={size} doors={materials.oak} />

// A kettle's body, with its lid and the knob on it.
const KETTLE: Profile = [
  [0, 0],
  [0.07, 0],
  [0.078, 0.03],
  [0.074, 0.1],
  [0.052, 0.17],
  [0.046, 0.18],
  [0.02, 0.19],
  [0.012, 0.195],
  [0.012, 0.212],
  [0, 0.215],
]

// The kitchen's: a microwave, a rice cooker and a kettle stand on it.
export function Sideboard({ size }: PieceProps) {
  const [w, , h] = size
  return (
    <group>
      <Cabinet size={size} doors={materials.walnut} />

      <Soft
        size={[0.46, 0.27, 0.34]}
        position={[-w / 4, h + 0.135, -0.02]}
        material={materials.charcoal}
        radius={0.015}
      />
      <Block size={[0.3, 0.19, 0.004]} position={[-w / 4 - 0.06, h + 0.135, 0.152]} material={materials.screen} />
      <Block size={[0.012, 0.19, 0.012]} position={[-w / 4 + 0.12, h + 0.135, 0.156]} material={materials.steel} />

      <Soft size={[0.24, 0.2, 0.28]} position={[w / 8, h + 0.1, 0]} material={materials.cotton} radius={0.07} />
      <Block size={[0.08, 0.012, 0.05]} position={[w / 8, h + 0.2, 0.08]} material={materials.wool} />

      <Cyl radius={0.075} height={0.02} position={[w / 2 - 0.16, h + 0.01, 0]} material={materials.steel} />
      <group position={[w / 2 - 0.16, h + 0.02, 0]}>
        <Turned profile={KETTLE} position={[0, 0, 0]} material={materials.stainless} />
        <Cyl
          radius={0.013}
          topRadius={0.009}
          height={0.06}
          position={[-0.075, 0.14, 0]}
          rotation={[0, 0, 0.9]}
          material={materials.stainless}
        />
        <Block size={[0.014, 0.11, 0.02]} position={[0.105, 0.11, 0]} material={materials.steel} />
        {[0.06, 0.16].map((y) => (
          <Block key={y} size={[0.04, 0.012, 0.02]} position={[0.085, y, 0]} material={materials.steel} />
        ))}
      </group>
    </group>
  )
}
