// Events on the map and the timeline.
//
// Each row needs: id, title, short (a few words for the map label), date (YYYY-MM-DD), kind, summary, facts, sources.
//   end:     last day, for events that ran more than one day
//   kind:    'politics' (elections, laws, governments), 'battle', or 'military' (moves, sieges)
//   place:   where it happened: { name, at: [longitude, latitude], exact }
//            exact: true when the spot is a known site, false when the point is approximate
//            Leave place out for events that happened everywhere at once (an election).
//   states:  states to outline when this event is chosen
//   levels:  which zoom levels show the marker: 'country', 'region', 'closeup'
//   numbers: figures with the date they describe and their source
//   see:     ids of related events (shown as links on the card)
//   view:    where the map goes when the event is chosen: { center, zoom }
// Run "npm run check" after editing: it stops on any row without a date or a source.
window.CW = window.CW || {};
CW.events = [
  {
    id: 'election-1860', short: 'Election of 1860', title: 'Lincoln wins the election of 1860', date: '1860-11-06', kind: 'politics',
    summary: 'Abraham Lincoln, the Republican candidate, won the presidency with electoral votes from Northern states only.',
    facts: [
      'Four candidates split the vote. Lincoln won 180 electoral votes, more than the other three together (123).',
      'Lincoln won about 40 percent of the popular vote (39.8 percent).',
      'Breckinridge, the Southern Democrat, carried most slave states. Bell carried Virginia, Kentucky, and Tennessee. Douglas carried Missouri and part of New Jersey.',
      'Turn on "1860 election" in the key to color each state by who won it.'
    ],
    numbers: [
      { label: 'Lincoln, electoral votes', value: 180, asOf: '1860-11-06', source: 'nara-1860' },
      { label: 'Breckinridge, electoral votes', value: 72, asOf: '1860-11-06', source: 'nara-1860' },
      { label: 'Bell, electoral votes', value: 39, asOf: '1860-11-06', source: 'nara-1860' },
      { label: 'Douglas, electoral votes', value: 12, asOf: '1860-11-06', source: 'nara-1860' }
    ],
    sources: ['nara-1860', 'ucsb-1860'], see: ['sc-secedes'],
    view: { center: [-92, 38.5], zoom: 3.4 }, colorBy: 'election'
  },
  {
    id: 'sc-secedes', short: 'S.C. secedes', title: 'South Carolina leaves the Union', date: '1860-12-20', kind: 'politics',
    place: { name: 'South Carolina', at: [-80.9, 33.9], exact: false }, states: ['SC'], levels: ['country', 'region'],
    summary: 'Six weeks after Lincoln’s election, South Carolina became the first state to secede.',
    facts: ['South Carolina seceded on December 20, 1860, before Lincoln took office.', 'Six more states of the Deep South followed by February 1, 1861.'],
    sources: ['nps-secession', 'abt-sumter'], see: ['election-1860', 'anderson-moves', 'deep-south']
  },
  {
    id: 'anderson-moves', short: 'Anderson moves', title: 'Major Anderson moves to Fort Sumter', date: '1860-12-26', kind: 'military',
    place: { name: 'Fort Sumter, Charleston Harbor', at: [-79.8747, 32.7523], exact: true }, states: ['SC'], levels: ['region', 'closeup'],
    summary: 'At night, Maj. Robert Anderson moved the U.S. Army garrison from Fort Moultrie to the stronger, unfinished Fort Sumter in the middle of the harbor.',
    facts: ['His garrison was two companies of the 1st U.S. Artillery, about 85 officers and men.', 'Before leaving, his men spiked the cannon at Fort Moultrie so they could not be used against them.'],
    numbers: [{ label: 'Garrison', value: 85, about: true, unit: 'officers and men', asOf: '1860-12-26', source: 'nps-sumter-handbook' }],
    sources: ['nps-sumter-handbook', 'abt-sumter'], see: ['star-of-the-west', 'fort-sumter'],
    view: { center: [-79.89, 32.755], zoom: 11 }
  },
  {
    id: 'star-of-the-west', short: 'Star of the West', title: 'Star of the West turned back', date: '1861-01-09', kind: 'military',
    place: { name: 'Ship channel off Morris Island', at: [-79.862, 32.716], exact: false }, states: ['SC'], levels: ['closeup'],
    summary: 'A ship sent to bring men and supplies to Fort Sumter was fired on as it entered Charleston Harbor, and it turned back.',
    facts: ['The ship carried 200 men to reinforce the fort.', 'Citadel cadets fired on it from a battery on Morris Island. Fort Moultrie also fired.', 'The ship turned around without firing back. Fort Sumter did not fire either.'],
    numbers: [{ label: 'Soldiers on board', value: 200, asOf: '1861-01-09', source: 'nps-sumter-handbook' }],
    sources: ['nps-sumter-handbook', 'abt-star', 'abt-sumter'], see: ['anderson-moves', 'fort-sumter'],
    view: { center: [-79.88, 32.74], zoom: 10.6 }
  },
  {
    id: 'deep-south', short: 'Deep South secedes', title: 'The Deep South secedes', date: '1861-01-09', end: '1861-02-01', kind: 'politics',
    place: { name: 'The Deep South', at: [-87.5, 31.6], exact: false }, states: ['MS', 'FL', 'AL', 'GA', 'LA', 'TX'], levels: ['country'],
    summary: 'In about three weeks, six more states followed South Carolina out of the Union.',
    facts: ['Mississippi, January 9', 'Florida, January 10', 'Alabama, January 11', 'Georgia, January 19', 'Louisiana, January 26', 'Texas, February 1'],
    sources: ['nps-secession', 'uh-secession'], see: ['sc-secedes', 'montgomery'],
    view: { center: [-88, 32], zoom: 4.3 }
  },
  {
    id: 'kansas', short: 'Kansas admitted', title: 'Kansas becomes a free state', date: '1861-01-29', kind: 'politics',
    place: { name: 'Kansas', at: [-98.4, 38.5], exact: false }, states: ['KS'], levels: ['country'],
    summary: 'Kansas joined the Union as the 34th state, with a constitution that banned slavery.',
    facts: ['Kansas had been a territory during the 1860 election, so it cast no electoral votes.'],
    sources: ['senate-kansas'], see: ['election-1860']
  },
  {
    id: 'montgomery', short: 'Confederacy formed', title: 'The Confederacy forms at Montgomery', date: '1861-02-04', end: '1861-02-09', kind: 'politics',
    place: { name: 'Montgomery, Alabama', at: [-86.3006, 32.3777], exact: true }, levels: ['country', 'region'],
    summary: 'Delegates from the seceded states met in Montgomery, Alabama, and set up a new government, the Confederate States of America.',
    facts: ['The convention opened on February 4, 1861.', 'It adopted a Confederate constitution on February 8.', 'It chose Jefferson Davis as president on February 9.'],
    sources: ['uh-secession'], see: ['deep-south', 'lincoln-inaugurated']
  },
  {
    id: 'lincoln-inaugurated', short: 'Lincoln inaugurated', title: 'Lincoln takes office', date: '1861-03-04', kind: 'politics',
    place: { name: 'Washington, D.C.', at: [-77.0091, 38.8899], exact: true }, levels: ['country', 'region'],
    summary: 'Abraham Lincoln was inaugurated as president. Seven states had already left the Union.',
    facts: ['Fort Sumter was running low on supplies, and Lincoln decided to send ships to resupply it.'],
    sources: ['uh-secession', 'abt-sumter'], see: ['montgomery', 'fort-sumter']
  },
  {
    id: 'fort-sumter', short: 'Fort Sumter', title: 'The attack on Fort Sumter', date: '1861-04-12', end: '1861-04-14', kind: 'battle',
    place: { name: 'Fort Sumter, Charleston Harbor', at: [-79.8747, 32.7523], exact: true }, states: ['SC'], levels: ['country', 'region', 'closeup'],
    summary: 'Confederate batteries around Charleston Harbor fired on Fort Sumter. After 34 hours, Major Anderson surrendered. The war had begun.',
    facts: [
      'The first shot was a 10-inch mortar shell fired from Fort Johnson at 4:30 a.m. on April 12, 1861.',
      'About 43 Confederate guns and mortars fired more than 3,000 shells at the fort.',
      'Anderson’s men fired back starting about 7 a.m. Capt. Abner Doubleday aimed the first shot at the ironclad battery on Cummings Point.',
      'Hot shot from Fort Moultrie set the fort’s buildings on fire. The flag was shot down about 1:30 p.m. on April 13, and the garrison surrendered that evening.',
      'No one was killed during the bombardment. On April 14, during the salute to the flag before the garrison left, a cartridge blew up early. Pvt. Daniel Hough was killed and Pvt. Edward Gallway died later of his wounds.',
      'The garrison left the harbor for New York on April 15.'
    ],
    numbers: [
      { label: 'Garrison', value: 85, about: true, unit: 'officers and men', asOf: '1861-04-12', source: 'nps-sumter-handbook' },
      { label: 'Engineer workmen also in the fort', value: 43, unit: 'men', asOf: '1861-04-12', source: 'nps-sumter-handbook' },
      { label: 'Confederate troops at the harbor posts', value: 3700, about: true, unit: 'men, with 3,000 more called', asOf: '1861-04-12', source: 'nps-sumter-handbook' },
      { label: 'Length of the bombardment', value: 34, unit: 'hours', asOf: '1861-04-13', source: 'nps-sumter' }
    ],
    sources: ['nps-sumter', 'nps-sumter-handbook', 'abt-sumter'], see: ['call-75000', 'anderson-moves'],
    view: { center: [-79.885, 32.752], zoom: 11.2 }
  },
  {
    id: 'call-75000', short: 'Call for 75,000', title: 'Lincoln calls for 75,000 volunteers', date: '1861-04-15', kind: 'politics',
    place: { name: 'Washington, D.C.', at: [-77.0091, 38.8899], exact: true }, levels: ['country'],
    summary: 'The day after Fort Sumter fell, Lincoln called on the states for 75,000 militia to put down the rebellion.',
    facts: ['The same proclamation called Congress into a special session on July 4, 1861.', 'States of the Upper South now had to choose a side. Virginia seceded two days later.'],
    numbers: [{ label: 'Militia called for', value: 75000, unit: 'men', asOf: '1861-04-15', source: 'ucsb-proc80' }],
    sources: ['ucsb-proc80', 'nps-secession'], see: ['upper-south', 'fort-sumter']
  },
  {
    id: 'upper-south', short: 'Upper South secedes', title: 'The Upper South secedes', date: '1861-04-17', end: '1861-06-08', kind: 'politics',
    place: { name: 'The Upper South', at: [-84.5, 36.2], exact: false }, states: ['VA', 'AR', 'NC', 'TN'], levels: ['country'],
    summary: 'After Lincoln’s call for troops, four more slave states left the Union, making eleven Confederate states.',
    facts: ['Virginia, April 17', 'Arkansas, May 6', 'North Carolina, May 20', 'Tennessee, June 8', 'Four slave states stayed in the Union: Delaware, Maryland, Kentucky, and Missouri. They are called the border states.'],
    sources: ['nps-secession', 'nps-border'], see: ['call-75000', 'baltimore'],
    view: { center: [-84, 36.5], zoom: 4.6 }
  },
  {
    id: 'blockade', short: 'Blockade', title: 'Lincoln orders a blockade', date: '1861-04-19', kind: 'politics',
    levels: [],
    summary: 'Lincoln declared a naval blockade of the ports of the seven states that had seceded so far.',
    facts: ['It named South Carolina, Georgia, Alabama, Florida, Mississippi, Louisiana, and Texas.', 'Ships that tried to pass would be warned, then captured.', 'About a week later the blockade was extended to Virginia and North Carolina.'],
    states: ['SC', 'GA', 'AL', 'FL', 'MS', 'LA', 'TX'],
    sources: ['hd-proc81'], see: ['call-75000'],
    view: { center: [-84, 31], zoom: 3.8 }
  },
  {
    id: 'baltimore', short: 'Baltimore riot', title: 'Riot in Baltimore', date: '1861-04-19', kind: 'military',
    place: { name: 'Baltimore, Maryland', at: [-76.6122, 39.2904], exact: true }, states: ['MD'], levels: ['country', 'region'],
    summary: 'A pro-Confederate crowd attacked Massachusetts soldiers marching through Baltimore on their way to Washington. Sixteen people died.',
    facts: ['Maryland was a slave state next to Washington. Union troops occupied Annapolis, and Maryland called no secession convention.', 'In mid-June 1861, Unionists won all six of Maryland\u2019s seats in the U.S. House.'],
    numbers: [{ label: 'Deaths', value: 16, unit: 'people', asOf: '1861-04-19', source: 'nps-border' }],
    sources: ['nps-border'], see: ['upper-south']
  },
  {
    id: 'philippi', short: 'Philippi', title: 'Philippi', date: '1861-06-03', kind: 'battle',
    place: { name: 'Philippi, western Virginia', at: [-80.0403, 39.1523], exact: false }, levels: ['region'],
    summary: 'A surprise Union attack before dawn scattered a small Confederate force in western Virginia.',
    facts: ['Union: Col. Thomas Morris. Confederate: Col. George Porterfield.', 'Result: Union victory.'],
    numbers: [{ label: 'Casualties, both sides', value: 11, asOf: '1861-06-03', source: 'nps-philippi' }],
    sources: ['nps-philippi'], see: ['rich-mountain']
  },
  {
    id: 'big-bethel', short: 'Big Bethel', title: 'Big Bethel', date: '1861-06-10', kind: 'battle',
    place: { name: 'Big Bethel, Virginia Peninsula', at: [-76.429, 37.093], exact: false }, levels: ['region'],
    summary: 'Union troops attacked a Confederate position on the Virginia Peninsula and were driven back.',
    facts: ['Union: Ebenezer Peirce. Confederate: John Magruder.', 'Result: Confederate victory.'],
    numbers: [
      { label: 'Union casualties', value: 76, asOf: '1861-06-10', source: 'nps-bigbethel' },
      { label: 'Confederate casualties', value: 8, asOf: '1861-06-10', source: 'nps-bigbethel' }
    ],
    sources: ['nps-bigbethel', 'how-bigbethel'], see: ['bull-run']
  },
  {
    id: 'boonville', short: 'Boonville', title: 'Boonville', date: '1861-06-17', kind: 'battle',
    place: { name: 'Boonville, Missouri', at: [-92.7432, 38.9736], exact: false }, states: ['MO'], levels: ['country', 'region'],
    summary: 'Union troops under Nathaniel Lyon drove pro-Confederate Missouri forces from Boonville on the Missouri River.',
    facts: ['Missouri was a border state. Its governor, Claiborne Fox Jackson, sided with the South.', 'Result: Union victory.'],
    sources: ['nps-boonville', 'slcl-1861', 'nps-border'], see: ['baltimore']
  },
  {
    id: 'hokes-run', short: 'Hoke\'s Run', title: "Hoke's Run", date: '1861-07-02', kind: 'battle',
    place: { name: "Hoke's Run, near Martinsburg", at: [-77.89, 39.548], exact: false }, levels: ['region'],
    summary: "Robert Patterson's Union army crossed the Potomac and pushed back Confederates under Thomas J. Jackson, who had orders only to slow the advance.",
    facts: ['Patterson occupied Martinsburg on July 3, then stayed there until mid-July.', 'When Patterson pulled back, Johnston’s Confederate army in the Shenandoah Valley was free to go help Beauregard at Manassas.', 'Result: Union victory.'],
    sources: ['nps-hokesrun'], see: ['bull-run']
  },
  {
    id: 'rich-mountain', short: 'Rich Mountain', title: 'Rich Mountain', date: '1861-07-11', kind: 'battle',
    place: { name: 'Rich Mountain, western Virginia', at: [-79.933, 38.87], exact: false }, levels: ['region'],
    summary: 'George McClellan’s Union troops sent a force along a mountain path behind the Confederates and broke their line in western Virginia.',
    facts: ['The Confederate commander, John Pegram, surrendered two days later.', 'The win helped McClellan rise to command of the Union\u2019s Army of the Potomac.', 'Result: Union victory.'],
    numbers: [
      { label: 'Union casualties', value: 74, asOf: '1861-07-11', source: 'nps-richmtn' },
      { label: 'Confederate casualties', value: 88, asOf: '1861-07-11', source: 'nps-richmtn' }
    ],
    sources: ['nps-richmtn', 'slcl-1861'], see: ['philippi', 'bull-run']
  },
  {
    id: 'bull-run', short: 'Bull Run', title: 'First Battle of Bull Run (Manassas)', date: '1861-07-21', kind: 'battle',
    place: { name: 'Bull Run, near Manassas Junction, Virginia', at: [-77.5216, 38.8135], exact: true }, levels: ['country', 'region'],
    summary: 'The first big battle of the war. A Union army marched from Washington to attack the Confederates at Manassas Junction and was beaten.',
    facts: [
      'Union: Gen. Irvin McDowell. Confederate: Gen. P. G. T. Beauregard, joined by Gen. Joseph E. Johnston’s army.',
      'Johnston slipped away from a Union army in the Shenandoah Valley and moved his brigades by the Manassas Gap Railroad. Most arrived July 20 and 21.',
      'Fighting opened on Matthews Hill in the morning. In the afternoon the Confederate line held on Henry Hill.',
      'The Union retreat turned into a rout. By daybreak on July 22 the army was back behind the defenses of Washington.',
      'The Confederates were too disorganized to follow.'
    ],
    numbers: [
      { label: 'Union army as it marched out', value: 35000, about: true, unit: 'men', asOf: '1861-07-16', source: 'nps-manassas' },
      { label: 'Beauregard’s army', value: 22000, about: true, unit: 'men', asOf: '1861-07-16', source: 'nps-manassas' },
      { label: 'Johnston’s army', value: 10000, about: true, unit: 'men', asOf: '1861-07-18', source: 'nps-manassas' },
      { label: 'Union casualties', value: 2896, unit: 'killed, wounded, and missing', asOf: '1861-07-21', source: 'nps-manassas-cwsac' },
      { label: 'Confederate casualties', value: 1982, unit: 'killed, wounded, and missing', asOf: '1861-07-21', source: 'nps-manassas-cwsac' }
    ],
    sources: ['nps-manassas', 'nps-manassas-cwsac'], see: ['hokes-run', 'rich-mountain'],
    view: { center: [-77.75, 38.95], zoom: 8.3 }
  }
];
