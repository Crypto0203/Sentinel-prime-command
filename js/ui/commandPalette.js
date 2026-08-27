/**
 * SENTINEL PRIME - QUICK JUMP COMMAND PALETTE (Ctrl + K)
 */

import { CONFLICT_HOTSPOTS, STRATEGIC_CHOKEPOINTS, NAVAL_FLEETS, COUNTRY_INSTABILITY_DATA } from '../data/mockIntelData.js';
import { soundFx } from './audioAlerts.js';

export class CommandPaletteController {
  constructor(onSelectLocation) {
    this.backdrop = document.getElementById('commandModalBackdrop');
    this.input = document.getElementById('commandInput');
    this.resultsContainer = document.getElementById('commandResults');
    this.triggerBtn = document.getElementById('openCommandPalette');
    this.closeBtn = document.getElementById('closeCommandPalette');
    this.onSelectLocation = onSelectLocation;

    this.allSearchableItems = this.buildSearchIndex();
    this.init();
  }

  buildSearchIndex() {
    const items = [];

    CONFLICT_HOTSPOTS.forEach(c => items.push({ name: c.name, type: 'CONFLICT', lat: c.lat, lng: c.lng, desc: c.category }));
    STRATEGIC_CHOKEPOINTS.forEach(ch => items.push({ name: ch.name, type: 'CHOKEPOINT', lat: ch.lat, lng: ch.lng, desc: ch.transitShare }));
    NAVAL_FLEETS.forEach(n => items.push({ name: n.name, type: 'NAVAL ASSET', lat: n.lat, lng: n.lng, desc: n.status }));
    COUNTRY_INSTABILITY_DATA.forEach(ci => items.push({ name: ci.country, type: 'INSTABILITY', lat: ci.lat, lng: ci.lng, desc: `Risk: ${ci.score}/100` }));

    return items;
  }

  init() {
    if (this.triggerBtn) {
      this.triggerBtn.addEventListener('click', () => this.open());
    }

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.backdrop) {
      this.backdrop.addEventListener('click', (e) => {
        if (e.target === this.backdrop) this.close();
      });
    }

    // Keyboard shortcut (Ctrl + K or Cmd + K, and Esc)
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.open();
      } else if (e.key === 'Escape' && !this.backdrop.classList.contains('hidden')) {
        this.close();
      }
    });

    if (this.input) {
      this.input.addEventListener('input', (e) => this.handleSearch(e.target.value));
    }
  }

  open() {
    if (!this.backdrop) return;
    soundFx.playClick();
    this.backdrop.classList.remove('hidden');
    this.input.value = '';
    this.handleSearch('');
    setTimeout(() => this.input.focus(), 50);
  }

  close() {
    if (!this.backdrop) return;
    this.backdrop.classList.add('hidden');
  }

  handleSearch(query) {
    if (!this.resultsContainer) return;
    const clean = query.trim().toLowerCase();

    // Check if query is direct coordinates (e.g. "25.2, 55.3")
    const coordMatch = clean.match(/^(-?\d+(\.\d+)?),\s*(-?\d+(\.\d+)?)$/);
    if (coordMatch) {
      const lat = parseFloat(coordMatch[1]);
      const lng = parseFloat(coordMatch[3]);
      this.resultsContainer.innerHTML = `
        <div class="command-result-item" data-lat="${lat}" data-lng="${lng}">
          <div class="result-item-main">
            <span class="result-item-name">Fly To Coordinates [${lat}, ${lng}]</span>
            <span class="result-item-type">GEO COORDINATE</span>
          </div>
          <span class="result-item-coord">DIRECT TARGET</span>
        </div>
      `;
      this.attachResultListeners();
      return;
    }

    const filtered = clean === '' 
      ? this.allSearchableItems.slice(0, 10) 
      : this.allSearchableItems.filter(i => i.name.toLowerCase().includes(clean) || i.type.toLowerCase().includes(clean)).slice(0, 12);

    if (filtered.length === 0) {
      this.resultsContainer.innerHTML = `<div style="padding: 16px; text-align: center; color: #64748b; font-family: var(--font-mono); font-size: 11px;">No target assets or coordinates found.</div>`;
      return;
    }

    this.resultsContainer.innerHTML = filtered.map(item => `
      <div class="command-result-item" data-lat="${item.lat}" data-lng="${item.lng}">
        <div class="result-item-main">
          <span class="result-item-name">${item.name}</span>
          <span class="result-item-type">${item.type}</span>
        </div>
        <span class="result-item-coord">${item.lat.toFixed(2)}°, ${item.lng.toFixed(2)}°</span>
      </div>
    `).join('');

    this.attachResultListeners();
  }

  attachResultListeners() {
    this.resultsContainer.querySelectorAll('.command-result-item').forEach(el => {
      el.addEventListener('click', () => {
        const lat = parseFloat(el.dataset.lat);
        const lng = parseFloat(el.dataset.lng);
        if (!isNaN(lat) && !isNaN(lng)) {
          this.close();
          this.onSelectLocation(lat, lng);
        }
      });
    });
  }
}
