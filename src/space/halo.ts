import * as THREE from 'three'
import { gasMotionGLSL } from './disk.ts'

// The native grains and the metal fragments travel through the same lens.
export const dustProjectionGLSL = `
  ${gasMotionGLSL}
  vec4 projectDust(vec3 p, vec3 eye, float distanceToEye, float shadow) {
    vec3 delta = mat3(modelViewMatrix) * p;
    float r = length(delta);
    float mu = dot(delta, eye) / r;
    vec3 tangent = delta - r * mu * eye;
    float t2 = dot(tangent,tangent);
    float bend = .302 * r * shadow * (1. - mu) * (1. - mu);
    // Both tangent samples must stay finite as the eye passes a grain.
    // Grains on this near plane are fully extinguished below.
    float depth = max(.5*shadow, distanceToEye-r*mu);
    float focus2 = max(.01,distanceToEye*distanceToEye-shadow*shadow);
    float relative = focus2 / (depth * depth);
    float s = sqrt(relative / focus2 + bend / (max(.0001,t2) * focus2));
    // Follow the same near-side sweep as the foreground ribbon.
    float elevation = abs(dot(normalize(modelViewMatrix[1].xyz), eye));
    float sweep = smoothstep(.0,.07,elevation) * smoothstep(.36,.90,descent) * smoothstep(0.,.85,mu);
    float transverse = sqrt(max(.0001,t2));
    float apparent = s*transverse*sqrt(focus2)/shadow;
    s += .58*sweep*exp(-.65*apparent)*shadow/(sqrt(focus2)*transverse);
    return projectionMatrix * vec4((tangent*s-eye) * depth,1.);
  }

`

// A single point cloud carried by the gas, a few scale heights either side of
// its midplane. Neighbours in a plume drift apart at their own orbital rates.
export function createHalo() {
  let seed = 20391
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const points: number[] = []
  const grains: number[] = []
  for (let i = 0; i < 420; i++) {
    const center = 5.45 + random() ** 1.3 * 11.8
    const phase = random() * Math.PI * 2
    const lift = (random() < 0.5 ? -1 : 1) * (0.08 + random() ** 2 * 0.85)
    for (let j = 0; j < 21; j++) {
      const offset = random() - 0.5
      const angle = phase + offset * 0.75
      const radius = center + 0.4 * offset + 0.21 * (random() - random())
      const height = lift * (1 - offset) + 0.22 * (random() - random())
      points.push(radius * Math.cos(angle), height, radius * Math.sin(angle))
      grains.push(random(), random() ** 8)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  geometry.setAttribute('grain', new THREE.Float32BufferAttribute(grains, 2))
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 19)
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, pixelRatio: { value: 1 }, descent: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float time, pixelRatio, descent;
      attribute vec2 grain;
      varying float glow, trail, sizePx, widthPx;
      varying vec2 slope;

      ${dustProjectionGLSL}
      void main() {
        float r = length(position.xz);
        float freq = sourceSpeedAt(r);
        r *= inflow(descent);
        float phase = atan(position.z,position.x) - freq*time;
        float eddy = time * .56 + grain.x * 71.;
        float y = position.y + .055*sin(eddy) + .023*sin(eddy*2.74);
        vec3 radial = vec3(cos(phase),0.,sin(phase));
        vec3 p = (r+.035*sin(eddy*1.73))*radial + vec3(0.,y,0.);
        vec3 velocity = cross(vec3(0.,1.,0.),radial);
        float distanceToEye = length(modelViewMatrix[3].xyz);
        vec3 eye = -modelViewMatrix[3].xyz / distanceToEye;
        float scale = length(modelViewMatrix[0].xyz);
        vec4 current = projectDust(p,eye,distanceToEye,4.*scale);
        vec4 ahead = projectDust(p + .08*velocity,eye,distanceToEye,4.*scale);
        gl_Position = current;
        vec2 aspect = vec2(projectionMatrix[1][1]/projectionMatrix[0][0],-1.);
        vec2 screen = current.xy / max(.001,current.w) * aspect;
        vec2 d = ahead.xy / max(.001,ahead.w) * aspect - screen;
        // In the close image, compress radial motion into the limb. Keep
        // each grain's orbital direction, including on the receding side.
        float shadow = 4.*scale;
        float focus = sqrt(max(.01,distanceToEye*distanceToEye-shadow*shadow));
        float impact = length(screen)*focus/(projectionMatrix[1][1]*shadow);
        float sweep = smoothstep(.23,.87,descent);
        float limb = sweep*(1.-smoothstep(.0,.78,abs(impact-1.)));
        vec2 screenNormal = screen/max(.00001,length(screen));
        d -= .85*limb*screenNormal*dot(screenNormal,d);
        slope = d/max(.000001,length(d));
        float approach = dot(mat3(modelViewMatrix)*velocity,eye)/scale;
        float proximity = 1.-smoothstep(24.,65.,distanceToEye/scale);
        float taper = 1.-smoothstep(11.,17.8,r);
        float beam = exp2(1.8*approach*sqrt(4./r));
        glow = (.048 + .34*grain.y)*beam*taper*(.73 + .27*proximity);
        glow *= .89+.11*sin(eddy*1.6);
        glow *= smoothstep(2.01,4.8,current.w/scale);
        glow *= mix(1.,smoothstep(.78,1.05,impact),smoothstep(.44,.86,descent));
        widthPx = (.35+.21*grain.y+.16*proximity)*pixelRatio;
        trail = (1.1+1.6*proximity)*grain.y*grain.y*pixelRatio*sqrt(max(0.,1.-approach*approach));
        float smear = (.25*sweep+.75*limb)*(.5+9.*grain.y)*sqrt(max(0.,1.-approach*approach));
        trail += smear*pixelRatio;
        glow *= inversesqrt(1.+.48*smear);
        sizePx = 6. * widthPx + 2. * trail;
        gl_PointSize = sizePx;
      }
    `,
    fragmentShader: `
      uniform float descent;
      varying float glow, trail, sizePx, widthPx;
      varying vec2 slope;
      void main() {
        vec2 p = (gl_PointCoord-.5)*sizePx;
        vec2 d = (p-slope*clamp(dot(p,slope),-trail,trail)) / widthPx;
        float along = dot(p,slope)/(trail+widthPx);
        float taper = 1.-.86*smoothstep(.23,.87,descent)*smoothstep(.12,1.,abs(along));
        gl_FragColor = vec4(vec3(1.), glow*taper*exp(-.58*dot(d,d)));
      }
    `,
  })
  const halo = new THREE.Points(geometry, material)
  halo.onBeforeRender = (renderer) => {
    material.uniforms.pixelRatio.value = renderer.getPixelRatio()
  }
  return halo
}
