import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import test from 'node:test'

const text = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('each paper has a PDF, film, two source bundles and verification log', () => {
  const page = text('../index.html')
  for (const slug of ['cubes', 'shift']) {
    const entry = page.split(`<li id="${slug}">`)[1]?.split('</li>')[0]
    assert.ok(entry)
    for (const file of ['paper.pdf', 'demo.mp4', 'latex.zip', 'lean.zip', 'verification.txt']) {
      const path = `/math/${slug}/${file}`
      assert.ok(entry.includes(`href="${path}"`))
      const size = statSync(new URL(`../public${path}`, import.meta.url)).size
      assert.ok(size > 0 && size < 100 * 1024 ** 2)
    }
  }
})

test('the two drawings retain the optimal size and all three square shadows', () => {
  for (const [name, n] of [['layers', 5], ['nine', 9]]) {
    const drawing = text(`../public/illustration/${name}.svg`)
    const cells = [...drawing.matchAll(/data-cell="(\d+),(\d+),(\d+)"/g)].map(match =>
      match.slice(1).map(Number),
    )
    assert.equal(cells.length, Math.floor((3 * n * n) / 2))
    assert.equal(new Set(cells.map(c => c.join(','))).size, cells.length)
    assert.ok(cells.flat().every(i => i >= 0 && i < n))
    for (const axis of [0, 1, 2]) {
      const shadow = cells.map(c => c[axis] * n + c[(axis + 1) % 3])
      assert.equal(new Set(shadow).size, n * n)
    }
    const mid = Math.floor(n / 2)
    assert.equal(cells.filter(([x, y]) => x === mid && y === mid).length, n)
  }
})

test('the journal credits stay attached to the correct paper, separate from the proofs', () => {
  const html = text('../index.html')
  const paper = slug => html.split(`<li id="${slug}">`)[1].split('</li>')[0]
  for (const [slug, doi, author, page] of [
    ['cubes', '2025.2532298', 'O. P. Lossers', 831],
    ['shift', '2026.2713943', 'Zixuan Wang', 896],
  ]) {
    const entry = paper(slug)
    assert.ok(entry.includes(`https://doi.org/10.1080/00029890.${doi}`))
    assert.ok(entry.includes(`href="/math/${slug}/byline.png">${author}`))
    assert.ok(entry.includes(`published solver list on page ${page}`))
    assert.ok(entry.includes(`src="/math/${slug}/credit.png"`))
    for (const image of ['byline.png', 'credit.png']) {
      const png = readFileSync(new URL(`../public/math/${slug}/${image}`, import.meta.url))
      assert.equal(png.subarray(1, 4).toString(), 'PNG')
    }
  }
  assert.match(paper('cubes'), /R\. Stong/)
  assert.match(paper('cubes'), /Texas State group is not listed/)
  assert.match(paper('shift'), /Texas State University Problem Solvers<\/strong> under “Also solved by/)
})
