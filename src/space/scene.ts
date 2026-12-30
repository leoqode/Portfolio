import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { advance, approach, atProfile, profileArrival, viewSpan } from './descent'
import { createDiskMaterial } from './accretion'
import { createCoronaMaterial, createHorizonMaterial } from './horizon'
import { createOptics } from './optics'
import { placeStill } from './still'
import { createDeepField, createStarArcs } from './deepField'
import { createHalo } from './halo'
import { stretchAlongFlow } from './lens'
import { angularVelocity, orbitAt, orientSculpture } from './orbit'
import { createSculpture } from './sculpture'
import { createDiskLight } from './studio'
import { projectLink } from './projectLink'

type SceneElements = {
  canvas: HTMLCanvasElement
  context: WebGL2RenderingContext
  section: HTMLElement
  github: HTMLAnchorElement
  linkedin: HTMLAnchorElement
  onReady: (ready: boolean) => void
}

export function startScene({ canvas, context, section, github, linkedin, onReady }: SceneElements) {
  const profile = document.getElementById('profile')
  const layout = profile?.querySelector<HTMLElement>('.profile-layout')
  let arrival: Animation | undefined
  let profileTop = 0
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x000000)
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000)
  camera.position.set(0, 10.8, 61).setLength(62)
  const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: false })

  const optics = createOptics(renderer)
  let failed = false,
    ready = false
  renderer.debug.onShaderError = (_, program) => {
    console.warn('Cannot render the black hole.', context.getProgramInfoLog(program))
    failed = true
  }
  const blackHoleGroup = new THREE.Group()
  scene.add(blackHoleGroup)
  const blackHoleRadius = 4
  const blackHoleSegments = 192
  const blackHoleGeometry = new THREE.SphereGeometry(blackHoleRadius, blackHoleSegments, 128)
  const blackHoleMaterial = createHorizonMaterial()
  const blackHole = new THREE.Mesh(blackHoleGeometry, blackHoleMaterial)
  blackHoleGroup.add(blackHole)
  const corona = new THREE.Mesh(new THREE.SphereGeometry(5.6, 96, 64), createCoronaMaterial())
  blackHoleGroup.add(corona)

  const diskGeometry = new THREE.RingGeometry(blackHoleRadius * 1.15, blackHoleRadius * 5, 384, 128)
  const diskMaterial = createDiskMaterial()
  const accretionDisk = new THREE.Mesh(diskGeometry, diskMaterial)
  accretionDisk.rotation.x = Math.PI / 2
  const image = new THREE.Mesh(diskGeometry, createDiskMaterial('secondary'))
  image.rotation.x = Math.PI / 2
  const echo = new THREE.Mesh(diskGeometry, createDiskMaterial('winding'))
  echo.rotation.x = Math.PI / 2
  blackHoleGroup.add(echo, accretionDisk, image)

  // The reliefs and the dust share the disk's coordinates
  // and depth buffer. The anchors provide native mouse, touch and keyboard hits.
  blackHoleGroup.rotation.z = 0.175
  const diskLight = createDiskLight(blackHoleGroup.quaternion)
  const githubLink = createSculpture('github', diskLight)
  const linkedinLink = createSculpture('linkedin', diskLight)
  const halo = createHalo()
  const links = [githubLink, linkedinLink]
  const center = new THREE.Vector3()
  const tangent = new THREE.Vector3()
  const velocity = new THREE.Vector3()
  const worldUp = new THREE.Vector3()
  for (const link of links) blackHoleGroup.add(link.model, link.debris)
  blackHoleGroup.add(halo)
  const stars = createDeepField()
  const arcs = createStarArcs(stars)
  scene.add(stars, arcs)
  const orbitingGas = [
    diskMaterial,
    image.material,
    echo.material,
    halo.material,
    blackHoleMaterial,
    corona.material,
  ]
  const controls = new OrbitControls(camera, canvas)
  controls.enableRotate = true
  controls.enableZoom = false
  controls.enablePan = false
  controls.rotateSpeed = 0.46
  controls.autoRotate = false
  controls.dampingFactor = 0.085
  controls.saveState()
  canvas.style.touchAction = 'pan-y pinch-zoom'

  const localEye = new THREE.Vector3()
  const view = new THREE.Quaternion()
  const cameraUp = new THREE.Vector3()
  const damp = THREE.MathUtils.damp
  const blackHold = 80
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  let paused = reduced.matches
  let dragging = false,
    lost = false
  let hovered: EventTarget | null = null,
    focused: EventTarget | null = null
  let blackSince = -1,
    travel = 1,
    targetProgress = 0,
    distance = 62,
    initialized = false
  let githubHover = 0,
    linkedinHover = 0
  const openingPhase = -0.54
  let width = 0,
    height = 0,
    scrollProgress = 0,
    time = 0,
    phase = openingPhase
  let frame = 0,
    last = 0
  const clamp = THREE.MathUtils.clamp
  const smooth = THREE.MathUtils.smoothstep

  function setFallback(enabled: boolean) {
    if (section.classList.contains('static') === enabled) return
    // Keep the current line in place if WebGL is lost while reading.
    const before = profile?.getBoundingClientRect().top
    section.classList.toggle('static', enabled)
    if (profile && before !== undefined && before < window.innerHeight) {
      window.scrollBy({ top: profile.getBoundingClientRect().top - before, behavior: 'instant' })
    }
  }

  function showStill() {
    arrival?.cancel()
    arrival = undefined
    ready = false
    section.classList.remove('live', 'dark', 'crossed', 'diving')
    section.inert = false
    setFallback(true)
    section.style.removeProperty('--intro')
    for (const link of [github, linkedin]) link.removeAttribute('style')
    placeStill(github, linkedin, width, height, Math.min(width * 1.3, height * 1.32))
    onReady(false)
  }

  function syncProfile() {
    // Avoid handing a single fast gesture to a second scroll area while the
    // camera is still catching up. Leave upward scroll chaining native.
    const landed =
      atProfile(window.scrollY, profileTop) &&
      (reduced.matches || (section.classList.contains('crossed') && !arrival))
    profile?.classList.toggle('landed', landed)
  }

  function handleScroll() {
    if (lost || failed) return
    syncProfile()
    targetProgress = reduced.matches ? 0 : clamp(window.scrollY / travel, 0, 1)
    if (targetProgress === 1 && section.classList.contains('crossed')) return
    if (!initialized) scrollProgress = targetProgress
    requestDraw()
  }

  function onWindowResize() {
    width = Math.max(1, canvas.clientWidth)
    height = Math.max(1, canvas.clientHeight)
    if (lost || failed) return showStill()
    const dpr = Math.min(devicePixelRatio, 1.8, Math.sqrt(2_600_000 / (width * height)))
    renderer.setDrawingBufferSize(width, height, dpr)
    camera.aspect = width / height
    // Resolve the same CSS scroll distance that positions the article.
    travel = profile ? Math.max(1, Number.parseFloat(getComputedStyle(profile).marginTop)) : height
    profileTop = profile ? profile.getBoundingClientRect().top + window.scrollY : height + travel
    const span = viewSpan(camera.aspect)
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(span / 124))
    handleScroll()
  }

  function moveCamera(progress: number, delta: number) {
    // Give the tidal stream the first part of the scroll before the
    // camera accelerates through it. The final approach is unchanged.
    const dolly = progress * (0.24 + 0.76 * smooth(progress, 0.09, 0.66))
    const next = approach(dolly, width, height)
    stars.material.uniforms.velocity.value =
      initialized && delta > 0 && !paused ? (distance - next.distance) / delta : 0
    distance = next.distance
    camera.position.setLength(distance)
    camera.zoom = next.zoom
    camera.updateProjectionMatrix()
    const intro = 1 - smooth(progress, 0, 0.2)
    section.style.setProperty('--intro', String(intro))
    section.classList.toggle('diving', progress >= 0.2)
    initialized = true
    return next.radius
  }

  function updateObjectPositions(delta: number, gasTime: number, base: number) {
    const t = scrollProgress
    const pressure = smooth(t, 0.006, 0.33)
    const radius =
      base * (1 - 0.26 * smooth(t, 0.01, 0.4)) * Math.exp(-0.145 * smooth(t, 0.035, 0.65))
    const scale = clamp(0.67 + (7.2 * viewSpan(camera.aspect)) / height, 0.84, 1.21)
    const speed = angularVelocity(base)
    const mean = phase - speed * (gasTime - time * 2)
    const first = hovered === github || focused === github
    const second = hovered === linkedin || focused === linkedin
    githubHover = paused ? 0 : damp(githubHover, first ? 1 : 0, 15, delta)
    linkedinHover = paused ? 0 : damp(linkedinHover, second ? 1 : 0, 15, delta)

    view.copy(blackHoleGroup.quaternion).invert()
    localEye.copy(camera.position).applyQuaternion(view)
    worldUp.set(0, 1, 0).applyQuaternion(camera.quaternion)
    cameraUp.copy(worldUp).applyQuaternion(view)
    for (const link of links) {
      const { model, debris, breakup } = link
      model.visible = t < 0.35
      debris.visible = t < 0.79
      if (!debris.visible) continue
      const angle = mean + (link === githubLink ? 0 : Math.PI)
      const focus =
        (link === githubLink ? githubHover : linkedinHover) * (1 - smooth(t, 0.09, 0.24))
      orbitAt(angle, radius, model.position, tangent)
      center.copy(model.position).applyQuaternion(blackHoleGroup.quaternion)
      velocity.copy(tangent).applyQuaternion(blackHoleGroup.quaternion)
      const roll = stretchAlongFlow(
        center,
        velocity,
        camera.position,
        worldUp,
        pressure,
        focus,
        breakup.lens.value,
      )
      orientSculpture(
        model,
        tangent,
        localEye,
        cameraUp,
        scale * (1 - 0.14 * pressure),
        focus,
        roll,
      )
      model.updateMatrix()
      breakup.descent.value = t
      debris.material.uniforms.time.value = gasTime
      debris.material.uniforms.sourceSpeed.value = speed
      debris.material.uniforms.pixelRatio.value = renderer.getPixelRatio()
    }
  }

  function requestDraw() {
    if (!frame && !lost && !failed && !document.hidden) frame = requestAnimationFrame(animate)
  }

  function animate(now: number) {
    frame = 0
    const settled = targetProgress === scrollProgress
    if (!paused && !dragging && last && settled && now - last < 15) {
      requestDraw()
      return
    }
    const delta = last ? Math.min(0.065, (now - last) / 1000) : 0
    last = now
    scrollProgress =
      paused || reduced.matches ? targetProgress : advance(scrollProgress, targetProgress, delta)
    if (scrollProgress === 1 && ready && targetProgress === 1) {
      // Even if a single flick took the profile to the top, present pure
      // black first. Once it has painted, stop drawing until we turn back.
      if (blackSince < 0) {
        blackSince = now
        section.classList.add('dark')
        section.inert = true
        leave()
        focused = null
      }
      if (now - blackSince < blackHold) requestDraw()
      else {
        if (!section.classList.contains('crossed')) {
          // Only ease the part of the article already in view. A slow scroll,
          // restored history entry or direct profile visit needs no catch-up.
          const reveal = profileArrival(window.scrollY - travel, height, reduced.matches)
          if (layout && reveal) {
            arrival = layout.animate(reveal.frames, reveal.timing)
            arrival.onfinish = (event) => {
              if (event.target !== arrival) return
              arrival = undefined
              syncProfile()
            }
          }
          section.classList.add('crossed')
          syncProfile()
        }
        last = 0
      }
      return
    }
    if (blackSince >= 0) {
      arrival?.cancel()
      arrival = undefined
      blackSince = -1
      section.classList.remove('dark', 'crossed')
      section.inert = false
      // The article is now below the viewport. Do not leave its anchor or
      // a dismissed reader's trigger focused and able to pull us back down.
      if (!reduced.matches && profile?.contains(document.activeElement)) {
        canvas.focus({ preventScroll: true })
      }
    }
    const holdingLink = (hovered || focused) && scrollProgress < 0.22 && settled
    controls.enableDamping = !paused
    controls.update(delta)
    const base = 9.25 + 2.65 * smooth(camera.aspect, 0.66, 1.43)
    // Keep the sky in motion even while a reader holds a link still.
    if (!paused) stars.material.uniforms.time.value += delta
    if (!paused && !holdingLink) {
      time += delta
      phase -= delta * 2 * angularVelocity(base)
    }
    // The inner orbits advance faster than the outer ones as the observer
    // falls through the gas. Scrubbing backwards unwinds the same motion.
    const gasTime = time * 2 + 3.8 * scrollProgress ** 2 + 3.2 * smooth(scrollProgress, 0, 0.62)
    for (const material of orbitingGas) {
      material.uniforms.time.value = gasTime
      material.uniforms.descent.value = scrollProgress
    }
    echo.material.uniforms.time.value = gasTime - 1.6
    echo.visible = scrollProgress > 0.26
    stars.material.uniforms.descent.value = scrollProgress
    const size = moveCamera(scrollProgress, delta)
    updateObjectPositions(delta, gasTime, base)
    // Compile the stellar arc shader while its intensity is zero so
    // the first swipe does not have to wait for a new program.
    arcs.visible = !ready || scrollProgress > 0.34
    arcs.material.uniforms.descent.value = scrollProgress
    arcs.material.uniforms.radiusPx.value = size * renderer.getPixelRatio()
    arcs.material.uniforms.pixelRatio.value = renderer.getPixelRatio()
    if (githubLink.debris.visible) diskLight.update(renderer, gasTime, scrollProgress)
    optics.render(scene, camera, size, scrollProgress)
    if (failed) return showStill()
    if (!ready) {
      ready = true
      // Deep links and history restoration can start directly in the article.
      // Keep it visible on the first paint instead of replaying a cut to black.
      if (scrollProgress === 1) {
        section.classList.add('dark', 'crossed')
        section.inert = true
        blackSince = now - blackHold
      }
      syncProfile()
      section.classList.add('live')
      onReady(true)
    }

    if (scrollProgress < 0.22) {
      projectLink(
        github,
        githubLink.model,
        camera,
        width,
        height,
        blackHoleRadius,
        githubLink.breakup.lens.value,
      )
      projectLink(
        linkedin,
        linkedinLink.model,
        camera,
        width,
        height,
        blackHoleRadius,
        linkedinLink.breakup.lens.value,
      )
    } else {
      github.style.visibility = linkedin.style.visibility = 'hidden'
    }
    if (!paused || scrollProgress === 1) requestDraw()
  }

  const start = () => {
    dragging = true
    requestDraw()
  }
  const end = () => {
    dragging = false
    requestDraw()
  }
  // A passing link should not stop the orbit beneath an idle cursor.
  // Hold the position on deliberate approach and from touch down to release.
  const engage = (event: PointerEvent) => {
    if (event.pointerType === 'touch' && event.type !== 'pointerdown') return
    hovered = event.currentTarget
    if (hovered instanceof HTMLAnchorElement) hovered.classList.add('engaged')
  }
  const leave = () => {
    if (hovered instanceof HTMLAnchorElement) hovered.classList.remove('engaged')
    hovered = null
  }
  const release = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || event.type === 'pointercancel') leave()
  }
  const focus = (e: Event) => {
    focused =
      e.currentTarget instanceof HTMLElement && e.currentTarget.matches(':focus-visible')
        ? e.currentTarget
        : null
  }
  const blur = () => {
    focused = null
  }
  const visibility = () => {
    if (document.hidden) leave()
    cancelAnimationFrame(frame)
    frame = last = 0
    requestDraw()
  }
  const contextLost = (event: Event) => {
    event.preventDefault()
    blackSince = -1
    lost = true
    visibility()
    showStill()
  }
  const changeMotion = () => {
    paused = reduced.matches
    last = 0
    onWindowResize()
  }
  const contextRestored = () => {
    lost = false
    initialized = false
    setFallback(false)
    onWindowResize()
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    const radians = Math.PI / 16
    switch (event.key) {
      case 'p':
      case 'P':
        if (!event.repeat) paused = !paused
        last = 0
        break
      case 'r':
      case 'R':
        controls.reset()
        phase = openingPhase
        break
      case 'ArrowUp':
        controls.rotateUp(radians)
        break
      case 'ArrowDown':
        controls.rotateUp(-radians)
        break
      case 'ArrowLeft':
        controls.rotateLeft(radians)
        break
      case 'ArrowRight':
        controls.rotateLeft(-radians)
        break
      default:
        return
    }
    event.preventDefault()
    requestDraw()
  }
  canvas.addEventListener('keydown', onKey)
  controls.addEventListener('start', start)
  controls.addEventListener('end', end)
  controls.addEventListener('change', requestDraw)
  for (const link of [github, linkedin]) {
    link.addEventListener('pointermove', engage)
    link.addEventListener('pointerdown', engage)
    link.addEventListener('pointerup', release)
    link.addEventListener('pointercancel', release)
    link.addEventListener('pointerleave', leave)
    link.addEventListener('focus', focus)
    link.addEventListener('blur', blur)
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('visibilitychange', visibility)
  canvas.addEventListener('webglcontextlost', contextLost)
  canvas.addEventListener('webglcontextrestored', contextRestored)
  reduced.addEventListener('change', changeMotion)
  const observer = new ResizeObserver(onWindowResize)
  observer.observe(canvas)
  contextRestored()

  return {
    dispose() {
      arrival?.cancel()
      profile?.classList.remove('landed')
      cancelAnimationFrame(frame)
      observer.disconnect()
      reduced.removeEventListener('change', changeMotion)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', visibility)
      canvas.removeEventListener('webglcontextlost', contextLost)
      canvas.removeEventListener('webglcontextrestored', contextRestored)
      for (const link of [github, linkedin]) {
        link.removeEventListener('pointermove', engage)
        link.removeEventListener('pointerdown', engage)
        link.removeEventListener('pointerup', release)
        link.removeEventListener('pointercancel', release)
        link.removeEventListener('pointerleave', leave)
        link.removeEventListener('focus', focus)
        link.removeEventListener('blur', blur)
      }
      canvas.removeEventListener('keydown', onKey)
      controls.removeEventListener('start', start)
      controls.removeEventListener('end', end)
      controls.removeEventListener('change', requestDraw)
      section.classList.remove('live', 'diving', 'dark', 'crossed', 'static')
      section.inert = false
      section.style.removeProperty('--intro')
      controls.dispose()
      optics.dispose()
      diskLight.dispose()
      const resources = new Set<THREE.BufferGeometry | THREE.Material>()
      scene.traverse((node) => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Points) {
          resources.add(node.geometry)
          for (const m of [node.material].flat()) resources.add(m)
        }
      })
      for (const resource of resources) resource.dispose()
      renderer.dispose()
    },
  }
}
