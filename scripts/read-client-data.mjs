import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import XLSX from 'xlsx'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

// Read checklist docx (zip with word/document.xml)
const docxPath = path.join(root, 'Checklist for website building.docx')
const AdmZip = (await import('adm-zip')).default
const zip = new AdmZip(docxPath)
const docXml = zip.readAsText('word/document.xml')
const checklistText = docXml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

// Read product xlsx
const xlsxPath = path.join(root, 'Product Data - 30.06.2026 - R0.xlsx')
const wb = XLSX.readFile(xlsxPath)
const sheets = {}
for (const name of wb.SheetNames) {
  sheets[name] = XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: '' })
}

console.log('=== CHECKLIST ===')
console.log(checklistText.slice(0, 5000))
console.log('\n=== SHEETS ===', wb.SheetNames)
for (const name of wb.SheetNames) {
  console.log(`\n--- ${name} (${sheets[name].length} rows) ---`)
  console.log(JSON.stringify(sheets[name].slice(0, 5), null, 2))
}
