// 5M Atlas — interactive canvas. Reads window.ATLAS_DATA (built by scripts/build-data.mjs).
const D = window.ATLAS_DATA;
const DOMAIN = 'mentation';

// ---------- lookups ----------
const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));
const V = Object.fromEntries(Object.entries(D.vocab).map(([k, list]) => [k, byId(list)]));
const outcomes = D.outcomes.filter((o) => o.domain === DOMAIN);
const outcomeById = byId(outcomes);
const categories = D.categories.filter((c) => c.domain === DOMAIN).sort((a, b) => a.order - b.order);
const sources = byId(D.dataSources);
const cites = byId(D.citations);
const LEVELS = ['reference', 'proxy', 'face', 'none'];
const levelRank = (l) => V.validation_level[l]?.rank ?? 0;
const sourceOrder = Object.fromEntries(D.vocab.source_type.map((s, i) => [s.id, i]));

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (id) => document.getElementById(id);

// A measure's validation level is the best level among its validation studies.
const measureLevel = (m) => (m.validations || []).reduce((best, v) => (levelRank(v.level) > levelRank(best) ? v.level : best), 'none');
const bestValidation = (m) => [...(m.validations || [])].sort((a, b) => levelRank(b.level) - levelRank(a.level) || (b.metrics?.length || 0) - (a.metrics?.length || 0))[0];

// Measures are numbered within their outcome (M1, M2, ...): by source type, then validation strength, then name.
const measuresByOutcome = {};
for (const o of outcomes) {
  measuresByOutcome[o.id] = D.measures.filter((m) => m.outcome === o.id)
    .sort((a, b) => (sourceOrder[a.source_type] - sourceOrder[b.source_type]) || (levelRank(measureLevel(b)) - levelRank(measureLevel(a))) || a.name.localeCompare(b.name))
    .map((m, i) => ({ ...m, num: i + 1, level: measureLevel(m) }));
}
const measureById = byId(Object.values(measuresByOutcome).flat());
const allMeasures = Object.values(measureById);

// ---------- state (mirrored in the URL hash so views can be shared) ----------
// sel: "o:<outcome id>" (outcome overview) or "m:<measure id>" (measure detail)
const state = { outcomes: new Set(), source: new Set(), setting: new Set(), level: new Set(), cols: 'source', planned: true, sel: null };

function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  for (const k of ['outcomes', 'source', 'setting', 'level']) state[k] = new Set((p.get(k) || '').split(',').filter(Boolean));
  state.cols = p.get('cols') === 'setting' ? 'setting' : 'source';
  state.planned = p.get('planned') !== '0';
  state.sel = p.get('sel') || null;
}
function writeHash() {
  const p = new URLSearchParams();
  for (const k of ['outcomes', 'source', 'setting', 'level']) if (state[k].size) p.set(k, [...state[k]].join(','));
  if (state.cols !== 'source') p.set('cols', state.cols);
  if (!state.planned) p.set('planned', '0');
  if (state.sel) p.set('sel', state.sel);
  history.replaceState(null, '', '#' + p.toString());
}

// ---------- filtering ----------
const anyFilter = () => ['source', 'setting', 'level'].some((k) => state[k].size);
function measureMatches(m) {
  if (state.outcomes.size && !state.outcomes.has(m.outcome)) return false;
  if (state.source.size && !state.source.has(m.source_type)) return false;
  if (state.setting.size && !m.settings.some((s) => state.setting.has(s))) return false;
  if (state.level.size && !state.level.has(m.level)) return false;
  return true;
}
function outcomeMatches(o) {
  if (state.outcomes.size && !state.outcomes.has(o.id)) return false;
  const ms = measuresByOutcome[o.id];
  if (!ms.length) {
    // Not-yet-reviewed outcomes match only on outcome, source and setting filters (they have no validation level).
    if (state.level.size) return false;
    if (state.source.size && !(o.planned_sources || []).some((s) => state.source.has(s))) return false;
    if (state.setting.size && !o.settings.some((s) => state.setting.has(s))) return false;
    return true;
  }
  return !anyFilter() || ms.some(measureMatches);
}
const colsList = () => (state.cols === 'source' ? D.vocab.source_type : D.vocab.setting);
const inColumn = (m, col) => (state.cols === 'source' ? m.source_type === col : m.settings.includes(col));
const colLabel = (col) => (state.cols === 'source' ? V.source_type : V.setting)[col]?.label || col;

