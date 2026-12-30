import { turnsPerUnit } from './orbit.ts'

export const gasMotionGLSL = `
  float sourceSpeedAt(float radius) {
    return ${(Math.PI * 2 * turnsPerUnit).toFixed(9)} * pow(4. / radius, 1.5);
  }
  float inflow(float descent) {
    return exp(-.145 * smoothstep(.035,.65,descent));
  }
`

export const diskGLSL = `
precision highp int;

// The two neighboring rings move at their own Keplerian speeds. Interpolating
// between them keeps filaments intact even after many minutes of rotation.
float diskFlow(float logR, float azimuth, float turns, float frequency,
               uint cells, vec2 footprint) {
  float pixel = max(frequency * footprint.x, float(cells) * footprint.y);
  if (pixel >= 1.6) return 0.0;

  float layer = logR * frequency;
  vec2 rings = floor(layer) + vec2(0.0, 1.0);
  vec2 speed = exp2((-2.16404 / frequency) * rings);
  vec2 orbit = fract(azimuth - turns * speed) * float(cells);

  // Wrap the angular lattice at one turn. All ring sizes are powers of two.
  uvec2 k = uvec2(orbit);
  uvec4 h = uvec4(k, (k + 1u) & (cells - 1u));
  h += uvec4(rings.xyxy) * 257u + cells * 65537u;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  vec4 samples = vec4(h) * 4.656612873e-10 - 1.0;

  vec3 f = fract(vec3(orbit, layer));
  f = f * f * (3.0 - 2.0 * f);
  vec2 gas = mix(samples.xy, samples.zw, f.xy);
  return mix(gas.x, gas.y, f.z) * (1.0 - smoothstep(0.35, 1.6, pixel));
}

// Filter the radial and angular axes independently. Use direction derivatives
// for the angular footprint so atan's wrap seam doesn't appear in the disk.
float diskEmission(vec2 p, float t, float radialWidth) {
  float r = length(p);
  vec2 footprint = vec2(radialWidth, length(fwidth(p / max(r,0.001))) * 0.22);
  if (r <= 1.15 || r >= 5.0) return 0.0;
  // Trace each grain back to its source radius in the rotating flow.
  // The luminous rim and heat falloff stay at the physical radius.
  float logRadius = log(r);
  float fall = smoothstep(.035,.65,descent);
  float x = logRadius + .145 * fall;
  float angle = atan(p.y, p.x) * 0.159154943;
  float turns = -${turnsPerUnit} * t;

  // Bend the small-scale flow with the larger eddies. A little radial drift
  // in the angular phase trails the wisps behind the faster inner rings.
  float cloud = diskFlow(x, angle + 0.24*x, turns, 5.3, 8u, footprint);
  float y = x + 0.026 * cloud;
  float stream = diskFlow(y, angle + 0.14*y, turns, 12.7, 16u, footprint);
  float z = y + 0.015 * stream + fall * (.018 * cloud + .007 * stream);
  // Fine-scale turbulence advects more slowly than the broad flow to
  // preserve temporal detail in the strongly magnified image.
  float curl = diskFlow(z, angle + 0.0014*stream, turns*0.04, 8.9, 512u, footprint);
  float w = z + 0.008 * curl;
  float strand = diskFlow(w, angle + 0.15*z, turns, 33.8, 32u, footprint);
  float thread = diskFlow(w+0.006*strand, angle + 0.064*z, turns, 81.3, 64u, footprint);
  float granule = diskFlow(w, angle + 0.00036*strand, turns*0.012, 49.5, 2048u, footprint);
  float dust = diskFlow(w + 0.005*granule, angle + 0.00017*granule, turns*0.003, 75.0, 8192u, footprint);

  float density = 0.81*cloud + 0.96*stream + 0.84*strand + 1.05*thread
                + 0.62*curl + 0.65*granule + 0.8*dust;
  density += smoothstep(.24,.72,descent) * (.32*thread + .22*granule - .19*cloud);
  float rim = smoothstep(1.15, 1.32, r) * (1.0 - smoothstep(3.25, 5.0, r));
  return rim * exp2(density - 0.17 - 2.64 * (logRadius - 0.3365));
}

float diskEmission(vec2 p, float t) {
  return diskEmission(p, t, fwidth(log(max(length(p), 0.001))));
}
`
