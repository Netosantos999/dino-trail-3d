import * as THREE from 'three';
import { LEVEL_CONFIGS } from './LevelBuilder.js';

const HUB_RADIUS = 33.5;
const HUB_CENTER_Z = -6.0;
const FEITICEIRO_CX = -46.5;
const FEITICEIRO_CZ = 8.0;
const FEITICEIRO_RADIUS = 12.2;
export const HUB_SECRETS_TOTAL = 15;

const ZONE_THEMES = {
  jungle: {
    sky: 0x9cd6b5,
    fog: 0xc2dca6,
    hemiSky: 0xebffdb,
    hemiGround: 0x475e2e,
    dirColor: 0xffe7b0,
    moteColor: 0xe9ff82
  },
  swamp: {
    sky: 0x5c9691,
    fog: 0x73aba3,
    hemiSky: 0xbff5eb,
    hemiGround: 0x224a44,
    dirColor: 0xd9ffe8,
    moteColor: 0xaaff99
  },
  volcano: {
    sky: 0x783028,
    fog: 0x993e2e,
    hemiSky: 0xffc6a8,
    hemiGround: 0x541a14,
    dirColor: 0xffad70,
    moteColor: 0xff8533
  },
  canyon: {
    sky: 0x8ac4e3,
    fog: 0xdeba8e,
    hemiSky: 0xfff0d4,
    hemiGround: 0x824420,
    dirColor: 0xffdfb0,
    moteColor: 0xffcf94
  },
  ice: {
    sky: 0x548cb8,
    fog: 0x79b2d9,
    hemiSky: 0xc7f0ff,
    hemiGround: 0x284b6e,
    dirColor: 0xdff7ff,
    moteColor: 0xe6fbff
  },
  crater: {
    sky: 0x5c1a1c,
    fog: 0x7d2522,
    hemiSky: 0xffbe99,
    hemiGround: 0x4d1512,
    dirColor: 0xff9b5e,
    moteColor: 0xff6e24
  },
  crystals: {
    sky: 0x161942,
    fog: 0x282966,
    hemiSky: 0xa6baff,
    hemiGround: 0x2a1a4a,
    dirColor: 0xb8f2ff,
    moteColor: 0x6ef7ff
  },
  river: {
    sky: 0x5bb2c9,
    fog: 0x9ae0e6,
    hemiSky: 0xdffeff,
    hemiGround: 0x1d5963,
    dirColor: 0xfff1c9,
    moteColor: 0xa6f7ff
  },
  ruins: {
    sky: 0x553b82,
    fog: 0xe6b467,
    hemiSky: 0xffe9b8,
    hemiGround: 0x6e4f28,
    dirColor: 0xffe296,
    moteColor: 0xffe875
  },
  fortress: {
    sky: 0x20183d,
    fog: 0x57264f,
    hemiSky: 0xd6c7ff,
    hemiGround: 0x3b1f40,
    dirColor: 0xffd578,
    moteColor: 0xffde6b
  },
  feiticeiro: {
    sky: 0x7ad6c4,
    fog: 0xb6ede0,
    hemiSky: 0xeafff9,
    hemiGround: 0x2b6147,
    dirColor: 0xfff0ba,
    moteColor: 0x9effdb
  }
};

export const HUB_PORTAL_SPECS = [
  {
    levelId: 1,
    levelIndex: 0,
    zone: 'jungle',
    shortLabel: '1 · Selva',
    x: -10.5,
    y: 0.6,
    z: -2.5,
    yaw: 0.65,
    exitX: -7.6,
    exitY: 0.6,
    exitZ: -0.2,
    ringColor: 0x58e867,
    themeColor: 0x47b54a
  },
  {
    levelId: 2,
    levelIndex: 1,
    zone: 'swamp',
    shortLabel: '2 · Pântano',
    x: 11.5,
    y: 0.55,
    z: -2.0,
    yaw: -0.65,
    exitX: 8.6,
    exitY: 0.55,
    exitZ: 0.2,
    ringColor: 0xffa73b,
    themeColor: 0x3fa382
  },
  {
    levelId: 3,
    levelIndex: 2,
    zone: 'volcano',
    shortLabel: '3 · Vulcão',
    x: -13.5,
    y: 2.8,
    z: -15.5,
    yaw: 0.38,
    exitX: -11.4,
    exitY: 2.8,
    exitZ: -12.3,
    ringColor: 0xff5a2b,
    themeColor: 0xc94122
  },
  {
    levelId: 4,
    levelIndex: 3,
    zone: 'canyon',
    shortLabel: '4 · Ventos',
    x: 13.5,
    y: 4.0,
    z: -15.5,
    yaw: -0.38,
    exitX: 11.4,
    exitY: 4.0,
    exitZ: -12.3,
    ringColor: 0x4ee2ff,
    themeColor: 0x39a8d6
  },
  {
    levelId: 5,
    levelIndex: 4,
    zone: 'ice',
    shortLabel: '5 · Gelo',
    x: 0.0,
    y: 2.4,
    z: -17.5,
    yaw: 0.0,
    exitX: 0.0,
    exitY: 2.4,
    exitZ: -14.2,
    ringColor: 0x99f2ff,
    themeColor: 0x6cd0f5
  },
  {
    levelId: 6,
    levelIndex: 5,
    zone: 'crater',
    shortLabel: '6 · Rei T-Rex',
    x: 0.0,
    y: 6.2,
    z: -30.5,
    yaw: 0.0,
    exitX: 0.0,
    exitY: 6.2,
    exitZ: -26.8,
    ringColor: 0xffe04a,
    themeColor: 0xd94426
  },
  {
    levelId: 7,
    levelIndex: 6,
    zone: 'crystals',
    shortLabel: '7 · Cristais',
    x: -21.5,
    y: 1.4,
    z: -7.5,
    yaw: 0.95,
    exitX: -18.3,
    exitY: 1.4,
    exitZ: -5.8,
    ringColor: 0x9d6bff,
    themeColor: 0x5d2ed9
  },
  {
    levelId: 8,
    levelIndex: 7,
    zone: 'river',
    shortLabel: '8 · Rio Massapê',
    x: 21.5,
    y: 1.0,
    z: 4.5,
    yaw: -0.9,
    exitX: 18.2,
    exitY: 1.0,
    exitZ: 3.4,
    ringColor: 0x5ce8ff,
    themeColor: 0x1693b8
  },
  {
    levelId: 9,
    levelIndex: 8,
    zone: 'ruins',
    shortLabel: '9 · Ruínas',
    x: -18.5,
    y: 5.2,
    z: -26.5,
    yaw: 0.42,
    exitX: -16.8,
    exitY: 5.2,
    exitZ: -23.3,
    ringColor: 0xffe470,
    themeColor: 0xb88628
  },
  {
    levelId: 10,
    levelIndex: 9,
    zone: 'fortress',
    shortLabel: '10 · Fortaleza',
    x: 18.5,
    y: 7.6,
    z: -27.5,
    yaw: -0.42,
    exitX: 16.8,
    exitY: 7.6,
    exitZ: -24.2,
    ringColor: 0xffd24a,
    themeColor: 0x8d2eb8
  }
];

/**
 * Constrói o Mundo Semiaberto Central (Ilha de Massapê — HUB_ISLAND)
 * otimizado para 60 FPS em modo retrato 9:16, com 10 regiões/portais,
 * colisores sólidos, pedras/platôs escaláveis, 12 Ovos Secretos e suporte a Raycaster anti-oclusão.
 */
export class HubBuilder {
  constructor(scene, sharedEnv) {
    this.scene = scene;
    this.hemiLight = sharedEnv.hemiLight;
    this.dirLight = sharedEnv.dirLight;
    this.airMotes = sharedEnv.airMotes || [];

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.config = {
      id: 0,
      layoutType: 'hubIsland',
      name: 'Ilha de Massapê (Ceará)',
      shortName: 'Ilha de Massapê',
      goalLabel: 'SEGREDOS',
      goalIcon: '🥚',
      goalCount: HUB_SECRETS_TOTAL,
      collectibleType: 'goldEgg',
      hasLava: false,
      hasSwampWater: false,
      hasEdgeDrop: false,
      hasWind: false,
      isSlippery: false,
      hasStalactites: false,
      hasMeteors: false,
      leversRequired: 0,
      needsEnzoRescue: false,
      moteType: 'pollen'
    };

    // Superfícies & colisores sólidos/escaláveis
    this.surfaceBoxes = [];
    this.surfaceDiscs = [];
    this.solidColliders = []; // { x, z, radius, bottomY, topY, climbable }
    this.occluderMeshes = []; // Lista filtrada de malhas grandes para anti-oclusão da câmera
    this.movingPlatforms = [];
    this.bouncePads = [];
    this.updrafts = [];
    this.boostPads = [];
    this.flameGates = [];
    this.gateSwitches = [];
    this.breakableBlocks = [];
    this.arenaConfig = null;
    this.zigzagWaypoints = [];

    this.collectibleAnchors = [];
    this.clubAnchors = [];
    this.challengeAnchors = [];
    this.dinoAnchors = [];
    this.pteroSpecs = [];
    this.spikeLogSpecs = [];

    this.portals = [];
    this.craterGateMesh = null;
    this.craterGateOpen = false;
    this.clouds = [];
    this.smokePuffs = [];
    this.waterMeshes = [];
    this.lavaMeshes = [];
    this.waterfallCurtains = [];
    this.campEmbers = [];
    this.signPosts = [];

    this._spawnPos = new THREE.Vector3(0, 0.25, 8.6);

    // Cores pré-alocadas para transição suave de atmosfera entre biomas (zero GC no loop)
    this._currentZone = 'jungle';
    this._cSky = new THREE.Color(ZONE_THEMES.jungle.sky);
    this._cFog = new THREE.Color(ZONE_THEMES.jungle.fog);
    this._cHemiSky = new THREE.Color(ZONE_THEMES.jungle.hemiSky);
    this._cHemiGround = new THREE.Color(ZONE_THEMES.jungle.hemiGround);
    this._cDir = new THREE.Color(ZONE_THEMES.jungle.dirColor);
    this._cMote = new THREE.Color(ZONE_THEMES.jungle.moteColor);

    this._tSky = new THREE.Color();
    this._tFog = new THREE.Color();
    this._tHemiSky = new THREE.Color();
    this._tHemiGround = new THREE.Color();
    this._tDir = new THREE.Color();
    this._tMote = new THREE.Color();
  }

  clear() {
    while (this.worldGroup.children.length > 0) {
      const child = this.worldGroup.children[0];
      this.worldGroup.remove(child);
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
    }

    this.surfaceBoxes = [];
    this.surfaceDiscs = [];
    this.solidColliders = [];
    this.occluderMeshes = [];
    this.movingPlatforms = [];
    this.bouncePads = [];
    this.updrafts = [];
    this.boostPads = [];
    this.flameGates = [];
    this.gateSwitches = [];
    this.breakableBlocks = [];
    this.collectibleAnchors = [];
    this.clubAnchors = [];
    this.challengeAnchors = [];
    this.dinoAnchors = [];
    this.portals = [];
    this.craterGateMesh = null;
    this.clouds = [];
    this.smokePuffs = [];
    this.waterMeshes = [];
    this.lavaMeshes = [];
    this.waterfallCurtains = [];
    this.campEmbers = [];
    this.signPosts = [];
  }