// ---------- header and filters ----------
function renderHeader() {
  $('domain-tabs').innerHTML = D.domains.map((d) => d.status === 'live'
    ? `<button class="domain-tab ${d.id === DOMAIN ? 'active' : ''}" type="button" aria-label="${esc(d.name)}" title="${esc(d.description)}">${esc(d.name)}</button>`
    : `<button class="domain-tab" type="button" disabled aria-label="${esc(d.name)} (coming soon)" title="${esc(d.description)}">${esc(d.name)}<span class="soon">Coming soon</span></button>`).join('');
  const dom = D.domains.find((d) => d.id === DOMAIN);
  const reviewed = outcomes.filter((o) => measuresByOutcome[o.id].length).length;
  $('intro').innerHTML = `
    <p><strong>${esc(dom.name)}.</strong> ${esc(dom.description)} ${outcomes.length} outcomes, ${reviewed} reviewed so far, ${allMeasures.length} measures.</p>
    <details><summary>How to read this atlas</summary><ul>
      <li>Each <strong>row</strong> is an outcome; each <strong>column</strong> is a data source (or a care setting, if you switch columns).</li>
      <li>Each <strong>chip</strong> (M1, M2, …) is one measure of that outcome. Its color shows how well that measure has been validated. An asterisk marks records not yet checked by a reviewer.</li>
      <li>An empty cell means no measure was found for that outcome in that data source: a possible gap. Dashed marks show where evidence is expected but not reviewed yet.</li>
      <li><strong>Filters</strong> gray out rows and chips that don't match; the layout stays put.</li>
      <li>Click an <strong>outcome name</strong> to see all its measures, or a <strong>chip</strong> to open that measure. Click any metric to see the exact quote from the source.</li>
    </ul></details>`;
}

function renderFilters() {
  const groupsDef = [
    ['source', 'Data source', D.vocab.source_type],
    ['setting', 'Setting', D.vocab.setting],
    ['level', 'Validation', [...D.vocab.validation_level].sort((a, b) => b.rank - a.rank)],
  ];
  $('chip-filters').innerHTML = groupsDef.map(([key, label, list]) => `
    <div class="filter-group"><span class="filter-label">${label}</span>
      ${list.map((v) => `<button type="button" class="chip ${state[key].has(v.id) ? 'on' : ''}" data-f="${key}" data-v="${v.id}" title="${esc(v.description || '')}" aria-pressed="${state[key].has(v.id)}">${esc(v.label)}</button>`).join('')}
    </div>`).join('');
  $('cols-select').value = state.cols;
  $('planned-toggle').checked = state.planned;
  renderOutcomePicker();
  $('legend').innerHTML = LEVELS.map((l) => `<span title="${esc(V.validation_level[l].description)}"><i class="swatch" style="background:var(--lvl-${l})"></i>${esc(V.validation_level[l].label)}</span>`).join('')
    + `<span title="Literature not yet reviewed"><i class="swatch planned"></i>Not yet reviewed</span>`
    + `<span title="Extracted but not yet checked by a reviewer">* Unverified</span>`;
}

function renderOutcomePicker() {
  const q = $('outcome-search').value.trim().toLowerCase();
  $('outcome-count').textContent = state.outcomes.size ? `(${state.outcomes.size})` : '';
  $('outcome-list').innerHTML = categories.map((c) => {
    const items = outcomes.filter((o) => o.category === c.id && (!q || o.name.toLowerCase().includes(q)));
    if (!items.length) return '';
    return `<button type="button" class="picker-cat" data-cat="${c.id}" title="Select all in ${esc(c.name)}">${esc(c.name)}</button>`
      + items.map((o) => `<label class="picker-item"><input type="checkbox" data-o="${o.id}" ${state.outcomes.has(o.id) ? 'checked' : ''}> ${esc(o.name)}${measuresByOutcome[o.id].length ? '' : ' <span class="muted">· not yet reviewed</span>'}</label>`).join('');
  }).join('') || '<p class="muted" style="padding:4px">No outcomes match.</p>';
  $('selected-outcomes').innerHTML = [...state.outcomes].map((id) => `<button type="button" class="tag-remove" data-rm="${id}" aria-label="Remove ${esc(outcomeById[id]?.name)}">${esc(outcomeById[id]?.name)} ×</button>`).join('');
}

