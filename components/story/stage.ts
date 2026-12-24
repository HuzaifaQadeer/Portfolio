import * as THREE from 'three'
import { AGENTS, COLS, COUNT, ROWS, agents, battle, screen, script, voice } from './formations'

/** What the page tells the stage: how far the story is (0 to 4) and where the pointer is. */
export type StageInput = { progress: number; pointerX: number; pointerY: number }

const vertex = /* glsl */ `
attribute vec4 s0; attribute vec4 s1; attribute vec4 s2; attribute vec4 s3; attribute vec4 s4;
attribute vec4 toneA; attribute float seed; attribute vec2 cell;
uniform float uProgress; uniform float uTime; uniform sampler2D uFilm; uniform vec3 uPalette[20];
varying vec3 vColor; varying vec3 vNormal; varying float vFlat;

vec4 at(int k) { return k == 0 ? s0 : k == 1 ? s1 : k == 2 ? s2 : k == 3 ? s3 : s4; }
vec3 tone(int k) {
  float t = k == 0 ? toneA.x : k == 1 ? toneA.y : k == 2 ? toneA.z : toneA.w;
  vec3 c = uPalette[min(k, 3) * 5 + int(t + .5)];
  if (k == 4) c = pow(textureLod(uFilm, cell, 0.).rgb, vec3(2.2)); // a film frame arrives in display values
  return c;
}
vec3 stretch(int k, float size) {
  if (k == 1) return vec3(size, max(size * .55, abs(s1.y) * .02 + .012), size);
  if (k == 3) return vec3(size * .8, size * 2.6, size * .8);
  if (k == 4) return vec3(size, size, size * .6);
  return vec3(size);
}
vec3 live(int k, vec4 p) {
  vec3 q = p.xyz;
  if (k == 1) q.y *= 1. + .1 * sin(uTime * 2.4 + p.x * 3.);
  if (k == 2) { q.y += sin(uTime * .8 + p.x) * .05; }
  if (k == 3) q.y += max(0., sin(uTime * 3. + seed * 40.)) * .018;
  if (k == 4) q.z += (1. - smoothstep(3.7, 4., uProgress)) * (tone(4).r + tone(4).g) * .35;
  return q;
}
void main() {
  int a = int(min(floor(uProgress), 3.)); int b = a + 1;
  float raw = uProgress - float(a);
  float k = smoothstep(0., 1., clamp(raw * 1.55 - seed * .55, 0., 1.));
  vec4 p = at(a), q = at(b);
  float lift = sin(k * 3.14159);
  vec3 centre = mix(live(a, p), live(b, q), k);
  float turn = seed * 6.283 + k * 2.;
  centre += lift * vec3(cos(turn) * (.35 + seed * .6), .5 * sin(turn * 1.3), .9 + seed * 1.3);
  vec3 size = mix(stretch(a, p.w), stretch(b, q.w), k);
  float w = lift * (seed - .5) * 5.;
  mat3 r = mat3(cos(w), 0., -sin(w), 0., 1., 0., sin(w), 0., cos(w)) * mat3(1., 0., 0., 0., cos(w), sin(w), 0., -sin(w), cos(w));
  vec3 world = centre + r * (position * size);
  vNormal = r * normal;
  vColor = mix(tone(a), tone(b), k);
  vFlat = b == 4 ? k : (a == 0 ? (1. - k) * .55 : 0.);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
}`

const fragment = /* glsl */ `
uniform float uSharp; varying vec3 vColor; varying vec3 vNormal; varying float vFlat;
void main() {
  vec3 n = normalize(vNormal);
  float light = .52 + .5 * max(0., dot(n, normalize(vec3(.35, .8, .55)))) + .12 * max(0., dot(n, normalize(vec3(-.8, .1, .5))));
  gl_FragColor = vec4(vColor * mix(light, 1., vFlat), 1.);
  #include <colorspace_fragment>
}`

type Look = { from: [number, number, number]; to: [number, number, number] }
/** One camera per shape; between two shapes it travels from the one to the other. */
const LOOKS: Look[] = [
  { from: [0.7, 0.4, 8.6], to: [0, 0.25, 0] },
  { from: [-2.4, 1.3, 8.6], to: [0, 0, 0] },
  { from: [1.2, 0.9, 9.4], to: [0.5, 0.25, 0] },
  { from: [0.2, 6.4, 6.6], to: [0, -1.5, -0.5] },
  { from: [0, 0, 7.1], to: [0, 0, 0] },
]

