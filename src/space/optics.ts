import * as THREE from 'three'

// Scatter a small portion of the light actually emitted by the disk. Using
// the mip pyramid keeps the halo attached to the gas at every camera angle.
export function createOptics(renderer: THREE.WebGLRenderer) {
  const source = new THREE.WebGLRenderTarget(1, 1, {
    minFilter: THREE.LinearMipmapLinearFilter,
    generateMipmaps: true,
    samples: 2,
  })
  const view = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const copy = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: {
        plate: { value: source.texture },
        level: { value: 1 },
        descent: { value: 0 },
        scale: { value: new THREE.Vector2() },
      },
      depthWrite: false,
      depthTest: false,
      vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy,0.,1.);
      }`,
      fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D plate;
      uniform float level, descent;
      uniform vec2 scale;
      float glow(float lod) {
        vec2 t = vec2(exp2(lod) * .52) / vec2(textureSize(plate,0));
        return .25 * (
          textureLod(plate, vUv+t, lod).r +
          textureLod(plate, vUv-t, lod).r +
          textureLod(plate, vUv+vec2(t.x,-t.y), lod).r +
          textureLod(plate, vUv+vec2(-t.x,t.y), lod).r);
      }
      void main() {
        // Retain a translucent layer of foreground gas over each relief.
        // The rest of the sky has alpha one and passes through unchanged.
        vec4 raw = textureLod(plate,vUv,0.);
        float flux = min(raw.r, mix(raw.a,raw.r,.55+.45*smoothstep(.04,.24,descent)));
        float haze = glow(level)*.13 + glow(level+1.8)*.23 + glow(level+3.25)*.23;
        float throughput = 1.;
        if (descent > .25) {
          // Scatter a little light along the apparent orbit. The offset
          // follows the projected radius, including in a portrait viewport.
          vec2 p = (vUv - .5) * scale;
          float r = length(p);
          float sweep = smoothstep(.25,.8,descent);
          vec2 arc = vec2(-p.y,p.x) * (.03 * sweep) / scale;
          float light = textureLod(plate, vUv + arc, level-1.).r
                      + textureLod(plate, vUv + arc*2.6, level).r
                      + textureLod(plate, vUv - arc*.65, level-1.).r;
          haze += .078 * sweep * light * exp(-1.8*abs(r-1.));
          // The capture cone opens from the center, clearing the very last
          // light from the gas, the sensor bloom and any foreground stars.
          float capture = smoothstep(.55,1.,descent);
          throughput = mix(1.,smoothstep(capture-.16,capture+.08,r),capture);
          throughput *= 1. - smoothstep(.91,1.,descent);
        }
        haze *= mix(.42,1.,raw.a);
        float value = throughput * (1. - (1. - flux) * exp(-1.12*haze));
        gl_FragColor = vec4(vec3(value),1.);
      }`,
    }),
  )
  copy.frustumCulled = false
  const size = new THREE.Vector2()
  return {
    render(
      scene: THREE.Scene,
      camera: THREE.PerspectiveCamera,
      shadowRadius: number,
      descent: number,
    ) {
      renderer.getDrawingBufferSize(size)
      source.setSize(size.x, size.y)
      const pixels = shadowRadius * renderer.getPixelRatio()
      copy.material.uniforms.descent.value = descent
      copy.material.uniforms.scale.value.copy(size).divideScalar(pixels)
      copy.material.uniforms.level.value = Math.max(1, Math.log2(pixels) - 4.1)
      renderer.setRenderTarget(source)
      renderer.render(scene, camera)
      renderer.setRenderTarget(null)
      renderer.render(copy, view)
    },
    dispose() {
      source.dispose()
      copy.material.dispose()
      copy.geometry.dispose()
    },
  }
}