  build(saveData, unlockAll = false) {
    this.clear();

    this._currentZone = 'jungle';
    const jt = ZONE_THEMES.jungle;
    this._cSky.setHex(jt.sky);
    this._cFog.setHex(jt.fog);
    this._cHemiSky.setHex(jt.hemiSky);
    this._cHemiGround.setHex(jt.hemiGround);
    this._cDir.setHex(jt.dirColor);
    this._cMote.setHex(jt.moteColor);

    this.scene.background = new THREE.Color(jt.sky);
    this.scene.fog = new THREE.Fog(jt.fog, 42, 138);
    this.hemiLight.color.copy(this._cHemiSky);
    this.hemiLight.groundColor.copy(this._cHemiGround);
    this.hemiLight.intensity = 1.08;
    this.dirLight.color.copy(this._cDir);
    this.dirLight.intensity = 1.5;

    for (let i = 0; i < this.airMotes.length; i++) {
      this.airMotes[i].mesh.material.color.copy(this._cMote);
    }

    this._buildBaseOceanAndIsland();
    this._buildRegion1Jungle();
    this._buildRegion2Swamp();
    this._buildRegion3Volcano();
    this._buildRegion4Canyon();
    this._buildRegion5Ice();
    this._buildRegion6Crater();
    this._buildRegion7Crystals();
    this._buildRegion8River();
    this._buildRegion9Ruins();
    this._buildRegion10Fortress();
    this._buildClimbableRockAreas();
    this._buildFeiticeiroIsland();
    this._buildDistantScenery();
    this._buildPortals(saveData, unlockAll);
    this._populateNPCsAndSecrets(saveData);

    return {
      config: this.config,
      spawnPos: this._spawnPos.clone(),
      portals: this.portals
    };
  }

  /* ==========================================================================
   * Helpers de Geometria, Superfícies & Colisores Sólidos / Escaláveis
   * ========================================================================== */

