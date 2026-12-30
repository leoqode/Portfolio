import assert from 'node:assert/strict'
import test from 'node:test'
import { Matrix4, Vector3 } from 'three'
import { lensAt, stretchAlongFlow } from '../src/space/lens.ts'

const eye = new Vector3(0, 10.8, 61).setLength(62)
const axis = eye.clone().normalize()
const up = new Vector3(0, 1, 0).projectOnPlane(axis).normalize()

function orbit(a) {
  return new Vector3(11 * Math.cos(a), 0, 11 * Math.sin(a))
}

function image(a) {
  const p = orbit(a)
  p.applyMatrix4(lensAt(p, eye, new Matrix4()))
  return p.multiplyScalar(eye.length() / (eye.length() - p.dot(axis))).projectOnPlane(axis)
}

function frame(a, pressure) {
  const center = orbit(a)
  const velocity = new Vector3(Math.sin(a), 0, -Math.cos(a))
  const lens = new Matrix4()
  const bank = stretchAlongFlow(center, velocity, eye, up, pressure, 0, lens)
  assert.ok(lens.elements.every(Number.isFinite) && Number.isFinite(bank))
  const apparent = center.clone().applyMatrix4(lensAt(center, eye, new Matrix4()))
  assert.ok(apparent.distanceTo(center.clone().applyMatrix4(lens)) < 1e-8)
  return { lens, bank }
}

test('the image stays on its ray and banks continuously through a complete orbit', () => {
  const start = frame(0, 0.6)
  let last = start
  const edge = new Vector3(1, 0.5, 0)
  for (let i = 1; i <= 1440; i++) {
    const a = (-2 * Math.PI * i) / 1440
    const next = frame(a, 0.6)
    const rim = orbit(a).add(edge).applyMatrix4(next.lens)
    const previous = orbit(a).add(edge).applyMatrix4(last.lens)
    assert.ok(previous.distanceTo(rim) < 0.5)
    assert.ok(Math.abs(next.bank - last.bank) < 0.12)
    last = next
  }
  assert.ok(last.lens.elements.every((value, i) => Math.abs(value - start.lens.elements[i]) < 1e-8))
})

test('scroll stretches the image along the apparent gas flow and reverses without drift', () => {
  for (const a of [0, -0.72, -Math.PI / 2, Math.PI / 2, 2.26]) {
    // Estimate the apparent tangent independently from neighboring images.
    const tangent = image(a - 0.0001)
      .sub(image(a + 0.0001))
      .normalize()
    const normal = new Vector3().crossVectors(axis, tangent)
    const center = orbit(a)
    const inverse = lensAt(center, eye, new Matrix4()).invert()
    const along = tangent.clone().transformDirection(inverse)
    const across = normal.clone().transformDirection(inverse)
    const forward = Array.from({ length: 11 }, (_, i) => frame(a, i / 10))
    let length = 0,
      width = Infinity
    for (const { lens } of forward) {
      const span = (dir, component) =>
        center
          .clone()
          .add(dir)
          .applyMatrix4(lens)
          .sub(center.clone().applyMatrix4(lens))
          .dot(component)
      const nextLength = span(along, tangent)
      const nextWidth = span(across, normal)
      assert.ok(nextLength > length && nextWidth < width && nextWidth > 0)
      length = nextLength
      width = nextWidth
    }
    for (let i = forward.length - 1; i >= 0; i--) {
      assert.deepEqual(frame(a, i / 10), forward[i])
    }
  }
})
