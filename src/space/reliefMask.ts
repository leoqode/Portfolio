import {
  type BufferGeometry,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RedFormat,
} from 'three'

// Project the real cap triangles once. Sample at .5 + .75 * glyphLocal.xy.
// The blank border gives the shadow room to soften at coarser mip levels.
export function createReliefMask(geometry: BufferGeometry): DataTexture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const pixels = new Uint8Array(size * size)
  if (ctx) {
    const positions = geometry.getAttribute('position')
    const index = geometry.getIndex()
    const count = index?.count ?? positions.count
    if (!geometry.boundingBox) geometry.computeBoundingBox()
    const cap = (geometry.boundingBox?.max.z ?? 0) - 1e-6
    // DataTexture uploads row zero at v=0. Rasterize +Y down the canvas
    // so the texture and the model have the same positive Y direction.
    ctx.setTransform(size * 0.75, 0, 0, size * 0.75, size / 2, size / 2)
    ctx.beginPath()
    for (let i = 0; i < count; i += 3) {
      const a = index ? index.getX(i) : i
      const b = index ? index.getX(i + 1) : i + 1
      const c = index ? index.getX(i + 2) : i + 2
      if (positions.getZ(a) < cap || positions.getZ(b) < cap || positions.getZ(c) < cap) continue
      ctx.moveTo(positions.getX(a), positions.getY(a))
      ctx.lineTo(positions.getX(b), positions.getY(b))
      ctx.lineTo(positions.getX(c), positions.getY(c))
      ctx.closePath()
    }
    // A single fill avoids antialiasing seams between adjacent triangles.
    ctx.fill()
    const data = ctx.getImageData(0, 0, size, size).data
    for (let i = 0; i < pixels.length; i++) pixels[i] = data[4 * i + 3]
  }
  const mask = new DataTexture(pixels, size, size, RedFormat)
  mask.generateMipmaps = true
  mask.minFilter = LinearMipmapLinearFilter
  mask.magFilter = LinearFilter
  mask.needsUpdate = true
  return mask
}
