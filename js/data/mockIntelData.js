/**
 * SENTINEL PRIME - GEOSPATIAL INTELLIGENCE & TELEMETRY DATASETS
 * Unclassified Open Source Intelligence (OSINT) Aggregations
 */

export const CONFLICT_HOTSPOTS = [
  {
    id: 'c1',
    name: 'Strait of Hormuz Defense Corridor',
    category: 'MARITIME CONFLICT',
    threat: 'critical',
    lat: 26.56,
    lng: 56.25,
    description: 'Heightened naval interception alerts. Electronic countermeasures and GPS jamming reported in the northern shipping lane.',
    timestamp: '12m ago',
    source: 'CENTCOM / UKMTO'
  },
  {
    id: 'c2',
    name: 'Southern Red Sea & Bab-el-Mandeb',
    category: 'ANTI-SHIP THREAT',
    threat: 'critical',
    lat: 12.58,
    lng: 43.33,
    description: 'Commercial shipping diversions active. Coalition task force escorting container vessels. 3 drone reconnaissance sorties tracked.',
    timestamp: '28m ago',
    source: 'EUNAVFOR ASPIDES'
  },
  {
    id: 'c3',
    name: 'Taiwan Strait Air Defense Zone',
    category: 'STRATEGIC POSTURE',
    threat: 'elevated',
    lat: 24.20,
    lng: 119.50,
    description: 'Joint combat readiness patrol detected. 28 military aircraft entered southwestern ADIZ sector over the past 24 hours.',
    timestamp: '45m ago',
    source: 'MND TAIWAN'
  },
  {
    id: 'c4',
    name: 'Eastern Europe / Black Sea Littoral',
    category: 'ACTIVE COMBAT ZONE',
    threat: 'critical',
    lat: 46.48,
    lng: 30.72,
    description: 'Heavy air defense engagements reported near maritime export terminals. Grain corridor security patrols ongoing.',
    timestamp: '1h ago',
    source: 'ISW / OSINT WIRE'
  },
  {
    id: 'c5',
    name: 'Baltic Sea Critical Infrastructure Zone',
    category: 'HYBRID & CYBER',
    threat: 'elevated',
    lat: 55.30,
    lng: 19.50,
    description: 'Enhanced maritime surveillance over subsea power interconnectors and gas pipelines following GNSS spoofing anomalies.',
    timestamp: '2h ago',
    source: 'NATO JFC BRUNSSUM'
  },
  {
    id: 'c6',
    name: 'Korean Demilitarized Zone & Yellow Sea',
    category: 'BORDER READINESS',
    threat: 'guarded',
    lat: 37.95,
    lng: 126.68,
    description: 'Artillery readiness drills along Northern Limit Line. Satellite radar shows unannounced logistics mobilization.',
    timestamp: '3h ago',
    source: 'ROK JCS'
  }
];

export const STRATEGIC_CHOKEPOINTS = [
  { id: 'ch1', name: 'Strait of Hormuz', lat: 26.56, lng: 56.25, transitShare: '21% Global Oil', risk: 'HIGH', status: 'ESCORT REQUIRED' },
  { id: 'ch2', name: 'Bab-el-Mandeb', lat: 12.58, lng: 43.33, transitShare: '12% Global Trade', risk: 'HIGH', status: 'DIVERTING' },
  { id: 'ch3', name: 'Suez Canal', lat: 30.70, lng: 32.34, transitShare: '10% Global Maritime', risk: 'MED', status: 'CONVOYS NORMAL' },
  { id: 'ch4', name: 'Strait of Malacca', lat: 1.29, lng: 103.85, transitShare: '25% Global Goods', risk: 'LOW', status: 'CLEAR PASSAGE' },
  { id: 'ch5', name: 'Panama Canal', lat: 9.08, lng: -79.68, transitShare: '5% World Commerce', risk: 'MED', status: 'DRAFT RESTRICTIONS' },
  { id: 'ch6', name: 'Bosphorus Strait', lat: 41.12, lng: 29.08, transitShare: 'Black Sea Grain & Oil', risk: 'LOW', status: 'CONTROLLED' }
];

export const NAVAL_FLEETS = [
  { id: 'nv1', name: 'USS Theodore Roosevelt (CVN-71) CSG', type: 'Carrier Strike Group', lat: 21.40, lng: 62.50, status: 'Active Patrol - Arabian Sea' },
  { id: 'nv2', name: 'USS Gerald R. Ford (CVN-78) CSG', type: 'Carrier Strike Group', lat: 34.80, lng: 24.10, status: 'Eastern Mediterranean Deployment' },
  { id: 'nv3', name: 'Shandong (17) Strike Group', type: 'Aircraft Carrier Group', lat: 18.25, lng: 114.30, status: 'South China Sea Drills' },
  { id: 'nv4', name: 'HMS Queen Elizabeth (R08) Task Group', type: 'Carrier Task Force', lat: 58.40, lng: 1.50, status: 'North Sea NATO Exercises' },
  { id: 'nv5', name: 'Charles de Gaulle (R91) CSG', type: 'Carrier Strike Group', lat: 39.50, lng: 10.20, status: 'Central Mediterranean Patrol' }
];

export const SUBSEA_CABLES = [
  { name: 'SEA-ME-WE 6 (Europe-Asia)', path: [[51.5, 0.1], [36.1, -5.3], [31.2, 29.9], [12.5, 43.3], [1.3, 103.8], [22.3, 114.1]] },
  { name: 'Transatlantic FASTER & Grace Hopper', path: [[40.7, -74.0], [50.8, -1.2], [48.8, 2.3]] },
  { name: 'Asia-Pacific Gateway (APG)', path: [[35.6, 139.7], [22.3, 114.1], [10.8, 106.6], [1.3, 103.8]] },
  { name: '2Africa Global Subsea Ring', path: [[36.1, -5.3], [14.7, -17.4], [-33.9, 18.4], [-4.0, 39.6], [12.5, 43.3], [31.2, 29.9]] }
];

