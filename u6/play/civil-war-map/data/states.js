// One row per state (and one for the western territories) as of 1860-1861.
//   slave:    true if slavery was legal there in 1860
//   joined:   date it became a state, only if that happened during the years on the map
//   seceded:  date its secession convention or legislature voted to leave
//   election: who won its electoral votes in 1860 (National Archives)
//   label:    where the name sits on the map [longitude, latitude]
window.CW = window.CW || {};
CW.states = {
  AL: { name: 'Alabama', label: [-86.8, 32.7], slave: true, seceded: '1861-01-11', election: { B: 9 } },
  AR: { name: 'Arkansas', label: [-92.4, 34.9], slave: true, seceded: '1861-05-06', election: { B: 4 } },
  CA: { name: 'California', label: [-119.6, 37.2], slave: false, election: { L: 4 } },
  CT: { name: 'Connecticut', abbr: 'Conn.', label: [-72.7, 41.6], slave: false, election: { L: 6 } },
  DE: { name: 'Delaware', abbr: 'Del.', label: [-75.45, 38.95], slave: true, border: true, election: { B: 3 } },
  DC: { name: 'District of Columbia', abbr: 'D.C.', label: [-77.02, 38.9], slave: true, noLabel: true, note: 'The national capital. It had no electoral votes in 1860.' },
  FL: { name: 'Florida', label: [-81.7, 28.4], slave: true, seceded: '1861-01-10', election: { B: 3 } },
  GA: { name: 'Georgia', label: [-83.4, 32.6], slave: true, seceded: '1861-01-19', election: { B: 10 } },
  IL: { name: 'Illinois', label: [-89.2, 40.0], slave: false, election: { L: 11 } },
  IN: { name: 'Indiana', label: [-86.3, 39.9], slave: false, election: { L: 13 } },
  IA: { name: 'Iowa', label: [-93.5, 42.0], slave: false, election: { L: 4 } },
  KS: { name: 'Kansas', label: [-98.4, 38.5], slave: false, joined: '1861-01-29', note: 'A territory during the 1860 election. Admitted as the 34th state, a free state, on January 29, 1861.', sources: ['senate-kansas'] },
  KY: { name: 'Kentucky', label: [-85.3, 37.5], slave: true, border: true, election: { Be: 12 } },
  LA: { name: 'Louisiana', label: [-92.4, 31.0], slave: true, seceded: '1861-01-26', election: { B: 6 } },
  ME: { name: 'Maine', label: [-69.2, 45.3], slave: false, election: { L: 8 } },
  MD: { name: 'Maryland', abbr: 'Md.', label: [-76.75, 39.35], slave: true, border: true, election: { B: 8 }, abolished: '1864-11-01', note: 'A new state constitution that ended slavery in Maryland took effect on November 1, 1864.', sources: ['msa-md-1864'] },
  MA: { name: 'Massachusetts', abbr: 'Mass.', label: [-71.9, 42.35], slave: false, election: { L: 13 } },
  MI: { name: 'Michigan', label: [-84.7, 43.4], slave: false, election: { L: 6 } },
  MN: { name: 'Minnesota', label: [-94.3, 46.2], slave: false, election: { L: 4 } },
  MS: { name: 'Mississippi', label: [-89.7, 32.7], slave: true, seceded: '1861-01-09', election: { B: 7 } },
  MO: { name: 'Missouri', label: [-92.5, 38.4], slave: true, border: true, election: { D: 9 }, abolished: '1865-01-11', note: 'A state convention passed an ordinance ending slavery in Missouri on January 11, 1865.', sources: ['mo-sos-1865'] },
  NH: { name: 'New Hampshire', abbr: 'N.H.', label: [-71.6, 43.6], slave: false, election: { L: 5 } },
  NJ: { name: 'New Jersey', abbr: 'N.J.', label: [-74.6, 40.1], slave: false, election: { L: 4, D: 3 }, note: 'New Jersey voters chose electors one by one, so its 7 votes split: 4 for Lincoln and 3 for Douglas.' },
  NY: { name: 'New York', label: [-75.5, 42.9], slave: false, election: { L: 35 } },
  NC: { name: 'North Carolina', label: [-79.4, 35.5], slave: true, seceded: '1861-05-20', election: { B: 10 }, note: 'Sources differ by one day, May 20 or May 21, 1861. The map uses May 20, the date the National Park Service lists.', sources: ['nps-secession', 'uh-secession'] },
  OH: { name: 'Ohio', label: [-82.8, 40.3], slave: false, election: { L: 23 } },
  OR: { name: 'Oregon', label: [-120.6, 43.9], slave: false, election: { L: 3 } },
  PA: { name: 'Pennsylvania', label: [-77.6, 40.9], slave: false, election: { L: 27 } },
  RI: { name: 'Rhode Island', abbr: 'R.I.', label: [-71.5, 41.65], slave: false, election: { L: 4 } },
  SC: { name: 'South Carolina', label: [-80.9, 33.9], slave: true, seceded: '1860-12-20', election: { B: 8 } },
  TN: { name: 'Tennessee', label: [-86.4, 35.8], slave: true, seceded: '1861-06-08', election: { Be: 12 }, note: 'Sources give two dates, May 6 and June 8, 1861, because Tennessee left in two steps. The map uses June 8, the date the National Park Service lists.', sources: ['nps-secession', 'uh-secession'] },
  TX: { name: 'Texas', label: [-99.3, 31.3], slave: true, seceded: '1861-02-01', election: { B: 4 } },
  VT: { name: 'Vermont', abbr: 'Vt.', label: [-72.7, 44.05], slave: false, election: { L: 5 } },
  VA: { name: 'Virginia', label: [-78.9, 37.7], slave: true, seceded: '1861-04-17', election: { Be: 15 }, note: 'Until June 20, 1863, the map draws today’s West Virginia inside Virginia. After that date West Virginia is shown as its own state.', sources: ['nps-border'] },
  WI: { name: 'Wisconsin', label: [-89.8, 44.6], slave: false, election: { L: 5 } },
  WV: { name: 'West Virginia', abbr: 'W.Va.', label: [-80.6, 38.65], slave: true, border: true, partOf: 'VA', joined: '1863-06-20', abolished: '1865-02-03', note: 'Western counties that rejected secession formed their own state government and were admitted as West Virginia on June 20, 1863. Before that date the map shows this land as part of Virginia. The West Virginia legislature passed an act ending slavery on February 3, 1865.', sources: ['wv-statehood', 'wv-abolish-1865'] },
  NV: { name: 'Nevada', label: [-116.9, 39.3], slave: false, partOf: 'TERR', joined: '1864-10-31', note: 'Admitted as a state on October 31, 1864, a week before the 1864 election. Before that date the map shows it as part of the western territories.', sources: ['nv-statehood'] },
  OK: { name: 'Indian Territory', label: [-97.4, 35.5], territory: true, note: 'Land set aside for Native nations, today Oklahoma. It was not a state and had no electoral votes.' },
  TERR: { name: 'Western territories', label: [-111.5, 41.5], territory: true, note: 'Land the United States claimed in the West that was not yet organized into states. Its borders changed several times in these years, so the map shows it as one area instead of guessing at each line.' }
};

// The four 1860 candidates. Colors are chosen to stay distinct for color-blind readers.
CW.candidates = {
  L: { name: 'Abraham Lincoln', party: 'Republican', electoral: 180, popular: 1867198, pct: 39.8, color: '#0072B2' },
  D: { name: 'Stephen A. Douglas', party: 'Democratic', electoral: 12, popular: 1379434, pct: 29.4, color: '#009E73' },
  B: { name: 'John C. Breckinridge', party: 'Southern Democratic', electoral: 72, popular: 854248, pct: 18.2, color: '#D55E00' },
  Be: { name: 'John Bell', party: 'Constitutional Union', electoral: 39, popular: 591658, pct: 12.6, color: '#E3C800' }
};
CW.stateSources = ['nara-1860', 'ucsb-1860', 'nps-secession', 'nps-border'];
