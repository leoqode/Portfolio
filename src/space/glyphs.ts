import { ExtrudeGeometry, Vector3 } from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'

// Inner silhouettes from Simple Icons v12.4.0, with the surrounding plates
// removed and the GitHub silhouette closed at its base.
// https://github.com/simple-icons/simple-icons/tree/12.4.0/icons
const marks = {
  github: `M9.025 23.105c0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61
    C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729
    1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998
    .108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93
    0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176
    0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405
    1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23
    .645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22
    0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22
    0 1.606-.015 2.896-.015 3.286 Q12 23.88 9.025 23.105 Z`,
  linkedin: `M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037
    -1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046
    c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z
    M5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063
    1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065z
    M7.119 20.452H3.555V9h3.564v11.452z`,
}

// One solid per emblem, including the bevel and shadowed side walls.
export function createGlyph(name: keyof typeof marks) {
  const relief = 0.076
  const svg = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg"><path d="${marks[name]}"/></svg>`,
  )
  const geometry = new ExtrudeGeometry(
    svg.paths.flatMap((path) => path.toShapes()),
    {
      curveSegments: 8,
      steps: 1,
      depth: 0.94,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelThickness: 0.2,
      // Keep the fine raised tail distinct from the body.
      bevelSize: name === 'github' ? 0.12 : 0.19,
    },
  )
  // Rotate instead of reflecting the SVG Y axis to preserve face winding.
  geometry.rotateX(Math.PI)
  geometry.center()
  const size = geometry.boundingBox?.getSize(new Vector3())
  if (size) {
    const scale = 1 / Math.max(size.x, size.y)
    geometry.scale(scale, scale, relief / size.z)
    geometry.translate(0, 0, relief / 2)
  }
  return geometry
}
