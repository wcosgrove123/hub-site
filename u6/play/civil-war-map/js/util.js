// Small helpers shared by the other scripts: dates, text, and the color rules.
(function () {
  'use strict';
  const U = (window.CWU = {});

  // Dates are handled as whole days counted from 1970-01-01 (UTC), so there are no time-zone surprises.
  U.day = iso => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / 864e5;
  U.iso = day => new Date(day * 864e5).toISOString().slice(0, 10);
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const SHORT = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  U.longDate = iso => `${MONTHS[+iso.slice(5, 7) - 1]} ${+iso.slice(8, 10)}, ${iso.slice(0, 4)}`;
  U.shortDate = iso => `${SHORT[+iso.slice(5, 7) - 1]} ${+iso.slice(8, 10)}`;
  U.monthName = m => MONTHS[m];
  U.dateRange = (a, b) => {
    if (!b || a === b) return U.longDate(a);
    if (a.slice(0, 7) === b.slice(0, 7)) return `${MONTHS[+a.slice(5, 7) - 1]} ${+a.slice(8, 10)} to ${+b.slice(8, 10)}, ${a.slice(0, 4)}`;
    if (a.slice(0, 4) === b.slice(0, 4)) return `${MONTHS[+a.slice(5, 7) - 1]} ${+a.slice(8, 10)} to ${MONTHS[+b.slice(5, 7) - 1]} ${+b.slice(8, 10)}, ${a.slice(0, 4)}`;
    return `${U.longDate(a)} to ${U.longDate(b)}`;
  };

  // Text from the data files is always inserted as text, never as HTML.
  U.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  U.num = n => n.toLocaleString('en-US');
  U.el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  U.isPhone = () => window.matchMedia('(max-width: 720px)').matches;

  // ---- Zoom levels ----
  // Each marker belongs to one or more levels. Crossing a boundary fades one set out as the next fades in.
  U.LEVELS = {
    country: { from: 0, to: 5.6, fadeIn: 0, fadeOut: 0.7 },
    region: { from: 4.7, to: 9.4, fadeIn: 0.6, fadeOut: 0.7 },
    closeup: { from: 8.7, to: 30, fadeIn: 0.6, fadeOut: 0 }
  };
  U.levelOpacity = (levels, z) => {
    let best = 0;
    for (const name of levels || []) {
      const L = U.LEVELS[name];
      if (!L) continue;
      let o = 1;
      if (z < L.from) o = 0;
      else if (L.fadeIn && z < L.from + L.fadeIn) o = (z - L.from) / L.fadeIn;
      if (z > L.to) o = 0;
      else if (L.fadeOut && z > L.to - L.fadeOut) o = Math.min(o, (L.to - z) / L.fadeOut);
      best = Math.max(best, o);
    }
    return U.clamp(best, 0, 1);
  };
  U.levelName = z => (z < 5.15 ? 'Whole country' : z < 9.05 ? 'Region' : 'Close-up');

  // ---- Colors for the states ----
  U.COLORS = {
    free: '#7fa6cf',
    slaveUnion: '#c4d6ea',
    confed: '#bfb7ab',
    territory: '#ebe5d6',
    noVote: '#ebe5d6'
  };
  // Lighter tints for the 1864 vote, in the same color families as 1860.
  U.ELECTION64_FILL = { L: '#78aedb', M: '#ec9c66' };
  U.STATUS_LABELS = {
    free: 'Free state in the Union',
    slaveUnion: 'Slave state still in the Union',
    confed: 'Seceded (left the Union)',
    territory: 'Territory (not a state)'
  };
  // Lighter tints of the candidate colors, so names stay readable on top of them.
  U.ELECTION_FILL = { L: '#78aedb', D: '#68c7a8', B: '#ec9c66', Be: '#eedc66' };

  // A state drawn inside another until it joined (West Virginia in Virginia, Nevada in the territories)
  // takes the color of the area it was part of until that day.
  U.stateStatus = (s, iso) => {
    if (s.partOf && s.joined && iso < s.joined) return U.stateStatus(window.CW.states[s.partOf], iso);
    if (s.territory || (s.joined && iso < s.joined)) return 'territory';
    if (s.seceded && iso >= s.seceded) return 'confed';
    if (s.slave && !(s.abolished && iso >= s.abolished)) return 'slaveUnion';
    return 'free';
  };
  U.electionWinner = s => {
    if (!s.election) return null;
    let best = null;
    for (const [c, v] of Object.entries(s.election)) if (!best || v > s.election[best]) best = c;
    return best;
  };

  // ---- Years on the timeline ----
  // The slider shows one stretch at a time so a single day stays easy to pick, even on a phone.
  U.ERAS = [
    { id: '1861', label: '1860 to 1861', short: '1860 to 61', from: '1860-11-01', to: '1861-12-31' },
    { id: '1862', label: '1862', short: '1862', from: '1862-01-01', to: '1862-12-31' },
    { id: '1863', label: '1863', short: '1863', from: '1863-01-01', to: '1863-12-31' },
    { id: '1864', label: '1864', short: '1864', from: '1864-01-01', to: '1864-12-31' },
    { id: '1865', label: '1865', short: '1865', from: '1865-01-01', to: '1865-06-30' }
  ];
  U.eraFor = iso => U.ERAS.find(e => iso <= e.to) || U.ERAS[U.ERAS.length - 1];

  // ---- Who led a unit, and how big it was, on a given day ----
  U.surname = name => {
    const n = String(name || '').split(',')[0].replace(/\([^)]*\)/g, ' ').replace(/[“”"][^“”"]*[“”"]/g, ' ').replace(/\s+/g, ' ').trim();
    const parts = n.split(' ').filter(w => !/^(Jr\.?|Sr\.?|III|II)$/.test(w));
    return parts[parts.length - 1] || '';
  };
  U.commanderAt = (u, iso) => {
    const list = u.commanders || [];
    let cur = null;
    for (const c of list) if (c.from <= iso) cur = c;
    if (!cur && list.length) cur = list[0];
    if (cur) return cur.name;
    return u.commander || '';
  };
  // The latest figure on or before the date. If the first figure comes a little later
  // (for example, a count taken on the day of the battle), it is used for the weeks before it.
  U.strengthAt = (u, iso) => {
    const list = (u.strength || []).filter(s => !s.loss);
    let cur = null;
    // On a day with two figures (for example infantry and cavalry), the first one listed is used.
    for (const s of list) if (s.asOf <= iso && !(cur && cur.asOf === s.asOf)) cur = s;
    if (!cur && list.length && U.day(list[0].asOf) - U.day(iso) <= 45) cur = list[0];
    return cur;
  };
  // For the marker on the map: only a figure from the last three months, so an old count is never shown as current.
  U.strengthNow = (u, iso) => {
    const s = U.strengthAt(u, iso);
    return s && U.day(iso) - U.day(s.asOf) <= 90 ? s : null;
  };

  // ---- Unit positions ----
  // Where a unit is on a given day: on a dated point if the track has one,
  // otherwise part way between the dated points before and after (estimated).
  U.unitAt = (u, iso) => {
    const t = u.track;
    const d = U.day(iso);
    if (d <= U.day(t[0].date)) return { at: t[0].at, place: t[0].place, exact: t[0].exact && iso === t[0].date, point: t[0] };
    for (let i = 0; i < t.length - 1; i++) {
      const a = t[i], b = t[i + 1];
      const da = U.day(a.date), db = U.day(b.date);
      if (d === da) return { at: a.at, place: a.place, exact: a.exact, point: a };
      if (d > da && d < db) {
        // Between two dated reports. When the reports are weeks apart, an army usually sat in camp and
        // then marched, so it stays put and moves only in the last stretch, at about 14 km a day
        // (never less than 4 days). Short gaps are simply drawn as a straight line.
        const km = Math.hypot((b.at[0] - a.at[0]) * 111 * Math.cos(a.at[1] * Math.PI / 180), (b.at[1] - a.at[1]) * 111);
        const gap = db - da;
        const travel = gap > 21 ? Math.min(gap, Math.max(4, Math.ceil(km / 14))) : gap;
        const leave = db - travel;
        const f = d <= leave ? 0 : (d - leave) / travel;
        const same = a.at[0] === b.at[0] && a.at[1] === b.at[1];
        return {
          at: [a.at[0] + (b.at[0] - a.at[0]) * f, a.at[1] + (b.at[1] - a.at[1]) * f],
          place: same || f === 0 ? a.place : `between ${a.place} and ${b.place}`,
          exact: same && a.exact && b.exact, between: [a, b]
        };
      }
    }
    const z = t[t.length - 1];
    return { at: z.at, place: z.place, exact: z.exact && iso === z.date, point: z, after: true };
  };
})();
