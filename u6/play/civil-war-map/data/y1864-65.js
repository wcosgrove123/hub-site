// January 1864 to June 1865: Grant in command, the Overland Campaign, Petersburg, Atlanta, the 1864 election, the March to the Sea, Appomattox, and the weeks after.
window.CW = window.CW || {};

CW.sources.push(
  { id: 'nv-statehood', title: 'Nevada timeline (statehood, October 31, 1864)', publisher: 'U.S. Senate', url: 'https://www.senate.gov/states/NV/timeline.htm', checked: '2026-12-15' },
  { id: 'nara-1864', title: '1864 Electoral College Results', publisher: 'National Archives', url: 'https://www.archives.gov/electoral-college/1864', checked: '2026-12-15' },
  { id: 'ucsb-1864', title: 'Election of 1864 (popular and electoral vote)', publisher: 'The American Presidency Project, UC Santa Barbara', url: 'https://presidency.ucsb.edu/statistics/elections/1864', checked: '2026-12-15' },
  { id: 'nps-liho-1864', title: 'Lincoln in 1864 (reelection on November 8)', publisher: 'National Park Service, Lincoln Home National Historic Site', url: 'https://www.nps.gov/features/liho/life/61.htm', checked: '2026-12-15' },
  { id: 'nps-election-1864', title: 'Election of 1864', publisher: 'National Park Service', url: 'https://home.nps.gov/subjects/inauguration/election-of-1864.htm', checked: '2026-12-15' },
  { id: 'nps-pete-1864-vote', title: 'The 1864 Election: A View From the Trenches', publisher: 'National Park Service, Petersburg National Battlefield', url: 'https://www.nps.gov/pete/learn/historyculture/the-1864-election.htm', checked: '2026-12-15' },
  { id: 'nara-grant-ltgen', title: 'Lincoln’s Leap Day Nomination of Grant', publisher: 'National Archives, Prologue blog', url: 'https://prologue.blogs.archives.gov/?p=36830', checked: '2026-12-15' },
  { id: 'ucsb-grant-order', title: 'Executive Order Assigning U.S. Grant the Command of the Armies of the United States', publisher: 'The American Presidency Project, UC Santa Barbara', url: 'https://www.presidency.ucsb.edu/documents/executive-order-assigning-us-grant-the-command-the-armies-the-united-states', checked: '2026-12-15' },
  { id: 'nps-pete-grant', title: 'U.S. Grant', publisher: 'National Park Service, Petersburg National Battlefield', url: 'https://www.nps.gov/pete/learn/historyculture/us-grant.htm', checked: '2026-12-15' },
  { id: 'cwsac-fortpillow', title: 'Fort Pillow (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=tn030', checked: '2026-12-15' },
  { id: 'cwsac-wilderness', title: 'Wilderness (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va046', checked: '2026-12-15' },
  { id: 'nps-frsp-wilderness', title: 'History of the Battle of the Wilderness', publisher: 'National Park Service, Fredericksburg and Spotsylvania National Military Park', url: 'https://www.nps.gov/frsp/learn/historyculture/wildspot.htm', checked: '2026-12-15' },
  { id: 'abt-overland', title: 'The Overland Campaign of 1864', publisher: 'American Battlefield Trust', url: 'https://battlefields.org/learn/articles/overland-campaign-1864', checked: '2026-12-15' },
  { id: 'cwsac-spotsylvania', title: 'Spotsylvania Court House (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va048', checked: '2026-12-15' },
  { id: 'cwsac-proctorscreek', title: 'Proctor’s Creek, or Drewry’s Bluff (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=VA053', checked: '2026-12-15' },
  { id: 'abt-mcpherson', title: 'James B. McPherson', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/biographies/james-b-mcpherson', checked: '2026-12-15' },
  { id: 'ev-johnston', title: 'Joseph E. Johnston (1807 to 1891)', publisher: 'Encyclopedia Virginia, Virginia Humanities', url: 'https://encyclopediavirginia.org/entries/johnston-joseph-e-1807-1891/', checked: '2026-12-15' },
  { id: 'ev-army-james', title: 'Army of the James', publisher: 'Encyclopedia Virginia, Virginia Humanities', url: 'https://encyclopediavirginia.org/entries/army-of-the-james/', checked: '2026-12-15' },
  { id: 'abt-ord', title: 'Edward O. C. Ord', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/biographies/edward-o-c-ord', checked: '2026-12-15' },
  { id: 'cwsac-coldharbor', title: 'Cold Harbor (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va062', checked: '2026-12-15' },
  { id: 'cwsac-petersburg2', title: 'Petersburg II, the Assault on Petersburg (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va063', checked: '2026-12-15' },
  { id: 'abt-petersburg-10', title: '10 Facts: The Petersburg Campaign', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/10-facts-petersburg-campaign', checked: '2026-12-15' },
  { id: 'cwsac-crater', title: 'Crater (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va070', checked: '2026-12-15' },
  { id: 'abt-crater', title: 'The Crater', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/crater', checked: '2026-12-15' },
  { id: 'abt-atlanta-campaign', title: 'The Atlanta Campaign', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/atlanta-campaign', checked: '2026-12-15' },
  { id: 'nps-kemo-union-oob', title: 'Union Order of Battle, Campaign for Atlanta', publisher: 'National Park Service, Kennesaw Mountain National Battlefield Park', url: 'https://www.nps.gov/kemo/learn/historyculture/union-order-of-battle.htm', checked: '2026-12-15' },
  { id: 'cwsac-atlanta', title: 'Atlanta (battle summary, July 22, 1864)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=ga017', checked: '2026-12-15' },
  { id: 'senate-wade-davis', title: 'The Wade-Davis Bill', publisher: 'U.S. Senate', url: 'https://www.senate.gov/artandhistory/history/common/generic/Wade-DavisBill.htm', checked: '2026-12-15' },
  { id: 'nara-wade-davis', title: 'Wade-Davis Bill (1864)', publisher: 'National Archives, Milestone Documents', url: 'https://www.archives.gov/milestone-documents/wade-davis-bill', checked: '2026-12-15' },
  { id: 'ucsb-proc115', title: 'Proclamation 115, Concerning a Bill “To Guarantee to Certain States ... a Republican Form of Government,” and Concerning Reconstruction', publisher: 'The American Presidency Project, UC Santa Barbara', url: 'https://presidency.ucsb.edu/node/202406', checked: '2026-12-15' },
  { id: 'cwsac-monocacy', title: 'Monocacy (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=md007', checked: '2026-12-15' },
  { id: 'cwsac-fortstevens', title: 'Fort Stevens (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=dc001', checked: '2026-12-15' },
  { id: 'cwsac-mobilebay', title: 'Mobile Bay (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=al003', checked: '2026-12-15' },
  { id: 'nps-sheridan-command', title: 'Sheridan Takes Command', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/000/sheridan-takes-command.htm', checked: '2026-12-15' },
  { id: 'nps-sheridan-valley', title: 'Sheridan’s Valley Campaign', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/000/sheridan-valley-campaign.htm', checked: '2026-12-15' },
  { id: 'cwsac-berryville', title: 'Berryville (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va118', checked: '2026-12-15' },
  { id: 'cwsac-opequon', title: 'Opequon, or Third Winchester (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va119', checked: '2026-12-15' },
  { id: 'cwsac-fishershill', title: 'Fisher’s Hill (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va120', checked: '2026-12-15' },
  { id: 'cwsac-cedarcreek', title: 'Cedar Creek (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va122', checked: '2026-12-15' },
  { id: 'cwsac-waynesboro', title: 'Waynesboro (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va123', checked: '2026-12-15' },
  { id: 'abt-march-sea', title: 'Sherman’s March to the Sea', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/shermans-march-sea', checked: '2026-12-15' },
  { id: 'cwsac-dalton3', title: 'Dalton III (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=ga024', checked: '2026-12-15' },
  { id: 'cwsac-franklin2', title: 'Franklin II (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=tn036', checked: '2026-12-15' },
  { id: 'cwsac-nashville', title: 'Nashville (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=tn038', checked: '2026-12-15' },
  { id: 'cwsac-fortfisher2', title: 'Fort Fisher II (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=NC015', checked: '2026-12-15' },
  { id: 'nara-13th', title: '13th Amendment to the U.S. Constitution: Abolition of Slavery (1865)', publisher: 'National Archives, Milestone Documents', url: 'https://www.archives.gov/milestone-documents/13th-amendment', checked: '2026-12-15' },
  { id: 'nps-hampton-roads', title: 'Hampton Roads Peace Conference', publisher: 'National Park Service, Ford’s Theatre National Historic Site', url: 'https://www.nps.gov/foth/hampton-roads-peace-conference.htm', checked: '2026-12-15' },
  { id: 'abt-carolinas', title: 'Sherman’s Juggernaut (the Carolinas Campaign)', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/shermans-juggernaut', checked: '2026-12-15' },
  { id: 'cwsac-bentonville', title: 'Bentonville (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=nc020', checked: '2026-12-15' },
  { id: 'abt-bentonville', title: 'The Battle of Bentonville', publisher: 'American Battlefield Trust', url: 'https://battlefields.org/learn/articles/battle-bentonville', checked: '2026-12-15' },
  { id: 'nara-freedmens-bureau', title: 'Freedmen’s Bureau Records', publisher: 'National Archives', url: 'https://www.archives.gov/research/african-americans/freedmens-bureau', checked: '2026-12-15' },
  { id: 'nps-second-inaugural', title: 'Lincoln’s Second Inaugural Address', publisher: 'National Park Service, Lincoln Memorial', url: 'https://www.nps.gov/linc/learn/historyculture/lincoln-second-inaugural.htm', checked: '2026-12-15' },
  { id: 'cwsac-fiveforks', title: 'Five Forks (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va088', checked: '2026-12-15' },
  { id: 'cwsac-petersburg3', title: 'Petersburg III, the Breakthrough (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va089', checked: '2026-12-15' },
  { id: 'abt-richmond-flames', title: 'Richmond in Flames and Rubble', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/richmond-flames-and-rubble', checked: '2026-12-15' },
  { id: 'nps-rich-lincoln', title: 'Lincoln’s Visit to Richmond', publisher: 'National Park Service, Richmond National Battlefield Park', url: 'https://www.nps.gov/rich/learn/historyculture/lincvisit.htm', checked: '2026-12-15' },
  { id: 'cwsac-sailorscreek', title: 'Sailor’s Creek (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va093', checked: '2026-12-15' },
  { id: 'cwsac-appomattox', title: 'Appomattox Court House (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va097', checked: '2026-12-15' },
  { id: 'nps-apco-final', title: 'The Battles of Appomattox Station and Appomattox Court House', publisher: 'National Park Service, Appomattox Court House National Historical Park', url: 'https://www.nps.gov/apco/final-battles.htm', checked: '2026-12-15' },
  { id: 'nps-apco-battle', title: 'The Battle of Appomattox Court House', publisher: 'National Park Service, Appomattox Court House National Historical Park', url: 'https://home.nps.gov/apco/learn/historyculture/the-battle-of-appomattox-court-house.htm', checked: '2026-12-15' },
  { id: 'nps-apco-oob', title: 'Order of Battle: Appomattox Court House', publisher: 'National Park Service, Appomattox Court House National Historical Park', url: 'https://home.nps.gov/apco/order-of-battle-appomattox-court-house.htm', checked: '2026-12-15' },
  { id: 'abt-appomattox-battles', title: 'The Battles of Appomattox Station and Court House', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/battles-appomattox-station-and-court-house', checked: '2026-12-15' },
  { id: 'abt-appomattox-10', title: '10 Facts: Appomattox Court House', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/10-facts-appomattox-court-house', checked: '2026-12-15' },
  { id: 'nps-apco-meeting', title: 'The Surrender Meeting', publisher: 'National Park Service, Appomattox Court House National Historical Park', url: 'https://nps.gov/apco/learn/historyculture/the-surrender-meeting.htm', checked: '2026-12-15' },
  { id: 'nps-apco-terms', title: 'Surrender Documents', publisher: 'National Park Service, Appomattox Court House National Historical Park', url: 'https://home.nps.gov/apco/learn/historyculture/surrender-documents.htm', checked: '2026-12-15' },
  { id: 'nps-apco-paroles', title: 'Paroles', publisher: 'National Park Service, Appomattox Court House National Historical Park', url: 'https://www.nps.gov/apco/learn/education/paroles.htm', checked: '2026-12-15' },
  { id: 'nps-apco-salute', title: 'Chamberlain-Gordon Salute', publisher: 'National Park Service', url: 'https://www.nps.gov/places/chamberlain-gordon-salute.htm', checked: '2026-12-15' },
  { id: 'nps-foth-faq', title: 'Frequently Asked Questions: The Assassination', publisher: 'National Park Service, Ford’s Theatre National Historic Site', url: 'https://home.nps.gov/foth/learn/historyculture/faq-the-assassination.htm', checked: '2026-12-15' },
  { id: 'nara-juneteenth', title: 'National Archives Safeguards Original “Juneteenth” General Order', publisher: 'National Archives', url: 'https://www.archives.gov/news/articles/juneteenth-original-document', checked: '2026-12-15' }
);

CW.events.push(
  {
    id: 'grant-general-in-chief', short: 'Grant takes command', title: 'Grant becomes general-in-chief', date: '1864-03-09', end: '1864-03-12', kind: 'military',
    place: { name: 'Washington, D.C.', at: [-77.0365, 38.8977], exact: false }, levels: ['country'],
    summary: 'After his victories in the West, Ulysses S. Grant was made a lieutenant general and put in command of all the armies of the United States.',
    facts: [
      'Congress revived the rank of lieutenant general. Lincoln signed the law and sent Grant’s name to the Senate on February 29, 1864. The Senate confirmed him on March 2.',
      'Before Grant, only George Washington and Winfield Scott had held the rank, and Scott’s was honorary (by brevet).',
      'Grant was promoted on March 9, 1864. Lincoln’s order of March 10 assigned him to command the armies of the United States, and the National Park Service dates his title of General in Chief to three days after the promotion.',
      'Grant traveled with the Army of the Potomac in Virginia and gave William T. Sherman the main job in the West.',
      'His plan was to press the Confederates everywhere at once, so they could not move troops from one front to another.'
    ],
    sources: ['nps-pete-grant', 'nara-grant-ltgen', 'ucsb-grant-order', 'abt-overland'], see: ['wilderness', 'atlanta-falls'],
    view: { center: [-81, 36.5], zoom: 4.6 }
  },
  {
    id: 'fort-pillow', short: 'Fort Pillow', title: 'Fort Pillow', date: '1864-04-12', kind: 'battle',
    place: { name: 'Fort Pillow, on the Mississippi above Memphis', at: [-89.8406, 35.6378], exact: false }, states: ['TN'], levels: ['country', 'region'],
    summary: 'Confederate cavalry under Nathan Bedford Forrest overran a Union fort on the Mississippi River held by white Tennessee troops and U.S. Colored Troops. Many were killed after the fort fell.',
    facts: [
      'The fort stood on a bluff about forty river miles above Memphis.',
      'The Union commander, Maj. Lionel F. Booth, was killed by sharpshooters. Maj. William F. Bradford took over and refused to surrender.',
      'The Confederates stormed the fort and drove the defenders down the bluff into a deadly crossfire.',
      'Many accused the Confederates of a massacre of the Black soldiers. The National Park Service notes the argument continues today.',
      'The “Fort Pillow Massacre” became a Union rallying cry. The Confederates left the fort that evening.'
    ],
    numbers: [
      { label: 'Union garrison', value: 600, about: true, unit: 'men', asOf: '1864-04-12', source: 'cwsac-fortpillow' },
      { label: 'Forrest’s cavalry', value: 2500, about: true, unit: 'men', asOf: '1864-04-12', source: 'cwsac-fortpillow' },
      { label: 'Union casualties', value: 549, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-04-12', source: 'cwsac-fortpillow' },
      { label: 'Confederate casualties', value: 100, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-04-12', source: 'cwsac-fortpillow' }
    ],
    sources: ['cwsac-fortpillow'], see: ['crater'],
    view: { center: [-89.84, 35.64], zoom: 8 }
  },
  {
    id: 'wilderness', short: 'Wilderness', title: 'Battle of the Wilderness', date: '1864-05-05', end: '1864-05-07', kind: 'battle',
    place: { name: 'The Wilderness, west of Fredericksburg, Virginia', at: [-77.735, 38.31], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'The first battle between Grant and Lee. Two days of fighting in thick woods ended in a draw, but Grant did not retreat. He marched south toward Spotsylvania Court House instead.',
    facts: [
      'On May 4, 1864, the Army of the Potomac crossed the Rapidan River at Germanna Ford and other fords.',
      'Fighting began about noon on May 5 near Saunders Field. On May 6, a Union attack on the Plank Road was turned back when Longstreet’s corps arrived. Longstreet was wounded by his own men.',
      'Earlier Union commanders had pulled back after losing a big battle in Virginia. Late on May 7 Grant turned south instead, and his soldiers cheered.',
      'Sources differ on the size of the armies. The Civil War Sites Advisory Commission counts 101,895 Union and 61,025 Confederate troops engaged. The park gives about 120,000 and 62,000, and the American Battlefield Trust about 120,000 and 65,000.',
      'Sources also differ on Confederate losses: about 10,800 (Civil War Sites Advisory Commission) or about 8,000 (the park). Both give about 18,000 for the Union.',
      'Result: a draw (indecisive).'
    ],
    numbers: [
      { label: 'Union troops engaged', value: 101895, unit: 'men', asOf: '1864-05-05', source: 'cwsac-wilderness' },
      { label: 'Confederate troops engaged', value: 61025, unit: 'men', asOf: '1864-05-05', source: 'cwsac-wilderness' },
      { label: 'Union casualties', value: 18000, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-05-07', source: 'cwsac-wilderness' },
      { label: 'Confederate casualties', value: 10800, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-05-07', source: 'cwsac-wilderness' }
    ],
    sources: ['cwsac-wilderness', 'nps-frsp-wilderness', 'abt-overland'], see: ['grant-general-in-chief', 'spotsylvania'],
    view: { center: [-77.55, 38.15], zoom: 8.4 }
  },
  {
    id: 'spotsylvania', short: 'Spotsylvania', title: 'Spotsylvania Court House', date: '1864-05-08', end: '1864-05-21', kind: 'battle',
    place: { name: 'Spotsylvania Court House, Virginia', at: [-77.598, 38.218], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'For about two weeks the armies fought around Spotsylvania Court House. The worst fighting was at the “Bloody Angle” on May 12 and 13.',
    facts: [
      'The Confederates stopped the Union advance at Spotsylvania Court House on May 8.',
      'At dawn on May 12, Union troops attacked a bend in Lee’s line called the Mule Shoe. They captured many prisoners, but the fighting there, later called the Bloody Angle, went on until about 3 a.m. on May 13.',
      'On May 19, a Confederate attack at Harris Farm was driven off.',
      'On May 21, Grant broke off the fight and started toward Richmond again.',
      'Result: indecisive.'
    ],
    numbers: [
      { label: 'Troops engaged', value: 152000, about: true, unit: 'men (Union 100,000, Confederate 52,000)', asOf: '1864-05-08', source: 'cwsac-spotsylvania' },
      { label: 'Union casualties', value: 18000, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-05-21', source: 'cwsac-spotsylvania' },
      { label: 'Confederate casualties', value: 9000, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-05-21', source: 'cwsac-spotsylvania' }
    ],
    sources: ['cwsac-spotsylvania', 'abt-overland'], see: ['wilderness', 'cold-harbor'],
    view: { center: [-77.45, 38.0], zoom: 8 }
  },
  {
    id: 'drewrys-bluff', short: 'Drewry’s Bluff', title: 'Drewry’s Bluff (Proctor’s Creek)', date: '1864-05-16', kind: 'battle',
    place: { name: 'Drewry’s Bluff, south of Richmond', at: [-77.4231, 37.4209], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Benjamin Butler’s Army of the James moved toward Richmond from the south and was beaten back. It pulled into its lines at Bermuda Hundred.',
    facts: [
      'Butler’s army had come up the James River and landed at Bermuda Hundred in early May.',
      'Beauregard gathered about 18,000 Confederates to face Butler’s 30,000. A dawn attack on May 16 routed part of Butler’s line in the fog.',
      'The battle stopped Butler’s drive on Richmond.',
      'Sources differ by a day. The Civil War Sites Advisory Commission and the American Battlefield Trust date the battle May 16. Encyclopedia Virginia gives May 17. The map uses May 16.',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Union troops engaged', value: 39000, about: true, unit: 'men', asOf: '1864-05-16', source: 'cwsac-proctorscreek' },
      { label: 'Confederate troops engaged', value: 18000, about: true, unit: 'men', asOf: '1864-05-16', source: 'cwsac-proctorscreek' },
      { label: 'Union casualties', value: 3004, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-05-16', source: 'cwsac-proctorscreek' },
      { label: 'Confederate casualties', value: 1000, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-05-16', source: 'cwsac-proctorscreek' }
    ],
    sources: ['cwsac-proctorscreek', 'abt-overland', 'ev-army-james'], see: ['petersburg-assaults'],
    view: { center: [-77.35, 37.38], zoom: 9.5 }
  },
  {
    id: 'cold-harbor', short: 'Cold Harbor', title: 'Cold Harbor', date: '1864-05-31', end: '1864-06-12', kind: 'battle',
    place: { name: 'Old Cold Harbor, northeast of Richmond', at: [-77.2836, 37.591], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Grant’s attack on Lee’s entrenched line on June 3 failed with heavy losses. Grant later said it was the one attack he wished he had never ordered.',
    facts: [
      'Union cavalry took the crossroads at Old Cold Harbor on May 31. The main armies faced each other from June 1.',
      'On June 3, the Union assault began at 4:30 a.m. and was called off by noon.',
      'Sources differ on Union losses that day. The American Battlefield Trust gives about 6,000 for the day and about 3,500 in the main charge, and says some historians have estimated 7,500 to over 12,000.',
      'After dark on June 12 the Union army slipped away to cross the James River and move on Petersburg.',
      'In about 40 days from the Rapidan to the James, Grant lost about 55,000 men and Lee about 33,000. Lee’s losses were more than half his army. Grant’s were about 45 percent of his.',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Troops engaged', value: 170000, about: true, unit: 'men (Union 108,000, Confederate 62,000)', asOf: '1864-06-01', source: 'cwsac-coldharbor' },
      { label: 'Union casualties', value: 13000, about: true, unit: 'killed, wounded, captured, and missing (estimate, whole battle)', asOf: '1864-06-12', source: 'cwsac-coldharbor' },
      { label: 'Confederate casualties', value: 5000, about: true, unit: 'killed, wounded, captured, and missing (estimate, whole battle)', asOf: '1864-06-12', source: 'cwsac-coldharbor' },
      { label: 'Overland Campaign, Union losses', value: 55000, about: true, unit: 'men', asOf: '1864-06-12', source: 'abt-overland' },
      { label: 'Overland Campaign, Confederate losses', value: 33000, about: true, unit: 'men', asOf: '1864-06-12', source: 'abt-overland' }
    ],
    sources: ['cwsac-coldharbor', 'abt-overland'], see: ['spotsylvania', 'petersburg-assaults'],
    view: { center: [-77.3, 37.55], zoom: 9.3 }
  },
  {
    id: 'petersburg-assaults', short: 'Attacks on Petersburg', title: 'First assaults on Petersburg', date: '1864-06-15', end: '1864-06-18', kind: 'battle',
    place: { name: 'Petersburg, Virginia', at: [-77.37, 37.225], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Union troops crossed the James River and attacked Petersburg, the rail center that fed Richmond. Lee’s army arrived in time, and the chance to take the city quickly was lost.',
    facts: [
      'The Army of the Potomac crossed the James River on boats and on a pontoon bridge about 2,200 feet long at Windmill Point.',
      'Troops of the Army of the James attacked first, on June 15. Only about 5,400 Confederates under Beauregard held the city, and they were driven from their first line.',
      'More attacks followed on June 16, 17, and 18. By then Lee’s army had arrived, and the June 18 attack failed with heavy losses.',
      'The Siege of Petersburg began.',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Troops engaged', value: 104000, about: true, unit: 'men (Union 62,000, Confederate 42,000)', asOf: '1864-06-18', source: 'cwsac-petersburg2' },
      { label: 'Union casualties', value: 2974, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-06-18', source: 'cwsac-petersburg2' },
      { label: 'Confederate casualties', value: 4700, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-06-18', source: 'cwsac-petersburg2' }
    ],
    sources: ['cwsac-petersburg2'], see: ['cold-harbor', 'petersburg-siege'],
    view: { center: [-77.33, 37.26], zoom: 9.6 }
  },
  {
    id: 'petersburg-siege', short: 'Siege of Petersburg', title: 'The Siege of Petersburg', date: '1864-06-15', end: '1865-04-02', kind: 'military',
    place: { name: 'Petersburg, Virginia', at: [-77.4019, 37.2279], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'For more than nine months Grant’s armies dug in around Petersburg and Richmond and kept stretching Lee’s lines thinner, cutting the roads and railroads that supplied them.',
    facts: [
      'The campaign lasted 292 days, from June 15, 1864, to April 2, 1865. Some accounts start it on June 9, 1864.',
      'Grant’s headquarters and supply base were at City Point on the James River, one of the busiest ports in the world at the time.',
      'More than 180,000 soldiers took part. Casualties were about 60,000 in all.'
    ],
    numbers: [
      { label: 'Length', value: 292, unit: 'days', asOf: '1865-04-02', source: 'abt-petersburg-10' },
      { label: 'Union casualties', value: 42000, about: true, unit: 'killed, wounded, captured, and missing (best estimate)', asOf: '1865-04-02', source: 'abt-petersburg-10' },
      { label: 'Confederate casualties', value: 28000, about: true, unit: 'killed, wounded, captured, and missing (best estimate)', asOf: '1865-04-02', source: 'abt-petersburg-10' }
    ],
    sources: ['abt-petersburg-10', 'nps-pete-grant'], see: ['petersburg-assaults', 'crater', 'petersburg-breakthrough'],
    view: { center: [-77.4, 37.35], zoom: 8.6 }
  },
  {
    id: 'kennesaw-mountain', short: 'Kennesaw Mountain', title: 'Kennesaw Mountain', date: '1864-06-27', kind: 'battle',
    place: { name: 'Kennesaw Mountain, northwest of Atlanta', at: [-84.5778, 33.983], exact: false }, states: ['GA'], levels: ['region'],
    summary: 'Sherman made a frontal attack on Johnston’s army dug in on Kennesaw Mountain and was driven back. He then went back to moving around Johnston’s flank.',
    facts: [
      'Sherman began the Atlanta Campaign in early May 1864 with about 110,000 men in three armies: the Army of the Cumberland, the Army of the Tennessee, and the Army of the Ohio.',
      'Johnston had about 53,800 men at Dalton, about 80 miles north of Atlanta, and soon got about 15,000 more.',
      'Johnston kept taking strong positions and falling back when Sherman moved around him: at Resaca (May 14 and 15), near Dallas and New Hope Church (May 25 to 28), and at Kennesaw Mountain.',
      'Result: Confederate victory. After it, Sherman flanked Johnston again, and the Confederates fell back toward Atlanta on July 9 and 10.'
    ],
    sources: ['abt-atlanta-campaign'], see: ['hood-takes-command', 'atlanta-falls'],
    view: { center: [-84.7, 34.2], zoom: 7.6 }
  },
  {
    id: 'wade-davis', short: 'Wade-Davis Bill', title: 'The Wade-Davis Bill and Lincoln’s pocket veto', date: '1864-07-02', end: '1864-07-08', kind: 'politics',
    place: { name: 'U.S. Capitol, Washington, D.C.', at: [-77.0091, 38.8899], exact: true }, levels: ['country'],
    summary: 'Congress passed a stricter plan for bringing Confederate states back into the Union than Lincoln’s. Lincoln did not sign it, so it never became law.',
    facts: [
      'Lincoln’s plan of December 1863 let a state form a new government after 10 percent of its men took an oath of loyalty.',
      'The Wade-Davis Bill required 50 percent of a state’s white men to take a loyalty oath first. Only men who took a stricter oath, the “Ironclad Oath,” could help write the new state constitution. The bill would also have ended slavery in those states.',
      'Congress passed the bill on July 2, 1864. It reached Lincoln less than an hour before Congress adjourned, and he did not sign it. This is called a “pocket veto.”',
      'In a proclamation on July 8, 1864, Lincoln explained why he had not signed it.',
      'The fight showed that Lincoln and Congress disagreed over who should control Reconstruction. They still had not agreed when the session of Congress ended on March 3, 1865.'
    ],
    sources: ['nara-wade-davis', 'senate-wade-davis', 'ucsb-proc115'], see: ['election-1864', 'freedmens-bureau'],
    view: { center: [-77.0, 38.9], zoom: 5 }
  },
  {
    id: 'monocacy', short: 'Monocacy', title: 'Monocacy', date: '1864-07-09', kind: 'battle',
    place: { name: 'Monocacy River, east of Frederick, Maryland', at: [-77.3956, 39.37], exact: false }, states: ['MD'], levels: ['region'],
    summary: 'Jubal Early’s Confederates invaded Maryland and beat a small Union force on the Monocacy River. The delay gave Grant time to send veteran troops to protect Washington.',
    facts: [
      'Early marched north through the Shenandoah Valley from Lynchburg and crossed the Potomac into Maryland on July 5 and 6.',
      'Union Gen. Lew Wallace, with part of the VI Corps rushed from Petersburg, was outflanked and beaten.',
      'Grant shipped the rest of the VI Corps from City Point to Washington. Monocacy was called “the battle that saved Washington.”',
      'Result: Confederate victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 1294, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-09', source: 'cwsac-monocacy' },
      { label: 'Confederate casualties', value: 800, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-09', source: 'cwsac-monocacy' }
    ],
    sources: ['cwsac-monocacy'], see: ['fort-stevens'],
    view: { center: [-77.3, 39.2], zoom: 8.4 }
  },
  {
    id: 'fort-stevens', short: 'Fort Stevens', title: 'Fort Stevens: Early reaches Washington', date: '1864-07-11', end: '1864-07-12', kind: 'battle',
    place: { name: 'Fort Stevens, Washington, D.C.', at: [-77.0287, 38.9641], exact: true }, levels: ['region'],
    summary: 'Early’s army reached the edge of Washington. Veteran Union troops arrived just in time, and Early pulled back. President Lincoln came under fire while watching.',
    facts: [
      'When Early arrived on July 11, the forts were held mostly by home guards, clerks, and soldiers getting over illness.',
      'VI Corps veterans landed that night and marched through the city to the forts.',
      'On July 12, Lincoln watched the fighting from Fort Stevens and was shot at by Confederate sharpshooters.',
      'Early withdrew that night toward White’s Ford on the Potomac, ending his invasion of Maryland.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 373, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-12', source: 'cwsac-fortstevens' },
      { label: 'Confederate casualties', value: 500, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-12', source: 'cwsac-fortstevens' }
    ],
    sources: ['cwsac-fortstevens'], see: ['monocacy', 'opequon'],
    view: { center: [-77.1, 39.05], zoom: 9.4 }
  },
  {
    id: 'hood-takes-command', short: 'Hood replaces Johnston', title: 'Hood replaces Johnston at Atlanta', date: '1864-07-18', kind: 'military',
    place: { name: 'Atlanta, Georgia', at: [-84.388, 33.749], exact: false }, states: ['GA'], levels: ['region'],
    summary: 'With Sherman about five miles from Atlanta, Jefferson Davis removed Joseph E. Johnston and gave the Army of Tennessee to John B. Hood, who was expected to attack.',
    facts: [
      'Sherman had about 80,000 men near Atlanta at this point.',
      'Hood attacked within days. His attacks at Peachtree Creek north of the city on July 20 and east of the city on July 22 failed. More fighting followed at Ezra Church, west of the city, on July 28.',
      'Union Gen. James B. McPherson, commander of the Army of the Tennessee, was killed on July 22.'
    ],
    numbers: [
      { label: 'Sherman’s men near Atlanta', value: 80000, about: true, unit: 'men', asOf: '1864-07-18', source: 'abt-atlanta-campaign' },
      { label: 'Union casualties, July 22', value: 3641, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-22', source: 'cwsac-atlanta' },
      { label: 'Confederate casualties, July 22', value: 8499, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-22', source: 'cwsac-atlanta' }
    ],
    sources: ['abt-atlanta-campaign', 'cwsac-atlanta'], see: ['kennesaw-mountain', 'atlanta-falls'],
    view: { center: [-84.4, 33.77], zoom: 9.6 }
  },
  {
    id: 'crater', short: 'The Crater', title: 'The Battle of the Crater', date: '1864-07-30', kind: 'battle',
    place: { name: 'Pegram’s Salient, east of Petersburg', at: [-77.3727, 37.219], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Union soldiers dug a tunnel under the Confederate lines at Petersburg and blew it up. The attack that followed failed, and many Black soldiers were killed after they had surrendered.',
    facts: [
      'Soldiers of the 48th Pennsylvania dug a tunnel about 510 feet long and packed it with 8,000 pounds of gunpowder.',
      'It exploded at 4:44 a.m. on July 30, 1864, leaving a hole about 130 feet long, 60 feet wide, and 30 feet deep.',
      'Edward Ferrero’s division of U.S. Colored Troops had trained to lead the attack. The day before, Meade ordered a white division to go first instead.',
      'Union troops crowded into the crater in confusion. Confederates under William Mahone counterattacked and sealed the break. Ferrero’s division suffered badly.',
      'Burnside was relieved of command. Grant called it “the saddest affair I have witnessed in this war.” The siege went on for eight more months.',
      'Sources differ on losses: the Civil War Sites Advisory Commission gives 3,798 Union and 1,491 Confederate. The American Battlefield Trust gives about 3,800 Union and fewer than 1,200 Confederate.'
    ],
    numbers: [
      { label: 'Gunpowder in the mine', value: 8000, unit: 'pounds', asOf: '1864-07-30', source: 'abt-crater' },
      { label: 'Union casualties', value: 3798, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-30', source: 'cwsac-crater' },
      { label: 'Confederate casualties', value: 1491, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-07-30', source: 'cwsac-crater' }
    ],
    sources: ['cwsac-crater', 'abt-crater', 'abt-petersburg-10'], see: ['petersburg-siege', 'fort-pillow'],
    view: { center: [-77.38, 37.225], zoom: 11 }
  },
  {
    id: 'mobile-bay', short: 'Mobile Bay', title: 'Battle of Mobile Bay', date: '1864-08-05', end: '1864-08-23', kind: 'battle',
    place: { name: 'Mouth of Mobile Bay, Alabama', at: [-88.0225, 30.2275], exact: false }, states: ['AL'], levels: ['country', 'region'],
    summary: 'Admiral David Farragut led a Union fleet past the forts at the mouth of Mobile Bay and defeated the Confederate ships inside. The bay was closed to blockade runners.',
    facts: [
      'On August 5, Farragut took eighteen ships into the bay under heavy fire from the forts.',
      'Once inside, he forced the Confederate squadron under Franklin Buchanan to surrender.',
      'Union troops besieged the forts. Fort Morgan, the last, fell by August 23.',
      'The city of Mobile itself was not taken at this time.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 327, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-08-23', source: 'cwsac-mobilebay' },
      { label: 'Confederate casualties', value: 1500, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-08-23', source: 'cwsac-mobilebay' }
    ],
    sources: ['cwsac-mobilebay'], see: ['atlanta-falls'],
    view: { center: [-88.03, 30.35], zoom: 9 }
  },
  {
    id: 'atlanta-falls', short: 'Atlanta falls', title: 'The fall of Atlanta', date: '1864-09-02', kind: 'military',
    place: { name: 'Atlanta, Georgia', at: [-84.388, 33.749], exact: true }, states: ['GA'], levels: ['country', 'region'],
    summary: 'Sherman cut Atlanta’s last railroad, and Hood abandoned the city. The news all but assured Lincoln’s reelection two months later.',
    facts: [
      'On August 25, Sherman sent most of his infantry on a wide swing to the railroad at Jonesboro, 17 miles south of Atlanta. They reached it on August 31.',
      'Hood left Atlanta on the night of September 1. The city surrendered to Union troops the next morning.',
      'Losing Atlanta was a major blow to the Confederacy.',
      'The news revived Northern hope that the war would end and helped Lincoln win in November.'
    ],
    sources: ['abt-atlanta-campaign', 'nps-election-1864'], see: ['hood-takes-command', 'election-1864', 'march-to-the-sea'],
    view: { center: [-84.4, 33.7], zoom: 8.4 }
  },
  {
    id: 'opequon', short: 'Third Winchester', title: 'Third Winchester (Opequon)', date: '1864-09-19', kind: 'battle',
    place: { name: 'Winchester, Virginia', at: [-78.13, 39.185], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Philip Sheridan’s new Army of the Shenandoah attacked Jubal Early at Winchester and drove his army from the field.',
    facts: [
      'Grant put Sheridan in command of the Army of the Shenandoah in August 1864. His orders were to beat Early and destroy the Valley’s crops and supplies.',
      'Sheridan crossed Opequon Creek and attacked. Late in the day Crook’s corps and the cavalry turned Early’s left, and Early ordered a retreat.',
      'Many historians call it the most important battle in the Shenandoah Valley because of its size and result.',
      'Three days later, on September 22, Sheridan beat Early again at Fisher’s Hill. Then his men burned mills and barns from Staunton to Strasburg, a time remembered as “the Burning.”',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops engaged', value: 39240, unit: 'men', asOf: '1864-09-19', source: 'cwsac-opequon' },
      { label: 'Confederate troops engaged', value: 15200, unit: 'men', asOf: '1864-09-19', source: 'cwsac-opequon' },
      { label: 'Union casualties', value: 5020, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-09-19', source: 'cwsac-opequon' },
      { label: 'Confederate casualties', value: 3610, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-09-19', source: 'cwsac-opequon' }
    ],
    sources: ['cwsac-opequon', 'cwsac-fishershill', 'nps-sheridan-valley', 'nps-sheridan-command'], see: ['cedar-creek'],
    view: { center: [-78.25, 39.05], zoom: 8.6 }
  },
  {
    id: 'cedar-creek', short: 'Cedar Creek', title: 'Cedar Creek', date: '1864-10-19', kind: 'battle',
    place: { name: 'Cedar Creek, near Middletown, Virginia', at: [-78.2961, 39.0225], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Early surprised Sheridan’s army at dawn and routed two corps. Sheridan rode back from Winchester, rallied his men, and won the battle that afternoon.',
    facts: [
      'Early’s attack at dawn on October 19, 1864, routed the VIII and XIX Corps.',
      'Sheridan had been away. He arrived from Winchester, rallied his troops, and led a counterattack that won back the field.',
      'The victory broke the Confederate army in the Shenandoah Valley.',
      'Sheridan’s wins in the Valley and Sherman’s in Georgia helped Lincoln win reelection three weeks later.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops engaged', value: 31945, unit: 'men', asOf: '1864-10-19', source: 'cwsac-cedarcreek' },
      { label: 'Confederate troops engaged', value: 15265, unit: 'men', asOf: '1864-10-19', source: 'cwsac-cedarcreek' },
      { label: 'Union casualties', value: 5672, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-10-19', source: 'cwsac-cedarcreek' },
      { label: 'Confederate casualties', value: 2010, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-10-19', source: 'cwsac-cedarcreek' }
    ],
    sources: ['cwsac-cedarcreek'], see: ['opequon', 'election-1864'],
    view: { center: [-78.3, 39.02], zoom: 9.5 }
  },
  {
    id: 'nevada-statehood', short: 'Nevada admitted', title: 'Nevada becomes a state', date: '1864-10-31', kind: 'politics', states: ['NV'],
    place: { name: 'Nevada', at: [-116.9, 39.3], exact: false }, levels: ['country'],
    summary: 'President Lincoln proclaimed Nevada the 36th state, eight days before the 1864 election.',
    facts: [
      'It cast electoral votes in the 1864 election. It had three, but one elector did not vote, so Lincoln got two.'
    ],
    numbers: [{ label: 'Number of the state', value: 36, asOf: '1864-10-31', source: 'nv-statehood' }],
    sources: ['nv-statehood', 'nara-1864'], see: ['election-1864'],
    view: { center: [-112, 39], zoom: 4.3 }
  },
  {
    id: 'election-1864', short: 'Election of 1864', title: 'Lincoln is reelected', date: '1864-11-08', kind: 'politics', colorBy: 'election1864',
    summary: 'Abraham Lincoln beat George B. McClellan, the Democratic candidate, and won a second term. His platform called for ending the war with the Confederacy’s unconditional surrender.',
    facts: [
      'Lincoln won 212 electoral votes to McClellan’s 21. McClellan carried only Delaware, Kentucky, and New Jersey.',
      'Lincoln won about 55 percent of the popular vote. His running mate was Andrew Johnson.',
      'Republicans joined with War Democrats and ran as the National Union Party. Their platform called for ending the war with an unconditional Confederate surrender.',
      'For the first time, many soldiers could vote away from home. More than 70 percent of the military vote went to Lincoln.',
      'The eleven Confederate states did not take part. Nevada and West Virginia did vote.'
    ],
    numbers: [
      { label: 'Lincoln, electoral votes', value: 212, asOf: '1864-11-08', source: 'nara-1864' },
      { label: 'McClellan, electoral votes', value: 21, asOf: '1864-11-08', source: 'nara-1864' },
      { label: 'Lincoln, popular vote', value: 2220846, unit: 'votes (55.1 percent)', asOf: '1864-11-08', source: 'ucsb-1864' },
      { label: 'McClellan, popular vote', value: 1809445, unit: 'votes (44.9 percent)', asOf: '1864-11-08', source: 'ucsb-1864' }
    ],
    sources: ['nara-1864', 'ucsb-1864', 'nps-liho-1864', 'nps-election-1864', 'nps-pete-1864-vote'], see: ['atlanta-falls', 'cedar-creek', 'nevada-statehood'],
    view: { center: [-92, 38.5], zoom: 3.4 }
  },
  {
    id: 'march-to-the-sea', short: 'March to the Sea', title: 'Sherman’s March to the Sea', date: '1864-11-15', end: '1864-12-21', kind: 'military',
    place: { name: 'Georgia, Atlanta to Savannah', at: [-82.7, 32.9], exact: false }, states: ['GA'], levels: ['country', 'region'],
    summary: 'Sherman cut loose from his supply lines and marched about 62,000 men across Georgia to Savannah, destroying railroads and taking food from the countryside as it went.',
    facts: [
      'The army left Atlanta on November 15, 1864, in two wings marching in four parallel columns. George H. Thomas stayed behind to deal with Hood.',
      'Sherman feinted toward Macon and Augusta, then headed for Milledgeville, the state capital. The army left Milledgeville on November 24.',
      'Soldiers tore up railroads and twisted the rails into “Sherman’s neckties.” Foragers called “bummers” ranged five miles or more from the columns.',
      'Growing numbers of enslaved people left to follow the army and greeted the soldiers as liberators. At Ebenezer Creek on December 9, about 650 of them were left stranded when the army took up its bridge. Many drowned or were captured.',
      'The only real battle was at Griswoldville on November 22. Union casualties for the whole march were fewer than 3,000.',
      'Sherman took Savannah on December 21 and offered it to Lincoln as a Christmas gift.'
    ],
    numbers: [
      { label: 'Sherman’s army', value: 62000, about: true, unit: 'men', asOf: '1864-11-15', source: 'abt-march-sea' }
    ],
    sources: ['abt-march-sea'], see: ['atlanta-falls', 'savannah-falls', 'carolinas-campaign'],
    view: { center: [-82.7, 32.9], zoom: 6.6 }
  },
  {
    id: 'franklin', short: 'Franklin', title: 'Battle of Franklin', date: '1864-11-30', kind: 'battle',
    place: { name: 'Franklin, Tennessee', at: [-86.8722, 35.9196], exact: false }, states: ['TN'], levels: ['country', 'region'],
    summary: 'Hood invaded Tennessee and threw his army against John Schofield’s Union troops dug in at Franklin. The attack failed and cost Hood thousands of men and six generals.',
    facts: [
      'After Atlanta fell, Hood moved north to attack Sherman’s supply lines, then turned toward Tennessee. Sherman left George H. Thomas to stop him.',
      'Hood missed a chance to strike Schofield’s retreating army at Spring Hill. Schofield reached Franklin on November 30.',
      'About 4 p.m. Hood attacked straight at the Union works. The main Union line held.',
      'Six Confederate generals were killed or mortally wounded.',
      'Result: Union victory. Hood followed Schofield toward Nashville.'
    ],
    numbers: [
      { label: 'Union casualties', value: 2633, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-11-30', source: 'cwsac-franklin2' },
      { label: 'Confederate casualties', value: 7300, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-11-30', source: 'cwsac-franklin2' }
    ],
    sources: ['cwsac-franklin2', 'cwsac-dalton3'], see: ['nashville'],
    view: { center: [-86.85, 36.0], zoom: 9 }
  },
  {
    id: 'nashville', short: 'Nashville', title: 'Battle of Nashville', date: '1864-12-15', end: '1864-12-16', kind: 'battle',
    place: { name: 'South of Nashville, Tennessee', at: [-86.8, 36.1], exact: false }, states: ['TN'], levels: ['country', 'region'],
    summary: 'George H. Thomas attacked Hood’s army outside Nashville, broke its line, and sent it into retreat.',
    facts: [
      'Hood hoped a drive on Nashville would pull Sherman out of Georgia. It did not.',
      'Thomas struck both of Hood’s flanks on December 15. On December 16, an attack on Overton’s Hill broke Hood’s line.',
      'Union troops chased the retreating Confederates for about ten days. Hood later resigned his command.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 3061, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-12-16', source: 'cwsac-nashville' },
      { label: 'Confederate casualties', value: 6500, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1864-12-16', source: 'cwsac-nashville' }
    ],
    sources: ['cwsac-nashville'], see: ['franklin'],
    view: { center: [-86.8, 36.1], zoom: 9.5 }
  },
  {
    id: 'savannah-falls', short: 'Savannah taken', title: 'Sherman takes Savannah', date: '1864-12-21', kind: 'military',
    place: { name: 'Savannah, Georgia', at: [-81.0998, 32.0809], exact: true }, states: ['GA'], levels: ['region'],
    summary: 'Sherman’s army reached the sea, took Fort McAllister to open a supply line to the Navy, and entered Savannah on December 21, 1864.',
    facts: [
      'Sherman let the Confederate garrison under William Hardee escape from the city.',
      'Destruction stopped almost at once in Savannah. Soldiers paid for what they needed, and supply ships arrived from the North.',
      'Sherman presented the city to Lincoln as a Christmas gift.'
    ],
    sources: ['abt-march-sea'], see: ['march-to-the-sea', 'carolinas-campaign'],
    view: { center: [-81.15, 32.05], zoom: 9 }
  },
  {
    id: 'fort-fisher', short: 'Fort Fisher', title: 'Fort Fisher falls', date: '1865-01-15', kind: 'battle',
    place: { name: 'Fort Fisher, below Wilmington, North Carolina', at: [-77.9196, 33.971], exact: true }, states: ['NC'], levels: ['region'],
    summary: 'A Union army and navy attack captured Fort Fisher, which guarded Wilmington, the South’s last open seaport on the Atlantic coast.',
    facts: [
      'A first attack in December 1864 had failed, and Benjamin Butler was removed from command.',
      'Alfred Terry led the second attack with a force that included a division of U.S. Colored Troops. Nearly 60 Navy ships under David D. Porter supported it.',
      'After a naval bombardment that began January 13, Union troops stormed the fort on January 15, 1865, and the garrison surrendered.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 1059, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-01-15', source: 'cwsac-fortfisher2' },
      { label: 'Confederate casualties', value: 2583, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-01-15', source: 'cwsac-fortfisher2' }
    ],
    sources: ['cwsac-fortfisher2'], see: ['carolinas-campaign'],
    view: { center: [-77.93, 34.05], zoom: 9 }
  },
  {
    id: 'thirteenth-amendment', short: '13th Amendment passes', title: 'The House passes the Thirteenth Amendment', date: '1865-01-31', kind: 'politics',
    place: { name: 'U.S. Capitol, Washington, D.C.', at: [-77.0091, 38.8899], exact: true }, levels: ['country'],
    summary: 'The House of Representatives passed the amendment to end slavery everywhere in the United States, 119 to 56, and sent it to the states.',
    facts: [
      'The Senate had passed the amendment in April 1864. The House passed it on January 31, 1865.',
      'Lincoln approved the resolution sending it to the states on February 1, 1865.',
      'Section 1 begins: “Neither slavery nor involuntary servitude, except as a punishment for crime ...”',
      'Three-fourths of the states had ratified it by December 6, 1865, and it became part of the Constitution.'
    ],
    numbers: [
      { label: 'House vote, yes', value: 119, asOf: '1865-01-31', source: 'nara-13th' },
      { label: 'House vote, no', value: 56, asOf: '1865-01-31', source: 'nara-13th' }
    ],
    sources: ['nara-13th'], see: ['hampton-roads-1865', 'juneteenth'],
    view: { center: [-77.0, 38.9], zoom: 5 }
  },
  {
    id: 'hampton-roads-1865', short: 'Hampton Roads talks', title: 'The Hampton Roads Peace Conference', date: '1865-02-03', kind: 'politics',
    place: { name: 'Aboard the River Queen, Hampton Roads, near Fort Monroe', at: [-76.3, 36.995], exact: false }, states: ['VA'], levels: ['country'],
    summary: 'Lincoln and Secretary of State William Seward met three Confederate officials on a steamboat for about four hours. No peace came of it.',
    facts: [
      'The Confederates were Vice President Alexander Stephens, Assistant Secretary of War John Campbell, and Senator Robert Hunter of Virginia.',
      'Lincoln would not bend on two points: the Confederate armies had to lay down their arms, and the Confederate states had to rejoin the Union.',
      'Lincoln offered to discuss paying $400 million for freeing enslaved people (compensated emancipation): half if the fighting stopped by April 1 and half if the states ratified the Thirteenth Amendment by July 1.',
      'The Confederates would not accept reunion, and Lincoln told Congress the meeting “ended without result.”'
    ],
    sources: ['nps-hampton-roads'], see: ['thirteenth-amendment'],
    view: { center: [-76.5, 37.2], zoom: 6.5 }
  },
  {
    id: 'carolinas-campaign', short: 'Carolinas Campaign', title: 'Sherman’s Carolinas Campaign', date: '1865-02-01', end: '1865-04-26', kind: 'military',
    place: { name: 'South Carolina and North Carolina', at: [-80.0, 34.6], exact: false }, states: ['SC', 'NC'], levels: ['country', 'region'],
    summary: 'Sherman’s armies marched north from Savannah through South Carolina and into North Carolina. Destruction in South Carolina was worse than in Georgia, and less in North Carolina.',
    facts: [
      'Sherman moved into South Carolina on February 1, 1865, with about 60,000 men.',
      'He took Columbia, the state capital, on February 17. That forced the Confederates to leave Charleston.',
      'He occupied Fayetteville, North Carolina, on March 11 and destroyed its arsenal.',
      'Joseph E. Johnston gathered a small army to stop him. They fought at Averasboro on March 16 and at Bentonville on March 19 to 21.',
      'At Goldsboro, Sherman joined John Schofield’s troops, raising his force to nearly 85,000 men.'
    ],
    numbers: [
      { label: 'Sherman’s armies at the start', value: 60000, about: true, unit: 'men', asOf: '1865-02-01', source: 'abt-carolinas' },
      { label: 'After Schofield joined', value: 85000, about: true, unit: 'men', asOf: '1865-03-20', source: 'abt-carolinas' }
    ],
    sources: ['abt-carolinas', 'abt-march-sea'], see: ['savannah-falls', 'bentonville', 'bennett-place'],
    view: { center: [-79.8, 34.4], zoom: 6.5 }
  },
  {
    id: 'waynesboro', short: 'Waynesboro', title: 'Waynesboro: the end of Early’s army', date: '1865-03-02', kind: 'battle',
    place: { name: 'Waynesboro, Virginia', at: [-78.8895, 38.0685], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Sheridan’s cavalry scattered what was left of Jubal Early’s army in the Shenandoah Valley. Sheridan then rode east to join Grant.',
    facts: [
      'Sheridan rode up the Valley from Winchester on February 27 with two cavalry divisions.',
      'More than 1,500 Confederates surrendered at Waynesboro. Early and a few of his staff got away.',
      'Sheridan destroyed James River Canal locks and joined the Army of the Potomac near Petersburg on March 26.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union troops engaged', value: 2500, unit: 'men', asOf: '1865-03-02', source: 'cwsac-waynesboro' },
      { label: 'Confederate troops engaged', value: 1600, unit: 'men', asOf: '1865-03-02', source: 'cwsac-waynesboro' }
    ],
    sources: ['cwsac-waynesboro'], see: ['cedar-creek', 'five-forks'],
    view: { center: [-78.6, 38.3], zoom: 8 }
  },
  {
    id: 'freedmens-bureau', short: 'Freedmen’s Bureau', title: 'Congress creates the Freedmen’s Bureau', date: '1865-03-03', kind: 'politics',
    place: { name: 'U.S. Capitol, Washington, D.C.', at: [-77.0091, 38.8899], exact: true }, levels: ['country'],
    summary: 'Congress set up the Bureau of Refugees, Freedmen, and Abandoned Lands in the War Department to help formerly enslaved people make the move to freedom.',
    facts: [
      'The Bureau gave out food and clothing and ran hospitals and refugee camps.',
      'It oversaw work contracts between planters and freed people and helped make legal the marriages formed during slavery.',
      'It helped charity groups start schools for freed people.',
      'Oliver O. Howard, a Union general, was named its head in May 1865. Most of its work was done between June 1865 and December 1868. It was closed in 1872.'
    ],
    sources: ['nara-freedmens-bureau'], see: ['thirteenth-amendment', 'second-inaugural'],
    view: { center: [-77.0, 38.9], zoom: 5 }
  },
  {
    id: 'second-inaugural', short: 'Second inaugural', title: 'Lincoln’s Second Inaugural Address', date: '1865-03-04', kind: 'politics',
    place: { name: 'Washington, D.C.', at: [-77.0091, 38.8899], exact: false }, levels: ['country'],
    summary: 'Taking the oath for his second term, Lincoln named slavery as the cause of the war and asked the nation to heal “with malice toward none, with charity for all.”',
    facts: [
      'He said slavery was the cause of the war and suggested the war might be a judgment from God.',
      'He asked Americans to “bind up the nation’s wounds” and to care for soldiers, widows, and orphans.',
      'He gave the speech 41 days before he was killed.',
      'It is carved on the north wall inside the Lincoln Memorial, across from the Gettysburg Address.'
    ],
    sources: ['nps-second-inaugural'], see: ['freedmens-bureau', 'lincoln-assassinated'],
    view: { center: [-77.0, 38.9], zoom: 5 }
  },
  {
    id: 'bentonville', short: 'Bentonville', title: 'Battle of Bentonville', date: '1865-03-19', end: '1865-03-21', kind: 'battle',
    place: { name: 'Bentonville, North Carolina', at: [-78.32, 35.3], exact: false }, states: ['NC'], levels: ['region'],
    summary: 'Joseph E. Johnston attacked one wing of Sherman’s army in a last attempt to stop his march. The attack failed, and Johnston retreated.',
    facts: [
      'Johnston’s army was put together from four commands, including what was left of the Army of Tennessee. It had only about 16,000 infantry and 4,000 cavalry.',
      'On March 19, Johnston struck Henry Slocum’s wing and broke part of the Union line, but five attacks could not drive the Union troops away.',
      'Sherman’s other wing arrived on March 20. Johnston retreated across the bridge at Bentonville on the night of March 21.',
      'Sources differ slightly on casualties: about 4,133 in all (Civil War Sites Advisory Commission) or roughly 4,500 (American Battlefield Trust).',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 1527, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-03-21', source: 'cwsac-bentonville' },
      { label: 'Confederate casualties', value: 2606, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-03-21', source: 'cwsac-bentonville' }
    ],
    sources: ['cwsac-bentonville', 'abt-bentonville', 'abt-carolinas'], see: ['carolinas-campaign', 'bennett-place'],
    view: { center: [-78.4, 35.3], zoom: 9 }
  },
  {
    id: 'fort-stedman', short: 'Fort Stedman', title: 'Fort Stedman', date: '1865-03-25', kind: 'battle',
    place: { name: 'Fort Stedman, east of Petersburg', at: [-77.36, 37.235], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Lee attacked a Union fort east of Petersburg, hoping to make Grant pull troops from the west end of the lines. The attack failed.',
    facts: [
      'Lee’s army was badly hurt and went back into its trenches.',
      'Within a week, Union attacks to the west would break Lee’s lines.'
    ],
    sources: ['abt-petersburg-10'], see: ['five-forks', 'petersburg-breakthrough'],
    view: { center: [-77.4, 37.2], zoom: 9.5 }
  },
  {
    id: 'five-forks', short: 'Five Forks', title: 'Five Forks', date: '1865-04-01', kind: 'battle',
    place: { name: 'Five Forks, southwest of Petersburg', at: [-77.6286, 37.1404], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Sheridan’s cavalry and the V Corps overran the Confederates guarding the crossroads at Five Forks, threatening Lee’s last supply railroad.',
    facts: [
      'Lee had ordered George Pickett to hold the crossroads “at all hazard.”',
      'While Sheridan’s cavalry held the Confederates in place, the V Corps struck their left flank and took many prisoners.',
      'The loss threatened the South Side Railroad, Lee’s last supply line.',
      'The next morning, Lee told Jefferson Davis that Petersburg and Richmond had to be given up.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 830, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-01', source: 'cwsac-fiveforks' },
      { label: 'Confederate casualties', value: 3000, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-01', source: 'cwsac-fiveforks' }
    ],
    sources: ['cwsac-fiveforks'], see: ['petersburg-breakthrough'],
    view: { center: [-77.55, 37.18], zoom: 9.3 }
  },
  {
    id: 'petersburg-breakthrough', short: 'Petersburg falls', title: 'The Breakthrough at Petersburg', date: '1865-04-02', kind: 'battle',
    place: { name: 'Petersburg lines, southwest of the city', at: [-77.47, 37.19], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'Grant attacked all along the Petersburg lines. The VI Corps broke through at dawn, and that night Lee pulled out of both Petersburg and Richmond.',
    facts: [
      'The II, IX, VI, and XXIV Corps attacked on April 2, 1865.',
      'Confederate Lt. Gen. A. P. Hill was killed.',
      'A small Confederate force held Fort Gregg long enough to keep Union troops out of the city that night.',
      'After dark, Lee ordered Petersburg and Richmond evacuated. Union troops entered Petersburg on April 3.',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 3894, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-02', source: 'cwsac-petersburg3' },
      { label: 'Confederate casualties', value: 4852, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-02', source: 'cwsac-petersburg3' }
    ],
    sources: ['cwsac-petersburg3', 'abt-petersburg-10'], see: ['five-forks', 'richmond-falls'],
    view: { center: [-77.42, 37.25], zoom: 9.2 }
  },
  {
    id: 'richmond-falls', short: 'Richmond falls', title: 'Richmond falls', date: '1865-04-03', end: '1865-04-04', kind: 'military',
    place: { name: 'Richmond, Virginia', at: [-77.4337, 37.5387], exact: false }, states: ['VA'], levels: ['country', 'region'],
    summary: 'The Confederate government fled Richmond, fires swept the business district, and Union troops took the Confederate capital.',
    facts: [
      'Jefferson Davis got Lee’s warning in church on April 2 and left by train for Danville that night.',
      'Confederates burned supplies as they left, and the fires spread. All or part of more than 800 buildings were destroyed.',
      'Union troops entered on April 3 and raised the U.S. flag over the Capitol. Black soldiers of the XXV Corps were among the first to enter.',
      'On April 4, Lincoln walked through the city with his son Tad. Freed people crowded around to greet him.'
    ],
    sources: ['abt-richmond-flames', 'nps-rich-lincoln', 'ev-army-james'], see: ['petersburg-breakthrough', 'sailors-creek'],
    view: { center: [-77.43, 37.54], zoom: 10 }
  },
  {
    id: 'sailors-creek', short: 'Sailor’s Creek', title: 'Sailor’s Creek', date: '1865-04-06', kind: 'battle',
    place: { name: 'Sailor’s Creek, Virginia', at: [-78.237, 37.296], exact: false }, states: ['VA'], levels: ['region'],
    summary: 'Union cavalry and infantry cut off nearly a fourth of Lee’s retreating army. Most of those men surrendered.',
    facts: [
      'Sheridan’s cavalry and parts of the II and VI Corps did the cutting off.',
      'Several Confederate generals were captured, including Richard S. Ewell and Lee’s son Custis Lee.',
      'Seeing survivors streaming along the road, Lee said: “My God, has the army dissolved?”',
      'Result: Union victory.'
    ],
    numbers: [
      { label: 'Union casualties', value: 1148, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-06', source: 'cwsac-sailorscreek' },
      { label: 'Confederate casualties', value: 7700, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-06', source: 'cwsac-sailorscreek' }
    ],
    sources: ['cwsac-sailorscreek'], see: ['richmond-falls', 'appomattox-station'],
    view: { center: [-78.5, 37.33], zoom: 8.6 }
  },
  {
    id: 'appomattox-station', short: 'Appomattox Station', title: 'Appomattox Station', date: '1865-04-08', kind: 'battle',
    place: { name: 'Appomattox Station, on the South Side Railroad', at: [-78.8273, 37.3535], exact: false }, states: ['VA'], levels: ['region', 'closeup'],
    summary: 'Union cavalry under George Custer captured the supply trains waiting for Lee’s army and then Lee’s reserve artillery, blocking the road west.',
    facts: [
      'Lee hoped to reach supply trains waiting at Appomattox Station.',
      'Custer’s cavalry arrived first, shortly after 4 p.m., and took the trains.',
      'They then attacked the camp of Lee’s reserve artillery under Reuben Lindsay Walker, about 100 cannon, and scattered it by 8 or 9 p.m.',
      'Overnight, Union infantry from three corps came up behind the cavalry.'
    ],
    sources: ['nps-apco-final', 'abt-appomattox-battles'], see: ['sailors-creek', 'appomattox-court-house'],
    view: { center: [-78.81, 37.366], zoom: 12.6 }
  },
  {
    id: 'appomattox-court-house', short: 'Last attack', title: 'Battle of Appomattox Court House', date: '1865-04-09', kind: 'battle',
    place: { name: 'Ridge on the Stage Road, west of Appomattox Court House', at: [-78.8065, 37.3765], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'At dawn on April 9, Lee’s last attack tried to break through the Union cavalry west of the village. Then Union infantry came up, and Lee’s army was surrounded.',
    facts: [
      'John B. Gordon’s corps, Fitzhugh Lee’s cavalry, and artillery, about 9,000 men, formed in the fields west of the village in the fog.',
      'They pushed back Union cavalry and captured two guns on a ridge about three-quarters of a mile west of the village.',
      'Then nearly 25,000 Union infantry arrived after a march of more than 30 miles: Edward Ord’s Army of the James, with about 5,000 U.S. Colored Troops, and Charles Griffin’s V Corps.',
      'Union infantry also pressed Lee’s rear guard from the east. Gordon sent word that his corps had been “fought to a frazzle.”',
      'White flags went out between 10 and 11 a.m.',
      'Sources differ on the details. The attack started before 8 a.m. (National Park Service battle page), about 7:50 a.m. (American Battlefield Trust), or at 9 a.m. (another National Park Service page). Losses for April 8 and 9 together are given as about 500 killed and wounded, or fewer than 1,000.'
    ],
    numbers: [
      { label: 'Confederate attackers', value: 9000, about: true, unit: 'men (infantry, cavalry, and artillery)', asOf: '1865-04-09', source: 'nps-apco-battle' },
      { label: 'Union infantry arriving', value: 25000, about: true, unit: 'men', asOf: '1865-04-09', source: 'nps-apco-battle' },
      { label: 'Union casualties', value: 164, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-09', source: 'cwsac-appomattox' },
      { label: 'Confederate casualties', value: 500, about: true, unit: 'killed, wounded, captured, and missing (estimate)', asOf: '1865-04-09', source: 'cwsac-appomattox' }
    ],
    sources: ['nps-apco-battle', 'nps-apco-final', 'abt-appomattox-battles', 'cwsac-appomattox'], see: ['appomattox-station', 'lee-surrenders'],
    view: { center: [-78.8, 37.375], zoom: 13 }
  },
  {
    id: 'lee-surrenders', short: 'Lee surrenders', title: 'Lee surrenders at Appomattox Court House', date: '1865-04-09', kind: 'military',
    place: { name: 'McLean House, Appomattox Court House, Virginia', at: [-78.7971, 37.377], exact: true }, states: ['VA'], levels: ['country', 'region', 'closeup'],
    summary: 'Robert E. Lee surrendered the Army of Northern Virginia to Ulysses S. Grant in Wilmer McLean’s parlor. Grant’s terms let the Confederate soldiers go home on parole.',
    facts: [
      'Lee arrived at the McLean House about 1 p.m. Grant came about half an hour later. The meeting ended with a handshake by 3 p.m.',
      'Terms: officers and men signed paroles promising not to fight again, then could go home “not to be disturbed by United States authority” as long as they kept their parole and obeyed the laws.',
      'Weapons, cannon, and public property were turned over. Officers kept their side arms, horses, and baggage. Enlisted men in the cavalry and artillery could also keep their horses and mules.',
      'Grant sent 25,000 rations to Lee’s hungry soldiers.',
      'Lt. Col. Ely S. Parker, a Seneca officer on Grant’s staff, wrote out the final copy of the terms.',
      'Lee had about 33,000 men left. Paroles were later printed for 28,231 officers and men. Other Confederate armies surrendered over the next weeks.'
    ],
    numbers: [
      { label: 'Lee’s army left', value: 33000, about: true, unit: 'men', asOf: '1865-04-09', source: 'nps-apco-battle' },
      { label: 'Officers and men paroled', value: 28231, unit: 'men', asOf: '1865-04-12', source: 'nps-apco-paroles' },
      { label: 'Rations Grant sent', value: 25000, unit: 'rations', asOf: '1865-04-09', source: 'nps-apco-meeting' }
    ],
    sources: ['nps-apco-meeting', 'nps-apco-terms', 'nps-apco-paroles', 'nps-apco-battle', 'abt-appomattox-10'], see: ['appomattox-court-house', 'stacking-arms', 'bennett-place'],
    view: { center: [-78.8, 37.373], zoom: 12.8 }
  },
  {
    id: 'stacking-arms', short: 'Stacking of arms', title: 'The stacking of arms', date: '1865-04-12', kind: 'military',
    place: { name: 'Stage Road in the village of Appomattox Court House', at: [-78.7955, 37.378], exact: false }, states: ['VA'], levels: ['closeup'],
    summary: 'Nearly 22,000 Confederate infantry marched into the village and stacked their rifles in front of Union troops, who saluted them.',
    facts: [
      'The surrender took three days. The cavalry turned in its weapons on April 10, and the infantry on April 12.',
      'Brig. Gen. Joshua Chamberlain was in charge of the Union troops lining the road. John B. Gordon led the first Confederates in.',
      'Chamberlain’s men saluted them. He recalled, “we received them with the honors due to troops, at the shoulder and in silence.”',
      'Paroles were printed on a small press in the Clover Hill Tavern on April 10 and 11 so each man had proof he was a paroled prisoner.'
    ],
    numbers: [{ label: 'Confederate infantry', value: 22000, about: true, unit: 'men', asOf: '1865-04-12', source: 'nps-apco-salute' }],
    sources: ['nps-apco-salute', 'abt-appomattox-10', 'nps-apco-paroles'], see: ['lee-surrenders'],
    view: { center: [-78.796, 37.377], zoom: 13.4 }
  },
  {
    id: 'lincoln-assassinated', short: 'Lincoln killed', title: 'Lincoln is assassinated', date: '1865-04-14', end: '1865-04-15', kind: 'politics',
    place: { name: 'Ford’s Theatre, Washington, D.C.', at: [-77.0257, 38.8967], exact: true }, levels: ['country', 'region'],
    summary: 'Five days after Lee’s surrender, John Wilkes Booth, an actor who supported the Confederacy, shot President Lincoln at Ford’s Theatre. Lincoln died the next morning.',
    facts: [
      'Booth fired a .44 Derringer pistol at about 10:15 p.m. on April 14, 1865, during the play Our American Cousin.',
      'Lincoln was carried across the street to the Petersen boarding house and died there at 7:22 a.m. on April 15.',
      'Vice President Andrew Johnson took the oath of office the same day.'
    ],
    sources: ['nps-foth-faq', 'nara-1864'], see: ['lee-surrenders', 'second-inaugural'],
    view: { center: [-77.03, 38.9], zoom: 11 }
  },
  {
    id: 'bennett-place', short: 'Bennett Place', title: 'Johnston surrenders at Bennett Place', date: '1865-04-18', end: '1865-04-26', kind: 'military',
    place: { name: 'Bennett Place, near Durham Station, North Carolina', at: [-78.952, 36.0137], exact: true }, states: ['NC'], levels: ['country', 'region'],
    summary: 'Joseph E. Johnston surrendered to Sherman at the Bennett farmhouse, the largest surrender of the war.',
    facts: [
      'Johnston and Sherman signed an armistice at the Bennett House on April 18.',
      'Johnston formally surrendered on April 26, 1865.',
      'The surrender covered about 90,000 Confederate troops in the Carolinas, Georgia, and Florida.',
      'The last major Confederate force surrendered on June 2, 1865.'
    ],
    numbers: [{ label: 'Confederate troops surrendered', value: 90000, about: true, unit: 'men', asOf: '1865-04-26', source: 'abt-carolinas' }],
    sources: ['cwsac-bentonville', 'abt-carolinas', 'abt-appomattox-10'], see: ['bentonville', 'lee-surrenders', 'juneteenth'],
    view: { center: [-78.9, 35.9], zoom: 8.5 }
  },
  {
    id: 'juneteenth', short: 'Juneteenth', title: 'Juneteenth: freedom announced in Texas', date: '1865-06-19', kind: 'politics',
    place: { name: 'Galveston, Texas', at: [-94.7977, 29.3013], exact: true }, states: ['TX'], levels: ['country', 'region'],
    summary: 'Union Gen. Gordon Granger issued General Order No. 3 at Galveston, telling the people of Texas that all enslaved people were free.',
    facts: [
      'Granger’s troops reached Galveston the day before.',
      'The order said that “all slaves are free” and promised “absolute equality of personal rights and rights of property between former masters and slaves.”',
      'It came about two and a half years after the Emancipation Proclamation.',
      'The day became known as Juneteenth. It became a national holiday on June 17, 2021.'
    ],
    sources: ['nara-juneteenth'], see: ['thirteenth-amendment', 'bennett-place'],
    view: { center: [-94.9, 29.4], zoom: 8 }
  }
);

CW.units.push(
  {
    id: 'us-potomac', name: 'Army of the Potomac', short: 'Potomac', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'The main Union army in the East. From May 1864 Grant traveled with it and directed its campaigns, while Meade kept command.',
    from: '1864-05-04', to: '1865-04-09',
    strength: [
      { label: 'Grant’s force at the Wilderness, including Burnside’s separate IX Corps', value: 120000, about: true, unit: 'men', asOf: '1864-05-04', source: 'nps-frsp-wilderness' },
      { label: 'Union troops at Cold Harbor', value: 108000, about: true, unit: 'men', asOf: '1864-06-01', source: 'cwsac-coldharbor' }
    ],
    commanders: [{ from: '1864-05-04', name: 'George G. Meade', source: 'nps-apco-oob' }],
    track: [
      { date: '1864-05-04', place: 'Germanna Ford on the Rapidan River', at: [-77.7856, 38.372], exact: false, source: 'nps-frsp-wilderness' },
      { date: '1864-05-05', place: 'The Wilderness', at: [-77.72, 38.31], exact: false, source: 'cwsac-wilderness' },
      { date: '1864-05-07', place: 'The Wilderness', at: [-77.72, 38.31], exact: false, source: 'nps-frsp-wilderness' },
      { date: '1864-05-08', place: 'Spotsylvania Court House', at: [-77.58, 38.225], exact: false, source: 'cwsac-spotsylvania' },
      { date: '1864-05-21', place: 'Spotsylvania Court House', at: [-77.58, 38.225], exact: false, source: 'cwsac-spotsylvania' },
      { date: '1864-05-23', place: 'North Anna River', at: [-77.44, 37.91], exact: false, source: 'abt-overland' },
      { date: '1864-05-26', place: 'North Anna River', at: [-77.44, 37.91], exact: false, source: 'abt-overland' },
      { date: '1864-06-01', place: 'Cold Harbor', at: [-77.29, 37.6], exact: false, source: 'abt-overland' },
      { date: '1864-06-12', place: 'Cold Harbor', at: [-77.29, 37.6], exact: false, source: 'abt-overland' },
      { date: '1864-06-18', place: 'Lines east of Petersburg', at: [-77.36, 37.22], exact: false, source: 'cwsac-petersburg2' },
      { date: '1864-07-30', place: 'Lines east of Petersburg', at: [-77.36, 37.22], exact: false, source: 'cwsac-crater' },
      { date: '1865-04-02', place: 'Lines around Petersburg', at: [-77.43, 37.2], exact: false, source: 'cwsac-petersburg3' },
      { date: '1865-04-06', place: 'Sailor’s Creek', at: [-78.22, 37.3], exact: false, source: 'cwsac-sailorscreek' },
      { date: '1865-04-09', place: 'Around Appomattox Court House (V Corps to the south, II and VI Corps to the east)', at: [-78.775, 37.385], exact: false, source: 'abt-appomattox-battles' }
    ],
    note: 'Meade had already commanded this army before 1864. Grant was general-in-chief and traveled with it, so the army is often called Grant’s.',
    sources: ['nps-frsp-wilderness', 'abt-overland', 'nps-pete-grant', 'nps-apco-oob']
  },
  {
    id: 'cs-northern-virginia', name: 'Army of Northern Virginia', short: 'N. Virginia', side: 'CS', level: 'army', levels: ['country', 'region'],
    from: '1864-05-05', to: '1865-04-12',
    strength: [
      { label: 'At the Wilderness', value: 61025, unit: 'men engaged', asOf: '1864-05-05', source: 'cwsac-wilderness' },
      { label: 'At Petersburg, facing more than 100,000 Union troops', value: 60000, about: true, unit: 'men', asOf: '1865-03-25', source: 'abt-appomattox-10' },
      { label: 'Left at Appomattox', value: 33000, about: true, unit: 'men', asOf: '1865-04-09', source: 'nps-apco-battle' },
      { label: 'Paroled at Appomattox', value: 28231, unit: 'officers and men', asOf: '1865-04-12', source: 'nps-apco-paroles' }
    ],
    commanders: [{ from: '1864-05-05', name: 'Robert E. Lee', source: 'cwsac-wilderness' }],
    track: [
      { date: '1864-05-05', place: 'The Wilderness', at: [-77.75, 38.3], exact: false, source: 'cwsac-wilderness' },
      { date: '1864-05-07', place: 'The Wilderness', at: [-77.75, 38.3], exact: false, source: 'cwsac-wilderness' },
      { date: '1864-05-08', place: 'Spotsylvania Court House', at: [-77.6, 38.21], exact: false, source: 'cwsac-spotsylvania' },
      { date: '1864-05-21', place: 'Spotsylvania Court House', at: [-77.6, 38.21], exact: false, source: 'cwsac-spotsylvania' },
      { date: '1864-05-23', place: 'North Anna River', at: [-77.47, 37.89], exact: false, source: 'abt-overland' },
      { date: '1864-05-26', place: 'North Anna River', at: [-77.47, 37.89], exact: false, source: 'abt-overland' },
      { date: '1864-06-01', place: 'Cold Harbor', at: [-77.3, 37.58], exact: false, source: 'abt-overland' },
      { date: '1864-06-12', place: 'Cold Harbor', at: [-77.3, 37.58], exact: false, source: 'abt-overland' },
      { date: '1864-06-18', place: 'Petersburg lines', at: [-77.39, 37.215], exact: false, source: 'cwsac-petersburg2' },
      { date: '1864-07-30', place: 'Petersburg lines', at: [-77.39, 37.215], exact: false, source: 'cwsac-crater' },
      { date: '1865-03-25', place: 'Petersburg lines', at: [-77.39, 37.215], exact: false, source: 'abt-petersburg-10' },
      { date: '1865-04-02', place: 'Petersburg (evacuated that night)', at: [-77.40, 37.225], exact: false, source: 'cwsac-petersburg3' },
      { date: '1865-04-06', place: 'Sailor’s Creek', at: [-78.24, 37.295], exact: false, source: 'cwsac-sailorscreek' },
      { date: '1865-04-08', place: 'Camp about a mile northeast of Appomattox Court House', at: [-78.783, 37.387], exact: false, source: 'nps-apco-final' },
      { date: '1865-04-09', place: 'Appomattox Court House (surrendered)', at: [-78.796, 37.3775], exact: false, source: 'nps-apco-meeting' },
      { date: '1865-04-12', place: 'Appomattox Court House (stacking of arms)', at: [-78.796, 37.3775], exact: false, source: 'nps-apco-salute' }
    ],
    note: 'Lee commanded this army through the whole war after 1862. In April 1865 it retreated west from Petersburg and was surrounded at Appomattox Court House.',
    sources: ['cwsac-wilderness', 'abt-overland', 'abt-petersburg-10', 'nps-apco-battle']
  },
  {
    id: 'us-james', name: 'Army of the James', short: 'James', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'Formed in April 1864. In December 1864 the white troops of its X and XVIII Corps were put in the new XXIV Corps and its Black troops in the new XXV Corps.',
    commander: 'Benjamin F. Butler, then Edward O. C. Ord (from January 1865)',
    from: '1864-05-06', to: '1865-04-09',
    strength: [{ label: 'Butler’s army at Bermuda Hundred', value: 30000, about: true, unit: 'men', asOf: '1864-05-12', source: 'cwsac-proctorscreek' }],
    commanders: [
      { from: '1864-04-02', name: 'Benjamin F. Butler', source: 'ev-army-james' },
      { from: '1865-01-08', name: 'Edward O. C. Ord', source: 'ev-army-james' }
    ],
    track: [
      { date: '1864-05-06', place: 'Bermuda Hundred', at: [-77.27, 37.33], exact: false, source: 'ev-army-james' },
      { date: '1864-05-16', place: 'Drewry’s Bluff', at: [-77.42, 37.415], exact: false, source: 'cwsac-proctorscreek' },
      { date: '1864-05-17', place: 'Bermuda Hundred lines', at: [-77.3, 37.33], exact: false, source: 'ev-army-james' },
      { date: '1864-06-15', place: 'Attacking Petersburg from the northeast', at: [-77.37, 37.245], exact: false, source: 'cwsac-petersburg2' },
      { date: '1865-04-02', place: 'Petersburg lines', at: [-77.45, 37.2], exact: false, source: 'cwsac-petersburg3' },
      { date: '1865-04-09', place: 'Blocking the roads west and south of Appomattox Court House', at: [-78.812, 37.37], exact: false, source: 'nps-apco-battle' }
    ],
    note: 'Black soldiers of the XXV Corps were among the first Union troops to enter Richmond on April 3, 1865. Ord’s army helped block Lee’s escape at Appomattox on April 9. Encyclopedia Virginia dates the landing at Bermuda Hundred May 6; some accounts give May 5.',
    sources: ['ev-army-james', 'abt-ord', 'cwsac-proctorscreek', 'nps-apco-battle']
  },
  {
    id: 'us-shenandoah', name: 'Army of the Shenandoah', short: 'Shenandoah', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'Formed in August 1864 from the VI Corps, the XIX Corps, the VIII Corps (Army of West Virginia), and three cavalry divisions. In 1865 the map follows Sheridan and his cavalry.',
    commander: 'Philip H. Sheridan',
    from: '1864-08-10', to: '1865-04-09',
    strength: [
      { label: 'In the field once all units joined (just under this number)', value: 40000, about: true, unit: 'men', asOf: '1864-08-10', source: 'nps-sheridan-command' },
      { label: 'At Third Winchester', value: 39240, unit: 'men engaged', asOf: '1864-09-19', source: 'cwsac-opequon' },
      { label: 'At Cedar Creek', value: 31945, unit: 'men engaged', asOf: '1864-10-19', source: 'cwsac-cedarcreek' },
      { label: 'Two cavalry divisions at Waynesboro', value: 2500, unit: 'men engaged', asOf: '1865-03-02', source: 'cwsac-waynesboro' }
    ],
    commanders: [{ from: '1864-08-10', name: 'Philip H. Sheridan', source: 'nps-sheridan-command' }],
    track: [
      { date: '1864-08-10', place: 'Harpers Ferry (starting south)', at: [-77.7389, 39.3254], exact: false, source: 'nps-sheridan-command' },
      { date: '1864-09-03', place: 'Berryville', at: [-77.9822, 39.1515], exact: false, source: 'cwsac-berryville' },
      { date: '1864-09-19', place: 'Winchester (Third Winchester)', at: [-78.12, 39.185], exact: false, source: 'cwsac-opequon' },
      { date: '1864-09-22', place: 'Fisher’s Hill', at: [-78.395, 38.985], exact: false, source: 'cwsac-fishershill' },
      { date: '1864-10-19', place: 'Cedar Creek', at: [-78.29, 39.02], exact: false, source: 'cwsac-cedarcreek' },
      { date: '1865-02-27', place: 'Winchester (cavalry riding south)', at: [-78.1633, 39.1857], exact: false, source: 'cwsac-waynesboro' },
      { date: '1865-03-02', place: 'Waynesboro', at: [-78.8895, 38.0685], exact: false, source: 'cwsac-waynesboro' },
      { date: '1865-03-26', place: 'Joins Grant near Petersburg', at: [-77.42, 37.17], exact: false, source: 'cwsac-waynesboro' },
      { date: '1865-04-01', place: 'Five Forks', at: [-77.6286, 37.1404], exact: false, source: 'cwsac-fiveforks' },
      { date: '1865-04-06', place: 'Sailor’s Creek', at: [-78.23, 37.29], exact: false, source: 'cwsac-sailorscreek' },
      { date: '1865-04-08', place: 'Appomattox Station', at: [-78.8273, 37.3535], exact: false, source: 'abt-appomattox-battles' },
      { date: '1865-04-09', place: 'West of Appomattox Court House', at: [-78.81, 37.374], exact: false, source: 'abt-appomattox-battles' }
    ],
    note: 'Sheridan took command in August 1864. The sources give only the month, so the map starts the army on August 10, when it began moving south. Between Cedar Creek and February 1865 the map draws a straight line, which is only an estimate.',
    sources: ['nps-sheridan-command', 'nps-sheridan-valley', 'cwsac-waynesboro', 'nps-apco-oob']
  },
  {
    id: 'cs-valley', name: 'Army of the Valley (Early)', short: 'Valley', side: 'CS', level: 'army', levels: ['country', 'region'],
    made: 'Confederate troops sent to the Shenandoah Valley in 1864 under Jubal A. Early.',
    commander: 'Jubal A. Early',
    from: '1864-07-05', to: '1865-03-02',
    strength: [
      { label: 'In August 1864', value: 15000, about: true, unit: 'men', asOf: '1864-08-10', source: 'nps-sheridan-valley' },
      { label: 'At Third Winchester', value: 15200, unit: 'men engaged', asOf: '1864-09-19', source: 'cwsac-opequon' },
      { label: 'At Fisher’s Hill', value: 9500, unit: 'men engaged', asOf: '1864-09-22', source: 'cwsac-fishershill' },
      { label: 'At Cedar Creek', value: 15265, unit: 'men engaged', asOf: '1864-10-19', source: 'cwsac-cedarcreek' },
      { label: 'At Waynesboro', value: 1600, unit: 'men engaged', asOf: '1865-03-02', source: 'cwsac-waynesboro' }
    ],
    commanders: [{ from: '1864-07-05', name: 'Jubal A. Early', source: 'cwsac-monocacy' }],
    track: [
      { date: '1864-07-05', place: 'Crossing the Potomac at Shepherdstown', at: [-77.8047, 39.4301], exact: false, source: 'cwsac-monocacy' },
      { date: '1864-07-09', place: 'Monocacy River', at: [-77.40, 39.375], exact: false, source: 'cwsac-monocacy' },
      { date: '1864-07-11', place: 'Outskirts of Washington near Silver Spring', at: [-77.03, 38.98], exact: false, source: 'cwsac-fortstevens' },
      { date: '1864-07-12', place: 'Outskirts of Washington near Silver Spring', at: [-77.03, 38.98], exact: false, source: 'cwsac-fortstevens' },
      { date: '1864-09-04', place: 'Near Berryville', at: [-78.0, 39.14], exact: false, source: 'cwsac-berryville' },
      { date: '1864-09-19', place: 'Winchester (Third Winchester)', at: [-78.15, 39.185], exact: false, source: 'cwsac-opequon' },
      { date: '1864-09-22', place: 'Fisher’s Hill', at: [-78.41, 38.98], exact: false, source: 'cwsac-fishershill' },
      { date: '1864-10-19', place: 'Cedar Creek', at: [-78.3, 39.03], exact: false, source: 'cwsac-cedarcreek' },
      { date: '1865-03-02', place: 'Waynesboro (scattered)', at: [-78.8895, 38.0685], exact: false, source: 'cwsac-waynesboro' }
    ],
    note: 'Early led this force from July 1864 until it was broken at Waynesboro in March 1865. Between Cedar Creek and Waynesboro the line on the map is only an estimate.',
    sources: ['cwsac-monocacy', 'cwsac-fortstevens', 'nps-sheridan-valley', 'cwsac-cedarcreek', 'cwsac-waynesboro']
  },
  {
    id: 'us-cumberland', name: 'Army of the Cumberland', short: 'Cumberland', side: 'US', level: 'army', levels: ['country', 'region'],
    from: '1864-05-01', to: '1864-12-16',
    commanders: [{ from: '1864-05-01', name: 'George H. Thomas', source: 'abt-atlanta-campaign' }],
    track: [
      { date: '1864-05-01', place: 'Around Chattanooga (early May)', at: [-85.2, 34.95], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-05-14', place: 'Resaca', at: [-84.93, 34.59], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-05-25', place: 'New Hope Church', at: [-84.79, 33.965], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-06-27', place: 'Kennesaw Mountain', at: [-84.57, 33.97], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-07-20', place: 'Peachtree Creek, north of Atlanta', at: [-84.4, 33.82], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-09-02', place: 'Atlanta', at: [-84.39, 33.755], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-12-15', place: 'Nashville', at: [-86.79, 36.13], exact: false, source: 'cwsac-nashville' },
      { date: '1864-12-16', place: 'Nashville', at: [-86.79, 36.1], exact: false, source: 'cwsac-nashville' }
    ],
    note: 'Thomas had commanded this army since before 1864; the date shown is where this part of the map begins. After Atlanta fell, Thomas stayed behind to defend Tennessee against Hood while Sherman marched to the sea. The sources do not say when he reached Nashville, so the line from Atlanta is an estimate. During the Atlanta Campaign the points show where the campaign was fighting; the source does not always place each army separately.',
    sources: ['abt-atlanta-campaign', 'abt-march-sea', 'cwsac-nashville', 'nps-kemo-union-oob']
  },
  {
    id: 'us-tennessee', name: 'Army of the Tennessee', short: 'Army of the Tennessee', side: 'US', level: 'army', levels: ['country', 'region'],
    from: '1864-05-01', to: '1864-09-02',
    commanders: [
      { from: '1864-03-26', name: 'Maj. Gen. James B. McPherson', source: 'abt-mcpherson' },
      { from: '1864-07-22', name: 'John A. Logan', source: 'nps-kemo-union-oob' },
      { from: '1864-07-27', name: 'Oliver O. Howard', source: 'nps-kemo-union-oob' }
    ],
    track: [
      { date: '1864-05-01', place: 'Around Chattanooga (early May)', at: [-85.35, 34.9], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-05-14', place: 'Resaca, crossing the Oostanaula River', at: [-84.95, 34.56], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-05-25', place: 'Near Dallas, Georgia', at: [-84.84, 33.92], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-06-27', place: 'Kennesaw Mountain', at: [-84.59, 33.965], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-07-22', place: 'East of Atlanta (Battle of Atlanta)', at: [-84.34, 33.75], exact: false, source: 'cwsac-atlanta' },
      { date: '1864-07-28', place: 'Ezra Church, west of Atlanta', at: [-84.44, 33.75], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-08-31', place: 'Jonesboro', at: [-84.354, 33.52], exact: false, source: 'abt-atlanta-campaign' }
    ],
    note: 'McPherson was killed on July 22, 1864. John A. Logan led the army until July 27, then Oliver O. Howard took over. The map follows this army through the fall of Atlanta; on the March to the Sea it is part of Sherman’s marching armies.',
    sources: ['abt-atlanta-campaign', 'nps-kemo-union-oob', 'cwsac-atlanta']
  },
  {
    id: 'us-ohio-1864', name: 'Army of the Ohio (Schofield)', short: 'Ohio', side: 'US', level: 'army', levels: ['country', 'region'],
    commander: 'John M. Schofield',
    from: '1864-05-01', to: '1864-11-30',
    commanders: [{ from: '1864-05-01', name: 'John M. Schofield', source: 'abt-atlanta-campaign' }],
    track: [
      { date: '1864-05-01', place: 'Around Chattanooga (early May)', at: [-85.05, 35.0], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-05-14', place: 'Resaca', at: [-84.92, 34.6], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-06-27', place: 'Kennesaw Mountain', at: [-84.55, 33.96], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-09-02', place: 'Atlanta', at: [-84.37, 33.76], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-11-30', place: 'Franklin, Tennessee', at: [-86.8722, 35.9196], exact: false, source: 'cwsac-franklin2' }
    ],
    note: 'Schofield had commanded since before May 1864; the date shown is where this part of the map begins. In the fall he went back to Tennessee and fought Hood at Franklin. Points before Atlanta show where the campaign was fighting; the source does not place this army separately. The line from Atlanta to Franklin is an estimate. A different, earlier Army of the Ohio fought in 1862, which is why this one has its own entry.',
    sources: ['abt-atlanta-campaign', 'nps-kemo-union-oob', 'cwsac-franklin2']
  },
  {
    id: 'cs-tennessee', name: 'Army of Tennessee', short: 'Army of Tennessee', side: 'CS', level: 'army', levels: ['country', 'region'],
    from: '1864-05-14', to: '1864-12-16',
    strength: [{ label: 'Present for duty at Dalton, early May 1864 (about 15,000 more came that month)', value: 53800, about: true, unit: 'officers and men', asOf: '1864-05-01', source: 'abt-atlanta-campaign' }],
    commanders: [
      { from: '1863-12-16', name: 'Gen. Joseph E. Johnston (appointed December 16, 1863)', source: 'ev-johnston' },
      { from: '1864-07-18', name: 'John B. Hood', source: 'abt-atlanta-campaign' }
    ],
    track: [
      { date: '1864-05-14', place: 'Resaca', at: [-84.945, 34.585], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-05-25', place: 'New Hope Church', at: [-84.79, 33.95], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-06-27', place: 'Kennesaw Mountain', at: [-84.578, 33.985], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-07-18', place: 'Defenses of Atlanta', at: [-84.39, 33.78], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-07-20', place: 'Peachtree Creek', at: [-84.4, 33.805], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-07-22', place: 'East of Atlanta (Battle of Atlanta)', at: [-84.35, 33.745], exact: false, source: 'cwsac-atlanta' },
      { date: '1864-07-28', place: 'Ezra Church', at: [-84.445, 33.755], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-08-31', place: 'Jonesboro', at: [-84.36, 33.515], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-09-01', place: 'Leaving Atlanta at night', at: [-84.388, 33.749], exact: false, source: 'abt-atlanta-campaign' },
      { date: '1864-11-30', place: 'Franklin, Tennessee', at: [-86.87, 35.91], exact: false, source: 'cwsac-franklin2' },
      { date: '1864-12-15', place: 'South of Nashville', at: [-86.79, 36.085], exact: false, source: 'cwsac-nashville' },
      { date: '1864-12-16', place: 'South of Nashville (broken and retreating)', at: [-86.79, 36.07], exact: false, source: 'cwsac-nashville' }
    ],
    note: 'In May 1864 the army started at Dalton, 80 miles north of Atlanta. Johnston had commanded it since before 1864; the date shown is where this part of the map begins. In the fall Hood took the army into Tennessee. The line from Atlanta to Franklin is only an estimate of the route. In 1865 what was left of the army joined Johnston in North Carolina.',
    sources: ['abt-atlanta-campaign', 'cwsac-dalton3', 'cwsac-franklin2', 'cwsac-nashville', 'abt-bentonville']
  },
  {
    id: 'us-sherman-march', name: 'Sherman’s armies on the March to the Sea and through the Carolinas', short: 'Marching armies', side: 'US', level: 'army', levels: ['country', 'region'],
    made: 'Two infantry wings, marching as four parallel corps columns.',
    commander: 'William T. Sherman',
    from: '1864-11-15', to: '1865-04-26',
    strength: [
      { label: 'Leaving Atlanta', value: 62000, about: true, unit: 'men', asOf: '1864-11-15', source: 'abt-march-sea' },
      { label: 'Entering South Carolina', value: 60000, about: true, unit: 'men', asOf: '1865-02-01', source: 'abt-carolinas' },
      { label: 'After Schofield joined at Goldsboro', value: 85000, about: true, unit: 'men (nearly)', asOf: '1865-03-20', source: 'abt-carolinas' }
    ],
    commanders: [{ from: '1864-11-15', name: 'William T. Sherman', source: 'abt-march-sea' }],
    track: [
      { date: '1864-11-15', place: 'Atlanta', at: [-84.388, 33.749], exact: false, source: 'abt-march-sea' },
      { date: '1864-11-24', place: 'Milledgeville', at: [-83.2321, 33.0801], exact: false, source: 'abt-march-sea' },
      { date: '1864-12-09', place: 'Ebenezer Creek', at: [-81.25, 32.38], exact: false, source: 'abt-march-sea' },
      { date: '1864-12-21', place: 'Savannah', at: [-81.0998, 32.0809], exact: false, source: 'abt-march-sea' },
      { date: '1865-02-01', place: 'Leaving the Savannah area for South Carolina', at: [-81.1, 32.2], exact: false, source: 'abt-carolinas' },
      { date: '1865-02-17', place: 'Columbia, South Carolina', at: [-81.0348, 34.0007], exact: false, source: 'abt-carolinas' },
      { date: '1865-03-11', place: 'Fayetteville, North Carolina', at: [-78.8784, 35.0527], exact: false, source: 'abt-carolinas' },
      { date: '1865-03-16', place: 'Averasboro', at: [-78.72, 35.32], exact: false, source: 'abt-carolinas' },
      { date: '1865-03-19', place: 'Bentonville', at: [-78.33, 35.29], exact: false, source: 'cwsac-bentonville' },
      { date: '1865-03-21', place: 'Bentonville', at: [-78.33, 35.29], exact: false, source: 'cwsac-bentonville' },
      { date: '1865-04-09', place: 'Goldsboro, starting west toward Raleigh', at: [-77.99, 35.385], exact: false, source: 'abt-carolinas' },
      { date: '1865-04-26', place: 'Bennett Place, near Durham Station (Johnston surrenders)', at: [-78.952, 36.0137], exact: false, source: 'cwsac-bentonville' }
    ],
    note: 'The last point shows where Sherman met Johnston to accept his surrender, not where each of Sherman’s camps was. Between dated points the path is an estimate.',
    sources: ['abt-march-sea', 'abt-carolinas', 'cwsac-bentonville', 'abt-bentonville']
  },
  {
    id: 'cs-carolinas-1865', name: 'Johnston’s army in North Carolina', short: 'Carolinas', side: 'CS', level: 'army', levels: ['country', 'region'],
    made: 'Put together in early 1865 from Hardee’s corps, Bragg’s troops with Hoke’s division, what was left of the Army of Tennessee, and Hampton’s cavalry.',
    commander: 'Joseph E. Johnston',
    from: '1865-03-16', to: '1865-04-26',
    strength: [
      { label: 'Infantry at Bentonville', value: 16000, about: true, unit: 'men', asOf: '1865-03-19', source: 'abt-bentonville' },
      { label: 'Cavalry at Bentonville', value: 4000, about: true, unit: 'men', asOf: '1865-03-19', source: 'abt-bentonville' }
    ],
    commanders: [{ from: '1865-03-16', name: 'Joseph E. Johnston', source: 'abt-bentonville' }],
    track: [
      { date: '1865-03-16', place: 'Averasboro (Hardee’s corps)', at: [-78.73, 35.335], exact: false, source: 'abt-carolinas' },
      { date: '1865-03-19', place: 'Bentonville', at: [-78.31, 35.305], exact: false, source: 'cwsac-bentonville' },
      { date: '1865-03-21', place: 'Bentonville (retreats that night)', at: [-78.31, 35.305], exact: false, source: 'cwsac-bentonville' },
      { date: '1865-03-22', place: 'Toward Smithfield', at: [-78.34, 35.5], exact: false, source: 'abt-carolinas' },
      { date: '1865-04-26', place: 'Bennett Place, near Durham Station (surrenders)', at: [-78.952, 36.0137], exact: false, source: 'cwsac-bentonville' }
    ],
    note: 'Lee put Johnston back in command in February 1865, seven months after Davis had removed him in Georgia. The commander date here is where this unit starts on the map.',
    sources: ['abt-bentonville', 'abt-carolinas', 'cwsac-bentonville']
  },

  // Close-up: Appomattox Court House, April 8 and 9, 1865.
  {
    id: 'ac-gordon', name: 'Gordon’s Second Corps', short: 'Gordon', side: 'CS', level: 'corps', parent: 'cs-northern-virginia', levels: ['closeup'],
    commander: 'John B. Gordon', made: 'Clement Evans’s division held the left, and William Wallace’s division stood in a second line.',
    from: '1865-04-09', to: '1865-04-09',
    strength: [{ label: 'Gordon’s infantry with Fitzhugh Lee’s cavalry and the artillery', value: 9000, about: true, unit: 'men', asOf: '1865-04-09', source: 'nps-apco-battle' }],
    commanders: [{ from: '1865-04-09', name: 'John B. Gordon', source: 'nps-apco-final' }],
    track: [{ date: '1865-04-09', place: 'Fields west of the village, astride the Stage Road', at: [-78.8035, 37.379], exact: false, source: 'nps-apco-battle' }],
    note: 'Gordon’s men formed in the fields west of the village before dawn. The attack, led by Bryan Grimes, began before 8 a.m. and pushed the Union cavalry back, then stopped when Union infantry arrived.',
    sources: ['nps-apco-battle', 'nps-apco-final', 'abt-appomattox-battles']
  },
  {
    id: 'ac-fitzlee', name: 'Fitzhugh Lee’s cavalry', short: 'Fitz Lee', side: 'CS', level: 'corps', parent: 'cs-northern-virginia', levels: ['closeup'],
    commander: 'Fitzhugh Lee', made: 'Divisions of Rooney Lee, Tom Rosser, and Tom Munford.',
    from: '1865-04-09', to: '1865-04-09',
    commanders: [{ from: '1865-04-09', name: 'Fitzhugh Lee', source: 'nps-apco-final' }],
    track: [{ date: '1865-04-09', place: 'End of Tibbs Lane, on Gordon’s flank', at: [-78.808, 37.384], exact: false, source: 'abt-appomattox-battles' }],
    note: 'It protected Gordon’s right flank. Much of it then escaped west toward Lynchburg.',
    sources: ['abt-appomattox-battles', 'nps-apco-final']
  },
  {
    id: 'ac-longstreet', name: 'Longstreet’s First and Third Corps', short: 'Longstreet', side: 'CS', level: 'corps', parent: 'cs-northern-virginia', levels: ['closeup'],
    commander: 'James Longstreet',
    from: '1865-04-08', to: '1865-04-09',
    commanders: [{ from: '1865-04-08', name: 'James Longstreet', source: 'nps-apco-battle' }],
    track: [
      { date: '1865-04-08', place: 'Camp about a mile northeast of the village', at: [-78.782, 37.388], exact: false, source: 'nps-apco-final' },
      { date: '1865-04-09', place: 'Rear guard, northeast of the village', at: [-78.778, 37.39], exact: false, source: 'nps-apco-battle' }
    ],
    note: 'It could not help Gordon because the Union II Corps was attacking its rear guard from the east.',
    sources: ['nps-apco-battle', 'nps-apco-final']
  },
  {
    id: 'ac-walker', name: 'Reserve artillery (Walker)', short: 'Walker’s guns', side: 'CS', level: 'force', parent: 'cs-northern-virginia', levels: ['closeup'],
    commander: 'Reuben Lindsay Walker', made: 'About 100 cannon, 200 baggage wagons, and the army’s hospital wagons.',
    from: '1865-04-08', to: '1865-04-08',
    commanders: [{ from: '1865-04-08', name: 'Reuben Lindsay Walker', source: 'abt-appomattox-battles' }],
    track: [{ date: '1865-04-08', place: 'Camp near Appomattox Station', at: [-78.82, 37.358], exact: false, source: 'nps-apco-final' }],
    note: 'Custer’s cavalry scattered and captured it on the evening of April 8. The National Park Service places the camp near the station, which it describes as a mile west of the village; the spot shown is approximate.',
    sources: ['abt-appomattox-battles', 'nps-apco-final']
  },
  {
    id: 'ac-crook', name: 'Crook’s cavalry division, with Smith’s brigade in front', short: 'Crook', side: 'US', level: 'division', parent: 'us-shenandoah', levels: ['closeup'],
    commander: 'George Crook', made: 'Charles H. Smith’s brigade (1st Maine, 2nd New York Mounted Rifles, and 6th and 13th Ohio) held the ridge with two cannon under Lt. James H. Lord.',
    from: '1865-04-09', to: '1865-04-09',
    commanders: [{ from: '1865-04-09', name: 'George Crook', source: 'nps-apco-final' }],
    track: [{ date: '1865-04-09', place: 'Ridge on the Oakville Road, about three-quarters of a mile west of the village', at: [-78.8095, 37.3755], exact: false, source: 'abt-appomattox-battles' }],
    note: 'Crook ordered Smith to hold as long as possible. Smith’s men built breastworks of dirt and fence rails along the Oakville Road. North Carolina cavalry charged and captured the two cannon.',
    sources: ['abt-appomattox-battles', 'nps-apco-final']
  },
  {
    id: 'ac-custer', name: 'Custer’s cavalry division', short: 'Custer', side: 'US', level: 'division', parent: 'us-shenandoah', levels: ['closeup'],
    commander: 'George A. Custer',
    from: '1865-04-08', to: '1865-04-09',
    commanders: [{ from: '1865-04-08', name: 'George A. Custer', source: 'abt-appomattox-battles' }],
    track: [
      { date: '1865-04-08', place: 'Appomattox Station', at: [-78.826, 37.355], exact: false, source: 'abt-appomattox-battles' },
      { date: '1865-04-09', place: 'LeGrand Road, south of the village, behind the V Corps', at: [-78.794, 37.362], exact: false, source: 'abt-appomattox-battles' }
    ],
    note: 'On April 8 it took the supply trains and scattered Lee’s reserve artillery. On April 9 it and Thomas Devin’s division moved behind the V Corps.',
    sources: ['abt-appomattox-battles']
  },
  {
    id: 'ac-xxiv', name: 'XXIV Corps (Army of the James)', short: 'XXIV Corps', side: 'US', level: 'corps', parent: 'us-james', levels: ['closeup'],
    made: 'Robert Foster’s and John Turner’s divisions.',
    from: '1865-04-09', to: '1865-04-09',
    track: [{ date: '1865-04-09', place: 'Stage Road, west and southwest of the village', at: [-78.8125, 37.3705], exact: false, source: 'abt-appomattox-battles' }],
    note: 'Turner’s division came up on Foster’s right, and the corps helped stop the Confederate advance on the Stage Road.',
    sources: ['abt-appomattox-battles', 'nps-apco-battle', 'abt-ord']
  },
  {
    id: 'ac-xxv', name: 'XXV Corps brigades, U.S. Colored Troops (Army of the James)', short: 'XXV Corps', side: 'US', level: 'brigade', parent: 'us-james', levels: ['closeup'],
    made: 'Brigades of Col. William Woodward and Col. Ulysses Doubleday.',
    from: '1865-04-09', to: '1865-04-09',
    strength: [{ label: 'U.S. Colored Troops with Ord', value: 5000, about: true, unit: 'men', asOf: '1865-04-09', source: 'nps-apco-battle' }],
    track: [{ date: '1865-04-09', place: 'Beside the XXIV Corps, southwest of the village', at: [-78.8095, 37.3675], exact: false, source: 'abt-appomattox-battles' }],
    note: 'Woodward’s brigade filled a gap in the Union line, and Doubleday’s brigade arrived soon after.',
    sources: ['abt-appomattox-battles', 'nps-apco-battle']
  },
  {
    id: 'ac-vcorps', name: 'V Corps (Army of the Potomac)', short: 'V Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    commander: 'Charles Griffin',
    from: '1865-04-09', to: '1865-04-12',
    commanders: [{ from: '1865-04-09', name: 'Charles Griffin', source: 'nps-apco-battle' }],
    track: [
      { date: '1865-04-09', place: 'Advancing from the south toward the village', at: [-78.7985, 37.366], exact: false, source: 'abt-appomattox-battles' },
      { date: '1865-04-12', place: 'Lining the Stage Road in the village for the stacking of arms', at: [-78.795, 37.3785], exact: false, source: 'nps-apco-salute' }
    ],
    note: 'Joshua Chamberlain’s men reached the area of the Mariah Wright house when a white flag approached. On April 12 Chamberlain, in temporary command of the corps’ First Division, received the Confederate infantry.',
    sources: ['abt-appomattox-battles', 'nps-apco-battle', 'nps-apco-salute']
  },
  {
    id: 'ac-iicorps', name: 'II Corps (Army of the Potomac)', short: 'II Corps', side: 'US', level: 'corps', parent: 'us-potomac', levels: ['closeup'],
    commander: 'Andrew A. Humphreys',
    from: '1865-04-09', to: '1865-04-09',
    commanders: [{ from: '1865-04-09', name: 'Andrew A. Humphreys', source: 'nps-apco-battle' }],
    track: [{ date: '1865-04-09', place: 'East of the village, pressing Longstreet’s rear guard', at: [-78.766, 37.396], exact: false, source: 'nps-apco-battle' }],
    note: 'The American Battlefield Trust says more than 30,000 men of the II and VI Corps were behind Lee’s army that morning.',
    sources: ['nps-apco-battle', 'abt-appomattox-battles']
  }
);

CW.routes.push(
  {
    id: 'march-to-sea-route', unit: 'us-sherman-march', name: 'March to the Sea', from: '1864-11-15', to: '1864-12-21', exact: false, levels: ['region'],
    parts: [{ how: 'march', coords: [[-84.388, 33.749], [-83.2321, 33.0801], [-81.25, 32.38], [-81.0998, 32.0809]] }],
    note: 'Atlanta to Milledgeville to Savannah, by way of Ebenezer Creek. The army marched in four columns over a wide area and made feints toward Macon and Augusta, so the line shows the general path, not the roads.',
    sources: ['abt-march-sea']
  },
  {
    id: 'carolinas-route', unit: 'us-sherman-march', name: 'March through the Carolinas', from: '1865-02-01', to: '1865-04-26', exact: false, levels: ['region'],
    parts: [{ how: 'march', coords: [[-81.0998, 32.0809], [-81.0348, 34.0007], [-78.8784, 35.0527], [-78.72, 35.32], [-78.33, 35.29], [-77.99, 35.385], [-78.952, 36.0137]] }],
    note: 'Savannah to Columbia, Fayetteville, Averasboro, Bentonville, and Goldsboro, then west toward Raleigh and Durham Station. The line shows the general path, not the roads.',
    sources: ['abt-carolinas', 'cwsac-bentonville']
  }
);

CW.chapters.push(
  { id: 'overland', title: 'Grant versus Lee', date: '1864-05-05', event: 'wilderness', view: { center: [-77.5, 37.9], zoom: 7.4 } },
  { id: 'petersburg', title: 'Petersburg siege', date: '1864-06-15', event: 'petersburg-siege', view: { center: [-77.4, 37.3], zoom: 8.6 } },
  { id: 'atlanta', title: 'Atlanta falls', date: '1864-09-02', event: 'atlanta-falls', view: { center: [-84.6, 34.2], zoom: 7.2 } },
  { id: 'reelection', title: 'Lincoln reelected', date: '1864-11-08', event: 'election-1864', view: { center: [-92, 38.5], zoom: 3.4 } },
  { id: 'march-sea', title: 'March to the Sea', date: '1864-11-15', event: 'march-to-the-sea', view: { center: [-82.7, 32.9], zoom: 6.6 } },
  { id: 'thirteenth', title: 'Thirteenth Amendment', date: '1865-01-31', event: 'thirteenth-amendment', view: { center: [-80, 37], zoom: 4.6 } },
  { id: 'richmond', title: 'Richmond falls', date: '1865-04-03', event: 'richmond-falls', view: { center: [-77.8, 37.4], zoom: 7.6 } },
  { id: 'appomattox', title: 'Appomattox', date: '1865-04-09', event: 'lee-surrenders', view: { center: [-78.8, 37.373], zoom: 12.8 } },
  { id: 'war-ends', title: 'After Appomattox', date: '1865-04-14', event: 'lincoln-assassinated', view: { center: [-84, 34], zoom: 4.2 } }
);

CW.places.push(
  { name: 'Petersburg', at: [-77.4019, 37.2279], levels: ['region'] },
  { name: 'City Point', at: [-77.2853, 37.3132], levels: ['region'] },
  { name: 'Spotsylvania Court House', at: [-77.5878, 38.2018], levels: ['region'] },
  { name: 'Cold Harbor', at: [-77.2836, 37.591], levels: ['region'] },
  { name: 'Atlanta', at: [-84.388, 33.749], levels: ['country', 'region'] },
  { name: 'Milledgeville', at: [-83.2321, 33.0801], levels: ['region'] },
  { name: 'Savannah', at: [-81.0998, 32.0809], levels: ['region'] },
  { name: 'Franklin', at: [-86.8689, 35.9251], levels: ['region'] },
  { name: 'Columbia', at: [-81.0348, 34.0007], levels: ['region'] },
  { name: 'Goldsboro', at: [-77.9928, 35.3849], levels: ['region'] },
  { name: 'Durham Station', at: [-78.8986, 35.994], levels: ['region'] },
  { name: 'Appomattox Court House', at: [-78.796, 37.3775], levels: ['region', 'closeup'], big: true },
  { name: 'McLean House', at: [-78.7971, 37.377], levels: ['closeup'] },
  { name: 'Appomattox Station', at: [-78.8273, 37.3535], levels: ['closeup'] },
  { name: 'Appomattox River', at: [-78.786, 37.384], levels: ['closeup'], quiet: true, water: true },
  { name: 'Mobile Bay', at: [-88.0, 30.45], levels: ['region'], quiet: true, water: true }
);

// The 1864 election, state by state (National Archives; popular vote from the American Presidency Project).
CW.election1864 = {
  candidates: {
    L: { name: 'Abraham Lincoln', party: 'Republican (National Union)', electoral: 212, popular: 2220846, pct: 55.1, color: '#0072B2' },
    M: { name: 'George B. McClellan', party: 'Democratic', electoral: 21, popular: 1809445, pct: 44.9, color: '#D55E00' }
  },
  states: {
    CA: 'L', CT: 'L', DE: 'M', IL: 'L', IN: 'L', IA: 'L', KS: 'L', KY: 'M', ME: 'L', MD: 'L', MA: 'L', MI: 'L', MN: 'L',
    MO: 'L', NV: 'L', NH: 'L', NJ: 'M', NY: 'L', OH: 'L', OR: 'L', PA: 'L', RI: 'L', VT: 'L', WV: 'L', WI: 'L'
  },
  notes: [
    'Lincoln won 212 electoral votes and McClellan 21. A majority was 117 of 233.',
    'The eleven Confederate states did not take part in the election.',
    'Nevada had three electoral votes, but one elector did not vote, so Lincoln received two.',
    'West Virginia and Nevada cast electoral votes in 1864. Kansas, admitted in 1861, voted for president for the first time.',
    'McClellan carried only Delaware, Kentucky, and New Jersey.',
    'Republicans and War Democrats ran together as the National Union Party.'
  ],
  sources: ['nara-1864', 'ucsb-1864', 'nps-election-1864', 'nv-statehood']
};
