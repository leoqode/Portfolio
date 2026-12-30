import assert from 'node:assert/strict'
import test from 'node:test'
import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three'
import { createCasing } from '../src/space/casing.ts'
import { sampleSurface } from '../src/space/fragments.ts'

test('each casing produces the same dust on replay and after expanding its indices', (t) => {
  for (const round of [true, false]) {
    const { geometry } = createCasing(round)
    const expanded = geometry.toNonIndexed()
    t.after(() => {
      geometry.dispose()
      expanded.dispose()
    })
    const grains = sampleSurface(geometry, 1536, 104)
    assert.deepEqual(sampleSurface(geometry, 1536, 104), grains)
    assert.deepEqual(sampleSurface(expanded, 1536, 104), grains)
    assert.notDeepEqual(sampleSurface(geometry, 1536, 105).positions, grains.positions)
    const normal = new Vector3()
    for (let i = 0; i < grains.tones.length; i++) {
      assert.ok(Math.abs(normal.fromArray(grains.normals, 3 * i).length() - 1) < 1e-6)
    }
  }
})

test('grains follow triangle area and interpolate the metal tone at the sampled position', (t) => {
  const geometry = new BufferGeometry()
  t.after(() => geometry.dispose())
  // Parallel triangles in a 1:3 area ratio with a collapsed face between them.
  geometry.setAttribute(
    'position',
    new Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 3, 0, 1, 0, 1, 1], 3),
  )
  geometry.setIndex([0, 1, 2, 1, 1, 1, 3, 4, 5])
  geometry.setAttribute(
    'color',
    new Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0.5, 0, 0, 0, 0, 0, 1, 0, 0, 0.5, 0, 0], 3),
  )
  const { positions, normals, tones } = sampleSurface(geometry, 1024, 17)
  let small = 0
  for (let i = 0; i < tones.length; i++) {
    const x = positions[3 * i],
      y = positions[3 * i + 1],
      z = positions[3 * i + 2]
    assert.ok(z === 0 || z === 1)
    if (z === 0) small++
    const u = x / (z === 0 ? 1 : 3)
    assert.ok(u >= 0 && y >= 0 && u + y <= 1 + 1e-6)
    assert.ok(Math.abs(tones[i] - (u + 0.5 * y)) < 1e-6)
    assert.equal(normals[3 * i + 2], 1)
  }
  assert.ok(Math.abs(small - 256) <= 1)
  geometry.deleteAttribute('color')
  assert.ok(sampleSurface(geometry, 64, 17).tones.every((tone) => tone === 1))
})
