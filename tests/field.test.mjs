import assert from 'node:assert/strict'
import test from 'node:test'
import { PerspectiveCamera, Vector3 } from 'three'
import { createDeepField, createStarArcs } from '../src/space/deepField.ts'
import { createHalo } from '../src/space/halo.ts'

function dispose(points) {
  points.geometry.dispose()
  points.material.dispose()
}

test('a dolly passes foreground stars while distant stars stay in the frame', (t) => {
  const stars = createDeepField()
  t.after(() => dispose(stars))
  const { position, power } = stars.geometry.attributes
  assert.equal(position.count, power.count)
  assert.ok(power.array.every((value) => Number.isFinite(value) && value >= 0))

  const camera = new PerspectiveCamera(29, 16 / 9, 0.1, 1000)
  const point = new Vector3()
  for (const distance of [62, 24, 76]) {
    camera.position.set(0, 10.8, 61).setLength(distance)
    camera.lookAt(0, 0, 0)
    camera.updateMatrixWorld()
    let foreground = 0
    let distant = 0
    for (let i = 0; i < position.count; i++) {
      point.fromBufferAttribute(position, i).applyMatrix4(camera.matrixWorldInverse)
      const depth = -point.z
      point.applyMatrix4(camera.projectionMatrix)
      if (Math.max(Math.abs(point.x), Math.abs(point.y), Math.abs(point.z)) > 1) continue
      if (depth > 2 && depth < distance) foreground++
      if (depth > distance + 80) distant++
    }
    assert.ok(foreground > 10, `insufficient foreground parallax at ${distance}`)
    assert.ok(distant > 100, `missing background stars at ${distance}`)
  }
})

test('dust spans both sides of the disk and clears the horizon', (t) => {
  const halo = createHalo()
  t.after(() => dispose(halo))
  const { position, grain } = halo.geometry.attributes
  assert.equal(position.count, grain.count)
  const point = new Vector3()
  let above = 0
  let below = 0
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i)
    assert.ok(Math.hypot(point.x, point.z) > 4)
    assert.ok(halo.geometry.boundingSphere.containsPoint(point))
    if (point.y > 0.1) above++
    if (point.y < -0.1) below++
  }
  assert.ok(Math.min(above, below) > position.count / 5)
})

test('recreating the sky after disposal restores the same stars and grains', () => {
  for (const create of [createDeepField, createHalo]) {
    const original = create()
    dispose(original)
    const restored = create()
    try {
      assert.notEqual(restored.geometry, original.geometry)
      assert.notEqual(restored.material, original.material)
      for (const [name, attribute] of Object.entries(original.geometry.attributes)) {
        const values = restored.geometry.getAttribute(name).array
        assert.ok(values.every(Number.isFinite))
        assert.deepEqual(values, attribute.array)
      }
    } finally {
      dispose(restored)
    }
  }
})

test('the sky moves at different speeds by depth and both lensed images track the same stars', (t) => {
  const stars = createDeepField()
  const arcs = createStarArcs(stars)
  t.after(() => {
    arcs.material.dispose()
    dispose(stars)
  })
  assert.equal(arcs.geometry, stars.geometry)
  assert.equal(arcs.material.uniforms.time, stars.material.uniforms.time)
  const { position, orbit } = stars.geometry.attributes
  assert.equal(orbit.count, position.count)
  const origin = new Vector3()
  const tangent = new Vector3()
  let slowestNear = Infinity
  let fastestFar = 0
  for (let i = 0; i < position.count; i++) {
    origin.fromBufferAttribute(position, i)
    tangent.fromBufferAttribute(orbit, i)
    const r = origin.length()
    const omega = orbit.getW(i)
    assert.ok(omega > 0 && Number.isFinite(omega))
    assert.ok(Math.abs(origin.dot(tangent)) / (r * r) < 1e-6)
    assert.ok(Math.abs(tangent.length() / r - 1) < 1e-6)
    if (r < 50) slowestNear = Math.min(slowestNear, omega)
    if (r > 150) fastestFar = Math.max(fastestFar, omega)
  }
  assert.ok(Number.isFinite(slowestNear) && fastestFar > 0)
  assert.ok(slowestNear > 4 * fastestFar)
})
