import type { ComponentType } from 'react'
import { MathUtils } from 'three'
import { type FurnitureKind, furniture, furnitureId, hasDoors } from '../../plan/furniture'
import { rooms } from '../../plan/plan'
import { Bed, BedsideTable, ClothesRack, Rug } from './bedroom'
import { Cat, CatFood, CatLitter } from './cat'
import { HobbyDesk, WorkDesk } from './desks'
import { AirConditioner, Curtain, RobotVacuum, Slippers, TrashBin } from './household'
import { Fridge, KitchenCounter } from './kitchen'
import { CoffeeTable, DiningTable, Downlight, FloorLamp, Pendant, Plant } from './living'
import { Piano, PianoBench } from './piano'
import { DiningChair, Sofa, WorkChair } from './seating'
import { Closet, DisplayShelf, ShoeCabinet, Sideboard } from './storage'
import { operableAs } from '../pointing'
import type { KnownPieceProps } from './types'
import { Bathtub, Toilet, Vanity, WashingMachine } from './wet'

const pieces: Record<FurnitureKind, ComponentType<KnownPieceProps>> = {
  bed: Bed,
  bedsideTable: BedsideTable,
  rug: Rug,
  workDesk: WorkDesk,
  hobbyDesk: HobbyDesk,
  workChair: WorkChair,
  piano: Piano,
  pianoBench: PianoBench,
  displayShelf: DisplayShelf,
  closet: Closet,
  shoeCabinet: ShoeCabinet,
  sideboard: Sideboard,
  sofa: Sofa,
  coffeeTable: CoffeeTable,
  diningTable: DiningTable,
  diningChair: DiningChair,
  pendant: Pendant,
  plant: Plant,
  floorLamp: FloorLamp,
  fridge: Fridge,
  kitchenCounter: KitchenCounter,
  bathtub: Bathtub,
  toilet: Toilet,
  vanity: Vanity,
  washingMachine: WashingMachine,
  clothesRack: ClothesRack,
  downlight: Downlight,
  catLitter: CatLitter,
  catFood: CatFood,
  cat: Cat,
  trashBin: TrashBin,
  airConditioner: AirConditioner,
  curtain: Curtain,
  slippers: Slippers,
  robotVacuum: RobotVacuum,
}

const floorLevel = Object.fromEntries(rooms.map((room) => [room.id, room.level]))

export function FurnitureLayer() {
  return (
    <group>
      {furniture.map((item, index) => {
        const Piece = pieces[item.kind]
        return (
          <group
            key={index}
            position={[item.position[0], floorLevel[item.room] ?? 0, item.position[1]]}
            rotation-y={MathUtils.degToRad(item.rotation)}
            userData={hasDoors(item) ? operableAs(furnitureId(item)) : {}}
          >
            <Piece id={furnitureId(item)} size={item.size} />
          </group>
        )
      })}
    </group>
  )
}
