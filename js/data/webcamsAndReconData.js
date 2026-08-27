/**
 * SENTINEL PRIME - LIVE WEBCAMS & MILITARY AIR RECONNAISSANCE DATASETS
 * 100% Public, unclassified OSINT & Open CCTV Feeds
 */

export const LIVE_WEBCAMS_DATA = [
  {
    id: 'cam_tokyo',
    title: 'Tokyo Shinjuku Crossing Live',
    region: 'EAST ASIA',
    location: 'Tokyo, Japan',
    category: 'PACIFIC HUB',
    embedUrl: 'https://www.youtube-nocookie.com/embed/DjdUEyjx8GM?autoplay=1&mute=1&controls=0&playsinline=1',
    status: 'ONLINE',
    lat: 35.69,
    lng: 139.70
  },
  {
    id: 'cam_panama',
    title: 'Panama Canal Miraflores Locks',
    region: 'AMERICAS',
    location: 'Panama City, Panama',
    category: 'CHOKEPOINT CCTV',
    embedUrl: 'https://www.youtube-nocookie.com/embed/1EiC9bvVGnk?autoplay=1&mute=1&controls=0&playsinline=1',
    status: 'ONLINE',
    lat: 8.99,
    lng: -79.59
  },
  {
    id: 'cam_iss',
    title: 'NASA Earth Views from Orbit',
    region: 'ORBITAL SPACE',
    location: 'Low Earth Orbit (408 km)',
    category: 'SATELLITE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/xRPjKOm5614?autoplay=1&mute=1&controls=0&playsinline=1',
    status: 'ONLINE',
    lat: 0,
    lng: 0
  },
  {
    id: 'cam_times_square',
    title: 'New York Times Square 4K Cam',
    region: 'NORTH AMERICA',
    location: 'New York, USA',
    category: 'FINANCIAL HUB',
    embedUrl: 'https://www.youtube-nocookie.com/embed/1-iS7LArMPA?autoplay=1&mute=1&controls=0&playsinline=1',
    status: 'ONLINE',
    lat: 40.75,
    lng: -73.98
  },
  {
    id: 'cam_shibuya',
    title: 'Shibuya Crossing 24/7 Cam',
    region: 'EAST ASIA',
    location: 'Tokyo, Japan',
    category: 'STRATEGIC PORT',
    embedUrl: 'https://www.youtube-nocookie.com/embed/H-3c_yX3KqY?autoplay=1&mute=1&controls=0&playsinline=1',
    status: 'ONLINE',
    lat: 35.65,
    lng: 139.70
  },
  {
    id: 'cam_venice',
    title: 'Venice Grand Canal Maritime Cam',
    region: 'SOUTHERN EUROPE',
    location: 'Venice, Italy',
    category: 'MARITIME CCTV',
    embedUrl: 'https://www.youtube-nocookie.com/embed/ph1vpnYIxJk?autoplay=1&mute=1&controls=0&playsinline=1',
    status: 'ONLINE',
    lat: 45.43,
    lng: 12.33
  }
];

export const MILITARY_AIR_SORTIES = [
  {
    callsign: 'FORTE12',
    aircraft: 'Northrop Grumman RQ-4B Global Hawk',
    type: 'High-Altitude Reconnaissance UAV',
    operator: 'United States Air Force',
    altitude: '53,200 FT',
    speed: '340 KTS',
    squawk: '7720',
    sector: 'Black Sea Littoral (Neutral Airspace)',
    lat: 43.80,
    lng: 34.20,
    heading: '085° E'
  },
  {
    callsign: 'HOMER71',
    aircraft: 'Boeing RC-135W Rivet Joint',
    type: 'Electronic Signals Intelligence (SIGINT)',
    operator: 'Royal Air Force / USAF',
    altitude: '32,000 FT',
    speed: '460 KTS',
    squawk: '1400',
    sector: 'Baltic Sea / Suwalki Corridor',
    lat: 56.40,
    lng: 19.80,
    heading: '190° S'
  },
  {
    callsign: 'MAGIC01',
    aircraft: 'Boeing E-3A Sentry (AWACS)',
    type: 'Airborne Early Warning & Control',
    operator: 'NATO Early Warning Force',
    altitude: '29,500 FT',
    speed: '410 KTS',
    squawk: '3621',
    sector: 'Eastern Poland / NATO Air Shield',
    lat: 51.80,
    lng: 23.40,
    heading: '340° NNW'
  },
  {
    callsign: 'PELICAN24',
    aircraft: 'Boeing P-8A Poseidon',
    type: 'Maritime Patrol & Anti-Submarine Warfare',
    operator: 'US Navy Fleet Support',
    altitude: '24,000 FT',
    speed: '390 KTS',
    squawk: '5214',
    sector: 'Southern Red Sea / Bab-el-Mandeb',
    lat: 13.60,
    lng: 42.90,
    heading: '145° SE'
  },
  {
    callsign: 'IRON99',
    aircraft: 'Boeing KC-135R Stratotanker',
    type: 'Aerial Refueling & Logistics Tanker',
    operator: 'USAF / Coalition Support',
    altitude: '26,000 FT',
    speed: '430 KTS',
    squawk: '4201',
    sector: 'Northern Persian Gulf Air Track',
    lat: 28.10,
    lng: 50.40,
    heading: '270° W'
  },
  {
    callsign: 'COSMOS4',
    aircraft: 'General Atomics MQ-9A Reaper',
    type: 'Medium Altitude Long Endurance ISR UAV',
    operator: 'Pacific Command Recon Group',
    altitude: '21,000 FT',
    speed: '220 KTS',
    squawk: '1240',
    sector: 'Luzon Strait / Bashi Channel',
    lat: 20.80,
    lng: 121.20,
    heading: '045° NE'
  }
];