// ---------- canvas ----------
function chip(m, selected) {
  const on = measureMatches(m);
  const cls = ['chip-m', `lvl-${m.level}`, on ? '' : 'dim', m.status !== 'verified' ? 'unverified' : '', selected ? 'selected' : ''].join(' ');
  const tip = `M${m.num}: ${m.name} — ${V.validation_level[m.level].label}${isPartial(m) ? ' (partial: precision only)' : ''}${m.status !== 'verified' ? ' (unverified)' : ''}`;
  return `<button type="button" class="${cls}" data-sel="m:${esc(m.id)}" title="${esc(tip)}" aria-label="${esc(tip)}">M${m.num}</button>`;
}

function renderCanvas() {
  const cols = colsList();
  const selOutcome = state.sel?.startsWith('o:') ? state.sel.slice(2) : measureById[state.sel?.slice(2)]?.outcome;
  const selMeasure = state.sel?.startsWith('m:') ? state.sel.slice(2) : null;
  let rowsOn = 0, rowsTotal = 0, chipsOn = 0;
  let body = '';
  for (const c of categories) {
    const os = outcomes.filter((o) => o.category === c.id && (state.planned || measuresByOutcome[o.id].length))
      .sort((a, b) => (!measuresByOutcome[a.id].length - !measuresByOutcome[b.id].length) || a.name.localeCompare(b.name));
    if (!os.length) continue;
    body += `<tr class="cat"><td colspan="${cols.length + 1}">${esc(c.name)}<small>${esc(c.description)}</small></td></tr>`;
    for (const o of os) {
      const ms = measuresByOutcome[o.id];
      const on = outcomeMatches(o);
      rowsTotal++; if (on) rowsOn++;
      chipsOn += ms.filter(measureMatches).length;
      const sub = ms.length ? `${ms.length} measure${ms.length > 1 ? 's' : ''}` : 'Not yet reviewed';
      body += `<tr class="orow ${on ? '' : 'dim'} ${selOutcome === o.id ? 'selected' : ''}">
        <td><button type="button" class="oname" data-sel="o:${esc(o.id)}">${esc(o.name)}<small>${sub}</small></button></td>`;
      for (const { id: col } of cols) {
        const inCell = ms.filter((m) => inColumn(m, col));
        let cell = inCell.map((m) => chip(m, m.id === selMeasure)).join('');
        if (!ms.length) {
          const expected = state.cols === 'source' ? (o.planned_sources || []).includes(col) : o.settings.includes(col);
          if (expected) cell = '<span class="planned-mark" title="Evidence expected; literature not yet reviewed">not yet reviewed</span>';
        }
        body += `<td>${cell || '<span class="gap-mark" aria-label="No measure">—</span>'}</td>`;
      }
      body += '</tr>';
    }
  }
  const head = `<tr><th>Outcome</th>${cols.map((c) => `<th title="${esc(c.description)}">${esc(c.label)}<small>${esc(colHint(c.id))}</small></th>`).join('')}</tr>`;
  $('canvas').innerHTML = `<table class="grid"><thead>${head}</thead><tbody>${body}</tbody></table>`;
  $('match-count').textContent = `${rowsOn} of ${rowsTotal} outcomes · ${chipsOn} of ${allMeasures.length} measures match`;
}
function colHint(id) {
  if (state.cols !== 'source') return '';
  return { claims: 'Medicare, Medicaid', ehr: 'Records and notes', survey: 'HRS, NHATS, NSOC', assessment: 'MDS, OASIS, IRF-PAI', registry: 'CMS CED, ALZ-NET' }[id] || '';
}

