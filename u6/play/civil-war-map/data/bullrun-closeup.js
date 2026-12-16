// Close-up of the First Battle of Bull Run (Manassas), July 21, 1861: brigades, key regiments and batteries, the day's main fights, and battlefield landmarks.
window.CW = window.CW || {};

CW.sources.push(
  { id: 'nps-mana-us-oob', title: 'Union Order of Battle, First Manassas', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/mana/learn/historyculture/union-order-of-battle-first-manassas.htm', checked: '2026-12-15' },
  { id: 'nps-mana-cs-oob', title: 'Confederate Order of Battle, First Manassas', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/mana/learn/historyculture/confederate-order-of-battle-first-manassas.htm', checked: '2026-12-15' },
  { id: 'nps-mana-handbook', title: 'Manassas (Bull Run) National Battlefield Park, Virginia (Historical Handbook No. 15), by Francis F. Wilshin', publisher: 'National Park Service, 1953 (Project Gutenberg edition)', url: 'https://gutenberg.org/cache/epub/47247/pg47247-images.html', checked: '2026-12-15' },
  { id: 'abt-bullrun-innocence', title: 'An End to Innocence (First Bull Run), by Bradley M. Gottfried', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/end-innocence', checked: '2026-12-15' },
  { id: 'abt-bullrun', title: 'Bull Run Battle Facts and Summary', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/bull-run', checked: '2026-12-15' },
  { id: 'nps-mana-opening-shots', title: 'Information Panel: Opening Shots', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/information-panel-opening-shots.htm', checked: '2026-12-15' },
  { id: 'nps-mana-first-contact', title: 'Information Panel: First Contact', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/information-panel-first-contact.htm', checked: '2026-12-15' },
  { id: 'nps-mana-matthews-panel', title: 'Information Panel: The Fight for Matthews Hill', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/information-panel-the-fight-for-matthews-hill.htm', checked: '2026-12-15' },
  { id: 'nps-mana-farm-ford', title: 'Information Panel: Farm Ford', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/information-panel-farm-ford.htm', checked: '2026-12-15' },
  { id: 'nps-mana-stone-wall', title: 'Information Panel: Like A Stone Wall', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/information-panel-like-a-stone-wall.htm', checked: '2026-12-15' },
  { id: 'nps-mana-cs-line', title: 'Confederate Line on Henry Hill', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/confederate-line-on-henry-hill.htm', checked: '2026-12-15' },
  { id: 'nps-mana-33rd-va', title: '33rd Virginia Position', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/33rd-virginia-position.htm', checked: '2026-12-15' },
  { id: 'nps-mana-ricketts', title: "Captain James Ricketts' Artillery Position", publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/captain-james-ricketts-artillery-position.htm', checked: '2026-12-15' },
  { id: 'nps-mana-final-struggle', title: 'Information Panel: Defeat and Disarray, Final Struggle', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/information-panel-defeat-and-disarray-final-struggle.htm', checked: '2026-12-15' },
  { id: 'nps-mana-14th-brooklyn', title: '14th Brooklyn Monument', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/000/14th-brooklyn-monument.htm', checked: '2026-12-15' },
  { id: 'nps-mana-bee', title: 'Bee Monument', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/places/000/bee-monument.htm', checked: '2026-12-15' },
  { id: 'nps-mana-henry-trail', title: 'Henry Hill Loop Trail', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/thingstodo/henry-hill-loop-trail.htm', checked: '2026-12-15' },
  { id: 'wvah-simpson-1861', title: 'Report of Capt. James H. Simpson, Martinsburg, July 4, 1861 (Official Records, Series 1, Vol. 2)', publisher: 'West Virginia Archives and History', url: 'https://archive.wvculture.org/History/sesquicentennial/18610702.html', checked: '2026-12-15' }
);

CW.events.push(
  {
    id: 'bullrun-opening-shots', short: 'Opening shots', title: 'Opening shots at the Stone Bridge', date: '1861-07-21', kind: 'battle',
    place: { name: 'Stone Bridge over Bull Run', at: [-77.5036, 38.8244], exact: true }, states: ['VA'], levels: ['closeup'],
    summary: 'Union artillery opened the battle near the Stone Bridge at dawn. It was a feint to hold the Confederates in place while the main Union column marched around their left.',
    facts: [
      'A large Union Parrott rifle fired the first shots near the Stone Bridge.',
      'Col. Nathan Evans guarded the bridge with a Confederate brigade of about 1,100 men. It held the left end of a Confederate line about seven miles long.',
      'Gen. Daniel Tyler’s Union division was to make a fake attack here. Col. Israel Richardson was to make another one at Blackburn’s Ford.',
      'After about two hours with no real attack, Evans grew suspicious.',
      'Sources differ on the time of the first shot, from about 5:15 a.m. to 6 a.m.'
    ],
    numbers: [
      { label: 'Evans’s brigade', value: 1100, about: true, unit: 'men', asOf: '1861-07-21', source: 'nps-mana-opening-shots' }
    ],
    sources: ['nps-mana-opening-shots', 'nps-mana-handbook', 'abt-bullrun-innocence'], see: ['bull-run', 'bullrun-sudley-march'],
    view: { center: [-77.515, 38.822], zoom: 12.5 }
  },
  {
    id: 'bullrun-sudley-march', short: 'Flank march', title: 'Union flank march by Sudley Ford', date: '1861-07-21', kind: 'military',
    place: { name: 'Sudley Springs Ford', at: [-77.5378, 38.8427], exact: true }, states: ['VA'], levels: ['closeup'],
    summary: 'McDowell’s plan was to march a big column north, cross Bull Run at Sudley Ford, and hit the Confederate left from the side. The march ran hours late.',
    facts: [
      'The divisions of Col. David Hunter and Col. Samuel Heintzelman made the flank march.',
      'More than 13,000 Union soldiers were strung out for nearly six miles. Tired, untrained men stopped to rest, and some stopped to pick blackberries.',
      'Col. Ambrose Burnside’s brigade led the column across Bull Run at Sudley Ford about 9:30 a.m., nearly three hours behind schedule.',
      'Confederate signal officer E. P. Alexander saw the column from a signal station and sent a flag message to Evans: “Look out for your left; you are turned.”'
    ],
    numbers: [
      { label: 'Union flanking column', value: 13000, about: true, unit: 'men (more than)', asOf: '1861-07-21', source: 'nps-mana-first-contact' }
    ],
    sources: ['nps-mana-first-contact', 'abt-bullrun-innocence', 'nps-mana-handbook'], see: ['bull-run', 'bullrun-matthews-hill'],
    view: { center: [-77.53, 38.83], zoom: 12.5 }
  },
  {
    id: 'bullrun-matthews-hill', short: 'Matthews Hill', title: 'Fight on Matthews Hill', date: '1861-07-21', kind: 'battle',
    place: { name: 'Matthews Hill', at: [-77.532, 38.8285], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'The first big fight of the day. A small Confederate force on Matthews Hill slowed the Union flank attack for about 90 minutes before it was driven back.',
    facts: [
      'Evans left a few companies at the Stone Bridge and moved most of his brigade to Matthews Hill to block the Union column.',
      'Burnside’s brigade attacked first. Six cannon of the 2nd Rhode Island Battery took the crest of the hill.',
      'Gen. Barnard Bee sent in his brigade, starting with the 4th Alabama. Col. Francis Bartow’s two Georgia regiments fought beside it.',
      'More Union brigades, including Porter’s, Sherman’s, and Keyes’s, came up. The Confederates fell back across Young’s Branch toward Henry Hill.',
      'McDowell shouted that the day was won. It was too early to say so.'
    ],
    numbers: [],
    sources: ['nps-mana-matthews-panel', 'abt-bullrun-innocence', 'nps-mana-handbook'], see: ['bull-run', 'bullrun-sudley-march', 'bullrun-stone-wall'],
    view: { center: [-77.53, 38.826], zoom: 13 }
  },
  {
    id: 'bullrun-farm-ford', short: 'Sherman crosses', title: 'Sherman crosses Bull Run at Farm Ford', date: '1861-07-21', kind: 'military',
    place: { name: 'Farm Ford', at: [-77.5094, 38.8279], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'Col. William T. Sherman found a shallow crossing above the Stone Bridge and led his brigade over Bull Run to join the fight on Matthews Hill.',
    facts: [
      'Sherman did not use the Stone Bridge because it was open to fire and rumored to be mined.',
      'A Confederate officer standing in the creek and taunting Union soldiers showed where the water was shallow.',
      'About 11 a.m. the brigade crossed in single file with no one firing at it. The Confederates had left to meet the Union flank column.',
      'There was no road to the ford, so Sherman’s cannon could not follow.'
    ],
    numbers: [],
    sources: ['nps-mana-farm-ford'], see: ['bullrun-matthews-hill'],
    view: { center: [-77.515, 38.826], zoom: 13 }
  },
  {
    id: 'bullrun-stone-wall', short: '“Stone wall”', title: 'Jackson stands “like a stone wall”', date: '1861-07-21', kind: 'battle',
    place: { name: 'Confederate line on Henry Hill', at: [-77.519, 38.8135], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'As beaten Confederate troops fled Matthews Hill, Gen. Thomas J. Jackson’s Virginia brigade formed a new line on Henry Hill. Gen. Bee pointed to it to rally his men, and Jackson got the nickname “Stonewall.”',
    facts: [
      'Jackson’s brigade of about 2,500 Virginians anchored the center of the new Confederate line on the east side of Henry Hill.',
      'One account has Bee shouting, “Look! There stands Jackson like a stone wall! Let us go to his assistance!” Accounts of his exact words differ.',
      'Bee was mortally wounded on Henry Hill and died the next day. He was the highest-ranking officer to die in the battle.',
      'The nickname spread quickly through the Confederate army and the South.',
      'Johnston and Beauregard reached the field, and more Confederate brigades came up on both sides of Jackson.'
    ],
    numbers: [
      { label: 'Jackson’s brigade', value: 2500, about: true, unit: 'men', asOf: '1861-07-21', source: 'nps-mana-stone-wall' }
    ],
    sources: ['nps-mana-stone-wall', 'nps-mana-bee', 'nps-mana-handbook', 'nps-mana-cs-line'], see: ['bullrun-matthews-hill', 'bullrun-henry-hill'],
    view: { center: [-77.521, 38.815], zoom: 13.3 }
  },
  {
    id: 'bullrun-henry-hill', short: 'Henry Hill', title: 'Fight for Henry Hill', date: '1861-07-21', kind: 'battle',
    place: { name: 'Henry Hill', at: [-77.5216, 38.8135], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'The heaviest fighting of the day. Two Union batteries were pushed onto Henry Hill close to the Confederate line, and both sides fought back and forth over the guns all afternoon.',
    facts: [
      'About 2 p.m. McDowell ordered the batteries of Capt. James Ricketts and Capt. Charles Griffin onto Henry Hill, about 300 yards from the Confederate guns. Both captains objected.',
      'The 33rd Virginia charged and captured two of Griffin’s guns. Many historians call this the turning point of the battle.',
      'Ricketts’s guns near the Henry House changed hands several times as regiments from both sides charged and countercharged.',
      'Some regiments on both sides wore gray, which caused confusion and friendly fire.',
      'Judith Henry, an elderly widow who would not leave her house, was mortally wounded by artillery fire. She was the only civilian killed in the battle.',
      'Sources differ on how many of Griffin’s guns went forward and were lost: two or three.'
    ],
    numbers: [
      { label: 'Union cannon brought onto Henry Hill', value: 11, unit: 'guns', asOf: '1861-07-21', source: 'nps-mana-ricketts' },
      { label: 'Union cannon on Henry Hill captured', value: 8, unit: 'guns', asOf: '1861-07-21', source: 'nps-mana-final-struggle' },
      { label: 'Confederate line on Henry Hill', value: 13, unit: 'cannon', asOf: '1861-07-21', source: 'nps-mana-cs-line' }
    ],
    sources: ['nps-mana-ricketts', 'nps-mana-33rd-va', 'nps-mana-final-struggle', 'abt-bullrun-innocence', 'nps-mana-henry-trail', 'nps-mana-handbook'], see: ['bullrun-stone-wall', 'bullrun-chinn-ridge'],
    view: { center: [-77.521, 38.815], zoom: 13.3 }
  },
  {
    id: 'bullrun-chinn-ridge', short: 'Chinn Ridge', title: 'Confederate attack on Chinn Ridge', date: '1861-07-21', kind: 'battle',
    place: { name: 'Chinn Ridge', at: [-77.5352, 38.8068], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'Late in the afternoon fresh Confederate brigades struck the Union right on Chinn Ridge. The Union line broke, and the retreat began.',
    facts: [
      'McDowell sent his last fresh brigade, under Col. Oliver O. Howard, south onto Chinn Ridge.',
      'Col. Arnold Elzey’s brigade, just off the trains from the Shenandoah Valley, fired into Howard’s men and attacked.',
      'Col. Jubal Early’s brigade hit the Union right in the flank and rear.',
      'The attack crushed McDowell’s right and started the rout of the Union army.',
      'Sources put this attack between about 3:45 p.m. and 4 p.m.'
    ],
    numbers: [
      { label: 'Elzey’s brigade', value: 1700, about: true, unit: 'men', asOf: '1861-07-21', source: 'nps-mana-handbook' }
    ],
    sources: ['abt-bullrun-innocence', 'nps-mana-handbook', 'nps-mana-henry-trail'], see: ['bullrun-henry-hill', 'bullrun-retreat'],
    view: { center: [-77.53, 38.811], zoom: 13 }
  },
  {
    id: 'bullrun-retreat', short: 'Union retreat', title: 'The Union retreat', date: '1861-07-21', end: '1861-07-22', kind: 'military',
    place: { name: 'Stone Bridge over Bull Run', at: [-77.5036, 38.8244], exact: true }, states: ['VA'], levels: ['closeup'],
    summary: 'The Union army fell back across Bull Run. The retreat began in order but turned into a panic, and the army streamed back toward Washington.',
    facts: [
      'Union regular infantry and cavalry covered the retreat from the field.',
      'Keyes’s brigade crossed back over the Stone Bridge, with Confederate cannon firing after it.',
      'A Confederate shot hit the bridge over Cub Run and blocked it with a wagon. Narrow bridges, overturned wagons, and civilians who had come out to watch slowed the escape.',
      'Hundreds of Union soldiers were captured, and so was Congressman Alfred Ely of New York.',
      'The Confederates were too disorganized to follow far, and the main Union army got away.'
    ],
    numbers: [],
    sources: ['abt-bullrun-innocence', 'nps-mana-handbook', 'abt-bullrun', 'nps-mana-final-struggle', 'nps-manassas'], see: ['bull-run', 'bullrun-chinn-ridge'],
    view: { center: [-77.51, 38.82], zoom: 12.3 }
  },
  {
    id: 'bullrun-blackburns-ford', short: 'Diversion', title: 'Union diversion at Blackburn’s Ford', date: '1861-07-21', kind: 'military',
    place: { name: 'Blackburn’s Ford', at: [-77.4496, 38.8034], exact: true }, states: ['VA'], levels: ['closeup'],
    summary: 'While the main attack went around the Confederate left, Richardson’s Union brigade made a show of force at Blackburn’s Ford, downstream.',
    facts: [
      'A Union probe here on July 18 had been driven back and showed the Confederates were strong at this ford.',
      'On July 21 Richardson was ordered to make a diversion here, and Col. Dixon Miles’s division was to guard Centreville.'
    ],
    numbers: [],
    sources: ['nps-mana-handbook', 'abt-bullrun-innocence'], see: ['bull-run', 'bullrun-opening-shots'],
    view: { center: [-77.47, 38.81], zoom: 12.3 }
  }
);

// Close-up units. Each unit has one place: where a source puts it during the main fighting of July 21.
(function () {
const brDay = '1861-07-21';
const brUnit = (u) => Object.assign({ levels: ['closeup'], from: brDay, to: brDay }, u);

CW.units.push(
  // ---- Union ----
  brUnit({
    id: 'br-us-burnside', name: "Burnside's brigade", short: 'Burnside', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'Second Brigade, Hunter’s division: 2nd New Hampshire, 1st and 2nd Rhode Island, 71st New York, 2nd Rhode Island Battery',
    commanders: [{ from: brDay, name: 'Col. Ambrose E. Burnside', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.533, 38.83], exact: false, source: 'nps-mana-matthews-panel' }],
    note: 'Led the flank march across Sudley Ford and opened the fight on Matthews Hill. One place only.',
    sources: ['nps-mana-us-oob', 'nps-mana-matthews-panel', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-2nd-ri', name: '2nd Rhode Island Infantry', short: '2nd RI', side: 'US', level: 'regiment', parent: 'us-mcdowell',
    made: 'Burnside’s brigade',
    commanders: [{ from: brDay, name: 'Col. John S. Slocum (killed)', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.532, 38.8288], exact: false, source: 'nps-mana-first-contact' }],
    note: 'The first Union regiment to deploy against Matthews Hill. Its colonel was killed, and Lt. Col. Frank Wheaton took over. One place only.',
    sources: ['nps-mana-first-contact', 'nps-mana-us-oob', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-2nd-ri-battery', name: '2nd Rhode Island Battery', short: '2nd RI Battery', side: 'US', level: 'battery', parent: 'us-mcdowell',
    made: 'Burnside’s brigade; six James rifles',
    commanders: [{ from: brDay, name: 'Capt. William H. Reynolds', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Crest of Matthews Hill', at: [-77.5335, 38.8293], exact: false, source: 'nps-mana-matthews-panel' }],
    note: 'Its six guns took the crest of Matthews Hill in the morning. One place only.',
    sources: ['nps-mana-matthews-panel', 'nps-mana-us-oob']
  }),
  brUnit({
    id: 'br-us-porter', name: "Porter's brigade", short: 'Porter', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'First Brigade, Hunter’s division: 8th, 14th, and 27th New York Militia, U.S. regular infantry, marines, and cavalry, Griffin’s battery',
    commanders: [{ from: brDay, name: 'Col. Andrew Porter', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.5355, 38.829], exact: false, source: 'nps-mana-handbook' }],
    note: 'Came up to support Burnside on Matthews Hill. Parts of it later fought on Henry Hill, and its regulars helped cover the retreat. One place only.',
    sources: ['nps-mana-us-oob', 'nps-mana-handbook', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-14th-brooklyn', name: '14th Brooklyn (14th New York Militia)', short: '14th Brooklyn', side: 'US', level: 'regiment', parent: 'us-mcdowell',
    made: 'Porter’s brigade; recruited mostly around Brooklyn',
    commanders: [{ from: brDay, name: 'Col. Alfred M. Wood (wounded)', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill', at: [-77.5245, 38.814], exact: false, source: 'nps-mana-14th-brooklyn' }],
    note: 'Fought on Henry Hill supporting the Union batteries. Its colonel was wounded, and Lt. Col. Edward Fowler took over. One place only.',
    sources: ['nps-mana-14th-brooklyn', 'nps-mana-us-oob']
  }),
  brUnit({
    id: 'br-us-sherman', name: "Sherman's brigade", short: 'Sherman', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'Third Brigade, Tyler’s division: 13th, 69th, and 79th New York, 2nd Wisconsin, Ayres’s battery',
    commanders: [{ from: brDay, name: 'Col. William T. Sherman', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill', at: [-77.524, 38.816], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Crossed Bull Run at Farm Ford about 11 a.m. to join the fight on Matthews Hill. Its regiments then attacked the Confederates on Henry Hill. Shown on Henry Hill only.',
    sources: ['nps-mana-us-oob', 'nps-mana-farm-ford', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-69th-ny', name: '69th New York Militia', short: '69th NY', side: 'US', level: 'regiment', parent: 'us-mcdowell',
    made: 'Sherman’s brigade',
    commanders: [{ from: brDay, name: 'Col. Michael Corcoran (wounded and captured)', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill, near Ricketts’s guns', at: [-77.5238, 38.8153], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'With the 38th New York it drove Confederates away from Ricketts’s guns, until Cocke’s brigade took them back. Its colonel was wounded and captured. One place only.',
    sources: ['abt-bullrun-innocence', 'nps-mana-us-oob']
  }),
  brUnit({
    id: 'br-us-keyes', name: "Keyes's brigade", short: 'Keyes', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'First Brigade, Tyler’s division: 2nd Maine, 1st, 2nd, and 3rd Connecticut',
    commanders: [{ from: brDay, name: 'Col. Erasmus D. Keyes', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Northeast slope of Henry Hill', at: [-77.5175, 38.8195], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Two of its regiments attacked Henry Hill and briefly pushed back the 5th Virginia and Hampton’s Legion. It later retreated over the Stone Bridge. One place only.',
    sources: ['nps-mana-us-oob', 'abt-bullrun-innocence', 'nps-mana-handbook']
  }),
  brUnit({
    id: 'br-us-franklin', name: "Franklin's brigade", short: 'Franklin', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'First Brigade, Heintzelman’s division: 5th and 11th Massachusetts, 1st Minnesota, 4th Pennsylvania, Ricketts’s battery',
    commanders: [{ from: brDay, name: 'Col. William B. Franklin', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill', at: [-77.525, 38.8146], exact: false, source: 'nps-mana-handbook' }],
    note: 'Joined the Union counterattacks on Henry Hill. Its 5th and 11th Massachusetts retook Ricketts’s guns for a time. One place only.',
    sources: ['nps-mana-us-oob', 'nps-mana-handbook', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-willcox', name: "Willcox's brigade", short: 'Willcox', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'Second Brigade, Heintzelman’s division: 11th and 38th New York, 1st and 4th Michigan, Arnold’s battery',
    commanders: [{ from: brDay, name: 'Col. Orlando B. Willcox (wounded and captured)', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill', at: [-77.5255, 38.813], exact: false, source: 'nps-mana-handbook' }],
    note: 'Joined the Union counterattacks on Henry Hill. Willcox was wounded and captured, and Col. J. H. Hobart Ward took over. One place only.',
    sources: ['nps-mana-us-oob', 'nps-mana-handbook', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-howard', name: "Howard's brigade", short: 'Howard', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'Third Brigade, Heintzelman’s division: 3rd, 4th, and 5th Maine, 2nd Vermont',
    commanders: [{ from: brDay, name: 'Col. Oliver O. Howard', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Chinn Ridge', at: [-77.5345, 38.8085], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'McDowell’s last fresh brigade. It held the Union right on Chinn Ridge until Elzey’s and Early’s brigades drove it off about 4 p.m. One place only.',
    sources: ['nps-mana-us-oob', 'abt-bullrun-innocence', 'nps-mana-handbook']
  }),
  brUnit({
    id: 'br-us-richardson', name: "Richardson's brigade", short: 'Richardson', side: 'US', level: 'brigade', parent: 'us-mcdowell',
    made: 'Fourth Brigade, Tyler’s division: 1st Massachusetts, 12th New York, 2nd and 3rd Michigan, two batteries',
    commanders: [{ from: brDay, name: 'Col. Israel B. Richardson', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'North of Blackburn’s Ford', at: [-77.449, 38.8048], exact: false, source: 'nps-mana-handbook' }],
    note: 'Made a diversion at Blackburn’s Ford, away from the main fighting. One place only.',
    sources: ['nps-mana-us-oob', 'nps-mana-handbook', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-us-ricketts', name: "Ricketts's battery (Company I, 1st U.S. Artillery)", short: 'Ricketts', side: 'US', level: 'battery', parent: 'us-mcdowell',
    made: 'Regular army battery in Franklin’s brigade',
    commanders: [{ from: brDay, name: 'Capt. James B. Ricketts (wounded and captured)', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill, near the Henry House', at: [-77.5232, 38.8148], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Sent onto Henry Hill about 2 p.m. Its guns changed hands several times. Ricketts was wounded and captured. One place only.',
    sources: ['nps-mana-ricketts', 'abt-bullrun-innocence', 'nps-mana-us-oob']
  }),
  brUnit({
    id: 'br-us-griffin', name: "Griffin's battery (Company D, 5th U.S. Artillery)", short: 'Griffin', side: 'US', level: 'battery', parent: 'us-mcdowell',
    made: 'Regular army battery in Porter’s brigade',
    commanders: [{ from: brDay, name: 'Capt. Charles Griffin', source: 'nps-mana-us-oob' }],
    track: [{ date: brDay, place: 'Henry Hill, south of the Henry House', at: [-77.5225, 38.8128], exact: false, source: 'nps-mana-handbook' }],
    note: 'Sent onto Henry Hill about 2 p.m. The 33rd Virginia captured two of its guns. One place only.',
    sources: ['nps-mana-ricketts', 'nps-mana-33rd-va', 'nps-mana-handbook', 'nps-mana-us-oob']
  }),

  // ---- Confederate: Beauregard's army ----
  brUnit({
    id: 'br-cs-evans', name: "Evans's brigade", short: 'Evans', side: 'CS', level: 'brigade', parent: 'cs-beauregard',
    made: 'Seventh Brigade: 1st Special Louisiana Battalion, 4th South Carolina, two cavalry companies',
    strength: [{ label: 'Brigade', value: 1100, about: true, unit: 'men', asOf: brDay, source: 'nps-mana-opening-shots' }],
    commanders: [{ from: brDay, name: 'Col. Nathan G. Evans', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.53, 38.8255], exact: false, source: 'nps-mana-opening-shots' }],
    note: 'Guarded the Stone Bridge at dawn, then moved most of its men to Matthews Hill to block the Union flank march. Shown on Matthews Hill only.',
    sources: ['nps-mana-opening-shots', 'nps-mana-cs-oob', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-cs-1st-la', name: '1st Special Louisiana Battalion', short: '1st La. Bn.', side: 'CS', level: 'regiment', parent: 'cs-beauregard',
    made: 'Evans’s brigade',
    commanders: [{ from: brDay, name: 'Maj. C. R. Wheat (wounded)', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.5315, 38.8263], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Clashed with the 2nd Rhode Island on Matthews Hill. Its commander was wounded. One place only.',
    sources: ['abt-bullrun-innocence', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-hampton', name: "Hampton's Legion", short: 'Hampton', side: 'CS', level: 'regiment', parent: 'cs-beauregard',
    made: 'South Carolina infantry, in Holmes’s reserve brigade',
    strength: [{ label: 'Legion', value: 600, about: true, unit: 'men', asOf: brDay, source: 'nps-mana-handbook' }],
    commanders: [{ from: brDay, name: 'Col. Wade Hampton (wounded)', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Robinson House', at: [-77.519, 38.8186], exact: false, source: 'nps-mana-henry-trail' }],
    note: 'Entered the battle at the Robinson House and covered the Confederate retreat from Matthews Hill. Later it helped retake Ricketts’s guns. Hampton was wounded. One place only.',
    sources: ['nps-mana-henry-trail', 'nps-mana-handbook', 'abt-bullrun-innocence', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-cocke', name: "Cocke's brigade", short: 'Cocke', side: 'CS', level: 'brigade', parent: 'cs-beauregard',
    made: 'Fifth Brigade: 8th, 18th, 19th, and 28th Virginia, 49th Virginia Battalion, two batteries',
    commanders: [{ from: brDay, name: 'Col. Philip St. George Cocke', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Henry Hill', at: [-77.5212, 38.8142], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Came up beside Jackson on Henry Hill. Three of its regiments retook Ricketts’s guns late in the fight. One place only.',
    sources: ['nps-mana-cs-oob', 'abt-bullrun-innocence', 'nps-mana-handbook']
  }),
  brUnit({
    id: 'br-cs-early', name: "Early's brigade", short: 'Early', side: 'CS', level: 'brigade', parent: 'cs-beauregard',
    made: 'Sixth Brigade: 7th Louisiana, 13th Mississippi, 7th Virginia, a Washington Artillery company',
    commanders: [{ from: brDay, name: 'Col. Jubal A. Early', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Chinn Ridge', at: [-77.5395, 38.807], exact: false, source: 'nps-mana-handbook' }],
    note: 'Arrived late and struck the Union right, held by Howard’s brigade on Chinn Ridge, in the flank and rear. It then helped round up prisoners. One place only.',
    sources: ['nps-mana-cs-oob', 'nps-mana-handbook', 'abt-bullrun-innocence']
  }),

  // ---- Confederate: Johnston's army ----
  brUnit({
    id: 'br-cs-jackson', name: "Jackson's brigade", short: 'Jackson', side: 'CS', level: 'brigade', parent: 'cs-johnston',
    made: 'First Brigade, Army of the Shenandoah: 2nd, 4th, 5th, 27th, and 33rd Virginia, Rockbridge Artillery',
    strength: [{ label: 'Brigade', value: 2500, about: true, unit: 'men', asOf: brDay, source: 'nps-mana-stone-wall' }],
    commanders: [{ from: brDay, name: 'Brig. Gen. Thomas J. Jackson (wounded)', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'East side of Henry Hill', at: [-77.519, 38.8135], exact: false, source: 'nps-mana-cs-line' }],
    note: 'Formed the center of the new Confederate line on Henry Hill, where Bee called Jackson a “stone wall.” One place only.',
    sources: ['nps-mana-stone-wall', 'nps-mana-cs-line', 'nps-mana-cs-oob', 'nps-mana-handbook']
  }),
  brUnit({
    id: 'br-cs-33rd-va', name: '33rd Virginia Infantry', short: '33rd Va.', side: 'CS', level: 'regiment', parent: 'cs-johnston',
    made: 'Jackson’s brigade, eight companies',
    commanders: [{ from: brDay, name: 'Col. Arthur C. Cummings', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Left end of Jackson’s line, Henry Hill', at: [-77.5205, 38.8118], exact: false, source: 'nps-mana-33rd-va' }],
    note: 'Held the left end of Jackson’s line. It charged and captured two of Griffin’s guns, a moment many historians call the turning point of the battle. One place only.',
    sources: ['nps-mana-33rd-va', 'nps-mana-cs-oob', 'abt-bullrun-innocence']
  }),
  brUnit({
    id: 'br-cs-bee', name: "Bee's brigade", short: 'Bee', side: 'CS', level: 'brigade', parent: 'cs-johnston',
    made: 'Third Brigade, Army of the Shenandoah: 4th Alabama, 2nd and 11th Mississippi, 6th North Carolina, Staunton Artillery',
    commanders: [{ from: brDay, name: 'Brig. Gen. Barnard E. Bee (mortally wounded)', source: 'nps-mana-bee' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.528, 38.8245], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Joined Evans on Matthews Hill and was driven back. Bee rallied his men on Henry Hill, where he was mortally wounded. Shown on Matthews Hill only.',
    sources: ['abt-bullrun-innocence', 'nps-mana-cs-oob', 'nps-mana-bee', 'nps-mana-handbook']
  }),
  brUnit({
    id: 'br-cs-4th-ala', name: '4th Alabama Infantry', short: '4th Ala.', side: 'CS', level: 'regiment', parent: 'cs-johnston',
    made: 'Bee’s brigade',
    commanders: [{ from: brDay, name: 'Col. Egbert Jones (killed)', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.5288, 38.8252], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'The first of Bee’s regiments sent onto Matthews Hill. Its colonel was killed. One place only.',
    sources: ['abt-bullrun-innocence', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-6th-nc', name: '6th North Carolina Infantry', short: '6th N.C.', side: 'CS', level: 'regiment', parent: 'cs-johnston',
    made: 'Bee’s brigade',
    commanders: [{ from: brDay, name: 'Col. Charles F. Fisher (killed)', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Confederate left, Henry Hill', at: [-77.5218, 38.811], exact: false, source: 'nps-mana-handbook' }],
    note: 'Reached the Confederate left on Henry Hill about 3 p.m. Its colonel was killed. One place only.',
    sources: ['nps-mana-handbook', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-bartow', name: "Bartow's brigade", short: 'Bartow', side: 'CS', level: 'brigade', parent: 'cs-johnston',
    made: 'Second Brigade, Army of the Shenandoah: 7th and 8th Georgia, Wise Artillery',
    strength: [{ label: '7th and 8th Georgia', value: 1400, about: true, unit: 'men', asOf: '1861-07-20', source: 'nps-mana-handbook' }],
    commanders: [{ from: brDay, name: 'Col. Francis S. Bartow (killed)', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Matthews Hill', at: [-77.5265, 38.824], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Its two Georgia regiments fought beside Bee on Matthews Hill. Bartow was killed. One place only.',
    sources: ['nps-mana-handbook', 'abt-bullrun-innocence', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-elzey', name: "Kirby Smith's brigade (Elzey)", short: 'Elzey', side: 'CS', level: 'brigade', parent: 'cs-johnston',
    made: 'Fourth Brigade, Army of the Shenandoah: 1st Maryland Battalion, 3rd Tennessee, 10th Virginia, Culpeper Artillery',
    strength: [{ label: 'Brigade', value: 1700, about: true, unit: 'men', asOf: brDay, source: 'nps-mana-handbook' }],
    commanders: [
      { from: brDay, name: 'Brig. Gen. Edmund Kirby Smith (wounded)', source: 'nps-mana-cs-oob' },
      { from: brDay, name: 'Col. Arnold Elzey', source: 'nps-mana-cs-oob' }
    ],
    track: [{ date: brDay, place: 'South end of Chinn Ridge', at: [-77.538, 38.805], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Came straight from the trains and attacked Howard’s brigade on Chinn Ridge. Kirby Smith was wounded, and Elzey took command. One place only.',
    sources: ['abt-bullrun-innocence', 'nps-mana-handbook', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-imboden', name: 'Staunton Artillery', short: 'Imboden', side: 'CS', level: 'battery', parent: 'cs-johnston',
    made: 'Bee’s brigade',
    commanders: [{ from: brDay, name: 'Capt. John D. Imboden', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Henry Hill', at: [-77.5195, 38.8147], exact: false, source: 'abt-bullrun-innocence' }],
    note: 'Fired from Henry Hill toward Matthews Hill and slowed the Union pursuit in the morning. One place only.',
    sources: ['abt-bullrun-innocence', 'nps-mana-henry-trail', 'nps-mana-cs-oob']
  }),
  brUnit({
    id: 'br-cs-stuart', name: '1st Virginia Cavalry', short: 'Stuart', side: 'CS', level: 'regiment', parent: 'cs-johnston',
    made: 'Cavalry of the Army of the Shenandoah, not part of a brigade',
    commanders: [{ from: brDay, name: 'Col. J. E. B. Stuart', source: 'nps-mana-cs-oob' }],
    track: [{ date: brDay, place: 'Manassas-Sudley Road, west of Henry Hill', at: [-77.5255, 38.81], exact: false, source: 'nps-mana-handbook' }],
    note: 'Charged up the Manassas-Sudley Road and scattered Union Zouaves guarding the batteries on Henry Hill. It later chased the retreating Union army. One place only.',
    sources: ['nps-mana-handbook', 'nps-mana-cs-oob', 'abt-bullrun']
  }),

  // Patterson's army: strength added to the row in units.js (same id; the rows are merged).
  {
    id: 'us-patterson', name: "Patterson's army", side: 'US', level: 'army', levels: ['country', 'region'],
    from: '1861-07-02', to: '1861-07-22',
    strength: [{ label: 'Force at Martinsburg, estimate by a Union engineer officer', value: 10000, about: true, unit: 'men', asOf: '1861-07-04', source: 'wvah-simpson-1861' }],
    track: [{ date: '1861-07-02', place: 'Potomac crossing near Williamsport', at: [-77.82, 39.6], exact: true, source: 'nps-hokesrun' }],
    note: 'The strength is Capt. James Simpson’s estimate in his July 4 report: “We probably are about 10,000 strong.” A National Park Service handbook says Patterson was first sent with about 18,000 men. That figure is from before July.',
    sources: ['wvah-simpson-1861', 'nps-mana-handbook']
  }
);
})();

CW.places.push(
  { name: 'Bull Run', at: [-77.477, 38.814], levels: ['closeup'], quiet: true, water: true },
  { name: 'Stone Bridge', at: [-77.5036, 38.8244], levels: ['closeup'] },
  { name: 'Sudley Springs Ford', at: [-77.5378, 38.8427], levels: ['closeup'] },
  { name: 'Farm Ford', at: [-77.5094, 38.8279], levels: ['closeup'] },
  { name: 'Matthews Hill', at: [-77.532, 38.8285], levels: ['closeup'], quiet: true },
  { name: 'Henry Hill', at: [-77.5205, 38.8125], levels: ['closeup'], quiet: true },
  { name: 'Henry House', at: [-77.5228, 38.815], levels: ['closeup'] },
  { name: 'Robinson House', at: [-77.519, 38.8186], levels: ['closeup'] },
  { name: 'Chinn Ridge', at: [-77.5352, 38.8068], levels: ['closeup'], quiet: true },
  { name: 'Blackburn’s Ford', at: [-77.4496, 38.8034], levels: ['closeup'] }
);
