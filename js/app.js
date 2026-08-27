/**
 * SENTINEL PRIME - GLOBAL INTELLIGENCE COMMAND ORCHESTRATOR
 */

import { Globe3DEngine } from './globe/globe3d.js';
import { TacticalMap2DEngine } from './globe/tacticalMap.js';
import { NewsFeedController } from './intel/newsFeed.js';
import { MarketTrackerController } from './intel/marketTracker.js';
import { RiskEngineController } from './intel/riskEngine.js';
import { CommandPaletteController } from './ui/commandPalette.js';
import { WebcamsAndReconController } from './ui/webcamsModal.js';
import { soundFx } from './ui/audioAlerts.js';
import { 
  CONFLICT_HOTSPOTS, 
  STRATEGIC_CHOKEPOINTS, 
  NAVAL_FLEETS, 
  SUBSEA_CABLES, 
  SATELLITE_THERMAL_HOTSPOTS 
} from './data/mockIntelData.js';
import { MILITARY_AIR_SORTIES } from './data/webcamsAndReconData.js';

class SentinelPrimeApp {
  constructor() {
    this.globeEngine = null;
    this.map2DEngine = null;
    this.currentViewMode = '3d'; // '3d' or '2d'

    this.activeLayers = {
      conflicts: true,
      naval: true,
      chokepoints: true,
      cables: true,
      satellites: true,
      airRecon: true
    };

    this.allDataMarkers = [
      ...CONFLICT_HOTSPOTS,
      ...STRATEGIC_CHOKEPOINTS,
      ...NAVAL_FLEETS,
      ...SATELLITE_THERMAL_HOTSPOTS,
      ...MILITARY_AIR_SORTIES.map(s => ({
        id: 'air_' + s.callsign,
        name: `${s.callsign} (${s.aircraft})`,
        category: 'MILITARY AIR RECON',
        threat: 'guarded',
        lat: s.lat,
        lng: s.lng,
        status: `${s.altitude} &bull; ${s.speed}`,
        description: `Active Reconnaissance sortie in ${s.sector}. Operator: ${s.operator}. Squawk Code: ${s.squawk}. Heading: ${s.heading}.`
      }))
    ];

    this.detailCard = document.getElementById('tacticalDetailCard');
    this.currentSelectedMarker = null;

    this.init();
  }

  init() {
    // 1. Initialize 3D Holographic Globe
    this.globeEngine = new Globe3DEngine('globe3dContainer', {
      onSelectMarker: (marker) => this.showDetailCard(marker),
      onCoordinateUpdate: (coords) => this.updateCoordinateHUD(coords)
    });

    // 2. Initialize 2D Tactical Map
    this.map2DEngine = new TacticalMap2DEngine('tacticalMapContainer', {
      onSelectMarker: (marker) => this.showDetailCard(marker),
      onCoordinateUpdate: (coords) => this.updateCoordinateHUD(coords)
    });

    // Populate initial data layers on both engines
    this.updateAllLayers();

    // 3. Initialize Intelligence Panels, Tickers, Webcams & Air Recon
    new NewsFeedController('intelFeedList', (lat, lng) => this.flyToLocation(lat, lng));
    new MarketTrackerController('marketTickerTrack');
    new RiskEngineController('countryInstabilityList', 'chokepointList', (lat, lng) => this.flyToLocation(lat, lng));
    new CommandPaletteController((lat, lng) => this.flyToLocation(lat, lng));
    new WebcamsAndReconController((lat, lng, zoom) => this.flyToLocation(lat, lng, zoom));

    // 4. Setup Controls & Listeners
    this.setupViewSwitcher();
    this.setupHotspots();
    this.setupLayerToggles();
    this.setupZoomControls();
    this.setupDetailCard();
    this.setupClocks();
    this.setupSettingsModal();
    this.setupAudioToggle();
    this.setupRightSidebarTabs();

    // Play subtle welcome sound
    setTimeout(() => soundFx.playLockPing(), 600);
  }

  updateAllLayers() {
    if (this.globeEngine) {
      this.globeEngine.renderMarkers(this.allDataMarkers, this.activeLayers);
      if (this.activeLayers.cables) {
        this.globeEngine.renderSubseaCables(SUBSEA_CABLES);
      } else {
        this.globeEngine.renderSubseaCables([]);
      }
    }

    if (this.map2DEngine) {
      this.map2DEngine.renderMarkers(this.allDataMarkers, this.activeLayers);
      if (this.activeLayers.cables) {
        this.map2DEngine.renderSubseaCables(SUBSEA_CABLES);
      } else {
        this.map2DEngine.renderSubseaCables([]);
      }
    }
  }

