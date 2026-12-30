import { type BufferGeometry, Vector3 } from 'three'

// Seed the actual metal surfaces once in mesh-local coordinates. Stratified
// area samples give the thin bevels their fair share of the grains.
export function sampleSurface(geometry: BufferGeometry, count: number, seed: number) {
  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const tones = new Float32Array(count)
  if (!count) return { positions, normals, tones }

  const { position, normal, color } = geometry.attributes
  const index = geometry.index
  const vertex = (i: number) => (index ? index.getX(i) : i)
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const a = new Vector3()
  const b = new Vector3()
  const c = new Vector3()
  const sample = new Vector3()
  const cumulative = new Float64Array(Math.floor((index?.count ?? position.count) / 3))
  let total = 0
  for (let i = 0; i < cumulative.length; i++) {
    a.fromBufferAttribute(position, vertex(3 * i))
    b.fromBufferAttribute(position, vertex(3 * i + 1)).sub(a)
    c.fromBufferAttribute(position, vertex(3 * i + 2)).sub(a)
    total += b.cross(c).length()
    cumulative[i] = total
  }
  if (!(total > 0)) throw new Error('Cannot sample a surface with zero area')

  // Walk monotonically through the triangles, skipping any collapsed faces.
  let triangle = 0
  for (let i = 0; i < count; i++) {
    const target = ((i + random()) / count) * total
    while (cumulative[triangle] <= target) triangle++
    const ia = vertex(3 * triangle)
    const ib = vertex(3 * triangle + 1)
    const ic = vertex(3 * triangle + 2)
    const u = Math.sqrt(random())
    const wa = 1 - u
    const wb = u * random()
    const wc = u - wb
    a.fromBufferAttribute(position, ia)
    b.fromBufferAttribute(position, ib)
    c.fromBufferAttribute(position, ic)
    sample
      .copy(a)
      .multiplyScalar(wa)
      .addScaledVector(b, wb)
      .addScaledVector(c, wc)
      .toArray(positions, i * 3)
    if (normal) {
      a.fromBufferAttribute(normal, ia)
      b.fromBufferAttribute(normal, ib)
      c.fromBufferAttribute(normal, ic)
      sample.copy(a).multiplyScalar(wa).addScaledVector(b, wb).addScaledVector(c, wc)
    } else {
      sample.crossVectors(b.sub(a), c.sub(a))
    }
    sample.normalize().toArray(normals, i * 3)
    tones[i] = color ? wa * color.getX(ia) + wb * color.getX(ib) + wc * color.getX(ic) : 1
  }
  return { positions, normals, tones }
}
