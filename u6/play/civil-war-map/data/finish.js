// Runs after every data file has loaded. It joins rows that describe the same army across years
// (same id in two files), and puts events in date order. It changes no facts.
(function () {
  'use strict';
  const CW = window.CW;
  const byId = new Map();
  const merged = [];
  for (const u of CW.units) {
    const have = byId.get(u.id);
    if (!have) { byId.set(u.id, u); merged.push(u); continue; }
    have.from = u.from < have.from ? u.from : have.from;
    have.to = u.to > have.to ? u.to : have.to;
    have.track = [...have.track, ...u.track].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    have.strength = [...(have.strength || []), ...(u.strength || [])].sort((a, b) => (a.asOf < b.asOf ? -1 : 1));
    have.commanders = [...(have.commanders || []), ...(u.commanders || [])].sort((a, b) => (a.from < b.from ? -1 : 1));
    have.notes = [...(have.notes || (have.note ? [have.note] : [])), ...(u.notes || (u.note ? [u.note] : []))];
    delete have.note;
    have.sources = [...new Set([...(have.sources || []), ...(u.sources || [])])];
    have.levels = [...new Set([...(have.levels || []), ...(u.levels || [])])];
    for (const k of ['name', 'short', 'made', 'parent']) if (!have[k] && u[k]) have[k] = u[k];
  }
  // Each year's file restates who was in command on its first day. Keep only real changes:
  // when the same general appears twice in a row, the earlier (first) entry stands.
  const last = n => String(n).split(',')[0].replace(/\([^)]*\)/g, ' ').replace(/[“”"][^“”"]*[“”"]/g, ' ').trim().split(/\s+/).pop();
  for (const u of merged) {
    if (!u.commanders) continue;
    const out = [];
    for (const c of u.commanders) {
      const prev = out[out.length - 1];
      if (prev && last(prev.name) === last(c.name)) continue;
      out.push(c);
    }
    u.commanders = out;
  }
  // Rows that count losses (not the size of the force) are marked, so the map never shows a loss figure as a size.
  const LOSS = /casualt|loss|killed|wounded|unhurt|captured/i;
  for (const u of merged) for (const r of u.strength || []) if (LOSS.test(`${r.label || ''} ${r.unit || ''}`)) r.loss = true;
  CW.units = merged;
  CW.events.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  CW.chapters.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
})();