  flyToLocation(lat, lng, zoomOrAltitude) {
    if (this.currentViewMode === '3d') {
      this.globeEngine.flyTo(lat, lng, zoomOrAltitude || 260);
    } else {
      this.map2DEngine.flyTo(lat, lng, zoomOrAltitude || 7);
    }
  }

  // Switch between 3D Holographic Globe and 2D Tactical Vector Map
  setupViewSwitcher() {
    const btn3D = document.getElementById('viewMode3D');
    const btn2D = document.getElementById('viewMode2D');
    const globeContainer = document.getElementById('globe3dContainer');
    const mapContainer = document.getElementById('tacticalMapContainer');

    btn3D.addEventListener('click', () => {
      if (this.currentViewMode === '3d') return;
      this.currentViewMode = '3d';
      btn3D.classList.add('active');
      btn2D.classList.remove('active');
      globeContainer.classList.remove('hidden');
      mapContainer.classList.add('hidden');
      soundFx.playClick();
      this.globeEngine.handleResize();
    });

    btn2D.addEventListener('click', () => {
      if (this.currentViewMode === '2d') return;
      this.currentViewMode = '2d';
      btn2D.classList.add('active');
      btn3D.classList.remove('active');
      mapContainer.classList.remove('hidden');
      globeContainer.classList.add('hidden');
      soundFx.playClick();
      this.map2DEngine.invalidateSize();
    });
  }

