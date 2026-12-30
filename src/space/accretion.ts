import * as THREE from 'three'
import { diskGLSL } from './disk'

// Both images originate on the same XY ring. Each mesh covers one side
// of the lens. As the observer passes through the disk plane the two images
// exchange roles, keeping the far side visible even at grazing incidence.
const vertexShader = `
uniform float branch, descent;
varying vec2 gas;
varying float velocity;
varying float intensity;

void main() {
  vec3 centre = modelViewMatrix[3].xyz;
  float distanceToEye = max(length(centre), .001);
  vec3 eye = -centre / distanceToEye;
  mat3 basis = mat3(modelViewMatrix);
  vec3 axis = -normalize(basis[2]);
  float shadow = 4.0 * length(basis[0]);
  vec3 radial = normalize(basis * position);
  float radius = length(position) * .25;
  float mu = clamp(dot(radial, eye), -1.0, 1.0);
  float elevation = clamp(dot(axis, eye), -1.0, 1.0);
  float inclination = smoothstep(.0,.07,abs(elevation));
  bool winding = branch == 0.0;
  float side = winding ? (elevation < 0. ? -1. : 1.) : branch;
  float primary = smoothstep(-.085, .085, side * elevation);

  // Decompose each vertex relative to the instantaneous line of sight.
  // A finite thickness regularises the disk when viewed exactly edge-on.
  vec3 tangent = radial - eye * mu;
  float cos2 = max(.0001, 1.0 - elevation * elevation);
  float thickness = mix(.026, .061, smoothstep(.0, .9, -mu));
  float projected = side * sqrt(elevation*elevation + thickness*thickness*cos2);
  projected = mix(projected, elevation, smoothstep(.1, .65, mu) * (1.0 - smoothstep(0., .085, abs(elevation))));
  vec3 direction = tangent + (axis - eye*elevation) * (mu/cos2) * (elevation-projected);
  direction *= inversesqrt(max(dot(direction, direction), .000001));

  // Approximate the direct ray's impact parameter with the Beloborodov
  // bending relation. At the back of the ring, this lifts the disk above
  // the shadow. The higher-order image bunches up near the critical radius.
  float sin2 = max(0.0, 1.0 - mu*mu + thickness*thickness*mu*mu);
  float axial = distanceToEye - mu * radius * shadow;
  // Near-side gas passes us. Keep projected triangles in front of the eye
  // after their light has fallen to zero to avoid inverted wedges.
  float depth = max(axial, .5 * shadow);
  float focalDistance = sqrt(max(distanceToEye*distanceToEye-shadow*shadow, .01));
  float transverse = radius * sqrt(sin2) * focalDistance / depth;
  float direct = sqrt(transverse*transverse + .302*radius*(1.0-mu)*(1.0-mu));
  float indirect = 1.024 + (.055 + .237 * max(0.0, -mu)) * log(radius);
  float farSide = smoothstep(-.25, 0.0, -mu);
  float apparent = mix(direct, indirect, (1.0-primary)*farSide);

  // A third, time-delayed image of the same gas. Rays spending another
  // turn near the critical curve emerge in a narrow strip at the limb.
  if (winding) {
    float psi = acos(clamp(mu,-.9999,.9999));
    apparent = 1.0 + (.012 + .046 * log(radius)) * exp(-psi);
    depth = distanceToEye;
  } else {
    // Resolve the near edge lower in frame on approach so that the
    // foreground ribbon sweeps past the camera rather than covering it.
    float sweep = inclination * smoothstep(.36,.90,descent) * smoothstep(0.,.85,mu);
    apparent += .58 * sweep * exp(-.65 * apparent);
  }

  // Preserve the depth of the physical disk for occlusion. Correct the
  // transverse offset for perspective so the lensed image follows its sphere.
  vec3 bent = (direction * (shadow * apparent / focalDistance) - eye) * depth;
  gl_Position = projectionMatrix * vec4(bent, 1.0);

  gas = position.xy * .25;
  velocity = dot(cross(axis,radial), eye) / sqrt(radius);
  float echo = .52 * smoothstep(.08,.76,-mu) * smoothstep(.0,.32,cos2);
  intensity = mix(echo, 1.0, primary) * smoothstep(.501,1.1,axial/shadow);
  if (winding) intensity = .68 * inclination * smoothstep(.26,.64,descent);
}
`

const fragmentShader = `
uniform float time, descent;
varying vec2 gas;
varying float velocity;
varying float intensity;

${diskGLSL}

// Small, stationary grain in sensor space. It stays quiet while the disk flows.
float grain(uvec2 pixel) {
  uint v = (pixel.x + pixel.y*16807u) * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return float((v >> 22u) ^ v) * 2.32830643e-10;
}

void main() {
  float r = length(gas);
  float emission = diskEmission(gas, time);
  float beaming = exp2(1.72 * velocity);
  float dust = .81 + .38 * grain(uvec2(gl_FragCoord.xy));
  float heat = exp2(-3.0 * abs(r-1.31));
  float radiance = (emission + .16*heat*smoothstep(1.15,1.27,r)) * beaming * dust;
  float light = 1.0 - exp(-1.18 * radiance);
  // Keep thin filaments readable as the bright approaching side fills
  // the frame. Roll off the highlights more gently before scattering.
  light = mix(light, radiance / (.95 + radiance), smoothstep(.24,.74,descent));
  // The gas both emits light and absorbs light from objects behind it.
  float opacity = intensity * light * (1.0 - .26*smoothstep(1.8,3.,r));
  gl_FragColor = vec4(vec3(1.), opacity);
}
`

export function createDiskMaterial(image: 'direct' | 'secondary' | 'winding' = 'direct') {
  return new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      branch: { value: image === 'winding' ? 0 : image === 'secondary' ? -1 : 1 },
      descent: { value: 0 },
    },
    vertexShader,
    fragmentShader,
    side: THREE.DoubleSide,
    transparent: true,
    // Standard color blending. Preserve the unoccluded metal luminance
    // in the offscreen alpha channel while gas passes in front.
    blending: THREE.CustomBlending,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
    depthWrite: false,
    forceSinglePass: true,
    toneMapped: false,
  })
}
