// Chapters: the buttons under the timeline. Each one sets the date and moves the map.
// view.center is [longitude, latitude]. Zoom 3.5 shows the whole country, 8 a region, 11 a harbor.
window.CW = window.CW || {};
CW.chapters = [
  { id: 'election', title: 'Lincoln elected', date: '1860-11-06', event: 'election-1860', view: { center: [-92, 38.5], zoom: 3.4 } },
  { id: 'secession', title: 'Deep South leaves', date: '1861-02-01', event: 'deep-south', view: { center: [-88, 33], zoom: 4.1 } },
  { id: 'confederacy', title: 'Confederacy forms', date: '1861-02-09', event: 'montgomery', view: { center: [-86, 34], zoom: 4.1 } },
  { id: 'sumter', title: 'Fort Sumter', date: '1861-04-12', event: 'fort-sumter', view: { center: [-79.885, 32.752], zoom: 11.2 } },
  { id: 'sides', title: 'Choosing sides', date: '1861-06-08', event: 'upper-south', view: { center: [-84, 36.5], zoom: 4.5 } },
  { id: 'first-fights', title: 'First fights', date: '1861-07-11', event: 'rich-mountain', view: { center: [-79.5, 38.6], zoom: 6.4 } },
  { id: 'bull-run', title: 'Bull Run', date: '1861-07-21', event: 'bull-run', view: { center: [-77.75, 38.95], zoom: 8.3 } }
];

// Places that get a name on the map (not events). levels: which zoom levels show the name.
CW.places = [
  { name: 'Washington', at: [-77.0369, 38.9072], levels: ['country', 'region'], capital: 'US' },
  { name: 'Montgomery', at: [-86.3006, 32.3777], levels: ['region'], capital: 'CS-early' },
  { name: 'Richmond', at: [-77.436, 37.5407], levels: ['region'] },
  { name: 'Charleston', at: [-79.9311, 32.7765], levels: ['region', 'closeup'] },
  { name: 'Baltimore', at: [-76.6122, 39.2904], levels: ['region'] },
  { name: 'Manassas Junction', at: [-77.4753, 38.7509], levels: ['region'] },
  { name: 'Centreville', at: [-77.4289, 38.8404], levels: ['region'] },
  { name: 'Winchester', at: [-78.1633, 39.1857], levels: ['region'] },
  { name: 'Harpers Ferry', at: [-77.7389, 39.3254], levels: ['region'] },
  { name: 'Martinsburg', at: [-77.9639, 39.4562], levels: ['region'] },
  { name: 'St. Louis', at: [-90.1994, 38.627], levels: ['region'] },
  { name: 'New Orleans', at: [-90.0715, 29.9511], levels: ['region'] },
  { name: 'New York', at: [-74.006, 40.7128], levels: ['region'] },
  { name: 'Fort Sumter', at: [-79.8747, 32.7523], levels: ['closeup'], big: true },
  { name: "Sullivan's Island", at: [-79.84, 32.765], levels: ['closeup'], water: false, quiet: true },
  { name: 'James Island', at: [-79.93, 32.73], levels: ['closeup'], quiet: true },
  { name: 'Morris Island', at: [-79.893, 32.705], levels: ['closeup'], quiet: true },
  { name: 'Charleston Harbor', at: [-79.895, 32.765], levels: ['closeup'], quiet: true, water: true },
  { name: 'Atlantic Ocean', at: [-79.79, 32.71], levels: ['closeup'], quiet: true, water: true },
  { name: 'Potomac River', at: [-77.25, 38.62], levels: ['region'], quiet: true, water: true },
  { name: 'Mississippi River', at: [-91.2, 33.2], levels: ['country'], quiet: true, water: true },
  { name: 'Gulf of Mexico', at: [-90, 26.8], levels: ['country'], quiet: true, water: true },
  { name: 'Atlantic Ocean', at: [-71, 33.5], levels: ['country'], quiet: true, water: true }
];
