import { Matrix4 } from 'three'

export function createBreakup(side: number) {
  return {
    lens: { value: new Matrix4() },
    descent: { value: 0 },
    side: { value: side },
  }
}

export type Breakup = ReturnType<typeof createBreakup>

// Both shaders evaluate the same strips of material in body coordinates.
// Each particle is released where and when the solid under it breaks away.
export const erosionGLSL = `
  float releaseAt(vec3 p, float silver, float side) {
    vec2 w = vec2(.91 * side, .415);
    float u = dot(p.xy,w);
    float v = dot(p.xy,vec2(-w.y,w.x));
    float lane = floor(24.*v + 2.1*sin(3.*u + 5.*v) + .53*sin(12.*u-7.*v));
    float h = fract((lane+47.3+11.53*side)*.1031);
    h = fract(h*(h+33.33)*(h+h));
    float cut = clamp(.5-.28*u+.43*(h-.5)+.084*sin(19.*v+7.*u)+.08*p.z,0.,1.);
    // The outer shoulder is already fraying at rest. Leave the raised
    // glyph intact until the first pieces of its backing have streamed off.
    float edge = smoothstep(.91,1.25,length(p.xy))*(1.-silver);
    return .015 + .255*cut + .079*silver - edge*(.046+.168*h);
  }
`
