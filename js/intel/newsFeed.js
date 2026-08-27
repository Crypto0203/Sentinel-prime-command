/**
 * SENTINEL PRIME - REAL-TIME INTELLIGENCE WIRE FEED
 */

import { LIVE_INTEL_EVENTS } from '../data/mockIntelData.js';
import { soundFx } from '../ui/audioAlerts.js';

export class NewsFeedController {
  constructor(containerId, onSelectLocation) {
    this.container = document.getElementById(containerId);
    this.counterBadge = document.getElementById('intelCountBadge');
    this.onSelectLocation = onSelectLocation;
    this.currentFilter = 'all';
    this.events = [...LIVE_INTEL_EVENTS];

    this.init();
  }

  init() {
    this.render();
    this.setupFilters();
    this.startLiveSimulation();
  }

  setupFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        tabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        this.currentFilter = e.target.dataset.filter;
        soundFx.playClick();
        this.render();
      });
    });
  }

  render() {
    if (!this.container) return;

    const filtered = this.currentFilter === 'all' 
      ? this.events 
      : this.events.filter(e => e.category === this.currentFilter);

    if (this.counterBadge) {
      this.counterBadge.textContent = `LIVE: ${this.events.length} EVENTS`;
    }

    this.container.innerHTML = filtered.map(item => `
      <div class="intel-card" data-lat="${item.lat}" data-lng="${item.lng}">
        <div class="intel-card-header">
          <span class="threat-tag threat-${item.threat}">${item.threat}</span>
          <span class="intel-time">${item.time}</span>
        </div>
        <div class="intel-title">${item.title}</div>
        <div class="intel-footer">
          <span class="intel-source">${item.source}</span>
          <span class="intel-cat">${item.category.toUpperCase()}</span>
        </div>
      </div>
    `).join('');

    // Attach click listeners to jump coordinates on map
    this.container.querySelectorAll('.intel-card').forEach(card => {
      card.addEventListener('click', () => {
        const lat = parseFloat(card.dataset.lat);
        const lng = parseFloat(card.dataset.lng);
        if (!isNaN(lat) && !isNaN(lng)) {
          this.onSelectLocation(lat, lng);
        }
      });
    });
  }

  // Periodic simulation of breaking intelligence wire alerts
  startLiveSimulation() {
    const simulationPool = [
      { category: 'maritime', threat: 'critical', title: 'NAVAREA warning issued for unexploded ordnance in Red Sea shipping channel', source: 'UKMTO' },
      { category: 'conflict', threat: 'elevated', title: 'Air defense interceptor launched from coastal battery; radar track neutralized', source: 'OSINT TELEMETRY' },
      { category: 'cyber', threat: 'critical', title: 'Targeted spear-phishing campaigns detected against maritime port logistics operators', source: 'CISA ADVISORY' },
      { category: 'energy', threat: 'guarded', title: 'Commercial crude tanker completes escorted transit through Strait of Hormuz', source: 'REUTERS MARITIME' }
    ];

    setInterval(() => {
      const randomItem = simulationPool[Math.floor(Math.random() * simulationPool.length)];
      const newEvent = {
        id: 'sim_' + Date.now(),
        ...randomItem,
        time: 'Just now',
        lat: 20 + (Math.random() * 20 - 10),
        lng: 50 + (Math.random() * 20 - 10)
      };

      this.events.unshift(newEvent);
      if (this.events.length > 25) this.events.pop();

      if (randomItem.threat === 'critical') {
        soundFx.playWarningTone();
      }
      this.render();
    }, 45000); // Trigger periodic pulse
  }
}