  _addBox({
    minX,
    maxX,
    minZ,
    maxZ,
    yStart = 0,
    yEnd = 0,
    yLeftDelta = 0,
    material = 'dirt',
    colorHex = 0x8f6b47,
    edgeHex = 0x4ca840,
    cliffHex = 0x5c4938,
    thickness = 0.6,
    deepCliff = true,
    isOneWay = false,
    safeMargin = 0.35
  }) {
    const width = maxX - minX;
    const depth = maxZ - minZ;
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const midY = (yStart + yEnd) * 0.5;

    const pitchX = Math.atan2(yEnd - yStart, Math.max(0.01, depth));
    const rollZ = -Math.atan2(yLeftDelta, Math.max(0.01, width));

    const slabMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: material === 'ice' ? 0.25 : 0.88,
      metalness: material === 'ice' ? 0.14 : 0.0,
      flatShading: true
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width, thickness, depth + 0.06), slabMat);
    slab.position.set(cx, midY - thickness * 0.5, cz);
    slab.rotation.set(pitchX, 0, rollZ);
    slab.receiveShadow = true;
    slab.castShadow = isOneWay;
    this.worldGroup.add(slab);
    if (!isOneWay) {
      this.occluderMeshes.push(slab);
    }

    if (edgeHex !== null) {
      const eMat = new THREE.MeshStandardMaterial({ color: edgeHex, roughness: 0.86, flatShading: true });
      const borderGeo = new THREE.BoxGeometry(0.28, 0.22, depth + 0.06);
      [-1, 1].forEach((side) => {
        const b = new THREE.Mesh(borderGeo, eMat);
        const sideYOff = side < 0 ? -yLeftDelta * 0.5 : yLeftDelta * 0.5;
        b.position.set(cx + side * (width * 0.5 + 0.08), midY + sideYOff - 0.04, cz);
        b.rotation.set(pitchX, 0, 0);
        b.receiveShadow = true;
        this.worldGroup.add(b);
      });
    }

    if (deepCliff && !isOneWay) {
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.5, 4.8, depth + 0.2),
        new THREE.MeshStandardMaterial({ color: cliffHex, roughness: 0.95, flatShading: true })
      );
      base.position.set(cx, midY - 2.7, cz);
      base.rotation.set(pitchX, 0, rollZ);
      this.worldGroup.add(base);
      this.occluderMeshes.push(base);
    } else if (isOneWay) {
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.48, 3.8, 6),
        new THREE.MeshStandardMaterial({ color: cliffHex, flatShading: true })
      );
      col.position.set(cx, midY - 2.1, cz);
      this.worldGroup.add(col);
    }

    this.surfaceBoxes.push({
      minX,
      maxX,
      minZ,
      maxZ,
      yStart,
      yEnd,
      yLeftDelta,
      material,
      isOneWay,
      safeMargin
    });
  }

  _addDisc({
    cx,
    cz,
    y = 0,
    radius = 4,
    material = 'dirt',
    topHex = 0x5ab046,
    sideHex = 0x6b533b,
    thickness = 1.6,
    isOneWay = false,
    safeMargin = 0.5
  }) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius * 1.08, thickness, 12),
      new THREE.MeshStandardMaterial({ color: sideHex, roughness: 0.92, flatShading: true })
    );
    mesh.position.set(cx, y - thickness * 0.5, cz);
    mesh.receiveShadow = true;
    this.worldGroup.add(mesh);
    if (!isOneWay && thickness >= 2.0) {
      this.occluderMeshes.push(mesh);
    }

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.98, radius, 0.24, 12),
      new THREE.MeshStandardMaterial({
        color: topHex,
        roughness: material === 'ice' ? 0.25 : 0.85,
        metalness: material === 'ice' ? 0.14 : 0,
        flatShading: true
      })
    );
    cap.position.set(cx, y - 0.1, cz);
    cap.receiveShadow = true;
    this.worldGroup.add(cap);

    this.surfaceDiscs.push({ cx, cz, y, radius, material, isOneWay, safeMargin });
  }

  _addClimbableRock({
    x,
    z,
    bottomY = 0,
    topY = 1.2,
    radius = 1.6,
    sideHex = 0x666057,
    topHex = 0x7d766b,
    climbable = true
  }) {
    const height = Math.max(0.35, topY - bottomY);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.92, radius * 1.06, height, 8),
      new THREE.MeshStandardMaterial({ color: sideHex, roughness: 0.92, flatShading: true })
    );
    body.position.set(x, bottomY + height * 0.5, z);
    body.castShadow = true;
    body.receiveShadow = true;
    this.worldGroup.add(body);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.94, radius * 0.96, 0.18, 8),
      new THREE.MeshStandardMaterial({ color: topHex, roughness: 0.88, flatShading: true })
    );
    cap.position.set(x, topY - 0.08, z);
    cap.receiveShadow = true;
    this.worldGroup.add(cap);

    if (height >= 1.1 || radius >= 1.5) {
      this.occluderMeshes.push(body);
    }

    this.solidColliders.push({
      x,
      z,
      radius: radius * 0.96,
      bottomY,
      topY,
      climbable
    });
  }

  _addPalmTree(x, y, z, scale = 1) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.scale.setScalar(scale);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 3.3, 6),
      new THREE.MeshStandardMaterial({ color: 0x734928, flatShading: true })
    );
    trunk.position.y = 1.65;
    trunk.castShadow = true;
    group.add(trunk);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x40a63b, flatShading: true });
    const leafGeo = new THREE.BoxGeometry(1.5, 0.1, 0.42);
    const canopyHolder = new THREE.Group();
    canopyHolder.position.y = 3.25;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(Math.cos(a) * 0.82, 0, Math.sin(a) * 0.82);
      leaf.rotation.y = -a;
      leaf.rotation.z = -0.26;
      canopyHolder.add(leaf);
    }
    group.add(canopyHolder);

    this.worldGroup.add(group);
    this.occluderMeshes.push(canopyHolder);

    // Colisor sólido no tronco da árvore
    this.solidColliders.push({
      x,
      z,
      radius: 0.42 * scale,
      bottomY: y,
      topY: y + 3.4 * scale,
      climbable: false
    });
  }

  _addFernAndRock(x, y, z, hasRock = true) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    const fernMat = new THREE.MeshStandardMaterial({ color: 0x3b9c39, flatShading: true });
    const bladeGeo = new THREE.ConeGeometry(0.24, 0.85, 4);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.35;
      const blade = new THREE.Mesh(bladeGeo, fernMat);
      blade.position.set(Math.cos(a) * 0.28, 0.32, Math.sin(a) * 0.28);
      blade.rotation.z = -Math.cos(a) * 0.52;
      blade.rotation.x = Math.sin(a) * 0.52;
      group.add(blade);
    }
    this.worldGroup.add(group);

    if (hasRock) {
      // Degrau natural escalável no lugar de pedra fantasma
      this._addClimbableRock({
        x: x + 0.55,
        z: z - 0.25,
        bottomY: y - 0.1,
        topY: y + 0.46,
        radius: 0.72,
        sideHex: 0x62675f,
        topHex: 0x7a8076,
        climbable: true
      });
    }
  }

  _addBounceMushroom(x, y, z, impulse = 15.2, isGeyser = false) {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);

    if (isGeyser) {
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.25, 0.35, 9),
        new THREE.MeshStandardMaterial({ color: 0x576163, flatShading: true })
      );
      rim.position.y = 0.16;
      holder.add(rim);

      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 0.42, 9),
        new THREE.MeshStandardMaterial({
          color: 0x5ef2ff,
          emissive: 0x16a8b8,
          emissiveIntensity: 0.9,
          flatShading: true
        })
      );
      core.position.y = 0.22;
      holder.add(core);
    } else {
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.38, 0.55, 7),
        new THREE.MeshStandardMaterial({ color: 0xfff3d4, flatShading: true })
      );
      stem.position.y = 0.28;
      holder.add(stem);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.96, 1.1, 0.38, 10),
        new THREE.MeshStandardMaterial({
          color: 0xe6353b,
          emissive: 0x5c0c10,
          emissiveIntensity: 0.35,
          flatShading: true
        })
      );
      cap.position.y = 0.62;
      cap.castShadow = true;
      holder.add(cap);

      const spotGeo = new THREE.DodecahedronGeometry(0.14, 0);
      const spotMat = new THREE.MeshBasicMaterial({ color: 0xfff9e6 });
      for (let s = 0; s < 4; s++) {
        const a = (s * Math.PI) / 2;
        const sp = new THREE.Mesh(spotGeo, spotMat);
        sp.position.set(Math.cos(a) * 0.54, 0.78, Math.sin(a) * 0.54);
        holder.add(sp);
      }
    }

    this.worldGroup.add(holder);
    this.bouncePads.push({
      mesh: holder,
      x,
      y: y + (isGeyser ? 0.3 : 0.72),
      z,
      radius: 1.12,
      impulse,
      squashTimer: 0
    });
  }

  _addUpdraftColumn(x, yBottom, yTop, z, radius = 2.35, liftSpeed = 10.8) {
    const height = Math.max(2.0, yTop - yBottom);
    const rings = [];
    const ringGeo = new THREE.TorusGeometry(radius * 0.75, 0.08, 6, 18);
    const holder = new THREE.Group();
    holder.position.set(x, yBottom, z);
    for (let r = 0; r < 4; r++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xa6f6ff,
        transparent: true,
        opacity: 0.72
      });
      const ring = new THREE.Mesh(ringGeo, mat);
      ring.rotation.x = Math.PI / 2;
      holder.add(ring);
      rings.push({ mesh: ring, phase: r / 4 });
    }
    this.worldGroup.add(holder);
    this.updrafts.push({
      x,
      z,
      yBottom: yBottom - 0.2,
      yTop,
      radius,
      height,
      liftSpeed,
      rings
    });
  }

  /* ==========================================================================
   * Construção das 10 Regiões Temáticas da Ilha de Massapê
   * ========================================================================== */

  _buildBaseOceanAndIsland() {
    // Oceano raso ao redor de Massapê e Ilha de Feiticeiro
    const ocean = new THREE.Mesh(
      new THREE.CylinderGeometry(96, 96, 0.4, 28),
      new THREE.MeshStandardMaterial({
        color: 0x268ea8,
        emissive: 0x0b3947,
        emissiveIntensity: 0.38,
        roughness: 0.32,
        flatShading: true
      })
    );
    ocean.position.set(-14, -1.35, HUB_CENTER_Z + 4);
    this.worldGroup.add(ocean);
    this.waterMeshes.push(ocean);

    // Praia de areia dourada do Ceará circundando a ilha expandida
    this._addDisc({
      cx: 0,
      cz: HUB_CENTER_Z,
      y: -0.35,
      radius: 34.5,
      material: 'dirt',
      topHex: 0xebd196,
      sideHex: 0xa88a56,
      thickness: 1.5,
      safeMargin: 1.2
    });

    // Praça Central dos Primos (Spawn segura em gramado)
    this._addDisc({
      cx: 0,
      cz: 4.5,
      y: 0.0,
      radius: 8.8,
      material: 'dirt',
      topHex: 0x5ab846,
      sideHex: 0x73563a,
      thickness: 1.4,
      safeMargin: 0.65
    });

    // Rosa-dos-ventos / Pedestal central da Ilha de Massapê
    const compassBase = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.5, 0.14, 12),
      new THREE.MeshStandardMaterial({ color: 0xc2ad82, flatShading: true })
    );
    compassBase.position.set(0, 0.05, 4.5);
    compassBase.receiveShadow = true;
    this.worldGroup.add(compassBase);

    const starMark = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffd547,
        emissive: 0xa67300,
        emissiveIntensity: 0.5,
        flatShading: true
      })
    );
    starMark.scale.set(1.2, 0.25, 1.2);
    starMark.position.set(0, 0.14, 4.5);
    this.worldGroup.add(starMark);

    this._addPalmTree(-6.8, 0, 9.8, 1.08);
    this._addPalmTree(6.8, 0, 9.8, 1.05);
    this._addFernAndRock(-4.2, 0, 1.8, true);
    this._addFernAndRock(4.5, 0, 1.8, true);
  }

  _buildRegion1Jungle() {
    this._addBox({
      minX: -11.6,
      maxX: -3.2,
      minZ: -3.8,
      maxZ: 4.4,
      yStart: 0.0,
      yEnd: 0.55,
      colorHex: 0x9c7046,
      edgeHex: 0x4ca840
    });

    this._addBox({
      minX: -15.2,
      maxX: -10.8,
      minZ: -5.0,
      maxZ: 1.5,
      yStart: -0.25,
      yEnd: 0.55,
      colorHex: 0x62b048,
      edgeHex: null,
      deepCliff: false
    });

    this._addDisc({
      cx: -10.5,
      cz: -2.5,
      y: 0.6,
      radius: 5.2,
      material: 'dirt',
      topHex: 0x52b545,
      sideHex: 0x6b4f38,
      thickness: 1.6
    });

    this._addBounceMushroom(-6.2, 0.28, 1.8, 14.8, false);
    this._addBounceMushroom(-13.8, 0.6, -0.5, 13.5, false);

    this._addBox({
      minX: -13.2,
      maxX: -8.6,
      minZ: 1.2,
      maxZ: 5.2,
      yStart: 3.3,
      yEnd: 3.3,
      colorHex: 0x3b8f38,
      edgeHex: 0x63cc54,
      cliffHex: 0x6b4827,
      isOneWay: true
    });

    this._addPalmTree(-14.6, 0.6, -4.6, 1.15);
    this._addPalmTree(-12.8, 0.6, 4.4, 0.95);
    this._addFernAndRock(-7.6, 0.6, -5.2, true);
  }

  _buildRegion2Swamp() {
    const swampPool = new THREE.Mesh(
      new THREE.CylinderGeometry(8.2, 8.2, 0.16, 16),
      new THREE.MeshStandardMaterial({
        color: 0x24a38d,
        emissive: 0x116658,
        emissiveIntensity: 0.55,
        roughness: 0.28,
        flatShading: true
      })
    );
    swampPool.position.set(11.5, -0.22, -0.5);
    this.worldGroup.add(swampPool);
    this.waterMeshes.push(swampPool);

    this._addBox({
      minX: 4.0,
      maxX: 9.8,
      minZ: -2.2,
      maxZ: 1.4,
      yStart: 0.2,
      yEnd: 0.55,
      material: 'wood',
      colorHex: 0x8c5e35,
      edgeHex: 0x5c3c1e,
      deepCliff: false,
      thickness: 0.36
    });

    this._addDisc({
      cx: 11.5,
      cz: -2.0,
      y: 0.55,
      radius: 4.6,
      material: 'dirt',
      topHex: 0x45945e,
      sideHex: 0x4a3b2c,
      thickness: 1.5
    });

    const raftMesh = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.38, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x8f5d2c, flatShading: true })
    );
    raftMesh.position.set(12.2, 0.25, 3.8);
    raftMesh.receiveShadow = true;
    this.worldGroup.add(raftMesh);
    this.movingPlatforms.push({
      mesh: raftMesh,
      baseX: 12.2,
      baseZ: 3.8,
      curX: 12.2,
      curZ: 3.8,
      y: 0.44,
      halfW: 1.6,
      halfD: 1.4,
      ampX: 1.6,
      ampZ: 0.0,
      speed: 1.15,
      phase: 0.4,
      material: 'wood',
      vx: 0,
      vz: 0
    });

    this._addDisc({
      cx: 16.5,
      cz: 4.2,
      y: 0.75,
      radius: 2.8,
      material: 'dirt',
      topHex: 0x4a9c63,
      sideHex: 0x4a3b2c,
      thickness: 1.5
    });
    this._addBounceMushroom(14.5, 0.55, -4.5, 13.5, true);
    this._addPalmTree(15.4, 0.55, -4.4, 1.0);
  }

  _buildRegion3Volcano() {
    this._addBox({
      minX: -14.8,
      maxX: -10.2,
      minZ: -12.6,
      maxZ: -5.8,
      yStart: 0.6,
      yEnd: 2.8,
      colorHex: 0x574247,
      edgeHex: 0x993a24,
      cliffHex: 0x3b2421
    });

    this._addDisc({
      cx: -13.5,
      cz: -15.5,
      y: 2.8,
      radius: 5.0,
      material: 'dirt',
      topHex: 0x4f3d42,
      sideHex: 0x361e1c,
      thickness: 3.4
    });

    const lavaPatch = new THREE.Mesh(
      new THREE.CylinderGeometry(2.0, 2.0, 0.14, 10),
      new THREE.MeshStandardMaterial({
        color: 0xff5514,
        emissive: 0xd42c00,
        emissiveIntensity: 1.0,
        flatShading: true
      })
    );
    lavaPatch.position.set(-16.8, 2.75, -12.4);
    this.worldGroup.add(lavaPatch);
    this.lavaMeshes.push(lavaPatch);

    this._addDisc({
      cx: -17.8,
      cz: -10.5,
      y: 2.6,
      radius: 2.6,
      material: 'dirt',
      topHex: 0x5c464a,
      sideHex: 0x361e1c,
      thickness: 3.0
    });
    this._addBox({
      minX: -16.8,
      maxX: -14.0,
      minZ: -12.5,
      maxZ: -9.5,
      yStart: 2.6,
      yEnd: 2.75,
      colorHex: 0x6b473b,
      edgeHex: 0x993a24,
      deepCliff: false
    });

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38dcff,
        emissive: 0x0c88b8,
        emissiveIntensity: 0.9,
        flatShading: true
      })
    );
    crystal.scale.set(0.8, 1.45, 0.8);
    crystal.position.set(-10.2, 3.55, -14.2);
    this.worldGroup.add(crystal);
  }

  _buildRegion4Canyon() {
    this._addDisc({
      cx: 12.2,
      cz: -8.6,
      y: 0.75,
      radius: 3.6,
      material: 'dirt',
      topHex: 0xc97b49,
      sideHex: 0x824424,
      thickness: 1.8
    });
    this._addBox({
      minX: 10.2,
      maxX: 14.0,
      minZ: -7.5,
      maxZ: -4.2,
      yStart: 0.55,
      yEnd: 0.75,
      colorHex: 0xc47543,
      edgeHex: 0x914a25
    });

    this._addBox({
      minX: 6.2,
      maxX: 9.8,
      minZ: -16.2,
      maxZ: -9.2,
      yStart: 1.2,
      yEnd: 4.0,
      colorHex: 0xba6c3f,
      edgeHex: 0x8a4320,
      cliffHex: 0x6e3418
    });
    this._addBox({
      minX: 2.5,
      maxX: 7.4,
      minZ: -11.5,
      maxZ: -7.8,
      yStart: 0.4,
      yEnd: 1.25,
      colorHex: 0xba6c3f,
      edgeHex: 0x8a4320,
      cliffHex: 0x6e3418
    });

    this._addDisc({
      cx: 13.5,
      cz: -15.5,
      y: 4.0,
      radius: 4.8,
      material: 'dirt',
      topHex: 0xd1824f,
      sideHex: 0x804220,
      thickness: 4.6
    });

    this._addDisc({
      cx: 17.6,
      cz: -11.8,
      y: 4.4,
      radius: 2.5,
      material: 'dirt',
      topHex: 0xd98a57,
      sideHex: 0x804220,
      thickness: 5.0
    });

    this._addUpdraftColumn(12.2, 0.6, 6.2, -10.4, 2.4, 10.6);
  }

  _buildRegion5Ice() {
    this._addBox({
      minX: -3.2,
      maxX: 3.2,
      minZ: -14.8,
      maxZ: -2.0,
      yStart: 0.0,
      yEnd: 2.4,
      material: 'ice',
      colorHex: 0x8cdaf5,
      edgeHex: 0xdcf7ff,
      cliffHex: 0x3b6687
    });

    this._addDisc({
      cx: 0.0,
      cz: -17.5,
      y: 2.4,
      radius: 5.2,
      material: 'ice',
      topHex: 0x9ce2fa,
      sideHex: 0x3a6485,
      thickness: 3.0
    });

    const boostGroup = new THREE.Group();
    boostGroup.position.set(0, 1.05, -8.5);
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.14, 3.6),
      new THREE.MeshStandardMaterial({
        color: 0x109be8,
        emissive: 0x0b5ea8,
        emissiveIntensity: 0.75,
        flatShading: true
      })
    );
    pad.rotation.x = 0.175;
    boostGroup.add(pad);

    const chevrons = [];
    const chevMat = new THREE.MeshBasicMaterial({ color: 0x8fffff });
    const chevGeo = new THREE.ConeGeometry(0.45, 0.75, 3);
    for (let c = 0; c < 3; c++) {
      const ch = new THREE.Mesh(chevGeo, chevMat);
      ch.rotation.x = -Math.PI / 2 + 0.175;
      ch.position.set(0, 0.14 + c * 0.18, 1.0 - c * 1.0);
      boostGroup.add(ch);
      chevrons.push(ch);
    }
    this.worldGroup.add(boostGroup);
    this.boostPads.push({
      x: 0,
      y: 1.15,
      z: -8.5,
      halfW: 1.5,
      halfD: 1.9,
      chevrons
    });

    this._addDisc({
      cx: -5.5,
      cz: -15.5,
      y: 2.4,
      radius: 2.4,
      material: 'ice',
      topHex: 0xb2edff,
      sideHex: 0x3a6485,
      thickness: 2.8
    });
    this._addBox({
      minX: -4.2,
      maxX: -1.8,
      minZ: -17.0,
      maxZ: -14.2,
      yStart: 2.35,
      yEnd: 2.4,
      material: 'ice',
      colorHex: 0x9ce2fa,
      edgeHex: 0xdcf7ff,
      deepCliff: false
    });
  }

  _buildRegion6Crater() {
    this._addBox({
      minX: -2.8,
      maxX: 2.8,
      minZ: -26.4,
      maxZ: -21.0,
      yStart: 2.4,
      yEnd: 6.2,
      colorHex: 0x4b424d,
      edgeHex: 0xb34224,
      cliffHex: 0x26161a
    });

    this._addBox({
      minX: -10.5,
      maxX: -2.4,
      minZ: -19.5,
      maxZ: -15.8,
      yStart: 2.75,
      yEnd: 2.5,
      colorHex: 0x5c474a,
      edgeHex: 0x993a24,
      cliffHex: 0x361e1c
    });
    this._addBox({
      minX: 2.4,
      maxX: 10.5,
      minZ: -19.5,
      maxZ: -15.8,
      yStart: 2.6,
      yEnd: 3.9,
      colorHex: 0x9c6544,
      edgeHex: 0x804220,
      cliffHex: 0x542c17
    });

    this._addDisc({
      cx: 0.0,
      cz: -30.5,
      y: 6.2,
      radius: 5.8,
      material: 'dirt',
      topHex: 0x40333b,
      sideHex: 0x241214,
      thickness: 6.8
    });

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x52464f, flatShading: true });
    const fireMat = new THREE.MeshStandardMaterial({
      color: 0xff9e2c,
      emissive: 0xff4500,
      emissiveIntensity: 1.2,
      flatShading: true
    });
    [-3.4, 3.4].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 3.2, 6), pillarMat);
      col.position.set(px, 7.8, -27.8);
      col.castShadow = true;
      this.worldGroup.add(col);
      this.solidColliders.push({ x: px, z: -27.8, radius: 0.58, bottomY: 6.0, topY: 9.5, climbable: false });

      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), fireMat);
      flame.position.set(px, 9.65, -27.8);
      this.worldGroup.add(flame);
    });

    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 6.2, -26.4);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0xff3b2f,
      emissive: 0xa61610,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.72,
      flatShading: true
    });
    const gateWall = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.2, 0.28), barMat);
    gateWall.position.y = 1.1;
    gateGroup.add(gateWall);
    this.worldGroup.add(gateGroup);
    this.craterGateMesh = gateGroup;

    // Platô secreto atrás da Cratera Norte (Segredo #10)
    this._addDisc({
      cx: -5.2,
      cz: -35.8,
      y: 6.25,
      radius: 2.5,
      material: 'dirt',
      topHex: 0x4f3e4a,
      sideHex: 0x241214,
      thickness: 6.8
    });
    this._addBox({
      minX: -4.2,
      maxX: -1.4,
      minZ: -35.8,
      maxZ: -32.2,
      yStart: 6.18,
      yEnd: 6.25,
      colorHex: 0x4f3e4a,
      edgeHex: 0x993a24,
      deepCliff: false
    });
  }

  _buildRegion7Crystals() {
    // Passarela rochosa ligando a Selva (Portal 1) à Gruta Bioluminescente (Portal 7)
    this._addBox({
      minX: -20.0,
      maxX: -14.2,
      minZ: -7.8,
      maxZ: -3.2,
      yStart: 0.6,
      yEnd: 1.4,
      colorHex: 0x3b3563,
      edgeHex: 0x7a5cff,
      cliffHex: 0x1c1736
    });

    // Clareira da Caverna dos Cristais (Portal 7)
    this._addDisc({
      cx: -21.5,
      cz: -7.5,
      y: 1.4,
      radius: 5.0,
      material: 'dirt',
      topHex: 0x2d2a5c,
      sideHex: 0x181533,
      thickness: 2.4
    });

    // Gruta escondida ao sul do Portal 7 para Segredo #8
    this._addDisc({
      cx: -25.2,
      cz: -3.2,
      y: 1.5,
      radius: 2.8,
      material: 'dirt',
      topHex: 0x383270,
      sideHex: 0x181533,
      thickness: 2.4
    });
    this._addBox({
      minX: -24.5,
      maxX: -21.0,
      minZ: -5.8,
      maxZ: -2.8,
      yStart: 1.4,
      yEnd: 1.5,
      colorHex: 0x383270,
      edgeHex: 0x5ef2ff,
      deepCliff: false
    });

    // Cristais gigantes bioluminescentes decorativos com colisão
    const crystalMatA = new THREE.MeshStandardMaterial({
      color: 0x5ef2ff,
      emissive: 0x1680b8,
      emissiveIntensity: 0.9,
      flatShading: true
    });
    const crystalMatB = new THREE.MeshStandardMaterial({
      color: 0xc96bff,
      emissive: 0x6f1cc9,
      emissiveIntensity: 0.9,
      flatShading: true
    });
    [
      { x: -24.5, z: -9.8, y: 1.4, mat: crystalMatA },
      { x: -18.5, z: -9.5, y: 1.4, mat: crystalMatB },
      { x: -26.8, z: -4.8, y: 1.5, mat: crystalMatA }
    ].forEach((c) => {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), c.mat);
      m.scale.set(0.75, 1.85, 0.75);
      m.position.set(c.x, c.y + 1.15, c.z);
      this.worldGroup.add(m);
      this.occluderMeshes.push(m);
      this.solidColliders.push({
        x: c.x,
        z: c.z,
        radius: 0.75,
        bottomY: c.y,
        topY: c.y + 2.7,
        climbable: false
      });
    });
  }

  _buildRegion8River() {
    // Corredeiras do Rio Massapê no extremo Leste-Sul
    const riverPlane = new THREE.Mesh(
      new THREE.CylinderGeometry(9.2, 9.2, 0.16, 16),
      new THREE.MeshStandardMaterial({
        color: 0x26b4cf,
        emissive: 0x0e5e73,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        flatShading: true
      })
    );
    riverPlane.position.set(22.0, -0.18, 6.2);
    this.worldGroup.add(riverPlane);
    this.waterMeshes.push(riverPlane);

    // Ponte de madeira conectando a Ilhota do Pântano / Praia ao Portal 8
    this._addBox({
      minX: 14.5,
      maxX: 20.5,
      minZ: 1.2,
      maxZ: 4.8,
      yStart: 0.55,
      yEnd: 1.0,
      material: 'wood',
      colorHex: 0x9c6533,
      edgeHex: 0x5c3c1e,
      deepCliff: false
    });

    // Platô rochoso do Portal 8 (Rio Massapê)
    this._addDisc({
      cx: 21.5,
      cz: 4.5,
      y: 1.0,
      radius: 4.6,
      material: 'dirt',
      topHex: 0x4ca86a,
      sideHex: 0x574c3e,
      thickness: 2.0
    });

    // Cachoeira caindo sobre gruta secreta atrás da cortina d'água (Segredo #7)
    this._addDisc({
      cx: 26.2,
      cz: 8.8,
      y: 1.25,
      radius: 2.6,
      material: 'dirt',
      topHex: 0x59736b,
      sideHex: 0x3b4a44,
      thickness: 2.2
    });
    this._addBox({
      minX: 22.8,
      maxX: 25.8,
      minZ: 6.2,
      maxZ: 8.8,
      yStart: 1.0,
      yEnd: 1.25,
      colorHex: 0x59736b,
      edgeHex: null,
      deepCliff: false
    });

    // Parede de pedra atrás + cortina da cachoeira animada
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 5.2, 1.4),
      new THREE.MeshStandardMaterial({ color: 0x545952, flatShading: true })
    );
    wall.position.set(27.5, 3.0, 9.6);
    this.worldGroup.add(wall);
    this.occluderMeshes.push(wall);
    this.solidColliders.push({ x: 27.5, z: 9.6, radius: 1.7, bottomY: 0, topY: 5.6, climbable: false });

    const curtain = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 4.4, 0.28),
      new THREE.MeshStandardMaterial({
        color: 0x70f0ff,
        emissive: 0x1aa4bf,
        emissiveIntensity: 0.75,
        transparent: true,
        opacity: 0.68,
        flatShading: true
      })
    );
    curtain.position.set(24.8, 3.2, 9.4);
    this.worldGroup.add(curtain);
    this.waterfallCurtains.push(curtain);

    this._addPalmTree(20.2, 1.0, 1.2, 1.05);
  }

  _buildRegion9Ruins() {
    // Escadaria rochosa subindo do Vulcão (Portal 3) para as Ruínas Antigas (Portal 9)
    this._addBox({
      minX: -19.2,
      maxX: -14.2,
      minZ: -24.0,
      maxZ: -18.5,
      yStart: 2.8,
      yEnd: 5.2,
      colorHex: 0xc49f5e,
      edgeHex: 0xffe08a,
      cliffHex: 0x6b5430
    });

    // Terraço das Ruínas Antigas (Portal 9)
    this._addDisc({
      cx: -18.5,
      cz: -26.5,
      y: 5.2,
      radius: 4.8,
      material: 'dirt',
      topHex: 0xd1ad6b,
      sideHex: 0x735932,
      thickness: 5.8
    });

    // Colunas antigas sólidas
    const colMat = new THREE.MeshStandardMaterial({ color: 0xe3c88d, flatShading: true });
    [-21.2, -15.6].forEach((cx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 3.4, 7), colMat);
      col.position.set(cx, 6.9, -24.8);
      col.castShadow = true;
      this.worldGroup.add(col);
      this.occluderMeshes.push(col);
      this.solidColliders.push({ x: cx, z: -24.8, radius: 0.56, bottomY: 5.0, topY: 8.7, climbable: false });
    });

    // Platô escalável alto nas Ruínas para o Segredo #9
    this._addClimbableRock({
      x: -22.5,
      z: -24.2,
      bottomY: 5.0,
      topY: 6.8,
      radius: 2.1,
      sideHex: 0x8c6d3f,
      topHex: 0xebcb86,
      climbable: true
    });
  }

  _buildRegion10Fortress() {
    // Passarela aérea subindo do Cânion (Portal 4) até a Fortaleza Celeste (Portal 10)
    this._addBox({
      minX: 14.5,
      maxX: 19.8,
      minZ: -25.2,
      maxZ: -18.5,
      yStart: 4.0,
      yEnd: 7.6,
      colorHex: 0x5c4178,
      edgeHex: 0xffd55c,
      cliffHex: 0x2d1e42
    });

    // Platô da Fortaleza Celeste (Portal 10)
    this._addDisc({
      cx: 18.5,
      cz: -27.5,
      y: 7.6,
      radius: 5.2,
      material: 'dirt',
      topHex: 0x4b3366,
      sideHex: 0x28183b,
      thickness: 8.2
    });

    // Corrente de ar ascendente e ilha celeste flutuante para o Segredo #11
    this._addUpdraftColumn(19.6, 7.2, 11.4, -22.0, 2.2, 10.2);

    this._addDisc({
      cx: 23.5,
      cz: -23.0,
      y: 9.0,
      radius: 2.6,
      material: 'dirt',
      topHex: 0x624385,
      sideHex: 0x28183b,
      thickness: 1.8,
      isOneWay: true
    });
  }

  _buildClimbableRockAreas() {
    // 1. Pedras escaláveis em camadas a Sudoeste da Selva -> levam ao Segredo #6
    this._addClimbableRock({
      x: -14.0,
      z: 6.2,
      bottomY: -0.4,
      topY: 1.1,
      radius: 1.85,
      sideHex: 0x69645b,
      topHex: 0x7d8a64,
      climbable: true
    });
    this._addClimbableRock({
      x: -15.8,
      z: 7.6,
      bottomY: -0.4,
      topY: 2.35,
      radius: 1.9,
      sideHex: 0x5c574f,
      topHex: 0x73855a,
      climbable: true
    });

    // 2. Afloramento rochoso escalável na Praia Sul -> leva ao Segredo #12
    this._addClimbableRock({
      x: 5.0,
      z: 14.5,
      bottomY: -0.4,
      topY: 0.55,
      radius: 1.75,
      sideHex: 0x786d5c,
      topHex: 0x9c8b6e,
      climbable: true
    });
    this._addClimbableRock({
      x: 6.8,
      z: 16.5,
      bottomY: -0.4,
      topY: 1.35,
      radius: 1.95,
      sideHex: 0x6b6050,
      topHex: 0x8c7b60,
      climbable: true
    });

    // 3. Pedras de degrau naturais próximas à praça e aos rios
    this._addClimbableRock({
      x: -2.6,
      z: 11.4,
      bottomY: -0.4,
      topY: 0.42,
      radius: 1.25,
      sideHex: 0x6b665d,
      topHex: 0x857e73,
      climbable: true
    });
    this._addClimbableRock({
      x: 16.2,
      z: 10.6,
      bottomY: -0.4,
      topY: 0.85,
      radius: 1.5,
      sideHex: 0x5c635c,
      topHex: 0x748073,
      climbable: true
    });
  }

  _createCampMapTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 192;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ebd4a2';
    ctx.fillRect(0, 0, 256, 192);
    ctx.strokeStyle = '#6e4726';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 244, 180);

    // Desenho estilizado do arquipélago Massapê + Feiticeiro
    ctx.fillStyle = '#4ba856';
    ctx.beginPath();
    ctx.arc(174, 92, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(62, 114, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#9c5a2b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(86, 110);
    ctx.lineTo(130, 102);
    ctx.stroke();

    ctx.strokeStyle = '#d93829';
    ctx.lineWidth = 3;
    [
      [48, 96],
      [68, 128],
      [182, 68]
    ].forEach(([mx, my]) => {
      ctx.beginPath();
      ctx.moveTo(mx - 6, my - 6);
      ctx.lineTo(mx + 6, my + 6);
      ctx.moveTo(mx + 6, my - 6);
      ctx.lineTo(mx - 6, my + 6);
      ctx.stroke();
    });

    ctx.fillStyle = '#382312';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('FEITICEIRO', 22, 34);
    ctx.fillText('MASSAPÊ', 142, 34);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildFeiticeiroIsland() {
    // Trilha de pedras de ligação em Massapê até a ponte oeste
    this._addBox({
      minX: -29.2,
      maxX: -16.8,
      minZ: 6.4,
      maxZ: 9.6,
      yStart: 0.15,
      yEnd: 0.15,
      yLeftDelta: -0.4,
      material: 'dirt',
      colorHex: 0xb89660,
      edgeHex: 0x5ab846,
      deepCliff: false
    });

    // Praia dourada e terraço verde da Ilha de Feiticeiro
    this._addDisc({
      cx: FEITICEIRO_CX,
      cz: FEITICEIRO_CZ,
      y: -0.25,
      radius: FEITICEIRO_RADIUS + 0.5,
      material: 'dirt',
      topHex: 0xebd196,
      sideHex: 0xa88a56,
      thickness: 1.5,
      safeMargin: 0.9
    });
    this._addDisc({
      cx: FEITICEIRO_CX,
      cz: FEITICEIRO_CZ,
      y: 0.35,
      radius: FEITICEIRO_RADIUS - 0.9,
      material: 'dirt',
      topHex: 0x4eb86b,
      sideHex: 0x6b533b,
      thickness: 1.4,
      safeMargin: 0.7
    });

    // Ponte de madeira e cordas conectando Massapê e Ilha de Feiticeiro
    this._addBox({
      minX: -36.4,
      maxX: -27.6,
      minZ: 6.1,
      maxZ: 9.9,
      yStart: 0.35,
      yEnd: 0.35,
      material: 'wood',
      colorHex: 0x996132,
      edgeHex: 0x613b1b,
      deepCliff: false,
      thickness: 0.32
    });

    const postMat = new THREE.MeshStandardMaterial({ color: 0x613a1c, flatShading: true });
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0xd9b36c, flatShading: true });
    for (let i = 0; i < 4; i++) {
      const px = -35.6 + i * 2.4;
      [6.2, 9.8].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 1.35, 6), postMat);
        post.position.set(px, 0.92, pz);
        post.castShadow = true;
        this.worldGroup.add(post);
      });
    }
    [6.2, 9.8].forEach((pz) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 8.6, 5), ropeMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.set(-32.0, 1.38, pz);
      this.worldGroup.add(rail);
    });

    // Arco de entrada da Ilha de Feiticeiro decorado com penas e fósseis
    const archGroup = new THREE.Group();
    archGroup.position.set(-35.8, 0.35, 8.0);
    [ -2.0, 2.0 ].forEach((az) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 3.2, 6), postMat);
      col.position.set(0, 1.6, az);
      col.castShadow = true;
      archGroup.add(col);
      this.occluderMeshes.push(col);
      this.solidColliders.push({
        x: -35.8,
        z: 8.0 + az,
        radius: 0.44,
        bottomY: 0.35,
        topY: 3.6,
        climbable: false
      });
    });

    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 4.6), postMat);
    beam.position.set(0, 3.22, 0);
    archGroup.add(beam);

    const featherColors = [0x3ef0d0, 0xe84855, 0xffd242];
    featherColors.forEach((hex, idx) => {
      const f = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.72, 4),
        new THREE.MeshStandardMaterial({ color: hex, flatShading: true })
      );
      f.position.set(0.18, 3.55, (idx - 1) * 1.15);
      f.rotation.x = (idx - 1) * 0.25;
      archGroup.add(f);
    });

    const fossil = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.11, 5, 10),
      new THREE.MeshStandardMaterial({ color: 0xf7ebd2, flatShading: true })
    );
    fossil.rotation.y = Math.PI / 2;
    fossil.position.set(0.28, 3.22, 0);
    archGroup.add(fossil);
    this.worldGroup.add(archGroup);

    // Placa / Totem Narrado de Boas-Vindas da Ilha de Feiticeiro
    const signGroup = new THREE.Group();
    signGroup.position.set(-38.4, 0.35, 9.6);
    signGroup.rotation.y = 0.6;
    const signStake = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.5, 6), postMat);
    signStake.position.y = 0.75;
    signGroup.add(signStake);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.82, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xbd874f, flatShading: true })
    );
    board.position.y = 1.45;
    board.castShadow = true;
    signGroup.add(board);
    const badgeFeather = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.48, 4),
      new THREE.MeshStandardMaterial({ color: 0x30d9c4, emissive: 0x0d5c52, emissiveIntensity: 0.4, flatShading: true })
    );
    badgeFeather.position.set(0.55, 1.98, 0);
    badgeFeather.rotation.z = -0.35;
    signGroup.add(badgeFeather);

    const signMarker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({ color: 0xffe45c, emissive: 0xb87600, emissiveIntensity: 0.85, flatShading: true })
    );
    signMarker.position.y = 2.45;
    signGroup.add(signMarker);
    this.worldGroup.add(signGroup);

    this.solidColliders.push({
      x: -38.4,
      z: 9.6,
      radius: 0.55,
      bottomY: 0.35,
      topY: 2.2,
      climbable: false
    });
    this.signPosts.push({
      x: -38.4,
      y: 0.35,
      z: 9.6,
      marker: signMarker,
      read: false,
      cooldown: 0,
      icon: '🧭',
      speaker: 'Placa da Ilha de Feiticeiro',
      message:
        'Bem-vindos à Ilha de Feiticeiro, terra da exploradora Noemi! Daqui ela partiu no Ceará jurássico para unir forças com seus primos Levi e Enzo!',
      speechText:
        'Bem-vindos à Ilha de Feiticeiro, lar da corajosa exploradora Noemi! Prima de Levi e Enzo, ela conhece cada trilha secreta do mundo jurássico do Ceará!'
    });

    // Acampamento da Noemi: Cabana Rústica (-47.8, 10.6)
    const hutGroup = new THREE.Group();
    hutGroup.position.set(-47.8, 0.35, 10.6);
    [
      [-1.35, -1.25],
      [1.35, -1.25],
      [-1.35, 1.25],
      [1.35, 1.25]
    ].forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.3, 6), postMat);
      p.position.set(px, 1.15, pz);
      p.castShadow = true;
      hutGroup.add(p);
    });
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(2.55, 1.65, 6),
      new THREE.MeshStandardMaterial({ color: 0xd99b43, flatShading: true })
    );
    roof.position.y = 2.95;
    roof.castShadow = true;
    hutGroup.add(roof);
    this.occluderMeshes.push(roof);

    const clothTrim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 2.0, 0.38, 6),
      new THREE.MeshStandardMaterial({ color: 0x1db5b2, flatShading: true })
    );
    clothTrim.position.y = 2.18;
    hutGroup.add(clothTrim);

    const lantern = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshBasicMaterial({ color: 0xffe478 })
    );
    lantern.position.set(0, 1.85, 0.8);
    hutGroup.add(lantern);
    this.worldGroup.add(hutGroup);

    this.solidColliders.push({
      x: -47.8,
      z: 10.6,
      radius: 1.85,
      bottomY: 0.35,
      topY: 4.1,
      climbable: false
    });

    // Mesa com Mapa Jurássico (-43.2, 11.4)
    const tableGroup = new THREE.Group();
    tableGroup.position.set(-43.2, 0.35, 11.4);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 1.35), postMat);
    tableTop.position.y = 0.78;
    tableTop.castShadow = true;
    tableGroup.add(tableTop);
    const mapTex = this._createCampMapTexture();
    const mapSheet = new THREE.Mesh(
      new THREE.PlaneGeometry(1.55, 1.05),
      new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.85 })
    );
    mapSheet.rotation.x = -Math.PI / 2;
    mapSheet.position.y = 0.87;
    tableGroup.add(mapSheet);
    this.worldGroup.add(tableGroup);
    this.solidColliders.push({
      x: -43.2,
      z: 11.4,
      radius: 1.05,
      bottomY: 0.35,
      topY: 1.2,
      climbable: true
    });

    // Fogueira com pedras e brasas leves pré-alocadas em pool (-43.6, 7.6)
    const fireGroup = new THREE.Group();
    fireGroup.position.set(-43.6, 0.35, 7.6);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6f736d, flatShading: true });
    for (let s = 0; s < 6; s++) {
      const ang = (s / 6) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), stoneMat);
      st.position.set(Math.cos(ang) * 0.65, 0.1, Math.sin(ang) * 0.65);
      fireGroup.add(st);
    }
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.72, 5),
      new THREE.MeshStandardMaterial({
        color: 0xff8024,
        emissive: 0xff4400,
        emissiveIntensity: 1.25,
        flatShading: true
      })
    );
    flame.position.y = 0.4;
    fireGroup.add(flame);

    const emberGeo = new THREE.OctahedronGeometry(0.08, 0);
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xffcf54 });
    for (let e = 0; e < 6; e++) {
      const ember = new THREE.Mesh(emberGeo, emberMat);
      fireGroup.add(ember);
      this.campEmbers.push({ mesh: ember, phase: e / 6, flame });
    }
    this.worldGroup.add(fireGroup);
    this.solidColliders.push({
      x: -43.6,
      z: 7.6,
      radius: 0.78,
      bottomY: 0.35,
      topY: 1.35,
      climbable: false
    });

    // Mirante rochoso escalável + pedras costeiras para os 3 Segredos de Feiticeiro
    this._addClimbableRock({
      x: -49.2,
      z: 5.0,
      bottomY: 0.2,
      topY: 1.75,
      radius: 1.95,
      sideHex: 0x6b6054,
      topHex: 0x85916c,
      climbable: true
    });
    this._addClimbableRock({
      x: -51.8,
      z: 4.2,
      bottomY: 0.2,
      topY: 3.25,
      radius: 2.25,
      sideHex: 0x5c5349,
      topHex: 0x7aa368,
      climbable: true
    });
    this._addClimbableRock({
      x: -46.2,
      z: -1.8,
      bottomY: -0.2,
      topY: 1.95,
      radius: 2.1,
      sideHex: 0x665d53,
      topHex: 0x8c8173,
      climbable: true
    });
    this._addClimbableRock({
      x: -53.6,
      z: 14.6,
      bottomY: -0.2,
      topY: 1.45,
      radius: 1.85,
      sideHex: 0x6e6253,
      topHex: 0x918065,
      climbable: true
    });

    this._addPalmTree(-40.6, 0.35, 3.2, 1.05);
    this._addPalmTree(-52.5, 0.35, 11.4, 1.15);
    this._addPalmTree(-45.5, 0.35, 15.8, 1.0);
    this._addFernAndRock(-40.4, 0.35, 13.8, false);
  }

  _buildDistantScenery() {
    const volcano = new THREE.Mesh(
      new THREE.ConeGeometry(22, 34, 9, 1, false),
      new THREE.MeshStandardMaterial({ color: 0x3b2726, flatShading: true })
    );
    volcano.position.set(0, 14, -58);
    this.worldGroup.add(volcano);
    this.occluderMeshes.push(volcano);

    const glow = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 5.2, 1.5, 8),
      new THREE.MeshStandardMaterial({
        color: 0xff5e14,
        emissive: 0xff3800,
        emissiveIntensity: 1.4,
        flatShading: true
      })
    );
    glow.position.set(0, 30.2, -58);
    this.worldGroup.add(glow);

    const smokeMat = new THREE.MeshStandardMaterial({
      color: 0x7a6c6b,
      transparent: true,
      opacity: 0.45,
      flatShading: true
    });
    for (let i = 0; i < 6; i++) {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + i * 0.22, 0), smokeMat);
      puff.userData.phase = i / 6;
      puff.userData.baseX = (Math.random() - 0.5) * 2.2;
      this.worldGroup.add(puff);
      this.smokePuffs.push(puff);
    }

    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true });
    const puffGeo = new THREE.DodecahedronGeometry(1.6, 0);
    for (let i = 0; i < 7; i++) {
      const cg = new THREE.Group();
      for (let k = 0; k < 3; k++) {
        const p = new THREE.Mesh(puffGeo, cloudMat);
        p.position.set((k - 1) * 1.4, k === 1 ? 0.4 : 0, 0);
        p.scale.setScalar(k === 1 ? 1.15 : 0.8);
        cg.add(p);
      }
      cg.position.set(-34 + i * 11, 20 + (i % 3) * 2.8, -44 - (i % 2) * 10);
      cg.userData.speed = 0.7 + (i % 3) * 0.3;
      this.worldGroup.add(cg);
      this.clouds.push(cg);
    }
  }

  /* ==========================================================================
   * 10 Portais Interativos com Progresso e Placa Canvas2D
   * ========================================================================== */

  _createPortalLabelTexture(spec, isUnlocked, isCompleted, bestCount, goalCount, goalIcon) {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isCompleted
      ? 'rgba(14, 58, 28, 0.9)'
      : isUnlocked
        ? 'rgba(16, 36, 52, 0.9)'
        : 'rgba(42, 18, 20, 0.9)';
    ctx.strokeStyle = isCompleted ? '#62ff9f' : isUnlocked ? '#ffd652' : '#ff6b6b';
    ctx.lineWidth = 6;

    const r = 24;
    ctx.beginPath();
    ctx.moveTo(r + 6, 8);
    ctx.lineTo(canvas.width - r - 6, 8);
    ctx.quadraticCurveTo(canvas.width - 6, 8, canvas.width - 6, r + 8);
    ctx.lineTo(canvas.width - 6, canvas.height - r - 8);
    ctx.quadraticCurveTo(canvas.width - 6, canvas.height - 8, canvas.width - r - 6, canvas.height - 8);
    ctx.lineTo(r + 6, canvas.height - 8);
    ctx.quadraticCurveTo(6, canvas.height - 8, 6, canvas.height - r - 8);
    ctx.lineTo(6, r + 8);
    ctx.quadraticCurveTo(6, 8, r + 6, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(spec.shortLabel.toUpperCase(), canvas.width / 2, 52);

    ctx.font = 'bold 24px sans-serif';
    if (!isUnlocked) {
      ctx.fillStyle = '#ff9999';
      ctx.fillText(`🔒 COMPLETE A FASE ${spec.levelId - 1}`, canvas.width / 2, 95);
    } else if (isCompleted) {
      ctx.fillStyle = '#9effbc';
      ctx.fillText(`⭐ CONCLUÍDA · ${goalIcon} ${bestCount}/${goalCount}`, canvas.width / 2, 95);
    } else {
      ctx.fillStyle = '#ffe582';
      ctx.fillText(`▶ ENTRAR · ${goalIcon} ${bestCount}/${goalCount}`, canvas.width / 2, 95);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildPortals(saveData, unlockAll) {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6f736c, flatShading: true });

    HUB_PORTAL_SPECS.forEach((spec) => {
      const cfg = LEVEL_CONFIGS[spec.levelIndex];
      const group = new THREE.Group();
      group.position.set(spec.x, spec.y, spec.z);
      group.rotation.y = spec.yaw;

      const step = new THREE.Mesh(
        new THREE.CylinderGeometry(2.15, 2.35, 0.24, 12),
        new THREE.MeshStandardMaterial({ color: 0x80796d, flatShading: true })
      );
      step.position.y = 0.1;
      step.receiveShadow = true;
      group.add(step);

      [-1.35, 1.35].forEach((px) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.0, 0.72), stoneMat);
        col.position.set(px, 1.5, 0);
        col.castShadow = true;
        group.add(col);
        this.occluderMeshes.push(col);

        // Colisor sólido no mundo real para cada pilar do portal
        const cosY = Math.cos(spec.yaw);
        const sinY = Math.sin(spec.yaw);
        this.solidColliders.push({
          x: spec.x + px * cosY,
          z: spec.z - px * sinY,
          radius: 0.48,
          bottomY: spec.y,
          topY: spec.y + 3.4,
          climbable: false
        });
      });

      const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.65, 0.85), stoneMat);
      lintel.position.set(0, 3.18, 0);
      lintel.castShadow = true;
      group.add(lintel);

      const ringMat = new THREE.MeshStandardMaterial({
        color: spec.ringColor,
        emissive: spec.themeColor,
        emissiveIntensity: 0.85,
        flatShading: true
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.12, 6, 16), ringMat);
      ring.position.set(0, 1.72, 0);
      group.add(ring);

      const fieldMat = new THREE.MeshStandardMaterial({
        color: spec.ringColor,
        emissive: spec.themeColor,
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide
      });
      const field = new THREE.Mesh(new THREE.CircleGeometry(1.04, 16), fieldMat);
      field.position.set(0, 1.72, 0);
      group.add(field);

      const padMat = new THREE.MeshBasicMaterial({
        color: spec.ringColor,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide
      });
      const padRing = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.65, 20), padMat);
      padRing.rotation.x = -Math.PI / 2;
      padRing.position.set(0, 0.24, 0.75);
      group.add(padRing);

      const starCrest = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.38, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffdf42,
          emissive: 0xc28a00,
          emissiveIntensity: 0.9,
          flatShading: true
        })
      );
      starCrest.position.set(0, 3.9, 0);
      starCrest.visible = false;
      group.add(starCrest);

      const spriteMat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false });
      const labelSprite = new THREE.Sprite(spriteMat);
      labelSprite.position.set(0, 4.75, 0);
      labelSprite.scale.set(3.8, 1.26, 1);
      group.add(labelSprite);

      this.worldGroup.add(group);

      this.portals.push({
        ...spec,
        cfg,
        group,
        ring,
        ringMat,
        field,
        fieldMat,
        padMat,
        starCrest,
        labelSprite,
        unlocked: false,
        completed: false,
        bestCount: 0
      });
    });

    this.refreshPortalVisuals(saveData, unlockAll);
  }

  refreshPortalVisuals(saveData, unlockAll = false) {
    const completedMap = saveData?.completed || {};
    const unlockedLevel = Number(saveData?.unlockedLevel) || 1;
    const bestCollectibles = saveData?.bestCollectibles || {};

    let portal6Open = false;

    for (let i = 0; i < this.portals.length; i++) {
      const p = this.portals[i];
      const unlocked = Boolean(unlockAll || p.levelId <= unlockedLevel);
      const completed = Boolean(completedMap[p.levelId]);
      const goalCount = p.cfg.goalCount;
      const savedBest = Number(bestCollectibles[p.levelId]) || 0;
      const bestCount = Math.min(goalCount, completed ? Math.max(savedBest, goalCount) : savedBest);

      p.unlocked = unlocked;
      p.completed = completed;
      p.bestCount = bestCount;

      if (p.levelId === 6) {
        portal6Open = unlocked;
      }

      if (!unlocked) {
        p.fieldMat.color.setHex(0x8c2429);
        p.fieldMat.emissive.setHex(0x470d10);
        p.fieldMat.opacity = 0.62;
        p.ringMat.color.setHex(0x694242);
        p.ringMat.emissive.setHex(0x361414);
        p.padMat.color.setHex(0xff4a4a);
        p.starCrest.visible = false;
      } else if (completed) {
        p.fieldMat.color.setHex(0x3eff8b);
        p.fieldMat.emissive.setHex(0x1eb85c);
        p.fieldMat.opacity = 0.86;
        p.ringMat.color.setHex(0xffd74a);
        p.ringMat.emissive.setHex(0xc99616);
        p.padMat.color.setHex(0x52ff96);
        p.starCrest.visible = true;
      } else {
        p.fieldMat.color.setHex(p.ringColor);
        p.fieldMat.emissive.setHex(p.themeColor);
        p.fieldMat.opacity = 0.85;
        p.ringMat.color.setHex(p.ringColor);
        p.ringMat.emissive.setHex(p.themeColor);
        p.padMat.color.setHex(p.ringColor);
        p.starCrest.visible = false;
      }

      const oldMap = p.labelSprite.material.map;
      p.labelSprite.material.map = this._createPortalLabelTexture(
        p,
        unlocked,
        completed,
        bestCount,
        goalCount,
        p.cfg.goalIcon
      );
      p.labelSprite.material.needsUpdate = true;
      if (oldMap) oldMap.dispose();
    }

    if (this.craterGateMesh) {
      this.craterGateOpen = portal6Open;
      this.craterGateMesh.visible = !portal6Open;
    }
  }

  _populateNPCsAndSecrets(saveData) {
    this.dinoAnchors = [
      {
        species: 'brachiosaurus',
        name: 'Braquiossauro Guia',
        icon: '🦕',
        x: -4.6,
        y: 0.0,
        z: 5.5,
        yaw: 0.55,
        isGuide: true,
        isRepeatable: true,
        message: 'Bem-vindos à Ilha de Massapê! Escalem pedras e procurem os 12 Ovos Secretos espalhados pelos 10 biomas!'
      },
      {
        species: 'triceratops',
        name: 'Tricerátops',
        icon: '🦖',
        x: -7.2,
        y: 0.35,
        z: 0.2,
        yaw: 0.8,
        isGuide: true,
        isRepeatable: true,
        message: 'Pulem nos cogumelos vermelhos! No Portal 1 você resgata o primo Enzo e desbloqueia o voo!'
      },
      {
        species: 'stegosaurus',
        name: 'Estegossauro',
        icon: '🦕',
        x: 6.2,
        y: 0.4,
        z: 2.2,
        yaw: -0.7,
        isGuide: true,
        isRepeatable: true,
        message: 'A leste ficam o Pântano e as Corredeiras do Rio Massapê — olhe atrás da cachoeira por um segredo!'
      },
      {
        species: 'raptor',
        name: 'Velociraptor Veloz',
        icon: '🦎',
        x: -5.0,
        y: 1.0,
        z: -9.8,
        yaw: 0.45,
        isGuide: true,
        isRepeatable: true,
        message: 'Use o botão 🎥 (ou tecla C) para centralizar a câmera! Mais a oeste fica a Caverna dos Cristais!'
      },
      {
        species: 'ankylosaurus',
        name: 'Anquilossauro',
        icon: '🐢',
        x: 4.8,
        y: 3.4,
        z: -20.6,
        yaw: -0.45,
        isGuide: true,
        isRepeatable: true,
        message: 'Depois da Cratera do Rei T-Rex aguardam as Cavernas, Corredeiras, Ruínas Lunares e a Fortaleza Celeste!'
      },
      {
        species: 'triceratops',
        name: 'Tricerátops Explorador',
        icon: '🦖',
        x: -17.2,
        y: 1.1,
        z: -5.2,
        yaw: 1.1,
        isGuide: true,
        isRepeatable: true,
        message: 'Na Caverna dos Cristais as pontes piscam no ritmo da música! Fique atento às cores!'
      },
      {
        species: 'raptor',
        name: 'Raptor das Nuvens',
        icon: '🦅',
        x: 15.2,
        y: 5.4,
        z: -21.2,
        yaw: -0.5,
        isGuide: true,
        isRepeatable: true,
        message: 'Na Fortaleza Celeste do Imperador Dino, Enzo acerta cristais no ar e Levi quebra o escudo com a Clava!'
      },
      {
        species: 'stegosaurus',
        name: 'Estegossauro de Feiticeiro',
        icon: '🧭',
        x: -24.5,
        y: -0.1,
        z: 9.2,
        yaw: 1.25,
        isGuide: true,
        isRepeatable: true,
        message: 'Atravesse a ponte de cordas para visitar a Ilha de Feiticeiro, lar da Noemi e de mais 3 segredos!'
      }
    ];

    // 15 Ovos Secretos (12 em Massapê + 3 na Ilha de Feiticeiro)
    const found = saveData?.hubSecrets || {};
    const allSecrets = [
      { id: 'hub_sec_01', type: 'goldEgg', x: -10.8, y: 4.15, z: 3.2 },
      { id: 'hub_sec_02', type: 'amber', x: 16.5, y: 1.6, z: 4.2 },
      { id: 'hub_sec_03', type: 'fireEgg', x: -17.8, y: 3.45, z: -10.5 },
      { id: 'hub_sec_04', type: 'blueCrystal', x: 17.6, y: 5.25, z: -11.8 },
      { id: 'hub_sec_05', type: 'iceEgg', x: -5.5, y: 3.25, z: -15.5 },
      { id: 'hub_sec_06', type: 'goldEgg', x: -15.8, y: 3.15, z: 7.6 },
      { id: 'hub_sec_07', type: 'pearlEgg', x: 26.2, y: 2.05, z: 8.8 },
      { id: 'hub_sec_08', type: 'luminousCrystal', x: -25.2, y: 2.35, z: -3.2 },
      { id: 'hub_sec_09', type: 'lunarRelic', x: -22.5, y: 7.65, z: -24.2 },
      { id: 'hub_sec_10', type: 'ancestralEgg', x: -5.2, y: 7.05, z: -35.8 },
      { id: 'hub_sec_11', type: 'skyCrown', x: 23.5, y: 9.85, z: -23.0 },
      { id: 'hub_sec_12', type: 'amber', x: 6.8, y: 2.15, z: 16.5 },
      { id: 'hub_sec_13', type: 'goldEgg', x: -51.8, y: 4.05, z: 4.2 },
      { id: 'hub_sec_14', type: 'blueCrystal', x: -46.2, y: 2.75, z: -1.8 },
      { id: 'hub_sec_15', type: 'pearlEgg', x: -53.6, y: 2.25, z: 14.6 }
    ];

    this.collectibleAnchors = allSecrets.filter((s) => !found[s.id]);

    this.clubAnchors = [{ x: -1.8, y: 1.25, z: -6.0 }];
    this.challengeAnchors = [
      { x: 4.6, y: 0.05, z: 5.2, type: 'stars', reward: 'super' }
    ];
  }

  /* ==========================================================================
   * API Determinística de Superfícies, Colisão Sólida & Atmosfera
   * ========================================================================== */

  getPortalAtPlayer(pos) {
    let nearest = null;
    let bestDist = Infinity;

    for (let i = 0; i < this.portals.length; i++) {
      const p = this.portals[i];
      const dx = pos.x - p.x;
      const dz = pos.z - p.z;
      const dist = Math.hypot(dx, dz);
      const dy = Math.abs(pos.y - p.y);
      if (dy < 2.4 && dist < bestDist) {
        bestDist = dist;
        nearest = p;
      }
    }
    return { portal: nearest, dist: bestDist };
  }

  getPathCenterX() {
    return 0;
  }

  getContinuousPathY() {
    return 0;
  }

  getSurfaceMaterial(z) {
    return z < -11 && z > -21 ? 'ice' : 'dirt';
  }

  getSurfaceAt(x, z, footY = null) {
    let best = null;
    const maxAcceptY = footY === null ? 999 : footY + 0.78;

    const consider = (candY, centerX, halfWidth, material, isSafeLedge, vx = 0, vz = 0) => {
      if (candY > maxAcceptY) return;
      if (!best || candY > best.y) {
        best = {
          hasGround: true,
          y: candY,
          centerX,
          halfWidth,
          material,
          isSafeLedge,
          vx,
          vz
        };
      }
    };

    for (let i = 0; i < this.surfaceBoxes.length; i++) {
      const b = this.surfaceBoxes[i];
      if (x >= b.minX - 0.22 && x <= b.maxX + 0.22 && z >= b.minZ - 0.22 && z <= b.maxZ + 0.22) {
        const tz = THREE.MathUtils.clamp((b.maxZ - z) / Math.max(0.01, b.maxZ - b.minZ), 0, 1);
        const tx = THREE.MathUtils.clamp((x - b.minX) / Math.max(0.01, b.maxX - b.minX), 0, 1);
        const y = THREE.MathUtils.lerp(b.yStart, b.yEnd, tz) + (tx - 0.5) * b.yLeftDelta;
        const safe =
          x >= b.minX + b.safeMargin &&
          x <= b.maxX - b.safeMargin &&
          z >= b.minZ + b.safeMargin &&
          z <= b.maxZ - b.safeMargin;
        consider(y, (b.minX + b.maxX) * 0.5, (b.maxX - b.minX) * 0.5, b.material, safe && !b.isOneWay);
      }
    }

    for (let i = 0; i < this.surfaceDiscs.length; i++) {
      const d = this.surfaceDiscs[i];
      const dist = Math.hypot(x - d.cx, z - d.cz);
      if (dist <= d.radius + 0.22) {
        const safe = dist <= Math.max(0.5, d.radius - d.safeMargin) && !d.isOneWay;
        consider(d.y, d.cx, d.radius, d.material, safe);
      }
    }

    for (let i = 0; i < this.movingPlatforms.length; i++) {
      const m = this.movingPlatforms[i];
      if (Math.abs(x - m.curX) <= m.halfW + 0.25 && Math.abs(z - m.curZ) <= m.halfD + 0.25) {
        consider(m.y, m.curX, m.halfW, m.material, false, m.vx, m.vz);
      }
    }

    // Topo de pedras e platôs escaláveis ({ x, z, radius, bottomY, topY, climbable })
    for (let i = 0; i < this.solidColliders.length; i++) {
      const c = this.solidColliders[i];
      if (!c.climbable) continue;
      const dist = Math.hypot(x - c.x, z - c.z);
      if (dist <= c.radius + 0.24) {
        consider(c.topY, c.x, c.radius, 'dirt', dist <= Math.max(0.35, c.radius - 0.35));
      }
    }

    if (best) return best;
    return {
      hasGround: false,
      y: -0.35,
      centerX: 0,
      halfWidth: HUB_RADIUS,
      material: 'dirt',
      isSafeLedge: true,
      vx: 0,
      vz: 0
    };
  }

  /**
   * Repulsão radial suave (sliding collision) contra árvores, pilares,
   * pedras altas (permitindo subir degraus baixos naturalmente) e dinossauros aliados.
   */
  resolveSolidCollisions(pos, entityRadius, footY, extraColliders = null) {
    const checkList = (list) => {
      if (!list) return;
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        // Se está acima do topo ou abaixo do objeto elevado, não empurra lateralmente
        if (footY >= c.topY - 0.14 || footY + 1.55 < c.bottomY) continue;
        // Degrau natural baixo em pedra escalável: deixa getSurfaceAt subir suavemente
        if (c.climbable && c.topY - footY > 0 && c.topY - footY <= 0.62) continue;

        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const minDist = c.radius + entityRadius;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            pos.x = c.x + (dx / dist) * minDist;
            pos.z = c.z + (dz / dist) * minDist;
          } else {
            pos.z = c.z + minDist;
          }
        }
      }
    };

    checkList(this.solidColliders);
    checkList(extraColliders);
  }

  getClimbBoostTarget(x, footY, z) {
    for (let i = 0; i < this.solidColliders.length; i++) {
      const c = this.solidColliders[i];
      if (!c.climbable) continue;
      const dy = c.topY - footY;
      if (dy > 0.35 && dy <= 3.1 && Math.hypot(x - c.x, z - c.z) <= c.radius + 1.45) {
        return { topY: c.topY };
      }
    }
    for (let i = 0; i < this.surfaceBoxes.length; i++) {
      const b = this.surfaceBoxes[i];
      const topY = Math.max(b.yStart, b.yEnd);
      const dy = topY - footY;
      if (
        dy > 0.55 &&
        dy <= 3.4 &&
        x >= b.minX - 1.35 &&
        x <= b.maxX + 1.35 &&
        z >= b.minZ - 1.35 &&
        z <= b.maxZ + 1.35
      ) {
        return { topY };
      }
    }
    for (let i = 0; i < this.surfaceDiscs.length; i++) {
      const d = this.surfaceDiscs[i];
      const dy = d.y - footY;
      if (dy > 0.55 && dy <= 3.4 && Math.hypot(x - d.cx, z - d.cz) <= d.radius + 1.35) {
        return { topY: d.y };
      }
    }
    return null;
  }

  checkSignInteractions(playerPos, dt, elapsed, onTrigger) {
    for (let i = 0; i < this.signPosts.length; i++) {
      const sp = this.signPosts[i];
      if (sp.marker) {
        sp.marker.rotation.y += dt * 2.4;
        sp.marker.position.y = 2.45 + Math.sin(elapsed * 3.5 + i) * 0.1;
      }
      if (!playerPos) continue;
      if (sp.cooldown > 0) sp.cooldown = Math.max(0, sp.cooldown - dt);

      const dist = Math.hypot(playerPos.x - sp.x, playerPos.z - sp.z);
      if (sp.read && sp.cooldown <= 0 && dist > 6.5) {
        sp.read = false;
      }
      if (dist < 3.4 && !sp.read && sp.cooldown <= 0) {
        sp.read = true;
        sp.cooldown = 16.0;
        onTrigger?.(sp);
      }
    }
  }

  getSafeFloorRefY() {
    return -1.0;
  }

  clampPositionToSafeBounds(pos) {
    const dx = pos.x;
    const dz = pos.z - HUB_CENTER_Z;
    const dist = Math.hypot(dx, dz);

    const onBridge = pos.x >= -36.5 && pos.x <= -27.2 && pos.z >= 6.1 && pos.z <= 9.9;
    const fdx = pos.x - FEITICEIRO_CX;
    const fdz = pos.z - FEITICEIRO_CZ;
    const fDist = Math.hypot(fdx, fdz);

    if (dist > HUB_RADIUS && !onBridge && fDist > FEITICEIRO_RADIUS) {
      if (pos.x < -36.4) {
        if (fDist > 0.001) {
          pos.x = FEITICEIRO_CX + (fdx / fDist) * FEITICEIRO_RADIUS;
          pos.z = FEITICEIRO_CZ + (fdz / fDist) * FEITICEIRO_RADIUS;
        }
      } else if (pos.x <= -27.2 && Math.abs(pos.z - 8.0) < 4.5) {
        pos.z = THREE.MathUtils.clamp(pos.z, 6.2, 9.8);
      } else if (dist > 0.001) {
        pos.x = (dx / dist) * HUB_RADIUS;
        pos.z = HUB_CENTER_Z + (dz / dist) * HUB_RADIUS;
      }
    }

    if (!this.craterGateOpen && pos.z < -25.8 && pos.z > -30.5 && Math.abs(pos.x) < 2.9 && pos.y > 4.5) {
      pos.z = -25.8;
    }
  }

  tryTriggerBouncePad(x, y, z, vy) {
    if (vy > 4.0) return 0;
    for (let i = 0; i < this.bouncePads.length; i++) {
      const p = this.bouncePads[i];
      const dist = Math.hypot(x - p.x, z - p.z);
      if (dist <= p.radius + 0.35 && Math.abs(y - p.y) < 1.25) {
        p.squashTimer = 0.28;
        return p.impulse;
      }
    }
    return 0;
  }

  getUpdraftAt(x, y, z) {
    for (let i = 0; i < this.updrafts.length; i++) {
      const u = this.updrafts[i];
      const dist = Math.hypot(x - u.x, z - u.z);
      if (dist <= u.radius && y >= u.yBottom - 0.5 && y <= u.yTop) {
        return u;
      }
    }
    return null;
  }

  getBoostAt(x, y, z) {
    for (let i = 0; i < this.boostPads.length; i++) {
      const b = this.boostPads[i];
      if (
        Math.abs(x - b.x) <= b.halfW + 0.2 &&
        Math.abs(z - b.z) <= b.halfD + 0.2 &&
        Math.abs(y - b.y) < 1.0
      ) {
        return b;
      }
    }
    return null;
  }

  resolveBarrierCollisions() {
    // Sem barreiras destrutíveis no Hub
  }

  _detectZoneAt(pos) {
    if (!pos) return 'jungle';
    if (pos.x < -31.0 && pos.z > 0.0) return 'feiticeiro';
    if (pos.x < -17.5 && pos.z < -20.5) return 'ruins';
    if (pos.x > 14.0 && pos.z < -20.0) return 'fortress';
    if (pos.x < -17.5 && pos.z >= -12.5) return 'crystals';
    if (pos.x > 17.5 && pos.z >= -1.0) return 'river';
    if (pos.z < -23.5) return 'crater';
    if (pos.x < -7.5 && pos.z < -9.5) return 'volcano';
    if (pos.x > 7.5 && pos.z < -7.0) return 'canyon';
    if (pos.x > 5.5 && pos.z >= -7.0) return 'swamp';
    if (pos.z < -9.5 && Math.abs(pos.x) <= 7.5) return 'ice';
    return 'jungle';
  }

  update(dt, elapsed, playerPos) {
    for (let i = 0; i < this.movingPlatforms.length; i++) {
      const m = this.movingPlatforms[i];
      const prevX = m.curX;
      const prevZ = m.curZ;
      m.curX = m.baseX + Math.sin(elapsed * m.speed + m.phase) * m.ampX;
      m.curZ = m.baseZ + Math.cos(elapsed * m.speed + m.phase) * m.ampZ;
      m.vx = dt > 0 ? (m.curX - prevX) / dt : 0;
      m.vz = dt > 0 ? (m.curZ - prevZ) / dt : 0;
      m.mesh.position.set(m.curX, m.y - 0.19, m.curZ);
    }

    for (let i = 0; i < this.bouncePads.length; i++) {
      const p = this.bouncePads[i];
      if (p.squashTimer > 0) {
        p.squashTimer = Math.max(0, p.squashTimer - dt);
        const k = 1 - p.squashTimer / 0.28;
        const bounce = 1 + Math.sin(k * Math.PI * 2) * 0.25 * (1 - k);
        p.mesh.scale.set(1 / Math.sqrt(bounce), bounce, 1 / Math.sqrt(bounce));
      } else {
        const idle = 1 + Math.sin(elapsed * 4.2 + i) * 0.04;
        p.mesh.scale.set(1, idle, 1);
      }
    }

    for (let i = 0; i < this.updrafts.length; i++) {
      const u = this.updrafts[i];
      for (let r = 0; r < u.rings.length; r++) {
        const ring = u.rings[r];
        const t = (elapsed * 0.78 + ring.phase) % 1;
        ring.mesh.position.y = t * u.height;
        ring.mesh.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.25);
        ring.mesh.material.opacity = Math.sin(t * Math.PI) * 0.85;
      }
    }

    for (let i = 0; i < this.boostPads.length; i++) {
      const b = this.boostPads[i];
      for (let c = 0; c < b.chevrons.length; c++) {
        b.chevrons[c].scale.setScalar(0.75 + 0.3 * Math.sin(elapsed * 9 - c * 1.1));
      }
    }

    for (let i = 0; i < this.portals.length; i++) {
      const p = this.portals[i];
      p.ring.rotation.z += dt * (p.unlocked ? (p.completed ? 1.8 : 1.1) : 0.25);
      const pulse = 1 + Math.sin(elapsed * (p.unlocked ? 4.5 : 2.0) + i) * 0.05;
      p.field.scale.set(pulse, pulse, 1);
      p.labelSprite.position.y = 4.75 + Math.sin(elapsed * 2.4 + i) * 0.1;
      if (p.starCrest.visible) {
        p.starCrest.rotation.y += dt * 2.2;
      }
    }

    for (let i = 0; i < this.waterMeshes.length; i++) {
      this.waterMeshes[i].material.emissiveIntensity = 0.42 + Math.sin(elapsed * 2.1 + i) * 0.12;
    }
    for (let i = 0; i < this.lavaMeshes.length; i++) {
      this.lavaMeshes[i].material.emissiveIntensity = 0.9 + Math.sin(elapsed * 3.4 + i) * 0.25;
    }
    for (let i = 0; i < this.waterfallCurtains.length; i++) {
      this.waterfallCurtains[i].material.emissiveIntensity = 0.65 + Math.sin(elapsed * 6 + i) * 0.2;
    }
    for (let i = 0; i < this.campEmbers.length; i++) {
      const em = this.campEmbers[i];
      const cyc = (elapsed * 0.72 + em.phase) % 1;
      em.mesh.position.set(
        Math.sin(elapsed * 5 + i * 1.4) * 0.22,
        0.45 + cyc * 1.15,
        Math.cos(elapsed * 4.5 + i) * 0.22
      );
      em.mesh.scale.setScalar(1.0 - cyc * 0.75);
      if (i === 0 && em.flame) {
        em.flame.scale.y = 0.9 + Math.sin(elapsed * 14) * 0.16;
      }
    }

    for (let i = 0; i < this.smokePuffs.length; i++) {
      const puff = this.smokePuffs[i];
      const cycle = (elapsed * 0.12 + puff.userData.phase) % 1;
      puff.position.set(
        puff.userData.baseX + Math.sin(elapsed + i) * 1.4,
        31.5 + cycle * 16,
        -58 + Math.cos(elapsed * 0.7 + i) * 1.0
      );
      puff.scale.setScalar(0.8 + cycle * 1.6);
    }

    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 44) c.position.x = -44;
    }

    if (playerPos) {
      this.dirLight.target.position.set(playerPos.x * 0.65, playerPos.y + 1, playerPos.z - 2);
      this.dirLight.position.set(playerPos.x * 0.65 + 14, playerPos.y + 24, playerPos.z + 14);

      this._currentZone = this._detectZoneAt(playerPos);
      const theme = ZONE_THEMES[this._currentZone] || ZONE_THEMES.jungle;
      const blend = Math.min(1, dt * 2.4);

      this._tSky.setHex(theme.sky);
      this._tFog.setHex(theme.fog);
      this._tHemiSky.setHex(theme.hemiSky);
      this._tHemiGround.setHex(theme.hemiGround);
      this._tDir.setHex(theme.dirColor);
      this._tMote.setHex(theme.moteColor);

      this._cSky.lerp(this._tSky, blend);
      this._cFog.lerp(this._tFog, blend);
      this._cHemiSky.lerp(this._tHemiSky, blend);
      this._cHemiGround.lerp(this._tHemiGround, blend);
      this._cDir.lerp(this._tDir, blend);
      this._cMote.lerp(this._tMote, blend);

      this.scene.background.copy(this._cSky);
      if (this.scene.fog) this.scene.fog.color.copy(this._cFog);
      this.hemiLight.color.copy(this._cHemiSky);
      this.hemiLight.groundColor.copy(this._cHemiGround);
      this.dirLight.color.copy(this._cDir);

      const isSnow = this._currentZone === 'ice';
      for (let i = 0; i < this.airMotes.length; i++) {
        const m = this.airMotes[i];
        m.mesh.material.color.copy(this._cMote);
        const cycle = (elapsed * m.speed * 0.28 + m.phase) % 1;
        const yOff = isSnow ? (1 - cycle) * 4.2 : cycle * 3.5;
        m.mesh.position.set(
          playerPos.x + m.offsetX * 0.65 + Math.sin(elapsed * 1.6 + m.phase) * 0.4,
          playerPos.y + 0.4 + yOff,
          playerPos.z - 4 + m.offsetZ * 0.55
        );
        m.mesh.rotation.y += dt * 1.8;
      }
    }
  }
}