  // Hotspots fly-to chips
  setupHotspots() {
    document.querySelectorAll('.hotspot-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const lat = parseFloat(chip.dataset.lat);
        const lng = parseFloat(chip.dataset.lng);
        const zoom = parseFloat(chip.dataset.zoom) || 6;
        this.flyToLocation(lat, lng, this.currentViewMode === '3d' ? 240 : zoom);
      });
    });
  }

  // Layer Toggles
  setupLayerToggles() {
    document.querySelectorAll('.layer-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const layerKey = chip.dataset.layer;
        this.activeLayers[layerKey] = !this.activeLayers[layerKey];
        chip.classList.toggle('active', this.activeLayers[layerKey]);
        soundFx.playClick();
        this.updateAllLayers();
      });
    });
  }

  // Map Controls: Zoom +, Zoom -, Reset, AutoRotate
  setupZoomControls() {
    document.getElementById('ctrlZoomIn').addEventListener('click', () => {
      soundFx.playClick();
      if (this.currentViewMode === '3d') this.globeEngine.zoom(-40);
      else this.map2DEngine.zoomIn();
    });

    document.getElementById('ctrlZoomOut').addEventListener('click', () => {
      soundFx.playClick();
      if (this.currentViewMode === '3d') this.globeEngine.zoom(40);
      else this.map2DEngine.zoomOut();
    });

    document.getElementById('ctrlReset').addEventListener('click', () => {
      if (this.currentViewMode === '3d') this.globeEngine.resetView();
      else this.map2DEngine.resetView();
    });

    const rotateBtn = document.getElementById('ctrlAutoRotate');
    rotateBtn.addEventListener('click', () => {
      soundFx.playClick();
      if (this.currentViewMode === '3d') {
        this.globeEngine.toggleAutoRotate();
      }
    });
  }

  // Detail Card Modal
  setupDetailCard() {
    const closeBtn = document.getElementById('closeDetailCard');
    const zoomAction = document.getElementById('cardZoomAction');

    closeBtn.addEventListener('click', () => {
      this.detailCard.classList.add('hidden');
    });

    zoomAction.addEventListener('click', () => {
      if (this.currentSelectedMarker) {
        this.flyToLocation(this.currentSelectedMarker.lat, this.currentSelectedMarker.lng, 230);
      }
    });
  }

  showDetailCard(marker) {
    this.currentSelectedMarker = marker;
    document.getElementById('cardCategory').textContent = marker.category || marker.type || 'SITUATIONAL ASSET';
    document.getElementById('cardTitle').textContent = marker.name;
    document.getElementById('cardMeta').textContent = `LAT ${marker.lat}° &bull; LON ${marker.lng}° &bull; ${marker.status || marker.transitShare || 'ACTIVE'}`;
    document.getElementById('cardBody').textContent = marker.description || `${marker.name} telemetry verified. Real-time situational awareness monitoring active.`;

    this.detailCard.classList.remove('hidden');
  }

  // Real-Time Mission Clocks (ZULU & LOCAL)
  setupClocks() {
    const zuluEl = document.getElementById('zuluTime');
    const localEl = document.getElementById('localTime');

    const updateClocks = () => {
      const now = new Date();
      zuluEl.textContent = now.toISOString().substring(11, 19) + ' Z';
      localEl.textContent = now.toTimeString().substring(0, 8);
    };

    updateClocks();
    setInterval(updateClocks, 1000);
  }

  updateCoordinateHUD(coords) {
    const hudCoords = document.getElementById('hudCoords');
    const hudAltitude = document.getElementById('hudAltitude');
    if (hudCoords) hudCoords.textContent = `${coords.lat}°N, ${coords.lng}°E`;
    if (hudAltitude && coords.altitude) hudAltitude.textContent = `${coords.altitude.toLocaleString()} KM`;
  }

  // Audio Sound Toggle
  setupAudioToggle() {
    const btn = document.getElementById('audioToggle');
    const iconOn = document.getElementById('audioIconOn');
    const iconOff = document.getElementById('audioIconOff');
    let isAudioOn = true;

    btn.addEventListener('click', () => {
      isAudioOn = !isAudioOn;
      soundFx.toggle(isAudioOn);
      iconOn.classList.toggle('hidden', !isAudioOn);
      iconOff.classList.toggle('hidden', isAudioOn);
      soundFx.playClick();
    });
  }

  // Settings & Custom Branding Customizer
  setupSettingsModal() {
    const backdrop = document.getElementById('settingsModalBackdrop');
    const openBtn = document.getElementById('openSettingsModal');
    const closeBtn = document.getElementById('closeSettingsModal');
    const saveBtn = document.getElementById('saveSettingsBtn');
    const resetBtn = document.getElementById('resetDefaultsBtn');
    const brandInput = document.getElementById('settingBrandTitle');
    const brandTitleEl = document.getElementById('brandTitle');
    const rotateSlider = document.getElementById('settingRotateSpeed');
    const rotateValEl = document.getElementById('rotateSpeedVal');

    openBtn.addEventListener('click', () => {
      soundFx.playClick();
      backdrop.classList.remove('hidden');
    });

    closeBtn.addEventListener('click', () => {
      backdrop.classList.add('hidden');
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });

    // Theme selector buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
        const targetBtn = e.currentTarget;
        targetBtn.classList.add('active');
        const theme = targetBtn.dataset.theme;
        document.documentElement.setAttribute('data-theme', theme);
        soundFx.playClick();
      });
    });

    // Rotation speed slider
    rotateSlider.addEventListener('input', (e) => {
      const val = e.target.value;
      rotateValEl.textContent = `${val}%`;
      if (this.globeEngine) {
        this.globeEngine.rotationSpeed = (val / 100) * 0.004;
      }
    });

    saveBtn.addEventListener('click', () => {
      soundFx.playLockPing();
      if (brandInput.value.trim()) {
        brandTitleEl.textContent = brandInput.value.trim().toUpperCase();
      }
      backdrop.classList.add('hidden');
    });

    resetBtn.addEventListener('click', () => {
      soundFx.playClick();
      brandInput.value = 'SENTINEL PRIME';
      brandTitleEl.textContent = 'SENTINEL PRIME';
      document.documentElement.removeAttribute('data-theme');
      rotateSlider.value = 35;
      rotateValEl.textContent = '35%';
      if (this.globeEngine) this.globeEngine.rotationSpeed = 0.0015;
    });
  }

  setupRightSidebarTabs() {
    const tabs = document.querySelectorAll('.right-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        tabs.forEach(t => t.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const targetId = e.currentTarget.dataset.target;
        
        document.querySelectorAll('.right-tab-content').forEach(content => {
          content.classList.add('hidden');
          content.classList.remove('active');
        });

        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.classList.remove('hidden');
          targetEl.classList.add('active');
        }
        soundFx.playClick();
      });
    });
  }
}

// Boot application when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  new SentinelPrimeApp();
});
