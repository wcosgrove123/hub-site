// Armies, garrisons, and batteries, with where they were on known dates.
//
// Each unit needs: id, name, side ('US' or 'CS'), level, from, to, track, sources.
//   level:    'army' (largest), 'force', 'garrison', or 'battery' (smallest in this slice)
//   parent:   id of the unit it belonged to, if any
//   levels:   which zoom levels show it: 'country', 'region', 'closeup'
//   from, to: first and last day the map shows it
//   track:    dated places. exact: true means a source puts it there on that date;
//             exact: false means the spot or the date is an estimate. Between dates the
//             map draws the unit part way along a straight line and calls the spot estimated.
//   strength: numbers of men, each with the date it describes and its source.
//             about: true for rounded or estimated numbers.
window.CW = window.CW || {};
CW.units = [
  {
    id: 'us-sumter', name: 'U.S. garrison at Charleston', short: 'Anderson', side: 'US', level: 'garrison', levels: ['closeup'],
    commander: 'Maj. Robert Anderson', made: 'Two companies of the 1st U.S. Artillery',
    from: '1860-12-20', to: '1861-04-14',
    strength: [
      { value: 85, about: true, unit: 'officers and men', asOf: '1860-12-26', source: 'nps-sumter-handbook' },
      { value: 43, unit: 'engineer workmen (not soldiers)', asOf: '1861-04-12', source: 'nps-sumter-handbook' }
    ],
    track: [
      { date: '1860-12-20', place: 'Fort Moultrie', at: [-79.8573, 32.7596], exact: true, source: 'nps-sumter-handbook' },
      { date: '1860-12-26', place: 'Fort Moultrie', at: [-79.8573, 32.7596], exact: true, source: 'nps-sumter-handbook' },
      { date: '1860-12-27', place: 'Fort Sumter', at: [-79.8747, 32.7523], exact: true, source: 'nps-sumter-handbook' },
      { date: '1861-04-14', place: 'Fort Sumter', at: [-79.8747, 32.7523], exact: true, source: 'nps-sumter' }
    ],
    note: 'Moved by night on December 26, 1860. Left the harbor for New York on April 15, 1861.',
    sources: ['nps-sumter-handbook', 'nps-sumter']
  },
  {
    id: 'cs-charleston', name: 'Confederate forces at Charleston', short: 'Beauregard', side: 'CS', level: 'force', levels: ['closeup'],
    commander: 'Gen. P. G. T. Beauregard', made: 'Batteries and troops posted around the harbor',
    from: '1861-04-12', to: '1861-04-14',
    strength: [{ value: 3700, about: true, unit: 'men at the harbor posts, with 3,000 more called', asOf: '1861-04-12', source: 'nps-sumter-handbook' }],
    track: [
      { date: '1861-04-12', place: 'Charleston', at: [-79.9311, 32.7765], exact: false, source: 'nps-sumter-handbook' },
      { date: '1861-04-14', place: 'Charleston', at: [-79.9311, 32.7765], exact: false, source: 'nps-sumter-handbook' }
    ],
    note: 'The marker sits on the city because these troops were spread around the whole harbor. Zoom in to see the batteries.',
    sources: ['nps-sumter-handbook', 'nps-sumter']
  },
  {
    id: 'cs-fort-johnson', name: 'Mortar battery at Fort Johnson', short: 'Fort Johnson', side: 'CS', level: 'battery', parent: 'cs-charleston', levels: ['closeup'],
    commander: 'Capt. George S. James', made: 'Mortars on James Island. A 10-inch mortar here fired the first shot of the war.',
    from: '1861-04-12', to: '1861-04-14', strength: [],
    track: [{ date: '1861-04-12', place: 'Fort Johnson, James Island', at: [-79.899, 32.751], exact: false, source: 'nps-sumter' },
            { date: '1861-04-14', place: 'Fort Johnson, James Island', at: [-79.899, 32.751], exact: false, source: 'nps-sumter' }],
    sources: ['nps-sumter', 'nps-sumter-handbook']
  },
  {
    id: 'cs-moultrie', name: 'Fort Moultrie', short: 'Fort Moultrie', side: 'CS', level: 'battery', parent: 'cs-charleston', levels: ['closeup'],
    made: 'The fort Anderson had left in December, now held by Confederates. 11 guns faced Fort Sumter. Its hot shot set Sumter’s buildings on fire.',
    from: '1861-04-12', to: '1861-04-14', strength: [],
    track: [{ date: '1861-04-12', place: "Fort Moultrie, Sullivan's Island", at: [-79.8573, 32.7596], exact: true, source: 'nps-sumter-handbook' },
            { date: '1861-04-14', place: "Fort Moultrie, Sullivan's Island", at: [-79.8573, 32.7596], exact: true, source: 'nps-sumter-handbook' }],
    sources: ['nps-sumter-handbook', 'nps-sumter']
  },
  {
    id: 'cs-floating', name: "Ironclad battery, Sullivan's Island", short: 'Ironclad battery', side: 'CS', level: 'battery', parent: 'cs-charleston', levels: ['closeup'],
    made: "An armored battery at the western tip of Sullivan's Island.",
    from: '1861-04-12', to: '1861-04-14', strength: [],
    track: [{ date: '1861-04-12', place: "West end of Sullivan's Island", at: [-79.866, 32.7565], exact: false, source: 'nps-sumter-handbook' },
            { date: '1861-04-14', place: "West end of Sullivan's Island", at: [-79.866, 32.7565], exact: false, source: 'nps-sumter-handbook' }],
    sources: ['nps-sumter-handbook']
  },
  {
    id: 'cs-cummings', name: 'Batteries at Cummings Point', short: 'Cummings Point', side: 'CS', level: 'battery', parent: 'cs-charleston', levels: ['closeup'],
    made: 'The armored "Ironclad" battery of Columbiad cannon and a 12-pounder Blakely rifle, on the north tip of Morris Island. Union gunners aimed their first shot here.',
    from: '1861-04-12', to: '1861-04-14', strength: [],
    track: [{ date: '1861-04-12', place: 'Cummings Point, Morris Island', at: [-79.88, 32.737], exact: false, source: 'nps-sumter-handbook' },
            { date: '1861-04-14', place: 'Cummings Point, Morris Island', at: [-79.88, 32.737], exact: false, source: 'nps-sumter-handbook' }],
    note: 'The north end of Morris Island has washed away since 1861, so this point is approximate.',
    sources: ['nps-sumter-handbook']
  },
  {
    id: 'cs-mount-pleasant', name: 'Mortar battery at Mount Pleasant', short: 'Mount Pleasant', side: 'CS', level: 'battery', parent: 'cs-charleston', levels: ['closeup'],
    made: 'A 10-inch mortar battery on the mainland north of the harbor.',
    from: '1861-04-12', to: '1861-04-14', strength: [],
    track: [{ date: '1861-04-12', place: 'Mount Pleasant', at: [-79.864, 32.786], exact: false, source: 'nps-sumter-handbook' },
            { date: '1861-04-14', place: 'Mount Pleasant', at: [-79.864, 32.786], exact: false, source: 'nps-sumter-handbook' }],
    sources: ['nps-sumter-handbook']
  },
  {
    id: 'cs-pinckney', name: 'Castle Pinckney', short: 'Castle Pinckney', side: 'CS', level: 'battery', parent: 'cs-charleston', levels: ['closeup'],
    made: 'A small armed fort on an island near the city.',
    from: '1861-04-12', to: '1861-04-14', strength: [],
    track: [{ date: '1861-04-12', place: 'Castle Pinckney, Shutes Folly Island', at: [-79.911, 32.773], exact: true, source: 'nps-sumter-handbook' },
            { date: '1861-04-14', place: 'Castle Pinckney, Shutes Folly Island', at: [-79.911, 32.773], exact: true, source: 'nps-sumter-handbook' }],
    sources: ['nps-sumter-handbook']
  },
  {
    id: 'us-mcdowell', name: "McDowell's army", short: 'McDowell', side: 'US', level: 'army', levels: ['country', 'region'],
    commander: 'Gen. Irvin McDowell', made: 'The Union army gathered around Washington',
    from: '1861-07-16', to: '1861-07-22',
    strength: [{ value: 35000, about: true, unit: 'men, as it marched out', asOf: '1861-07-16', source: 'nps-manassas' }],
    track: [
      { date: '1861-07-16', place: 'Washington area', at: [-77.1, 38.87], exact: false, source: 'nps-manassas' },
      { date: '1861-07-21', place: 'Bull Run battlefield', at: [-77.53, 38.82], exact: true, source: 'nps-manassas' },
      { date: '1861-07-22', place: 'Defenses of Washington', at: [-77.07, 38.88], exact: false, source: 'nps-manassas' }
    ],
    note: 'The source gives where it started, where it fought, and where it ended up. Days in between are estimated.',
    sources: ['nps-manassas']
  },
  {
    id: 'cs-beauregard', name: "Beauregard's army", short: 'Beauregard', side: 'CS', level: 'army', levels: ['country', 'region'],
    commander: 'Gen. P. G. T. Beauregard', made: 'Confederate troops guarding the Bull Run crossings from Union Mills to the Stone Bridge',
    from: '1861-07-16', to: '1861-07-22',
    strength: [{ value: 22000, about: true, unit: 'men', asOf: '1861-07-16', source: 'nps-manassas' }],
    track: [
      { date: '1861-07-16', place: 'Bull Run line, near Manassas Junction', at: [-77.46, 38.79], exact: false, source: 'nps-manassas' },
      { date: '1861-07-21', place: 'Henry Hill', at: [-77.515, 38.81], exact: true, source: 'nps-manassas' },
      { date: '1861-07-22', place: 'Bull Run battlefield', at: [-77.515, 38.81], exact: false, source: 'nps-manassas' }
    ],
    sources: ['nps-manassas']
  },
  {
    id: 'cs-johnston', name: "Johnston's army", short: 'Johnston', side: 'CS', level: 'army', levels: ['country', 'region'],
    commander: 'Gen. Joseph E. Johnston', made: 'Confederate troops in the Shenandoah Valley',
    from: '1861-07-02', to: '1861-07-22',
    strength: [{ value: 10000, about: true, unit: 'men', asOf: '1861-07-18', source: 'nps-manassas' }],
    track: [
      { date: '1861-07-02', place: 'Shenandoah Valley, near Winchester', at: [-78.16, 39.19], exact: false, source: 'nps-hokesrun' },
      { date: '1861-07-17', place: 'Shenandoah Valley, near Winchester', at: [-78.16, 39.19], exact: false, source: 'nps-manassas' },
      { date: '1861-07-20', place: 'Manassas Junction', at: [-77.4753, 38.7509], exact: true, source: 'nps-manassas' },
      { date: '1861-07-21', place: 'Henry Hill', at: [-77.52, 38.815], exact: true, source: 'nps-manassas' },
      { date: '1861-07-22', place: 'Bull Run battlefield', at: [-77.52, 38.815], exact: false, source: 'nps-manassas' }
    ],
    note: 'Most of the army arrived by rail on July 20 and 21. The path from Winchester to the railroad is approximate.',
    sources: ['nps-manassas', 'nps-hokesrun']
  },
  {
    id: 'us-patterson', name: "Patterson's army", short: 'Patterson', side: 'US', level: 'army', levels: ['country', 'region'],
    commander: 'Gen. Robert Patterson', made: 'Union troops sent to hold Johnston in the Shenandoah Valley',
    from: '1861-07-02', to: '1861-07-22', strength: [],
    track: [
      { date: '1861-07-02', place: 'Potomac crossing near Williamsport', at: [-77.82, 39.6], exact: true, source: 'nps-hokesrun' },
      { date: '1861-07-03', place: 'Martinsburg', at: [-77.9639, 39.4562], exact: true, source: 'nps-hokesrun' },
      { date: '1861-07-15', place: 'Martinsburg', at: [-77.9639, 39.4562], exact: false, source: 'nps-hokesrun' },
      { date: '1861-07-21', place: 'Harpers Ferry', at: [-77.7389, 39.3254], exact: false, source: 'nps-hokesrun' }
    ],
    note: 'Stayed at Martinsburg until mid-July, then pulled back to Harpers Ferry. The exact dates of that move are estimated. Strength not entered yet.',
    sources: ['nps-hokesrun']
  }
];