// ---------- side panel ----------
function citeShort(id) {
  const c = cites[id]; if (!c) return esc(id);
  const first = String(c.authors || '').split(',')[0].trim().split(' ')[0];
  return `${esc(first)} ${esc(c.year)}`;
}
function citeFull(c) {
  const links = [c.doi && `<a href="https://doi.org/${esc(c.doi)}" target="_blank" rel="noopener">DOI</a>`,
    c.pmid && `<a href="https://pubmed.ncbi.nlm.nih.gov/${esc(c.pmid)}/" target="_blank" rel="noopener">PubMed</a>`,
    !c.doi && c.url && `<a href="${esc(c.url)}" target="_blank" rel="noopener">Link</a>`].filter(Boolean).join(' · ');
  return `${esc(c.authors)} (${esc(c.year)}). ${esc(c.title)}. <em>${esc(c.journal || '')}</em>. ${links}`;
}
function fmtMetric(x) {
  const pct = V.metric[x.name]?.percent;
  const f = (v) => (pct ? `${(v * 100).toFixed(1).replace(/\.0$/, '')}%` : (+v).toFixed(2));
  return { value: f(x.value), ci: Array.isArray(x.ci) && x.ci.every((v) => typeof v === 'number') ? `${f(x.ci[0])}–${f(x.ci[1])}` : '' };
}
const partialPill = (text) => `<span class="pill partial" title="${esc(text)}">Partial validation</span>`;
const isPartial = (m) => { const v = bestValidation(m); return !!(v && v.partial); };
const metricLabel = (x) => (x.name === 'other' ? x.label || 'Other' : V.metric[x.name]?.label);
const lvlPill = (l) => `<span class="pill lvl lvl-${l}">${esc(V.validation_level[l].label)}</span>`;
const unverifiedPill = (m) => (m.status !== 'verified' ? '<span class="pill warn" title="Extracted, not yet checked by a reviewer">Unverified</span>' : '');

// One-line headline for a measure card: sensitivity/specificity of its best validation, else first two metrics.
function headline(m) {
  const v = bestValidation(m);
  if (!v) return '<span class="muted">No US validation study found</span>';
  const all = v.metrics || [];
  // Prefer overall (no-subgroup) values; fall back to the first reported value of that metric.
  const find = (n) => all.find((x) => x.name === n && !x.subgroup) || all.find((x) => x.name === n);
  const pick = ['sensitivity', 'specificity'].map(find).filter(Boolean);
  const shown = (pick.length ? pick : all.slice(0, 2)).map((x) => `${metricLabel(x)} ${fmtMetric(x).value}`).join(' · ');
  const ref = v.reference_standard?.name ? ` <span class="muted">vs ${esc(v.reference_standard.name.split(/[(;,]/)[0].trim())}</span>` : '';
  return (shown ? esc(shown) : '<span class="muted">Validation reported without metrics</span>') + ref;
}

let metricIndex = [];
function renderPanel() {
  const panel = $('panel');
  if (!state.sel) { panel.hidden = true; return; }
  const [kind, id] = [state.sel.slice(0, 1), state.sel.slice(2)];
  const m = kind === 'm' ? measureById[id] : null;
  const o = m ? outcomeById[m.outcome] : outcomeById[id];
  if (!o) { panel.hidden = true; return; }
  metricIndex = [];
  $('panel-body').innerHTML = m ? measureDetail(o, m) : outcomeOverview(o);
  panel.hidden = false;
  panel.scrollTop = 0;
}

