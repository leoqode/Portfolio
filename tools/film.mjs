import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

// Keep large source files transferable. Serve one ordinary, seekable MP4.
const source = new URL('../media/cubes/', import.meta.url)
const movie = new URL('../public/math/cubes/demo.mp4', import.meta.url)
const digest = 'fe7c10541e2ffd727bf7c876fbd931c4ac6c2f1f51b754adcaa7a023422aa460'
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const files = readdirSync(source).filter(name => /^film\.\d+$/.test(name)).sort()
const bytes = Buffer.concat(files.map(name => readFileSync(new URL(name, source))))

if (sha256(bytes) !== digest) throw new Error('Incomplete or damaged cube film in media/cubes')
if (!existsSync(movie) || sha256(readFileSync(movie)) !== digest) writeFileSync(movie, bytes)