// Routes drawn as lines while they are in use. exact: false means the line is approximate.
CW.routes = [
  {
    id: 'johnston-route', unit: 'cs-johnston', name: "Johnston's move to Manassas", from: '1861-07-18', to: '1861-07-21', exact: false, levels: ['region'],
    parts: [
      { how: 'march', coords: [[-78.16, 39.19], [-78.037, 39.069], [-77.953, 39.004], [-77.921, 38.914]] },
      { how: 'rail', coords: [[-77.921, 38.914], [-77.774, 38.863], [-77.711, 38.826], [-77.636, 38.812], [-77.614, 38.796], [-77.4753, 38.7509]] }
    ],
    note: 'Marched east over the Blue Ridge, then rode the Manassas Gap Railroad. The line shows the general path, not the exact road.',
    sources: ['nps-manassas']
  },
  {
    id: 'mcdowell-route', unit: 'us-mcdowell', name: "McDowell's march to Bull Run", from: '1861-07-16', to: '1861-07-22', exact: false, levels: ['region'],
    parts: [
      { how: 'march', coords: [[-77.1, 38.87], [-77.306, 38.846], [-77.429, 38.84], [-77.53, 38.82]] }
    ],
    note: 'The line shows the general direction of the march, not the exact roads.',
    sources: ['nps-manassas']
  }
];