function outcomeOverview(o) {
  const ms = measuresByOutcome[o.id];
  const category = categories.find((c) => c.id === o.category);
  let h = `<h2>${esc(o.name)}</h2><div class="crumbs">${esc(category?.name)}${ms.length ? '' : ' · Not yet reviewed'}</div>
    ${o.definition ? `<section><h3>Definition</h3><p>${esc(o.definition)}</p></section>` : ''}
    ${o.why_it_matters ? `<section><h3>Why it matters</h3><p>${esc(o.why_it_matters)}</p></section>` : ''}`;
  if (!ms.length) {
    h += `<section><p class="muted">The literature for this outcome has not been reviewed yet.${o.planned_sources?.length ? ` Expected data sources: ${o.planned_sources.map((s) => esc(V.source_type[s]?.label)).join(', ')}.` : ''}</p></section>`;
  } else {
    h += `<section><h3>Measures (${ms.length})</h3>`;
    for (const m of ms) {
      const nv = (m.validations || []).length;
      h += `<button type="button" class="mcard" data-sel="m:${esc(m.id)}">
        <div class="row1"><span class="chip-m lvl-${m.level} ${m.status !== 'verified' ? 'unverified' : ''}">M${m.num}</span>${esc(m.name)}</div>
        <div class="row2">${esc(V.source_type[m.source_type]?.label)} · ${(m.data_sources || []).map((s) => esc(sources[s]?.short_name || s)).join(', ')} · ${esc(V.validation_level[m.level].label)}${isPartial(m) ? ' (partial: precision only)' : ''}</div>
        <div class="row3">${headline(m)}<span class="more">${nv ? `${nv} validation stud${nv > 1 ? 'ies' : 'y'} ` : ''}›</span></div>
      </button>`;
    }
    h += '</section>';
  }
  if (o.research_gaps) h += `<section><h3>Research gaps</h3><p>${esc(o.research_gaps)}</p></section>`;
  return h;
}

