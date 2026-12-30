import { Euler, Matrix4, Quaternion, Vector3, type Group } from 'three'

// Distance is measured in scene units. The disk shader addresses each
// annulus by its source radius and advances in turns per unit of gas time.
export const turnsPerUnit = 0.067
export const angularVelocity = (sourceRadius: number) =>
  2 * Math.PI * turnsPerUnit * (4 / sourceRadius) ** 1.5

export function orbitAt(angle: number, radius: number, position: Vector3, tangent: Vector3) {
  const sin = Math.sin(angle)
  const cos = Math.cos(angle)
  position.set(radius * cos, 0, radius * sin)
  tangent.set(sin, 0, -cos)
}

const radial = new Vector3()
const right = new Vector3()
const up = new Vector3()
const line = new Vector3()
const axes = new Matrix4()
const turn = new Quaternion()
const angles = new Euler(0, 0, 0, 'YXZ')

// Bank into the curve. The projected radial and velocity vectors determine
// which shoulder catches the light. Preserve a readable mark as the viewer
// drags above or below the disk, including at the poles.
export function orientSculpture(
  model: Group,
  tangent: Vector3,
  eye: Vector3,
  cameraUp: Vector3,
  size: number,
  focus: number,
  bank: number,
) {
  radial.copy(model.position).normalize()
  line.subVectors(eye, model.position).normalize()
  right.crossVectors(cameraUp, line).normalize()
  up.crossVectors(line, right)
  model.quaternion.setFromRotationMatrix(axes.makeBasis(right, up, line))
  const pitch = 0.21 + 0.19 * radial.dot(up) + 0.15 * radial.dot(line)
  const yaw = -0.57 * radial.dot(right) + 0.24 * tangent.dot(right)
  angles.set(pitch + (0.09 - pitch) * focus, yaw * (1 - 0.72 * focus), bank * (1 - focus))
  model.quaternion.multiply(turn.setFromEuler(angles))
  model.scale.setScalar(size * (1 + 0.16 * focus))
}
