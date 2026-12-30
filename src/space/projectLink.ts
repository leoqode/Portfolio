import { Matrix4, Vector3, type Group, type PerspectiveCamera } from 'three'

const clip = new Matrix4()
const bent = new Matrix4()
const eye = new Vector3()
const ray = new Vector3()
const corner = new Vector3()
const half = 2.39 / 2
const box = Array.from(
  { length: 8 },
  (_, i) => new Vector3(i & 1 ? half : -half, i & 2 ? half : -half, i & 4 ? half : -half),
)

// Called after rendering, when the camera and model matrices are current.
// Project both rims. A tilted medallion gets narrower in profile, while a
// round one spinning in its own plane keeps a stable clickable footprint.
export function projectLink(
  link: HTMLAnchorElement,
  model: Group,
  camera: PerspectiveCamera,
  width: number,
  height: number,
  shadowRadius: number,
  lens?: Matrix4,
): void {
  // Apply the same deflection as the metal shader to both the center and
  // the outline, leaving the actual orbital position intact.
  const apparent = lens ? bent.multiplyMatrices(lens, model.matrixWorld) : model.matrixWorld
  eye.setFromMatrixPosition(camera.matrixWorld)
  ray.setFromMatrixPosition(apparent).sub(eye)
  const distance = ray.length()
  ray.normalize()
  const along = -eye.dot(ray)
  const missSquared = eye.lengthSq() - along * along
  const eclipsed = along > 0 && along < distance && missSquared < shadowRadius ** 2
  link.classList.toggle('eclipsed', eclipsed)
  if (eclipsed) {
    // No stray pointer targets over the hole. Keep the keyboard destination
    // reachable via the text label even while its metal body is occulted.
    link.removeAttribute('style')
    return
  }

  clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(apparent)
  let left = Infinity,
    right = -Infinity,
    top = Infinity,
    bottom = -Infinity
  const hull: Vector3[] = model.userData.hull ?? box
  for (const point of hull) {
    corner.copy(point).applyMatrix4(clip)
    if (corner.z < -1 || corner.z > 1) continue
    const x = ((1 + corner.x) * width) / 2
    const y = ((1 - corner.y) * height) / 2
    left = Math.min(left, x)
    top = Math.min(top, y)
    right = Math.max(right, x)
    bottom = Math.max(bottom, y)
  }
  if (left >= width || top >= height || right <= 0 || bottom <= 0) {
    link.style.visibility = 'hidden'
    return
  }
  const x = (left + right) / 2
  const y = (top + bottom) / 2
  const targetHeight = Math.max(48, Math.ceil(bottom - top))
  const style = link.style
  style.visibility = ''
  style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`
  style.width = `${Math.max(48, Math.ceil(right - left))}px`
  style.height = `${targetHeight}px`
  style.zIndex = String(Math.max(1, Math.round(100000 / distance)))

  // Keep the caption inside the viewport without moving the target off its
  // model or forcing a layout measurement on each frame.
  const margin = Math.min(42, width / 2)
  const dx = Math.max(margin, Math.min(width - margin, x)) - x
  const dy = y + targetHeight / 2 + 26 > height ? -targetHeight - 26 : 0
  style.setProperty('--label-offset', `${dx}px ${dy}px`)
}
