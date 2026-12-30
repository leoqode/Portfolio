import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three'

// Cross section from the back shoulder to the recessed face. Each row
// gives the inset, depth and linear reflectance of the preceding cut.
const cuts = [
  [0.135, -0.32, 0.07],
  [0.064, -0.32, 0.41],
  [0.012, -0.27, 0.68],
  [0, -0.232, 0.46],
  [0, -0.075, 0.135],
  [0.026, -0.042, 0.06],
  [0.026, 0.014, 0.012],
  [0, 0.044, 0.23],
  [0, 0.218, 0.17],
  [0.016, 0.26, 0.48],
  [0.069, 0.317, 0.76],
  [0.105, 0.33, 0.56],
  [0.129, 0.33, 0.32],
  [0.151, 0.307, 0.078],
  [0.158, 0.29, 0.014],
]

export function createCasing(round: boolean) {
  const half = round ? 1.22 : 1.12
  const fillet = round ? half : 0.4
  const vertices: number[] = []
  const normals: number[] = []
  const color: number[] = []
  const indices: number[] = []
  const hull: Vector3[] = []
  // A round profile turns all the way around one center. The LinkedIn
  // case turns about four centers with straight runs between the corners.
  const stride = round ? 24 : 17
  const count = stride * 4
  function ring(inset: number, depth: number, shade: number, slope: number, rim = false) {
    const start = vertices.length / 3
    const radial = Math.cos(slope)
    for (let j = 0; j < count; j++) {
      const corner = Math.floor(j / stride)
      const t = (Math.PI / 2) * (corner + (j % stride) / (round ? stride : stride - 1))
      const dx = Math.cos(t)
      const dy = Math.sin(t)
      const x = (corner === 0 || corner === 3 ? 1 : -1) * (half - fillet) + (fillet - inset) * dx
      const y = (corner < 2 ? 1 : -1) * (half - fillet) + (fillet - inset) * dy
      vertices.push(x, y, depth)
      normals.push(radial * dx, radial * dy, Math.sin(slope))
      color.push(shade, shade, shade)
      if (rim && j % 4 === 0) hull.push(new Vector3(x, y, depth))
    }
    return start
  }
  // Split vertices at each tool cut to keep the highlight on a real bevel.
  for (let i = 1; i < cuts.length; i++) {
    const [inset, z, shade] = cuts[i]
    const [outset, previous] = cuts[i - 1]
    const slope = Math.atan2(inset - outset, z - previous)
    const a = ring(outset, previous, shade, slope, i === 4 || i === 9)
    const b = ring(inset, z, shade, slope)
    for (let j = 0; j < count; j++) {
      const k = (j + 1) % count
      indices.push(a + j, a + k, b + j, a + k, b + k, b + j)
    }
  }
  for (const front of [false, true]) {
    const [inset, z] = cuts[front ? cuts.length - 1 : 0]
    const direction = front ? 1 : -1
    const a = ring(inset, z, 0.018, (direction * Math.PI) / 2)
    const center = vertices.length / 3
    vertices.push(0, 0, z)
    normals.push(0, 0, direction)
    color.push(0.048, 0.048, 0.048)
    for (let j = 0; j < count; j++) {
      const k = (j + 1) % count
      if (front) indices.push(center, a + j, a + k)
      else indices.push(center, a + k, a + j)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setIndex(indices)
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(color, 3))
  return { geometry, hull }
}
