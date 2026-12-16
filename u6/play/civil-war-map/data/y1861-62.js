// July 22, 1861 through Stones River (January 2, 1863): battles, laws, armies, and the Antietam close-up.
window.CW = window.CW || {};

CW.sources.push(
  // Battles and campaigns
  { id: 'abt-wilsons-creek', title: 'Wilson’s Creek', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/wilsons-creek', checked: '2026-12-15' },
  { id: 'cwsac-wilsons-creek', title: 'Wilson’s Creek (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=MO004', checked: '2026-12-15' },
  { id: 'abt-balls-bluff', title: 'Ball’s Bluff', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/balls-bluff', checked: '2026-12-15' },
  { id: 'cwsac-balls-bluff', title: 'Ball’s Bluff (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=VA006', checked: '2026-12-15' },
  { id: 'navy-port-royal', title: 'Battle of Port Royal Sound', publisher: 'Naval History and Heritage Command, U.S. Navy', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/civil-war/cw-operations-and-engagements/1861-civil-war/portroyal.html', checked: '2026-12-15' },
  { id: 'abt-fort-henry', title: 'Fort Henry', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/fort-henry', checked: '2026-12-15' },
  { id: 'cwsac-fort-henry', title: 'Fort Henry (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=TN001', checked: '2026-12-15' },
  { id: 'abt-fort-donelson', title: 'Fort Donelson', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/fort-donelson', checked: '2026-12-15' },
  { id: 'cwsac-fort-donelson', title: 'Fort Donelson (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=TN002', checked: '2026-12-15' },
  { id: 'nhf-nashville', title: 'Surrender of Nashville', publisher: 'Nashville Historical Foundation (Nashville Sites)', url: 'https://nashvillesites.org/records/surrender-of-nashville', checked: '2026-12-15' },
  { id: 'abt-pea-ridge', title: 'Pea Ridge', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/pea-ridge', checked: '2026-12-15' },
  { id: 'abt-hampton-roads', title: 'Hampton Roads', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/hampton-roads', checked: '2026-12-15' },
  { id: 'abt-kernstown', title: 'Kernstown (first battle)', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/kernstown', checked: '2026-12-15' },
  { id: 'abt-valley-1862', title: 'Stonewall Marches Through the Shenandoah', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/stonewall-marches-through-shenandoah', checked: '2026-12-15' },
  { id: 'nps-valley-1862', title: 'Jackson’s 1862 Valley Campaign', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/000/jackson1862-valley-campaign.htm', checked: '2026-12-15' },
  { id: 'abt-shiloh', title: 'Shiloh', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/shiloh', checked: '2026-12-15' },
  { id: 'cwsac-forts-jackson', title: 'Forts Jackson and Saint Philip (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=LA001', checked: '2026-12-15' },
  { id: 'cwsac-new-orleans', title: 'New Orleans (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=LA002', checked: '2026-12-15' },
  { id: 'abt-yorktown', title: 'Yorktown (1862)', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/yorktown', checked: '2026-12-15' },
  { id: 'abt-williamsburg', title: 'Williamsburg', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/williamsburg', checked: '2026-12-15' },
  { id: 'cwsac-corinth-1', title: 'Corinth I (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=MS016', checked: '2026-12-15' },
  { id: 'abt-seven-pines', title: 'Seven Pines', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/seven-pines', checked: '2026-12-15' },
  { id: 'abt-seven-days', title: 'The Seven Days Battles', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/seven-days-battles', checked: '2026-12-15' },
  { id: 'abt-peninsula', title: 'Peninsula Campaign', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/peninsula-campaign', checked: '2026-12-15' },
  { id: 'abt-malvern-hill', title: 'Malvern Hill', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/malvern-hill', checked: '2026-12-15' },
  { id: 'nps-rich-seven-days', title: '1862 Seven Days’ Battles', publisher: 'National Park Service, Richmond National Battlefield Park', url: 'https://www.nps.gov/rich/learn/historyculture/sevendays.htm', checked: '2026-12-15' },
  { id: 'abt-cedar-mountain', title: 'Cedar Mountain', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/cedar-mountain', checked: '2026-12-15' },
  { id: 'abt-second-manassas', title: 'Second Manassas', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/second-manassas', checked: '2026-12-15' },
  { id: 'abt-antietam', title: 'Antietam', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/antietam', checked: '2026-12-15' },
  { id: 'nps-antietam-overview', title: 'A Short Overview of the Battle of Antietam', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/a-short-overview-of-the-battle-of-antietam.htm', checked: '2026-12-15' },
  { id: 'nps-antietam-tour', title: 'Antietam Driving Tour', publisher: 'National Park Service, Antietam National Battlefield', url: 'https://www.nps.gov/anti/learn/education/driving-tour.htm', checked: '2026-12-15' },
  { id: 'hh31-across', title: 'Antietam (Historical Handbook No. 31): Across the Potomac', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31a.htm', checked: '2026-12-15' },
  { id: 'hh31-mcclellan', title: 'Antietam (Historical Handbook No. 31): McClellan in Command', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31b.htm', checked: '2026-12-15' },
  { id: 'hh31-lost-order', title: 'Antietam (Historical Handbook No. 31): The Lost Order', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31d.htm', checked: '2026-12-15' },
  { id: 'hh31-poised', title: 'Antietam (Historical Handbook No. 31): The Lines Are Poised for Action', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31i.htm', checked: '2026-12-15' },
  { id: 'hh31-hooker', title: 'Antietam (Historical Handbook No. 31): Hooker Strikes at Daybreak', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31j.htm', checked: '2026-12-15' },
  { id: 'hh31-mansfield', title: 'Antietam (Historical Handbook No. 31): Mansfield Renews the Attack', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31k.htm', checked: '2026-12-15' },
  { id: 'hh31-sunken-road', title: 'Antietam (Historical Handbook No. 31): The Fight for the Sunken Road', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31m.htm', checked: '2026-12-15' },
  { id: 'hh31-bridge', title: 'Antietam (Historical Handbook No. 31): Burnside Takes the Lower Bridge', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31n.htm', checked: '2026-12-15' },
  { id: 'hh31-ap-hill', title: 'Antietam (Historical Handbook No. 31): A. P. Hill Turns the Tide', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31o.htm', checked: '2026-12-15' },
  { id: 'hh31-retreat', title: 'Antietam (Historical Handbook No. 31): Retreat from Sharpsburg', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31p.htm', checked: '2026-12-15' },
  { id: 'hh31-campaign', title: 'Antietam (Historical Handbook No. 31): The Battle and the Campaign', publisher: 'National Park Service, 1960, revised 1961 (npshistory.com edition)', url: 'https://npshistory.com/handbooks/historical/31/hh31q.htm', checked: '2026-12-15' },
  { id: 'cwsac-corinth-2', title: 'Corinth II (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=MS002', checked: '2026-12-15' },
  { id: 'abt-perryville', title: 'Perryville', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/perryville', checked: '2026-12-15' },
  { id: 'abt-bragg-kentucky', title: 'General Bragg’s Impossible Dream: Take Kentucky', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/general-braggs-impossible-dream-take-kentucky', checked: '2026-12-15' },
  { id: 'abt-december-disaster', title: 'December Disaster (Holly Springs and Chickasaw Bayou)', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/december-disaster', checked: '2026-12-15' },
  { id: 'abt-fredericksburg', title: 'Fredericksburg', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/fredericksburg', checked: '2026-12-15' },
  { id: 'nps-fred-history', title: 'Battle of Fredericksburg History', publisher: 'National Park Service, Fredericksburg and Spotsylvania National Military Park', url: 'https://www.nps.gov/frsp/learn/historyculture/fburghist.htm', checked: '2026-12-15' },
  { id: 'nps-burnside-command', title: 'How Does Burnside Get Command?', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/000/how-does-burnside-get-command.htm', checked: '2026-12-15' },
  { id: 'abt-stones-river', title: 'Stones River', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/civil-war/battles/stones-river', checked: '2026-12-15' },
  { id: 'cwsac-stones-river', title: 'Stones River (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=TN010', checked: '2026-12-15' },
  { id: 'nps-stri-battle', title: 'The Battle of Stones River', publisher: 'National Park Service, Stones River National Battlefield', url: 'https://www.nps.gov/stri/learn/historyculture/battle0.htm', checked: '2026-12-15' },
  { id: 'nps-stri-approach', title: 'The Union Approach', publisher: 'National Park Service, Stones River National Battlefield', url: 'https://www.nps.gov/stri/learn/historyculture/unionapproach.htm', checked: '2026-12-15' },
  { id: 'mnhs-dakota-war', title: 'US-Dakota War of 1862', publisher: 'Minnesota Historical Society, Lower Sioux Agency', url: 'https://www.mnhs.org/lowersioux/learn/us-dakota-war-1862', checked: '2026-12-15' },
  // Laws, politics, and diplomacy
  { id: 'nps-contrabands', title: 'Fort Monroe and the Contrabands of War', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/fort-monroe-and-the-contrabands-of-war.htm', checked: '2026-12-15' },
  { id: 'nps-fomr-quarters', title: 'Building 1, Quarters No. 1 (Fort Monroe)', publisher: 'National Park Service, Fort Monroe National Monument', url: 'https://www.nps.gov/places/building-1-quarters-no-1.htm', checked: '2026-12-15' },
  { id: 'abt-fort-monroe', title: 'The Civil War in Hampton Roads: Fort Monroe', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/civil-war-hampton-roads-fort-monroe', checked: '2026-12-15' },
  { id: 'nps-butler', title: 'Benjamin F. Butler', publisher: 'National Park Service', url: 'https://www.nps.gov/people/benjaminfbutler.htm', checked: '2026-12-15' },
  { id: 'senate-confiscation', title: 'The Confiscation Acts', publisher: 'U.S. Senate', url: 'https://www.senate.gov/artandhistory/history/common/generic/ConfiscationActs.htm', checked: '2026-12-15' },
  { id: 'state-trent', title: 'The Trent Affair, 1861', publisher: 'Office of the Historian, U.S. Department of State', url: 'https://history.state.gov/milestones/1861-1865/trent-affair', checked: '2026-12-15' },
  { id: 'senate-dc-emancipation', title: 'The District of Columbia Emancipation Act', publisher: 'U.S. Senate', url: 'https://www.senate.gov/artandhistory/history/common/generic/DCEmancipationAct.htm', checked: '2026-12-15' },
  { id: 'nara-dc-emancipation', title: 'The District of Columbia Emancipation Act', publisher: 'National Archives', url: 'https://www.archives.gov/exhibits/featured-documents/dc-emancipation-act', checked: '2026-12-15' },
  { id: 'loc-conscription', title: 'Civil War Conscription Laws', publisher: 'Library of Congress, In Custodia Legis (Law Library blog)', url: 'https://blogs.loc.gov/law/2012/11/civil-war-conscription-laws/', checked: '2026-12-15' },
  { id: 'nara-homestead', title: 'Homestead Act (1862)', publisher: 'National Archives', url: 'https://www.archives.gov/milestone-documents/homestead-act', checked: '2026-12-15' },
  { id: 'nara-pacific-railway', title: 'Pacific Railway Act (1862)', publisher: 'National Archives', url: 'https://www.archives.gov/milestone-documents/pacific-railway-act', checked: '2026-12-15' },
  { id: 'nara-morrill', title: 'Morrill Act (1862)', publisher: 'National Archives', url: 'https://www.archives.gov/milestone-documents/morrill-act', checked: '2026-12-15' },
  { id: 'nara-prologue-1862', title: 'The Summer of 1862 (Prologue Magazine, Winter 2017)', publisher: 'National Archives', url: 'https://www.archives.gov/publications/prologue/2017/winter/summer-of-1862', checked: '2026-12-15' },
  { id: 'iowa-militia-act', title: 'Militia Act (primary source set: African Americans and the Civil War)', publisher: 'State Historical Society of Iowa', url: 'https://history.iowa.gov/history/education/educator-resources/primary-source-sets/african-americans-and-civil-war/militia-act', checked: '2026-12-15' },
  { id: 'hd-confiscation-2', title: '1862 Second Confiscation Act', publisher: 'House Divided Project, Dickinson College', url: 'https://housedivided.dickinson.edu/sites/ugrr/1862-second-confiscation-act/', checked: '2026-12-15' },
  { id: 'nps-prelim-ep', title: 'Preliminary Emancipation Proclamation', publisher: 'National Park Service, Antietam National Battlefield', url: 'https://home.nps.gov/anti/learn/historyculture/prelimemanproc.htm', checked: '2026-12-15' },
  { id: 'nara-ep', title: 'Emancipation Proclamation (1863)', publisher: 'National Archives', url: 'https://www.archives.gov/milestone-documents/emancipation-proclamation', checked: '2026-12-15' },
  // Armies and commanders
  { id: 'npg-mcclellan', title: 'A New Man in Charge: George B. McClellan (Part 2)', publisher: 'National Portrait Gallery, Smithsonian Institution', url: 'https://npg.si.edu/blog/new-man-charge-george-b-mcclellan-part-2', checked: '2026-12-15' },
  { id: 'nps-cwdw-command', title: 'Commanding the Defenses', publisher: 'National Park Service, Civil War Defenses of Washington', url: 'https://www.nps.gov/cwdw/learn/historyculture/commanding-the-defenses.htm', checked: '2026-12-15' },
  { id: 'abt-mcclellan', title: 'George B. McClellan', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/biographies/george-b-mcclellan', checked: '2026-12-15' },
  { id: 'abt-johnston', title: 'Joseph E. Johnston', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/biographies/joseph-e-johnston', checked: '2026-12-15' },
  { id: 'nps-winter-camp', title: 'A Confederate Winter Camp', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/a-confederate-winter-camp.htm', checked: '2026-12-15' },
  { id: 'ucsb-army-of-virginia', title: 'Order Constituting the Army of Virginia', publisher: 'The American Presidency Project, UC Santa Barbara', url: 'https://www.presidency.ucsb.edu/documents/order-constituting-the-army-virginia', checked: '2026-12-15' },
  { id: 'ocwc-army-of-virginia', title: 'Army of Virginia', publisher: 'Ohio Civil War Central', url: 'https://www.ohiocivilwarcentral.com/army-of-virginia/', checked: '2026-12-15' },
  { id: 'ocwc-army-tennessee-us', title: 'Army of the Tennessee', publisher: 'Ohio Civil War Central', url: 'https://www.ohiocivilwarcentral.com/army-of-the-tennessee/', checked: '2026-12-15' },
  { id: 'nps-aot-flag', title: 'Headquarters Flag of the Army of the Tennessee', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/000/headquarters-flag-of-the-army-of-the-tennessee.htm', checked: '2026-12-15' },
  { id: 'abt-buell', title: 'Don Carlos Buell', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/biographies/don-carlos-buell', checked: '2026-12-15' },
  { id: 'ecwc-army-ohio', title: 'Army of the Ohio', publisher: 'Essential Civil War Curriculum, Virginia Center for Civil War Studies at Virginia Tech', url: 'https://essentialcivilwarcurriculum.com/army-of-the-ohio.html', checked: '2026-12-15' },
  { id: 'nps-cws-chickamauga', title: 'The Battle for Chickamauga (National Park Civil War Series)', publisher: 'National Park Service and Eastern National (npshistory.com edition)', url: 'https://www.npshistory.com/publications/civil_war_series/10/sec1.htm', checked: '2026-12-15' },
  { id: 'nps-bragg', title: 'Braxton Bragg', publisher: 'National Park Service', url: 'https://www.nps.gov/people/braxton-bragg.htm', checked: '2026-12-15' },
  { id: 'ocwc-go151', title: 'General Orders No. 151, Department No. 2, CSA (November 20, 1862)', publisher: 'Ohio Civil War Central', url: 'https://www.ohiocivilwarcentral.com/general-orders-no-151-department-no-2-csa/', checked: '2026-12-15' }
);

const CAPITOL = { name: 'U.S. Capitol, Washington, D.C.', at: [-77.0091, 38.8899], exact: true };

CW.events.push(
  {
    id: 'contraband-decision', short: 'Contraband decision', title: 'The “contraband” decision at Fort Monroe', date: '1861-05-24', kind: 'politics',
    place: { name: 'Fort Monroe, Virginia', at: [-76.307, 37.0035], exact: true }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Gen. Benjamin Butler refused to return three enslaved men who had escaped to Fort Monroe. He called them “contraband of war,” property that could be used against the United States.',
    facts: [
      'On the night of May 23, 1861, Frank Baker, Shepard Mallory, and James Townsend escaped by boat to the fort. They had been forced to build Confederate gun positions at Sewell’s Point.',
      'Butler interviewed the three men on May 24. He had arrived at the fort only two days before.',
      'Confederates demanded the men back under the Fugitive Slave Act. Butler refused and explained his reasons in a letter of May 27.',
      'The men were not declared free. The army put them to work without pay.',
      'Within days, hundreds of freedom seekers came to the fort. The decision led toward the Confiscation Acts, the Emancipation Proclamation, and the Thirteenth Amendment.'
    ],
    sources: ['nps-fomr-quarters', 'abt-fort-monroe', 'nps-contrabands', 'nps-butler'], see: ['confiscation-act-1', 'confiscation-militia-1862'],
    view: { center: [-76.35, 37.0], zoom: 9.5 }
  },
  {
    id: 'confiscation-act-1', short: 'First Confiscation Act', title: 'The First Confiscation Act', date: '1861-08-06', kind: 'politics',
    place: CAPITOL, levels: ['country'],
    summary: 'Congress allowed the federal government to seize property used to support the rebellion, including enslaved people.',
    facts: [
      'The Senate passed the final bill on August 5, 1861, by a vote of 24 to 11. Lincoln signed it the next day.',
      'It mattered more as a symbol than in practice. It had little effect on the rebellion.',
      'It followed the “contraband” policy that began at Fort Monroe in May.'
    ],
    sources: ['senate-confiscation', 'nps-butler'], see: ['contraband-decision', 'confiscation-militia-1862']
  },
  {
    id: 'wilsons-creek', short: 'Wilson’s Creek', title: 'Battle of Wilson’s Creek', date: '1861-08-10', kind: 'battle',
    place: { name: 'Wilson’s Creek, near Springfield, Missouri', at: [-93.4207, 37.1153], exact: true }, states: ['MO'], levels: ['country', 'region'],
    summary: 'Union troops under Nathaniel Lyon attacked a larger Confederate and Missouri State Guard force southwest of Springfield and were beaten. Lyon was killed.',
    facts: [
      'Union: Brig. Gen. Nathaniel Lyon, then Maj. Samuel Sturgis. Confederate: Brig. Gen. Ben McCulloch and Maj. Gen. Sterling Price.',
      'It was the most important battle of 1861 west of the Mississippi River.',
      'The win gave the Confederates control of southwestern Missouri and encouraged Southern supporters there.',
      'Result: Confederate victory.',
      'Sources differ on losses. The American Battlefield Trust gives 2,330 casualties in all. The National Park Service battle summary gives 1,781.'
    ],
    numbers: [
      { label: 'Union troops', value: 5400, unit: 'men', asOf: '1861-08-10', source: 'abt-wilsons-creek' },
      { label: 'Confederate and Missouri State Guard troops', value: 11000, unit: 'men', asOf: '1861-08-10', source: 'abt-wilsons-creek' },
      { label: 'Union casualties', value: 1235, unit: 'casualties (estimated)', asOf: '1861-08-10', source: 'abt-wilsons-creek' },
      { label: 'Confederate casualties', value: 1095, unit: 'casualties (estimated)', asOf: '1861-08-10', source: 'abt-wilsons-creek' }
    ],
    sources: ['abt-wilsons-creek', 'cwsac-wilsons-creek'], see: ['pea-ridge'],
    view: { center: [-93.4, 37.2], zoom: 8 }
  },
  {
    id: 'balls-bluff', short: 'Ball’s Bluff', title: 'Battle of Ball’s Bluff', date: '1861-10-21', kind: 'battle',
    place: { name: 'Ball’s Bluff, near Leesburg, Virginia', at: [-77.527, 39.1306], exact: true }, states: ['VA'], levels: ['region'],
    summary: 'A badly planned Union crossing of the Potomac near Leesburg ended with Federal troops driven over a bluff and into the river.',
    facts: [
      'Union: Brig. Gen. Charles P. Stone. Confederate: Brig. Gen. Nathan G. Evans.',
      'Col. Edward Baker, a sitting U.S. senator, was killed. Many Union soldiers drowned, and hundreds surrendered.',
      'The defeat led Congress to create the Joint Committee on the Conduct of the War.',
      'Result: Confederate victory.',
      'Sources differ on losses: about 1,157 casualties in all (American Battlefield Trust) or 1,070 (National Park Service).'
    ],
    numbers: [
      { label: 'Union troops', value: 1720, unit: 'men', asOf: '1861-10-21', source: 'abt-balls-bluff' },
      { label: 'Confederate troops', value: 1709, unit: 'men', asOf: '1861-10-21', source: 'abt-balls-bluff' },
      { label: 'Union casualties', value: 1002, unit: 'casualties (estimated)', asOf: '1861-10-21', source: 'abt-balls-bluff' },
      { label: 'Confederate casualties', value: 155, unit: 'casualties (estimated)', asOf: '1861-10-21', source: 'abt-balls-bluff' }
    ],
    sources: ['abt-balls-bluff', 'cwsac-balls-bluff'], see: ['bull-run'],
    view: { center: [-77.55, 39.1], zoom: 9.5 }
  },
  {
    id: 'port-royal', short: 'Port Royal', title: 'Union capture of Port Royal Sound', date: '1861-11-07', kind: 'battle',
    place: { name: 'Port Royal Sound, South Carolina', at: [-80.68, 32.235], exact: false }, states: ['SC'], levels: ['country', 'region'],
    summary: 'A Union fleet under Flag Officer Samuel Du Pont shelled two Confederate forts at the mouth of Port Royal Sound. The garrisons left, and Union soldiers took both forts.',
    facts: [
      'Du Pont’s squadron had 11 regular gunboats and six armed merchant ships, with about 151 guns.',
      'Brig. Gen. Thomas W. Sherman commanded 12,000 soldiers sent with the fleet.',
      'Fort Walker on Hilton Head and Fort Beauregard on Bay Point were occupied before sunset.',
      'Port Royal became a Union base for blockading Charleston and Savannah.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union soldiers with the expedition', value: 12000, unit: 'men', asOf: '1861-11-07', source: 'navy-port-royal' },
      { label: 'Fort Walker garrison', value: 1450, unit: 'men', asOf: '1861-11-07', source: 'navy-port-royal' },
      { label: 'Fort Beauregard garrison', value: 640, unit: 'men', asOf: '1861-11-07', source: 'navy-port-royal' }
    ],
    sources: ['navy-port-royal'], see: ['blockade'],
    view: { center: [-80.7, 32.25], zoom: 9.5 }
  },
  {
    id: 'trent-affair', short: 'Trent Affair', title: 'The Trent Affair', date: '1861-11-08', end: '1861-12-26', kind: 'politics',
    place: { name: 'Washington, D.C.', at: [-77.0369, 38.9072], exact: false }, levels: ['country'],
    summary: 'A U.S. Navy captain stopped a British mail ship and seized two Confederate envoys. Britain protested, and for six weeks the two countries came close to war.',
    facts: [
      'On November 8, 1861, Capt. Charles Wilkes stopped the British ship Trent, which had left Cuba for England. He acted without orders from Washington.',
      'He took the Confederate envoys James Mason and John Slidell, and their secretaries.',
      'Britain called the seizure illegal. It demanded the men’s release and an apology, and sent troops to Canada.',
      'On December 26, 1861, Secretary of State William Seward agreed to free the prisoners. Britain accepted, and the crisis ended.',
      'The Lincoln administration avoided a second war, and Britain showed it would defend its neutrality.'
    ],
    sources: ['state-trent'], see: ['port-royal'],
    view: { center: [-77.04, 38.9], zoom: 5 }
  },
  {
    id: 'fort-henry', short: 'Fort Henry', title: 'Capture of Fort Henry', date: '1862-02-06', kind: 'battle',
    place: { name: 'Fort Henry, Tennessee River', at: [-88.0353, 36.5153], exact: false }, states: ['TN'], levels: ['region'],
    summary: 'Union gunboats under Flag Officer Andrew Foote shelled Fort Henry on the Tennessee River, and the fort surrendered. Grant’s infantry had landed nearby.',
    facts: [
      'Union: Brig. Gen. Ulysses S. Grant and Flag Officer Andrew Foote. Confederate: Brig. Gen. Lloyd Tilghman.',
      'Tilghman sent most of his men to Fort Donelson before he surrendered the fort.',
      'The win opened the Tennessee River to Union gunboats as far as Muscle Shoals, Alabama.',
      'The fort site is now under water.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 15000, unit: 'men', asOf: '1862-02-06', source: 'abt-fort-henry' },
      { label: 'Union casualties', value: 47, unit: 'casualties (estimated)', asOf: '1862-02-06', source: 'cwsac-fort-henry' },
      { label: 'Confederate casualties', value: 99, unit: 'casualties (estimated)', asOf: '1862-02-06', source: 'cwsac-fort-henry' }
    ],
    sources: ['abt-fort-henry', 'cwsac-fort-henry'], see: ['fort-donelson'],
    view: { center: [-87.95, 36.5], zoom: 9 }
  },
  {
    id: 'fort-donelson', short: 'Fort Donelson', title: 'Fort Donelson surrenders', date: '1862-02-13', end: '1862-02-16', kind: 'battle',
    place: { name: 'Fort Donelson, Cumberland River', at: [-87.8597, 36.4917], exact: true }, states: ['TN'], levels: ['country', 'region'],
    summary: 'Grant’s army trapped the Confederate garrison at Fort Donelson on the Cumberland River. A breakout failed, and more than 12,000 Confederates surrendered.',
    facts: [
      'When Gen. Simon Buckner asked for terms, Grant answered: “No terms except unconditional and immediate surrender can be accepted.”',
      'The reply earned Grant the nickname “Unconditional Surrender” Grant, and he was promoted to major general.',
      'The National Park Service battle summary says the victory helped keep Kentucky in the Union.',
      'Nashville soon fell and became a major Union supply depot.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 24531, unit: 'men', asOf: '1862-02-13', source: 'abt-fort-donelson' },
      { label: 'Confederate troops', value: 16171, unit: 'men', asOf: '1862-02-13', source: 'abt-fort-donelson' },
      { label: 'Union casualties', value: 2691, unit: 'killed, wounded, missing, and captured', asOf: '1862-02-16', source: 'abt-fort-donelson' },
      { label: 'Confederate casualties', value: 13846, unit: 'killed, wounded, missing, and captured', asOf: '1862-02-16', source: 'abt-fort-donelson' },
      { label: 'Confederates missing and captured', value: 12392, unit: 'men', asOf: '1862-02-16', source: 'abt-fort-donelson' }
    ],
    sources: ['abt-fort-donelson', 'cwsac-fort-donelson'], see: ['fort-henry', 'nashville-falls', 'shiloh'],
    view: { center: [-87.95, 36.5], zoom: 9 }
  },
  {
    id: 'nashville-falls', short: 'Nashville falls', title: 'Union troops take Nashville', date: '1862-02-25', kind: 'military',
    place: { name: 'Nashville, Tennessee', at: [-86.7816, 36.1627], exact: true }, states: ['TN'], levels: ['region'],
    summary: 'After Fort Donelson fell, Nashville surrendered to Don Carlos Buell’s Union army. It was the first Confederate state capital taken by Union forces.',
    facts: [
      'Mayor R. B. Cheatham surrendered the city to Buell on the afternoon of February 25, 1862.',
      'Nashville became a major Union supply depot in the West.'
    ],
    sources: ['nhf-nashville', 'abt-fort-donelson'], see: ['fort-donelson']
  },
  {
    id: 'pea-ridge', short: 'Pea Ridge', title: 'Battle of Pea Ridge (Elkhorn Tavern)', date: '1862-03-07', end: '1862-03-08', kind: 'battle',
    place: { name: 'Elkhorn Tavern, Pea Ridge, Arkansas', at: [-94.0253, 36.4532], exact: true }, states: ['AR', 'MO'], levels: ['country', 'region'],
    summary: 'A smaller Union army held off a Confederate attack in northwest Arkansas, a few miles south of the Missouri border.',
    facts: [
      'Union: Brig. Gen. Samuel R. Curtis. Confederate: Maj. Gen. Earl Van Dorn.',
      'Confederate generals Ben McCulloch and James McIntosh were killed.',
      'The win helped the Union hold the border state of Missouri for the next two years.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 10500, unit: 'men', asOf: '1862-03-07', source: 'abt-pea-ridge' },
      { label: 'Confederate troops', value: 16000, unit: 'men', asOf: '1862-03-07', source: 'abt-pea-ridge' },
      { label: 'Union casualties', value: 1384, unit: 'casualties (estimated)', asOf: '1862-03-08', source: 'abt-pea-ridge' },
      { label: 'Confederate casualties', value: 2500, about: true, unit: 'casualties (estimated)', asOf: '1862-03-08', source: 'abt-pea-ridge' }
    ],
    sources: ['abt-pea-ridge'], see: ['wilsons-creek'],
    view: { center: [-94.05, 36.45], zoom: 9 }
  },
  {
    id: 'hampton-roads', short: 'Monitor and Virginia', title: 'Battle of Hampton Roads: the ironclads', date: '1862-03-08', end: '1862-03-09', kind: 'battle',
    place: { name: 'Hampton Roads, Virginia', at: [-76.4, 36.98], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'The Confederate ironclad CSS Virginia sank and burned Union wooden warships. The next day the Union ironclad USS Monitor arrived, and the two fought the first battle between ironclad warships.',
    facts: [
      'March 8: the Virginia rammed and sank the USS Cumberland, and 121 sailors went down with her. The USS Congress was run aground and set on fire.',
      'March 9: the Monitor and the Virginia fought for hours. Neither ship sank, and the Virginia went back to Portsmouth.',
      'Union: Lt. John L. Worden (Monitor). Confederate: Franklin Buchanan on March 8, then Catesby Jones.',
      'The Monitor ended the threat to the Union blockade at Hampton Roads, and McClellan could move his army up the Virginia Peninsula.',
      'Result: inconclusive. The battle changed naval warfare.'
    ],
    numbers: [
      { label: 'Union casualties', value: 369, unit: 'killed and wounded', asOf: '1862-03-09', source: 'abt-hampton-roads' },
      { label: 'Confederate casualties', value: 24, unit: 'killed and wounded', asOf: '1862-03-09', source: 'abt-hampton-roads' }
    ],
    sources: ['abt-hampton-roads'], see: ['yorktown-siege', 'contraband-decision'],
    view: { center: [-76.35, 36.98], zoom: 9.5 }
  },
  {
    id: 'valley-campaign', short: 'Valley Campaign', title: 'Jackson’s Shenandoah Valley Campaign', date: '1862-03-23', end: '1862-06-09', kind: 'military',
    place: { name: 'Shenandoah Valley, Virginia', at: [-78.65, 38.65], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Stonewall Jackson’s small army marched up and down the Shenandoah Valley and beat several Union forces. It kept thousands of Union troops away from McClellan’s drive on Richmond.',
    facts: [
      'Kernstown, March 23: a tactical defeat for Jackson, but it kept Union troops in the Valley.',
      'McDowell, May 8: Confederate victory.',
      'Front Royal, May 23, and Winchester: Jackson routed Nathaniel Banks’s army.',
      'Cross Keys, June 8, and Port Republic, June 9: Confederate victories that ended the campaign.',
      'Jackson left the Valley on June 17 to join Lee near Richmond.',
      'Sources differ on Jackson’s starting strength: about 3,500 (National Park Service) or 4,600 (American Battlefield Trust).'
    ],
    numbers: [
      { label: 'Jackson’s army after Ewell’s division joined', value: 17000, unit: 'men', asOf: '1862-05-23', source: 'abt-valley-1862' },
      { label: 'Union casualties at Kernstown', value: 590, unit: 'casualties', asOf: '1862-03-23', source: 'abt-kernstown' },
      { label: 'Confederate casualties at Kernstown', value: 718, unit: 'casualties', asOf: '1862-03-23', source: 'abt-kernstown' }
    ],
    sources: ['abt-valley-1862', 'nps-valley-1862', 'abt-kernstown'], see: ['seven-days'],
    view: { center: [-78.6, 38.7], zoom: 7.4 }
  },
  {
    id: 'yorktown-siege', short: 'Yorktown siege', title: 'McClellan besieges Yorktown', date: '1862-04-05', end: '1862-05-04', kind: 'military',
    place: { name: 'Yorktown, Virginia', at: [-76.5097, 37.2388], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'McClellan moved the Army of the Potomac by water to the Virginia Peninsula. He laid siege to the Confederate lines at Yorktown for a month instead of attacking.',
    facts: [
      'Union: Maj. Gen. George B. McClellan. Confederate: Gen. Joseph E. Johnston.',
      'The Confederates left Yorktown on May 4.',
      'McClellan attacked Johnston’s rear guard at Williamsburg on May 5.'
    ],
    numbers: [
      { label: 'Union troops', value: 121500, unit: 'men', asOf: '1862-04-05', source: 'abt-yorktown' },
      { label: 'Confederate troops', value: 35000, unit: 'men', asOf: '1862-04-05', source: 'abt-yorktown' }
    ],
    sources: ['abt-yorktown', 'abt-williamsburg'], see: ['williamsburg', 'seven-pines', 'hampton-roads'],
    view: { center: [-76.75, 37.3], zoom: 8.3 }
  },
  {
    id: 'shiloh', short: 'Shiloh', title: 'Battle of Shiloh (Pittsburg Landing)', date: '1862-04-06', end: '1862-04-07', kind: 'battle',
    place: { name: 'Pittsburg Landing, Tennessee', at: [-88.3217, 35.1503], exact: true }, states: ['TN', 'MS'], levels: ['country', 'region'],
    summary: 'Albert Sidney Johnston’s Confederate army surprised Grant’s army at Pittsburg Landing. Union troops held on, Buell’s army arrived overnight, and the Union drove the Confederates back on the second day.',
    facts: [
      'Union: Maj. Gen. Ulysses S. Grant (Army of the Tennessee) and Maj. Gen. Don Carlos Buell (Army of the Ohio). Confederate: Gen. Albert Sidney Johnston, then Gen. P. G. T. Beauregard (Army of Mississippi).',
      'On April 6, Johnston was shot in the knee near the Hornets’ Nest and bled to death.',
      'On April 7, nearly 54,000 Union troops faced about 30,000 Confederates, who retreated to Corinth, Mississippi.',
      'The huge losses ended the belief that the war would be short.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 65085, unit: 'men (both Union armies)', asOf: '1862-04-06', source: 'abt-shiloh' },
      { label: 'Confederate troops', value: 44968, unit: 'men', asOf: '1862-04-06', source: 'abt-shiloh' },
      { label: 'Union casualties', value: 13047, unit: 'killed, wounded, missing, and captured', asOf: '1862-04-07', source: 'abt-shiloh' },
      { label: 'Confederate casualties', value: 10669, unit: 'killed, wounded, missing, and captured', asOf: '1862-04-07', source: 'abt-shiloh' }
    ],
    sources: ['abt-shiloh'], see: ['fort-donelson', 'corinth-siege'],
    view: { center: [-88.35, 35.1], zoom: 8.5 }
  },
  {
    id: 'dc-emancipation', short: 'Slavery ends in D.C.', title: 'Congress ends slavery in the District of Columbia', date: '1862-04-16', kind: 'politics',
    place: CAPITOL, levels: ['country'],
    summary: 'Lincoln signed a law that freed enslaved people in Washington, D.C., and paid loyal owners for them.',
    facts: [
      'It came eight and a half months before the Emancipation Proclamation.',
      'Owners loyal to the Union could receive up to $300 for each person freed.',
      'The law also offered up to $100 to each freed person who chose to leave the United States.',
      'Commissioners approved 930 petitions, freeing 2,989 people.'
    ],
    numbers: [
      { label: 'People freed under the law', value: 2989, unit: 'people', asOf: '1863-01-14', source: 'nara-dc-emancipation' },
      { label: 'Most paid to an owner per person freed', value: 300, unit: 'dollars', asOf: '1862-04-16', source: 'nara-dc-emancipation' }
    ],
    sources: ['nara-dc-emancipation', 'senate-dc-emancipation'], see: ['confiscation-militia-1862', 'prelim-emancipation']
  },
  {
    id: 'cs-conscription', short: 'Confederate draft', title: 'The Confederacy passes a draft law', date: '1862-04-16', kind: 'politics',
    place: { name: 'Richmond, Virginia', at: [-77.4337, 37.5387], exact: true }, levels: ['country'],
    summary: 'The Confederate Congress made white men ages 18 to 35 subject to three years of military service.',
    facts: [
      'A man who was drafted could hire a substitute to serve in his place.',
      'A law of April 21, 1862, exempted men in certain jobs from the draft.'
    ],
    sources: ['loc-conscription'], see: ['confiscation-militia-1862']
  },
  {
    id: 'new-orleans', short: 'New Orleans falls', title: 'Farragut’s fleet captures New Orleans', date: '1862-04-24', end: '1862-05-01', kind: 'battle',
    place: { name: 'New Orleans, Louisiana', at: [-90.0715, 29.9511], exact: true }, states: ['LA'], levels: ['country', 'region'],
    summary: 'Flag Officer David Farragut ran his fleet past the forts below New Orleans at night. The largest city in the Confederacy surrendered.',
    facts: [
      'April 16: the mortar schooners began a seven-day shelling of the forts.',
      'April 24: Farragut’s ships ran past Forts Jackson and St. Philip.',
      'April 25: Farragut reached New Orleans and demanded its surrender.',
      'April 28: the city surrendered, and so did the forts.',
      'May 1: Maj. Gen. Benjamin Butler’s soldiers began to occupy the city.'
    ],
    numbers: [
      { label: 'Union warships', value: 24, unit: 'vessels, plus 19 mortar schooners', asOf: '1862-04-08', source: 'cwsac-forts-jackson' },
      { label: 'Union casualties at the forts', value: 229, unit: 'casualties (estimated)', asOf: '1862-04-28', source: 'cwsac-forts-jackson' },
      { label: 'Confederate casualties at the forts', value: 782, unit: 'casualties (estimated)', asOf: '1862-04-28', source: 'cwsac-forts-jackson' }
    ],
    sources: ['cwsac-new-orleans', 'cwsac-forts-jackson'], see: ['blockade'],
    view: { center: [-89.75, 29.65], zoom: 7.6 }
  },
  {
    id: 'williamsburg', short: 'Williamsburg', title: 'Battle of Williamsburg', date: '1862-05-05', kind: 'battle',
    place: { name: 'Williamsburg, Virginia', at: [-76.7075, 37.2707], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Union troops caught up with the Confederate rear guard at Williamsburg. The Confederates held long enough for Johnston’s army to keep retreating.',
    facts: ['Union: Maj. Gen. George B. McClellan. Confederate: Gen. Joseph E. Johnston.', 'Johnston had left Yorktown the day before.', 'Result: inconclusive.'],
    numbers: [
      { label: 'Union casualties', value: 2283, unit: 'casualties (estimated)', asOf: '1862-05-05', source: 'abt-williamsburg' },
      { label: 'Confederate casualties', value: 1560, unit: 'casualties (estimated)', asOf: '1862-05-05', source: 'abt-williamsburg' }
    ],
    sources: ['abt-williamsburg'], see: ['yorktown-siege', 'seven-pines']
  },
  {
    id: 'homestead-act', short: 'Homestead Act', title: 'The Homestead Act', date: '1862-05-20', kind: 'politics',
    place: CAPITOL, levels: ['country'],
    summary: 'A settler could claim 160 acres of public land in the West, then own it after living on it and farming it for five years.',
    facts: [
      'The settler paid only a small registration fee.',
      'A settler could also buy the land after six months for $1.25 an acre.',
      'Union soldiers could count their time in the army toward the five years.',
      'About 80 million acres went to homesteaders by 1904. Much other land went to speculators, cattle owners, and railroads.'
    ],
    numbers: [{ label: 'Land per claim', value: 160, unit: 'acres', asOf: '1862-05-20', source: 'nara-homestead' }],
    sources: ['nara-homestead'], see: ['pacific-railway-act', 'morrill-act']
  },
  {
    id: 'corinth-siege', short: 'Siege of Corinth', title: 'Union armies take Corinth', date: '1862-05-25', end: '1862-05-30', kind: 'military',
    place: { name: 'Corinth, Mississippi', at: [-88.5223, 34.9343], exact: true }, states: ['MS'], levels: ['region'],
    summary: 'After Shiloh, Gen. Henry Halleck led the Union armies slowly toward the rail center of Corinth. Beauregard’s Confederate army slipped away before the siege could close.',
    facts: [
      'On the night of May 29 to 30, Beauregard left Corinth and fell back to Tupelo.',
      'Corinth was a vital railroad junction, and now the Union held it.'
    ],
    sources: ['cwsac-corinth-1', 'abt-shiloh'], see: ['shiloh', 'corinth-1862']
  },
  {
    id: 'seven-pines', short: 'Seven Pines', title: 'Seven Pines: Lee takes command', date: '1862-05-31', end: '1862-06-01', kind: 'battle',
    place: { name: 'Seven Pines, near Richmond', at: [-77.3014, 37.5193], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Johnston attacked part of McClellan’s army a few miles east of Richmond. Johnston was wounded, and on June 1 Robert E. Lee took command of the army.',
    facts: [
      'Union: Maj. Gen. George B. McClellan. Confederate: Gen. Joseph E. Johnston, then Gen. Gustavus W. Smith, then Gen. Robert E. Lee.',
      'Result: inconclusive.',
      'Lee’s army became known as the Army of Northern Virginia.'
    ],
    numbers: [
      { label: 'Union troops', value: 34000, unit: 'men', asOf: '1862-05-31', source: 'abt-seven-pines' },
      { label: 'Confederate troops', value: 39000, unit: 'men', asOf: '1862-05-31', source: 'abt-seven-pines' },
      { label: 'Union casualties', value: 5739, unit: 'casualties (estimated)', asOf: '1862-06-01', source: 'abt-seven-pines' },
      { label: 'Confederate casualties', value: 7997, unit: 'casualties (estimated)', asOf: '1862-06-01', source: 'abt-seven-pines' }
    ],
    sources: ['abt-seven-pines', 'abt-johnston'], see: ['seven-days'],
    view: { center: [-77.3, 37.5], zoom: 9 }
  },
  {
    id: 'seven-days', short: 'Seven Days', title: 'The Seven Days Battles', date: '1862-06-25', end: '1862-07-01', kind: 'battle',
    place: { name: 'East of Richmond, Virginia', at: [-77.29, 37.5], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'In a week of battles, Lee attacked McClellan again and again and drove the Union army away from Richmond to the James River.',
    facts: [
      'Battles: Oak Grove (June 25), Beaver Dam Creek (June 26), Gaines’ Mill (June 27), Savage’s Station (June 29), Glendale (June 30), and Malvern Hill (July 1).',
      'Malvern Hill on July 1 was a Union victory, but McClellan kept retreating. Richmond was safe.',
      'McClellan reached Harrison’s Landing on the James River on July 2. His campaign to take Richmond was over.',
      'Jackson’s men came from the Shenandoah Valley to join Lee.',
      'The American Battlefield Trust calls it the first great turning point of the war. It started Lee’s rise.'
    ],
    numbers: [
      { label: 'McClellan’s army', value: 125000, about: true, unit: 'men', asOf: '1862-06-25', source: 'abt-peninsula' },
      { label: 'Lee’s army', value: 65000, about: true, unit: 'men', asOf: '1862-06-25', source: 'nps-rich-seven-days' },
      { label: 'Confederate casualties, all seven days', value: 19000, about: true, unit: 'casualties', asOf: '1862-07-01', source: 'abt-seven-days' },
      { label: 'Union casualties, all seven days', value: 15000, about: true, unit: 'casualties', asOf: '1862-07-01', source: 'abt-seven-days' }
    ],
    sources: ['abt-seven-days', 'abt-peninsula', 'abt-malvern-hill', 'nps-rich-seven-days'], see: ['seven-pines', 'valley-campaign', 'second-bull-run'],
    view: { center: [-77.28, 37.48], zoom: 8.8 }
  },
  {
    id: 'pacific-railway-act', short: 'Pacific Railway Act', title: 'The Pacific Railway Act', date: '1862-07-01', kind: 'politics',
    place: CAPITOL, levels: ['country'],
    summary: 'Congress backed a railroad across the continent, built by the Union Pacific from Omaha and the Central Pacific from Sacramento.',
    facts: [
      'The companies got a 200-foot right of way on each side of the track, five alternate sections of land per mile on each side, and U.S. bonds.',
      'The last spike was driven at Promontory, Utah, on May 10, 1869. A trip of several months became about one week.'
    ],
    sources: ['nara-pacific-railway'], see: ['homestead-act', 'morrill-act']
  },
  {
    id: 'morrill-act', short: 'Morrill Act', title: 'The Morrill Land-Grant College Act', date: '1862-07-02', kind: 'politics',
    place: CAPITOL, levels: ['country'],
    summary: 'Congress gave each state public land to sell to fund colleges that taught agriculture and the mechanic arts.',
    facts: [
      'Each state got 30,000 acres for each of its senators and representatives.',
      'It was the first federal aid to higher education.',
      'Much of the land had been taken from Native nations.'
    ],
    numbers: [{ label: 'Land per member of Congress', value: 30000, unit: 'acres', asOf: '1862-07-02', source: 'nara-morrill' }],
    sources: ['nara-morrill'], see: ['homestead-act', 'pacific-railway-act']
  },
  {
    id: 'confiscation-militia-1862', short: 'Confiscation and Militia Acts', title: 'The Second Confiscation Act and the Militia Act', date: '1862-07-17', kind: 'politics',
    place: CAPITOL, levels: ['country'],
    summary: 'Congress declared free the enslaved people of Confederates who reached Union lines, and allowed Black men to serve in the Union army.',
    facts: [
      'Second Confiscation Act: enslaved people of those in rebellion who reached or were captured by the army were “forever free.” The army could not return people who escaped.',
      'Militia Act: the president could enlist “persons of African descent.” A man who served freed his mother, wife, and children, if their owner was disloyal.',
      'Black soldiers were paid $10 a month, with $3 held back for clothing. White soldiers got $13.',
      'Lincoln signed both laws on July 17, 1862.'
    ],
    numbers: [
      { label: 'Monthly pay, Black soldiers', value: 10, unit: 'dollars', asOf: '1862-07-17', source: 'nara-prologue-1862' },
      { label: 'Monthly pay, white soldiers', value: 13, unit: 'dollars', asOf: '1862-07-17', source: 'nara-prologue-1862' }
    ],
    sources: ['nara-prologue-1862', 'iowa-militia-act', 'hd-confiscation-2', 'senate-confiscation'], see: ['confiscation-act-1', 'prelim-emancipation']
  },
  {
    id: 'cedar-mountain', short: 'Cedar Mountain', title: 'Battle of Cedar Mountain', date: '1862-08-09', kind: 'battle',
    place: { name: 'Cedar Mountain, Culpeper County, Virginia', at: [-78.087, 38.413], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Jackson’s men beat Nathaniel Banks’s corps of Pope’s new Army of Virginia. The fighting in Virginia moved north from the Peninsula.',
    facts: [
      'Union: Maj. Gen. Nathaniel Banks. Confederate: Maj. Gen. Thomas J. “Stonewall” Jackson.',
      'Pope had marched into Culpeper County on August 6.',
      'Confederate Brig. Gen. Charles Winder was killed.',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 8000, unit: 'men', asOf: '1862-08-09', source: 'abt-cedar-mountain' },
      { label: 'Confederate troops', value: 24000, unit: 'men', asOf: '1862-08-09', source: 'abt-cedar-mountain' },
      { label: 'Union casualties', value: 2353, unit: 'casualties (estimated)', asOf: '1862-08-09', source: 'abt-cedar-mountain' },
      { label: 'Confederate casualties', value: 1338, unit: 'casualties (estimated)', asOf: '1862-08-09', source: 'abt-cedar-mountain' }
    ],
    sources: ['abt-cedar-mountain'], see: ['second-bull-run']
  },
  {
    id: 'dakota-war', short: 'U.S.-Dakota War', title: 'The U.S.-Dakota War of 1862', date: '1862-08-17', end: '1862-12-26', kind: 'military',
    place: { name: 'Minnesota River Valley, near the Lower Sioux Agency', at: [-94.995, 44.525], exact: false }, states: ['MN'], levels: ['country', 'region'],
    summary: 'After the U.S. government failed to make treaty payments and deliver food, a war broke out between Dakota people and settlers and soldiers in Minnesota. It ended in mass trials and the largest mass execution in U.S. history.',
    facts: [
      'Under treaties of 1851, the Dakota gave up 24 million acres. Late payments and food shortages left them desperate.',
      'The war began August 17, 1862. It ended with a Dakota defeat at Wood Lake on September 23.',
      'More than 600 settlers and soldiers were killed. An estimated 75 to 100 Dakota soldiers were killed.',
      'A military commission tried 392 Dakota men and sentenced 303 to death. Lincoln reviewed the trials and cut the list to 39. One was spared.',
      'On December 26, 1862, 38 Dakota men were hanged at Mankato. The Dakota were then forced out of the Minnesota River Valley.'
    ],
    numbers: [
      { label: 'Dakota men tried', value: 392, unit: 'men', asOf: '1862-11-05', source: 'mnhs-dakota-war' },
      { label: 'Men hanged at Mankato', value: 38, unit: 'men', asOf: '1862-12-26', source: 'mnhs-dakota-war' }
    ],
    sources: ['mnhs-dakota-war'],
    view: { center: [-94.6, 44.5], zoom: 7 }
  },
  {
    id: 'second-bull-run', short: 'Second Bull Run', title: 'Second Battle of Bull Run (Manassas)', date: '1862-08-28', end: '1862-08-30', kind: 'battle',
    place: { name: 'Manassas battlefield, Virginia', at: [-77.535, 38.816], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Lee’s army beat John Pope’s Army of Virginia on the same ground as the first battle. The win opened the way for Lee to invade Maryland.',
    facts: [
      'Union: Maj. Gen. John Pope (Army of Virginia). Confederate: Gen. Robert E. Lee (Army of Northern Virginia).',
      'Pope lost his command and was sent to the Department of the Northwest.',
      'Lee crossed the Potomac into Maryland on September 5.',
      'Result: Confederate victory.',
      'Sources differ on Union losses: 14,462 (American Battlefield Trust) or nearly 13,800 (Ohio Civil War Central).'
    ],
    numbers: [
      { label: 'Union troops', value: 70000, unit: 'men', asOf: '1862-08-28', source: 'abt-second-manassas' },
      { label: 'Confederate troops', value: 55000, unit: 'men', asOf: '1862-08-28', source: 'abt-second-manassas' },
      { label: 'Union casualties', value: 14462, unit: 'killed, wounded, missing, and captured', asOf: '1862-08-30', source: 'abt-second-manassas' },
      { label: 'Confederate casualties', value: 7387, unit: 'killed, wounded, missing, and captured', asOf: '1862-08-30', source: 'abt-second-manassas' }
    ],
    sources: ['abt-second-manassas', 'ocwc-army-of-virginia'], see: ['bull-run', 'cedar-mountain', 'maryland-invasion'],
    view: { center: [-77.55, 38.82], zoom: 10 }
  },
  {
    id: 'maryland-invasion', short: 'Lee enters Maryland', title: 'Lee invades Maryland', date: '1862-09-05', end: '1862-09-15', kind: 'military',
    place: { name: 'Frederick, Maryland', at: [-77.4105, 39.4143], exact: true }, states: ['MD'], levels: ['region'],
    summary: 'Lee led nearly 55,000 men across the Potomac into Maryland. He hoped a win in the North could bring peace on Southern terms or recognition by Britain and France.',
    facts: [
      'On September 5 and 6, 1862, Lee’s army waded the Potomac at White’s Ford near Leesburg. It marched into Frederick on September 7.',
      'McClellan reached Frederick on September 13. That afternoon his men found a copy of Lee’s Special Order 191, which showed Lee’s army was divided.',
      'Jackson captured the Union garrison at Harpers Ferry on September 15.',
      'Lee pulled his army together at Sharpsburg, behind Antietam Creek.'
    ],
    numbers: [{ label: 'Lee’s army crossing the Potomac', value: 55000, about: true, unit: 'men', asOf: '1862-09-05', source: 'hh31-across' }],
    sources: ['hh31-across', 'hh31-lost-order', 'nps-antietam-overview'], see: ['second-bull-run', 'antietam'],
    view: { center: [-77.6, 39.35], zoom: 8.6 }
  },
  {
    id: 'antietam', short: 'Antietam', title: 'Battle of Antietam (Sharpsburg)', date: '1862-09-17', kind: 'battle',
    place: { name: 'Antietam Creek, near Sharpsburg, Maryland', at: [-77.7447, 39.4733], exact: true }, states: ['MD'], levels: ['country', 'region', 'closeup'],
    summary: 'McClellan’s army attacked Lee’s army along Antietam Creek. It was the bloodiest single day in American history. Lee’s invasion ended, and Lincoln used the result to announce emancipation.',
    facts: [
      'Morning: Hooker’s I Corps, then Mansfield’s XII Corps, attacked Jackson’s men in the Miller Cornfield and around the Dunker Church. The Cornfield changed hands again and again.',
      'About 9:30 a.m.: Sumner’s II Corps sent a division into the West Woods. In about 20 minutes, more than 2,200 Union soldiers were killed or wounded.',
      'Midday: about 2,200 Confederates in the Sunken Road held off nearly 10,000 Union soldiers for about three hours. Just after noon their line broke. The lane became known as Bloody Lane.',
      'About 1 p.m.: Burnside’s IX Corps finally crossed the Lower Bridge, now called Burnside Bridge, after about 500 Georgians held it for three hours.',
      'Afternoon: as Burnside neared Sharpsburg, A. P. Hill’s division arrived from Harpers Ferry and drove the Union troops back to the creek.',
      'Lee retreated across the Potomac on the night of September 18. Tactically a draw, the battle was a strategic Union victory because it stopped the invasion.',
      'Sources differ on losses: about 22,700 (American Battlefield Trust), 23,000 (National Park Service), or about 23,100 (1960 Park Service handbook).'
    ],
    numbers: [
      { label: 'Union troops', value: 87000, unit: 'men', asOf: '1862-09-17', source: 'abt-antietam' },
      { label: 'Confederate troops', value: 45000, unit: 'men', asOf: '1862-09-17', source: 'abt-antietam' },
      { label: 'Union casualties', value: 12401, unit: 'killed, wounded, missing, and captured', asOf: '1862-09-17', source: 'abt-antietam' },
      { label: 'Confederate casualties', value: 10316, unit: 'killed, wounded, missing, and captured', asOf: '1862-09-17', source: 'abt-antietam' },
      { label: 'Union killed', value: 2108, unit: 'killed', asOf: '1862-09-17', source: 'abt-antietam' },
      { label: 'Confederate killed', value: 1546, unit: 'killed', asOf: '1862-09-17', source: 'abt-antietam' }
    ],
    sources: ['abt-antietam', 'nps-antietam-overview', 'nps-antietam-tour', 'hh31-hooker', 'hh31-mansfield', 'hh31-sunken-road', 'hh31-bridge', 'hh31-ap-hill', 'hh31-retreat', 'hh31-campaign'],
    see: ['maryland-invasion', 'prelim-emancipation'],
    view: { center: [-77.739, 39.468], zoom: 12.6 }
  },
  {
    id: 'prelim-emancipation', short: 'Emancipation announced', title: 'Lincoln issues the preliminary Emancipation Proclamation', date: '1862-09-22', kind: 'politics',
    place: { name: 'The White House, Washington, D.C.', at: [-77.0365, 38.8977], exact: true }, levels: ['country'],
    summary: 'Five days after Antietam, Lincoln announced that enslaved people in any state still in rebellion on January 1, 1863, would be “forever free.”',
    facts: [
      'The National Park Service says the Union victory at Antietam gave Lincoln the opening he wanted to announce it.',
      'The Confederate states had 100 days to return to the Union before it took effect.',
      'Lincoln hoped it would discourage Britain and France from recognizing the Confederacy.',
      'After Antietam, Britain and France declined to ally with the Confederacy.'
    ],
    sources: ['nps-prelim-ep', 'nara-ep', 'nps-antietam-overview', 'abt-antietam'], see: ['antietam', 'confiscation-militia-1862', 'dc-emancipation']
  },
  {
    id: 'corinth-1862', short: 'Corinth', title: 'Second Battle of Corinth', date: '1862-10-03', end: '1862-10-04', kind: 'battle',
    place: { name: 'Corinth, Mississippi', at: [-88.5223, 34.9343], exact: true }, states: ['MS'], levels: ['region'],
    summary: 'Confederates under Earl Van Dorn attacked the Union garrison at the rail center of Corinth and were driven off with heavy losses.',
    facts: [
      'Union: Maj. Gen. William Rosecrans. Confederate: Maj. Gen. Earl Van Dorn.',
      'Union troops struck the retreating Confederates at Hatchie Bridge on October 5.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 23000, about: true, unit: 'men', asOf: '1862-10-03', source: 'cwsac-corinth-2' },
      { label: 'Confederate troops', value: 22000, about: true, unit: 'men', asOf: '1862-10-03', source: 'cwsac-corinth-2' },
      { label: 'Union casualties', value: 2350, about: true, unit: 'casualties (estimated)', asOf: '1862-10-04', source: 'cwsac-corinth-2' },
      { label: 'Confederate casualties', value: 4800, about: true, unit: 'casualties (estimated)', asOf: '1862-10-04', source: 'cwsac-corinth-2' }
    ],
    sources: ['cwsac-corinth-2', 'abt-bragg-kentucky'], see: ['corinth-siege', 'perryville']
  },
  {
    id: 'perryville', short: 'Perryville', title: 'Battle of Perryville', date: '1862-10-08', kind: 'battle',
    place: { name: 'Perryville, Kentucky', at: [-84.9693, 37.6735], exact: true }, states: ['KY'], levels: ['country', 'region'],
    summary: 'Braxton Bragg had invaded Kentucky. At Perryville his army attacked part of Buell’s Union army, then retreated, and the invasion ended.',
    facts: [
      'Union: Maj. Gen. Don Carlos Buell (Army of the Ohio). Confederate: Gen. Braxton Bragg.',
      'Earlier, Bragg had captured the Union garrison at Munfordville (September 17), and Kirby Smith’s army had won at Richmond, Kentucky (August 30).',
      'About 16,000 Confederates attacked about 25,000 Union troops. The rest of Buell’s army saw little fighting.',
      'Bragg retreated into East Tennessee through Cumberland Gap. Kentucky stayed under Union control.',
      'Result: a Union strategic victory. Bragg won the fighting on the field but gave up the campaign.'
    ],
    numbers: [
      { label: 'Union troops', value: 55000, unit: 'men', asOf: '1862-10-08', source: 'abt-perryville' },
      { label: 'Confederate troops', value: 16000, unit: 'men', asOf: '1862-10-08', source: 'abt-perryville' },
      { label: 'Union casualties', value: 4211, unit: 'casualties (estimated)', asOf: '1862-10-08', source: 'abt-perryville' },
      { label: 'Confederate casualties', value: 3401, unit: 'casualties (estimated)', asOf: '1862-10-08', source: 'abt-perryville' }
    ],
    sources: ['abt-perryville', 'abt-bragg-kentucky'], see: ['corinth-1862', 'stones-river'],
    view: { center: [-85.2, 37.6], zoom: 7.5 }
  },
  {
    id: 'mcclellan-removed', short: 'McClellan removed', title: 'Lincoln replaces McClellan with Burnside', date: '1862-11-07', kind: 'military',
    place: { name: 'Near Warrenton, Virginia', at: [-77.7953, 38.7135], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Lincoln removed George McClellan and gave the Army of the Potomac to Ambrose Burnside. The new commander soon moved on Fredericksburg.',
    facts: [
      'On October 1, Lincoln visited McClellan’s army at Antietam.',
      'Burnside took command of about 120,000 men near Warrenton.',
      'Sources give two dates: Lincoln ordered the change on November 5, and Burnside took command on November 7.',
      'Burnside planned a 40-mile march to Fredericksburg to get between Lee and Richmond.'
    ],
    numbers: [{ label: 'Army of the Potomac', value: 120000, unit: 'men', asOf: '1862-11-07', source: 'nps-fred-history' }],
    sources: ['nps-fred-history', 'nps-burnside-command', 'hh31-retreat'], see: ['antietam', 'fredericksburg']
  },
  {
    id: 'fredericksburg', short: 'Fredericksburg', title: 'Battle of Fredericksburg', date: '1862-12-11', end: '1862-12-15', kind: 'battle',
    place: { name: 'Fredericksburg, Virginia', at: [-77.4605, 38.3032], exact: true }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Burnside crossed the Rappahannock River and attacked Lee’s army on the hills behind Fredericksburg. The Union assaults failed with heavy losses.',
    facts: [
      'The pontoon bridges Burnside needed did not arrive until November 25. By then Lee’s army was waiting.',
      'December 11: under fire from the town, Union soldiers crossed the river in boats. It was the first opposed river crossing in American military history.',
      'December 13: Union troops made repeated attacks on Marye’s Heights, held by Longstreet’s men. Every attack failed.',
      'More soldiers fought here than in any other Civil War battle. The defeat led to Burnside’s removal and Joseph Hooker’s appointment.',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Union troops', value: 123000, unit: 'men', asOf: '1862-12-11', source: 'abt-fredericksburg' },
      { label: 'Confederate troops', value: 78000, unit: 'men', asOf: '1862-12-11', source: 'abt-fredericksburg' },
      { label: 'Union casualties', value: 12500, about: true, unit: 'casualties (estimated)', asOf: '1862-12-15', source: 'abt-fredericksburg' },
      { label: 'Confederate casualties', value: 6000, about: true, unit: 'casualties (estimated)', asOf: '1862-12-15', source: 'abt-fredericksburg' }
    ],
    sources: ['abt-fredericksburg', 'nps-fred-history'], see: ['mcclellan-removed', 'antietam'],
    view: { center: [-77.47, 38.29], zoom: 10.5 }
  },
  {
    id: 'holly-springs', short: 'Holly Springs raid', title: 'Confederate cavalry destroys Grant’s supply base', date: '1862-12-20', kind: 'military',
    place: { name: 'Holly Springs, Mississippi', at: [-89.4487, 34.7676], exact: true }, states: ['MS'], levels: ['region'],
    summary: 'Grant had marched south along the Mississippi Central Railroad toward Vicksburg. Earl Van Dorn’s cavalry burned his supply base at Holly Springs, and Grant had to give up the advance.',
    facts: [
      'Grant left Corinth and Bolivar in early November and reached Oxford, Mississippi, in the first week of December.',
      'On the same day, December 20, Sherman left Memphis by river with about 30,000 men to attack Vicksburg from the north.'
    ],
    sources: ['abt-december-disaster'], see: ['chickasaw-bayou']
  },
  {
    id: 'chickasaw-bayou', short: 'Chickasaw Bayou', title: 'Battle of Chickasaw Bayou', date: '1862-12-29', kind: 'battle',
    place: { name: 'Chickasaw Bayou, north of Vicksburg, Mississippi', at: [-90.83, 32.41], exact: false }, states: ['MS'], levels: ['region'],
    summary: 'Sherman’s troops attacked the bluffs north of Vicksburg and were driven back. The first Union attempt on Vicksburg failed.',
    facts: [
      'Union artillery opened fire about 7:30 a.m., and the infantry attacked around noon.',
      'About 5,500 Confederates under Maj. Gen. Martin L. Smith held the bluffs at first.',
      'Sherman began to withdraw on December 31.',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Sherman’s force', value: 30000, about: true, unit: 'men', asOf: '1862-12-20', source: 'abt-december-disaster' },
      { label: 'Confederate defenders at first', value: 5500, about: true, unit: 'men', asOf: '1862-12-29', source: 'abt-december-disaster' }
    ],
    sources: ['abt-december-disaster'], see: ['holly-springs']
  },
  {
    id: 'stones-river', short: 'Stones River', title: 'Battle of Stones River (Murfreesboro)', date: '1862-12-31', end: '1863-01-02', kind: 'battle',
    place: { name: 'Stones River, near Murfreesboro, Tennessee', at: [-86.4313, 35.877], exact: true }, states: ['TN'], levels: ['country', 'region'],
    summary: 'Bragg’s army struck Rosecrans’s army outside Murfreesboro. The Union army held on, and after a failed Confederate attack on January 2, Bragg retreated.',
    facts: [
      'Union: Maj. Gen. William S. Rosecrans (Army of the Cumberland). Confederate: Gen. Braxton Bragg (Army of Tennessee).',
      'The Union army left Nashville on December 26. By the evening of December 30 the two armies faced each other west of Murfreesboro.',
      'December 31: Bragg attacked at dawn. January 2: Bragg attacked again and failed.',
      'It had the highest share of casualties of any major battle of the war. Lincoln needed a win to back the Emancipation Proclamation, which took effect January 1, 1863.',
      'Lincoln wrote to Rosecrans: “you gave us a hard victory which, had there been a defeat instead, the nation could scarcely have lived over.”',
      'Sources differ on when Bragg left: January 3 (American Battlefield Trust) or January 4 to 5 (National Park Service).'
    ],
    numbers: [
      { label: 'Union troops', value: 41400, unit: 'men', asOf: '1862-12-31', source: 'abt-stones-river' },
      { label: 'Confederate troops', value: 35000, unit: 'men', asOf: '1862-12-31', source: 'abt-stones-river' },
      { label: 'Union casualties', value: 12906, unit: 'killed, wounded, missing, and captured', asOf: '1863-01-02', source: 'abt-stones-river' },
      { label: 'Confederate casualties', value: 11739, unit: 'killed, wounded, missing, and captured', asOf: '1863-01-02', source: 'abt-stones-river' }
    ],
    sources: ['abt-stones-river', 'cwsac-stones-river', 'nps-stri-battle', 'nps-stri-approach'], see: ['perryville', 'fredericksburg'],
    view: { center: [-86.45, 35.88], zoom: 10.5 }
  }
);

CW.units.push(
  // ---------- Eastern Theater armies ----------
  {
    id: 'us-potomac', name: 'Army of the Potomac', short: 'Potomac', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'The main Union army in the East, built around Washington after Bull Run',
    from: '1861-07-27', to: '1862-12-31',
    strength: [
      { value: 65000, about: true, unit: 'men at a grand review', asOf: '1861-11-20', source: 'npg-mcclellan' },
      { value: 121500, unit: 'men at Yorktown', asOf: '1862-04-05', source: 'abt-yorktown' },
      { value: 87000, unit: 'men at Antietam', asOf: '1862-09-17', source: 'abt-antietam' },
      { value: 123000, unit: 'men at Fredericksburg', asOf: '1862-12-11', source: 'abt-fredericksburg' }
    ],
    commanders: [
      { from: '1861-07-27', name: 'Maj. Gen. George B. McClellan', source: 'npg-mcclellan' },
      { from: '1862-11-07', name: 'Maj. Gen. Ambrose E. Burnside', source: 'nps-fred-history' }
    ],
    track: [
      { date: '1861-07-27', place: 'Washington', at: [-77.0369, 38.9072], exact: false, source: 'npg-mcclellan' },
      { date: '1861-11-20', place: 'Camps around Washington', at: [-77.1, 38.87], exact: false, source: 'npg-mcclellan' },
      { date: '1862-03-17', place: 'Near the Alexandria Seminary', at: [-77.088, 38.813], exact: false, source: 'nps-cwdw-command' },
      { date: '1862-04-05', place: 'Siege lines at Yorktown', at: [-76.53, 37.22], exact: false, source: 'abt-yorktown' },
      { date: '1862-05-05', place: 'Williamsburg', at: [-76.71, 37.27], exact: false, source: 'abt-williamsburg' },
      { date: '1862-05-31', place: 'Seven Pines, east of Richmond', at: [-77.3, 37.52], exact: false, source: 'abt-seven-pines' },
      { date: '1862-06-27', place: 'Gaines’ Mill', at: [-77.29, 37.565], exact: false, source: 'abt-seven-days' },
      { date: '1862-07-01', place: 'Malvern Hill', at: [-77.251, 37.411], exact: false, source: 'abt-malvern-hill' },
      { date: '1862-07-02', place: 'Harrison’s Landing, James River', at: [-77.181, 37.318], exact: false, source: 'abt-peninsula' },
      { date: '1862-09-07', place: 'Rockville, Maryland', at: [-77.1528, 39.084], exact: false, source: 'hh31-mcclellan' },
      { date: '1862-09-13', place: 'Frederick, Maryland', at: [-77.4105, 39.4143], exact: false, source: 'hh31-lost-order' },
      { date: '1862-09-17', place: 'Antietam battlefield', at: [-77.735, 39.472], exact: false, source: 'abt-antietam' },
      { date: '1862-10-01', place: 'Near Sharpsburg', at: [-77.735, 39.472], exact: false, source: 'hh31-retreat' },
      { date: '1862-11-07', place: 'Near Warrenton, Virginia', at: [-77.7953, 38.7135], exact: false, source: 'nps-fred-history' },
      { date: '1862-11-17', place: 'Stafford Heights, opposite Fredericksburg', at: [-77.457, 38.312], exact: false, source: 'nps-fred-history' },
      { date: '1862-12-13', place: 'Fredericksburg', at: [-77.46, 38.3], exact: false, source: 'abt-fredericksburg' },
      { date: '1862-12-15', place: 'Stafford Heights, opposite Fredericksburg', at: [-77.457, 38.312], exact: false, source: 'abt-fredericksburg' }
    ],
    note: 'McClellan took command of the troops at Washington on July 27, 1861. The Department of the Potomac was formed in August 1861. In March 1862 the army moved by water to Fort Monroe for the Peninsula Campaign. After Harrison’s Landing it left the Peninsula; the sources used here do not give the dates, so the path from the James River to Rockville is estimated. Pope’s Army of Virginia was merged into it on September 12, 1862.',
    sources: ['npg-mcclellan', 'nps-cwdw-command', 'abt-mcclellan', 'nps-rich-seven-days', 'ocwc-army-of-virginia']
  },
  {
    id: 'cs-potomac-johnston', name: 'Confederate Army of the Potomac (Johnston)', short: 'Johnston’s army', side: 'CS', level: 'army', levels: ['country', 'region'],
    made: 'The Confederate army in northern Virginia after Bull Run. It was later called the Army of Northern Virginia.',
    from: '1861-07-22', to: '1862-05-31',
    strength: [
      { value: 35000, unit: 'men at Yorktown', asOf: '1862-04-05', source: 'abt-yorktown' },
      { value: 39000, unit: 'men at Seven Pines', asOf: '1862-05-31', source: 'abt-seven-pines' }
    ],
    commanders: [
      { from: '1861-07-22', name: 'Gen. Joseph E. Johnston', source: 'abt-johnston' },
      { from: '1862-05-31', name: 'Gen. Gustavus W. Smith (after Johnston was wounded)', source: 'abt-seven-pines' }
    ],
    track: [
      { date: '1861-07-22', place: 'Bull Run battlefield', at: [-77.52, 38.815], exact: false, source: 'nps-manassas' },
      { date: '1861-12-26', place: 'Winter camps near Manassas', at: [-77.5, 38.8], exact: false, source: 'nps-winter-camp' },
      { date: '1862-03-08', place: 'Winter camps near Manassas', at: [-77.5, 38.8], exact: false, source: 'nps-winter-camp' },
      { date: '1862-04-05', place: 'Defenses of Yorktown', at: [-76.51, 37.235], exact: false, source: 'abt-yorktown' },
      { date: '1862-05-04', place: 'Defenses of Yorktown', at: [-76.51, 37.235], exact: false, source: 'abt-williamsburg' },
      { date: '1862-05-05', place: 'Williamsburg', at: [-76.71, 37.275], exact: false, source: 'abt-williamsburg' },
      { date: '1862-05-31', place: 'Seven Pines, east of Richmond', at: [-77.32, 37.525], exact: false, source: 'abt-seven-pines' }
    ],
    note: 'Johnston was its first commander. It wintered near Manassas and broke camp about March 8, 1862, then moved south to face McClellan on the Peninsula. Johnston was wounded at Seven Pines on May 31, and Lee took command on June 1 (see Army of Northern Virginia).',
    sources: ['abt-johnston', 'nps-winter-camp', 'abt-yorktown', 'abt-seven-pines']
  },
  {
    id: 'cs-northern-virginia', name: 'Army of Northern Virginia', short: 'N. Virginia', side: 'CS', level: 'army', levels: ['country', 'region'],
    made: 'The main Confederate army in the East',
    from: '1862-06-01', to: '1862-12-31',
    strength: [
      { value: 65000, about: true, unit: 'men in the Seven Days', asOf: '1862-06-25', source: 'nps-rich-seven-days' },
      { value: 55000, unit: 'men at Second Bull Run', asOf: '1862-08-28', source: 'abt-second-manassas' },
      { value: 45000, unit: 'men at Antietam', asOf: '1862-09-17', source: 'abt-antietam' },
      { value: 78000, unit: 'men at Fredericksburg', asOf: '1862-12-11', source: 'abt-fredericksburg' }
    ],
    commanders: [{ from: '1862-06-01', name: 'Gen. Robert E. Lee', source: 'abt-seven-pines' }],
    track: [
      { date: '1862-06-01', place: 'East of Richmond', at: [-77.34, 37.53], exact: false, source: 'abt-seven-pines' },
      { date: '1862-06-27', place: 'Gaines’ Mill', at: [-77.3, 37.57], exact: false, source: 'abt-seven-days' },
      { date: '1862-07-01', place: 'Malvern Hill', at: [-77.26, 37.42], exact: false, source: 'abt-malvern-hill' },
      { date: '1862-08-30', place: 'Manassas battlefield', at: [-77.545, 38.82], exact: false, source: 'abt-second-manassas' },
      { date: '1862-09-06', place: 'White’s Ford on the Potomac', at: [-77.485, 39.2], exact: false, source: 'hh31-across' },
      { date: '1862-09-07', place: 'Frederick, Maryland', at: [-77.4105, 39.4143], exact: false, source: 'hh31-across' },
      { date: '1862-09-17', place: 'Sharpsburg', at: [-77.748, 39.465], exact: false, source: 'abt-antietam' },
      { date: '1862-09-19', place: 'Across the Potomac at Blackford’s Ford', at: [-77.79, 39.428], exact: false, source: 'hh31-retreat' },
      { date: '1862-11-25', place: 'Heights behind Fredericksburg', at: [-77.47, 38.285], exact: false, source: 'nps-fred-history' },
      { date: '1862-12-13', place: 'Marye’s Heights to Prospect Hill', at: [-77.465, 38.275], exact: false, source: 'abt-fredericksburg' }
    ],
    note: 'Lee took command on June 1, 1862, after Johnston was wounded at Seven Pines. Jackson’s Valley army joined it for the Seven Days. In early November Longstreet’s men were near Culpeper and Jackson’s in the Shenandoah Valley, so the path from the Potomac to Fredericksburg is estimated.',
    sources: ['abt-seven-pines', 'nps-rich-seven-days', 'abt-johnston', 'nps-fred-history']
  },
  {
    id: 'cs-valley-1862', name: 'Jackson’s army in the Shenandoah Valley', short: 'Valley army', side: 'CS', level: 'force', levels: ['country', 'region'],
    made: 'Confederate troops in the Shenandoah Valley, joined in May by Ewell’s division',
    from: '1862-03-23', to: '1862-06-27',
    strength: [
      { value: 17000, unit: 'men after Ewell’s division joined', asOf: '1862-05-23', source: 'abt-valley-1862' },
      { value: 20000, about: true, unit: 'men at Gaines’ Mill', asOf: '1862-06-27', source: 'abt-seven-days' }
    ],
    commanders: [{ from: '1862-03-23', name: 'Maj. Gen. Thomas J. “Stonewall” Jackson', source: 'abt-kernstown' }],
    track: [
      { date: '1862-03-23', place: 'Kernstown', at: [-78.19, 39.142], exact: false, source: 'abt-kernstown' },
      { date: '1862-05-08', place: 'McDowell', at: [-79.492, 38.333], exact: false, source: 'abt-valley-1862' },
      { date: '1862-05-23', place: 'Front Royal', at: [-78.1944, 38.9182], exact: false, source: 'abt-valley-1862' },
      { date: '1862-06-08', place: 'Cross Keys', at: [-78.856, 38.359], exact: false, source: 'abt-valley-1862' },
      { date: '1862-06-09', place: 'Port Republic', at: [-78.8108, 38.2957], exact: false, source: 'abt-valley-1862' },
      { date: '1862-06-17', place: 'Leaving the Shenandoah Valley', at: [-78.81, 38.3], exact: false, source: 'nps-valley-1862' },
      { date: '1862-06-27', place: 'Gaines’ Mill', at: [-77.3, 37.57], exact: false, source: 'abt-seven-days' }
    ],
    note: 'Jackson had commanded in the Valley since November 1861. After June 27 these troops fought as part of Lee’s army. Points between battles are estimated; Jackson marched back and forth along the Valley.',
    sources: ['abt-valley-1862', 'nps-valley-1862', 'abt-kernstown']
  },
  {
    id: 'us-army-of-virginia', name: 'Army of Virginia', short: 'Virginia', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'Formed from the forces of Frémont, Banks, and McDowell in northern Virginia',
    from: '1862-06-26', to: '1862-09-12',
    strength: [{ value: 70000, unit: 'men at Second Bull Run (Union total)', asOf: '1862-08-28', source: 'abt-second-manassas' }],
    commanders: [{ from: '1862-06-26', name: 'Maj. Gen. John Pope', source: 'ucsb-army-of-virginia' }],
    track: [
      { date: '1862-06-26', place: 'Northern Virginia', at: [-77.85, 38.8], exact: false, source: 'ucsb-army-of-virginia' },
      { date: '1862-08-06', place: 'Culpeper County', at: [-78.0, 38.47], exact: false, source: 'abt-cedar-mountain' },
      { date: '1862-08-09', place: 'Cedar Mountain (Banks’s corps)', at: [-78.08, 38.42], exact: false, source: 'abt-cedar-mountain' },
      { date: '1862-08-28', place: 'Manassas battlefield', at: [-77.53, 38.81], exact: false, source: 'abt-second-manassas' },
      { date: '1862-08-30', place: 'Manassas battlefield', at: [-77.53, 38.81], exact: false, source: 'abt-second-manassas' }
    ],
    note: 'Its job was to defend Washington and northern Virginia while McClellan fought near Richmond. The War Department merged its three corps into the Army of the Potomac on September 12, 1862. The 70,000 figure counts all Union troops at Second Bull Run, including some from the Army of the Potomac.',
    sources: ['ucsb-army-of-virginia', 'ocwc-army-of-virginia', 'abt-cedar-mountain', 'abt-second-manassas']
  },
  // ---------- Western Theater armies ----------
  {
    id: 'us-tennessee', name: 'Army of the Tennessee', short: 'Army of the Tennessee', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'Grant’s Union army on the Tennessee and Mississippi rivers',
    from: '1862-02-06', to: '1862-12-20',
    strength: [
      { value: 15000, unit: 'men at Fort Henry', asOf: '1862-02-06', source: 'abt-fort-henry' },
      { value: 24531, unit: 'men at Fort Donelson', asOf: '1862-02-13', source: 'abt-fort-donelson' }
    ],
    commanders: [{ from: '1862-02-06', name: 'Brig. Gen. (later Maj. Gen.) Ulysses S. Grant', source: 'abt-fort-henry' }],
    track: [
      { date: '1862-02-06', place: 'Fort Henry', at: [-88.03, 36.51], exact: false, source: 'abt-fort-henry' },
      { date: '1862-02-16', place: 'Fort Donelson', at: [-87.86, 36.49], exact: false, source: 'abt-fort-donelson' },
      { date: '1862-04-06', place: 'Pittsburg Landing (Shiloh)', at: [-88.33, 35.145], exact: false, source: 'abt-shiloh' },
      { date: '1862-04-07', place: 'Pittsburg Landing (Shiloh)', at: [-88.33, 35.145], exact: false, source: 'abt-shiloh' },
      { date: '1862-05-30', place: 'Corinth, Mississippi', at: [-88.52, 34.935], exact: false, source: 'cwsac-corinth-1' },
      { date: '1862-11-01', place: 'Corinth and Bolivar', at: [-88.75, 35.05], exact: false, source: 'abt-december-disaster' },
      { date: '1862-12-05', place: 'Oxford, Mississippi', at: [-89.5192, 34.3665], exact: false, source: 'abt-december-disaster' },
      { date: '1862-12-20', place: 'Oxford, Mississippi', at: [-89.5192, 34.3665], exact: false, source: 'abt-december-disaster' }
    ],
    note: 'Grant was given the new District of West Tennessee on February 14, 1862. His troops were officially the Army of West Tennessee and gradually became known as the Army of the Tennessee. The Department of the Tennessee was created under Grant on October 16, 1862. During the advance on Corinth, Gen. Henry Halleck led the Union armies in the field; Grant was restored to command of his district on June 10, 1862. The November point is placed for "early November," when Grant moved south from Corinth and Bolivar. After the Holly Springs raid on December 20, Grant gave up the advance.',
    sources: ['ocwc-army-tennessee-us', 'nps-aot-flag', 'abt-shiloh', 'cwsac-corinth-1', 'abt-december-disaster']
  },
  {
    id: 'us-ohio-1862', name: 'Army of the Ohio', short: 'Ohio', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'Buell’s Union army in Kentucky and Middle Tennessee',
    from: '1862-02-25', to: '1862-10-24',
    strength: [
      { value: 80000, about: true, unit: 'men leaving Louisville', asOf: '1862-10-01', source: 'abt-bragg-kentucky' },
      { value: 55000, unit: 'men at Perryville', asOf: '1862-10-08', source: 'abt-perryville' }
    ],
    commanders: [{ from: '1861-11-09', name: 'Maj. Gen. Don Carlos Buell', source: 'ecwc-army-ohio' }],
    track: [
      { date: '1862-02-25', place: 'Nashville', at: [-86.79, 36.17], exact: false, source: 'nhf-nashville' },
      { date: '1862-04-07', place: 'Pittsburg Landing (Shiloh)', at: [-88.32, 35.155], exact: false, source: 'abt-shiloh' },
      { date: '1862-05-30', place: 'Corinth, Mississippi', at: [-88.5, 34.95], exact: false, source: 'abt-buell' },
      { date: '1862-08-05', place: 'Advancing toward Chattanooga', at: [-86.3, 35.05], exact: false, source: 'ecwc-army-ohio' },
      { date: '1862-09-26', place: 'Louisville, Kentucky', at: [-85.7585, 38.2527], exact: false, source: 'abt-bragg-kentucky' },
      { date: '1862-10-01', place: 'Louisville, Kentucky', at: [-85.7585, 38.2527], exact: false, source: 'abt-bragg-kentucky' },
      { date: '1862-10-08', place: 'Perryville', at: [-84.955, 37.675], exact: false, source: 'abt-perryville' }
    ],
    note: 'The War Department set up the Department of the Ohio on November 9, 1861, and Buell took command that month. Buell began moving toward Chattanooga in June 1862 and was close by early August; that point is estimated. Sources differ on when the army reached Louisville: September 25 or 26, 1862. Buell was relieved on October 24, 1862, and the army became the Army of the Cumberland under Rosecrans.',
    sources: ['ecwc-army-ohio', 'abt-buell', 'abt-bragg-kentucky', 'abt-shiloh']
  },
  {
    id: 'us-cumberland', name: 'Army of the Cumberland', short: 'Cumberland', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'The former Army of the Ohio, renamed under Rosecrans',
    from: '1862-12-26', to: '1863-01-02',
    strength: [{ value: 41400, unit: 'men at Stones River', asOf: '1862-12-31', source: 'abt-stones-river' }],
    commanders: [{ from: '1862-10-24', name: 'Maj. Gen. William S. Rosecrans', source: 'nps-cws-chickamauga' }],
    track: [
      { date: '1862-12-26', place: 'Nashville', at: [-86.79, 36.16], exact: false, source: 'nps-stri-battle' },
      { date: '1862-12-30', place: 'West of Murfreesboro', at: [-86.45, 35.875], exact: false, source: 'nps-stri-approach' },
      { date: '1862-12-31', place: 'Stones River battlefield', at: [-86.435, 35.878], exact: false, source: 'abt-stones-river' },
      { date: '1863-01-02', place: 'Stones River battlefield', at: [-86.435, 35.878], exact: false, source: 'abt-stones-river' }
    ],
    note: 'Rosecrans replaced Buell on October 24, 1862. The sources used here do not say where the army was between late October and its march out of Nashville on December 26, so the map shows it from that day. At first it was officially the Fourteenth Corps.',
    sources: ['nps-cws-chickamauga', 'nps-stri-battle', 'abt-stones-river', 'ecwc-army-ohio']
  },
  {
    id: 'cs-mississippi-1862', name: 'Army of Mississippi (A. S. Johnston)', short: 'Mississippi', side: 'CS', level: 'army', levels: ['country', 'region'],
    made: 'The Confederate army gathered at Corinth that attacked Grant at Shiloh',
    from: '1862-04-06', to: '1862-06-29',
    strength: [
      { value: 44968, unit: 'men at Shiloh', asOf: '1862-04-06', source: 'abt-shiloh' },
      { value: 30000, about: true, unit: 'men on the second day at Shiloh', asOf: '1862-04-07', source: 'abt-shiloh' }
    ],
    commanders: [
      { from: '1862-04-06', name: 'Gen. Albert Sidney Johnston (killed April 6)', source: 'abt-shiloh' },
      { from: '1862-04-06', name: 'Gen. P. G. T. Beauregard', source: 'abt-shiloh' }
    ],
    track: [
      { date: '1862-04-06', place: 'Shiloh', at: [-88.35, 35.13], exact: false, source: 'abt-shiloh' },
      { date: '1862-04-07', place: 'Shiloh', at: [-88.35, 35.13], exact: false, source: 'abt-shiloh' },
      { date: '1862-05-25', place: 'Corinth, Mississippi', at: [-88.53, 34.93], exact: false, source: 'cwsac-corinth-1' },
      { date: '1862-06-29', place: 'Tupelo, Mississippi', at: [-88.7034, 34.2576], exact: false, source: 'cwsac-corinth-1' }
    ],
    note: 'Johnston gathered this army at Corinth before Shiloh. After he was killed, Beauregard led it back to Corinth and then to Tupelo. In June 1862 Bragg took command; from then on the map shows it as Bragg’s army (Army of Tennessee).',
    sources: ['abt-shiloh', 'cwsac-corinth-1', 'nps-bragg']
  },
  {
    id: 'cs-tennessee', name: 'Army of Tennessee', short: 'Army of Tennessee', side: 'CS', level: 'army', levels: ['country', 'region'],
    made: 'Bragg’s army, called the Army of Mississippi until November 20, 1862',
    from: '1862-06-30', to: '1863-01-02',
    strength: [
      { value: 35000, about: true, unit: 'men moved by rail to Chattanooga', asOf: '1862-07-31', source: 'abt-bragg-kentucky' },
      { value: 16000, unit: 'men at Perryville', asOf: '1862-10-08', source: 'abt-perryville' },
      { value: 35000, unit: 'men at Stones River', asOf: '1862-12-31', source: 'abt-stones-river' }
    ],
    commanders: [{ from: '1862-06-30', name: 'Gen. Braxton Bragg', source: 'nps-bragg' }],
    track: [
      { date: '1862-06-30', place: 'Tupelo, Mississippi', at: [-88.7034, 34.2576], exact: false, source: 'cwsac-corinth-1' },
      { date: '1862-07-31', place: 'Chattanooga', at: [-85.3097, 35.0456], exact: false, source: 'abt-bragg-kentucky' },
      { date: '1862-09-14', place: 'Glasgow, Kentucky', at: [-85.9119, 36.9959], exact: false, source: 'abt-bragg-kentucky' },
      { date: '1862-09-17', place: 'Munfordville, Kentucky', at: [-85.8911, 37.2723], exact: false, source: 'abt-bragg-kentucky' },
      { date: '1862-09-25', place: 'Bardstown, Kentucky', at: [-85.4669, 37.8092], exact: false, source: 'abt-bragg-kentucky' },
      { date: '1862-10-08', place: 'Perryville', at: [-84.985, 37.67], exact: false, source: 'abt-perryville' },
      { date: '1862-11-20', place: 'Tullahoma, Tennessee', at: [-86.2094, 35.362], exact: false, source: 'ocwc-go151' },
      { date: '1862-12-30', place: 'Murfreesboro', at: [-86.39, 35.846], exact: false, source: 'nps-stri-battle' },
      { date: '1862-12-31', place: 'Stones River battlefield', at: [-86.425, 35.87], exact: false, source: 'abt-stones-river' },
      { date: '1863-01-02', place: 'Stones River battlefield', at: [-86.425, 35.87], exact: false, source: 'abt-stones-river' }
    ],
    note: 'Bragg replaced Beauregard in June 1862 (the source gives the month only, so the map starts him on June 30). In late July he moved the army by rail from Tupelo to Chattanooga, then invaded Kentucky. After Perryville it retreated through Cumberland Gap. On November 20, 1862, General Orders No. 151, issued at Tullahoma, joined its corps as the Army of Tennessee. Sources do not give the dates of the moves from Kentucky to Tullahoma and Murfreesboro, so those paths are estimated.',
    sources: ['nps-bragg', 'nps-cws-chickamauga', 'ocwc-go151', 'cwsac-stones-river', 'abt-bragg-kentucky']
  },
  {
    id: 'us-farragut-1862', name: 'Farragut’s fleet (West Gulf Blockading Squadron)', short: 'Farragut’s fleet', side: 'US', level: 'fleet', levels: ['country', 'region'],
    made: '24 vessels and 19 mortar schooners under David D. Porter',
    from: '1862-04-08', to: '1862-05-01', strength: [],
    commanders: [{ from: '1862-04-08', name: 'Flag Officer David G. Farragut', source: 'cwsac-forts-jackson' }],
    track: [
      { date: '1862-04-08', place: 'Head of Passes, Mississippi River', at: [-89.25, 29.15], exact: false, source: 'cwsac-forts-jackson' },
      { date: '1862-04-16', place: 'Below Fort Jackson', at: [-89.42, 29.33], exact: false, source: 'cwsac-forts-jackson' },
      { date: '1862-04-24', place: 'Past Forts Jackson and St. Philip', at: [-89.47, 29.37], exact: false, source: 'cwsac-forts-jackson' },
      { date: '1862-04-25', place: 'New Orleans', at: [-90.06, 29.955], exact: false, source: 'cwsac-new-orleans' },
      { date: '1862-05-01', place: 'New Orleans', at: [-90.06, 29.955], exact: false, source: 'cwsac-new-orleans' }
    ],
    note: 'The fleet gathered at the Head of Passes on April 8. The mortar schooners shelled the forts from April 16, and the fleet ran past them on April 24. Ship counts are given here, not as a strength.',
    sources: ['cwsac-forts-jackson', 'cwsac-new-orleans']
  },
  // ---------- Antietam close-up (September 17, 1862) ----------
  {
    id: 'ant-us-i-corps', name: 'I Corps (Hooker)', short: 'I Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    made: 'Divisions of Doubleday, Ricketts, and Meade. Opened the battle at daybreak from the North Woods.',
    from: '1862-09-16', to: '1862-09-18',
    strength: [{ value: 12000, about: true, unit: 'men (more than), massed in the North Woods', asOf: '1862-09-16', source: 'hh31-poised' }],
    commanders: [{ from: '1862-09-16', name: 'Maj. Gen. Joseph Hooker', source: 'nps-antietam-overview' }],
    track: [
      { date: '1862-09-16', place: 'North Woods, Poffenberger farm', at: [-77.7445, 39.4878], exact: false, source: 'hh31-poised' },
      { date: '1862-09-17', place: 'Miller Cornfield', at: [-77.7442, 39.4825], exact: false, source: 'hh31-hooker' },
      { date: '1862-09-18', place: 'North Woods', at: [-77.7445, 39.4878], exact: false, source: 'hh31-hooker' }
    ],
    note: 'Doubleday’s division advanced along the Hagerstown Pike, and Ricketts’s division came down the Smoketown road. Lawton’s Confederates waited in the Miller Cornfield. The September 18 position is estimated.',
    sources: ['hh31-poised', 'hh31-hooker', 'nps-antietam-overview', 'nps-antietam-tour']
  },
  {
    id: 'ant-us-xii-corps', name: 'XII Corps (Mansfield)', short: 'XII Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    made: 'Attacked about 7:30 a.m. after Hooker. Mansfield was mortally wounded, and Brig. Gen. Alpheus Williams took over.',
    from: '1862-09-16', to: '1862-09-18', strength: [],
    commanders: [
      { from: '1862-09-16', name: 'Maj. Gen. Joseph Mansfield', source: 'hh31-mansfield' },
      { from: '1862-09-17', name: 'Brig. Gen. Alpheus Williams (after Mansfield fell)', source: 'hh31-mansfield' }
    ],
    track: [
      { date: '1862-09-16', place: 'Camp behind Hooker’s corps', at: [-77.738, 39.497], exact: false, source: 'hh31-mansfield' },
      { date: '1862-09-17', place: 'East Woods toward the Dunker Church', at: [-77.742, 39.478], exact: false, source: 'hh31-mansfield' },
      { date: '1862-09-18', place: 'East Woods', at: [-77.739, 39.48], exact: false, source: 'hh31-mansfield' }
    ],
    note: 'Greene’s division reached the Dunker Church but could not hold it without support. The September 16 and 18 positions are estimated.',
    sources: ['hh31-mansfield', 'nps-antietam-overview']
  },
  {
    id: 'ant-us-ii-corps', name: 'II Corps (Sumner)', short: 'II Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    made: 'Crossed Antietam Creek at Pry’s Mill Ford. Sedgwick’s division went into the West Woods; French’s and Richardson’s divisions attacked the Sunken Road.',
    from: '1862-09-16', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-16', name: 'Maj. Gen. Edwin V. Sumner', source: 'nps-antietam-overview' }],
    track: [
      { date: '1862-09-16', place: 'East of Antietam Creek', at: [-77.72, 39.476], exact: false, source: 'hh31-poised' },
      { date: '1862-09-17', place: 'In front of the Sunken Road, Roulette farm', at: [-77.7385, 39.4728], exact: false, source: 'hh31-sunken-road' },
      { date: '1862-09-18', place: 'Near the Sunken Road', at: [-77.7385, 39.4728], exact: false, source: 'hh31-sunken-road' }
    ],
    note: 'In about 20 minutes in the West Woods, more than 2,200 of Sedgwick’s men were killed or wounded. The marker shows the corps at the Sunken Road, where most of it fought.',
    sources: ['hh31-sunken-road', 'nps-antietam-overview', 'nps-antietam-tour']
  },
  {
    id: 'ant-us-ix-corps', name: 'IX Corps (Burnside)', short: 'IX Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    made: 'Four divisions on the Union left. Tried for hours to cross the Lower Bridge, crossed about 1 p.m., and pushed toward Sharpsburg about 3 p.m.',
    from: '1862-09-16', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-16', name: 'Maj. Gen. Ambrose E. Burnside', source: 'nps-antietam-overview' }],
    track: [
      { date: '1862-09-16', place: 'East of the Lower Bridge', at: [-77.727, 39.449], exact: false, source: 'hh31-bridge' },
      { date: '1862-09-17', place: 'West of Burnside Bridge, toward Sharpsburg', at: [-77.737, 39.452], exact: false, source: 'hh31-bridge' },
      { date: '1862-09-18', place: 'West bank of Antietam Creek', at: [-77.734, 39.451], exact: false, source: 'hh31-ap-hill' }
    ],
    note: 'Rodman’s division crossed downstream at Snavely’s Ford. Of about 8,000 men in the final attack, about 2,000 reached the end of Lee’s line before A. P. Hill drove them back to the creek.',
    sources: ['hh31-bridge', 'hh31-ap-hill', 'nps-antietam-overview']
  },
  {
    id: 'ant-us-v-corps', name: 'V Corps (Porter)', short: 'V Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    made: 'Held back in the Union center, guarding the Boonsboro Pike and the supply trains with the artillery reserve.',
    from: '1862-09-17', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-17', name: 'Maj. Gen. Fitz John Porter', source: 'hh31-sunken-road' }],
    track: [
      { date: '1862-09-17', place: 'Union center, Boonsboro Pike east of the creek', at: [-77.724, 39.463], exact: false, source: 'hh31-sunken-road' },
      { date: '1862-09-18', place: 'Union center, Boonsboro Pike east of the creek', at: [-77.724, 39.463], exact: false, source: 'hh31-sunken-road' }
    ],
    sources: ['hh31-sunken-road']
  },
  {
    id: 'ant-us-vi-corps', name: 'VI Corps (Franklin)', short: 'VI Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    made: 'Massed to attack on the Union right but held back by McClellan.',
    from: '1862-09-17', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-17', name: 'Maj. Gen. William B. Franklin', source: 'hh31-sunken-road' }],
    track: [
      { date: '1862-09-17', place: 'Behind the Union right, near the East Woods', at: [-77.736, 39.479], exact: false, source: 'hh31-sunken-road' },
      { date: '1862-09-18', place: 'Behind the Union right, near the East Woods', at: [-77.736, 39.479], exact: false, source: 'hh31-sunken-road' }
    ],
    sources: ['hh31-sunken-road']
  },
  {
    id: 'ant-cs-jackson', name: 'Jackson’s command', short: 'Jackson', side: 'CS', level: 'corps', parent: 'cs-northern-virginia', levels: ['closeup'],
    made: 'Held the Confederate left, north of Sharpsburg, in front of the Dunker Church and in the West Woods. Hood’s two brigades waited in reserve in the woods by the church.',
    from: '1862-09-16', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-16', name: 'Maj. Gen. Thomas J. “Stonewall” Jackson', source: 'hh31-poised' }],
    track: [
      { date: '1862-09-16', place: 'North of Sharpsburg, near the Dunker Church', at: [-77.7485, 39.4765], exact: false, source: 'hh31-poised' },
      { date: '1862-09-17', place: 'Dunker Church and West Woods', at: [-77.749, 39.4775], exact: false, source: 'hh31-hooker' },
      { date: '1862-09-18', place: 'West Woods', at: [-77.751, 39.477], exact: false, source: 'hh31-retreat' }
    ],
    note: 'About 8,000 Confederates waited for Hooker’s first attack. D. H. Hill sent three brigades to help.',
    sources: ['hh31-poised', 'hh31-hooker', 'nps-antietam-overview']
  },
  {
    id: 'ant-cs-dh-hill', name: 'D. H. Hill’s division', short: 'D. H. Hill', side: 'CS', level: 'division', parent: 'cs-northern-virginia', levels: ['closeup'],
    made: 'Five brigades in the Sunken Road, the Confederate center. Three were pulled away to fight near the Dunker Church.',
    from: '1862-09-17', to: '1862-09-18',
    strength: [{ value: 2200, unit: 'men holding the Sunken Road at first', asOf: '1862-09-17', source: 'nps-antietam-tour' }],
    commanders: [{ from: '1862-09-17', name: 'Maj. Gen. D. H. Hill', source: 'hh31-sunken-road' }],
    track: [
      { date: '1862-09-17', place: 'Sunken Road (Bloody Lane)', at: [-77.739, 39.4705], exact: false, source: 'hh31-sunken-road' },
      { date: '1862-09-18', place: 'Behind the Sunken Road (estimated)', at: [-77.742, 39.467], exact: false, source: 'nps-antietam-tour' }
    ],
    note: 'R. H. Anderson’s five brigades came up from reserve to help. Just after noon the line collapsed.',
    sources: ['hh31-sunken-road', 'nps-antietam-tour']
  },
  {
    id: 'ant-cs-longstreet', name: 'Longstreet’s command', short: 'Longstreet', side: 'CS', level: 'corps', parent: 'cs-northern-virginia', levels: ['closeup'],
    made: 'Held part of the line north of Sharpsburg and stretched it nearly a mile south of the town. In the afternoon D. R. Jones’s four brigades held the last line in front of the town.',
    from: '1862-09-16', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-16', name: 'Maj. Gen. James Longstreet', source: 'hh31-poised' }],
    track: [
      { date: '1862-09-16', place: 'Ridge east of Sharpsburg', at: [-77.743, 39.457], exact: false, source: 'hh31-poised' },
      { date: '1862-09-17', place: 'Ridge east and south of Sharpsburg', at: [-77.743, 39.455], exact: false, source: 'hh31-bridge' },
      { date: '1862-09-18', place: 'Ridge east of Sharpsburg', at: [-77.743, 39.457], exact: false, source: 'hh31-retreat' }
    ],
    note: 'Longstreet led the army back across the Potomac at Blackford’s Ford at midnight after September 18.',
    sources: ['hh31-poised', 'hh31-bridge', 'hh31-retreat']
  },
  {
    id: 'ant-cs-toombs', name: 'Toombs’s Georgians at the Lower Bridge', short: 'Toombs', side: 'CS', level: 'brigade', parent: 'cs-northern-virginia', levels: ['closeup'],
    made: 'Georgia riflemen in pits on the bluff above the Lower Bridge. They broke Union charges for about three hours.',
    from: '1862-09-17', to: '1862-09-17',
    strength: [{ value: 500, about: true, unit: 'men', asOf: '1862-09-17', source: 'nps-antietam-overview' }],
    commanders: [{ from: '1862-09-17', name: 'Brig. Gen. Robert Toombs', source: 'hh31-bridge' }],
    track: [{ date: '1862-09-17', place: 'Bluff west of Burnside Bridge', at: [-77.7335, 39.4497], exact: false, source: 'hh31-bridge' }],
    note: 'The National Park Service says about 500 Georgians, plus a few South Carolinians. The 1960 handbook says a few hundred.',
    sources: ['hh31-bridge', 'nps-antietam-overview', 'nps-antietam-tour']
  },
  {
    id: 'ant-cs-ap-hill', name: 'A. P. Hill’s Light Division', short: 'A. P. Hill', side: 'CS', level: 'division', parent: 'cs-northern-virginia', levels: ['closeup'],
    made: 'Five brigades left at Harpers Ferry. They marched 17 miles to the battlefield and hit Burnside’s flank late in the day.',
    from: '1862-09-16', to: '1862-09-18', strength: [],
    commanders: [{ from: '1862-09-16', name: 'Maj. Gen. A. P. Hill', source: 'hh31-ap-hill' }],
    track: [
      { date: '1862-09-16', place: 'Harpers Ferry', at: [-77.7389, 39.3254], exact: false, source: 'hh31-poised' },
      { date: '1862-09-17', place: 'South of Sharpsburg, on Burnside’s flank', at: [-77.741, 39.449], exact: false, source: 'hh31-ap-hill' },
      { date: '1862-09-18', place: 'South of Sharpsburg', at: [-77.743, 39.451], exact: false, source: 'hh31-ap-hill' }
    ],
    note: 'The 1960 Park Service handbook says the division marched 17 miles in 7 hours. It pushed Burnside’s men back to the creek.',
    sources: ['hh31-ap-hill', 'hh31-poised', 'nps-antietam-tour']
  }
);

CW.chapters.push(
  { id: 'ch-river-forts', title: 'River forts fall', date: '1862-02-16', event: 'fort-donelson', view: { center: [-87.4, 36.3], zoom: 6.6 } },
  { id: 'ch-shiloh', title: 'Shiloh', date: '1862-04-06', event: 'shiloh', view: { center: [-88.35, 35.1], zoom: 8.5 } },
  { id: 'ch-new-orleans', title: 'New Orleans falls', date: '1862-04-25', event: 'new-orleans', view: { center: [-89.75, 29.65], zoom: 7.6 } },
  { id: 'ch-seven-days', title: 'Lee saves Richmond', date: '1862-06-25', event: 'seven-days', view: { center: [-77.28, 37.48], zoom: 8.8 } },
  { id: 'ch-antietam', title: 'Antietam', date: '1862-09-17', event: 'antietam', view: { center: [-77.739, 39.468], zoom: 12.6 } },
  { id: 'ch-emancipation', title: 'Emancipation announced', date: '1862-09-22', event: 'prelim-emancipation', view: { center: [-80, 37.5], zoom: 4.6 } },
  { id: 'ch-fredericksburg', title: 'Fredericksburg', date: '1862-12-13', event: 'fredericksburg', view: { center: [-77.47, 38.29], zoom: 10.5 } }
);

CW.places.push(
  // Region labels
  { name: 'Fort Monroe', at: [-76.307, 37.0035], levels: ['region'] },
  { name: 'Yorktown', at: [-76.5097, 37.2388], levels: ['region'] },
  { name: 'Frederick', at: [-77.4105, 39.4143], levels: ['region'] },
  { name: 'Sharpsburg', at: [-77.7486, 39.4583], levels: ['region', 'closeup'] },
  { name: 'Nashville', at: [-86.7816, 36.1627], levels: ['region'] },
  { name: 'Corinth', at: [-88.5223, 34.9343], levels: ['region'] },
  { name: 'Louisville', at: [-85.7585, 38.2527], levels: ['region'] },
  { name: 'Memphis', at: [-90.049, 35.1495], levels: ['region'] },
  { name: 'Cairo', at: [-89.1765, 37.0053], levels: ['region'] },
  { name: 'Springfield', at: [-93.2923, 37.209], levels: ['region'] },
  { name: 'Tennessee River', at: [-88.1, 35.75], levels: ['region'], quiet: true, water: true },
  { name: 'Cumberland River', at: [-87.55, 36.42], levels: ['region'], quiet: true, water: true },
  { name: 'James River', at: [-77.05, 37.3], levels: ['region'], quiet: true, water: true },
  { name: 'Shenandoah Valley', at: [-78.7, 38.6], levels: ['region'], quiet: true },
  // Antietam close-up landmarks
  { name: 'Dunker Church', at: [-77.7468, 39.4754], levels: ['closeup'] },
  { name: 'Miller Cornfield', at: [-77.7437, 39.4812], levels: ['closeup'] },
  { name: 'Sunken Road (Bloody Lane)', at: [-77.7385, 39.4703], levels: ['closeup'] },
  { name: 'Burnside Bridge', at: [-77.7322, 39.4501], levels: ['closeup'] },
  { name: 'North Woods', at: [-77.7445, 39.4885], levels: ['closeup'], quiet: true },
  { name: 'East Woods', at: [-77.7395, 39.4798], levels: ['closeup'], quiet: true },
  { name: 'West Woods', at: [-77.7505, 39.4778], levels: ['closeup'], quiet: true },
  { name: 'Antietam Creek', at: [-77.7275, 39.466], levels: ['closeup'], quiet: true, water: true }
);