function measureDetail(o, m) {
  const def = m.definition || {};
  const refIds = new Set([m.developed_by, ...(m.validations || []).map((v) => v.citation), ...(m.related_citations || [])].filter(Boolean));
  const siblings = measuresByOutcome[o.id];
  let h = `<button type="button" class="back" data-sel="o:${esc(o.id)}">← All ${siblings.length} measures of ${esc(o.name)}</button>
    <h2><span class="chip-m lvl-${m.level} ${m.status !== 'verified' ? 'unverified' : ''}" style="vertical-align:3px">M${m.num}</span> ${esc(m.name)}</h2>
    <div class="crumbs">${esc(o.name)} · ${esc(V.source_type[m.source_type]?.label)}</div>
    <div>${lvlPill(m.level)}${isPartial(m) ? partialPill(bestValidation(m).partial) : ''}${unverifiedPill(m)}</div>

    <section class="dsec"><h3>How it's defined</h3><dl class="kv">
      <dt>Data sources</dt><dd>${(m.data_sources || []).map((s) => `<span title="${esc(sources[s]?.population)}">${esc(sources[s]?.short_name || s)}${sources[s]?.us_national ? ' <span class="muted">(national)</span>' : ''}</span>`).join(', ')}</dd>
      <dt>Settings</dt><dd>${(m.settings || []).map((s) => esc(V.setting[s]?.label)).join(', ')}</dd>
      ${m.target_population ? `<dt>Population</dt><dd>${esc(m.target_population)}</dd>` : ''}
      ${def.approach?.length ? `<dt>Approach</dt><dd>${def.approach.map((a) => esc(V.approach[a]?.label)).join(', ')}</dd>` : ''}
      ${def.description ? `<dt>Definition</dt><dd>${esc(def.description)}</dd>` : ''}
      ${def.code_systems?.length ? `<dt>Code systems</dt><dd>${esc(def.code_systems.join(', '))}${def.code_list_url ? ` · <a href="${esc(def.code_list_url)}" target="_blank" rel="noopener">code list</a>` : ''}</dd>` : ''}
      ${def.lookback ? `<dt>Lookback</dt><dd>${esc(def.lookback)}</dd>` : ''}
      ${def.claim_types?.length ? `<dt>Claim types</dt><dd>${esc(def.claim_types.join(', '))}</dd>` : ''}
      ${def.instrument ? `<dt>Instrument</dt><dd>${esc(def.instrument)}</dd>` : ''}
      ${m.developed_by ? `<dt>Developed by</dt><dd>${citeShort(m.developed_by)}</dd>` : ''}
    </dl></section>

    <section class="dsec"><h3>Validation studies (${(m.validations || []).length})</h3>`;
  if (!(m.validations || []).length) h += `<p class="subtle-note">No US validation study found. This is an opportunity for validation research.</p>`;
  (m.validations || []).forEach((v, i) => {
    const s = v.sample || {};
    h += `<div class="vbox">
      <div class="vhead"><span class="vtag">V${i + 1}</span>${citeShort(v.citation)} ${lvlPill(v.level)}${v.partial ? partialPill(v.partial) : ''}
        ${(v.types || []).map((t) => `<span class="pill" title="${esc(V.validation_type[t]?.description)}">${esc(V.validation_type[t]?.label)}</span>`).join('')}</div>
      <dl class="kv">
        ${v.reference_standard?.name ? `<dt>Reference standard</dt><dd>${esc(v.reference_standard.name)}</dd>` : ''}
        ${s.n ? `<dt>Sample</dt><dd>n = ${esc(Number(s.n).toLocaleString())}${s.population ? ` · ${esc(s.population)}` : ''}</dd>` : (s.population ? `<dt>Sample</dt><dd>${esc(s.population)}</dd>` : '')}
        ${s.years ? `<dt>Data years</dt><dd>${esc(s.years)}</dd>` : ''}
        ${s.us_national != null ? `<dt>National sample</dt><dd>${s.us_national ? 'Yes' : 'No'}</dd>` : ''}
      </dl>
      ${(v.metrics || []).length ? `<div class="metrics">${v.metrics.map((x) => {
        metricIndex.push({ x, citation: v.citation });
        const f = fmtMetric(x);
        return `<button type="button" class="metric" data-mi="${metricIndex.length - 1}" title="${esc(V.metric[x.name]?.description)} Click for source quote.">
          <small>${esc(metricLabel(x))}${x.subgroup ? ` · ${esc(x.subgroup)}` : ''}</small><b>${f.value}</b>${f.ci ? `<small>95% CI ${f.ci}</small>` : ''}${x.check === 'unconfirmed' ? '<small class="unconf">not confirmed</small>' : ''}</button>`;
      }).join('')}</div>` : '<p class="subtle-note">No metrics recorded for this study.</p>'}
      ${v.notes ? `<p class="subtle-note">${esc(v.notes)}</p>` : ''}
    </div>`;
  });
  h += '</section>';
  if (m.limitations || m.research_opportunities) h += `<section class="dsec"><h3>Limitations and opportunities</h3><dl class="kv">
    ${m.limitations ? `<dt>Limitations</dt><dd>${esc(m.limitations)}</dd>` : ''}
    ${m.research_opportunities ? `<dt>Opportunities</dt><dd>${esc(m.research_opportunities)}</dd>` : ''}</dl></section>`;
  if (m.review) h += `<section class="dsec"><h3>Accuracy check</h3><p class="subtle-note">AI cross-check (${esc(m.review.checked_on || '')}): ${esc(String(m.review.result || '').replace('_', ' '))}. ${esc(m.review.notes || '')} Human verification pending.</p></section>`;
  const refs = [...refIds].map((id) => cites[id]).filter(Boolean);
  if (refs.length) h += `<section class="dsec"><h3>References</h3><ol class="refs">${refs.map((c) => `<li>${citeFull(c)}</li>`).join('')}</ol></section>`;
  if (siblings.length > 1) h += `<section class="dsec"><h3>Other measures of ${esc(o.name)}</h3>${siblings.filter((x) => x.id !== m.id).map((x) =>
    `<button type="button" class="pill" data-sel="m:${esc(x.id)}">M${x.num} · ${esc(x.name)}</button>`).join('')}</section>`;
  return h;
}

function showPopover(btn) {
  const { x, citation } = metricIndex[+btn.dataset.mi];
  const c = cites[citation];
  const pop = $('popover');
  pop.innerHTML = `<strong>${esc(metricLabel(x))}: ${fmtMetric(x).value}</strong>
    <blockquote>“${esc(x.quote)}”</blockquote>
    <div class="loc">Location: ${esc(x.location)}${x.quote_source ? ` · from ${esc(x.quote_source.replace('_', ' '))}` : ''}</div>
    ${x.check ? `<div class="loc">AI cross-check: ${esc({ confirmed: 'confirmed against source', corrected: 'corrected against source', unconfirmed: 'could not be confirmed against source' }[x.check])}</div>` : ''}
    ${c ? `<p style="margin:8px 0 0">${citeFull(c)}</p>` : ''}`;
  pop.hidden = false;
  const r = btn.getBoundingClientRect();
  const left = Math.min(window.scrollX + r.left, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12);
  pop.style.left = `${Math.max(8, left)}px`;
  pop.style.top = `${window.scrollY + r.bottom + 6}px`;
}

