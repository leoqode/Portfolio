import assert from 'node:assert/strict'
import test from 'node:test'
import { Group, Matrix4, PerspectiveCamera, Vector3 } from 'three'
import { projectLink } from '../src/space/projectLink.ts'

function setup() {
  const camera = new PerspectiveCamera(60, 1200 / 800, 0.1, 1000)
  camera.position.z = 20
  camera.updateMatrixWorld()
  const parent = new Group()
  const body = new Group()
  parent.add(body)
  const link = {
    classList: {
      toggle(name, active) {
        this[name] = active
      },
    },
    removeAttribute() {
      this.style.visibility = ''
    },
    style: {
      setProperty(name, value) {
        this[name] = value
      },
    },
  }
  function draw(x, y, z, lens) {
    body.position.set(x, y, z)
    parent.updateMatrixWorld(true)
    projectLink(link, body, camera, 1200, 800, 4, lens)
    return link.style
  }
  return { parent, camera, draw, link, model: body }
}

test('the native hit area follows perspective, parent scale and camera offsets', () => {
  const { parent, camera, draw } = setup()
  const style = draw(0, 0, 8)
  assert.equal(style.transform, 'translate(600px,400px) translate(-50%,-50%)')
  const width = Number.parseFloat(style.width)
  assert.ok(width > 100)
  parent.scale.setScalar(0.5)
  camera.setViewOffset(1200, 800, -240, 80, 1200, 800)
  draw(0, 0, 16)
  assert.equal(style.transform, 'translate(840px,320px) translate(-50%,-50%)')
  assert.ok(Number.parseFloat(style.width) < width / 2)
  parent.scale.setScalar(0.1)
  draw(0, 0, 80)
  assert.equal(style.width, '48px')
  assert.equal(style.height, '48px')
})

test('a body disappears behind the horizon and reappears around its edge', () => {
  const { draw, link } = setup()
  assert.equal(draw(0, 0, -9).visibility, '')
  assert.equal(link.classList.eclipsed, true)
  assert.equal(draw(8, 0, -9).visibility, '')
  assert.equal(link.classList.eclipsed, false)
  const far = Number(draw(8, 0, -9).zIndex)
  assert.equal(draw(0, 0, 9).visibility, '')
  assert.ok(Number(draw(0, 0, 9).zIndex) > far)
})

test('lensing lifts an eclipsed link and stretches its clickable outline', () => {
  const { draw, link, model } = setup()
  const lens = new Matrix4().makeScale(2, 1, 1).setPosition(4, 0, 0)
  draw(2, 0, -9)
  assert.equal(link.classList.eclipsed, true)
  const style = draw(2, 0, -9, lens)
  assert.equal(link.classList.eclipsed, false)
  const reference = setup()
  reference.model.scale.set(2, 1, 1)
  const expected = reference.draw(8, 0, -9)
  for (const key of ['transform', 'width', 'height', 'zIndex']) {
    assert.equal(style[key], expected[key])
  }
  assert.equal(model.matrixWorld.elements[12], 2)
})

test('a partially visible body stays clickable without clamping to the edge', () => {
  const { draw } = setup()
  const style = draw(11.7, 0, 8)
  assert.equal(style.visibility, '')
  assert.ok(Number.parseFloat(style.transform.slice('translate('.length)) > 1200)
  assert.equal(draw(14, 0, 8).visibility, 'hidden')
  assert.equal(draw(-14, 0, 8).visibility, 'hidden')
  assert.equal(draw(0, 0, 25).visibility, 'hidden')
})

test('projected rims maintain circular bounds through rolls and narrow on tilt', () => {
  const { model, draw } = setup()
  const hull = []
  for (let i = 0; i < 32; i++) {
    const angle = (2 * Math.PI * i) / 32
    for (const z of [-0.3, 0.3]) hull.push(new Vector3(Math.cos(angle), Math.sin(angle), z))
  }
  model.userData.hull = hull
  const width = draw(0, 0, 8).width
  assert.equal(width, '119px')
  model.rotation.z = Math.PI / 4
  assert.equal(draw(0, 0, 8).width, width)
  model.rotation.set(0, Math.PI / 2, 0)
  const side = draw(0, 0, 8)
  assert.equal(side.width, '48px')
  assert.equal(side.height, '116px')
  model.rotation.set(0, 0, 0)
  assert.equal(draw(0, 0, 8).width, width)
})

test('the hover caption stays inside the viewport while the anchor follows the body', () => {
  const { draw } = setup()
  for (const x of [-11, 11]) {
    const style = draw(x, -6.5, 8)
    const center = Number.parseFloat(style.transform.slice('translate('.length))
    const [dx, dy] = style['--label-offset'].split(' ').map(Number.parseFloat)
    assert.ok(center < 0 || center > 1200)
    assert.ok(center + dx >= 42 && center + dx <= 1158)
    assert.ok(dy < -Number.parseFloat(style.height))
  }
  assert.equal(draw(0, 0, 8)['--label-offset'], '0px 0px')
})
