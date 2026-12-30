import { ShaderMaterial, type Texture } from 'three'
import { erosionGLSL, type Breakup } from './erosion'
import type { DiskLight } from './studio'

const vertexShader = `
  uniform mat3 toDisk;
  uniform mat4 lens;
  varying vec3 point, eye, surface, local, across, up;
  varying float finish;
  void main() {
    mat3 basis = toDisk * mat3(modelMatrix);
    across = normalize(basis[0]);
    up = normalize(basis[1]);
    surface = normalize(basis * normal);
    point = toDisk * (modelMatrix * vec4(position,1.)).xyz;
    eye = toDisk * cameraPosition - point;
    local = position;
    #ifdef EMBLEM
      finish = max(normal.z,0.);
    #else
      finish = color.r;
    #endif
    gl_Position = projectionMatrix * viewMatrix * lens * modelMatrix * vec4(position,1.);
  }
`

const fragmentShader = `
  uniform sampler2D radiance, relief;
  uniform float markSize, descent, side;
  ${erosionGLSL}
  varying vec3 point, eye, surface, local, across, up;
  varying float finish;

  // Trace from the recessed face towards an emitting patch. Two heights
  // account for both the foot of the raised mark and its projecting edge.
  float visibility(vec2 uv, vec3 light, float incidence) {
    vec2 slope = vec2(dot(light,across),dot(light,up)) / max(.22,incidence);
    vec2 shift = .75 * .076 * slope;
    float base = textureLod(relief,uv+shift*.29,1.7).r;
    float top = textureLod(relief,uv+shift,2.5).r;
    return 1. - .92 * max(base,top);
  }

  // Trace the narrow reflection back to the rotating source. At grazing
  // angles, integrate a broader patch instead of flashing a single texel.
  float diskReflection(vec3 ray, float roughness) {
    if (point.y * ray.y >= 0. || abs(ray.y) < .001) return 0.;
    float distanceToPlane = -point.y / ray.y;
    vec3 hit = point + distanceToPlane*ray;
    float r = length(hit.xz);
    if (r < 4.6 || r > 20.) return 0.;
    float closest = clamp(-dot(point,ray),0.,distanceToPlane);
    float visible = smoothstep(3.8,4.2,length(point + closest*ray));
    float velocity = dot(vec3(hit.z,0.,-hit.x)/r,-ray)*sqrt(4./r);
    vec2 loc = vec2(atan(hit.z,hit.x)/6.2831853,(r-4.6)/15.4);
    float lod = log2(1.+roughness*distanceToPlane*3./max(.1,abs(ray.y)));
    float gas = textureLod(radiance,loc,lod).r;
    float edge = smoothstep(4.6,5.4,r) * (1.-smoothstep(16.,20.,r));
    return gas * visible * edge * exp2(1.72 * velocity) *
           smoothstep(.001,.14,abs(ray.y)) * smoothstep(.0,.65,distanceToPlane);
  }

  void main() {
    #ifdef EMBLEM
      float limit = releaseAt(local*markSize + vec3(0.,0.,.289),1.,side);
    #else
      float limit = releaseAt(local,0.,side);
    #endif
    if (descent >= limit) discard;
    vec3 n = normalize(surface);
    vec3 v = normalize(eye);
    vec2 uv = .5 + .75 * local.xy / markSize;
    #ifdef EMBLEM
      bool recessed = false;
      float rough = .038;
      // A very slight crown softens the moving reflection on the silver.
      n = normalize(n+.29*finish*(across*local.x + up*local.y));
    #else
      bool recessed = local.z > .28 && finish <= .049;
      float polish = smoothstep(.055,.38,finish);
      float rough = mix(.17,.016,polish);
    #endif
    vec3 reflection = reflect(-v,n);
    float diffuse = 0.;
    float specular = 0.;
    // Two staggered bands of extended emitters. Integrate over the hot
    // inner flow and the fainter outer disk on the camera side of the orbit.
    for (int i=0; i<32; i++) {
      bool inner = i<16;
      float s = (float(i) + (inner ? 0. : .5)) / 16.;
      float a = 6.2831853*s;
      float r = inner ? 6.2 : 12.7;
      vec3 radial = vec3(cos(a),0.,sin(a));
      vec3 d = r*radial - point;
      float d2 = max(.0001,dot(d,d));
      vec3 light = d * inversesqrt(d2);
      float incidence = dot(n,light);
      if (incidence <= 0.) continue;
      // Exclude rays intercepted by the central shadow. The finite patch
      // width gives a penumbra rather than a binary change in illumination.
      float impact = length(point+d*clamp(-dot(point,d)/d2,0.,1.));
      float visible = smoothstep(3.55,4.45,impact);
      if (recessed) visible *= visibility(uv,light,incidence);
      float gas = textureLod(radiance,vec2(s,(r-4.6)/15.4),2.).r;
      float velocity = dot(vec3(radial.z,0.,-radial.x),-light)*sqrt(4./r);
      float spread = inner ? 3. : 10.;
      float power = visible * incidence * gas * exp2(1.72 * velocity)
                    * (inner ? 8. : 13.) / (d2 + spread);
      // Broaden the specular lobe by the angular area of the emitter.
      float width = rough + .69 * spread / (d2 + spread);
      float gap = 1. - dot(reflection,light) + width;
      diffuse += power;
      specular += power * width / (gap*gap);
    }
    float mirror = diskReflection(reflection,rough);
    float fresnel = pow(1.-clamp(dot(n,v),0.,1.),5.);
    #ifdef EMBLEM
      float wall = (.035+.23*diffuse+.18*specular) * smoothstep(-.02,.06,local.z);
      float satin = .40 + .92*diffuse + .66*specular + 2.6*mirror;
      float energy = mix(wall,satin,finish) + .26*fresnel;
    #else
      float energy = .58 * finish * (.14 + .52*diffuse + (.13+1.32*polish)*specular
                            + (1. + 7.*polish)*mirror)
                   + (.025 + .35*polish)*fresnel;
      if (recessed) {
        float contact = textureLod(relief,uv,3.35).r;
        energy *= (1.-.78*contact)*.63;
      }
    #endif
    // Integrate a thin layer of the luminous midplane over the surface.
    // The shallow viewing angle lets the flow veil the low edge first.
    float radius = length(point.xz);
    float vel = dot(vec3(point.z,0.,-point.x)/radius,v)*sqrt(4./radius);
    vec2 loc = vec2(atan(point.z,point.x)/6.2831853,(radius-4.6)/15.4);
    float gas = textureLod(radiance,loc,0.).r * exp2(1.72*vel);
    float layer = exp(-2.25*abs(point.y));
    energy += gas * layer * (.20+.54*smoothstep(0.,.22,descent));
    energy += (.19+.42*smoothstep(.01,.18,descent))*(1.-smoothstep(0.,.013,limit-descent));
    float value = sqrt(energy/(1.+energy));
    // The exposure pass uses alpha to recover contrast through luminous gas.
    gl_FragColor = vec4(value);
  }
`

export function metalMaterial(light: DiskLight, breakup: Breakup, size: number, mask?: Texture) {
  return new ShaderMaterial({
    uniforms: {
      ...light.uniforms,
      ...breakup,
      markSize: { value: size },
      relief: { value: mask ?? null },
    },
    defines: mask ? {} : { EMBLEM: 1 },
    vertexColors: Boolean(mask),
    vertexShader,
    fragmentShader,
    toneMapped: false,
  })
}
