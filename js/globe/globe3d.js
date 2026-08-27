/**
 * SENTINEL PRIME - 3D HOLOGRAPHIC GLOBE ENGINE
 * Built with Three.js: Custom wireframe sphere, glowing atmosphere, 
 * data layer pins, subsea cable arcs, and smooth fly-to camera controls.
 */

import { soundFx } from '../ui/audioAlerts.js';

export class Globe3DEngine {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    this.canvas = document.getElementById('globeCanvas');
    this.onSelectMarker = options.onSelectMarker || (() => {});
    this.onCoordinateUpdate = options.onCoordinateUpdate || (() => {});

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.globeGroup = null;
    this.markerGroup = null;
    this.cablesGroup = null;

    this.isDragging = false;
    this.previousMousePosition = { x: 0, y: 0 };
    this.rotationSpeed = 0.0015;
    this.autoRotate = true;

    this.cameraDistance = 420;
    this.minDistance = 210;
    this.maxDistance = 750;

    this.targetRotation = { x: 0.3, y: -0.8 };
    this.currentRotation = { x: 0.3, y: -0.8 };

    this.markers = [];
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.init();
  }

  init() {
    if (!window.THREE) {
      console.error('Three.js not loaded');
      return;
    }

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    // Scene & Camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, width / height, 1, 2000);
    this.camera.position.z = this.cameraDistance;

    // WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Groups
    this.globeGroup = new THREE.Group();
    this.markerGroup = new THREE.Group();
    this.cablesGroup = new THREE.Group();
    this.globeGroup.add(this.markerGroup);
    this.globeGroup.add(this.cablesGroup);
    this.scene.add(this.globeGroup);

    // Build Globe Components
    this.buildGlobeSphere();
    this.buildAtmosphereGlow();
    this.buildGridCoordinates();
    this.buildContinentsOutline();

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x00f0b4, 1.2);
    dirLight.position.set(300, 200, 400);
    this.scene.add(dirLight);

    // Events
    this.setupInteractionListeners();
    this.animate();

    window.addEventListener('resize', () => this.handleResize());
  }

  buildGlobeSphere() {
    // Inner Dark Core Sphere
    const coreGeo = new THREE.SphereGeometry(140, 48, 48);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x050a12,
      transparent: true,
      opacity: 0.95
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    this.globeGroup.add(core);

    // Tactical Wireframe Outer Shell
    const wireGeo = new THREE.SphereGeometry(140.4, 36, 36);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1a3350,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const wireframe = new THREE.Mesh(wireGeo, wireMat);
    this.globeGroup.add(wireframe);
  }

  buildAtmosphereGlow() {
    const atmoGeo = new THREE.SphereGeometry(146, 32, 32);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x00f0b4,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide
    });
    const atmosphere = new THREE.Mesh(atmoGeo, atmoMat);
    this.scene.add(atmosphere);
  }

  buildGridCoordinates() {
    // Equator & Prime Meridian rings
    const ringGeo = new THREE.RingGeometry(140.8, 141.2, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f0b4,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4
    });

    const equator = new THREE.Mesh(ringGeo, ringMat);
    equator.rotation.x = Math.PI / 2;
    this.globeGroup.add(equator);
  }

  buildContinentsOutline() {
    // Procedural Landmass Particle Constellation
    const particleCount = 1800;
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];

    const primaryColor = new THREE.Color(0x00f0b4);
    const secondaryColor = new THREE.Color(0x00d2ff);

    for (let i = 0; i < particleCount; i++) {
      // Golden Spiral distribution around sphere
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;
      const r = 140.6;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);

      // Mask roughly some regions to simulate oceans & landmass clusters
      if (Math.sin(x * 0.02) * Math.cos(z * 0.02) > -0.25) {
        positions.push(x, y, z);
        const c = Math.random() > 0.4 ? primaryColor : secondaryColor;
        colors.push(c.r, c.g, c.b);
      }
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.75
    });

    const landParticles = new THREE.Points(geometry, material);
    this.globeGroup.add(landParticles);
  }

  // Convert Latitude & Longitude to 3D Cartesian Vector
  latLngToVector3(lat, lng, radius = 141) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
  }

  // Render Geospatial Tactical Markers
  renderMarkers(dataList, activeLayers = {}) {
    // Clear previous markers
    while (this.markerGroup.children.length > 0) {
      const obj = this.markerGroup.children[0];
      this.markerGroup.remove(obj);
    }
    this.markers = [];

    dataList.forEach(item => {
      const isVisible = 
        (item.category === 'CONFLICT' || item.threat) && activeLayers.conflicts !== false ||
        item.transitShare && activeLayers.chokepoints !== false ||
        item.type?.includes('Carrier') && activeLayers.naval !== false ||
        item.source?.includes('FIRMS') && activeLayers.satellites !== false;

      if (!isVisible && Object.keys(activeLayers).length > 0) return;

      const pos = this.latLngToVector3(item.lat, item.lng, 142);
      
      // Determine marker color by category / threat
      let colorHex = 0x00f0b4;
      if (item.threat === 'critical' || item.risk === 'HIGH') colorHex = 0xff3366;
      else if (item.threat === 'elevated' || item.risk === 'MED') colorHex = 0xffaa00;
      else if (item.type?.includes('Carrier')) colorHex = 0x00d2ff;
      else if (item.source?.includes('FIRMS')) colorHex = 0x9d4edd;

      // Marker geometry: Tactical Diamond + Glow Ring
      const markerGeo = new THREE.OctahedronGeometry(2.4, 0);
      const markerMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.copy(pos);
      markerMesh.userData = item;

      // Outer Pulse Ring
      const ringGeo = new THREE.RingGeometry(2.8, 3.8, 16);
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos);
      ringMesh.lookAt(0, 0, 0);

      const markerContainer = new THREE.Group();
      markerContainer.add(markerMesh);
      markerContainer.add(ringMesh);
      markerContainer.userData = item;

      this.markerGroup.add(markerContainer);
      this.markers.push(markerMesh);
    });
  }

  // Render Subsea Great-Circle Cable Arcs
  renderSubseaCables(cablesList) {
    while (this.cablesGroup.children.length > 0) {
      this.cablesGroup.remove(this.cablesGroup.children[0]);
    }

    cablesList.forEach(cable => {
      for (let i = 0; i < cable.path.length - 1; i++) {
        const start = this.latLngToVector3(cable.path[i][0], cable.path[i][1], 141.2);
        const end = this.latLngToVector3(cable.path[i+1][0], cable.path[i+1][1], 141.2);

        // Arc curve
        const mid = start.clone().add(end).multiplyScalar(0.5);
        const distance = start.distanceTo(end);
        mid.setLength(141.2 + distance * 0.12);

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const points = curve.getPoints(24);
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: 0x00f0b4,
          transparent: true,
          opacity: 0.38
        });

        const line = new THREE.Line(geometry, material);
        this.cablesGroup.add(line);
      }
    });
  }

  // Camera Orbit & Fly-To Hotspot Animation
  flyTo(lat, lng, targetAltitude = 280) {
    soundFx.playLockPing();
    const phi = (lat) * (Math.PI / 180);
    const theta = (-lng - 90) * (Math.PI / 180);

    this.targetRotation.x = phi;
    this.targetRotation.y = theta;
    this.cameraDistance = THREE.MathUtils.clamp(targetAltitude, this.minDistance, this.maxDistance);
    this.autoRotate = false;
  }

  zoom(delta) {
    this.cameraDistance = THREE.MathUtils.clamp(
      this.cameraDistance + delta,
      this.minDistance,
      this.maxDistance
    );
    this.camera.position.z = this.cameraDistance;
  }

  resetView() {
    this.targetRotation = { x: 0.3, y: -0.8 };
    this.cameraDistance = 420;
    this.camera.position.z = this.cameraDistance;
    this.autoRotate = true;
    soundFx.playClick();
  }

  toggleAutoRotate(enabled) {
    this.autoRotate = enabled !== undefined ? enabled : !this.autoRotate;
  }

  setupInteractionListeners() {
    this.canvas.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.previousMousePosition = { x: e.clientX, y: e.clientY };
      this.autoRotate = false;
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousMousePosition.x;
      const deltaY = e.clientY - this.previousMousePosition.y;

      this.targetRotation.y += deltaX * 0.005;
      this.targetRotation.x += deltaY * 0.005;
      this.targetRotation.x = THREE.MathUtils.clamp(this.targetRotation.x, -Math.PI / 2.2, Math.PI / 2.2);

      this.previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Smooth Mouse Wheel Zooming
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(e.deltaY * 0.4);
    }, { passive: false });

    // Marker Click Selection
    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.markers, true);

      if (intersects.length > 0) {
        const selected = intersects[0].object.userData;
        if (selected && selected.name) {
          soundFx.playLockPing();
          this.onSelectMarker(selected);
        }
      }
    });
  }

  handleResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.autoRotate && !this.isDragging) {
      this.targetRotation.y += this.rotationSpeed;
    }

    // Smooth Damping Easing
    this.currentRotation.x += (this.targetRotation.x - this.currentRotation.x) * 0.08;
    this.currentRotation.y += (this.targetRotation.y - this.currentRotation.y) * 0.08;

    this.globeGroup.rotation.x = this.currentRotation.x;
    this.globeGroup.rotation.y = this.currentRotation.y;

    this.camera.position.z += (this.cameraDistance - this.camera.position.z) * 0.1;

    // Pulse animations on rings
    const time = Date.now() * 0.003;
    this.markerGroup.children.forEach(group => {
      if (group.children[1]) {
        const s = 1 + Math.sin(time * 2) * 0.25;
        group.children[1].scale.set(s, s, s);
      }
    });

    this.renderer.render(this.scene, this.camera);

    // Compute center coordinates for telemetry HUD
    const centerLat = (-this.currentRotation.x * (180 / Math.PI)).toFixed(2);
    const centerLng = (((-this.currentRotation.y * (180 / Math.PI)) % 360 + 540) % 360 - 180).toFixed(2);
    this.onCoordinateUpdate({ lat: centerLat, lng: centerLng, altitude: Math.round(this.camera.position.z * 7.5) });
  }
}
