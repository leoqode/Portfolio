import * as THREE from 'three'
import { type Breakup, erosionGLSL } from './erosion'
import { sampleSurface } from './fragments'
import { dustProjectionGLSL } from './halo'
import type { DiskLight } from './studio'

const vertexShader = `
  uniform mat4 body, lens;
  uniform float descent, side, time, pixelRatio, sourceSpeed;
  uniform sampler2D radiance;
  attribute vec4 grain;
  attribute float silver;
  varying vec2 slope;
  varying float luminosity, opacity, widthPx, trail, sizePx;
  ${erosionGLSL}
  ${dustProjectionGLSL}
  void main() {
    float threshold = releaseAt(position,silver,side);
    float age = descent - threshold;
    // A sparse skin of fine grains is swept off the metal before it ruptures.
    float loose = (1.-silver) * smoothstep(.975,1.22,length(position.xy)) * (1.-smoothstep(.11,.37,grain.z));
    age = max(age, loose*(.06+.17*grain.y+.41*descent)-.16*(1.-loose));
    if (age < -.004 || descent >= .79) {
      gl_Position = vec4(2.,2.,2.,1.);
      gl_PointSize = 1.;
      return;
    }
    vec3 seed = (body*vec4(position,1.)).xyz;
    vec4 origin = projectionMatrix * viewMatrix * lens * modelMatrix * vec4(seed,1.);
    vec3 face = normalize(mat3(body)*normal);
    float distanceToEye = length(modelViewMatrix[3].xyz);
    vec3 eye = -modelViewMatrix[3].xyz / distanceToEye;
    float shear = smoothstep(0.,.25,age);
    float free = smoothstep(0.,.097,age);
    float settle = smoothstep(0.,.123,age);
    float noise = grain.y-.5;
    // Inner fragments fall ahead of the outer edge. Evolve in polar
    // coordinates so even long streams follow the gas around the shadow.
    float sourceR = length(seed.xz);
    float flow = max(0.,age)*smoothstep(.0,.048,age);
    float lane = floor(19.*sourceR + grain.y*3.);
    float filament = sin(73.64*lane);
    float r = mix(sourceR, max(4.85, .85*sourceR + .33 + filament*.95 + noise*.78),shear);
    float omega = sourceSpeedAt(r/inflow(descent));
    // A steady supply of grains crosses the stream at its own annular
    // speed even when the scroll stops. Hide both ends of the cycle.
    float life = fract(grain.z+grain.y*.371+time/5.);
    float drift = 5.*(life-.5)*(omega-sourceSpeed);
    float turn = omega*(flow*(24.+18.*noise)+settle*4.2*(grain.z-.5));
    float phase = atan(seed.z,seed.x) - turn - settle*drift;
    float eddy = 14.*sourceR + 2.8*grain.z + time*.61;
    phase += shear*.026*sin(eddy);
    float height = mix(seed.y, (.05+.25*grain.z)*sin(eddy+grain.y*4.),settle);
    vec3 radial = vec3(cos(phase),0.,sin(phase));
    vec3 velocity = vec3(radial.z,0.,-radial.x);
    vec3 p = radial*(r+.072*shear*cos(eddy))+vec3(0.,height,0.);
    vec4 current = projectDust(p,eye,distanceToEye,4.);
    vec4 ahead = projectDust(p+.085*velocity,eye,distanceToEye,4.);
    gl_Position = mix(origin,current,free);
    vec2 d = (ahead.xy/ahead.w-current.xy/current.w) * vec2(projectionMatrix[1][1]/projectionMatrix[0][0],-1.);
    slope = d / max(.000001,length(d));

    // Sample the same moving emission map as the intact metal.
    float heat = textureLod(radiance,vec2(phase/6.2831853,(r-4.6)/15.4),1.).r;
    float beam = exp2(1.72*dot(mat3(modelViewMatrix)*velocity,eye)*sqrt(4./max(r,4.)));
    float glint = pow(grain.x,7.);
    float surface = smoothstep(-.36,.34,dot(mat3(modelViewMatrix)*face,eye));
    float fade = 1.-smoothstep(.37+.17*grain.z,.78,descent);
    float ignition = smoothstep(-.004,.006,age);
    luminosity = mix(.31+.48*sqrt(grain.w),.47+.44*heat,free)+.27*glint;
    luminosity *= mix(1.,clamp(.46+.48*beam,.62,1.4),free);
    float light = (.3+.6*grain.x)*mix(.78,1.,silver);
    opacity = mix(light*mix(.27,1.,surface),.16+.34*glint,free);
    opacity *= ignition * fade * smoothstep(2.01,4.8,current.w);
    opacity *= (1.-.49*shear) * smoothstep(0.,.075,min(life,1.-life));
    widthPx = (.34+.16*grain.y+.13*glint)*pixelRatio;
    float projected = length(cross(mat3(modelViewMatrix)*velocity,eye));
    trail = (.13+free*(.54+3.3*glint)*projected)*pixelRatio;
    sizePx = min(19.,6.*widthPx+2.*trail);
    gl_PointSize = sizePx;
  }
`
const fragmentShader = `
  varying vec2 slope;
  varying float luminosity, opacity, widthPx, trail, sizePx;
  void main() {
    vec2 p = (gl_PointCoord-.5)*sizePx;
    float along = dot(p,slope);
    vec2 d = (p-slope*clamp(along,-trail,trail))/widthPx;
    float taper = 1.-.87*smoothstep(.06,1.,abs(along)/(trail+widthPx));
    gl_FragColor = vec4(vec3(luminosity), opacity*taper*exp(-.65*dot(d,d)));
  }
`

export function createDebris(
  model: THREE.Group,
  casing: THREE.BufferGeometry,
  relief: THREE.BufferGeometry,
  size: number,
  breakup: Breakup,
  light: DiskLight,
) {
  let seed = breakup.side.value === 1 ? 9751 : 11351
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const shell = sampleSurface(casing, 6100, seed)
  const mark = sampleSurface(relief, 3800, seed + 1)
  const count = shell.tones.length + mark.tones.length
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const grains = new Float32Array(count * 4)
  const silver = new Float32Array(count)
  positions.set(shell.positions)
  normals.set(shell.normals)
  normals.set(mark.normals, shell.normals.length)
  for (let i = 0; i < count; i++) {
    const j = i - shell.tones.length
    if (j >= 0) {
      silver[i] = 1
      positions[3 * i] = mark.positions[3 * j] * size
      positions[3 * i + 1] = mark.positions[3 * j + 1] * size
      positions[3 * i + 2] = mark.positions[3 * j + 2] * size + 0.289
    }
    grains.set([random(), random(), random(), j < 0 ? shell.tones[i] : 1], i * 4)
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
  geometry.setAttribute('grain', new THREE.BufferAttribute(grains, 4))
  geometry.setAttribute('silver', new THREE.BufferAttribute(silver, 1))
  const material = new THREE.ShaderMaterial({
    uniforms: {
      ...breakup,
      radiance: light.uniforms.radiance,
      body: { value: model.matrix },
      sourceSpeed: { value: 0 },
      time: { value: 0 },
      pixelRatio: { value: 1 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  })
  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  points.renderOrder = -1
  return points
}
