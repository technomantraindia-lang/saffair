/**
 * Convert STEP (.stp) CAD to a compact JSON mesh for the web viewer.
 * Usage: node scripts/convert-step.mjs
 */
import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const inputPath = path.join(root, 'public/assets/models/drive-pure-33.stp')
const outputPath = path.join(root, 'public/assets/models/drive-pure-33.json')

const occtFactory = require('occt-import-js')()

console.log('Loading OCCT wasm...')
const occt = await occtFactory

if (!fs.existsSync(inputPath)) {
  console.error('Missing STEP file:', inputPath)
  process.exit(1)
}

console.log('Reading STEP (this can take a minute)...')
const fileContent = fs.readFileSync(inputPath)
const result = occt.ReadStepFile(new Uint8Array(fileContent), {
  linearUnit: 'millimeter',
  linearDeflectionType: 'bounding_box_ratio',
  linearDeflection: 0.08,
  angularDeflection: 0.75,
})

if (!result?.success || !result.meshes?.length) {
  console.error('STEP import failed', result)
  process.exit(1)
}

const positions = []
const normals = []
const indices = []
let indexOffset = 0
let triCount = 0

for (const mesh of result.meshes) {
  const pos = mesh.attributes?.position?.array
  const nor = mesh.attributes?.normal?.array
  const idx = mesh.index?.array
  if (!pos || !idx) continue

  for (let i = 0; i < pos.length; i++) positions.push(pos[i])
  if (nor && nor.length === pos.length) {
    for (let i = 0; i < nor.length; i++) normals.push(nor[i])
  } else {
    for (let i = 0; i < pos.length; i++) normals.push(0)
  }
  for (let i = 0; i < idx.length; i++) indices.push(idx[i] + indexOffset)
  indexOffset += pos.length / 3
  triCount += idx.length / 3
}

const payload = {
  name: 'Saffair Drive Pure 33',
  source: 'Saffair Drive Pure 33.stp',
  note: 'Converted from STEP. Original Drive Pure 33 S.prt is Creo-native and cannot load in browsers.',
  positions,
  normals,
  indices,
}

fs.writeFileSync(outputPath, JSON.stringify(payload))
const mb = (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2)
console.log(`Wrote ${outputPath}`)
console.log(`Meshes: ${result.meshes.length}, triangles: ${Math.round(triCount)}, size: ${mb} MB`)
