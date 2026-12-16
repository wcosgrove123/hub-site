// The map: base layers, state colors, and the markers for places, events, and units.
// Markers are HTML buttons, so they can be reached with the keyboard and read by screen readers,
// and so the map needs no downloaded fonts.
(function () {
  'use strict';
  const U = window.CWU;
  const MV = (window.CWMap = {});
  const CW = window.CW;
  const US_BOUNDS = [[-124.8, 24.3], [-66.9, 49.4]];

  let map, onSelect, loaded = false;
  let current = { iso: '1860-11-06', mode: 'election', selected: null, highlight: [] };
  const markers = { labels: [], events: [], units: [] };

  // ---------- Icons ----------
  const ICONS = {
    battle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.2 5.6 5.8-1.8-3.3 5.2 5.3 3-6 .7.9 6-4.9-3.6L7.1 21l.9-6-6-.7 5.3-3L4 5.8l5.8 1.8z"/></svg>',
    politics: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2 2 7v2h20V7zM4 10h2v8H4zm4.7 0h2v8h-2zm4.6 0h2v8h-2zM18 10h2v8h-2zM2 19h20v3H2z"/></svg>',
    military: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 2h2v20H5zm3 1h11l-2.5 4L19 11H8z"/></svg>'
  };
  MV.ICONS = ICONS;

  // ---------- Setup ----------
  MV.init = function (opts) {
    onSelect = opts.onSelect;
    const B = CW.basemap;
    const style = {
      version: 8,
      sources: {
        context: { type: 'geojson', data: B.context },
        states: { type: 'geojson', data: B.states, promoteId: 'id' },
        later: { type: 'geojson', data: B.later || { type: 'FeatureCollection', features: [] }, promoteId: 'id' },
        lakes: { type: 'geojson', data: B.lakes },
        rivers: { type: 'geojson', data: B.rivers },
        harbor: { type: 'geojson', data: B.harborLand || { type: 'FeatureCollection', features: [] } },
        trails: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } },
        routes: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } }
      },
      layers: [
        { id: 'sea', type: 'background', paint: { 'background-color': '#dfe8ec' } },
        { id: 'context', type: 'fill', source: 'context', paint: { 'fill-color': '#f3f0e9' } },
        { id: 'context-line', type: 'line', source: 'context', paint: { 'line-color': '#c9c3b6', 'line-width': 0.6 } },
        { id: 'states-fill', type: 'fill', source: 'states', paint: { 'fill-color': ['coalesce', ['feature-state', 'color'], '#e6e1d4'], 'fill-opacity': 1 } },
        { id: 'states-hatch', type: 'fill', source: 'states', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'fill-pattern': 'hatch', 'fill-opacity': 0.75 } },
        // West Virginia and Nevada: colored like the area they were part of until they joined, then on their own.
        { id: 'later-fill', type: 'fill', source: 'later', paint: { 'fill-color': ['coalesce', ['feature-state', 'color'], '#e6e1d4'], 'fill-opacity': 1 } },
        { id: 'later-hatch', type: 'fill', source: 'later', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'fill-pattern': 'hatch', 'fill-opacity': 0.75 } },
        // Close up, the state color is lightened so place names and markers stay easy to read.
        { id: 'wash', type: 'fill', source: 'states', minzoom: 8.5, paint: { 'fill-color': '#fbfaf6', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8.8, 0, 10.2, 0.55] } },
        { id: 'lakes', type: 'fill', source: 'lakes', paint: { 'fill-color': '#dfe8ec' } },
        { id: 'rivers', type: 'line', source: 'rivers', paint: { 'line-color': '#9fbfd3', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.6, 8, 2] } },
        { id: 'states-line', type: 'line', source: 'states', paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.8, 8, 2.2] } },
        { id: 'later-line', type: 'line', source: 'later', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.8, 8, 2.2] } },
        { id: 'later-hl', type: 'line', source: 'later', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'line-color': '#1b1f24', 'line-opacity': 0.55, 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 1.4, 8, 2.2] } },
        { id: 'states-hl', type: 'line', source: 'states', filter: ['in', ['get', 'id'], ['literal', []]], paint: { 'line-color': '#1b1f24', 'line-opacity': 0.55, 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 1.4, 8, 2.2] } },
        { id: 'harbor-land', type: 'fill', source: 'harbor', filter: ['==', ['get', 'kind'], 'land'], minzoom: 7, paint: { 'fill-color': '#c4d6ea', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 7.5, 0, 8.5, 1] } },
        { id: 'harbor-hatch', type: 'fill', source: 'harbor', filter: ['==', ['get', 'kind'], 'land'], minzoom: 7, layout: { visibility: 'none' }, paint: { 'fill-pattern': 'hatch', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 7.5, 0, 8.5, 0.75] } },
        { id: 'harbor-wash', type: 'fill', source: 'harbor', filter: ['==', ['get', 'kind'], 'land'], minzoom: 8.5, paint: { 'fill-color': '#fbfaf6', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8.8, 0, 10.2, 0.55] } },
        { id: 'harbor-water', type: 'fill', source: 'harbor', filter: ['==', ['get', 'kind'], 'water'], minzoom: 7, paint: { 'fill-color': '#dfe8ec', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 7.5, 0, 8.5, 1] } },
        { id: 'trails', type: 'line', source: 'trails', layout: { 'line-cap': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.5, 8, 2.5], 'line-opacity': ['interpolate', ['linear'], ['zoom'], 4.8, 0, 5.6, 0.5, 8.4, 0.5, 9.2, 0] } },
        { id: 'routes-rail-base', type: 'line', source: 'routes', filter: ['==', ['get', 'how'], 'rail'], paint: { 'line-color': ['get', 'color'], 'line-width': 5, 'line-opacity': ['interpolate', ['linear'], ['zoom'], 4.8, 0, 5.6, 0.95] } },
        { id: 'routes-rail-ties', type: 'line', source: 'routes', filter: ['==', ['get', 'how'], 'rail'], paint: { 'line-color': '#ffffff', 'line-width': 2, 'line-dasharray': [2, 2], 'line-opacity': ['interpolate', ['linear'], ['zoom'], 4.8, 0, 5.6, 1] } },
        { id: 'routes-march', type: 'line', source: 'routes', filter: ['==', ['get', 'how'], 'march'], layout: { 'line-cap': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': 3.5, 'line-dasharray': [2, 1.5], 'line-opacity': ['interpolate', ['linear'], ['zoom'], 4.8, 0, 5.6, 0.95] } }
      ]
    };

    // Without WebGL the map cannot draw. Say so instead of waiting forever.
    const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
    if (!gl || !window.maplibregl) { opts.onFail && opts.onFail('webgl'); return; }
    try {
    map = new maplibregl.Map({
      container: 'map', style, bounds: US_BOUNDS, fitBoundsOptions: { padding: opts.padding || 20 },
      minZoom: 1.8, maxZoom: 14, maxBounds: [[-175, -10], [-25, 75]],
      dragRotate: false, pitchWithRotate: false, touchPitch: false, renderWorldCopies: false,
      attributionControl: false, fadeDuration: 0, cooperativeGestures: false
    });
    } catch (e) { map = null; opts.onFail && opts.onFail(/webgl/i.test(String(e && e.message)) ? 'webgl' : 'error'); return; }
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
    map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: 'U.S. Census Bureau · Natural Earth · GSHHG' }), 'bottom-right');
    MV.map = map;

    // Some browsers only fail to draw after the map starts. Report that once, the same way.
    map.on('error', e => {
      const msg = String((e && e.error && e.error.message) || '');
      if (!loaded && /webgl/i.test(msg) && opts.onFail) opts.onFail('webgl');
    });
    map.on('styleimagemissing', e => { if (e.id === 'hatch') addHatch(); });
    map.on('load', () => {
      loaded = true;
      if (!map.hasImage('hatch')) addHatch();
      buildLabels();
      buildEvents();
      buildUnits();
      MV.update(current);
      opts.onLoad && opts.onLoad();
    });
    // A drag, pinch, or scroll by the person (not a camera move by the app).
    map.on('movestart', e => { if (e.originalEvent && MV.onUserMove) MV.onUserMove(); });
    let pending = false;
    map.on('move', () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; MV.onZoom(); });
    });
    map.on('click', 'states-fill', e => {
      if (e.defaultPrevented) return;
      let id = e.features && e.features[0] && e.features[0].properties.id;
      // A tap inside West Virginia or Nevada picks that state once it has joined.
      const later = map.queryRenderedFeatures(e.point, { layers: ['later-fill'] })[0];
      if (later) {
        const s = CW.states[later.properties.id];
        if (s && (!s.joined || current.iso >= s.joined)) id = later.properties.id;
      }
      if (id) onSelect({ type: 'state', id, fromMap: true });
    });
    map.on('mousemove', 'states-fill', () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'states-fill', () => { map.getCanvas().style.cursor = ''; });
    return map;
  };

  function addHatch() {
    const size = 8, ratio = 2, px = size * ratio;
    const data = new Uint8Array(px * px * 4);
    for (let y = 0; y < px; y++) for (let x = 0; x < px; x++) {
      const on = ((x + y) % px) < 3;
      const i = (y * px + x) * 4;
      if (on) { data[i] = 31; data[i + 1] = 78; data[i + 2] = 133; data[i + 3] = 200; }
    }
    map.addImage('hatch', { width: px, height: px, data }, { pixelRatio: ratio });
  }

  const KEEP_DAYS = 150;
  MV.KEEP_DAYS = KEEP_DAYS;

  // ---------- Markers ----------
  function addMarker(el, at, list, extra) {
    const m = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(at).addTo(map);
    const rec = Object.assign({ el, m, opacity: -1 }, extra);
    list.push(rec);
    return rec;
  }

  function buildLabels() {
    for (const [id, s] of Object.entries(CW.states)) {
      if (s.noLabel) continue;
      const el = U.el('div', 'lbl state', s.name);
      el.setAttribute('aria-hidden', 'true');
      addMarker(el, s.label, markers.labels, { kind: 'state', id, s, small: !!s.abbr, levels: ['country', 'region'], stateLabel: true });
    }
    for (const p of CW.places) {
      const cls = ['lbl', p.water ? 'water' : p.quiet ? 'quiet' : 'place', p.big ? 'big' : '', p.capital === 'US' ? 'capital' : ''].join(' ');
      const el = U.el('div', cls, p.name);
      el.setAttribute('aria-hidden', 'true');
      addMarker(el, p.at, markers.labels, { kind: 'place', levels: p.levels });
    }
  }

  function buildEvents() {
    for (const e of CW.events) {
      if (!e.place || !(e.levels || []).length) continue;
      const el = U.el('button', `ev ${e.kind}`);
      el.type = 'button';
      el.innerHTML = `<span class="dot">${ICONS[e.kind]}</span><span class="t"></span>`;
      el.querySelector('.t').textContent = e.short || e.title;
      el.setAttribute('aria-label', `${e.title}, ${U.dateRange(e.date, e.end)}`);
      el.title = e.title;
      el.addEventListener('click', ev => { ev.stopPropagation(); onSelect({ type: 'event', id: e.id, fromMap: true }); });
      addMarker(el, e.place.at, markers.events, { e, levels: e.levels });
    }
  }

  function buildUnits() {
    for (const u of CW.units) {
      const el = U.el('button', `unit ${u.side.toLowerCase()} ${u.level}`);
      el.type = 'button';
      el.innerHTML = '<span class="chip"><span class="ico" aria-hidden="true"></span><span class="txt"><span class="nm"></span><span class="n"></span></span></span>';
      el.querySelector('.nm').textContent = u.short || u.name;
      el.title = u.name;
      el.addEventListener('click', ev => { ev.stopPropagation(); onSelect({ type: 'unit', id: u.id, fromMap: true }); });
      addMarker(el, u.track[0].at, markers.units, { u, levels: u.levels });
    }
  }

  function setOpacity(rec, o) {
    if (Math.abs(rec.opacity - o) < 0.01) return;
    rec.opacity = o;
    rec.el.style.opacity = o;
    const hidden = o < 0.05;
    rec.el.style.visibility = hidden ? 'hidden' : 'visible';
    rec.el.style.pointerEvents = o < 0.5 ? 'none' : '';
    if (rec.el.tagName === 'BUTTON') rec.el.tabIndex = hidden ? -1 : 0;
  }

  // Called on every move: fades markers in and out by zoom level.
  MV.onZoom = function () {
    if (!map) return;
    const z = map.getZoom();
    for (const r of markers.labels) {
      let o = U.levelOpacity(r.levels, z);
      if (r.stateLabel) {
        o = Math.min(o, z > 7.6 ? Math.max(0, (8.3 - z) / 0.7) : 1);
        r.el.textContent = z < 4.6 && r.s.abbr ? r.s.abbr : r.s.name;
        r.el.classList.toggle('small', z < 4.6 && r.small);
      }
      setOpacity(r, o);
    }
    const iso = current.iso;
    for (const r of markers.events) {
      // Events stay on the map for a few months, then step aside for newer ones (unless "keep every event" is on).
      const age = U.day(iso) - U.day(r.e.end || r.e.date);
      const shown = r.e.date <= iso && (current.allEvents || age <= KEEP_DAYS);
      const sel = current.selected && current.selected.type === 'event' && current.selected.id === r.e.id;
      setOpacity(r, shown || sel ? U.levelOpacity(r.levels, z) : 0);
    }
    for (const r of markers.units) {
      const shown = r.u.from <= iso && iso <= r.u.to;
      r.wanted = shown ? U.levelOpacity(r.levels, z) : 0;
      setOpacity(r, r.wanted);
    }
    clusterUnits(z);
    declutter();
    MV.onView && MV.onView(z);
  };

  // At the whole-country zoom, armies that sit on top of each other are shown as one marker per side.
  const clusters = new Map();
  function clusterUnits(z) {
    const live = z > 6.2 ? [] : markers.units.filter(r => r.wanted > 0.05 && r.u.level === 'army');
    const groups = [];
    for (const r of live) {
      const p = map.project(r.m.getLngLat());
      let g = groups.find(g => g.side === r.u.side && Math.hypot(g.p.x - p.x, g.p.y - p.y) < 70);
      if (!g) groups.push(g = { side: r.u.side, p, members: [] });
      g.members.push(r);
    }
    const keep = new Set();
    for (const g of groups) {
      if (g.members.length < 2) continue;
      const key = g.members.map(r => r.u.id).sort().join('+');
      keep.add(key);
      const lng = g.members.reduce((t, r) => t + r.m.getLngLat().lng, 0) / g.members.length;
      const lat = g.members.reduce((t, r) => t + r.m.getLngLat().lat, 0) / g.members.length;
      for (const r of g.members) setOpacity(r, 0);
      let c = clusters.get(key);
      if (!c) {
        const el = U.el('button', `unit army cluster ${g.side.toLowerCase()}`);
        el.type = 'button';
        const sideName = g.side === 'US' ? 'Union' : 'Confederate';
        el.innerHTML = '<span class="chip"><span class="ico" aria-hidden="true"></span><span class="txt"><span class="nm"></span><span class="n"></span></span></span>';
        el.querySelector('.nm').textContent = `${g.members.length} ${sideName} armies`;
        el.querySelector('.n').textContent = 'zoom in for each';
        el.title = g.members.map(r => r.u.name).join(', ');
        el.setAttribute('aria-label', `${g.members.length} ${sideName} armies: ${el.title}. Zoom in to see each one.`);
        el.addEventListener('click', ev => {
          ev.stopPropagation();
          const ll = c.m.getLngLat();
          map.flyTo({ center: ll, zoom: 7, duration: U.reduceMotion() ? 0 : 1200 });
        });
        c = { el, m: new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat([lng, lat]).addTo(map), opacity: -1, cluster: true };
        clusters.set(key, c);
      } else c.m.setLngLat([lng, lat]);
      setOpacity(c, Math.max(...g.members.map(r => r.wanted)));
    }
    for (const [key, c] of clusters) if (!keep.has(key)) { c.m.remove(); clusters.delete(key); }
  }

  // Keeps markers and names from sitting on top of each other.
  // Events and forces are nudged to a free spot nearby; place names that would be covered are hidden.
  const PRI = { battle: 60, politics: 55, military: 50, army: 58, garrison: 57, fleet: 54, corps: 52, force: 50, division: 48, brigade: 46, regiment: 44, battery: 40 };
  function declutter() {
    const items = [];
    const sel = current.selected;
    const add = (r, kind, pri) => { if (r.opacity > 0.05) items.push({ r, kind, pri }); else r.prev = null; };
    for (const r of markers.events) add(r, 'ev', (sel && sel.type === 'event' && sel.id === r.e.id) ? 100 : PRI[r.e.kind] - (r.el.classList.contains('old') ? 20 : 0));
    for (const r of markers.units) add(r, 'unit', (sel && sel.type === 'unit' && sel.id === r.u.id) ? 99 : PRI[r.u.level] || 40);
    for (const c of clusters.values()) add(c, 'unit', 59);
    for (const r of markers.labels) add(r, 'lbl', r.stateLabel ? 25 : r.el.classList.contains('big') ? 35 : r.el.classList.contains('capital') ? 30 : r.el.classList.contains('quiet') || r.el.classList.contains('water') ? 10 : 20);
    // Read every size first, then write, so the browser lays the page out only once.
    for (const it of items) {
      const el = it.r.el;
      it.p = map.project(it.r.m.getLngLat());
      it.w = el.offsetWidth; it.h = el.offsetHeight;
      if (it.kind === 'ev') { const t = el.querySelector('.t'); it.tw = t.offsetWidth; it.th = t.offsetHeight; it.tShown = getComputedStyle(t).display !== 'none' || !el.classList.contains('old'); }
    }
    items.sort((a, b) => b.pri - a.pri);
    const placed = [];
    const hit = rc => placed.some(q => rc.x < q.x + q.w && q.x < rc.x + rc.w && rc.y < q.y + q.h && q.y < rc.y + rc.h);
    const rect = (cx, cy, w, h) => ({ x: cx - w / 2 - 2, y: cy - h / 2 - 2, w: w + 4, h: h + 4 });
    for (const it of items) {
      it.dx = 0; it.dy = 0; it.clash = false; it.nolabel = false;
      if (it.kind === 'lbl') {
        const rc = rect(it.p.x, it.p.y, it.w, it.h);
        if (hit(rc)) it.clash = true; else placed.push(rc);
        continue;
      }
      const s = Math.max(it.h, 20) + 4, sx = it.w * 0.55 + 6;
      const tries = [[0, 0]];
      // The true spot comes first. After that, last time's nudge, so a marker does not hop between spots.
      if (it.r.prev && (it.r.prev[0] || it.r.prev[1])) tries.push(it.r.prev);
      for (let k = 1; k <= 3; k++) tries.push([0, -k * s], [0, k * s], [k * sx, 0], [-k * sx, 0], [k * sx * 0.8, -k * s], [-k * sx * 0.8, -k * s], [k * sx * 0.8, k * s], [-k * sx * 0.8, k * s]);
      let got = null;
      for (const [dx, dy] of tries) {
        const rc = rect(it.p.x + dx, it.p.y + dy, it.w, it.h);
        if (!hit(rc)) { got = { dx, dy, rc }; break; }
      }
      if (!got) got = { dx: 0, dy: 0, rc: rect(it.p.x, it.p.y, it.w, it.h) };
      it.dx = got.dx; it.dy = got.dy;
      it.r.prev = [got.dx, got.dy];
      placed.push(got.rc);
      if (it.kind === 'ev' && it.tw) {
        const lx = it.p.x + it.dx + it.w / 2 + 5 + it.tw / 2;
        const lr = rect(lx, it.p.y + it.dy, it.tw, it.th);
        if (it.pri < 100 && hit(lr)) it.nolabel = true; else placed.push(lr);
      }
    }
    for (const it of items) {
      const el = it.r.el;
      const tr = it.dx || it.dy ? `${Math.round(it.dx)}px ${Math.round(it.dy)}px` : '';
      if (el.style.translate !== tr) el.style.translate = tr;
      el.classList.toggle('moved', !!tr);
      // A thin line back to the true spot, so a nudged marker still shows where it belongs.
      let lead = el.querySelector(':scope > .lead');
      if (tr) {
        if (!lead) { lead = U.el('span', 'lead'); lead.setAttribute('aria-hidden', 'true'); el.prepend(lead); }
        const len = Math.hypot(it.dx, it.dy);
        lead.style.width = `${Math.round(len)}px`;
        lead.style.transform = `rotate(${Math.atan2(-it.dy, -it.dx)}rad)`;
      } else if (lead) lead.remove();
      el.classList.toggle('clash', it.clash);
      if (it.kind === 'ev') el.classList.toggle('nolabel', it.nolabel);
    }
  }

  // ---------- Updating for a new date, color mode, or selection ----------
  MV.colorFor = function (id, iso, mode) {
    const s = CW.states[id];
    if (!s) return U.COLORS.territory;
    if (mode === 'election') {
      // West Virginia and Nevada did not exist in 1860; their land voted (or not) with the area around it.
      if (s.partOf) return MV.colorFor(s.partOf, iso, mode);
      const w = U.electionWinner(s);
      return w ? U.ELECTION_FILL[w] : U.COLORS.noVote;
    }
    if (mode === 'election1864') {
      const w = CW.election1864 && CW.election1864.states[id];
      return w ? U.ELECTION64_FILL[w] : U.COLORS.noVote;
    }
    return U.COLORS[U.stateStatus(s, iso)];
  };

  MV.update = function (state) {
    current = state;
    if (!map || !loaded) return;
    const { iso, mode } = state;
    const hatch = [];
    const joined = [];
    for (const [id, s] of Object.entries(CW.states)) {
      const src = s.partOf ? 'later' : 'states';
      map.setFeatureState({ source: src, id }, { color: MV.colorFor(id, iso, mode) });
      if (mode === 'status' && U.stateStatus(s, iso) === 'slaveUnion') hatch.push(id);
      if (s.partOf && iso >= s.joined) joined.push(id);
    }
    map.setFilter('states-hatch', ['in', ['get', 'id'], ['literal', hatch]]);
    map.setFilter('later-hatch', ['in', ['get', 'id'], ['literal', hatch]]);
    map.setFilter('later-line', ['in', ['get', 'id'], ['literal', joined]]);
    map.setFilter('later-hl', ['in', ['get', 'id'], ['literal', state.highlight || []]]);
    map.setPaintProperty('harbor-land', 'fill-color', MV.colorFor('SC', iso, mode));
    map.setLayoutProperty('harbor-hatch', 'visibility', hatch.includes('SC') ? 'visible' : 'none');
    map.setFilter('states-hl', ['in', ['get', 'id'], ['literal', state.highlight || []]]);

    // Units move to where they were on this date.
    const trails = [];
    for (const r of markers.units) {
      const pos = U.unitAt(r.u, iso);
      r.m.setLngLat(pos.at);
      r.el.classList.toggle('est', !pos.exact);
      r.pos = pos;
      const sel = state.selected && state.selected.type === 'unit' && state.selected.id === r.u.id;
      r.el.classList.toggle('sel', !!sel);
      // The chip's second line: who led it on this date (if the name is not already on the chip), and its size.
      const st = U.strengthNow(r.u, iso);
      const boss = U.surname(U.commanderAt(r.u, iso));
      const showBoss = boss && !(r.u.short || r.u.name).includes(boss);
      const line = [showBoss ? boss : '', st ? `${st.about ? 'about ' : ''}${U.num(st.value)}` : ''].filter(Boolean).join(' · ');
      const n = r.el.querySelector('.n');
      if (n.textContent !== line) n.textContent = line;
      r.el.setAttribute('aria-label', `${r.u.name}${showBoss ? `, led by ${U.commanderAt(r.u, iso)}` : ''}${st ? `, about ${U.num(st.value)} ${st.unit || 'men'}` : ''}. ${pos.exact ? 'At' : 'Estimated position:'} ${pos.place}.`);
      if (r.u.from <= iso && iso <= r.u.to && r.u.level === 'army') {
        // The trail shows the last two months of marching, so long wars do not turn into scribbles.
        const since = U.iso(U.day(iso) - 60);
        const pts = r.u.track.filter(t => t.date <= iso && t.date >= since).map(t => t.at);
        pts.push(pos.at);
        if (pts.length > 1) trails.push({ type: 'Feature', properties: { color: r.u.side === 'US' ? '#1f4e85' : '#545961' }, geometry: { type: 'LineString', coordinates: pts } });
      }
    }
    map.getSource('trails').setData({ type: 'FeatureCollection', features: trails });

    const routes = [];
    for (const rt of CW.routes || []) {
      if (iso < rt.from || iso > rt.to) continue;
      const u = CW.units.find(x => x.id === rt.unit);
      for (const p of rt.parts) routes.push({ type: 'Feature', properties: { how: p.how, color: u.side === 'US' ? '#1f4e85' : '#545961' }, geometry: { type: 'LineString', coordinates: p.coords } });
    }
    map.getSource('routes').setData({ type: 'FeatureCollection', features: routes });

    for (const r of markers.events) {
      const sel = state.selected && state.selected.type === 'event' && state.selected.id === r.e.id;
      r.el.classList.toggle('sel', !!sel);
      const age = U.day(iso) - U.day(r.e.end || r.e.date);
      r.el.classList.toggle('old', age > 21 && !sel);
      const isNew = age >= 0 && age <= 1;
      if (isNew && !r.el.classList.contains('new')) r.el.classList.add('new');
      if (!isNew) r.el.classList.remove('new');
    }
    MV.onZoom();
  };

  // ---------- Camera ----------
  MV.fly = function (view, padding) {
    if (!map) return;
    const opts = { center: view.center, zoom: view.zoom, padding: padding || 0, essential: true };
    if (U.reduceMotion()) map.jumpTo(opts); else map.flyTo(Object.assign(opts, { duration: 1400, curve: 1.3 }));
  };
  // Used by Play: a slower, gentler camera move, and only when the place is not already in view at a good zoom.
  MV.follow = function (view, padding, duration) {
    if (!map || !view) return;
    const z = map.getZoom();
    const b = map.getBounds();
    const inView = b.contains(view.center) && Math.abs(z - view.zoom) < 1.2;
    if (inView) return;
    const opts = { center: view.center, zoom: view.zoom, padding: padding || 0, essential: true };
    if (U.reduceMotion()) map.jumpTo(opts); else map.easeTo(Object.assign(opts, { duration: duration || 1600, easing: t => t * t * (3 - 2 * t) }));
  };
  // Makes the event Play just stopped on pulse twice.
  MV.flash = function (id) {
    for (const r of markers.events) {
      const on = r.e.id === id;
      if (!on) { r.el.classList.remove('playing-now'); continue; }
      r.el.classList.remove('playing-now'); void r.el.offsetWidth; r.el.classList.add('playing-now');
    }
  };
  MV.home = function (padding) {
    if (!map) return;
    map.fitBounds(US_BOUNDS, { padding: padding || 20, duration: U.reduceMotion() ? 0 : 1000 });
  };
  MV.unitPos = id => {
    const r = markers.units.find(x => x.u.id === id);
    return r && r.pos;
  };
  MV.resize = () => map && map.resize();
})();
