import * as THREE from 'three'

// The primary and the curved secondary image must sample the same sky.
// Store a perpendicular radius and an angular speed once per star, then
// evaluate the orbit analytically so there is no looping texture or reset.
const stellarMotion = `
  attribute vec4 orbit;
  uniform float time;
  vec3 skyPosition() {
    float angle = orbit.w * time;
    return position*cos(angle) + orbit.xyz*sin(angle);
  }
`

// The camera actually passes the near stars. Farther out, an inclined,
// uneven belt of stars breaks up the otherwise isotropic sky.
export function createDeepField() {
  const count = 32_000
  const positions = new Float32Array(count * 3)
  const power = new Float32Array(count)
  let seed = 251977
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  for (let i = 0; i < count; i++) {
    const near = i < 7_500
    const belt = i >= 19_000
    const theta = 2 * Math.PI * random()
    const r = near ? (i < 840 ? 7 + 18 * random() : 24 + 56 * random()) : 100 + 130 * random()
    let y = 2 * random() - 1
    let magnitude = 0.08 + 0.92 * random() ** 5
    if (belt) {
      // A warped midplane with broad knots and a narrow obscuring seam.
      const wave = Math.sin(7 * theta) + 0.48 * Math.sin(17 * theta)
      const spread = (random() + random() + random() - 1.5) * (0.16 + 0.046 * wave)
      y = -0.31 * Math.cos(theta) + 0.08 * Math.sin(theta * 2) + spread
      magnitude *= (0.38 + 0.16 * wave) * (0.3 + 0.7 * Math.min(1, Math.abs(spread) * 35))
    } else if (near) {
      if (random() < 0.5) y *= 0.38
      magnitude *= 0.76
    }
    const ring = r * Math.sqrt(1 - y * y)
    positions[3 * i] = ring * Math.cos(theta)
    positions[3 * i + 1] = r * y
    positions[3 * i + 2] = ring * Math.sin(theta)
    power[i] = magnitude
  }

  // Generate the orbital planes separately so the initial sky is unchanged.
  // The distant band shares a plane, with more variation closer to the hole.
  const orbits = new Float32Array(4 * count)
  const axis = new THREE.Vector3()
  const origin = new THREE.Vector3()
  const tangent = new THREE.Vector3()
  for (let i = 0; i < count; i++) {
    origin.fromArray(positions, i * 3)
    const distance = origin.length()
    const scatter = i >= 19_000 ? 0.055 : i < 7_500 ? 0.74 : 0.38
    axis.set(0.31 + scatter * (random() - random()), 1, scatter * (random() - random()))
    tangent
      .crossVectors(axis, origin)
      .setLength(distance)
      .toArray(orbits, i * 4)
    orbits[4 * i + 3] = 0.00225 * (115 / distance) ** 1.5
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('orbit', new THREE.BufferAttribute(orbits, 4))
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('power', new THREE.BufferAttribute(power, 1))
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      pixelRatio: { value: 1 },
      center: { value: new THREE.Vector3() },
      radius: { value: 4 },
      descent: { value: 0 },
      velocity: { value: 0 },
      exposure: { value: 0 },
      zoomExposure: { value: 0 },
      focalLength: { value: 640 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      attribute float power;
      uniform vec3 center;
      uniform float radius, pixelRatio, exposure, focalLength, descent, zoomExposure;
      ${stellarMotion}
      varying vec2 direction;
      varying float luminous, flare, sigma, span, trail, shear;

      // Resolve the outer image of a background star as we approach.
      // The lens equation uses the shadow radius as the unit of impact.
      float magnification(float angle, float z, float depth, float strength) {
        float behind = max(0., 1. - z / depth);
        float b = angle * z / max(radius,.01);
        float wide = 1.9 * behind / (.45 + b*b);
        if (strength == 0.) return 1. + wide;
        float einstein2 = .77 * behind * z / max(radius,.01);
        float outerScale = .5 * (sqrt(1. + 4. * einstein2 / (.0064 + b*b)) - 1.);
        return 1. + mix(wide, outerScale, strength);
      }

      void main() {
        vec4 p = modelViewMatrix * vec4(skyPosition(), 1.);
        vec3 lens = (viewMatrix * vec4(center, 1.)).xyz;
        float depth = max(1., -p.z);
        float z = max(1., -lens.z);
        vec2 delta = p.xy / depth - lens.xy / z;
        float d = length(delta);
        vec2 b = delta * z / max(radius, .01);
        float strength = .10 + .90*smoothstep(.04,.61,descent);
        float lensScale = magnification(d,z,depth,strength);
        p.xy += depth * delta * (lensScale - 1.);
        gl_Position = projectionMatrix * p;

        float nearWeight = 1. - smoothstep(7., 100., depth);
        float energy = power * (.84 + .48 * nearWeight);
        flare = smoothstep(.63, .93, energy);
        // A small, asynchronous change in exposure. The strongest variation
        // comes from alignment with the lens, especially in its outer image.
        float scintillation = sin(time*(.75+.59*power)+position.y)
                           + .43*sin(time*2.37+position.x);
        float gain = min(1.36, sqrt(lensScale));
        luminous = mix(.42,1.,smoothstep(.04,.46,energy)) * energy
                 * (.97 + .082*scintillation) * gain * smoothstep(2., 8., depth);
        // Fade nearby foreground specks over the dark horizon.
        luminous *= mix(smoothstep(.88,1.38,length(b)), 1., smoothstep(z,z+8.,depth));
        sigma = (.43 + .34*energy + .33*nearWeight*energy) * pixelRatio;
        // Aligned stars spread tangentially. Measure radial motion at both
        // ends of the shutter interval, including optical zoom and bending.
        shear = 1. + min(2.5, (.34+.29*strength) * (lensScale - 1.));
        float shift = 0.;
        if (abs(exposure) + abs(zoomExposure) > .00001) {
          float priorDepth = max(1.,depth + exposure);
          float priorAngle = d * depth / priorDepth;
          float priorScale = magnification(priorAngle,max(1.,z+exposure),priorDepth,strength);
          shift = focalLength * (d*lensScale - priorAngle*priorScale*(1.-zoomExposure));
        }
        direction = delta * vec2(1.,-1.) / max(.0001,d) * (shift < 0. ? -1. : 1.);
        trail = min(13.*pixelRatio, abs(shift));
        span = min(64., max(7. * sigma * shear, (6. + 11.*flare) * pixelRatio) + trail * 2.);
        gl_PointSize = span;
      }
    `,
    fragmentShader: `
      varying vec2 direction;
      varying float luminous, flare, sigma, span, trail, shear;
      void main() {
        vec2 p = (gl_PointCoord - .5) * span;
        float along = dot(p,direction);
        vec2 d = (p - direction * clamp(along, -trail, trail)) / sigma;
        vec2 tangent = vec2(-direction.y,direction.x);
        d -= tangent * dot(d,tangent) * (1.-1./shear);
        float r2 = dot(d,d);
        float core = exp(-.5*r2);
        float halo = .095*exp(-.074*r2);
        float rays = exp(-2.9*min(abs(d.x),abs(d.y)) - .026*r2);
        float shutter = .2 + 1.05*smoothstep(-trail-.01,trail+.01,along);
        float taper = mix(1.,shutter,smoothstep(.4,4.,trail));
        float alpha = luminous * taper * (core + halo + .38*flare*rays) / sqrt(1.+trail*.24);
        gl_FragColor = vec4(vec3(1.),alpha);
      }
    `,
  })

  const stars = new THREE.Points(geometry, material)
  const size = new THREE.Vector2()
  let lastTime = 0,
    lastScale = 0
  stars.onBeforeRender = (renderer, _scene, camera) => {
    const u = material.uniforms
    u.pixelRatio.value = renderer.getPixelRatio()
    const scale = camera.projectionMatrix.elements[5]
    u.focalLength.value = 0.5 * renderer.getDrawingBufferSize(size).y * scale
    const dt = u.time.value - lastTime
    if (dt > 0 && lastScale && u.descent.value > 0) {
      const velocity = THREE.MathUtils.clamp(u.velocity.value, -150, 150)
      const zoom = THREE.MathUtils.clamp((1 - lastScale / scale) / dt, -8, 8)
      u.exposure.value = THREE.MathUtils.damp(u.exposure.value, velocity / 105, 24, dt)
      u.zoomExposure.value = THREE.MathUtils.damp(u.zoomExposure.value, zoom / 105, 24, dt)
    } else {
      u.exposure.value = u.zoomExposure.value = 0
    }
    lastTime = u.time.value
    lastScale = scale
  }
  return stars
}

// The faint, reversed image of the same sky. Only a small cone behind the
// hole contributes. Each point is resolved into a curved sliver of light.
export function createStarArcs(stars: ReturnType<typeof createDeepField>) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      descent: { value: 0 },
      radiusPx: { value: 1 },
      time: stars.material.uniforms.time,
      pixelRatio: { value: 1 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexShader: `
      uniform float descent, pixelRatio;
      ${stellarMotion}
      attribute float power;
      varying vec2 normal2;
      varying float energy, span, widthPx, arcLength;

      void main() {
        vec4 p = modelViewMatrix * vec4(skyPosition(), 1.);
        float z = -modelViewMatrix[3].z;
        float behind = -p.z - z;
        float offset = length(p.xy);
        if (behind < 35. || offset > behind * 1.4 || power < .28) {
          gl_Position = vec4(2.,2.,2.,1.);
          gl_PointSize = 1.;
          return;
        }

        float psi = atan(offset,behind);
        float fall = smoothstep(.34,.94,descent);
        float gap = (.024+.19*exp(-3.4*psi)) * (1.-.42*fall);
        // The closer a ray comes to the limb, the longer it winds around it.
        float turn = .19 * fall * log(.24/gap);
        vec2 n = mat2(cos(turn),sin(turn),-sin(turn),cos(turn)) * (-p.xy/max(.00001,offset));
        p.xy = n * (-p.z) * 4. * (1.+gap) / sqrt(z*z-16.);
        gl_Position = projectionMatrix * p;
        normal2 = n * vec2(1.,-1.);
        float magnitude = smoothstep(.28,.98,power);
        energy = .47 * magnitude * (1.-smoothstep(.32,.95,psi)) * smoothstep(.34,.64,descent);
        widthPx = (.37+.30*magnitude)*pixelRatio;
        arcLength = (1.+fall*(1.+7.*magnitude))*pixelRatio * (1.-.58*psi);
        span = 2.*arcLength + 6.*widthPx;
        gl_PointSize = span;
      }
    `,
    fragmentShader: `
      uniform float radiusPx;
      varying vec2 normal2;
      varying float energy, span, widthPx, arcLength;
      void main() {
        vec2 p = (gl_PointCoord-.5)*span;
        float along = dot(p,vec2(-normal2.y,normal2.x));
        float d = (dot(p,normal2) + .5*along*along/radiusPx)/widthPx;
        float arc = along/arcLength;
        float light = exp(-.64*d*d-2.5*arc*arc) * (1.+.74*arc);
        gl_FragColor = vec4(vec3(1.),energy * max(light,0.));
      }
    `,
  })
  return new THREE.Points(stars.geometry, material)
}
