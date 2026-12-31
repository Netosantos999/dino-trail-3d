import * as THREE from 'three';
import { LEVEL_CONFIGS } from './LevelBuilder.js';

const HUB_RADIUS = 25.5;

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
    exitX: -7.8,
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
    x: -12.5,
    y: 2.8,
    z: -16.5,
    yaw: 0.35,
    exitX: -10.6,
    exitY: 2.8,
    exitZ: -13.3,
    ringColor: 0xff5a2b,
    themeColor: 0xc94122
  },
  {
    levelId: 4,
    levelIndex: 3,
    zone: 'canyon',
    shortLabel: '4 · Ventos',
    x: 12.5,
    y: 4.0,
    z: -16.5,
    yaw: -0.35,
    exitX: 10.6,
    exitY: 4.0,
    exitZ: -13.2,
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
    z: -18.5,
    yaw: 0.0,
    exitX: 0.0,
    exitY: 2.4,
    exitZ: -15.0,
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
    z: -31.5,
    yaw: 0.0,
    exitX: 0.0,
    exitY: 6.2,
    exitZ: -27.8,
    ringColor: 0xffe04a,
    themeColor: 0xd94426
  }
];

/**
 * Constrói o Mundo Semiaberto Central (Ilha de Massapê — HUB_ISLAND)
 * otimizado para 60 FPS em modo retrato 9:16, com 6 regiões temáticas,
 * portais interativos com progresso e segredos para Levi e Enzo.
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
      goalIcon: '✨',
      goalCount: 5,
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

    // Superfícies & interações compatíveis com Player, DinoNPCs, Collectibles e Challenges
    this.surfaceBoxes = [];
    this.surfaceDiscs = [];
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

    this._spawnPos = new THREE.Vector3(0, 0.25, 8.2);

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
    this.scene.fog = new THREE.Fog(jt.fog, 42, 132);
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
   * Helpers de Geometria & Superfícies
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
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(Math.cos(a) * 0.82, 3.25, Math.sin(a) * 0.82);
      leaf.rotation.y = -a;
      leaf.rotation.z = -0.26;
      group.add(leaf);
    }

    this.worldGroup.add(group);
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

    if (hasRock) {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.45, 0),
        new THREE.MeshStandardMaterial({ color: 0x6b7068, flatShading: true })
      );
      rock.scale.set(1.2, 0.75, 1.0);
      rock.position.set(0.45, 0.22, -0.25);
      group.add(rock);
    }

    this.worldGroup.add(group);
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

  /* ==========================================================================
   * Construção das 6 Regiões Temáticas da Ilha de Massapê
   * ========================================================================== */

  _buildBaseOceanAndIsland() {
    // Oceano raso ao redor da Ilha de Massapê
    const ocean = new THREE.Mesh(
      new THREE.CylinderGeometry(64, 64, 0.4, 24),
      new THREE.MeshStandardMaterial({
        color: 0x268ea8,
        emissive: 0x0b3947,
        emissiveIntensity: 0.38,
        roughness: 0.32,
        flatShading: true
      })
    );
    ocean.position.set(0, -1.35, -6);
    this.worldGroup.add(ocean);
    this.waterMeshes.push(ocean);

    // Praia de areia dourada do Ceará circundando a ilha
    this._addDisc({
      cx: 0,
      cz: -4,
      y: -0.35,
      radius: 26.5,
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
      radius: 8.6,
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

    this._addPalmTree(-6.2, 0, 9.5, 1.08);
    this._addPalmTree(6.2, 0, 9.5, 1.05);
    this._addFernAndRock(-4.2, 0, 1.8, true);
    this._addFernAndRock(4.5, 0, 1.8, true);
  }

  _buildRegion1Jungle() {
    // Trilha ampla e suave conectando Praça Central -> Clareira da Selva (Oeste)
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

    // Degrau / rampa lateral extra para subir de volta facilmente pela beira da areia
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

    // Clareira do Portal 1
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

    // Cogumelo-mola funcional que leva à plataforma elevada secreta na copa
    this._addBounceMushroom(-6.2, 0.28, 1.8, 14.8, false);
    this._addBounceMushroom(-13.8, 0.6, -0.5, 13.5, false);

    // Plataforma elevada nas copas para explorar segredo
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

    this._addPalmTree(-14.2, 0.6, -4.8, 1.15);
    this._addPalmTree(-12.6, 0.6, 4.2, 0.95);
    this._addFernAndRock(-7.8, 0.6, -5.2, true);
  }

  _buildRegion2Swamp() {
    // Lagoa rasinha turquesa do pântano (anda na água sem dano)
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

    // Passarela de madeira sobre a água até o Portal 2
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

    // Ilha do Portal 2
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

    // Jangada móvel ancorada balançando perto do cais para ilha secreta ao sul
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

    // Ilhota bônus no Pântano + Gêiser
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
    this._addPalmTree(15.2, 0.55, -4.2, 1.0);
  }

  _buildRegion3Volcano() {
    // Rampa de pedra subindo da Selva até os Patamares do Vulcão (Noroeste)
    this._addBox({
      minX: -14.2,
      maxX: -9.8,
      minZ: -13.2,
      maxZ: -5.8,
      yStart: 0.6,
      yEnd: 2.8,
      colorHex: 0x574247,
      edgeHex: 0x993a24,
      cliffHex: 0x3b2421
    });

    // Platô do Portal 3
    this._addDisc({
      cx: -12.5,
      cz: -16.5,
      y: 2.8,
      radius: 5.0,
      material: 'dirt',
      topHex: 0x4f3d42,
      sideHex: 0x361e1c,
      thickness: 3.4
    });

    // Poço decorativo de lava + Cristal de Água ornamental
    const lavaPatch = new THREE.Mesh(
      new THREE.CylinderGeometry(2.0, 2.0, 0.14, 10),
      new THREE.MeshStandardMaterial({
        color: 0xff5514,
        emissive: 0xd42c00,
        emissiveIntensity: 1.0,
        flatShading: true
      })
    );
    lavaPatch.position.set(-16.2, 2.75, -13.2);
    this.worldGroup.add(lavaPatch);
    this.lavaMeshes.push(lavaPatch);

    // Saliência rochosa secreta a oeste do vulcão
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
      minX: -16.5,
      maxX: -13.5,
      minZ: -12.5,
      maxZ: -9.5,
      yStart: 2.6,
      yEnd: 2.75,
      colorHex: 0x6b473b,
      edgeHex: 0x993a24,
      deepCliff: false
    });

    // Cristal de Água azul decorativo ao lado do Portal 3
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
    crystal.position.set(-9.2, 3.55, -15.0);
    this.worldGroup.add(crystal);
  }

  _buildRegion4Canyon() {
    // Terraço intermediário com corrente de vento ascendente (Updraft)
    this._addDisc({
      cx: 11.8,
      cz: -8.6,
      y: 0.75,
      radius: 3.6,
      material: 'dirt',
      topHex: 0xc97b49,
      sideHex: 0x824424,
      thickness: 1.8
    });
    this._addBox({
      minX: 9.8,
      maxX: 13.6,
      minZ: -7.5,
      maxZ: -4.2,
      yStart: 0.55,
      yEnd: 0.75,
      colorHex: 0xc47543,
      edgeHex: 0x914a25
    });

    // Escada / rampa de pedra alternativa para que Levi também suba ao Portal 4 sem voo
    this._addBox({
      minX: 6.2,
      maxX: 9.4,
      minZ: -16.8,
      maxZ: -9.5,
      yStart: 1.2,
      yEnd: 4.0,
      colorHex: 0xba6c3f,
      edgeHex: 0x8a4320,
      cliffHex: 0x6e3418
    });
    this._addBox({
      minX: 2.5,
      maxX: 7.2,
      minZ: -11.5,
      maxZ: -7.8,
      yStart: 0.4,
      yEnd: 1.25,
      colorHex: 0xba6c3f,
      edgeHex: 0x8a4320,
      cliffHex: 0x6e3418
    });

    // Platô do Portal 4 (Cânion dos Ventos)
    this._addDisc({
      cx: 12.5,
      cz: -16.5,
      y: 4.0,
      radius: 4.8,
      material: 'dirt',
      topHex: 0xd1824f,
      sideHex: 0x804220,
      thickness: 4.6
    });

    // Pilar secreto no céu alcançável pela corrente de vento ascendente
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

    // Corrente de vento ascendente funcional (testa o voo do Enzo e eleva Levi!)
    const uX = 11.8;
    const uZ = -10.4;
    const uHeight = 5.4;
    const rings = [];
    const ringGeo = new THREE.TorusGeometry(1.75, 0.08, 6, 18);
    const holder = new THREE.Group();
    holder.position.set(uX, 0.6, uZ);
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
      x: uX,
      z: uZ,
      yBottom: 0.4,
      yTop: 6.2,
      radius: 2.4,
      height: uHeight,
      liftSpeed: 10.6,
      rings
    });
  }

  _buildRegion5Ice() {
    // Rampa central escorregadia de gelo (Praça Central -> Área Glacial)
    this._addBox({
      minX: -3.2,
      maxX: 3.2,
      minZ: -15.5,
      maxZ: -2.0,
      yStart: 0.0,
      yEnd: 2.4,
      material: 'ice',
      colorHex: 0x8cdaf5,
      edgeHex: 0xdcf7ff,
      cliffHex: 0x3b6687
    });

    // Platô do Portal 5 (Gelo)
    this._addDisc({
      cx: 0.0,
      cz: -18.5,
      y: 2.4,
      radius: 5.2,
      material: 'ice',
      topHex: 0x9ce2fa,
      sideHex: 0x3a6485,
      thickness: 3.0
    });

    // Faixa Turbo funcional no caminho de gelo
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

    // Afloramento de cristal de gelo secreto ao lado esquerdo da pista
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
    // Grande escada/ponte ancestral subindo para a Cratera do Rei T-Rex (Extremo Norte)
    this._addBox({
      minX: -2.8,
      maxX: 2.8,
      minZ: -27.2,
      maxZ: -21.8,
      yStart: 2.4,
      yEnd: 6.2,
      colorHex: 0x4b424d,
      edgeHex: 0xb34224,
      cliffHex: 0x26161a
    });

    // Conexões das asas Vulcão (Esquerda) e Cânion (Direita) com o caminho da Cratera
    this._addBox({
      minX: -9.8,
      maxX: -2.4,
      minZ: -20.5,
      maxZ: -16.8,
      yStart: 2.75,
      yEnd: 2.5,
      colorHex: 0x5c474a,
      edgeHex: 0x993a24,
      cliffHex: 0x361e1c
    });
    this._addBox({
      minX: 2.4,
      maxX: 9.8,
      minZ: -20.5,
      maxZ: -16.8,
      yStart: 2.6,
      yEnd: 3.9,
      colorHex: 0x9c6544,
      edgeHex: 0x804220,
      cliffHex: 0x542c17
    });

    // Platô Supremo da Cratera (Portal 6)
    this._addDisc({
      cx: 0.0,
      cz: -31.5,
      y: 6.2,
      radius: 5.8,
      material: 'dirt',
      topHex: 0x40333b,
      sideHex: 0x241214,
      thickness: 6.8
    });

    // Pilares ancestrais flanqueando a subida da Cratera
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x52464f, flatShading: true });
    const fireMat = new THREE.MeshStandardMaterial({
      color: 0xff9e2c,
      emissive: 0xff4500,
      emissiveIntensity: 1.2,
      flatShading: true
    });
    [-3.4, 3.4].forEach((px) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 3.2, 6), pillarMat);
      col.position.set(px, 7.8, -28.6);
      col.castShadow = true;
      this.worldGroup.add(col);

      const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.38, 0), fireMat);
      flame.position.set(px, 9.65, -28.6);
      this.worldGroup.add(flame);
    });

    // Portão ancestral visual na entrada da Cratera (brilha vermelho quando bloqueado)
    const gateGroup = new THREE.Group();
    gateGroup.position.set(0, 6.2, -27.2);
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
  }

  _buildDistantScenery() {
    // Grande vulcão ancestral de Massapê ao fundo (-Z)
    const volcano = new THREE.Mesh(
      new THREE.ConeGeometry(22, 34, 9, 1, false),
      new THREE.MeshStandardMaterial({ color: 0x3b2726, flatShading: true })
    );
    volcano.position.set(0, 14, -56);
    this.worldGroup.add(volcano);

    const glow = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 5.2, 1.5, 8),
      new THREE.MeshStandardMaterial({
        color: 0xff5e14,
        emissive: 0xff3800,
        emissiveIntensity: 1.4,
        flatShading: true
      })
    );
    glow.position.set(0, 30.2, -56);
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
      cg.position.set(-34 + i * 11, 20 + (i % 3) * 2.8, -42 - (i % 2) * 10);
      cg.userData.speed = 0.7 + (i % 3) * 0.3;
      this.worldGroup.add(cg);
      this.clouds.push(cg);
    }
  }

  /* ==========================================================================
   * 6 Portais Interativos com Progresso e Placa Canvas2D
   * ========================================================================== */

  _createPortalLabelTexture(spec, isUnlocked, isCompleted, bestCount, goalCount, goalIcon) {
    const canvas = document.createElement('canvas');
    canvas.width = 384;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fundo arredondado da placa flutuante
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
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(spec.shortLabel.toUpperCase(), canvas.width / 2, 52);

    ctx.font = 'bold 25px sans-serif';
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

      // Pedestal e arco de pedra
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

      // Tapete luminoso no chão para sinalizar área exata de entrada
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

      // Estrela flutuante quando concluído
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

      // Placa Canvas 2D flutuante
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
    // 5 Dinossauros aliados espalhados por Massapê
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
        message: 'Bem-vindos à Ilha de Massapê! Siga pelos portais iluminados para salvar os ovos do Rei T-Rex!'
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
        message: 'Pule nos cogumelos vermelhos! No Portal 1 você resgata o primo Enzo na Selva!'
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
        message: 'Atravesse a ponte até o Pântano! A jangada desliza até um Âmbar secreto na ilhota!'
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
        message: 'No gelo use a faixa Turbo! E lá na direita tem vento forte para o Enzo treinar o voo!'
      },
      {
        species: 'ankylosaurus',
        name: 'Anquilossauro',
        icon: '🐢',
        x: 4.8,
        y: 3.4,
        z: -21.2,
        yaw: -0.45,
        isGuide: true,
        isRepeatable: true,
        message: 'Conclua as 5 regiões para abrir o Portão da Cratera e enfrentar o Rei T-Rex!'
      }
    ];

    // 5 Segredos espalhados pelas áreas exploráveis do Hub (excluindo os já coletados no save)
    const found = saveData?.hubSecrets || {};
    const allSecrets = [
      { id: 'hub_jungle_canopy', type: 'goldEgg', x: -10.8, y: 4.15, z: 3.2 },
      { id: 'hub_swamp_islet', type: 'amber', x: 16.5, y: 1.6, z: 4.2 },
      { id: 'hub_volcano_ridge', type: 'fireEgg', x: -17.8, y: 3.45, z: -10.5 },
      { id: 'hub_canyon_spire', type: 'blueCrystal', x: 17.6, y: 5.25, z: -11.8 },
      { id: 'hub_ice_crystal', type: 'iceEgg', x: -5.5, y: 3.25, z: -15.5 }
    ];

    this.collectibleAnchors = allSecrets.filter((s) => !found[s.id]);

    // 1 Clava decorativa/funcional perto do Vulcão & Gelo + 1 Totem de Desafio opcional na Praça
    this.clubAnchors = [{ x: -1.8, y: 1.25, z: -6.0 }];
    this.challengeAnchors = [
      { x: 4.6, y: 0.05, z: 5.2, type: 'stars', reward: 'super' }
    ];
  }

  /* ==========================================================================
   * API Determinística de Superfícies & Atmosfera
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
    return z < -12 ? 'ice' : 'dirt';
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

  getSafeFloorRefY() {
    return -1.0;
  }

  clampPositionToSafeBounds(pos) {
    // Limite suave circular da Ilha de Massapê
    const cz = -4.0;
    const dx = pos.x;
    const dz = pos.z - cz;
    const dist = Math.hypot(dx, dz);
    if (dist > HUB_RADIUS && dist > 0.001) {
      pos.x = (dx / dist) * HUB_RADIUS;
      pos.z = cz + (dz / dist) * HUB_RADIUS;
    }

    // Impede entrada física na parte fechada do Portão da Cratera se Portal 6 estiver bloqueado
    if (!this.craterGateOpen && pos.z < -26.5 && pos.z > -31.0 && Math.abs(pos.x) < 2.9 && pos.y > 4.5) {
      pos.z = -26.5;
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
    // Sem barreiras destrutíveis bloqueando exploração no Hub
  }

  _detectZoneAt(pos) {
    if (!pos) return 'jungle';
    if (pos.z < -23.5) return 'crater';
    if (pos.x < -7.0 && pos.z < -9.5) return 'volcano';
    if (pos.x > 6.5 && pos.z < -7.0) return 'canyon';
    if (pos.x > 5.5 && pos.z >= -7.0) return 'swamp';
    if (pos.z < -9.5 && Math.abs(pos.x) <= 7.0) return 'ice';
    return 'jungle';
  }

  update(dt, elapsed, playerPos) {
    // Jangada balançando no pântano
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

    // Cogumelos e gêiseres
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

    // Anéis da corrente de ar no Cânion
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

    // Faixa turbo no Gelo
    for (let i = 0; i < this.boostPads.length; i++) {
      const b = this.boostPads[i];
      for (let c = 0; c < b.chevrons.length; c++) {
        b.chevrons[c].scale.setScalar(0.75 + 0.3 * Math.sin(elapsed * 9 - c * 1.1));
      }
    }

    // Portais animados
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

    // Água & lava pulsing
    for (let i = 0; i < this.waterMeshes.length; i++) {
      this.waterMeshes[i].material.emissiveIntensity = 0.42 + Math.sin(elapsed * 2.1 + i) * 0.12;
    }
    for (let i = 0; i < this.lavaMeshes.length; i++) {
      this.lavaMeshes[i].material.emissiveIntensity = 0.9 + Math.sin(elapsed * 3.4 + i) * 0.25;
    }

    // Fumaça do vulcão e nuvens
    for (let i = 0; i < this.smokePuffs.length; i++) {
      const puff = this.smokePuffs[i];
      const cycle = (elapsed * 0.12 + puff.userData.phase) % 1;
      puff.position.set(
        puff.userData.baseX + Math.sin(elapsed + i) * 1.4,
        31.5 + cycle * 16,
        -56 + Math.cos(elapsed * 0.7 + i) * 1.0
      );
      puff.scale.setScalar(0.8 + cycle * 1.6);
    }

    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 42) c.position.x = -42;
    }

    // Luz principal acompanhando o jogador + Transição suave de atmosfera por região
    if (playerPos) {
      this.dirLight.target.position.set(playerPos.x * 0.65, playerPos.y + 1, playerPos.z - 2);
      this.dirLight.position.set(playerPos.x * 0.65 + 14, playerPos.y + 24, playerPos.z + 14);

      this._currentZone = this._detectZoneAt(playerPos);
      const theme = ZONE_THEMES[this._currentZone];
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
