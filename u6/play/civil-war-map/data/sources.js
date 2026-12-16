// Every fact on the map points to one of these sources by its id.
// To add a source: add a row here, then use its id in a "sources" list.
// "checked" is the day someone last read the page and confirmed the facts it backs.
window.CW = window.CW || {};
CW.sources = [
  { id: 'nara-1860', title: '1860 Electoral College Results', publisher: 'National Archives', url: 'https://www.archives.gov/electoral-college/1860', checked: '2026-12-15' },
  { id: 'ucsb-1860', title: 'Election of 1860 (popular and electoral vote)', publisher: 'The American Presidency Project, UC Santa Barbara', url: 'https://presidency.ucsb.edu/statistics/elections/1860', checked: '2026-12-15' },
  { id: 'nps-secession', title: 'War Declared (secession dates)', publisher: 'National Park Service, Kennesaw Mountain National Battlefield Park', url: 'https://www.nps.gov/kemo/learn/historyculture/wardeclared.htm', checked: '2026-12-15' },
  { id: 'uh-secession', title: 'Timeline of Secession', publisher: 'Digital History, University of Houston', url: 'https://www.digitalhistory.uh.edu/active_learning/explorations/south_secede/timeline_secession.cfm', checked: '2026-12-15' },
  { id: 'senate-kansas', title: 'Kansas timeline', publisher: 'U.S. Senate', url: 'https://www.senate.gov/states/KS/timeline.htm', checked: '2026-12-15' },
  { id: 'nps-border', title: 'The Border States', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/the-border-states.htm', checked: '2026-12-15' },
  { id: 'nps-sumter', title: 'Battle of Fort Sumter, April 1861', publisher: 'National Park Service', url: 'https://www.nps.gov/articles/battle-of-fort-sumter-april-1861.htm', checked: '2026-12-15' },
  { id: 'nps-sumter-handbook', title: 'Fort Sumter National Monument (Historical Handbook No. 12)', publisher: 'National Park Service, 1952, revised 1962 (Project Gutenberg edition)', url: 'https://gutenberg.org/cache/epub/47217/pg47217-images.html', checked: '2026-12-15' },
  { id: 'abt-sumter', title: 'The History of Fort Sumter', publisher: 'American Battlefield Trust', url: 'https://www.battlefields.org/learn/articles/fort-sumter-history', checked: '2026-12-15' },
  { id: 'abt-star', title: 'Fort Sumter: "The Star of the West Continuing Thus Defiantly"', publisher: 'American Battlefield Trust (reprinted 1861 account)', url: 'https://battlefields.org/node/9882', checked: '2026-12-15' },
  { id: 'ucsb-proc80', title: 'Proclamation 80: Calling Forth the Militia and Convening an Extra Session of Congress', publisher: 'The American Presidency Project, UC Santa Barbara', url: 'https://www.presidency.ucsb.edu/documents/proclamation-80-calling-forth-the-militia-and-convening-extra-session-congress', checked: '2026-12-15' },
  { id: 'hd-proc81', title: 'Presidential Proclamation, April 19, 1861 (blockade)', publisher: 'House Divided Project, Dickinson College', url: 'https://housedivided.dickinson.edu/sites/lincoln/presidential-proclamation-april-19-1861/', checked: '2026-12-15' },
  { id: 'nps-philippi', title: 'Philippi (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=wv001', checked: '2026-12-15' },
  { id: 'nps-bigbethel', title: 'Big Bethel (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va003', checked: '2026-12-15' },
  { id: 'how-bigbethel', title: 'Battle of Big Bethel, 10 June 1861', publisher: 'HistoryOfWar.org', url: 'https://www.historyofwar.org/articles/battles_big_bethal.html', checked: '2026-12-15' },
  { id: 'nps-boonville', title: 'Boonville (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=MO001', checked: '2026-12-15' },
  { id: 'nps-hokesrun', title: "Hoke's Run (battle summary)", publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=wv002', checked: '2026-12-15' },
  { id: 'nps-richmtn', title: 'Rich Mountain (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=wv003', checked: '2026-12-15' },
  { id: 'slcl-1861', title: 'American Civil War battles, 1861 (by date)', publisher: 'St. Louis County Library', url: 'https://www.slcl.org/research-learn/genealogy/american-civil-war/chronologically/1861', checked: '2026-12-15' },
  { id: 'nps-manassas', title: 'First Manassas', publisher: 'National Park Service, Manassas National Battlefield Park', url: 'https://www.nps.gov/mana/learn/historyculture/first-manassas.htm', checked: '2026-12-15' },
  { id: 'nps-manassas-cwsac', title: 'Manassas I (battle summary)', publisher: 'National Park Service, Civil War Sites Advisory Commission', url: 'https://www.nps.gov/civilwar/search-battles-detail.htm?battleCode=va005', checked: '2026-12-15' },
  { id: 'msa-md-1864', title: 'Maryland Constitutional Convention of 1864', publisher: 'Maryland State Archives', url: 'https://msa.maryland.gov/msa/speccol/sc2600/sc2685/html/conv1864.html', checked: '2026-12-15' },
  { id: 'mo-sos-1865', title: 'Timeline of Historic Missouri: 1861 to 1869', publisher: 'Missouri State Archives, Missouri Secretary of State', url: 'https://www.sos.mo.gov/archives/history/timeline/3', checked: '2026-12-15' },
  { id: 'wv-abolish-1865', title: 'On This Day in West Virginia History: February 3', publisher: 'West Virginia Archives and History', url: 'https://archive.wvculture.org/history/thisdayinwvhistory/0203.html', checked: '2026-12-15' }
];
