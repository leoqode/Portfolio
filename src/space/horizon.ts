import { AdditiveBlending, BackSide, ShaderMaterial } from 'three'

// Both spheres share a center and scale. Measure radii in the same units as
// the accretion disk, even when the group is scaled or moved off axis.
const vertexShader = `
  varying vec3 vEyePosition;
  varying vec3 vCenter;
  varying vec3 vAxis;

  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    float shadowRadius = 4.0 * length(modelViewMatrix[0].xyz);
    vEyePosition = eye.xyz;
    vCenter = modelViewMatrix[3].xyz / shadowRadius;
    vAxis = normalize(modelViewMatrix[1].xyz);
    gl_Position = projectionMatrix * eye;
  }
`

const limb = `
  uniform float descent, time;
  varying vec3 vEyePosition;
  varying vec3 vCenter;
  varying vec3 vAxis;

  float photonLight(float halo) {
    // Impact parameter b is exactly 1 on the perspective silhouette.
    // On the inner sphere, 1 - b² is the squared view-normal cosine.
    vec3 ray = normalize(vEyePosition);
    vec3 impact = cross(ray, vCenter);
    float b = length(impact);
    float gap = abs(b - 1.0);
    float pixel = length(vec2(dFdx(b), dFdy(b)));
    float resolved = smoothstep(0.24, 0.72, descent);
    float width = max(mix(0.0035, 0.0014, resolved), 0.58 * pixel);
    float core = 0.48 * exp2(-pow(gap / width, 2.0));
    float scatter = 0.14 * exp2(-gap * 68.0);
    float bloom = halo * exp2(-gap * 12.0);
    // Dim the receding limb. The asymmetry vanishes in a face-on view.
    float beam = 1.0 - 0.37 * dot(impact, vAxis);
    if (resolved > 0.0 && gap < 0.16) {
      // Use the projected disk axis on both shells. The coordinate is
      // continuous around the rim, even where the two meshes meet.
      vec2 p = vec2(dot(impact, vAxis), dot(cross(impact, normalize(vCenter)), vAxis));
      float eddy = sin(dot(p, vec2(3.7, 2.1)) - time * 0.13);
      float strand = sin(dot(p, vec2(-8.3, 12.4)) + eddy * 2.1 + time * 0.21);
      float light = smoothstep(-0.7, 0.9, 0.68 * eddy + 0.32 * strand);
      float detail = resolved * (1.0 - smoothstep(0.05, 0.16, gap));
      core *= mix(1.0, 0.4 + 0.86 * light, detail);
      scatter *= mix(1.0, 0.26 + 1.12 * light * light, detail);
    }
    return beam * (core + scatter + bloom);
  }
`

export function createHorizonMaterial() {
  return new ShaderMaterial({
    uniforms: { time: { value: 0 }, descent: { value: 0 } },
    vertexShader,
    fragmentShader: `
      ${limb}
      void main() {
        gl_FragColor = vec4(vec3(photonLight(0.025)), 1.0);
      }
    `,
    toneMapped: false,
  })
}

export function createCoronaMaterial() {
  // Render the back of a 5.6-unit shell. The opaque horizon's depth masks
  // its center, so even a foreground disk keeps its own highlights.
  return new ShaderMaterial({
    uniforms: { time: { value: 0 }, descent: { value: 0 } },
    vertexShader,
    fragmentShader: `
      ${limb}
      void main() {
        gl_FragColor = vec4(vec3(1.0), photonLight(0.09));
      }
    `,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  })
}
