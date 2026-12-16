// Ties the map, the card, the key, and the timeline together.
(function () {
  'use strict';
  const U = window.CWU, CW = window.CW, MV = window.CWMap, P = window.CWPanels;
  const $ = id => document.getElementById(id);

  const START = U.ERAS[0].from, END = U.ERAS[U.ERAS.length - 1].to;
  const S = { iso: '1860-11-06', mode: 'auto', selected: null, chapter: 'election', playing: false, era: U.ERAS[0], allEvents: false };
  // The slider covers one era at a time; its zero point moves with the era.
  let D0 = U.day(S.era.from);
  const eventsByDate = {};
  for (const e of CW.events) (eventsByDate[e.date] = eventsByDate[e.date] || []).push(e);

  const effMode = () => (S.mode === 'auto' ? (S.iso < '1860-12-20' ? 'election' : 'status') : S.mode);

  function highlight() {
    const sel = S.selected;
    if (!sel) return [];
    if (sel.type === 'state') return [sel.id];
    if (sel.type === 'event') { const e = CW.events.find(x => x.id === sel.id); return (e && e.states) || []; }
    return [];
  }

  function refresh(opts = {}) {
    const mode = effMode();
    MV.update({ iso: S.iso, mode, selected: S.selected, highlight: highlight(), allEvents: S.allEvents });
    P.renderLegend(mode, S.iso);
    P.renderEvList(S.iso, S.selected && S.selected.type === 'event' ? S.selected.id : null);
    P.markTimeline(S.iso, S.chapter);
    $('date').value = U.day(S.iso) - D0;
    $('date').setAttribute('aria-valuetext', U.longDate(S.iso));
    $('dateout').textContent = U.longDate(S.iso);
    updateShowing();
    if (!opts.keepCard) renderCard();
    updateZoomNote();
  }

  function renderCard() {
    const sel = S.selected;
    if (!sel) return P.showHome(S.iso);
    if (sel.type === 'event') P.showEvent(CW.events.find(e => e.id === sel.id), S.iso);
    else if (sel.type === 'unit') { const u = CW.units.find(x => x.id === sel.id); P.showUnit(u, S.iso, U.unitAt(u, S.iso)); }
    else if (sel.type === 'state') P.showState(sel.id, S.iso, effMode());
  }

  function updateShowing() {
    const z = MV.map ? MV.map.getZoom() : 3.4;
    $('showing').innerHTML = `<b>${U.levelName(z)}</b> · ${U.longDate(S.iso)}`;
  }

  // A note that appears when something on this date only shows at a closer zoom.
  function updateZoomNote() {
    const note = $('zoomnote');
    if (!MV.map) return;
    const z = MV.map.getZoom();
    // A chosen battle that has a close-up: offer to zoom into it.
    const sel = S.selected && S.selected.type === 'event' && CW.events.find(e => e.id === S.selected.id);
    if (sel && (sel.levels || []).includes('closeup') && sel.view && sel.view.zoom >= 8.7 && z < 8.7) {
      if (note.dataset.unit === `ev:${sel.id}` && !note.hidden) return;
      note.dataset.unit = `ev:${sel.id}`;
      note.innerHTML = `${U.esc(sel.short || sel.title)} has a close-up with the units on the field. <button type="button" class="btn">Zoom in</button>`;
      note.querySelector('button').onclick = () => MV.fly(sel.view, padding());
      note.hidden = false;
      return;
    }
    const active = CW.units.filter(u => u.from <= S.iso && S.iso <= u.to && !u.parent);
    const hidden = active.find(u => U.levelOpacity(u.levels, z) < 0.05 && z < 8.7);
    if (!hidden) { note.hidden = true; note.innerHTML = ''; return; }
    const pos = U.unitAt(hidden, S.iso);
    const target = hidden.levels.includes('region') ? 7.4 : 11;
    if (note.dataset.unit === hidden.id && !note.hidden) return;
    note.dataset.unit = hidden.id;
    note.innerHTML = `Zoom in to see ${U.esc(hidden.name)}${hidden.levels.includes('closeup') ? ' and the forts around it' : ''}. <button type="button" class="btn">Zoom there</button>`;
    note.querySelector('button').onclick = () => MV.fly({ center: pos.at, zoom: target }, padding());
    note.hidden = false;
  }

  // On phones the card covers the bottom of the map, so the camera aims at the part still showing.
  function padding() {
    if (!U.isPhone()) return { top: 20, bottom: 20, left: 20, right: 20 };
    const map = $('mapwrap').getBoundingClientRect();
    // Work out where the sheet will rest, not where it is now, since it may still be sliding.
    const ih = window.innerHeight;
    const timeH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--time-h')) || 120;
    const shown = { closed: 0, peek: 96 + timeH, half: 0.48 * ih, full: 0.88 * ih }[P.sheetState()] || 0;
    const covered = shown ? Math.max(0, map.bottom - (ih - shown)) : 0;
    const usable = map.height - covered;
    const bottom = Math.min(covered + 10, map.height * 0.6);
    return { top: usable > 300 ? 60 : 20, bottom: Math.round(bottom), left: 12, right: 12 };
  }

  function setEra(era) {
    S.era = era;
    D0 = U.day(era.from);
    P.buildTimeline(era.from, era.to, era.id);
    setTimeHeight();
  }

  function setDate(iso, opts = {}) {
    if (iso < START) iso = START;
    if (iso > END) iso = END;
    S.iso = iso;
    const era = U.eraFor(iso);
    if (era.id !== S.era.id) setEra(era);
    // The chapter shown is the latest one that has started.
    let ch = CW.chapters[0].id;
    for (const c of CW.chapters) if (c.date <= iso) ch = c.id;
    S.chapter = ch;
    refresh(opts);
    if (!opts.quiet) writeHash();
  }

  function viewFor(e) {
    if (e.view) return e.view;
    if (!e.place) return null;
    const lv = e.levels || [];
    const zoom = lv.includes('country') ? 4.4 : lv.includes('region') ? 7.4 : 11;
    return { center: e.place.at, zoom };
  }

  function select(sel) {
    if (!sel) { S.selected = null; refresh(); writeHash(); return; }
    if (sel.type === 'event') {
      const e = CW.events.find(x => x.id === sel.id);
      if (!e) return;
      S.selected = { type: 'event', id: e.id };
      if (sel.setDate) setDate(e.date); else refresh();
      if (sel.fly) { const v = viewFor(e); if (v) MV.fly(v, padding()); }
    } else if (sel.type === 'unit') {
      const u = CW.units.find(x => x.id === sel.id);
      if (!u) return;
      S.selected = { type: 'unit', id: u.id };
      if (S.iso < u.from || S.iso > u.to) setDate(u.from); else refresh();
      if (!sel.fromMap) {
        const pos = U.unitAt(u, S.iso);
        const z = MV.map.getZoom();
        const want = u.levels.includes('closeup') && !u.levels.includes('region') ? 11 : Math.max(z, 6.4);
        if (U.levelOpacity(u.levels, z) < 0.5 || !MV.map.getBounds().contains(pos.at)) MV.fly({ center: pos.at, zoom: want }, padding());
      }
    } else if (sel.type === 'state') {
      S.selected = { type: 'state', id: sel.id };
      refresh();
      const st = CW.states[sel.id];
      if (!sel.fromMap && st && st.label && !MV.map.getBounds().contains(st.label)) MV.fly({ center: st.label, zoom: 5.2 }, padding());
    }
    writeHash();
    if (U.isPhone() && ['closed', 'peek'].includes(P.sheetState())) P.sheet('half');
  }

  // A phone shows a narrow strip of map, so a chapter's view leans toward its main event and pulls back a little.
  function chapterView(c) {
    if (!U.isPhone()) return c.view;
    const e = c.event && CW.events.find(x => x.id === c.event);
    if (!e || !e.place || c.view.zoom >= 10) return c.view;
    const [x0, y0] = c.view.center, [x1, y1] = e.place.at;
    return { center: [x0 + (x1 - x0) * 0.6, y0 + (y1 - y0) * 0.6], zoom: c.view.zoom - 0.4 };
  }

  function goChapter(c) {
    stop();
    S.selected = c.event ? { type: 'event', id: c.event } : null;
    setDate(c.date);
    S.chapter = c.id;
    P.markTimeline(S.iso, S.chapter);
    if (U.isPhone() && P.sheetState() === 'closed') P.sheet('peek');
    MV.fly(chapterView(c), padding());
  }

  // ---------- Play ----------
  let timer = null;
  const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4v16l13-8z"/></svg>';
  const PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>';
  function setPlayButton() {
    const b = $('play');
    b.innerHTML = S.playing ? PAUSE_ICON : PLAY_ICON;
    b.setAttribute('aria-label', S.playing ? 'Pause the timeline' : 'Play the timeline');
  }
  // Play moves from one event to the next. Between events the date runs forward at a pace that
  // depends on the gap (a long quiet stretch is not skipped, but it does not drag either), and the
  // camera glides to where the next event happens before it happens. At each event, Play stops long
  // enough to read the card.
  const SPEEDS = [{ k: 0.6, label: '0.5×', name: 'slow' }, { k: 1, label: '1×', name: 'normal' }, { k: 1.8, label: '2×', name: 'fast' }];
  let speedIx = 1;
  try { const v = +localStorage.getItem('cw-speed'); if (v >= 0 && v < SPEEDS.length && localStorage.getItem('cw-speed') !== null) speedIx = v; } catch (e) { /* storage may be blocked */ }
  function setSpeedButton() {
    const b = $('speed');
    b.textContent = SPEEDS[speedIx].label;
    b.setAttribute('aria-label', `Play speed: ${SPEEDS[speedIx].name}. Press to change.`);
  }
  let raf = 0, follow = true;
  function stop() {
    if (!S.playing) { clearTimeout(timer); cancelAnimationFrame(raf); return; }
    S.playing = false; clearTimeout(timer); cancelAnimationFrame(raf); setPlayButton();
    writeHash();
  }
  // Events Play stops at: the ones shown on the whole-country or region map (close-up moments are
  // left for the close-up itself), plus events with no place, such as an election.
  const stops = {};
  for (const e of CW.events) {
    const lv = e.levels || [];
    if (!e.place || !lv.length || lv.includes('country') || lv.includes('region')) (stops[e.date] = stops[e.date] || []).push(e);
  }
  const stopDates = Object.keys(stops).sort();
  // Where the camera goes for an event during Play: never closer than the region view, so the
  // viewer keeps their bearings.
  function playView(e) {
    const v = viewFor(e);
    if (!v) return null;
    const lv = e.levels || [];
    const zoom = lv.includes('country') && !lv.includes('region') ? Math.min(v.zoom, 5) : Math.min(v.zoom, 6.4);
    return { center: v.center, zoom: Math.max(zoom, 3.6) };
  }
  function play() {
    if (S.iso >= END) setDate(START);
    S.playing = true;
    follow = true;
    setPlayButton();
    const k = () => SPEEDS[speedIx].k;
    const atStop = (list, i) => {
      if (!S.playing) return;
      const e = list[i];
      S.selected = { type: 'event', id: e.id };
      setDate(e.date, { quiet: true });
      MV.flash(e.id);
      if (follow) MV.follow(playView(e), padding(), 1000 / k());
      // Long enough to read the card's first lines; a little longer for battles.
      const hold = (e.kind === 'battle' ? 4200 : 3600) / k();
      timer = setTimeout(() => (i + 1 < list.length ? atStop(list, i + 1) : run()), hold);
    };
    const run = () => {
      if (!S.playing) return;
      const next = stopDates.find(d => d > S.iso);
      const target = next || END;
      const from = U.day(S.iso), to = U.day(target);
      const gap = to - from;
      if (gap <= 0) return stop();
      // A week takes about a second; months take a few seconds; nothing takes more than five.
      const ms = Math.min(5000, Math.max(900, 700 + gap * 28)) / k();
      // Head for the next event's place while the date runs.
      const ev = next && stops[next][0];
      if (ev && follow) MV.follow(playView(ev), padding(), Math.min(ms, 2200));
      const t0 = performance.now();
      let shown = from;
      const tick = now => {
        if (!S.playing) return;
        const t = Math.min(1, (now - t0) / ms);
        const d = from + Math.floor(gap * t);
        if (d !== shown && d < to) { shown = d; setDate(U.iso(d), { keepCard: true, quiet: true }); }
        if (t < 1) { raf = requestAnimationFrame(tick); return; }
        if (next) atStop(stops[next], 0); else { setDate(END, { quiet: true }); stop(); }
      };
      raf = requestAnimationFrame(tick);
    };
    // Starting on an event's date shows that event first.
    if (stops[S.iso] && !(S.selected && S.selected.type === 'event' && stops[S.iso].some(e => e.id === S.selected.id))) atStop(stops[S.iso], 0);
    else run();
  }

  // ---------- Address bar (#event-id, #unit-id, #state-SC, #ch-sumter) ----------
  let hashLock = false;
  function writeHash() {
    if (hashLock) return;
    const sel = S.selected;
    const h = !sel ? '' : sel.type === 'state' ? `state-${sel.id}` : sel.id;
    const url = location.pathname + location.search + (h ? `#${h}` : '');
    try { history.replaceState(null, '', url); } catch (e) { /* some frames do not allow it */ }
  }
  function readHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return false;
    hashLock = true;
    try {
      if (h.startsWith('ch-')) { const c = CW.chapters.find(x => x.id === h.slice(3)); if (c) { goChapter(c); return true; } }
      if (h.startsWith('state-') && CW.states[h.slice(6)]) { select({ type: 'state', id: h.slice(6) }); return true; }
      if (CW.events.some(e => e.id === h)) { select({ type: 'event', id: h, fly: true, setDate: true }); return true; }
      if (CW.units.some(u => u.id === h)) { select({ type: 'unit', id: h }); return true; }
    } finally { hashLock = false; }
    return false;
  }

  // ---------- Board mode ----------
  function setBoard(on) {
    document.documentElement.classList.toggle('board', on);
    $('btn-board').setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('cw-board', on ? '1' : ''); } catch (e) { /* storage may be blocked */ }
    setTimeout(() => { MV.resize(); MV.onZoom(); }, 50);
  }

  function setTimeHeight() {
    document.documentElement.style.setProperty('--time-h', `${$('timeline').offsetHeight}px`);
  }

  // ---------- Start ----------
  function start() {
    P.init({
      onSelect: sel => { stop(); select(sel); },
      onChapter: goChapter,
      onEra: era => {
        stop();
        if (era.id === S.era.id) return;
        // Jump to the first chapter of that year, or its first day.
        const c = CW.chapters.find(x => x.date >= era.from && x.date <= era.to);
        if (c) goChapter(c); else { S.selected = null; setDate(era.from); }
      },
      onAction: (act, data) => {
        if (act === 'colorby') {
          S.mode = data.mode;
          const r = document.querySelector(`input[name=colorby][value=${data.mode}]`);
          if (r) r.checked = true;
          refresh({ keepCard: true });
        }
        if (act === 'goto') {
          const e = CW.events.find(x => x.id === data.id);
          const v = e && viewFor(e);
          if (v) MV.fly(v, padding());
        }
      }
    });
    setEra(S.era);
    P.renderSymbols(MV.ICONS);
    setPlayButton();

    MV.onView = () => { updateShowing(); updateZoomNote(); };
    // If the map has not drawn after 20 seconds, say what to try.
    const slow = setTimeout(() => {
      const L = $('loading');
      if (!L.hidden && !L.classList.contains('failed')) L.textContent = 'The map is taking a long time. Try reloading the page. If it still does not draw, turn on "Use graphics acceleration when available" in Chrome\u2019s System settings.';
    }, 20000);
    MV.init({
      padding: 24,
      onSelect: sel => { stop(); select(sel); },
      onFail: why => {
        $('loading').classList.add('failed');
        $('loading').textContent = why === 'webgl'
          ? 'This browser cannot draw the map because WebGL is off. In Chrome, open Settings, then System, and turn on "Use graphics acceleration when available", then reload.'
          : 'The map could not start in this browser. Try reloading the page.';
        // The key, the list of events, and the cards still work without the map.
        try { if (!readHash()) refresh(); } catch (e) { /* leave the message showing */ }
      },
      onLoad: () => {
        clearTimeout(slow);
        $('loading').hidden = true;
        if (U.isPhone()) MV.map.fitBounds([[-124.8, 24.3], [-66.9, 49.4]], { padding: padding(), duration: 0 });
        if (!readHash()) refresh();
      }
    });

    $('date').addEventListener('input', e => { stop(); setDate(U.iso(D0 + +e.target.value), { keepCard: true }); renderCard(); });
    $('play').addEventListener('click', () => (S.playing ? stop() : play()));
    setSpeedButton();
    $('speed').addEventListener('click', () => {
      speedIx = (speedIx + 1) % SPEEDS.length;
      setSpeedButton();
      try { localStorage.setItem('cw-speed', String(speedIx)); } catch (e) { /* storage may be blocked */ }
    });
    // If the person moves the map during Play, the camera stops following so it does not fight them.
    MV.onUserMove = () => { if (S.playing) follow = false; };
    $('btn-home').addEventListener('click', () => MV.home(padding()));
    $('btn-board').addEventListener('click', () => setBoard(!document.documentElement.classList.contains('board')));
    $('btn-key').addEventListener('click', () => {
      const open = !$('key').classList.contains('open');
      $('key').classList.toggle('open', open);
      $('btn-key').setAttribute('aria-expanded', String(open));
    });
    $('key').addEventListener('click', e => {
      if (e.target.closest('button') && window.matchMedia('(max-width: 1120px)').matches) {
        $('key').classList.remove('open');
        $('btn-key').setAttribute('aria-expanded', 'false');
      }
    });
    $('allevents').addEventListener('change', e => { S.allEvents = e.target.checked; refresh({ keepCard: true }); });
    for (const r of document.querySelectorAll('input[name=colorby]')) {
      r.addEventListener('change', () => { S.mode = r.value; refresh({ keepCard: true }); });
    }
    document.addEventListener('keydown', e => {
      const t = e.target;
      const typing = t.closest && t.closest('input, textarea, select, button, a, [contenteditable]');
      if (e.key === 'Escape') {
        if ($('key').classList.contains('open')) { $('key').classList.remove('open'); $('btn-key').setAttribute('aria-expanded', 'false'); return; }
        if (U.isPhone()) P.sheet('closed'); else select(null);
        return;
      }
      if (typing && t.id !== 'date') return;
      if (e.key === ' ' && t.id !== 'date') { e.preventDefault(); S.playing ? stop() : play(); }
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && t.id !== 'date') {
        e.preventDefault(); stop();
        const n = (e.shiftKey ? 7 : 1) * (e.key === 'ArrowLeft' ? -1 : 1);
        setDate(U.iso(U.day(S.iso) + n), { keepCard: true }); renderCard();
      }
    });
    window.addEventListener('hashchange', readHash);
    window.addEventListener('resize', setTimeHeight);
    setTimeHeight();
    try { if (localStorage.getItem('cw-board') === '1') setBoard(true); } catch (e) { /* ignore */ }
    if (new URLSearchParams(location.search).get('board') === '1') setBoard(true);
    P.showHome(S.iso);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
