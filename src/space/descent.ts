// Project the tangent to the four-unit sphere. Use the same screen-space
// curve going either way, independent of the direction chosen by the reader.
const tangent = Math.sqrt(62 ** 2 - 4 ** 2)

export function viewSpan(aspect: number) {
  return Math.max(32, 26 / aspect)
}

export function approach(progress: number, width: number, height: number) {
  const t = Math.min(1, Math.max(0, progress))
  const opening = (4 * 62 * height) / (tangent * viewSpan(width / height))
  const edge = 0.54 * Math.hypot(width, height)
  // Exponential magnification lets us coast through the outer disk and
  // accelerate as the last light reaches the corners of the viewport.
  const magnification = (edge / opening) ** (t * (0.76 + 0.24 * t))
  const radius = opening * magnification

  // Mostly dolly. As the eye approaches the outer shell, smoothly trade the
  // last few units of travel for focal length, even on ultrawide screens.
  const focal = (5 ** 4 + (tangent ** 4 - 5 ** 4) / magnification ** 4) ** 0.25
  return {
    radius,
    distance: Math.sqrt(4 ** 2 + focal * focal),
    zoom: (magnification * focal) / tangent,
  }
}

// Prevent one fast swipe or an anchor jump from skipping the entire shot.
// Small movements track the scroll closely. There's no inertial overshoot.
export function advance(current: number, target: number, seconds: number) {
  const remaining = target - current
  if (target === 1 && current >= 0.99) return 1
  if (Math.abs(remaining) < 0.0004) return target
  // Let the erosion read even on a single flick. The camera can move
  // faster once both silhouettes have joined the inner disk.
  const limit = 0.62 + 0.74 * Math.min(1, Math.max(0, (current - 0.26) / 0.18))
  const step = Math.min(Math.abs(remaining) * -Math.expm1(-19 * seconds), limit * seconds)
  return current + Math.sign(remaining) * step
}

// CSS limits the document to the top of the last viewport. Compare using
// fractional CSS pixels, allowing for the browser rounding the scroll range.
export function atProfile(scroll: number, origin: number) {
  return scroll >= origin - 1
}

// Keep the heading at its final coordinate from the first visible frame.
export function profileArrival(overrun: number, height: number, reduced: boolean) {
  if (reduced || overrun <= 0 || height <= 0) return null
  const visible = Math.min(1, overrun / height)
  return {
    frames: [{ opacity: 0 }, { opacity: 1 }],
    timing: { duration: 180 + 220 * visible, easing: 'cubic-bezier(.24,.15,.25,1)' },
  }
}
