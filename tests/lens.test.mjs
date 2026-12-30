import assert from 'node:assert/strict'
import test from 'node:test'
import { Matrix4, Vector3 } from 'three'
import { lensAt } from '../src/space/lens.ts'

function image(center, eye) {
  const lens = new Matrix4()
  lensAt(center, eye, lens)
  assert.ok(lens.elements.every(Number.isFinite))
  const apparent = center.clone().applyMatrix4(lens)
  const axis = eye.clone().normalize()
  assert.ok(Math.abs(axis.dot(center) - axis.dot(apparent)) < 1e-9)
  return apparent
}

test('the far side rises around the shadow while the near pass retains its depth', () => {
  for (const distance of [62, 35, 24]) {
    for (const axis of [new Vector3(0, 0, 1), new Vector3(1, 2, -3).normalize()]) {
      const eye = axis.clone().multiplyScalar(distance)
      const up = new Vector3(0, 1, 0).projectOnPlane(axis).normalize()
      const impact = (depth) => {
        const center = up.clone().multiplyScalar(3).addScaledVector(axis, depth)
        return image(center, eye).dot(up)
      }
      const far = impact(-10)
      assert.ok(far > impact(10))
      // In the plane through the origin the far image clears the four-unit shadow.
      assert.ok((far * Math.sqrt(distance ** 2 - 16)) / (distance + 10) > 4)
    }
  }
})

test('passing through optical alignment never flips the image across the sky', () => {
  const eye = new Vector3(0, 0, 62)
  for (const depth of [-10, 10]) {
    const center = image(new Vector3(0, 0, depth), eye)
    for (const x of [-1e-6, 1e-6]) {
      const beside = image(new Vector3(x, 0, depth), eye)
      assert.ok(center.distanceTo(beside) < 0.001)
    }
  }
})