export const SATELLITE_THERMAL_HOTSPOTS = [
  { id: 'sat1', name: 'Thermal Anomaly (Industrial)', lat: 52.3, lng: 39.8, intensity: 'High MW', source: 'VIIRS FIRMS' },
  { id: 'sat2', name: 'Thermal Bloom (Refinery Hub)', lat: 28.9, lng: 48.1, intensity: 'Severe MW', source: 'NASA Aqua' },
  { id: 'sat3', name: 'Maritime Exhaust Track', lat: 14.2, lng: 51.5, intensity: 'Moderate MW', source: 'Sentinel-3' },
  { id: 'sat4', name: 'Wildfire Defense Perimeter', lat: -32.5, lng: 149.2, intensity: 'Elevated MW', source: 'VIIRS FIRMS' }
];

export const MACRO_MARKET_TICKERS = [
  { symbol: 'BRENT CRUDE', price: '$82.45', delta: '+1.84%', positive: true },
  { symbol: 'NATURAL GAS', price: '$2.34', delta: '+3.12%', positive: true },
  { symbol: 'GOLD (XAU/USD)', price: '$2,748.20', delta: '+0.65%', positive: true },
  { symbol: 'US 10Y YIELD', price: '4.28%', delta: '-0.04%', positive: false },
  { symbol: 'DEFENSE INDEX (ITA)', price: '$148.90', delta: '+2.10%', positive: true },
  { symbol: 'SEMICONDUCTOR (SOX)', price: '$5,120.40', delta: '+1.45%', positive: true },
  { symbol: 'BITCOIN (BTC/USD)', price: '$67,850', delta: '-0.32%', positive: false },
  { symbol: 'EUR / USD', price: '1.0845', delta: '-0.15%', positive: false },
  { symbol: 'USD / JPY', price: '154.20', delta: '+0.28%', positive: true },
  { symbol: 'URANIUM (U3O8)', price: '$86.50', delta: '+1.15%', positive: true }
];

export const COUNTRY_INSTABILITY_DATA = [
  { country: 'Yemen / Red Sea Corridor', flag: '🇾🇪', score: 92, status: 'CRITICAL', lat: 15.55, lng: 48.51 },
  { country: 'Ukraine / Eastern Littoral', flag: '🇺🇦', score: 88, status: 'CRITICAL', lat: 48.37, lng: 31.16 },
  { country: 'Syria / Levant Sector', flag: '🇸🇾', score: 81, status: 'HIGH', lat: 34.80, lng: 38.99 },
  { country: 'Sudan / Horn of Africa', flag: '🇸🇩', score: 79, status: 'HIGH', lat: 12.86, lng: 30.21 },
  { country: 'Myanmar / Bay of Bengal', flag: '🇲🇲', score: 74, status: 'ELEVATED', lat: 21.91, lng: 95.95 },
  { country: 'Haiti / Caribbean Basin', flag: '🇭🇹', score: 71, status: 'ELEVATED', lat: 18.97, lng: -72.28 },
  { country: 'Taiwan Strait Zone', flag: '🇹🇼', score: 65, status: 'GUARDED', lat: 23.69, lng: 120.96 },
  { country: 'Baltic States / Suwalki Gap', flag: '🇱🇹', score: 54, status: 'GUARDED', lat: 54.68, lng: 25.27 },
  { country: 'Guyana / Essequibo Border', flag: '🇬🇾', score: 48, status: 'MONITORED', lat: 4.86, lng: -58.93 }
];

export const LIVE_INTEL_EVENTS = [
  {
    id: 'ie1',
    category: 'maritime',
    threat: 'critical',
    title: 'UKMTO reports suspicious approach 60NM southwest of Aden',
    source: 'MARITIME SECURITY DESK',
    time: '4m ago',
    lat: 12.2,
    lng: 44.5
  },
  {
    id: 'ie2',
    category: 'conflict',
    threat: 'critical',
    title: 'Precision air defense interception over central military hub',
    source: 'OSINT TELEMETRY',
    time: '11m ago',
    lat: 48.4,
    lng: 35.0
  },
  {
    id: 'ie3',
    category: 'cyber',
    threat: 'elevated',
    title: 'Distributed SCADA port scanning targeting European regional energy grid',
    source: 'CISA / ENISA BULLETIN',
    time: '18m ago',
    lat: 52.5,
    lng: 13.4
  },
  {
    id: 'ie4',
    category: 'energy',
    threat: 'elevated',
    title: 'OPEC+ scheduled output review amidst tanker insurance surcharges',
    source: 'ENERGY INTEL WIRE',
    time: '26m ago',
    lat: 24.7,
    lng: 46.7
  },
  {
    id: 'ie5',
    category: 'conflict',
    threat: 'guarded',
    title: 'Maritime exclusion zone declared for carrier group missile defense trials',
    source: 'PACIFIC COMMAND',
    time: '34m ago',
    lat: 20.1,
    lng: 122.5
  },
  {
    id: 'ie6',
    category: 'maritime',
    threat: 'guarded',
    title: 'Container vessel traffic rerouting via Cape of Good Hope increases by 14%',
    source: 'LLOYDS LIST INTELLIGENCE',
    time: '42m ago',
    lat: -34.3,
    lng: 18.4
  }
];
