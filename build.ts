// Source: https://www.fhfa.gov/document/land-prices_2024_20_june.xlsx
// Retrieved: 2026-12-10. Workbook version 4.0, June 2024.
// Terms: FHFA Website Privacy Policy, sections 10–11:
// https://www.fhfa.gov/about/fhfa-policies/website-privacy-policy
// Offline build: reads only the checked-in source snapshot and its SHA-256 manifest.
import ExcelJS from 'exceljs';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const manifest = JSON.parse(readFileSync('archive/manifest.json', 'utf8'));
for (const file of manifest.files) {
  const bytes = readFileSync(file.path);
  assert.equal(bytes.length, file.bytes, `size: ${file.path}`);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256, `hash: ${file.path}`);
}
const book = new ExcelJS.Workbook();
await book.xlsx.readFile('archive/land-prices_2024_20_june.xlsx');
function value(v: any): any {
  if (v === null || v === undefined) return '';
  if (typeof v === 'object' && 'result' in v) return value(v.result);
  if (typeof v === 'object' && 'richText' in v) return v.richText.map((x: any) => x.text).join('');
  return v;
}
const measures = ['land_value_standardized_quarter_acre_usd','land_value_as_is_usd_per_acre','land_share','property_value_standardized_usd','property_value_as_is_usd'];
const expected = ['Land Value\n(1/4 Acre Lot, Standardized)','Land Value\n(Per Acre, As-Is)','Land Share of Property Value','Property Value (Standardized)','Property Value (As-is)'];
const specs = [
  {sheet:'Panel CBSAs', path:'data/cbsa-land-prices.csv', prefix:['cbsa_title','cbsa_code','year'], sourcePrefix:['CBSA Title','CBSA Code','Year'], expectedRows:6424},
  {sheet:'Panel Nation', path:'data/national-land-prices.csv', prefix:['year'], sourcePrefix:['Year'], expectedRows:11}
];
function csv(v: any) { const s=String(v); return /[,"\n\r]/.test(s) ? '"'+s.replaceAll('"','""')+'"' : s; }
for (const spec of specs) {
  const sheet = book.getWorksheet(spec.sheet); assert(sheet, spec.sheet);
  const n=spec.prefix.length;
  assert.deepEqual(Array.from({length:n+5},(_,i)=>value(sheet.getRow(2).getCell(i+1).value)), [...spec.sourcePrefix,...expected]);
  const rows: any[][]=[]; const keys = new Set(); const groups = new Map<string,Set<number>>();
  for(let i=3;i<=sheet.rowCount;i++) {
    const row=Array.from({length:n+5},(_,j)=>value(sheet.getRow(i).getCell(j+1).value));
    if(row.every(v=>v==='')) continue;
    if(n===3) { assert.equal(typeof row[0],'string'); assert(Number.isInteger(row[1])); row[1]=String(row[1]).padStart(5,'0'); }
    const year=row[n-1]; assert(Number.isInteger(year) && year>=2012 && year<=2022);
    const id=n===3?row[1]:'US'; const key=`${id}:${year}`; assert(!keys.has(key),key); keys.add(key);
    if(!groups.has(id)) groups.set(id,new Set()); groups.get(id)!.add(year);
    for(let j=n;j<n+5;j++) assert(row[j]==='' || (typeof row[j]==='number' && Number.isFinite(row[j]) && row[j]>=0),`invalid ${spec.sheet} row ${i} field ${j}`);
    assert(row[n+2]==='' || row[n+2]<=1);
    rows.push(row);
  }
  assert.equal(rows.length,spec.expectedRows);
  for(const years of groups.values()) assert.equal(years.size,11,'balanced panel');
  rows.sort((a,b)=> n===3 ? a[1].localeCompare(b[1]) || a[2]-b[2] : a[0]-b[0]);
  writeFileSync(spec.path,[[...spec.prefix,...measures],...rows].map(r=>r.map(csv).join(',')).join('\n')+'\n');
  console.log(`${spec.path}: ${rows.length} rows, ${groups.size} geographies, 2012–2022`);
}
