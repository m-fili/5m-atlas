// Validates every data file and bundles them into js/atlas-data.js.
// Usage: node scripts/build-data.mjs   (no dependencies)
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = join(root, 'data');
const errors = [];
const warnings = [];

const readJson = (p) => {
  try { return JSON.parse(readFileSync(p, 'utf8')); }
  catch (e) { errors.push(`${p}: invalid JSON (${e.message})`); return null; }
};
const readDir = (rel) => {
  const dir = join(dataDir, rel);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { recursive: true })
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({ file: join(rel, f), obj: readJson(join(dir, f)) }))
    .filter((x) => x.obj);
};

const vocab = readJson(join(dataDir, 'vocab.json'));
const domains = readJson(join(dataDir, 'domains.json'));
const categories = readJson(join(dataDir, 'categories.json'));
const citations = readJson(join(dataDir, 'citations.json')) || [];
const dataSources = readDir('data-sources').map((x) => x.obj);
const outcomeFiles = readDir('outcomes');
const measureFiles = readDir('measures').filter(({ file, obj }) => {
  if (obj.review?.result === 'remove') { warnings.push(`${file}: excluded (reviewer marked remove)`); return false; }
  return true;
});

const ids = (list) => new Set(list.map((x) => x.id));
const V = Object.fromEntries(Object.entries(vocab).map(([k, list]) => [k, ids(list)]));
const domainIds = ids(domains);
const categoryIds = ids(categories);
const citationIds = ids(citations);
const sourceIds = ids(dataSources);
const outcomeIds = ids(outcomeFiles.map((x) => x.obj));

const check = (where, cond, msg) => { if (!cond) errors.push(`${where}: ${msg}`); };
const inVocab = (where, key, value) => check(where, V[key].has(value), `"${value}" is not a valid ${key}`);
const req = (where, obj, fields) => fields.forEach((f) =>
  check(where, obj[f] !== undefined && obj[f] !== null && obj[f] !== '', `missing required field "${f}"`));

const dupes = (list, label) => {
  const seen = new Set();
  list.forEach((x) => { if (seen.has(x.id)) errors.push(`duplicate ${label} id "${x.id}"`); seen.add(x.id); });
};
dupes(citations, 'citation');
dupes(dataSources, 'data source');
dupes(outcomeFiles.map((x) => x.obj), 'outcome');
dupes(measureFiles.map((x) => x.obj), 'measure');

for (const c of citations) req(`citation ${c.id}`, c, ['id', 'authors', 'year', 'title']);

for (const s of dataSources) {
  const w = `data source ${s.id}`;
  req(w, s, ['id', 'name', 'short_name', 'source_type', 'population']);
  inVocab(w, 'source_type', s.source_type);
  (s.linkages || []).forEach((l) => check(w, sourceIds.has(l), `unknown linkage "${l}"`));
}

for (const { file, obj: o } of outcomeFiles) {
  const w = file;
  req(w, o, ['id', 'domain', 'category', 'name', 'settings', 'status']);
  check(w, domainIds.has(o.domain), `unknown domain "${o.domain}"`);
  check(w, categoryIds.has(o.category), `unknown category "${o.category}"`);
  inVocab(w, 'status', o.status);
  (o.settings || []).forEach((s) => inVocab(w, 'setting', s));
  (o.planned_sources || []).forEach((s) => inVocab(w, 'source_type', s));
  (o.m_tags || []).forEach((t) => inVocab(w, 'm_tag', t));
  (o.related_outcomes || []).forEach((r) => check(w, outcomeIds.has(r), `unknown related outcome "${r}"`));
  if (o.status !== 'planned' && !o.definition) warnings.push(`${w}: no definition yet`);
}

const metricVocab = Object.fromEntries(vocab.metric.map((m) => [m.id, m]));
for (const { file, obj: m } of measureFiles) {
  const w = file;
  req(w, m, ['id', 'outcome', 'name', 'source_type', 'data_sources', 'settings', 'status']);
  check(w, outcomeIds.has(m.outcome), `unknown outcome "${m.outcome}"`);
  inVocab(w, 'source_type', m.source_type);
  inVocab(w, 'status', m.status);
  (m.settings || []).forEach((s) => inVocab(w, 'setting', s));
  (m.data_sources || []).forEach((s) => check(w, sourceIds.has(s), `unknown data source "${s}"`));
  if (m.developed_by) check(w, citationIds.has(m.developed_by), `unknown citation "${m.developed_by}"`);
  (m.related_citations || []).forEach((r) => check(w, citationIds.has(r), `unknown related citation "${r}"`));
  (m.definition?.approach || []).forEach((a) => inVocab(w, 'approach', a));
  (m.validations || []).forEach((v, i) => {
    const vw = `${w} validation[${i}]`;
    check(vw, citationIds.has(v.citation), `unknown citation "${v.citation}"`);
    inVocab(vw, 'validation_level', v.level);
    (v.types || []).forEach((t) => inVocab(vw, 'validation_type', t));
    if (v.reference_standard?.type) inVocab(vw, 'reference_standard_type', v.reference_standard.type);
    if (v.sample?.setting) inVocab(vw, 'setting', v.sample.setting);
    (v.metrics || []).forEach((x, j) => {
      const xw = `${vw} metric[${j}]`;
      inVocab(xw, 'metric', x.name);
      check(xw, typeof x.value === 'number', 'value must be a number');
      if (metricVocab[x.name]?.percent) check(xw, x.value >= 0 && x.value <= 1, 'proportion must be between 0 and 1');
      check(xw, !!x.quote, 'missing verbatim quote');
      check(xw, !!x.location, 'missing location');
      if (x.check) check(xw, ['confirmed', 'corrected', 'unconfirmed'].includes(x.check), `invalid check "${x.check}"`);
    });
  });
}

// Unused citations are allowed but worth knowing about.
const used = new Set();
measureFiles.forEach(({ obj: m }) => {
  if (m.developed_by) used.add(m.developed_by);
  (m.related_citations || []).forEach((r) => used.add(r));
  (m.validations || []).forEach((v) => used.add(v.citation));
});
citations.forEach((c) => { if (!used.has(c.id)) warnings.push(`citation ${c.id} is not used by any measure`); });

warnings.forEach((w) => console.warn('warning:', w));
if (errors.length) {
  errors.forEach((e) => console.error('error:', e));
  console.error(`\n${errors.length} error(s); atlas-data.js not written.`);
  process.exit(1);
}

const bundle = {
  built: new Date().toISOString().slice(0, 10),
  vocab, domains, categories, citations,
  dataSources,
  outcomes: outcomeFiles.map((x) => x.obj),
  measures: measureFiles.map((x) => x.obj),
};
writeFileSync(join(root, 'js', 'atlas-data.js'),
  '// Generated by scripts/build-data.mjs. Do not edit by hand.\nwindow.ATLAS_DATA = ' + JSON.stringify(bundle) + ';\n');
console.log(`Built: ${bundle.outcomes.length} outcomes, ${bundle.measures.length} measures, ${bundle.dataSources.length} data sources, ${citations.length} citations.`);
