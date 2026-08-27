/**
 * SENTINEL PRIME - 2D TACTICAL VECTOR MAP ENGINE
 * Built with Leaflet: High-performance vector grid, dark tactical layer,
 * custom pulsing radar markers, subsea cable polylines, and zoom controls.
 */

import { soundFx } from '../ui/audioAlerts.js';

export class TacticalMap2DEngine {
  constructor(containerId, options = {}) {
    this.containerId = containerId;
    this.onSelectMarker = options.onSelectMarker || (() => {});
    this.onCoordinateUpdate = options.onCoordinateUpdate || (() => {});
    this.map = null;
    this.markerLayerGroup = null;
    this.cablesLayerGroup = null;

    this.init();
  }

  init() {
    if (!window.L) {
      console.error('Leaflet not loaded');
      return;
    }

    // Initialize Leaflet Map
    this.map = L.map(this.containerId, {
      center: [25, 45],
      zoom: 3,
      minZoom: 2,
      maxZoom: 14,
      zoomControl: false,
      attributionControl: false
    });

    // Dark Cyber Base Tiles (High-contrast OpenStreetMap Dark Filtered)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    this.markerLayerGroup = L.layerGroup().addTo(this.map);
    this.cablesLayerGroup = L.layerGroup().addTo(this.map);

    this.map.on('mousemove', (e) => {
      this.onCoordinateUpdate({
        lat: e.latlng.lat.toFixed(2),
        lng: e.latlng.lng.toFixed(2),
        altitude: Math.round((15 - this.map.getZoom()) * 400)
      });
    });
  }

  renderMarkers(dataList, activeLayers = {}) {
    this.markerLayerGroup.clearLayers();

    dataList.forEach(item => {
      const isVisible = 
        (item.category === 'CONFLICT' || item.threat) && activeLayers.conflicts !== false ||
        item.transitShare && activeLayers.chokepoints !== false ||
        item.type?.includes('Carrier') && activeLayers.naval !== false ||
        item.source?.includes('FIRMS') && activeLayers.satellites !== false;

      if (!isVisible && Object.keys(activeLayers).length > 0) return;

      let color = '#00f0b4';
      if (item.threat === 'critical' || item.risk === 'HIGH') color = '#ff3366';
      else if (item.threat === 'elevated' || item.risk === 'MED') color = '#ffaa00';
      else if (item.type?.includes('Carrier')) color = '#00d2ff';
      else if (item.source?.includes('FIRMS')) color = '#9d4edd';

      // Custom pulsing tactical HTML icon
      const customIcon = L.divIcon({
        className: 'tactical-div-icon',
        html: `<div style="position:relative; width:20px; height:20px; display:flex; align-items:center; justify-content:center;">
                 <span style="position:absolute; width:18px; height:18px; border-radius:50%; background:${color}; opacity:0.3; animation:leafletPulse 2s infinite ease-out;"></span>
                 <span style="width:8px; height:8px; border-radius:50%; background:${color}; box-shadow:0 0 8px ${color};"></span>
               </div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      const marker = L.marker([item.lat, item.lng], { icon: customIcon });
      marker.on('click', () => {
        soundFx.playLockPing();
        this.onSelectMarker(item);
      });

      this.markerLayerGroup.addLayer(marker);
    });
  }

  renderSubseaCables(cablesList) {
    this.cablesLayerGroup.clearLayers();

    cablesList.forEach(cable => {
      const polyline = L.polyline(cable.path, {
        color: '#00f0b4',
        weight: 1.5,
        opacity: 0.45,
        dashArray: '4, 4'
      });
      polyline.bindTooltip(cable.name, { className: 'hud-tooltip', sticky: true });
      this.cablesLayerGroup.addLayer(polyline);
    });
  }

  flyTo(lat, lng, zoom = 6) {
    soundFx.playLockPing();
    this.map.flyTo([lat, lng], zoom, { duration: 1.5 });
  }

  zoomIn() {
    this.map.zoomIn();
  }

  zoomOut() {
    this.map.zoomOut();
  }

  resetView() {
    this.map.flyTo([25, 45], 3, { duration: 1.2 });
  }

  invalidateSize() {
    if (this.map) {
      setTimeout(() => this.map.invalidateSize(), 100);
    }
  }
}
