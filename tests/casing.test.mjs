import assert from 'node:assert/strict'
import test from 'node:test'
import { Vector3 } from 'three'
import { createCasing } from '../src/space/casing.ts'

test('each machined face and bevel has consistent winding and unit normals', (t) => {
  for (const round of [true, false]) {
    const { geometry } = createCasing(round)
    t.after(() => geometry.dispose())
    const { position, normal, color } = geometry.attributes
    for (const attribute of [position, normal, color]) {
      assert.equal(attribute.count, position.count)
      assert.ok(attribute.array.every(Number.isFinite))
    }
    const vertex = (i) => new Vector3().fromBufferAttribute(position, i)
    const indices = geometry.index.array
    for (let i = 0; i < indices.length; i += 3) {
      const [a, b, c] = indices.subarray(i, i + 3)
      const origin = vertex(a)
      const face = vertex(b).sub(origin).cross(vertex(c).sub(origin)).normalize()
      for (const j of [a, b, c]) {
        const n = new Vector3().fromBufferAttribute(normal, j)
        assert.ok(Math.abs(n.length() - 1) < 1e-6)
        assert.ok(n.dot(face) > 0.99)
      }
    }
  }
})

test('the clickable rims track the round and rounded-square silhouettes as they bank', (t) => {
  for (const round of [true, false]) {
    const { geometry, hull } = createCasing(round)
    t.after(() => geometry.dispose())
    const { position } = geometry.attributes
    const points = Array.from({ length: position.count }, (_, i) =>
      new Vector3().fromBufferAttribute(position, i),
    )
    const extent = (vertices, axis) => vertices.reduce((r, p) => Math.max(r, p.dot(axis)), 0)
    const side = extent(points, new Vector3(1, 0, 0))
    const diagonal = extent(points, new Vector3(1, 1, 0).normalize())
    assert.ok(round ? Math.abs(diagonal - side) < 0.001 : diagonal > 1.2 * side)

    // Test support in both directions of tilt, including views of the back rim.
    for (let i = 0; i < 36; i++) {
      const angle = (Math.PI * i) / 18
      for (const z of [-0.6, 0, 0.6]) {
        const axis = new Vector3(Math.cos(angle), Math.sin(angle), z)
        const ratio = extent(hull, axis) / extent(points, axis)
        assert.ok(Math.abs(1 - ratio) < 0.03)
      }
    }
  }
})
