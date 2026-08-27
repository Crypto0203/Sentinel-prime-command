/**
 * SENTINEL PRIME - LIVE WEBCAMS & MILITARY AIR RECONNAISSANCE CONTROLLER
 */

import { LIVE_WEBCAMS_DATA, MILITARY_AIR_SORTIES } from '../data/webcamsAndReconData.js';
import { soundFx } from './audioAlerts.js';

export class WebcamsAndReconController {
  constructor(onSelectLocation) {
    this.onSelectLocation = onSelectLocation;
    this.modalBackdrop = document.getElementById('webcamModalBackdrop');
    this.gridContainer = document.getElementById('webcamGridContainer');
    this.reconListContainer = document.getElementById('airReconListContainer');
    this.currentLayout = 'grid-2x2'; // 'single', 'grid-2x2', 'grid-all'
    this.activeCamIndex = 0;

    this.init();
  }

  init() {
    this.setupListeners();
    this.renderReconSorties();
  }

  setupListeners() {
    // Open Webcams Modal Button in Header
    const openBtn = document.getElementById('openWebcamsModal');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        soundFx.playClick();
        this.openModal();
      });
    }

    // Close Modal Button
    const closeBtn = document.getElementById('closeWebcamsModal');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeModal());
    }

    if (this.modalBackdrop) {
      this.modalBackdrop.addEventListener('click', (e) => {
        if (e.target === this.modalBackdrop) this.closeModal();
      });
    }

    // Layout Switchers
    document.querySelectorAll('.cam-layout-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.cam-layout-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.currentLayout = e.currentTarget.dataset.layout;
        soundFx.playClick();
        this.renderWebcamGrid();
      });
    });
  }

  openModal() {
    if (!this.modalBackdrop) return;
    this.modalBackdrop.classList.remove('hidden');
    this.renderWebcamGrid();
  }

  closeModal() {
    if (!this.modalBackdrop) return;
    this.modalBackdrop.classList.add('hidden');
    // Stop iframe videos on close to save bandwidth
    if (this.gridContainer) this.gridContainer.innerHTML = '';
  }

  renderWebcamGrid() {
    if (!this.gridContainer) return;

    let camsToRender = LIVE_WEBCAMS_DATA;
    if (this.currentLayout === 'single') {
      camsToRender = [LIVE_WEBCAMS_DATA[this.activeCamIndex]];
    } else if (this.currentLayout === 'grid-2x2') {
      camsToRender = LIVE_WEBCAMS_DATA.slice(0, 4);
    }

    this.gridContainer.className = `webcam-video-grid layout-${this.currentLayout}`;
    this.gridContainer.innerHTML = camsToRender.map(cam => `
      <div class="webcam-cell" data-lat="${cam.lat}" data-lng="${cam.lng}">
        <div class="cell-hud-header">
          <div class="cell-title">
            <span class="live-rec-dot"></span>
            <strong>${cam.title}</strong> &bull; <span class="text-dim">${cam.location}</span>
          </div>
          <div class="cell-actions">
            <span class="cell-status">${cam.status}</span>
            <button class="cell-fly-btn" data-lat="${cam.lat}" data-lng="${cam.lng}" title="Fly to Location">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="2" x2="12" y2="22"></line>
                <line x1="2" y1="12" x2="22" y2="12"></line>
              </svg>
              FLY TO
            </button>
          </div>
        </div>
        <div class="video-frame-wrapper">
          <iframe 
            src="${cam.embedUrl}" 
            title="${cam.title}" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
        </div>
      </div>
    `).join('');

    // Attach fly-to listeners on webcam cells
    this.gridContainer.querySelectorAll('.cell-fly-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const lat = parseFloat(btn.dataset.lat);
        const lng = parseFloat(btn.dataset.lng);
        if (!isNaN(lat) && !isNaN(lng) && (lat !== 0 || lng !== 0)) {
          this.closeModal();
          this.onSelectLocation(lat, lng, 7);
        }
      });
    });
  }

  // Render Military Air Reconnaissance List in Right Sidebar Tab
  renderReconSorties() {
    if (!this.reconListContainer) return;

    this.reconListContainer.innerHTML = MILITARY_AIR_SORTIES.map(sortie => `
      <div class="sortie-card" data-lat="${sortie.lat}" data-lng="${sortie.lng}">
        <div class="sortie-header">
          <div class="sortie-callsign">
            <span class="radar-ping-cyan"></span>
            <strong>${sortie.callsign}</strong>
            <span class="aircraft-type">${sortie.aircraft}</span>
          </div>
          <span class="sortie-squawk">SQK: ${sortie.squawk}</span>
        </div>
        <div class="sortie-sector">${sortie.sector}</div>
        <div class="sortie-telemetry">
          <span>ALT: <strong class="text-cyan">${sortie.altitude}</strong></span>
          <span>SPD: <strong>${sortie.speed}</strong></span>
          <span>HDG: <strong>${sortie.heading}</strong></span>
        </div>
      </div>
    `).join('');

    this.reconListContainer.querySelectorAll('.sortie-card').forEach(card => {
      card.addEventListener('click', () => {
        const lat = parseFloat(card.dataset.lat);
        const lng = parseFloat(card.dataset.lng);
        if (!isNaN(lat) && !isNaN(lng)) {
          this.onSelectLocation(lat, lng, 6);
        }
      });
    });
  }
}
