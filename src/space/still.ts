// Fallback artwork shares the disk's 11° tilt. Clamp the radius rather than
// the two axes independently so both links stay on the disk as it narrows.
const slope = Math.tan((11 * Math.PI) / 180)

export function placeStill(
  github: HTMLAnchorElement,
  linkedin: HTMLAnchorElement,
  width: number,
  height: number,
  diameter: number,
) {
  const cx = width / 2
  const cy = height / 2
  const edge = 44 // Half a 52px target, plus room for the label and gutter.
  const x = Math.max(0, Math.min(Math.max(edge, diameter * 0.3), cx - edge, (cy - edge) / slope))
  const y = x * slope
  const position = (dx: number, dy: number) =>
    `translate(${Math.round(cx + dx)}px, ${Math.round(cy + dy)}px) translate(-50%, -50%)`
  github.style.transform = position(x, -y)
  linkedin.style.transform = position(-x, y)
}