const colour = (hex: string) => new THREE.Color(hex)
/** Five colours per shape. The first two shapes stand on a light page, the others on a dark one. */
const PALETTE = [
  '#121826', '#121826', '#121826', '#121826', '#121826',
  '#1f3fe0', '#6f86f2', '#1f3fe0', '#1f3fe0', '#1f3fe0',
  '#ffb224', '#7f97ff', '#c5cffb', '#4fd0a5', '#5a6a96',
  '#b8402f', '#eab23c', '#d1851f', '#f3d58a', '#ffffff',
  '#000000', '#000000', '#000000', '#000000', '#000000',
].slice(0, 20).map(colour)

export type Stage = { labels: { name: string; x: number; y: number }[]; dispose: () => void; frame: (t: number) => void; resize: () => void }

export type Area = { x: number; y: number; w: number; h: number }

/** `areas`: on a phone or a small tablet, the free space beside the words of each step, in pixels; nothing on a wide screen. */
export function createStage(canvas: HTMLCanvasElement, video: HTMLVideoElement, input: StageInput, areas: (width: number, height: number) => Area[] | null): Stage {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0, 0)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60)
  const film = new THREE.VideoTexture(video)
  film.colorSpace = THREE.SRGBColorSpace
  film.minFilter = film.magFilter = THREE.LinearFilter
  film.generateMipmaps = false

  const box = new THREE.BoxGeometry(1, 1, 1)
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.index = box.index
  geometry.setAttribute('position', box.attributes.position)
  geometry.setAttribute('normal', box.attributes.normal)
  geometry.instanceCount = COUNT
  const shapes = [script(), voice(), agents(), battle(), screen()]
  shapes.forEach((s, i) => geometry.setAttribute(`s${i}`, new THREE.InstancedBufferAttribute(s.pos, 4)))
  const tones = new Float32Array(COUNT * 4)
  const seeds = new Float32Array(COUNT)
  const cells = new Float32Array(COUNT * 2)
  for (let i = 0; i < COUNT; i++) {
    for (let k = 0; k < 4; k++) tones[i * 4 + k] = shapes[k].tone[i]
    seeds[i] = ((i * 2654435761) % 4294967296) / 4294967296
    cells[i * 2] = ((i % COLS) + 0.5) / COLS
    cells[i * 2 + 1] = 1 - (Math.floor(i / COLS) + 0.5) / ROWS
  }
  geometry.setAttribute('toneA', new THREE.InstancedBufferAttribute(tones, 4))
  geometry.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 1))
  geometry.setAttribute('cell', new THREE.InstancedBufferAttribute(cells, 2))
  const uniforms = { uProgress: { value: 0 }, uTime: { value: 0 }, uFilm: { value: film }, uSharp: { value: 0 }, uPalette: { value: PALETTE } }
  const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms })
  const blocks = new THREE.Mesh(geometry, material)
  blocks.frustumCulled = false
  scene.add(blocks)

  // the sharp film slides over its own blocks at the very end
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(COLS * 0.0805, ROWS * 0.0805), new THREE.MeshBasicMaterial({ map: film, transparent: true, opacity: 0 }))
  sheet.position.z = 0.03
  sheet.visible = false
  scene.add(sheet)

  const labels = AGENTS.map((a) => ({ name: a.name, x: 0, y: 0 }))
  const from = new THREE.Vector3()
  const to = new THREE.Vector3()
  const point = new THREE.Vector3()
  let width = 1
  let height = 1

  // a few points of every shape, enough to know how much room it takes
  const outline = shapes.map((s, n) => {
    const o: THREE.Vector3[] = []
    for (let i = 0; i < COUNT; i += n === 4 ? 1 : 7) {
      const edge = i % COLS === 0 || i % COLS === COLS - 1 || i < COLS || i >= COUNT - COLS
      if (n !== 4 || edge) o.push(new THREE.Vector3(s.pos[i * 4], s.pos[i * 4 + 1], s.pos[i * 4 + 2]))
    }
    if (n === 2) AGENTS.forEach((a) => o.push(new THREE.Vector3(a.at[0], a.at[1] - a.r - 0.62, a.at[2])))
    return o
  })
  type Fit = { back: number; x: number; y: number }
  let fits: Fit[] | null = null
  const box2 = new THREE.Box2()
  const flat = new THREE.Vector2()
  /** The box a shape fills on the screen, in pixels, seen from its own camera at `back` times its distance. */
  const filled = (n: number, back: number) => {
    from.fromArray(LOOKS[n].from)
    to.fromArray(LOOKS[n].to)
    camera.position.copy(from).sub(to).multiplyScalar(back).add(to)
    camera.lookAt(to)
    camera.updateMatrixWorld()
    box2.makeEmpty()
    for (const q of outline[n]) {
      point.copy(q).project(camera)
      box2.expandByPoint(flat.set((point.x * 0.5 + 0.5) * width, (-point.y * 0.5 + 0.5) * height))
    }
    return box2
  }
  /** As near as it can stand and still be inside its free space, then moved to the middle of it. */
  const fit = (a: Area, n: number): Fit => {
    let near = 0.45
    let far = 9
    for (let i = 0; i < 16; i++) {
      const mid = (near + far) / 2
      const b = filled(n, mid)
      if (b.max.x - b.min.x <= a.w && b.max.y - b.min.y <= a.h) far = mid
      else near = mid
    }
    const b = filled(n, far)
    return { back: far, x: (b.min.x + b.max.x) / 2 - (a.x + a.w / 2), y: (b.min.y + b.max.y) / 2 - (a.y + a.h / 2) }
  }

  const resize = () => {
    const w = canvas.clientWidth || 1
    const h = canvas.clientHeight || 1
    // (a phone says "resized" whenever its address bar slides away: nothing to do when the picture kept its size)
    if (w !== width || h !== height) {
      width = w
      height = h
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 768 ? 2 : 1.75))
      renderer.setSize(width, height, false)
    }
    camera.aspect = width / height
    camera.clearViewOffset()
    camera.updateProjectionMatrix()
    fits = areas(width, height)?.map(fit) ?? null
  }

  const frame = (time: number) => {
    const p = input.progress
    const i = Math.min(Math.floor(p), 3)
    const k = THREE.MathUtils.smootherstep(p - i, 0, 1)
    from.fromArray(LOOKS[i].from).lerp(point.fromArray(LOOKS[i + 1].from), k)
    to.fromArray(LOOKS[i].to).lerp(point.fromArray(LOOKS[i + 1].to), k)
    // on a wide screen the words stand on the left, so the picture is moved to the right until the film takes the whole stage
    const aside = 0.2 * (1 - THREE.MathUtils.smoothstep(p, 3.35, 3.95))
    let back = Math.max(1, 1.6 / (width / height)) * (1 + 0.16 * (1 - THREE.MathUtils.smoothstep(p, 3.35, 3.95)))
    if (fits) {
      const mix = (key: keyof Fit) => THREE.MathUtils.lerp(fits![i][key], fits![i + 1][key], k)
      back = mix('back')
      camera.setViewOffset(width, height, mix('x'), mix('y'), width, height)
    } else camera.setViewOffset(width, height, -width * aside, 0, width, height)
    camera.position.copy(from).sub(to).multiplyScalar(back).add(to)
    camera.position.x += input.pointerX * 0.35
    camera.position.y += input.pointerY * 0.22
    camera.lookAt(to)
    uniforms.uProgress.value = p
    uniforms.uTime.value = time
    const sharp = THREE.MathUtils.smoothstep(p, 3.93, 4)
    sheet.visible = sharp > 0
    ;(sheet.material as THREE.MeshBasicMaterial).opacity = sharp
    renderer.render(scene, camera)
    if (p > 1.6 && p < 2.4)
      AGENTS.forEach((a, n) => {
        point.set(a.at[0], a.at[1] - a.r - 0.16, a.at[2]).project(camera)
        labels[n].x = (point.x * 0.5 + 0.5) * width
        labels[n].y = (-point.y * 0.5 + 0.5) * height
      })
  }

  resize()
  return {
    labels,
    frame,
    resize,
    dispose: () => {
      geometry.dispose()
      material.dispose()
      film.dispose()
      renderer.dispose()
    },
  }
}
