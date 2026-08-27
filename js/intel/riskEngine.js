/**
 * SENTINEL PRIME - COUNTRY INSTABILITY & STRATEGIC CHOKEPOINTS RISK ENGINE
 */

import { COUNTRY_INSTABILITY_DATA, STRATEGIC_CHOKEPOINTS } from '../data/mockIntelData.js';

export class RiskEngineController {
  constructor(instabilityListId, chokepointListId, onSelectLocation) {
    this.instabilityContainer = document.getElementById(instabilityListId);
    this.chokepointContainer = document.getElementById(chokepointListId);
    this.onSelectLocation = onSelectLocation;

    this.init();
  }

  init() {
    this.renderInstabilityList();
    this.renderChokepoints();
  }

  renderInstabilityList() {
    if (!this.instabilityContainer) return;

    this.instabilityContainer.innerHTML = COUNTRY_INSTABILITY_DATA.map(item => {
      let fillClass = 'fill-low';
      if (item.score >= 80) fillClass = 'fill-high';
      else if (item.score >= 65) fillClass = 'fill-med';

      return `
        <div class="instability-row" data-lat="${item.lat}" data-lng="${item.lng}">
          <div class="country-name-cell">
            <span class="country-flag">${item.flag}</span>
            <span>${item.country}</span>
          </div>
          <div class="risk-bar-wrapper">
            <div class="risk-progress-bar">
              <div class="risk-progress-fill ${fillClass}" style="width: ${item.score}%;"></div>
            </div>
            <span class="risk-score">${item.score}</span>
          </div>
        </div>
      `;
    }).join('');

    this.instabilityContainer.querySelectorAll('.instability-row').forEach(row => {
      row.addEventListener('click', () => {
        const lat = parseFloat(row.dataset.lat);
        const lng = parseFloat(row.dataset.lng);
        if (!isNaN(lat) && !isNaN(lng)) {
          this.onSelectLocation(lat, lng);
        }
      });
    });
  }

  renderChokepoints() {
    if (!this.chokepointContainer) return;

    this.chokepointContainer.innerHTML = STRATEGIC_CHOKEPOINTS.map(ch => {
      let statusClass = 'choke-normal';
      if (ch.risk === 'HIGH') statusClass = 'choke-high';
      else if (ch.risk === 'MED') statusClass = 'choke-med';

      return `
        <div class="chokepoint-item" data-lat="${ch.lat}" data-lng="${ch.lng}">
          <span class="choke-name">${ch.name}</span>
          <span class="choke-status-pill ${statusClass}">${ch.risk} RISK &bull; ${ch.status}</span>
        </div>
      `;
    }).join('');

    this.chokepointContainer.querySelectorAll('.chokepoint-item').forEach(item => {
      item.addEventListener('click', () => {
        const lat = parseFloat(item.dataset.lat);
        const lng = parseFloat(item.dataset.lng);
        if (!isNaN(lat) && !isNaN(lng)) {
          this.onSelectLocation(lat, lng);
        }
      });
    });
  }
}
