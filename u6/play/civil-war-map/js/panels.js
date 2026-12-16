// Everything outside the map: the detail card, the key, the event list, and the timeline.
(function () {
  'use strict';
  const U = window.CWU;
  const CW = window.CW;
  const P = (window.CWPanels = {});
  const $ = id => document.getElementById(id);
  const SRC = Object.fromEntries(CW.sources.map(s => [s.id, s]));
  let handlers = {};

  P.init = function (h) {
    handlers = h;
    $('cardbody').addEventListener('click', e => {
      const b = e.target.closest('[data-go]');
      if (!b) return;
      const [type, id] = b.dataset.go.split(':');
      handlers.onSelect({ type, id });
    });
    $('cardbody').addEventListener('click', e => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      handlers.onAction && handlers.onAction(b.dataset.act, b.dataset);
    });
    initSheet();
  };

  // ---------- Small builders ----------
  const h = U.esc;
  const sourceList = ids => {
    const uniq = [...new Set(ids || [])].filter(id => SRC[id]);
    if (!uniq.length) return '';
    return `<div class="src"><h3>Sources</h3><ul>${uniq.map(id => {
      const s = SRC[id];
      return `<li><a href="${h(s.url)}" target="_blank" rel="noopener">${h(s.title)}</a>, ${h(s.publisher)}</li>`;
    }).join('')}</ul></div>`;
  };
  const numbers = list => {
    if (!list || !list.length) return '';
    return `<dl class="nums">${list.map(n => `<div class="num">
      <dt>${h(n.label)}</dt><dd>${n.about ? 'about ' : ''}${U.num(n.value)}${n.unit ? ` <span class="u">${h(n.unit)}</span>` : ''}</dd>
      <div class="asof">As of ${U.longDate(n.asOf)}</div></div>`).join('')}</dl>`;
  };
  const strengthRows = (u) => numbers((u.strength || []).map(s => ({ label: s.label || (s.loss ? 'Losses' : 'Strength'), value: s.value, about: s.about, unit: s.unit, asOf: s.asOf })));
  const linkButtons = (items) => items.length ? `<div class="links">${items.join('')}</div>` : '';
  const evLink = id => {
    const e = CW.events.find(x => x.id === id);
    return e ? `<button type="button" data-go="event:${h(e.id)}">${h(e.short || e.title)} · ${U.shortDate(e.date)}</button>` : '';
  };
  const unitLink = id => {
    const u = CW.units.find(x => x.id === id);
    return u ? `<button type="button" data-go="unit:${h(u.id)}">${h(u.name)}</button>` : '';
  };
  const SIDE = { US: 'Union', CS: 'Confederate' };
  const LEVEL = { army: 'Army', force: 'Force', garrison: 'Garrison', battery: 'Battery', fleet: 'Fleet', corps: 'Corps', division: 'Division', brigade: 'Brigade', regiment: 'Regiment' };
  const KIND = { politics: 'Politics', battle: 'Battle', military: 'Military move' };

  function setCard(html, label) {
    const body = $('cardbody');
    body.innerHTML = html;
    body.scrollTop = 0;
    $('card').setAttribute('aria-label', label || 'Details');
  }

  // ---------- Cards ----------
  P.showEvent = function (e, iso) {
    const where = e.place
      ? `<p class="where">${h(e.place.name)}${e.place.exact ? '' : ' <span class="tag est">approximate spot</span>'}</p>`
      : '';
    let extra = '';
    if (e.id === 'election-1860') extra = electionTable(CW.candidates, U.ELECTION_FILL);
    if (e.colorBy === 'election1864' && CW.election1864) extra = electionTable(CW.election1864.candidates, U.ELECTION64_FILL);
    const units = CW.units.filter(u => (u.levels || []).length && e.date <= u.to && (e.end || e.date) >= u.from && !u.parent &&
      ((e.place && dist(U.unitAt(u, e.end || e.date).at, e.place.at) < 1.2)));
    const actions = [];
    if (e.colorBy === 'election') actions.push(`<button class="btn" type="button" data-act="colorby" data-mode="election">Color states by the 1860 vote</button>`);
    if (e.colorBy === 'election1864') actions.push(`<button class="btn" type="button" data-act="colorby" data-mode="election1864">Color states by the 1864 vote</button>`);
    if (e.view || e.place) actions.push(`<button class="btn" type="button" data-act="goto" data-id="${h(e.id)}">Show on the map</button>`);
    const later = e.date > iso;
    setCard(`
      <p class="kicker">${KIND[e.kind] || ''} · ${U.dateRange(e.date, e.end)}${later ? ' · <span class="tag">later than the timeline date</span>' : ''}</p>
      <h2>${h(e.title)}</h2>
      ${where}
      <p class="sum">${h(e.summary)}</p>
      ${actions.length ? `<div class="actions">${actions.join('')}</div>` : ''}
      ${numbers(e.numbers)}
      ${extra}
      ${(e.facts || []).length ? `<ul class="facts">${e.facts.map(f => `<li>${h(f)}</li>`).join('')}</ul>` : ''}
      ${units.length ? `<h3>Forces on the map</h3>${linkButtons(units.map(u => unitLink(u.id)))}` : ''}
      ${(e.see || []).length ? `<h3>Related</h3>${linkButtons(e.see.map(evLink))}` : ''}
      ${sourceList(e.sources)}
    `, e.title);
  };

  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

  function electionTable(cands, fill) {
    const rows = Object.entries(cands).sort((a, b) => b[1].electoral - a[1].electoral).map(([k, c]) => `
      <tr><td><span class="sw" style="background:${fill[k]};display:inline-block;vertical-align:-3px;margin-right:6px"></span>${h(c.name)} <span class="u">(${h(c.party)}, ${c.pct}% of the popular vote)</span></td><td>${c.electoral}</td></tr>`).join('');
    return `<table class="elect"><caption class="sr-only">Electoral votes by candidate</caption>${rows}</table>`;
  }

  P.showUnit = function (u, iso, pos) {
    const parent = u.parent && CW.units.find(x => x.id === u.parent);
    const kids = CW.units.filter(x => x.parent === u.id);
    const showing = iso >= u.from && iso <= u.to;
    let whereLine;
    if (!showing) whereLine = `On the map from ${U.longDate(u.from)} to ${U.longDate(u.to)}.`;
    else whereLine = `${pos.exact ? 'On' : 'Estimated position on'} ${U.longDate(iso)}: ${pos.place}.`;
    const trackItems = u.track.map(t => `<li>${U.longDate(t.date)}: ${h(t.place)}${t.exact ? '' : ' <span class="tag est">approximate</span>'}</li>`).join('');
    const track = u.track.length > 6
      ? `<details class="more"><summary>Where it was (${u.track.length} places)</summary><ol class="facts">${trackItems}</ol></details>`
      : u.track.length > 1 ? `<h3>Where it was</h3><ol class="facts">${trackItems}</ol>` : '';
    const cmds = u.commanders || [];
    const boss = U.commanderAt(u, iso < u.from ? u.from : iso > u.to ? u.to : iso);
    const cmdList = cmds.length > 1
      ? `<h3>Commanders</h3><ol class="facts">${cmds.map(c => `<li>${h(c.name)}, from ${U.longDate(c.from)}</li>`).join('')}</ol>` : '';
    const notes = u.notes || (u.note ? [u.note] : []);
    const routes = (CW.routes || []).filter(r => r.unit === u.id);
    setCard(`
      <p class="kicker">${SIDE[u.side]} · ${LEVEL[u.level] || ''}</p>
      <h2>${h(u.name)}</h2>
      <p class="where">${h(whereLine)}${showing && !pos.exact ? ' <span class="tag est">estimated</span>' : ''}</p>
      ${boss ? `<p class="sum"><b>${showing ? `Commander on ${U.longDate(iso)}` : 'Commander'}:</b> ${h(boss)}</p>` : ''}
      ${u.made ? `<p class="sum">${h(u.made)}</p>` : ''}
      ${strengthRows(u)}
      ${!(u.strength || []).length && u.level === 'army' ? '<p class="where">Strength: the sources used here do not give a reliable number yet.</p>' : ''}
      ${notes.map(n => `<p class="where">${h(n)}</p>`).join('')}
      ${cmdList}
      ${routes.map(r => `<p class="where"><b>${h(r.name)}:</b> ${h(r.note)}</p>`).join('')}
      ${track}
      ${parent ? `<h3>Part of</h3>${linkButtons([unitLink(parent.id)])}` : ''}
      ${kids.length ? `<h3>Made up of</h3>${linkButtons(kids.map(k => unitLink(k.id)))}` : ''}
      ${sourceList([...(u.sources || []), ...u.track.map(t => t.source), ...(u.strength || []).map(s => s.source), ...cmds.map(c => c.source), ...routes.flatMap(r => r.sources)])}
    `, u.name);
  };

  P.showState = function (id, iso, mode) {
    const s = CW.states[id];
    if (!s) return;
    const status = U.stateStatus(s, iso);
    const lines = [];
    if (s.territory) lines.push(s.note);
    else {
      if (s.partOf && iso < s.joined) lines.push(`Not yet a state on this date. It became one on ${U.longDate(s.joined)}.`);
      lines.push(s.slave ? 'Slavery was legal here in 1860.' : 'Slavery was not legal here in 1860.');
      if (s.abolished) lines.push(`Ended slavery on ${U.longDate(s.abolished)}${iso < s.abolished ? ', later than this date' : ''}.`);
      if (s.joined && !s.partOf) lines.push(`Became a state on ${U.longDate(s.joined)}.`);
      if (s.seceded) lines.push(`Left the Union on ${U.longDate(s.seceded)}.`);
      else if (s.border) lines.push('A border state: a slave state that stayed in the Union.');
      if (s.note) lines.push(s.note);
    }
    let vote = '';
    if (s.election) {
      const parts = Object.entries(s.election).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${CW.candidates[k].name}: ${v}`);
      vote = `<dl class="nums"><div class="num"><dt>1860 electoral votes</dt><dd>${Object.values(s.election).reduce((a, b) => a + b, 0)}</dd><div class="asof">${h(parts.join(', '))}</div></div></dl>`;
    }
    const v64 = CW.election1864 && CW.election1864.states[id];
    if (v64) {
      const c = CW.election1864.candidates[v64];
      vote += `<dl class="nums"><div class="num"><dt>1864 election</dt><dd>${h(c.name)}</dd><div class="asof">Won this state's electoral votes</div></div></dl>`;
    }
    const evs = CW.events.filter(e => (e.states || []).includes(id));
    setCard(`
      <p class="kicker">On ${U.longDate(iso)}</p>
      <h2>${h(s.name)}</h2>
      <p class="where"><span class="sw${status === 'slaveUnion' ? ' hatch' : ''}" style="background-color:${U.COLORS[status]};display:inline-block;vertical-align:-3px;margin-right:6px"></span>${h(U.STATUS_LABELS[status])}</p>
      ${vote}
      <ul class="facts">${lines.map(l => `<li>${h(l)}</li>`).join('')}</ul>
      ${evs.length ? `<h3>Events</h3>${linkButtons(evs.map(e => evLink(e.id)))}` : ''}
      ${sourceList([...(s.sources || []), ...CW.stateSources, ...(v64 ? CW.election1864.sources : [])])}
    `, s.name);
  };

  P.showHome = function (iso) {
    setCard(`
      <p class="kicker">The Civil War, 1860 to 1865</p>
      <h2>From Lincoln's election to Appomattox</h2>
      <p class="sum">This map follows the war from the election of November 1860, through four years of fighting, to Lee's surrender at Appomattox in April 1865 and the weeks after it.</p>
      <div class="howto">
        <ol>
          <li><b>Move through time</b> with the year buttons, the slider, the play button, or the numbered chapters.</li>
          <li><b>Zoom in</b> to see more detail. The whole country shows states and armies. A region shows towns, smaller battles, and routes. Close up, some battles (Fort Sumter, Bull Run, Antietam, Gettysburg, Fort Wagner, and Appomattox) show corps, brigades, or regiments.</li>
          <li><b>Tap anything</b> on the map, a state, an event, or a force, to read about it here.</li>
          <li>Every card lists its <b>sources</b>. A force with a faint outline is at an estimated position, between two dated reports.</li>
        </ol>
      </div>
      <div class="actions"><button class="btn" type="button" data-go="event:election-1860">Start with the election</button></div>
      <p class="where">Keyboard: Space plays or pauses. Left and right arrows move one day (hold Shift for a week). Escape closes this card.</p>
    `, 'How to use this map');
  };

  // ---------- Key ----------
  P.renderLegend = function (mode, iso) {
    const L = $('legend');
    if (L.dataset.mode === mode) return;
    L.dataset.mode = mode;
    let items;
    if (mode === 'election1864' && CW.election1864) {
      items = Object.entries(CW.election1864.candidates).map(([k, c]) => `<li><span class="sw" style="background:${U.ELECTION64_FILL[k]}"></span>${h(c.name)}, ${h(c.party)}</li>`);
      items.push(`<li><span class="sw" style="background:${U.COLORS.noVote}"></span>Did not vote (seceded state or territory)</li>`);
    } else if (mode === 'election') {
      items = Object.entries(CW.candidates).map(([k, c]) => `<li><span class="sw" style="background:${U.ELECTION_FILL[k]}"></span>${h(c.name)}, ${h(c.party)}</li>`);
      items.push(`<li><span class="sw" style="background:${U.COLORS.noVote}"></span>Did not vote (not a state)</li>`);
    } else {
      items = ['free', 'slaveUnion', 'confed', 'territory'].map(k =>
        `<li><span class="sw${k === 'slaveUnion' ? ' hatch' : ''}" style="background-color:${U.COLORS[k]}"></span>${h(U.STATUS_LABELS[k])}</li>`);
    }
    L.innerHTML = items.join('');
  };

  P.renderSymbols = function (ICONS) {
    $('symbols').innerHTML = [
      `<li><span class="sym"><span class="ev politics" style="position:static"><span class="dot">${ICONS.politics}</span></span></span>Political event</li>`,
      `<li><span class="sym"><span class="ev battle" style="position:static"><span class="dot">${ICONS.battle}</span></span></span>Battle</li>`,
      `<li><span class="sym"><span class="unit us army" style="position:static"><span class="chip"><span class="ico"></span></span></span></span>Union force</li>`,
      `<li><span class="sym"><span class="unit cs army" style="position:static"><span class="chip"><span class="ico"></span></span></span></span>Confederate force</li>`,
      `<li><span class="sym"><span class="unit us corps" style="position:static"><span class="chip"><span class="ico"></span></span></span></span>Smaller chip: corps, division, brigade, or regiment (close-up)</li>`,
      `<li><span class="sym"><span class="unit us army est" style="position:static"><span class="chip"><span class="ico"></span></span></span></span>Faint outline: position estimated between reports</li>`,
      `<li><span class="sym"><svg width="26" height="10" aria-hidden="true"><line x1="1" y1="5" x2="25" y2="5" stroke="#545961" stroke-width="3" stroke-dasharray="5 4"/></svg></span>March</li>`,
      `<li><span class="sym"><svg width="26" height="10" aria-hidden="true"><line x1="1" y1="5" x2="25" y2="5" stroke="#545961" stroke-width="5"/><line x1="1" y1="5" x2="25" y2="5" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/></svg></span>Railroad move</li>`
    ].join('');
  };

  // ---------- Event list ----------
  P.renderEvList = function (iso, selId) {
    const ol = $('evlist');
    if (!ol.childElementCount) {
      let year = '';
      ol.innerHTML = CW.events.map(e => {
        const y = e.date.slice(0, 4);
        const head = y !== year ? `<li class="yr" aria-hidden="true">${y}</li>` : '';
        year = y;
        return `${head}<li><button type="button" data-go-ev="${h(e.id)}" aria-label="${h(`${U.longDate(e.date)}: ${e.short || e.title}`)}"><span class="d">${U.shortDate(e.date)}</span> ${h(e.short || e.title)}</button></li>`;
      }).join('');
      ol.addEventListener('click', ev => {
        const b = ev.target.closest('[data-go-ev]');
        if (b) handlers.onSelect({ type: 'event', id: b.dataset.goEv, fly: true, setDate: true });
      });
    }
    for (const b of ol.querySelectorAll('button')) {
      const e = CW.events.find(x => x.id === b.dataset.goEv);
      b.classList.toggle('future', e.date > iso);
      b.setAttribute('aria-current', String(e.id === selId));
    }
  };

  // ---------- Timeline ----------
  // Builds the slider, ticks, month names, and chapter buttons for one stretch of time (one era).
  P.buildTimeline = function (minIso, maxIso, eraId) {
    const d0 = U.day(minIso), d1 = U.day(maxIso), span = d1 - d0;
    const eras = $('eras');
    if (eras && !eras.childElementCount) {
      for (const er of U.ERAS) {
        const b = U.el('button');
        b.type = 'button';
        b.dataset.era = er.id;
        b.textContent = er.label;
        b.setAttribute('aria-label', `Show ${er.label} on the timeline`);
        b.addEventListener('click', () => handlers.onEra && handlers.onEra(er));
        eras.appendChild(b);
      }
    }
    if (eras) for (const b of eras.children) b.setAttribute('aria-pressed', String(b.dataset.era === eraId));
    const range = $('date');
    range.min = 0; range.max = span; range.step = 1;
    const ticks = $('ticks');
    ticks.innerHTML = '';
    for (const e of CW.events) {
      if (e.date < minIso || e.date > maxIso) continue;
      const b = U.el('button', `${e.kind}`);
      b.dataset.id = e.id;
      b.dataset.date = e.date;
      b.type = 'button';
      b.style.left = `${((U.day(e.date) - d0) / span) * 100}%`;
      b.title = `${U.shortDate(e.date)}: ${e.short || e.title}`;
      b.setAttribute('aria-label', b.title);
      b.tabIndex = -1;
      b.addEventListener('click', () => handlers.onSelect({ type: 'event', id: e.id, fly: true, setDate: true }));
      ticks.appendChild(b);
    }
    const months = $('months');
    months.innerHTML = '';
    let y = +minIso.slice(0, 4), m = +minIso.slice(5, 7) - 1;
    while (true) {
      const iso = `${y}-${String(m + 1).padStart(2, '0')}-01`;
      if (iso > maxIso) break;
      months.appendChild(U.el('span', '', U.monthName(m).slice(0, 3) + (m === 0 ? ` ${y}` : '')));
      m++; if (m > 11) { m = 0; y++; }
    }
    const ch = $('chapters');
    ch.innerHTML = '';
    CW.chapters.forEach((c, i) => {
      if (c.date < minIso || c.date > maxIso) return;
      const b = U.el('button');
      b.type = 'button';
      b.dataset.ch = c.id;
      b.innerHTML = `<span class="n">${i + 1}</span>${h(c.title)}`;
      b.addEventListener('click', () => handlers.onChapter(c));
      ch.appendChild(b);
    });
  };

  P.markTimeline = function (iso, chapterId) {
    for (const t of $('ticks').children) t.classList.toggle('done', t.dataset.date <= iso);
    for (const b of $('chapters').children) {
      const cur = b.dataset.ch === chapterId;
      b.setAttribute('aria-current', String(cur));
      if (cur && b.scrollIntoView && U.isPhone()) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: U.reduceMotion() ? 'auto' : 'smooth' });
    }
  };

  // ---------- Phone bottom sheet ----------
  const ORDER = ['closed', 'peek', 'half', 'full'];
  P.sheet = s => { $('card').dataset.sheet = s; };
  P.sheetState = () => $('card').dataset.sheet;
  function initSheet() {
    const card = $('card'), grab = $('grab');
    let startY = null, startState, moved = false;
    grab.addEventListener('click', () => {
      if (moved) { moved = false; return; }
      const i = ORDER.indexOf(card.dataset.sheet);
      P.sheet(i >= 3 || i < 1 ? 'peek' : ORDER[i + 1]);
    });
    grab.addEventListener('pointerdown', e => { startY = e.clientY; startState = card.dataset.sheet; moved = false; grab.setPointerCapture(e.pointerId); });
    grab.addEventListener('pointermove', e => { if (startY != null && Math.abs(e.clientY - startY) > 8) moved = true; });
    grab.addEventListener('pointerup', e => {
      if (startY == null) return;
      const dy = e.clientY - startY;
      startY = null;
      if (Math.abs(dy) < 25) return;
      const i = ORDER.indexOf(startState);
      const steps = Math.max(1, Math.round(Math.abs(dy) / 160));
      P.sheet(ORDER[U.clamp(i + (dy < 0 ? steps : -steps), 0, 3)]);
    });
    grab.addEventListener('pointercancel', () => { startY = null; });
  }
})();
