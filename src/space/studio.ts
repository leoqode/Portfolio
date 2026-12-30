import * as THREE from 'three'
import { diskGLSL } from './disk'

// Evaluate the same rotating gas used by the visible disk, before perspective
// and lensing. The small polar map is shared by both objects, including the
// hidden side of the flow. A mip level integrates each emitter's footprint.
export function createDiskLight(orientation: THREE.Quaternion) {
  const map = new THREE.WebGLRenderTarget(128, 32, {
    depthBuffer: false,
    minFilter: THREE.LinearMipmapLinearFilter,
    generateMipmaps: true,
    wrapS: THREE.RepeatWrapping,
  })
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const flow = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, descent: { value: 0 } },
      depthWrite: false,
      depthTest: false,
      vertexShader: `
        varying vec2 coord;
        void main() {
          coord = uv;
          gl_Position = vec4(position.xy,0.,1.);
        }
      `,
      fragmentShader: `
        uniform float time, descent;
        varying vec2 coord;
        ${diskGLSL}
        void main() {
          float a = coord.x * 6.2831853;
          float r = mix(1.15,5.,coord.y);
          float gas = diskEmission(r * vec2(cos(a), sin(a)), time);
          float heat = exp2(-3.*abs(r-1.31)) * smoothstep(1.15,1.27,r);
          gl_FragColor = vec4(vec3(1.-exp(-1.18*(gas+.16*heat))),1.);
        }
      `,
    }),
  )
  flow.frustumCulled = false
  const toDisk = new THREE.Matrix3()
    .setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(orientation))
    .transpose()
  return {
    uniforms: {
      radiance: { value: map.texture },
      toDisk: { value: toDisk },
    },
    update(renderer: THREE.WebGLRenderer, time: number, descent: number) {
      flow.material.uniforms.time.value = time
      flow.material.uniforms.descent.value = descent
      const previous = renderer.getRenderTarget()
      renderer.setRenderTarget(map)
      renderer.render(flow, camera)
      renderer.setRenderTarget(previous)
    },
    dispose() {
      flow.material.dispose()
      flow.geometry.dispose()
      map.dispose()
    },
  }
}

export type DiskLight = ReturnType<typeof createDiskLight>
