import assert from 'node:assert/strict'
import test from 'node:test'
import { advance, atProfile, profileArrival } from '../src/space/descent.ts'

const rates = [30, 60, 120]

function settle(current, target, hz) {
  for (let frame = 0; frame < 2 * hz && current !== target; frame++) {
    const next = advance(current, target, 1 / hz)
    assert.ok(next >= Math.min(current, target) && next <= Math.max(current, target))
    assert.ok(Math.abs(next - target) < Math.abs(current - target))
    current = next
  }
  assert.equal(current, target)
  assert.equal(advance(current, target, 1 / hz), target)
}

test('a jump to the profile plays a continuous descent at different refresh rates', () => {
  const samples = rates.map((hz) => {
    let position = 0
    for (let frame = 0; frame < hz / 2; frame++) {
      const next = advance(position, 1, 1 / hz)
      assert.ok(next > position && next < 1)
      position = next
    }
    settle(position, 1, hz)
    settle(1, 0, hz)
    return position
  })
  assert.ok(Math.max(...samples) - Math.min(...samples) < 0.05)
})

test('reversing midway and stopping short of black never overshoots the user', () => {
  for (const hz of rates) {
    const midway = advance(0.5, 1, 1 / hz)
    assert.ok(midway > 0.5 && midway < 1)
    settle(midway, 0.23, hz)
    settle(0.23, 0.998, hz)
    settle(0.998, 0.9979, hz)
  }
})

test('profile arrival skips reduced motion and an offscreen article', () => {
  assert.equal(profileArrival(800, 800, true), null)
  assert.equal(profileArrival(-1, 800, false), null)
  assert.equal(profileArrival(0, 800, false), null)
  assert.equal(profileArrival(100, 0, false), null)
})

test('fast scroll fades the profile at its final position without a vertical jump', () => {
  const partial = profileArrival(400, 800, false)
  const full = profileArrival(800, 800, false)
  assert.ok(partial.timing.duration > 0 && partial.timing.duration < full.timing.duration)
  assert.deepEqual(full.frames, [{ opacity: 0 }, { opacity: 1 }])
  assert.deepEqual(profileArrival(3200, 800, false), full)
})

test('the profile lands at the viewport boundary, including fractional scroll positions', () => {
  for (const height of [640, 720, 799, 844, 1080]) {
    const top = Math.round(2.6 * height)
    assert.equal(atProfile(1.6 * height, top), false)
    assert.equal(atProfile(top - 6, top), false)
    assert.equal(atProfile(top - 0.8, top), true)
    assert.equal(atProfile(top, top), true)
  }
})
