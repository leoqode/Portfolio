import assert from 'node:assert/strict'
import test from 'node:test'
import { Group, PerspectiveCamera, Vector3 } from 'three'
import { angularVelocity, orbitAt, orientSculpture, turnsPerUnit } from '../src/space/orbit.ts'

const turn = 2 * Math.PI
const radii = [6, 9.25, 11.9]

function sample(angle, radius) {
  const position = new Vector3()
  const tangent = new Vector3()
  orbitAt(angle, radius, position, tangent)
  return { position, tangent }
}

test('both links travel in the disk plane at the speed of the local gas', () => {
  for (const radius of radii) {
    const speed = angularVelocity(radius)
    const period = (radius / 4) ** 1.5 / turnsPerUnit
    assert.ok(Math.abs(speed * period - turn) < 1e-10)
    for (let i = 0; i < 180; i++) {
      const time = (period * i) / 180
      for (const offset of [0, Math.PI]) {
        const { position, tangent } = sample(offset - speed * time, radius)
        assert.equal(position.y, 0)
        assert.equal(tangent.y, 0)
        assert.ok(Math.abs(position.length() - radius) < 1e-8)
        assert.ok(Math.abs(tangent.length() - 1) < 1e-8)
        assert.ok(Math.abs(position.dot(tangent)) < 1e-8)
      }
    }
  }
})

test('the flow direction is continuous through the orbital seam', () => {
  const dt = 1e-4
  for (const radius of radii) {
    const speed = angularVelocity(radius)
    for (let i = 0; i <= 90; i++) {
      const angle = (-i * turn) / 90
      const { position, tangent } = sample(angle, radius)
      const nextLap = sample(angle - turn, radius)
      assert.ok(position.distanceTo(nextLap.position) < 1e-8)
      assert.ok(tangent.distanceTo(nextLap.tangent) < 1e-8)
      const velocity = sample(angle - dt * speed, radius)
        .position.sub(sample(angle + dt * speed, radius).position)
        .divideScalar(2 * dt)
      assert.ok(velocity.distanceTo(tangent.multiplyScalar(radius * speed)) < 1e-8)
    }
  }
})

test('focus turns a banked relief toward the viewer without moving it through the gas', () => {
  const model = new Group()
  const camera = new PerspectiveCamera()
  for (const polar of [0.001, 0.85, Math.PI / 2, Math.PI - 0.001]) {
    camera.position.setFromSphericalCoords(62, polar, 0.44)
    camera.lookAt(0, 0, 0)
    const up = new Vector3(0, 1, 0).applyQuaternion(camera.quaternion)
    for (const radius of radii) {
      for (let i = 0; i < 90; i++) {
        const angle = (-i * turn) / 90
        const { position, tangent } = sample(angle, radius)
        model.position.copy(position)
        let previous = 1
        for (const focus of [0, 0.5, 1]) {
          orientSculpture(model, tangent, camera.position, up, 1, focus, 0.41 * Math.sin(angle))
          assert.ok(model.position.distanceTo(position) < 1e-8)
          const normal = new Vector3(0, 0, 1).applyQuaternion(model.quaternion)
          const tilt = normal.angleTo(camera.position.clone().sub(position))
          assert.ok(tilt < 0.76)
          if (focus === 1) assert.ok(tilt < 0.21)
          assert.ok(tilt <= previous + 0.05)
          previous = tilt
        }
      }
    }
  }
})
