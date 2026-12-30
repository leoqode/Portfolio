import assert from 'node:assert/strict'
import test from 'node:test'
import { MathUtils, PerspectiveCamera, Vector3 } from 'three'
import { approach } from '../src/space/descent.ts'

const screens = [
  [320, 720],
  [390, 844],
  [540, 800],
  [820, 820],
  [1280, 720],
  [3440, 1440],
]

test('the descent starts at the original framing and covers all four corners', () => {
  for (const [width, height] of screens) {
    const opening = approach(0, width, height)
    const end = approach(1, width, height)
    assert.ok(Math.abs(opening.distance - 62) < 1e-10)
    assert.ok(Math.abs(opening.zoom - 1) < 1e-10)
    assert.ok(end.radius > Math.hypot(width, height) / 2, `${width}×${height}`)
    assert.deepEqual(approach(-0.1, width, height), opening)
    assert.deepEqual(approach(1.2, width, height), end)
  }
})

test('the projected shadow grows continuously without the camera entering the corona', () => {
  for (const [width, height] of screens) {
    const aspect = width / height
    const span = Math.max(32, 26 / aspect)
    const fov = MathUtils.radToDeg(2 * Math.atan(span / 124))
    const camera = new PerspectiveCamera(fov, aspect, 0.1, 1000)
    const limb = new Vector3()
    let previous
    for (let step = 0; step <= 240; step++) {
      const current = approach(step / 240, width, height)
      const { distance, zoom, radius } = current
      assert.ok(distance > 5.6 && zoom > 0)
      if (previous) {
        assert.ok(distance <= previous.distance)
        assert.ok(radius > previous.radius)
      }
      // The tangent to the sphere lands closer to the eye than its equator.
      camera.zoom = zoom
      camera.updateProjectionMatrix()
      const tangent = Math.sqrt(distance ** 2 - 4 ** 2)
      limb.set(0, (4 * tangent) / distance, -(tangent ** 2) / distance).project(camera)
      assert.ok(limb.z > -1 && limb.z < 1)
      assert.ok(Math.abs((limb.y * height) / 2 - radius) < 1e-6)
      previous = current
    }
  }
})

test('reversing the scroll retraces the same optical path', () => {
  const path = Array.from({ length: 101 }, (_, i) => approach(i / 100, 540, 800))
  for (let i = path.length - 1; i >= 0; i--) {
    assert.deepEqual(approach(i / 100, 540, 800), path[i])
  }
})
