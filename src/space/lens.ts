import { MathUtils, Matrix4, Vector3 } from 'three'

const axis = new Vector3()
const radial = new Vector3()
const azimuth = new Vector3()

// Linearize the disk's primary ray around each solid. The center follows
// the bent light path. Its outline stretches along the arc and compresses
// across it, with a finite source width to regularize superior conjunction.
export function lensAt(center: Vector3, eye: Vector3, result: Matrix4) {
  const distance = eye.length()
  axis.copy(eye).divideScalar(distance)
  const depth = center.dot(axis)
  const r = center.length()
  const mu = depth / r
  radial.copy(center).addScaledVector(axis, -depth)
  const t2 = radial.lengthSq()
  const bend = (1.208 * r * (1 - mu) ** 2 * (distance - depth) ** 2) / (distance ** 2 - 16)
  const gain = Math.sqrt(1 + bend / (t2 + (0.085 * r) ** 2))
  const azimuthal = (0.37 * Math.tanh((gain - 1) / 0.65)) / (t2 + 0.6)
  const across = -0.52 * azimuthal
  azimuth.crossVectors(axis, radial)
  const m = result.identity().elements
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      m[i * 4 + j] +=
        azimuthal * azimuth.getComponent(i) * azimuth.getComponent(j) +
        across * radial.getComponent(i) * radial.getComponent(j)
    }
  }
  result.setPosition(radial.multiplyScalar(gain - 1 - across * t2))
  return result
}

const next = new Vector3()
const tangent = new Vector3()
const normal = new Vector3()
const apparent = new Vector3()
const stepLens = new Matrix4()
const shear = new Matrix4()
const shift = new Vector3()
const right = new Vector3()

// Differentiate the *apparent* orbit. A tangent in disk space has very
// different directions on the two sides of the lens.
export function stretchAlongFlow(
  center: Vector3,
  velocity: Vector3,
  eye: Vector3,
  cameraUp: Vector3,
  pressure: number,
  focus: number,
  lens: Matrix4,
) {
  next.copy(center).addScaledVector(velocity, 0.018)
  lensAt(next, eye, stepLens)
  next.applyMatrix4(stepLens)
  lensAt(center, eye, lens)
  apparent.copy(center).applyMatrix4(lens)
  next.multiplyScalar(
    (eye.length() - axis.dot(apparent)) / Math.max(0.1, eye.length() - axis.dot(next)),
  )
  tangent.subVectors(next, apparent).projectOnPlane(axis)
  // At the two turns the flow is mostly towards or away from the eye.
  // Foreshorten the streak there instead of stretching an upright blade.
  const projected = MathUtils.smoothstep(tangent.length() / 0.018, 0.1, 0.74)
  tangent.normalize()
  normal.crossVectors(axis, tangent)
  right.crossVectors(cameraUp, axis)
  const bank = 1.09 * tangent.dot(right) * tangent.dot(cameraUp) * (0.56 + 0.44 * projected)
  const strain = (0.22 + 0.78 * projected) * pressure
  const stretch = 0.17 * projected * (1 - focus) + 1.58 * strain
  const squash = -0.16 * projected * (1 - focus) - 0.63 * pressure
  const m = shear.identity().elements
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      m[i * 4 + j] +=
        stretch * tangent.getComponent(i) * tangent.getComponent(j) +
        squash * normal.getComponent(i) * normal.getComponent(j) +
        0.6 * strain * normal.getComponent(i) * tangent.getComponent(j)
    }
  }
  shift.copy(apparent).applyMatrix4(shear).negate().add(apparent)
  lens.premultiply(shear.setPosition(shift))
  return bank
}
