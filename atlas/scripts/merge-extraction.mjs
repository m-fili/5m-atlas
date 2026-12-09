// Merges agent extraction files (data/_extraction/*.json) into the atlas data folders.
// Usage: node scripts/merge-extraction.mjs [file ...]   (default: all extraction files)
// - outcome_notes fill empty fields of data/outcomes/<domain>/<outcome>.json
// - each measure becomes data/measures/<domain>/<id>.json (overwrites)
// - citations are added to data/citations.json (existing ids are kept, not overwritten)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = join(root, 'data');
const domain = 'mentation';
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const write = (p, o) => writeFileSync(p, JSON.stringify(o, null, 2) + '\n');

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(join(data, '_extraction')).filter((f) => f.endsWith('.json')).map((f) => join(data, '_extraction', f));

const citationsPath = join(data, 'citations.json');
const citations = read(citationsPath);
const citeIds = new Set(citations.map((c) => c.id));

for (const f of files) {
  const x = read(f);
  const oPath = join(data, 'outcomes', domain, `${x.outcome}.json`);
  if (!existsSync(oPath)) { console.error(`${basename(f)}: unknown outcome "${x.outcome}"`); continue; }
  const o = read(oPath);
  for (const [k, v] of Object.entries(x.outcome_notes || {})) if (v && !o[k]) o[k] = v;
  if (o.status === 'planned') o.status = 'extracted';
  delete o.planned_sources;
  write(oPath, o);

  for (const m of x.measures || []) {
    // "other" metrics carry their name in the subgroup prefix "metric: Name; ..."
    for (const v of m.validations || []) for (const met of v.metrics || []) {
      if (met.name === 'other' && typeof met.subgroup === 'string') {
        const hit = met.subgroup.match(/^metric:\s*([^;]+);?\s*(.*)$/i);
        if (hit) { met.label = hit[1].trim(); met.subgroup = hit[2].trim() || null; }
      }
    }
    write(join(data, 'measures', domain, `${m.id}.json`), m);
  }
  for (const c of x.citations || []) if (!citeIds.has(c.id)) { citations.push(c); citeIds.add(c.id); }
  for (const s of x.new_data_sources || []) {
    const p = join(data, 'data-sources', `${s.id}.json`);
    if (!existsSync(p)) {
      const known = new Set(readdirSync(join(data, 'data-sources')).map((f) => f.replace('.json', '')));
      const other = [];
      s.linkages = [...new Set((s.linkages || []).map((l) => (/medicare/i.test(l) && !known.has(l) ? 'medicare-ffs' : l))
        .filter((l) => known.has(l) || (other.push(l), false)))];
      if (other.length) s.population = `${s.population || ''} Also linkable to: ${other.join(', ')}.`.trim();
      write(p, { status: 'draft', ...s }); console.log(`  added data source ${s.id}`); }
  }
  console.log(`merged ${basename(f)}: ${(x.measures || []).length} measure(s), ${(x.citations || []).length} citation(s)`);
}
citations.sort((a, b) => a.id.localeCompare(b.id));
write(citationsPath, citations);