function render() { renderFilters(); renderCanvas(); renderPanel(); writeHash(); }

// ---------- events ----------
document.addEventListener('click', (e) => {
  const t = e.target;
  const chipF = t.closest('.chip');
  if (chipF) { const s = state[chipF.dataset.f]; s.has(chipF.dataset.v) ? s.delete(chipF.dataset.v) : s.add(chipF.dataset.v); return render(); }
  const sel = t.closest('[data-sel]');
  if (sel) {
    const inCanvas = !!sel.closest('#canvas');
    state.sel = inCanvas && state.sel === sel.dataset.sel ? null : sel.dataset.sel;
    $('popover').hidden = true;
    return render();
  }
  const met = t.closest('.metric');
  if (met) return showPopover(met);
  if (t.closest('#panel-close')) { state.sel = null; $('popover').hidden = true; return render(); }
  const rm = t.closest('[data-rm]');
  if (rm) { state.outcomes.delete(rm.dataset.rm); return render(); }
  const cat = t.closest('.picker-cat');
  if (cat) {
    const ids = outcomes.filter((o) => o.category === cat.dataset.cat).map((o) => o.id);
    const all = ids.every((id) => state.outcomes.has(id));
    ids.forEach((id) => (all ? state.outcomes.delete(id) : state.outcomes.add(id)));
    return render();
  }
  if (t.closest('#outcome-btn')) {
    const pop = $('outcome-pop'); pop.hidden = !pop.hidden;
    $('outcome-btn').setAttribute('aria-expanded', String(!pop.hidden));
    if (!pop.hidden) $('outcome-search').focus();
    return;
  }
  if (!t.closest('#outcome-picker')) $('outcome-pop').hidden = true;
  if (!t.closest('#popover')) $('popover').hidden = true;
});
$('outcome-list').addEventListener('change', (e) => {
  const id = e.target.dataset.o; if (!id) return;
  e.target.checked ? state.outcomes.add(id) : state.outcomes.delete(id);
  render();
});
$('outcome-search').addEventListener('input', renderOutcomePicker);
$('cols-select').addEventListener('change', (e) => { state.cols = e.target.value; render(); });
$('planned-toggle').addEventListener('change', (e) => { state.planned = e.target.checked; render(); });
$('clear-btn').addEventListener('click', () => { ['outcomes', 'source', 'setting', 'level'].forEach((k) => state[k].clear()); render(); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('popover').hidden) { $('popover').hidden = true; return; }
  if (!$('outcome-pop').hidden) { $('outcome-pop').hidden = true; return; }
  if (state.sel?.startsWith('m:')) { state.sel = `o:${measureById[state.sel.slice(2)]?.outcome}`; return render(); }
  if (state.sel) { state.sel = null; render(); }
});
$('panel').addEventListener('scroll', () => { $('popover').hidden = true; });
window.addEventListener('hashchange', () => { readHash(); render(); });

// ---------- footer ----------
$('footer').innerHTML = `
  <p><strong>Geriatric 5M Atlas</strong> · Prototype · Data built ${esc(D.built)}. Mentation is the first domain; Mobility, Medications, Multicomplexity, and Matters Most will follow.</p>
  <p>Scope: US data sources and US validation studies, with a focus on health services research. Records marked "Unverified" (*) were extracted but have not yet been checked by a reviewer; always confirm details against the original publication.</p>
  <p>AI disclosure: this site's code and the initial literature extraction were produced with assistance from Claude (Anthropic), an AI model. All content should be reviewed and validated by domain experts before use.</p>`;

readHash();
renderHeader();
render();
