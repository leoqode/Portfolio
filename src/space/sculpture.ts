import { Group, Mesh } from 'three'
import { createCasing } from './casing'
import { createBreakup } from './erosion'
import { createDebris } from './debris'
import { createGlyph } from './glyphs'
import { metalMaterial } from './metal'
import { createReliefMask } from './reliefMask'
import type { DiskLight } from './studio'

export function createSculpture(name: 'github' | 'linkedin', light: DiskLight) {
  const round = name === 'github'
  const size = round ? 1.65 : 1.48
  const { geometry, hull } = createCasing(round)
  const model = new Group()
  model.name = name
  model.userData.hull = hull
  const relief = createGlyph(name)
  const mask = createReliefMask(relief)
  const breakup = createBreakup(round ? 1 : -1)
  const metal = metalMaterial(light, breakup, size, mask)
  metal.addEventListener('dispose', () => mask.dispose())
  const emblem = new Mesh(relief, metalMaterial(light, breakup, size))
  emblem.position.z = 0.289
  emblem.scale.setScalar(size)
  model.add(new Mesh(geometry, metal), emblem)
  const debris = createDebris(model, geometry, relief, size, breakup, light)
  return { model, debris, breakup }
}
