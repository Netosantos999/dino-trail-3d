import * as THREE from 'three';
import {
  EXTENDED_LEVEL_CONFIGS,
  buildStage7CrystalCavern,
  buildStage8RiverRapids,
  buildStage9LunarRuins,
  buildStage10SkyFortress
} from './ExtendedStages.js';

export const LEVEL_CONFIGS = [
  {
    id: 1,
    layoutType: 'junglePlatforms',
    name: 'Fase 1: Trilha da Selva',
    shortName: 'Trilha da Selva',
    description: 'Salte nos cogumelos gigantes, liberte o primo Enzo e pegue 4 Ovos Dourados!',
    goalLabel: 'OVOS',
    goalIcon: '🥚',
    goalCount: 4,
    collectibleType: 'goldEgg',
    skyColor: 0x9cd6b5,
    fogColor: 0xc2dca6,
    trailColor: 0x9c7046,
    edgeColor: 0x4ca840,
    ambientGround: 0x3b6e32,
    hasLava: false,
    hasSwampWater: false,
    hasEdgeDrop: false,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    needsEnzoRescue: true,
    projectileMode: 'trail',
    bossThrowInterval: 3.1,
    boulderSpeed: 8.6,
    fireballChance: 0,
    pterodactylCount: 0,
    waterfallType: 'water',
    moteType: 'pollen',
    story: {
      title: 'O Resgate do Primo Enzo!',
      narrative:
        'Na ensolarada Ilha de Massapê, no mundo jurássico do Ceará, o corajoso Levi de cabelo branco recebeu a ajuda de sua corajosa prima Noemi, a exploradora vinda da vizinha Ilha de Feiticeiro! De repente, o gigantesco Rei T-Rex invadiu Massapê, roubou os 4 Ovos Dourados e prendeu o primo voador Enzo em uma jaula na selva! Juntos, os primos Levi e Noemi partiram pela trilha saltando pelos cogumelos para salvar Enzo!',
      mission:
        '🎯 Missão dos Primos: Pule nos cogumelos, liberte Enzo da jaula, colete 4 Ovos Dourados e entre no portal!'
    }
  },
  {
    id: 2,
    layoutType: 'swampRafts',
    name: 'Fase 2: Ilhas do Pântano',
    shortName: 'Ilhas do Pântano',
    description: 'Navegue em jangadas móveis, use gêiseres e colete 6 Âmbares!',
    goalLabel: 'ÂMBARES',
    goalIcon: '🔶',
    goalCount: 6,
    collectibleType: 'amber',
    skyColor: 0x26424a,
    fogColor: 0x3b6669,
    trailColor: 0x6e5938,
    edgeColor: 0x3d8a55,
    ambientGround: 0x16383b,
    hasLava: false,
    hasSwampWater: true,
    hasEdgeDrop: true,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'none',
    bossThrowInterval: 99,
    boulderSpeed: 0,
    fireballChance: 0,
    pterodactylCount: 4,
    waterfallType: 'water',
    moteType: 'pollen',
    story: {
      title: 'Jangadas Sobre o Pântano Mágico',
      narrative:
        'Agora reunidos, Levi, Enzo e sua prima Noemi da Ilha de Feiticeiro chegaram às Ilhas do Pântano Mágico! Aqui jangadas de madeira deslizam sobre águas turquesas enquanto gêiseres lançam os aventureiros para o alto! Enzo plana sobre a água, Noemi escala as bordas com agilidade e Levi guia o trio até os 6 Âmbares Antigos!',
      mission:
        '🎯 Missão do Trio: Pegue carona nas jangadas móveis, salte nos gêiseres e colete os 6 Âmbares!'
    }
  },
  {
    id: 3,
    layoutType: 'volcanoZigZag',
    name: 'Fase 3: Patamares do Vulcão',
    shortName: 'Patamares do Vulcão',
    description: 'Escale andares em zigue-zague e apague barreiras de magma com cristais de água!',
    goalLabel: 'OVOS DE FOGO',
    goalIcon: '🔥',
    goalCount: 5,
    collectibleType: 'fireEgg',
    skyColor: 0x361215,
    fogColor: 0x692218,
    trailColor: 0x453b47,
    edgeColor: 0x873224,
    ambientGround: 0x251316,
    hasLava: true,
    hasSwampWater: false,
    hasEdgeDrop: false,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'zigzag',
    bossThrowInterval: 2.05,
    boulderSpeed: 10.5,
    fireballChance: 0.55,
    pterodactylCount: 0,
    waterfallType: 'lava',
    moteType: 'ember',
    story: {
      title: 'Escalada em Zigue-Zague no Vulcão',
      narrative:
        'Furioso, o Rei T-Rex bloqueou os patamares do vulcão com cortinas de magma ardente! Para chegar ao alto, os primos Levi, Enzo e Noemi precisam escalar quatro grandes andares em zigue-zague, desviar das bolas de fogo que descem pelas rampas e pisar nos Cristais de Água mágicos para apagar as barreiras e resgatar os 5 Ovos de Fogo!',
      mission:
        '🎯 Missão do Trio: Suba em zigue-zague, pise nos cristais azuis para apagar o fogo e colete 5 Ovos de Fogo!'
    }
  },
  {
    id: 4,
    layoutType: 'skyUpdrafts',
    name: 'Fase 4: Cânion dos Ventos',
    shortName: 'Cânion dos Ventos',
    description: 'Voe por pilares no céu usando correntes de vento ascendentes e colete 7 Cristais!',
    goalLabel: 'CRISTAIS',
    goalIcon: '💎',
    goalCount: 7,
    collectibleType: 'blueCrystal',
    skyColor: 0x7cb9db,
    fogColor: 0xe3b888,
    trailColor: 0xc47341,
    edgeColor: 0x994c26,
    ambientGround: 0x854121,
    hasLava: false,
    hasSwampWater: false,
    hasEdgeDrop: true,
    hasWind: true,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'trail',
    bossThrowInterval: 2.3,
    boulderSpeed: 11.2,
    fireballChance: 0.2,
    pterodactylCount: 3,
    waterfallType: 'water',
    moteType: 'dust',
    story: {
      title: 'Asas nas Correntes do Cânion',
      narrative:
        'Nas alturas do Cânion dos Ventos, grandes pilares de pedra flutuam sobre o desfiladeiro! Colunas brilhantes de ar sobem do abismo recarregando as asas de Enzo no meio do voo e impulsionando os primos Levi e Noemi pelos céus. Equilibre-se contra as rajadas laterais e atravesse os anéis do céu para resgatar os 7 Cristais Azuis!',
      mission:
        '🎯 Missão do Trio: Entre nas correntes de vento ascendentes, controle o voo e pegue 7 Cristais Azuis!'
    }
  },
  {
    id: 5,
    layoutType: 'iceSlide',
    name: 'Fase 5: Pista de Gelo Turbo',
    shortName: 'Caverna de Gelo',
    description: 'Acelere nas faixas turbo, quebre muros de gelo com a Clava e pegue 8 Ovos!',
    goalLabel: 'OVOS DE GELO',
    goalIcon: '🧊',
    goalCount: 8,
    collectibleType: 'iceEgg',
    skyColor: 0x152b42,
    fogColor: 0x264b6b,
    trailColor: 0x8cdaf5,
    edgeColor: 0xe1f7ff,
    ambientGround: 0x122638,
    hasLava: false,
    hasSwampWater: false,
    hasEdgeDrop: false,
    hasWind: false,
    isSlippery: true,
    hasStalactites: true,
    hasMeteors: false,
    leversRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'trail',
    bossThrowInterval: 2.0,
    boulderSpeed: 12.2,
    fireballChance: 0,
    pterodactylCount: 1,
    waterfallType: 'ice',
    moteType: 'snow',
    story: {
      title: 'Velocidade e Cristais na Caverna Gelada',
      narrative:
        'Dentro da caverna pré-histórica, o caminho virou uma pista veloz de gelo com faixas turbo brilhantes! Blocos gigantes de cristal congelado bloqueiam atalhos cheios de Ovos Congelados, enquanto estalactites tremem no teto. Os primos pegam impulso nas setas turbo e usam a Clava de Osso ou o Cajado Dourado para estilhaçar os muros de gelo!',
      mission:
        '🎯 Missão do Trio: Use as placas turbo, quebre blocos de gelo e colete 8 Ovos Congelados!'
    }
  },
  {
    id: 6,
    layoutType: 'bossArena',
    name: 'Fase 6: Arena do Rei T-Rex',
    shortName: 'Arena do Rei T-Rex',
    description: 'Batalha final 360°! Pule ondas de choque e ative 3 alavancas contra o Rei T-Rex!',
    goalLabel: 'ANCESTRAIS',
    goalIcon: '🥚',
    goalCount: 6,
    collectibleType: 'ancestralEgg',
    skyColor: 0x24090c,
    fogColor: 0x591512,
    trailColor: 0x332b36,
    edgeColor: 0x992e1f,
    ambientGround: 0x1f0a0c,
    hasLava: true,
    hasSwampWater: false,
    hasEdgeDrop: false,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: true,
    leversRequired: 3,
    needsEnzoRescue: false,
    projectileMode: 'arena',
    bossThrowInterval: 2.15,
    boulderSpeed: 10.5,
    fireballChance: 0.72,
    pterodactylCount: 0,
    waterfallType: 'lava',
    moteType: 'ember',
    story: {
      title: 'Batalha Final na Cratera do Rei T-Rex!',
      narrative:
        'No ponto mais alto da Ilha de Massapê, no mundo jurássico do Ceará, abre-se a grande Arena Circular da Cratera! Bem no centro, o Rei T-Rex gira furioso lançando bolas de magma, chuvas de meteoros e poderosas ondas de fogo pelo chão! Corra e voe ao redor do gigante, recupere os 6 Ovos Ancestrais e acione as 3 catapultas de pedra para derrotar o Rei T-Rex e proteger Massapê de uma vez por todas!',
      mission:
        '🎯 Batalha Final: Pule sobre as ondas de fogo, pegue 6 Ovos Ancestrais e ative as 3 alavancas da arena!'
    }
  },
  ...EXTENDED_LEVEL_CONFIGS
];

export const TRAIL_START_Z = 4.0;
export const RAMP_START_Z = -4.0;
export const RAMP_END_Z = -74.0;
export const TRAIL_END_Z = -84.5;
export const SUMMIT_Y = 14.0;

/**
 * Constrói 6 fases com arquiteturas e dinâmicas distintas em 60 FPS:
 * 1) Selva com cogumelos-mola e plataformas elevadas + resgate do Enzo
 * 2) Pântano com jangadas móveis e gêiseres
 * 3) Vulcão em patamares zigue-zague + cristais de água que apagam barreiras de fogo
 * 4) Cânion no céu com pilares e correntes ascendentes de vento
 * 5) Caverna de gelo curva com placas turbo e blocos quebráveis
 * 6) Arena circular 360° contra o Rei T-Rex
 */
export class LevelBuilder {
  constructor(scene, soundFX = null) {
    this.scene = scene;
    this.soundFX = soundFX;
    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.config = LEVEL_CONFIGS[0];
    this.portalOpen = false;
    this.portalField = null;
    this.portalRing = null;
    this.portalLight = null;
    this.portalRunes = [];
    this.lavaMesh = null;
    this.swampMesh = null;

    this.levers = [];
    this.enzoCage = null;

    // Geometria de colisão e mecânicas interativas
    this.surfaceBoxes = [];
    this.surfaceDiscs = [];
    this.movingPlatforms = [];
    this.bouncePads = [];
    this.updrafts = [];
    this.boostPads = [];
    this.flameGates = [];
    this.gateSwitches = [];
    this.breakableBlocks = [];
    this.rhythmPlatforms = [];
    this.sinkingPlatforms = [];
    this.crumblingPlatforms = [];
    this.fluidZones = [];
    this.gravityZones = [];
    this.airCrystals = [];
    this.solidColliders = [];
    this._lastRhythmGroup = -1;
    this.arenaConfig = null;
    this.zigzagWaypoints = [];

    // Anchors para entidades
    this.collectibleAnchors = [];
    this.clubAnchors = [];
    this.challengeAnchors = [];
    this.dinoAnchors = [];
    this.pteroSpecs = [];
    this.spikeLogSpecs = [];
    this.totemSpecs = [];

    this._bossPos = new THREE.Vector3(-2.2, 11.5, -70.5);
    this._portalPos = new THREE.Vector3(1.8, 11.5, -72.0);
    this._spawnPos = new THREE.Vector3(0, 0.25, 1.5);
    this._trailCurveAmp = 1.6;
    this._trailStartY = 0;
    this._trailEndY = 14;
    this._trailMinZ = -76;

    // Pools ambientais leves (60 FPS)
    this.smokePuffs = [];
    this.clouds = [];
    this.waterfalls = [];
    this.airMotes = [];
    this.motesGroup = new THREE.Group();
    this.scene.add(this.motesGroup);

    this._setupLighting();
    this._initAirMotesPool();
    this.cavernLight = new THREE.PointLight(0x66e8ff, 0, 20);
    this.scene.add(this.cavernLight);
  }

  _setupLighting() {
    this.hemiLight = new THREE.HemisphereLight(0xf6ffd6, 0x3b632e, 1.0);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xffe7b8, 1.45);
    this.dirLight.position.set(16, 26, 18);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 95;
    const d = 24;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0012;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);
  }

  _initAirMotesPool() {
    const moteGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 28; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xeaff7b,
        transparent: true,
        opacity: 0.75
      });
      const mesh = new THREE.Mesh(moteGeo, mat);
      this.motesGroup.add(mesh);
      this.airMotes.push({
        mesh,
        offsetX: (Math.random() - 0.5) * 14,
        offsetZ: (Math.random() - 0.5) * 26,
        phase: Math.random() * Math.PI * 2,
        speed: 0.65 + Math.random() * 0.9
      });
    }
  }

  clear() {
    while (this.worldGroup.children.length > 0) {
      const child = this.worldGroup.children[0];
      this.worldGroup.remove(child);
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    }
    this.portalField = null;
    this.portalRing = null;
    this.portalLight = null;
    this.portalRunes = [];
    this.lavaMesh = null;
    this.swampMesh = null;
    this.levers = [];
    this.enzoCage = null;

    this.surfaceBoxes = [];
    this.surfaceDiscs = [];
    this.movingPlatforms = [];
    this.bouncePads = [];
    this.updrafts = [];
    this.boostPads = [];
    this.flameGates = [];
    this.gateSwitches = [];
    this.breakableBlocks = [];
    this.rhythmPlatforms = [];
    this.sinkingPlatforms = [];
    this.crumblingPlatforms = [];
    this.fluidZones = [];
    this.gravityZones = [];
    this.airCrystals = [];
    this.solidColliders = [];
    this._lastRhythmGroup = -1;
    this.arenaConfig = null;
    this.zigzagWaypoints = [];
    this.collectibleAnchors = [];
    this.clubAnchors = [];
    this.challengeAnchors = [];
    this.dinoAnchors = [];
    this.pteroSpecs = [];
    this.spikeLogSpecs = [];
    this.totemSpecs = [];
    this.smokePuffs = [];
    this.clouds = [];
    this.waterfalls = [];
  }

  build(levelIndex) {
    this.clear();
    const safeIdx = Math.max(0, Math.min(LEVEL_CONFIGS.length - 1, levelIndex));
    this.config = LEVEL_CONFIGS[safeIdx];
    this.portalOpen = false;

    this.scene.background = new THREE.Color(this.config.skyColor);
    this.scene.fog = new THREE.Fog(
      this.config.fogColor,
      this.config.layoutType === 'crystalCavern' ? 32 : 46,
      this.config.layoutType === 'crystalCavern' ? 115 : 155
    );

    this._applyLightingTheme();
    this._configureAirMotes();

    const layout = this.config.layoutType;
    if (layout === 'junglePlatforms') {
      this._buildStage1Jungle();
    } else if (layout === 'swampRafts') {
      this._buildStage2Swamp();
    } else if (layout === 'volcanoZigZag') {
      this._buildStage3VolcanoZigZag();
    } else if (layout === 'skyUpdrafts') {
      this._buildStage4SkyUpdrafts();
    } else if (layout === 'iceSlide') {
      this._buildStage5IceSlide();
    } else if (layout === 'crystalCavern') {
      buildStage7CrystalCavern(this);
    } else if (layout === 'riverRapids') {
      buildStage8RiverRapids(this);
    } else if (layout === 'lunarRuins') {
      buildStage9LunarRuins(this);
    } else if (layout === 'skyFortress') {
      buildStage10SkyFortress(this);
    } else {
      this._buildStage6BossArena();
    }

    if (layout !== 'crystalCavern') {
      this._buildVolcanoesAndClouds();
    }
    this._buildPortal();

    return {
      config: this.config,
      bossPos: this.getBossPosition(),
      portalPos: this.getPortalPosition(),
      spawnPos: this.getSpawnPosition(),
      arenaConfig: this.arenaConfig,
      levers: this.levers,
      enzoCage: this.enzoCage
    };
  }

  _applyLightingTheme() {
    const id = this.config.id;
    if (id === 1) {
      this.hemiLight.color.setHex(0xebffdb);
      this.hemiLight.groundColor.setHex(0x475e2e);
      this.hemiLight.intensity = 1.08;
      this.dirLight.color.setHex(0xffe7b0);
      this.dirLight.intensity = 1.55;
    } else if (id === 2) {
      this.hemiLight.color.setHex(0xbff5eb);
      this.hemiLight.groundColor.setHex(0x1f4742);
      this.hemiLight.intensity = 1.05;
      this.dirLight.color.setHex(0xd9ffe8);
      this.dirLight.intensity = 1.38;
    } else if (id === 4) {
      this.hemiLight.color.setHex(0xfff0d4);
      this.hemiLight.groundColor.setHex(0x824420);
      this.hemiLight.intensity = 1.1;
      this.dirLight.color.setHex(0xffdfb0);
      this.dirLight.intensity = 1.5;
    } else if (id === 5) {
      this.hemiLight.color.setHex(0xc7f0ff);
      this.hemiLight.groundColor.setHex(0x284b6e);
      this.hemiLight.intensity = 1.12;
      this.dirLight.color.setHex(0xdff7ff);
      this.dirLight.intensity = 1.38;
    } else if (id === 7) {
      this.hemiLight.color.setHex(0x7c7aff);
      this.hemiLight.groundColor.setHex(0x16143b);
      this.hemiLight.intensity = 0.86;
      this.dirLight.color.setHex(0x8ae8ff);
      this.dirLight.intensity = 1.08;
    } else if (id === 8) {
      this.hemiLight.color.setHex(0xc4f8ff);
      this.hemiLight.groundColor.setHex(0x1e5c4a);
      this.hemiLight.intensity = 1.12;
      this.dirLight.color.setHex(0xfff0c4);
      this.dirLight.intensity = 1.52;
    } else if (id === 9) {
      this.hemiLight.color.setHex(0xffe1a8);
      this.hemiLight.groundColor.setHex(0x4d346b);
      this.hemiLight.intensity = 1.08;
      this.dirLight.color.setHex(0xffd788);
      this.dirLight.intensity = 1.46;
    } else if (id === 10) {
      this.hemiLight.color.setHex(0xd09cff);
      this.hemiLight.groundColor.setHex(0x361442);
      this.hemiLight.intensity = 0.96;
      this.dirLight.color.setHex(0xffcf7d);
      this.dirLight.intensity = 1.48;
    } else {
      this.hemiLight.color.setHex(0xffbe99);
      this.hemiLight.groundColor.setHex(0x521712);
      this.hemiLight.intensity = 0.98;
      this.dirLight.color.setHex(0xffad70);
      this.dirLight.intensity = 1.45;
    }
    if (this.cavernLight) {
      this.cavernLight.intensity = id === 7 ? 2.4 : 0;
    }
  }

  _configureAirMotes() {
    const type = this.config.moteType;
    const colorHex =
      type === 'pollen'
        ? 0xe9ff82
        : type === 'snow'
          ? 0xe6fbff
          : type === 'dust'
            ? 0xffcf94
            : type === 'crystal'
              ? 0x75f4ff
              : 0xff8024;
    for (let i = 0; i < this.airMotes.length; i++) {
      this.airMotes[i].mesh.material.color.setHex(colorHex);
    }
  }

  /* ==========================================================================
   * Helpers de Geometria Compartilhados
   * ========================================================================== */

  _addBoxPlatform({
    minX,
    maxX,
    minZ,
    maxZ,
    yStart = 0,
    yEnd = 0,
    yLeftDelta = 0,
    material = 'dirt',
    colorHex = this.config.trailColor,
    edgeHex = this.config.edgeColor,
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

    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: material === 'ice' ? 0.25 : 0.88,
      metalness: material === 'ice' ? 0.14 : 0.0,
      flatShading: true
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width, thickness, depth + 0.08), mat);
    slab.position.set(cx, midY - thickness * 0.5, cz);
    slab.rotation.set(pitchX, 0, rollZ);
    slab.receiveShadow = true;
    slab.castShadow = isOneWay;
    this.worldGroup.add(slab);

    if (edgeHex !== null) {
      const eMat = new THREE.MeshStandardMaterial({ color: edgeHex, roughness: 0.85, flatShading: true });
      const borderH = 0.26;
      const sideGeo = new THREE.BoxGeometry(0.32, borderH, depth + 0.08);
      [-1, 1].forEach((side) => {
        const b = new THREE.Mesh(sideGeo, eMat);
        const sideYOff = side < 0 ? -yLeftDelta * 0.5 : yLeftDelta * 0.5;
        b.position.set(cx + side * (width * 0.5 + 0.1), midY + sideYOff - 0.06, cz);
        b.rotation.set(pitchX, 0, 0);
        b.receiveShadow = true;
        this.worldGroup.add(b);
      });
    }

    if (deepCliff && !isOneWay) {
      const cMat = new THREE.MeshStandardMaterial({ color: cliffHex, roughness: 0.95, flatShading: true });
      const base = new THREE.Mesh(new THREE.BoxGeometry(width + 0.65, 5.2, depth + 0.25), cMat);
      base.position.set(cx, midY - 2.9, cz);
      base.rotation.set(pitchX, 0, rollZ);
      this.worldGroup.add(base);
    } else if (isOneWay) {
      // Suporte visual elegante para plataformas elevadas (galhos ou pilares)
      const supportMat = new THREE.MeshStandardMaterial({ color: cliffHex, flatShading: true });
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 4.2, 6), supportMat);
      col.position.set(cx + (cx >= 0 ? 0.8 : -0.8), midY - 2.3, cz);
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

  _addDiscIsland({
    cx,
    cz,
    radius,
    y,
    topHex = this.config.trailColor,
    rimHex = this.config.edgeColor,
    cliffHex = 0x4f4338,
    material = 'dirt',
    isOneWay = false,
    depth = 4.0
  }) {
    const topMat = new THREE.MeshStandardMaterial({
      color: topHex,
      roughness: material === 'ice' ? 0.25 : 0.88,
      flatShading: true
    });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.92, 0.65, 16), topMat);
    disc.position.set(cx, y - 0.325, cz);
    disc.receiveShadow = true;
    disc.castShadow = isOneWay;
    this.worldGroup.add(disc);

    const rimMat = new THREE.MeshStandardMaterial({ color: rimHex, roughness: 0.85, flatShading: true });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.16, 5, 18), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(cx, y - 0.05, cz);
    this.worldGroup.add(rim);

    if (!isOneWay) {
      const cliffMat = new THREE.MeshStandardMaterial({ color: cliffHex, roughness: 0.94, flatShading: true });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.9, radius * 0.68, depth, 14), cliffMat);
      base.position.set(cx, y - depth * 0.5 - 0.55, cz);
      this.worldGroup.add(base);
    }

    this.surfaceDiscs.push({
      cx,
      cz,
      radius,
      y,
      material,
      isOneWay,
      safeMargin: 0.45
    });
  }

  _addMovingRaft({ baseX, baseZ, halfW, halfD, y, ampX = 0, ampZ = 0, speed = 1.2, phase = 0, style = 'wood' }) {
    const group = new THREE.Group();
    group.position.set(baseX, y, baseZ);

    const deckMat = new THREE.MeshStandardMaterial({
      color: style === 'wood' ? 0x996234 : 0x9c6d4e,
      roughness: 0.84,
      flatShading: true
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: style === 'wood' ? 0x5c361a : 0xd48e55,
      flatShading: true
    });

    const deck = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.42, halfD * 2), deckMat);
    deck.position.y = -0.21;
    deck.receiveShadow = true;
    deck.castShadow = true;
    group.add(deck);

    if (style === 'wood') {
      for (let i = -2; i <= 2; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, halfW * 2 + 0.2, 6), trimMat);
        log.rotation.z = Math.PI / 2;
        log.position.set(0, -0.35, (i / 2.2) * halfD * 0.85);
        group.add(log);
      }
      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 6, 5),
        new THREE.MeshBasicMaterial({ color: 0xffdf6b })
      );
      lantern.position.set(-halfW + 0.25, 0.25, -halfD + 0.25);
      group.add(lantern);
    } else {
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({ color: 0x6ef0ff, emissive: 0x1aa8cc, emissiveIntensity: 0.8, flatShading: true })
      );
      crystal.position.set(0, -0.65, 0);
      group.add(crystal);
    }

    this.worldGroup.add(group);
    const idx = this.movingPlatforms.length;
    this.movingPlatforms.push({
      baseX,
      baseZ,
      halfW,
      halfD,
      y,
      ampX,
      ampZ,
      speed,
      phase,
      curX: baseX,
      curZ: baseZ,
      vx: 0,
      vz: 0,
      material: style === 'wood' ? 'wood' : 'dirt',
      mesh: group
    });
    return idx;
  }

  _addBouncePad({ x, y, z, radius = 1.2, impulse = 15.2, style = 'mushroom' }) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    let capMesh;
    if (style === 'mushroom') {
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.34, 0.45, 0.55, 7),
        new THREE.MeshStandardMaterial({ color: 0xfff0d4, flatShading: true })
      );
      stem.position.y = 0.28;
      group.add(stem);

      capMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.96, radius * 0.78, 0.34, 12),
        new THREE.MeshStandardMaterial({
          color: 0xff4258,
          emissive: 0x6e0c18,
          emissiveIntensity: 0.35,
          flatShading: true
        })
      );
      capMesh.position.y = 0.55;
      capMesh.castShadow = true;
      group.add(capMesh);

      const spotMat = new THREE.MeshStandardMaterial({ color: 0xfff8e6, flatShading: true });
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), spotMat);
        spot.scale.y = 0.35;
        spot.position.set(Math.cos(ang) * radius * 0.48, 0.72, Math.sin(ang) * radius * 0.48);
        group.add(spot);
      }
    } else {
      // Gêiser de vapor / cristal saltitante
      const ringBase = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.85, radius * 1.05, 0.35, 10),
        new THREE.MeshStandardMaterial({ color: 0x4b6369, flatShading: true })
      );
      ringBase.position.y = 0.17;
      group.add(ringBase);

      capMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.7, radius * 0.45, 0.42, 10),
        new THREE.MeshStandardMaterial({
          color: 0x56f5ff,
          emissive: 0x16a8c9,
          emissiveIntensity: 0.95,
          transparent: true,
          opacity: 0.88,
          flatShading: true
        })
      );
      capMesh.position.y = 0.4;
      group.add(capMesh);
    }

    this.worldGroup.add(group);
    this.bouncePads.push({
      x,
      y,
      z,
      radius,
      impulse,
      mesh: group,
      capMesh,
      squashTimer: 0
    });
  }

  _addUpdraft({ x, yBottom, yTop, z, radius = 2.4, liftSpeed = 10.2 }) {
    const group = new THREE.Group();
    group.position.set(x, yBottom, z);
    const height = yTop - yBottom;

    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.65, radius * 0.85, height, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x7df4ff,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide
      })
    );
    col.position.y = height * 0.5;
    group.add(col);

    const rings = [];
    for (let i = 0; i < 4; i++) {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.62, 0.08, 5, 14),
        new THREE.MeshBasicMaterial({ color: 0xbefaff, transparent: true, opacity: 0.75 })
      );
      r.rotation.x = Math.PI / 2;
      r.position.y = (i / 4) * height;
      group.add(r);
      rings.push({ mesh: r, phase: i / 4 });
    }

    this.worldGroup.add(group);
    this.updrafts.push({
      x,
      yBottom,
      yTop,
      z,
      radius,
      liftSpeed,
      height,
      rings
    });
  }

  _addBoostPad({ x, y, z, halfW = 1.4, halfD = 1.4, dirX = 0, dirZ = -1, boostSpeed = 13.5 }) {
    const group = new THREE.Group();
    group.position.set(x, y + 0.04, z);

    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(halfW * 2, 0.08, halfD * 2),
      new THREE.MeshStandardMaterial({
        color: 0x16c2ff,
        emissive: 0x0b7ec9,
        emissiveIntensity: 0.9,
        flatShading: true
      })
    );
    group.add(pad);

    const chevrons = [];
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0xe6fbff });
    for (let i = -1; i <= 1; i++) {
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.65, 3), arrowMat);
      arrow.rotation.x = -Math.PI / 2;
      arrow.position.set(0, 0.09, i * 0.7);
      group.add(arrow);
      chevrons.push(arrow);
    }

    this.worldGroup.add(group);
    this.boostPads.push({
      x,
      y,
      z,
      halfW,
      halfD,
      dirX,
      dirZ,
      boostSpeed,
      chevrons
    });
  }

  _addFlameGateAndSwitch({ gateX, gateY, gateZ, gateHalfW = 2.0, switchX, switchY, switchZ }) {
    const gateGroup = new THREE.Group();
    gateGroup.position.set(gateX, gateY, gateZ);

    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xff4c12,
      emissive: 0xff2a00,
      emissiveIntensity: 1.25,
      transparent: true,
      opacity: 0.86,
      flatShading: true
    });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(gateHalfW * 2, 2.3, 0.55), wallMat);
    wall.position.y = 1.15;
    gateGroup.add(wall);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x3b2220, flatShading: true });
    [-gateHalfW, gateHalfW].forEach((px) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.6, 0.72), pillarMat);
      p.position.set(px, 1.3, 0);
      gateGroup.add(p);
    });
    this.worldGroup.add(gateGroup);

    const gateIdx = this.flameGates.length;
    this.flameGates.push({
      x: gateX,
      y: gateY,
      z: gateZ,
      halfW: gateHalfW,
      halfD: 0.55,
      active: true,
      group: gateGroup,
      wall
    });

    // Cristal de Água que apaga a barreira de magma
    const swGroup = new THREE.Group();
    swGroup.position.set(switchX, switchY, switchZ);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.0, 0.25, 8),
      new THREE.MeshStandardMaterial({ color: 0x455a64, flatShading: true })
    );
    base.position.y = 0.12;
    swGroup.add(base);

    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x29e3ff,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.1,
      flatShading: true
    });
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), orbMat);
    orb.position.y = 0.85;
    swGroup.add(orb);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x6ef3ff,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.92, 16), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    swGroup.add(ring);

    this.worldGroup.add(swGroup);
    this.gateSwitches.push({
      x: switchX,
      y: switchY,
      z: switchZ,
      radius: 1.25,
      activated: false,
      targetGateIdx: gateIdx,
      orb,
      orbMat,
      ringMat
    });
  }

  _addBreakableIceWall({ x, y, z, halfW = 1.65, halfD = 0.55, height = 2.1 }) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    const iceMat = new THREE.MeshStandardMaterial({
      color: 0x8ef2ff,
      emissive: 0x1b7fa3,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.85,
      roughness: 0.18,
      flatShading: true
    });
    for (let i = -1; i <= 1; i++) {
      const crystal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72, 0), iceMat);
      crystal.scale.set(0.85, 1.45, 0.72);
      crystal.position.set(i * (halfW * 0.65), height * 0.48, 0);
      crystal.castShadow = true;
      group.add(crystal);
    }

    this.worldGroup.add(group);
    this.breakableBlocks.push({
      x,
      y,
      z,
      halfW,
      halfD,
      height,
      broken: false,
      mesh: group
    });
  }

  _buildCurvedTrailMesh(startZ, endZ, startY, endY, halfWidth, curveAmp, materialType, step = 1.1) {
    const isIce = materialType === 'ice';
    const mat = new THREE.MeshStandardMaterial({
      color: this.config.trailColor,
      roughness: isIce ? 0.22 : 0.9,
      metalness: isIce ? 0.15 : 0.0,
      flatShading: true
    });
    const edgeMat = new THREE.MeshStandardMaterial({ color: this.config.edgeColor, roughness: 0.85, flatShading: true });
    const cliffMat = new THREE.MeshStandardMaterial({
      color: isIce ? 0x254969 : 0x5c4a38,
      roughness: 0.95,
      flatShading: true
    });
    const plankMat = new THREE.MeshStandardMaterial({ color: 0x8d5b34, flatShading: true });

    let idx = 0;
    for (let z = startZ; z > endZ; z -= step) {
      const midZ = z - step * 0.5;
      const t = (startZ - midZ) / Math.max(0.1, startZ - endZ);
      const cx = this._getCurveX(midZ, startZ, endZ, curveAmp);
      const cy = THREE.MathUtils.lerp(startY, endY, Math.max(0, Math.min(1, t)));
      const slopeAngle = Math.atan2(endY - startY, startZ - endZ);

      const slab = new THREE.Mesh(new THREE.BoxGeometry(halfWidth * 2, 0.55, step * 1.12), mat);
      slab.position.set(cx, cy - 0.275, midZ);
      slab.rotation.x = slopeAngle;
      slab.receiveShadow = true;
      this.worldGroup.add(slab);

      if (this.config.id === 1 && idx % 10 === 4) {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(halfWidth * 1.6, 0.08, step * 0.72), plankMat);
        plank.position.set(cx, cy + 0.02, midZ);
        plank.rotation.x = slopeAngle;
        this.worldGroup.add(plank);
      }

      const cliff = new THREE.Mesh(new THREE.BoxGeometry(halfWidth * 2 + 0.8, 5.2, step * 1.14), cliffMat);
      cliff.position.set(cx, cy - 2.9, midZ);
      cliff.rotation.x = slopeAngle;
      this.worldGroup.add(cliff);

      const bGeo = new THREE.BoxGeometry(0.42, 0.3, step * 1.12);
      [-1, 1].forEach((side) => {
        const b = new THREE.Mesh(bGeo, edgeMat);
        b.position.set(cx + side * (halfWidth + 0.14), cy - 0.04, midZ);
        b.rotation.x = slopeAngle;
        this.worldGroup.add(b);
      });
      idx++;
    }
  }

  _getCurveX(z, startZ = 4.0, endZ = -74.0, amp = this._trailCurveAmp) {
    if (z >= startZ || z <= endZ) return 0;
    const t = (startZ - z) / Math.max(0.1, startZ - endZ);
    return Math.sin(t * Math.PI * 2.2) * amp * Math.sin(t * Math.PI);
  }

  /* ==========================================================================
   * FASE 1: Trilha da Selva + Cogumelos-Mola + Plataformas nas Copas + Enzo
   * ========================================================================== */
  _buildStage1Jungle() {
    this._trailCurveAmp = 1.4;
    this._trailStartY = 0;
    this._trailEndY = 11.5;
    this._trailMinZ = -74;
    this._spawnPos.set(0, 0.25, 1.5);
    this._bossPos.set(-2.4, 11.5, -70.5);
    this._portalPos.set(2.0, 11.5, -72.0);

    // Piso contínuo de floresta sem buracos invisíveis!
    this._buildCurvedTrailMesh(4.0, -76.5, 0, 11.5, 3.35, 1.4, 'dirt', 1.15);

    // Vale verde e rio brilhante ao lado
    const valley = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 130, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x35692c, roughness: 0.95, flatShading: true })
    );
    valley.rotation.x = -Math.PI / 2 + 0.14;
    valley.position.set(0, 1.2, -36);
    this.worldGroup.add(valley);

    // 3 Plataformas Elevadas nas Copas das Árvores (deslocadas às laterais para não tampar a trilha!) + 3 Cogumelos-Mola
    const yAt15 = this._sampleRampY(-15.5);
    this._addBouncePad({ x: -1.9, y: yAt15, z: -14.0, radius: 1.25, impulse: 15.2, style: 'mushroom' });
    this._addBoxPlatform({
      minX: -4.6,
      maxX: -1.2,
      minZ: -25.0,
      maxZ: -17.0,
      yStart: yAt15 + 3.4,
      yEnd: yAt15 + 3.6,
      colorHex: 0x57ab3c,
      edgeHex: 0x8ad65a,
      cliffHex: 0x6b4322,
      isOneWay: true
    });

    const yAt42 = this._sampleRampY(-42.0);
    this._addBouncePad({ x: 1.5, y: yAt42, z: -41.5, radius: 1.25, impulse: 15.2, style: 'mushroom' });
    this._addBoxPlatform({
      minX: 0.9,
      maxX: 4.3,
      minZ: -52.0,
      maxZ: -44.0,
      yStart: yAt42 + 3.4,
      yEnd: yAt42 + 3.6,
      colorHex: 0x57ab3c,
      edgeHex: 0x8ad65a,
      cliffHex: 0x6b4322,
      isOneWay: true
    });

    const yAt58 = this._sampleRampY(-58.0);
    this._addBouncePad({ x: -1.9, y: yAt58, z: -57.0, radius: 1.25, impulse: 15.2, style: 'mushroom' });
    this._addBoxPlatform({
      minX: -4.6,
      maxX: -1.2,
      minZ: -66.5,
      maxZ: -59.5,
      yStart: yAt58 + 3.3,
      yEnd: yAt58 + 3.4,
      colorHex: 0x57ab3c,
      edgeHex: 0x8ad65a,
      cliffHex: 0x6b4322,
      isOneWay: true
    });

    // Jaula do Enzo em clareira segura z = -33
    this._buildEnzoCageAt(-33.0);

    // 4 Ovos Dourados + 2 Clavas de Osso
    this.collectibleAnchors = [
      { x: -2.8, y: yAt15 + 4.3, z: -21.0, kind: 'goal' }, // Copa 1 (cogumelo)
      { x: -1.7, y: this._sampleRampY(-29.0) + 0.9, z: -29.0, kind: 'goal' }, // Antes da jaula
      { x: 2.6, y: yAt42 + 4.3, z: -48.0, kind: 'goal' }, // Copa 2 (cogumelo ou voo do Enzo)
      { x: -2.7, y: yAt58 + 4.2, z: -63.0, kind: 'goal' } // Copa 3 perto do topo
    ];
    this.clubAnchors = [
      { x: 2.1, y: this._sampleRampY(-26.0) + 0.95, z: -26.0 },
      { x: 0.0, y: this._sampleRampY(-54.0) + 0.95, z: -54.0 }
    ];
    this.challengeAnchors = [
      { x: 0.5, y: this._sampleRampY(-25.0), z: -25.0, type: 'stars', reward: 'shield' },
      { x: -0.5, y: this._sampleRampY(-45.5), z: -45.5, type: 'rings', reward: 'super' }
    ];

    // Troncos leves apenas nos trechos baixos
    this.spikeLogSpecs = [
      { x: 1.5, y: this._sampleRampY(-21.0), z: -21.0, halfLen: 1.15 },
      { x: -1.2, y: this._sampleRampY(-49.0), z: -49.0, halfLen: 1.15 }
    ];

    // Dinossauros aliados nas laterais
    this.dinoAnchors = [
      {
        isGuide: true,
        species: 'triceratops',
        name: 'Tricerátops',
        icon: '🦕',
        x: -4.2,
        y: this._sampleRampY(-11.0),
        z: -11.0,
        yaw: Math.PI * 0.42,
        message: 'Olá, Levi! Pule no cogumelo gigante vermelho para alcançar o Ovo Dourado na copa das árvores!'
      },
      {
        isGuide: true,
        species: 'raptor',
        name: 'Velociraptor Guia',
        icon: '🦖',
        x: 4.3,
        y: this._sampleRampY(-34.5),
        z: -34.5,
        yaw: -Math.PI * 0.42,
        message: 'Liberte o Enzo da jaula! Depois toque nele para voar até as plataformas altas lá na frente!'
      },
      { isGuide: false, species: 'brachiosaurus', x: -7.5, y: this._sampleRampY(-25), z: -25, yaw: 0.8 },
      { isGuide: false, species: 'stegosaurus', x: 6.4, y: this._sampleRampY(-56), z: -56, yaw: -0.9 }
    ];

    this._scatterStageFoliage(1);
    this._buildWaterfalls();
  }

  /* ==========================================================================
   * FASE 2: Ilhas do Pântano + Jangadas Móveis + Gêiseres + Pterodáctilos
   * ========================================================================== */
  _buildStage2Swamp() {
    this._spawnPos.set(0, 1.35, 1.2);
    this._bossPos.set(-2.5, 4.2, -66.5);
    this._portalPos.set(2.1, 4.2, -66.5);

    // Água turquesa do pântano em toda a fase
    const swampGeo = new THREE.PlaneGeometry(110, 110, 14, 14);
    const swampMat = new THREE.MeshStandardMaterial({
      color: 0x168078,
      emissive: 0x0a4f4a,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      flatShading: true
    });
    this.swampMesh = new THREE.Mesh(swampGeo, swampMat);
    this.swampMesh.rotation.x = -Math.PI / 2;
    this.swampMesh.position.set(0, -1.2, -32);
    this.worldGroup.add(this.swampMesh);

    // Vitória-régias decorativas na água
    const padMat = new THREE.MeshStandardMaterial({ color: 0x3eb053, flatShading: true });
    for (let i = 0; i < 18; i++) {
      const lily = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.1, 9), padMat);
      lily.position.set(((i % 2 === 0 ? 1 : -1) * (5.5 + (i % 4) * 3.2)), -1.12, 2 - i * 4.1);
      this.worldGroup.add(lily);
    }

    // Ilha Inicial
    this._addBoxPlatform({
      minX: -3.6,
      maxX: 3.6,
      minZ: -5.5,
      maxZ: 3.8,
      yStart: 1.0,
      yEnd: 1.0,
      colorHex: 0x735b3a,
      edgeHex: 0x4ca85d,
      cliffHex: 0x3d3020
    });

    // Jangada Móvel 1 (leva da Ilha Inicial até Ilha A)
    const r1 = this._addMovingRaft({
      baseX: 0,
      baseZ: -9.8,
      halfW: 2.1,
      halfD: 2.2,
      y: 1.2,
      ampX: 2.4,
      speed: 1.25,
      phase: 0,
      style: 'wood'
    });

    // Ilha A (Grande, com gêiser para Ilha Alta B)
    this._addDiscIsland({ cx: 0, cz: -17.5, radius: 4.2, y: 1.6, topHex: 0x6b563a, rimHex: 0x4ca85d });
    this._addBouncePad({ x: 2.1, y: 1.6, z: -18.8, radius: 1.15, impulse: 13.8, style: 'geyser' });

    // Ilha Suspensa B (opcional por gêiser ou voo do Enzo)
    this._addDiscIsland({
      cx: 3.2,
      cz: -24.8,
      radius: 2.5,
      y: 4.2,
      topHex: 0x51a862,
      rimHex: 0x86f296,
      isOneWay: true
    });

    // Ilha C (Rota baixa segura)
    this._addDiscIsland({ cx: -1.4, cz: -27.2, radius: 3.6, y: 2.2, topHex: 0x6b563a, rimHex: 0x4ca85d });

    // Jangada Móvel 2
    const r2 = this._addMovingRaft({
      baseX: 0,
      baseZ: -35.0,
      halfW: 2.2,
      halfD: 2.3,
      y: 2.5,
      ampX: 2.8,
      speed: 1.35,
      phase: 1.6,
      style: 'wood'
    });

    // Ilha D
    this._addDiscIsland({ cx: 0, cz: -43.2, radius: 4.1, y: 3.0, topHex: 0x6b563a, rimHex: 0x4ca85d });
    this._addBouncePad({ x: -1.8, y: 3.0, z: -44.2, radius: 1.15, impulse: 13.6, style: 'geyser' });

    // Jangada Móvel 3 (vai e volta ao longo de Z até o topo!)
    this._addMovingRaft({
      baseX: 0,
      baseZ: -52.2,
      halfW: 2.3,
      halfD: 2.3,
      y: 3.5,
      ampZ: 2.8,
      speed: 1.35,
      phase: 0.7,
      style: 'wood'
    });

    // Ilha Final do Portal
    this._addBoxPlatform({
      minX: -4.8,
      maxX: 4.8,
      minZ: -70.0,
      maxZ: -58.0,
      yStart: 4.2,
      yEnd: 4.2,
      colorHex: 0x6e5938,
      edgeHex: 0x4ca85d,
      cliffHex: 0x3b2f21
    });

    this.collectibleAnchors = [
      { x: 0, y: 2.1, z: -9.8, kind: 'goal', movingIdx: r1 }, // Âmbar em cima da Jangada 1!
      { x: -2.0, y: 2.5, z: -17.5, kind: 'goal' },
      { x: 3.2, y: 5.1, z: -24.8, kind: 'goal' }, // Ilha suspensa
      { x: -1.6, y: 3.1, z: -27.2, kind: 'goal' },
      { x: 0, y: 3.4, z: -35.0, kind: 'goal', movingIdx: r2 }, // Jangada 2!
      { x: 0, y: 5.1, z: -59.5, kind: 'goal' }
    ];
    this.clubAnchors = [
      { x: 1.4, y: 3.9, z: -43.2 }
    ];
    this.challengeAnchors = [
      { x: 0.0, y: 1.6, z: -16.5, type: 'rings', reward: 'super' },
      { x: -0.8, y: 3.0, z: -42.5, type: 'targets', reward: 'shield' }
    ];
    this.pteroSpecs = [
      { z: -13.8, y: 3.0, centerX: 0, sweep: 4.2, speed: 1.6 },
      { z: -31.0, y: 3.6, centerX: 0, sweep: 4.4, speed: 1.8 },
      { z: -47.5, y: 4.4, centerX: 0, sweep: 4.6, speed: 1.9 },
      { z: -61.5, y: 5.5, centerX: 0, sweep: 4.2, speed: 2.0 }
    ];

    this.dinoAnchors = [
      {
        isGuide: true,
        species: 'raptor',
        name: 'Velociraptor Guia',
        icon: '🦖',
        x: 2.5,
        y: 1.0,
        z: -3.2,
        yaw: -0.7,
        message: 'Suba nas jangadas móveis de madeira! O gêiser azul joga vocês até a ilha suspensa!'
      },
      {
        isGuide: true,
        species: 'stegosaurus',
        name: 'Estegossauro',
        icon: '🦕',
        x: 2.7,
        y: 3.0,
        z: -42.5,
        yaw: -0.85,
        message: 'Usem a Clava de Osso nos pterodáctilos ou planem com o Enzo até a ilha final!'
      },
      { isGuide: false, species: 'brachiosaurus', x: -7.5, y: -0.5, z: -22.0, yaw: 0.7 },
      { isGuide: false, species: 'ankylosaurus', x: 7.2, y: -0.2, z: -48.0, yaw: -0.8 }
    ];

    this._scatterStageFoliage(2);
    this._buildWaterfalls();
  }

  /* ==========================================================================
   * FASE 3: Vulcão em Patamares Zigue-Zague + Cristais de Água Apaga-Fogo
   * ========================================================================== */
  _buildStage3VolcanoZigZag() {
    this._spawnPos.set(-3.8, 0.75, 1.2);
    this._bossPos.set(-3.8, 11.0, -63.0);
    this._portalPos.set(3.4, 11.0, -63.0);

    // Mar de lava abaixo do vulcão
    const lavaGeo = new THREE.PlaneGeometry(115, 110, 14, 14);
    this.lavaMesh = new THREE.Mesh(
      lavaGeo,
      new THREE.MeshStandardMaterial({
        color: 0xff5100,
        emissive: 0xff3b00,
        emissiveIntensity: 0.95,
        roughness: 0.35,
        flatShading: true
      })
    );
    this.lavaMesh.rotation.x = -Math.PI / 2;
    this.lavaMesh.position.set(0, -1.6, -32);
    this.worldGroup.add(this.lavaMesh);

    // Patamar 1 (Base larga)
    this._addBoxPlatform({
      minX: -6.8,
      maxX: 6.8,
      minZ: -5.5,
      maxZ: 3.5,
      yStart: 0.5,
      yEnd: 0.5,
      colorHex: 0x453b47,
      edgeHex: 0x873224,
      cliffHex: 0x261a1d
    });

    // Rampa Direita (Patamar 1 -> 2)
    this._addBoxPlatform({
      minX: 2.2,
      maxX: 6.6,
      minZ: -16.0,
      maxZ: -5.5,
      yStart: 0.5,
      yEnd: 4.0,
      colorHex: 0x524554,
      edgeHex: 0xc24829,
      cliffHex: 0x261a1d
    });

    // Patamar 2 (Meio-Baixo)
    this._addBoxPlatform({
      minX: -6.8,
      maxX: 6.8,
      minZ: -24.5,
      maxZ: -16.0,
      yStart: 4.0,
      yEnd: 4.0,
      colorHex: 0x453b47,
      edgeHex: 0x873224,
      cliffHex: 0x261a1d
    });

    // Rampa Esquerda (Patamar 2 -> 3)
    this._addBoxPlatform({
      minX: -6.6,
      maxX: -2.2,
      minZ: -35.0,
      maxZ: -24.5,
      yStart: 4.0,
      yEnd: 7.5,
      colorHex: 0x524554,
      edgeHex: 0xc24829,
      cliffHex: 0x261a1d
    });

    // Patamar 3 (Meio-Alto)
    this._addBoxPlatform({
      minX: -6.8,
      maxX: 6.8,
      minZ: -43.5,
      maxZ: -35.0,
      yStart: 7.5,
      yEnd: 7.5,
      colorHex: 0x453b47,
      edgeHex: 0x873224,
      cliffHex: 0x261a1d
    });

    // Rampa Direita (Patamar 3 -> 4)
    this._addBoxPlatform({
      minX: 2.2,
      maxX: 6.6,
      minZ: -54.0,
      maxZ: -43.5,
      yStart: 7.5,
      yEnd: 11.0,
      colorHex: 0x524554,
      edgeHex: 0xc24829,
      cliffHex: 0x261a1d
    });

    // Patamar 4 (Topo)
    this._addBoxPlatform({
      minX: -6.8,
      maxX: 6.8,
      minZ: -67.0,
      maxZ: -54.0,
      yStart: 11.0,
      yEnd: 11.0,
      colorHex: 0x453b47,
      edgeHex: 0xff5a26,
      cliffHex: 0x261a1d
    });

    // 2 Barreiras de Fogo + Cristais de Água
    this._addFlameGateAndSwitch({
      gateX: -4.4,
      gateY: 4.0,
      gateZ: -23.5,
      gateHalfW: 2.35,
      switchX: 0.2,
      switchY: 4.0,
      switchZ: -19.5
    });
    this._addFlameGateAndSwitch({
      gateX: 4.4,
      gateY: 7.5,
      gateZ: -42.5,
      gateHalfW: 2.35,
      switchX: -0.5,
      switchY: 7.5,
      switchZ: -38.5
    });

    // Waypoints exatos para as pedras/bolas de lava rolarem em zigue-zague como Donkey Kong!
    this.zigzagWaypoints = [
      { x: -3.2, y: 11.0, z: -61.0 },
      { x: 4.4, y: 11.0, z: -55.0 },
      { x: 4.4, y: 7.5, z: -43.5 },
      { x: -4.4, y: 7.5, z: -36.5 },
      { x: -4.4, y: 4.0, z: -24.5 },
      { x: 4.4, y: 4.0, z: -17.5 },
      { x: 4.4, y: 0.5, z: -5.5 },
      { x: -5.5, y: 0.5, z: 0.5 }
    ];

    this.collectibleAnchors = [
      { x: 4.8, y: 1.4, z: -1.5, kind: 'goal' },
      { x: -4.4, y: 4.9, z: -20.2, kind: 'goal' },
      { x: 4.4, y: 8.4, z: -38.5, kind: 'goal' },
      { x: 0.2, y: 8.4, z: -41.0, kind: 'goal' },
      { x: -0.4, y: 11.9, z: -56.5, kind: 'goal' }
    ];
    this.clubAnchors = [
      { x: 0.0, y: 8.45, z: -35.8 }
    ];
    this.challengeAnchors = [
      { x: 3.2, y: 4.0, z: -20.5, type: 'stars', reward: 'shield' },
      { x: -2.2, y: 7.5, z: -39.5, type: 'targets', reward: 'super' }
    ];
    this.spikeLogSpecs = [
      { x: 0.0, y: 0.5, z: -2.0, halfLen: 1.1 },
      { x: 1.6, y: 11.0, z: -57.5, halfLen: 1.1 }
    ];

    this.dinoAnchors = [
      {
        isGuide: true,
        species: 'ankylosaurus',
        name: 'Anquilossauro',
        icon: '🦕',
        x: -5.4,
        y: 0.5,
        z: -3.5,
        yaw: 0.7,
        message: 'Suba em zigue-zague! Nos patamares, pise nos cristais azuis de água para apagar as paredes de fogo!'
      },
      {
        isGuide: true,
        species: 'triceratops',
        name: 'Tricerátops',
        icon: '🦕',
        x: -5.4,
        y: 7.5,
        z: -39.5,
        yaw: 0.7,
        message: 'Desvie das bolas de magma rolando de lado e ative o segundo cristal de água para abrir a rampa!'
      },
      { isGuide: false, species: 'brachiosaurus', x: 9.2, y: -0.5, z: -30.0, yaw: -0.7 }
    ];

    this._scatterStageFoliage(3);
    this._buildWaterfalls();
  }

  /* ==========================================================================
   * FASE 4: Cânion dos Ventos + Pilares no Céu + Correntes Ascendentes
   * ========================================================================== */
  _buildStage4SkyUpdrafts() {
    this._spawnPos.set(0, 2.3, 1.2);
    this._bossPos.set(-2.4, 9.0, -68.5);
    this._portalPos.set(2.0, 9.0, -68.5);

    const canyonFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(130, 120, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x7a391b, roughness: 0.95, flatShading: true })
    );
    canyonFloor.rotation.x = -Math.PI / 2;
    canyonFloor.position.set(0, -4.5, -34);
    this.worldGroup.add(canyonFloor);

    // Penhasco Inicial
    this._addBoxPlatform({
      minX: -3.8,
      maxX: 3.8,
      minZ: -5.5,
      maxZ: 3.8,
      yStart: 2.0,
      yEnd: 2.0,
      colorHex: 0xc47341,
      edgeHex: 0x994c26,
      cliffHex: 0x803d1c
    });

    // Pilar 1 + Cogumelo/Vento inicial
    this._addDiscIsland({ cx: -1.8, cz: -12.5, radius: 3.2, y: 3.0, topHex: 0xc47341, rimHex: 0xe6945a, depth: 8.0 });

    // Corrente Ascendente 1 (leva do Pilar 1 até a Ilha Central 2 e recarrega o voo do Enzo)
    this._addUpdraft({ x: 0.5, yBottom: 2.0, yTop: 10.5, z: -19.0, radius: 2.55, liftSpeed: 10.6 });

    // Ilha 2
    this._addDiscIsland({ cx: 2.2, cz: -26.5, radius: 3.5, y: 5.0, topHex: 0xc47341, rimHex: 0xe6945a, depth: 10.0 });

    // Plataforma Flutuante de Pedra (oscila horizontalmente)
    this._addMovingRaft({
      baseX: 0,
      baseZ: -35.0,
      halfW: 2.2,
      halfD: 2.2,
      y: 5.8,
      ampX: 2.5,
      speed: 1.25,
      phase: 0.5,
      style: 'stone'
    });

    // Pilares Gêmeos (Esquerda e Direita) com Corrente Ascendente entre eles!
    this._addDiscIsland({ cx: -3.2, cz: -43.5, radius: 2.9, y: 6.8, topHex: 0xc47341, rimHex: 0xe6945a, depth: 12.0 });
    this._addDiscIsland({ cx: 3.2, cz: -43.5, radius: 2.9, y: 6.8, topHex: 0xc47341, rimHex: 0xe6945a, depth: 12.0 });
    this._addUpdraft({ x: 0.0, yBottom: 5.2, yTop: 12.5, z: -43.5, radius: 2.35, liftSpeed: 10.4 });

    // Corrente Ascendente 3 antes do topo
    this._addUpdraft({ x: 0.0, yBottom: 5.8, yTop: 14.0, z: -52.5, radius: 2.6, liftSpeed: 11.2 });

    // Penhasco Final (onde pedras rolam no último trecho até o portal)
    this._addBoxPlatform({
      minX: -4.4,
      maxX: 4.4,
      minZ: -72.0,
      maxZ: -58.0,
      yStart: 9.0,
      yEnd: 9.0,
      colorHex: 0xc47341,
      edgeHex: 0x994c26,
      cliffHex: 0x803d1c
    });

    this.collectibleAnchors = [
      { x: -1.8, y: 3.9, z: -12.5, kind: 'goal' },
      { x: 0.5, y: 7.4, z: -19.0, kind: 'goal' }, // Flutuando no meio da corrente de ar!
      { x: 2.2, y: 5.9, z: -26.5, kind: 'goal' },
      { x: -3.2, y: 7.7, z: -43.5, kind: 'goal' },
      { x: 3.2, y: 7.7, z: -43.5, kind: 'goal' },
      { x: 0.0, y: 10.6, z: -52.5, kind: 'goal' }, // Cristal no céu na corrente final!
      { x: 0.0, y: 9.9, z: -61.5, kind: 'goal' }
    ];
    this.clubAnchors = [
      { x: 2.2, y: 5.95, z: -28.0 }
    ];
    this.challengeAnchors = [
      { x: 0.4, y: 5.0, z: -26.5, type: 'rings', reward: 'shield' }
    ];
    this.pteroSpecs = [
      { z: -22.5, y: 6.2, centerX: 0, sweep: 4.2, speed: 1.75 },
      { z: -39.5, y: 7.8, centerX: 0, sweep: 4.4, speed: 1.85 },
      { z: -56.0, y: 9.6, centerX: 0, sweep: 4.0, speed: 1.95 }
    ];

    this.dinoAnchors = [
      {
        isGuide: true,
        species: 'brachiosaurus',
        name: 'Braquiossauro',
        icon: '🦕',
        x: -2.6,
        y: 2.0,
        z: -3.2,
        yaw: 0.7,
        message: 'Entrem nas colunas azuis de vento para subir alto e recarregar as asas do Enzo no ar!'
      },
      {
        isGuide: true,
        species: 'raptor',
        name: 'Velociraptor Guia',
        icon: '🦖',
        x: 0.0,
        y: 6.8,
        z: -41.5,
        yaw: 0.0,
        message: 'Há Cristais nos dois pilares gêmeos! Usem a corrente de vento do meio para atravessar entre eles!'
      }
    ];

    this._scatterStageFoliage(4);
    this._buildWaterfalls();
  }

  /* ==========================================================================
   * FASE 5: Caverna de Gelo Turbo + Muros Quebráveis com Clava + Estalactites
   * ========================================================================== */
  _buildStage5IceSlide() {
    this._trailCurveAmp = 3.0;
    this._trailStartY = 0;
    this._trailEndY = 12.5;
    this._trailMinZ = -75;
    this._spawnPos.set(0, 0.25, 1.5);
    this._bossPos.set(-2.4, 12.5, -71.5);
    this._portalPos.set(2.2, 12.5, -72.5);

    this._buildCurvedTrailMesh(4.0, -77.0, 0, 12.5, 3.55, 3.0, 'ice', 1.15);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(130, 130, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x122638, roughness: 0.9, flatShading: true })
    );
    floor.rotation.x = -Math.PI / 2 + 0.14;
    floor.position.set(0, 0.8, -36);
    this.worldGroup.add(floor);

    // 4 Placas Turbo de Gelo
    [-12.0, -28.0, -45.0, -61.0].forEach((bz) => {
      const bx = this._getCurveX(bz);
      const by = this._sampleRampY(bz);
      this._addBoostPad({ x: bx, y: by, z: bz, halfW: 1.45, halfD: 1.45, dirX: 0, dirZ: -1, boostSpeed: 13.8 });
    });

    // 3 Blocos/Muros de Gelo Quebráveis com a Clava (deixam passagem lateral caso não tenha Clava!)
    [
      { z: -22.0, offsetX: -1.4 },
      { z: -39.0, offsetX: 1.4 },
      { z: -56.0, offsetX: -1.4 }
    ].forEach((b) => {
      const bx = this._getCurveX(b.z) + b.offsetX;
      const by = this._sampleRampY(b.z);
      this._addBreakableIceWall({ x: bx, y: by, z: b.z, halfW: 1.4, halfD: 0.5, height: 2.1 });
    });

    this.collectibleAnchors = [
      { x: this._getCurveX(-9.0) - 1.5, y: this._sampleRampY(-9.0) + 0.9, z: -9.0, kind: 'goal' },
      { x: this._getCurveX(-17.0) + 1.6, y: this._sampleRampY(-17.0) + 0.9, z: -17.0, kind: 'goal' },
      { x: this._getCurveX(-24.5) - 1.4, y: this._sampleRampY(-24.5) + 0.9, z: -24.5, kind: 'goal' }, // Atrás do 1º muro!
      { x: this._getCurveX(-33.0) + 1.5, y: this._sampleRampY(-33.0) + 0.9, z: -33.0, kind: 'goal' },
      { x: this._getCurveX(-41.5) + 1.4, y: this._sampleRampY(-41.5) + 0.9, z: -41.5, kind: 'goal' }, // Atrás do 2º muro!
      { x: this._getCurveX(-49.0) - 1.6, y: this._sampleRampY(-49.0) + 0.9, z: -49.0, kind: 'goal' },
      { x: this._getCurveX(-58.5) - 1.4, y: this._sampleRampY(-58.5) + 0.9, z: -58.5, kind: 'goal' }, // Atrás do 3º muro!
      { x: this._getCurveX(-66.5) + 1.2, y: this._sampleRampY(-66.5) + 0.9, z: -66.5, kind: 'goal' }
    ];
    this.clubAnchors = [
      { x: this._getCurveX(-14.5) - 1.3, y: this._sampleRampY(-14.5) + 0.95, z: -14.5 },
      { x: this._getCurveX(-43.0) - 0.5, y: this._sampleRampY(-43.0) + 0.95, z: -43.0 }
    ];
    this.challengeAnchors = [
      { x: this._getCurveX(-32.0), y: this._sampleRampY(-32.0), z: -32.0, type: 'stars', reward: 'super' },
      { x: this._getCurveX(-51.5), y: this._sampleRampY(-51.5), z: -51.5, type: 'targets', reward: 'shield' }
    ];
    this.pteroSpecs = [{ z: -51.0, y: this._sampleRampY(-51.0) + 1.6, centerX: 0, sweep: 3.8, speed: 1.8 }];

    this.dinoAnchors = [
      {
        isGuide: true,
        species: 'stegosaurus',
        name: 'Estegossauro',
        icon: '🦕',
        x: this._getCurveX(-6.0) + 4.3,
        y: this._sampleRampY(-6.0),
        z: -6.0,
        yaw: -0.9,
        message: 'Passem pelas setas azuis turbo e peguem a Clava de Osso para estilhaçar os muros de gelo!'
      },
      {
        isGuide: true,
        species: 'ankylosaurus',
        name: 'Anquilossauro',
        icon: '🦕',
        x: this._getCurveX(-40.5) - 4.3,
        y: this._sampleRampY(-40.5),
        z: -40.5,
        yaw: 0.9,
        message: 'Atenção aos anéis azuis no chão! Saiam rápido antes que as estalactites do teto despenquem!'
      },
      { isGuide: false, species: 'brachiosaurus', x: -7.5, y: this._sampleRampY(-26), z: -26, yaw: 0.8 }
    ];

    this._scatterStageFoliage(5);
    this._buildWaterfalls();
  }

  /* ==========================================================================
   * FASE 6: Arena Circular 360° do Rei T-Rex (Batalha Final)
   * ========================================================================== */
  _buildStage6BossArena() {
    const arenaCx = 0;
    const arenaCz = -30.0;
    const arenaRadius = 14.5;
    const arenaY = 4.0;

    this._spawnPos.set(0, 0.35, 1.5);
    this._bossPos.set(arenaCx, arenaY, arenaCz); // Rei T-Rex no centro exato!
    this._portalPos.set(0, arenaY, -43.0); // Portal na borda norte

    this.arenaConfig = {
      cx: arenaCx,
      cz: arenaCz,
      radius: arenaRadius,
      y: arenaY,
      entryEndZ: -15.5
    };

    // Mar de lava ao redor de toda a cratera circular
    const lavaGeo = new THREE.PlaneGeometry(130, 130, 14, 14);
    this.lavaMesh = new THREE.Mesh(
      lavaGeo,
      new THREE.MeshStandardMaterial({
        color: 0xff4800,
        emissive: 0xff2e00,
        emissiveIntensity: 1.05,
        roughness: 0.35,
        flatShading: true
      })
    );
    this.lavaMesh.rotation.x = -Math.PI / 2;
    this.lavaMesh.position.set(0, 0.5, arenaCz);
    this.worldGroup.add(this.lavaMesh);

    // Ponte curta de entrada levando à Arena Circular
    this._addBoxPlatform({
      minX: -2.8,
      maxX: 2.8,
      minZ: -16.5,
      maxZ: 3.8,
      yStart: 0.0,
      yEnd: arenaY,
      colorHex: 0x3b313e,
      edgeHex: 0x992e1f,
      cliffHex: 0x24171a
    });

    // Grande Arena Circular da Cratera
    this._addDiscIsland({
      cx: arenaCx,
      cz: arenaCz,
      radius: arenaRadius,
      y: arenaY,
      topHex: 0x38303b,
      rimHex: 0xc93b24,
      cliffHex: 0x24161a,
      depth: 5.5
    });

    // Pedestal central onde o Rei T-Rex gira
    const dais = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 3.0, 0.55, 10),
      new THREE.MeshStandardMaterial({ color: 0x5c231c, flatShading: true })
    );
    dais.position.set(arenaCx, arenaY + 0.27, arenaCz);
    dais.receiveShadow = true;
    this.worldGroup.add(dais);

    // 3 Alavancas/Catapultas ao redor da Arena Circular (Oeste, Leste, Norte-Frente)
    const leverSpots = [
      new THREE.Vector3(-11.0, arenaY, arenaCz + 2.0),
      new THREE.Vector3(11.0, arenaY, arenaCz + 2.0),
      new THREE.Vector3(0.0, arenaY, arenaCz - 9.2)
    ];
    this._buildLeversAt(leverSpots);

    // 6 Ovos Ancestrais distribuídos em círculo ao redor da Arena!
    this.collectibleAnchors = [];
    for (let i = 0; i < 6; i++) {
      const ang = ((i * 60 + 30) * Math.PI) / 180;
      const dist = 9.2;
      this.collectibleAnchors.push({
        x: arenaCx + Math.cos(ang) * dist,
        y: arenaY + 0.9,
        z: arenaCz + Math.sin(ang) * dist,
        kind: 'goal'
      });
    }
    this.clubAnchors = [
      { x: -5.5, y: arenaY + 0.95, z: arenaCz + 8.5 },
      { x: 5.5, y: arenaY + 0.95, z: arenaCz - 5.5 }
    ];
    this.challengeAnchors = [
      { x: -7.5, y: arenaY, z: arenaCz + 6.5, type: 'stars', reward: 'shield' },
      { x: 7.5, y: arenaY, z: arenaCz - 4.5, type: 'targets', reward: 'super' }
    ];

    this.dinoAnchors = [
      {
        isGuide: true,
        species: 'raptor',
        name: 'Velociraptor Guia',
        icon: '🦖',
        x: -3.2,
        y: 2.2,
        z: -7.5,
        yaw: 0.7,
        message: 'Batalha na Arena Circular! Pulem as ondas de fogo no chão, peguem 6 Ovos e puxem as 3 alavancas!'
      },
      { isGuide: false, species: 'triceratops', x: -16.5, y: 2.2, z: -20.0, yaw: 0.9 },
      { isGuide: false, species: 'brachiosaurus', x: 17.5, y: 1.5, z: -34.0, yaw: -0.9 }
    ];

    this._scatterStageFoliage(6);
    this._buildWaterfalls();
  }

  /* ==========================================================================
   * Construção de Itens Específicos e Ambientação
   * ========================================================================== */

  _buildLeversAt(leverPositions) {
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x575c61, flatShading: true });
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x99653a, flatShading: true });

    leverPositions.forEach((pos, idx) => {
      const group = new THREE.Group();
      group.position.copy(pos);

      const pedestal = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.44, 1.05), baseMat);
      pedestal.position.y = 0.22;
      pedestal.castShadow = true;
      group.add(pedestal);

      const pivot = new THREE.Group();
      pivot.position.set(0, 0.44, 0);
      pivot.rotation.x = -0.55;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.25, 6), handleMat);
      rod.position.y = 0.6;
      pivot.add(rod);

      const orbMat = new THREE.MeshStandardMaterial({
        color: 0xff3b3b,
        emissive: 0xb51818,
        emissiveIntensity: 1.1,
        flatShading: true
      });
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), orbMat);
      orb.position.y = 1.25;
      pivot.add(orb);
      group.add(pivot);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff6238,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 16), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.06;
      group.add(ring);

      this.worldGroup.add(group);
      this.levers.push({
        id: idx,
        x: pos.x,
        y: pos.y,
        z: pos.z,
        activated: false,
        pivot,
        orbMat,
        ringMat,
        group
      });
    });
  }

  activateLever(lever) {
    if (lever.activated) return false;
    lever.activated = true;
    lever.pivot.rotation.x = 0.62;
    lever.orbMat.color.setHex(0x4eff8a);
    lever.orbMat.emissive.setHex(0x24c75b);
    lever.ringMat.color.setHex(0x5cff99);
    return true;
  }

  _buildEnzoCageAt(z) {
    if (!this.config.needsEnzoRescue) return;
    const cx = this._getCurveX(z);
    const cy = this._sampleRampY(z);

    const cageGroup = new THREE.Group();
    cageGroup.position.set(cx, cy, z);

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6e4320, flatShading: true });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6b7075, flatShading: true });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffd23f,
      emissive: 0x996b00,
      emissiveIntensity: 0.7,
      flatShading: true
    });

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 2.0), stoneMat);
    base.position.y = 0.11;
    cageGroup.add(base);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.24, 2.05), woodMat);
    roof.position.y = 1.9;
    cageGroup.add(roof);

    const barGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.75, 5);
    [
      [-0.86, -0.86],
      [0.86, -0.86],
      [-0.86, 0.86],
      [0.86, 0.86],
      [-0.32, 0.86],
      [0.32, 0.86],
      [-0.32, -0.86],
      [0.32, -0.86]
    ].forEach(([bx, bz]) => {
      const bar = new THREE.Mesh(barGeo, woodMat);
      bar.position.set(bx, 1.0, bz);
      cageGroup.add(bar);
    });

    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.44, 0.2), goldMat);
    lock.position.set(0, 1.0, 0.96);
    cageGroup.add(lock);

    const enzoPreview = new THREE.Group();
    enzoPreview.position.set(0, 0.75, 0);
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x24b8eb, flatShading: true });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, flatShading: true });

    const eBody = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), blueMat);
    eBody.scale.set(0.9, 1.0, 1.15);
    enzoPreview.add(eBody);

    const eHead = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), blueMat);
    eHead.position.set(0, 0.36, 0.18);
    enzoPreview.add(eHead);

    const eBeak = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 4), yellowMat);
    eBeak.rotation.x = Math.PI / 2;
    eBeak.position.set(0, 0.34, 0.52);
    enzoPreview.add(eBeak);

    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.06, 0.34), blueMat);
    wingL.position.set(-0.45, 0.12, 0);
    enzoPreview.add(wingL);

    const wingR = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.06, 0.34), blueMat);
    wingR.position.set(0.45, 0.12, 0);
    enzoPreview.add(wingR);

    cageGroup.add(enzoPreview);

    const rescueRing = new THREE.Mesh(
      new THREE.RingGeometry(1.25, 1.56, 18),
      new THREE.MeshBasicMaterial({
        color: 0x38ecff,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      })
    );
    rescueRing.rotation.x = -Math.PI / 2;
    rescueRing.position.y = 0.06;
    cageGroup.add(rescueRing);

    this.worldGroup.add(cageGroup);
    this.enzoCage = {
      x: cx,
      y: cy,
      z,
      freed: false,
      group: cageGroup,
      enzoPreview,
      wingL,
      wingR,
      rescueRing
    };
  }

  openEnzoCage() {
    if (!this.enzoCage || this.enzoCage.freed) return false;
    this.enzoCage.freed = true;
    this.enzoCage.group.visible = false;
    return true;
  }

  _scatterStageFoliage(id) {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4528, flatShading: true });
    const leafMat = new THREE.MeshStandardMaterial({
      color: id === 1 ? 0x43b53e : id === 2 ? 0x3d8a55 : id === 4 ? 0x708c3a : 0x5c3728,
      flatShading: true
    });
    const rockMat = new THREE.MeshStandardMaterial({
      color: id === 5 ? 0x487699 : id === 4 ? 0xa8552e : id === 3 || id === 6 ? 0x3b323b : 0x6d7475,
      flatShading: true
    });
    const mossMat = new THREE.MeshStandardMaterial({
      color: id === 5 ? 0xe8f9ff : id === 3 || id === 6 ? 0xff5500 : id === 4 ? 0xd4854a : 0x44a63a,
      flatShading: true
    });

    for (let i = 0; i < 16; i++) {
      const z = -2 - i * 4.5;
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (7.5 + (i % 3) * 3.0);
      const y = id === 6 ? 2.5 : this._sampleRampY(z) - 0.5;

      if (id === 1 || id === 2 || id === 4) {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 4.2, 6), trunkMat);
        trunk.position.y = 2.1;
        tree.add(trunk);
        for (let f = 0; f < 5; f++) {
          const frond = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 2.2), leafMat);
          const ang = (f / 5) * Math.PI * 2;
          frond.position.set(Math.cos(ang) * 0.9, 4.1, Math.sin(ang) * 0.9);
          frond.rotation.y = -ang + Math.PI / 2;
          frond.rotation.x = 0.28;
          tree.add(frond);
        }
        tree.position.set(x, y, z);
        this.worldGroup.add(tree);
      } else {
        const pillar = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1 + (i % 3) * 0.4, 0), rockMat);
        pillar.scale.y = 1.6;
        pillar.position.set(x, y + 0.6, z);
        this.worldGroup.add(pillar);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.3, 6), mossMat);
        cap.position.set(x, y + 2.0, z);
        this.worldGroup.add(cap);
      }
    }
  }

  _buildWaterfalls() {
    const isLava = this.config.waterfallType === 'lava';
    const isIce = this.config.waterfallType === 'ice';
    const streamMat = new THREE.MeshStandardMaterial({
      color: isLava ? 0xff4d00 : isIce ? 0x8ef2ff : 0x3ec8ff,
      emissive: isLava ? 0xff3300 : isIce ? 0x1680b8 : 0x1177bb,
      emissiveIntensity: isLava ? 1.1 : 0.65,
      transparent: !isLava,
      opacity: isLava ? 1 : 0.85,
      flatShading: true
    });
    const cliffMat = new THREE.MeshStandardMaterial({ color: 0x4f4640, flatShading: true });
    const dropGeo = new THREE.BoxGeometry(0.32, 0.72, 0.32);

    [
      { x: -13.5, z: -26, y: 8.0 },
      { x: 13.5, z: -50, y: 12.0 }
    ].forEach((s, idx) => {
      const group = new THREE.Group();
      group.position.set(s.x, s.y, s.z);

      const rock = new THREE.Mesh(new THREE.BoxGeometry(3.4, 8.2, 3.2), cliffMat);
      rock.position.set(s.x < 0 ? -0.9 : 0.9, 2.2, 0);
      group.add(rock);

      const stream = new THREE.Mesh(new THREE.BoxGeometry(1.75, 7.6, 0.65), streamMat);
      stream.position.set(0, 2.1, 0.95);
      group.add(stream);

      const splash = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.5, 0.25, 8), streamMat);
      splash.position.set(0, -1.5, 1.1);
      group.add(splash);

      const drops = [];
      if (!isIce) {
        for (let d = 0; d < 4; d++) {
          const drop = new THREE.Mesh(dropGeo, streamMat);
          drop.position.set((d % 2 === 0 ? -0.45 : 0.45), 4.0, 1.2);
          drop.userData = { phase: d * 0.25 + idx * 0.3 };
          group.add(drop);
          drops.push(drop);
        }
      }

      this.worldGroup.add(group);
      this.waterfalls.push({ splash, drops, isIce });
    });
  }

  _buildVolcanoesAndClouds() {
    const isIce = this.config.id === 5;
    const isJungle = this.config.id === 1 || this.config.id === 2;
    const mainGeo = new THREE.ConeGeometry(isJungle ? 28 : 26, isJungle ? 34 : 38, 9, 1, true);
    const mainMat = new THREE.MeshStandardMaterial({
      color: isIce ? 0x1c3d59 : this.config.id === 4 ? 0x733a22 : 0x3b2c2a,
      roughness: 0.95,
      flatShading: true
    });
    const volcano = new THREE.Mesh(mainGeo, mainMat);
    volcano.position.set(-4, 24, -108);
    this.worldGroup.add(volcano);

    const glowMat = new THREE.MeshStandardMaterial({
      color: isIce ? 0x62e5ff : 0xff5a00,
      emissive: isIce ? 0x1e8ec9 : 0xff3b00,
      emissiveIntensity: isIce ? 0.9 : 1.5,
      flatShading: true
    });
    const crater = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.4, 2.2, 9), glowMat);
    crater.position.set(-4, isJungle ? 40 : 42, -108);
    this.worldGroup.add(crater);

    const smokeGroup = new THREE.Group();
    smokeGroup.position.set(-4, 0, -108);
    const puffMat = new THREE.MeshStandardMaterial({
      color: isIce ? 0xd9f7ff : this.config.id === 1 ? 0xdfe6dc : 0x4f4444,
      transparent: true,
      opacity: 0.55,
      flatShading: true
    });
    const puffGeo = new THREE.IcosahedronGeometry(2.1, 0);
    for (let i = 0; i < 5; i++) {
      const puff = new THREE.Mesh(puffGeo, puffMat);
      puff.userData = { phase: i * 0.2, baseX: (i % 2 === 0 ? -1 : 1) * 0.7 };
      smokeGroup.add(puff);
      this.smokePuffs.push(puff);
    }
    this.worldGroup.add(smokeGroup);

    const cloudMat = new THREE.MeshStandardMaterial({
      color: this.config.id === 3 || this.config.id === 6 ? 0x5c3633 : 0xf4f9ff,
      transparent: true,
      opacity: this.config.id === 5 ? 0.28 : 0.75,
      flatShading: true
    });
    for (let i = 0; i < 6; i++) {
      const cloud = new THREE.Group();
      for (let b = 0; b < 3; b++) {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7 - b * 0.25, 0), cloudMat);
        puff.position.set((b - 1) * 1.4, (b % 2) * 0.4, 0);
        cloud.add(puff);
      }
      cloud.position.set(-34 + i * 13, 28 + (i % 3) * 4.5, -86 - (i % 2) * 14);
      cloud.userData = { speed: 0.55 + (i % 3) * 0.22 };
      this.worldGroup.add(cloud);
      this.clouds.push(cloud);
    }
  }

  _buildPortal() {
    const pos = this.getPortalPosition();
    const portalGroup = new THREE.Group();
    portalGroup.position.copy(pos);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: this.config.id === 5 ? 0x4b708f : 0x767a73,
      roughness: 0.86,
      flatShading: true
    });
    const mossMat = new THREE.MeshStandardMaterial({
      color: this.config.id === 5 ? 0x8be2ff : 0x526e48,
      roughness: 0.9,
      flatShading: true
    });

    const pGeo = new THREE.BoxGeometry(0.7, 3.2, 0.8);
    [-1.35, 1.35].forEach((px) => {
      const p = new THREE.Mesh(pGeo, stoneMat);
      p.position.set(px, 1.6, 0);
      portalGroup.add(p);
    });

    const arch = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.76, 0.92), stoneMat);
    arch.position.set(0, 3.45, 0);
    portalGroup.add(arch);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.34, 0.72), mossMat);
    cap.position.set(0, 3.95, 0);
    portalGroup.add(cap);

    const runeGeo = new THREE.BoxGeometry(0.28, 0.36, 0.16);
    [
      [-1.35, 0.95, 0.42],
      [-1.35, 1.8, 0.42],
      [-1.35, 2.6, 0.42],
      [1.35, 0.95, 0.42],
      [1.35, 1.8, 0.42],
      [1.35, 2.6, 0.42]
    ].forEach(([rx, ry, rz]) => {
      const r = new THREE.Mesh(
        runeGeo,
        new THREE.MeshStandardMaterial({
          color: 0xff4c4c,
          emissive: 0xa31818,
          emissiveIntensity: 1.0,
          flatShading: true
        })
      );
      r.position.set(rx, ry, rz);
      portalGroup.add(r);
      this.portalRunes.push(r);
    });

    this.portalRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.1, 0.14, 6, 14),
      new THREE.MeshStandardMaterial({
        color: 0x99352f,
        emissive: 0x521210,
        emissiveIntensity: 0.9,
        flatShading: true
      })
    );
    this.portalRing.position.set(0, 1.72, 0);
    portalGroup.add(this.portalRing);

    this.portalField = new THREE.Mesh(
      new THREE.CircleGeometry(1.04, 14),
      new THREE.MeshStandardMaterial({
        color: 0xff3842,
        emissive: 0xb3141c,
        emissiveIntensity: 1.1,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      })
    );
    this.portalField.position.set(0, 1.72, 0);
    portalGroup.add(this.portalField);

    this.portalLight = new THREE.PointLight(0xff4238, 1.6, 10);
    this.portalLight.position.set(0, 2.0, 1.2);
    portalGroup.add(this.portalLight);

    this.worldGroup.add(portalGroup);
  }

  /* ==========================================================================
   * API Determinística de Superfícies & Interações
   * ========================================================================== */

  _sampleRampY(z) {
    if (z >= 4.0) return this._trailStartY;
    if (z <= this._trailMinZ) return this._trailEndY;
    const t = (4.0 - z) / Math.max(0.1, 4.0 - this._trailMinZ);
    return THREE.MathUtils.lerp(this._trailStartY, this._trailEndY, t);
  }

  getPathCenterX(z) {
    if (this.config.layoutType === 'junglePlatforms' || this.config.layoutType === 'iceSlide') {
      return this._getCurveX(z);
    }
    return 0;
  }

  getContinuousPathY(z) {
    if (this.config.layoutType === 'bossArena') {
      if (z >= 3.8) return 0;
      if (z <= -16.5) return this.arenaConfig.y;
      const t = (3.8 - z) / (3.8 - -16.5);
      return t * this.arenaConfig.y;
    }
    if (this.config.layoutType === 'volcanoZigZag') {
      if (z >= -5.5) return 0.5;
      if (z >= -16.0) return 0.5 + ((-5.5 - z) / 10.5) * 3.5;
      if (z >= -24.5) return 4.0;
      if (z >= -35.0) return 4.0 + ((-24.5 - z) / 10.5) * 3.5;
      if (z >= -43.5) return 7.5;
      if (z >= -54.0) return 7.5 + ((-43.5 - z) / 10.5) * 3.5;
      return 11.0;
    }
    if (this.config.layoutType === 'swampRafts') {
      if (z >= -5.5) return 1.0;
      if (z <= -58.0) return 4.2;
      return 1.0 + ((-5.5 - z) / 52.5) * 3.2;
    }
    if (this.config.layoutType === 'skyUpdrafts') {
      if (z >= -5.5) return 2.0;
      if (z <= -58.0) return 9.0;
      return 2.0 + ((-5.5 - z) / 52.5) * 7.0;
    }
    return this._sampleRampY(z);
  }

  getBranchTargetX(z, laneNorm) {
    const cx = this.getPathCenterX(z);
    const hw = this.getPathHalfWidth(z);
    return cx + laneNorm * Math.max(0.6, hw - 0.65);
  }

  getPathHalfWidth(z) {
    const layout = this.config.layoutType;
    if (layout === 'junglePlatforms') return 3.35;
    if (layout === 'iceSlide') return 3.55;
    if (layout === 'bossArena') {
      return z <= -15.5 ? this.arenaConfig.radius : 2.8;
    }
    if (layout === 'volcanoZigZag') {
      return 6.6;
    }
    return 3.4;
  }

  getSurfaceMaterial(z) {
    if (this.config.isSlippery) return 'ice';
    if (this.config.layoutType === 'swampRafts') return 'wood';
    return 'dirt';
  }

  getSurfaceAt(x, z, footY = null) {
    let best = null;
    const maxAcceptY = footY === null ? 999 : footY + 0.72;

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

    // 1. Caixas/plataformas estáticas (Fase 1 copas, Fase 3 patamares, pontes)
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

    // 2. Ilhas e Arena Circular
    for (let i = 0; i < this.surfaceDiscs.length; i++) {
      const d = this.surfaceDiscs[i];
      const dist = Math.hypot(x - d.cx, z - d.cz);
      if (dist <= d.radius + 0.22) {
        const safe = dist <= Math.max(0.5, d.radius - d.safeMargin) && !d.isOneWay;
        consider(d.y, d.cx, d.radius, d.material, safe);
      }
    }

    // 3. Jangadas / Plataformas móveis (nunca usadas para checkpoint estático!)
    for (let i = 0; i < this.movingPlatforms.length; i++) {
      const m = this.movingPlatforms[i];
      if (
        Math.abs(x - m.curX) <= m.halfW + 0.26 &&
        Math.abs(z - m.curZ) <= m.halfD + 0.26
      ) {
        consider(m.y, m.curX, m.halfW, m.material, false, m.vx, m.vz);
      }
    }

    // 4. Pista contínua curvada (Fases 1 e 5)
    if (this.config.layoutType === 'junglePlatforms' || this.config.layoutType === 'iceSlide') {
      if (z <= 4.1 && z >= this._trailMinZ - 2.6) {
        const cx = this._getCurveX(z);
        const hw = this.getPathHalfWidth(z);
        if (Math.abs(x - cx) <= hw + 0.25) {
          const y = this._sampleRampY(z);
          const safe = Math.abs(x - cx) <= hw - 0.45 && z <= 3.3 && z >= this._trailMinZ - 1.5;
          consider(y, cx, hw, this.config.isSlippery ? 'ice' : 'dirt', safe);
        }
      }
    }

    // 5. Plataformas Rítmicas da Caverna (Fase 7)
    for (let i = 0; i < this.rhythmPlatforms.length; i++) {
      const p = this.rhythmPlatforms[i];
      if (!p.active) continue;
      if (Math.abs(x - p.x) <= p.halfW + 0.25 && Math.abs(z - p.z) <= p.halfD + 0.25) {
        consider(p.y, p.x, p.halfW, p.material, false);
      }
    }

    // 6. Troncos flutuantes que afundam (Fase 8)
    for (let i = 0; i < this.sinkingPlatforms.length; i++) {
      const s = this.sinkingPlatforms[i];
      if (s.sunk) continue;
      if (Math.abs(x - s.x) <= s.halfW + 0.26 && Math.abs(z - s.z) <= s.halfD + 0.26) {
        consider(s.curY, s.x, s.halfW, s.material, false);
      }
    }

    // 7. Blocos que desabam das Ruínas Lunares (Fase 9)
    for (let i = 0; i < this.crumblingPlatforms.length; i++) {
      const c = this.crumblingPlatforms[i];
      if (c.state === 'fallen') continue;
      if (Math.abs(x - c.x) <= c.halfW + 0.25 && Math.abs(z - c.z) <= c.halfD + 0.25) {
        consider(c.baseY, c.x, c.halfW, c.material, false);
      }
    }

    if (best) return best;
    return {
      hasGround: false,
      y: -99,
      centerX: 0,
      halfWidth: 0,
      material: 'dirt',
      isSafeLedge: false,
      vx: 0,
      vz: 0
    };
  }

  getFluidPushAt(x, y, z, outVec) {
    outVec.x = 0;
    outVec.z = 0;
    for (let i = 0; i < this.fluidZones.length; i++) {
      const f = this.fluidZones[i];
      if (x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ && y < 6.8) {
        outVec.x += f.pushX;
        outVec.z += f.pushZ;
      }
    }
    return outVec;
  }

  getGravityMultAt(x, y, z) {
    for (let i = 0; i < this.gravityZones.length; i++) {
      const g = this.gravityZones[i];
      if (x >= g.minX && x <= g.maxX && z >= g.minZ && z <= g.maxZ) {
        return g.gravityMult;
      }
    }
    return 1.0;
  }

  resolveSolidCollisions(pos, entityRadius = 0.52, footY = 0, extraColliders = null) {
    const resolveList = (list) => {
      if (!list) return;
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (footY > c.topY - 0.15 || footY + 1.5 < c.bottomY) continue;
        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const minDist = c.radius + entityRadius;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const push = minDist - dist;
            pos.x += (dx / dist) * push;
            pos.z += (dz / dist) * push;
          } else {
            pos.z += minDist;
          }
        }
      }
    };
    resolveList(this.solidColliders);
    resolveList(extraColliders);
  }

  getClimbBoostTarget(x, footY, z) {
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

  getSafeFloorRefY(x, z) {
    if (this.config.layoutType === 'swampRafts') return 0.5;
    if (this.config.layoutType === 'skyUpdrafts') return 0.2;
    if (this.config.layoutType === 'crystalCavern' || this.config.layoutType === 'lunarRuins') return -0.5;
    if (this.config.layoutType === 'riverRapids') return 0.4;
    if (this.config.layoutType === 'skyFortress') {
      return z <= -29.0 ? this.arenaConfig.y - 0.4 : 0.2;
    }
    if (this.config.layoutType === 'bossArena') {
      return z <= -15.5 ? this.arenaConfig.y : this.getContinuousPathY(z);
    }
    return this.getContinuousPathY(z);
  }

  clampPositionToSafeBounds(pos) {
    const layout = this.config.layoutType;
    if (layout === 'skyFortress' && this.arenaConfig) {
      if (pos.z <= this.arenaConfig.entryEndZ && pos.y >= this.arenaConfig.y - 1.4) {
        const dx = pos.x - this.arenaConfig.cx;
        const dz = pos.z - this.arenaConfig.cz;
        const dist = Math.hypot(dx, dz);
        const maxR = this.arenaConfig.radius - 0.55;
        if (dist > maxR && dist > 0.001) {
          pos.x = this.arenaConfig.cx + (dx / dist) * maxR;
          pos.z = this.arenaConfig.cz + (dz / dist) * maxR;
        }
      }
      return;
    }
    if (layout === 'bossArena' && this.arenaConfig) {
      if (pos.z > this.arenaConfig.entryEndZ) {
        pos.x = THREE.MathUtils.clamp(pos.x, -2.4, 2.4);
      } else {
        const dx = pos.x - this.arenaConfig.cx;
        const dz = pos.z - this.arenaConfig.cz;
        const dist = Math.hypot(dx, dz);
        const maxR = this.arenaConfig.radius - 0.55;
        if (dist > maxR && dist > 0.001) {
          pos.x = this.arenaConfig.cx + (dx / dist) * maxR;
          pos.z = this.arenaConfig.cz + (dz / dist) * maxR;
        }
      }
      return;
    }

    if (layout === 'junglePlatforms' || layout === 'iceSlide') {
      pos.z = THREE.MathUtils.clamp(pos.z, this._trailMinZ - 1.8, 3.6);
      const cx = this._getCurveX(pos.z);
      const hw = this.getPathHalfWidth(pos.z) - 0.38;
      let minAllowedX = cx - hw;
      let maxAllowedX = cx + hw;
      if (pos.y > this._sampleRampY(pos.z) + 1.4) {
        for (let i = 0; i < this.surfaceBoxes.length; i++) {
          const b = this.surfaceBoxes[i];
          if (b.isOneWay && pos.z >= b.minZ - 0.4 && pos.z <= b.maxZ + 0.4) {
            minAllowedX = Math.min(minAllowedX, b.minX + 0.35);
            maxAllowedX = Math.max(maxAllowedX, b.maxX - 0.35);
          }
        }
      }
      pos.x = THREE.MathUtils.clamp(pos.x, minAllowedX, maxAllowedX);
      return;
    }

    if (layout === 'volcanoZigZag') {
      pos.z = THREE.MathUtils.clamp(pos.z, -66.5, 3.2);
      if (pos.z <= -5.7 && pos.z >= -15.8) {
        pos.x = THREE.MathUtils.clamp(pos.x, 2.45, 6.35);
      } else if (pos.z <= -24.7 && pos.z >= -34.8) {
        pos.x = THREE.MathUtils.clamp(pos.x, -6.35, -2.45);
      } else if (pos.z <= -43.7 && pos.z >= -53.8) {
        pos.x = THREE.MathUtils.clamp(pos.x, 2.45, 6.35);
      } else {
        pos.x = THREE.MathUtils.clamp(pos.x, -6.45, 6.45);
      }
      return;
    }

    pos.z = THREE.MathUtils.clamp(pos.z, -71.5, 3.5);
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

  resolveBarrierCollisions(pos, player, callbacks) {
    // 1. Barreiras de Fogo da Fase 3 + Cristais de Água
    for (let i = 0; i < this.gateSwitches.length; i++) {
      const sw = this.gateSwitches[i];
      if (sw.activated) continue;
      const dist = Math.hypot(pos.x - sw.x, pos.z - sw.z);
      if (dist < sw.radius && Math.abs(pos.y - sw.y) < 1.4) {
        sw.activated = true;
        sw.orbMat.color.setHex(0x6effa6);
        sw.orbMat.emissive.setHex(0x28c76f);
        sw.ringMat.color.setHex(0x6effa6);
        const gate = this.flameGates[sw.targetGateIdx];
        if (gate) {
          gate.active = false;
          gate.group.visible = false;
        }
        callbacks?.onSwitchActivated?.(sw);
      }
    }

    for (let i = 0; i < this.flameGates.length; i++) {
      const g = this.flameGates[i];
      if (!g.active) continue;
      if (
        Math.abs(pos.x - g.x) < g.halfW + player.radius &&
        Math.abs(pos.z - g.z) < g.halfD + player.radius &&
        pos.y < g.y + 2.4
      ) {
        if (pos.z >= g.z) pos.z = g.z + g.halfD + player.radius;
        else pos.z = g.z - g.halfD - player.radius;
        callbacks?.onBlockedByGate?.();
      }
    }

    // 2. Blocos de Gelo Quebráveis da Fase 5
    for (let i = 0; i < this.breakableBlocks.length; i++) {
      const blk = this.breakableBlocks[i];
      if (blk.broken) continue;
      const dx = pos.x - blk.x;
      const dz = pos.z - blk.z;
      const hitX = Math.abs(dx) < blk.halfW + player.radius + (player.isClubActive() ? 0.5 : 0);
      const hitZ = Math.abs(dz) < blk.halfD + player.radius + (player.isClubActive() ? 0.5 : 0);
      if (hitX && hitZ && pos.y < blk.y + blk.height) {
        if (player.isClubActive()) {
          blk.broken = true;
          blk.mesh.visible = false;
          player.triggerClubSwing();
          callbacks?.onBlockBroken?.(blk);
        } else {
          if (Math.abs(dz) >= Math.abs(dx)) {
            pos.z = blk.z + (dz >= 0 ? 1 : -1) * (blk.halfD + player.radius);
          } else {
            pos.x = blk.x + (dx >= 0 ? 1 : -1) * (blk.halfW + player.radius);
          }
          callbacks?.onBlockedByIce?.();
        }
      }
    }
  }

  getSpawnPosition() {
    return this._spawnPos.clone();
  }

  getBossPosition() {
    return this._bossPos.clone();
  }

  getPortalPosition() {
    return this._portalPos.clone();
  }

  setPortalOpen(open) {
    if (this.portalOpen === open) return;
    this.portalOpen = open;
    if (!this.portalField || !this.portalRing) return;

    if (open) {
      this.portalField.material.color.setHex(0x3bff8b);
      this.portalField.material.emissive.setHex(0x28d168);
      this.portalRing.material.color.setHex(0xffd74a);
      this.portalRing.material.emissive.setHex(0xc99616);
      this.portalRunes.forEach((r) => {
        r.material.color.setHex(0x62ff9f);
        r.material.emissive.setHex(0x38e076);
      });
      if (this.portalLight) {
        this.portalLight.color.setHex(0x4eff99);
        this.portalLight.intensity = 2.6;
      }
    } else {
      this.portalField.material.color.setHex(0xff3842);
      this.portalField.material.emissive.setHex(0xb3141c);
      this.portalRing.material.color.setHex(0x99352f);
      this.portalRing.material.emissive.setHex(0x521210);
      this.portalRunes.forEach((r) => {
        r.material.color.setHex(0xff4c4c);
        r.material.emissive.setHex(0xa31818);
      });
      if (this.portalLight) {
        this.portalLight.color.setHex(0xff4238);
        this.portalLight.intensity = 1.6;
      }
    }
  }

  update(dt, elapsed, playerPos) {
    // Jangadas / Plataformas móveis (atualiza posição e velocidade instantânea)
    for (let i = 0; i < this.movingPlatforms.length; i++) {
      const m = this.movingPlatforms[i];
      const prevX = m.curX;
      const prevZ = m.curZ;
      const s = Math.sin(elapsed * m.speed + m.phase);
      m.curX = m.baseX + s * m.ampX;
      m.curZ = m.baseZ + s * m.ampZ;
      m.vx = dt > 0 ? (m.curX - prevX) / dt : 0;
      m.vz = dt > 0 ? (m.curZ - prevZ) / dt : 0;
      m.mesh.position.set(m.curX, m.y, m.curZ);
    }

    // Animação dos cogumelos-mola e gêiseres
    for (let i = 0; i < this.bouncePads.length; i++) {
      const p = this.bouncePads[i];
      if (p.squashTimer > 0) {
        p.squashTimer = Math.max(0, p.squashTimer - dt);
        const k = 1 - p.squashTimer / 0.28;
        const bounce = 1 + Math.sin(k * Math.PI * 2) * 0.25 * (1 - k);
        p.mesh.scale.set(1 / Math.sqrt(bounce), bounce, 1 / Math.sqrt(bounce));
      } else {
        const idle = 1 + Math.sin(elapsed * 4.5 + i) * 0.04;
        p.mesh.scale.set(1, idle, 1);
      }
    }

    // Anéis das correntes de ar subindo
    for (let i = 0; i < this.updrafts.length; i++) {
      const u = this.updrafts[i];
      for (let r = 0; r < u.rings.length; r++) {
        const ring = u.rings[r];
        const t = (elapsed * 0.75 + ring.phase) % 1;
        ring.mesh.position.y = t * u.height;
        ring.mesh.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.25);
        ring.mesh.material.opacity = Math.sin(t * Math.PI) * 0.85;
      }
    }

    // Setas das faixas turbo
    for (let i = 0; i < this.boostPads.length; i++) {
      const b = this.boostPads[i];
      for (let c = 0; c < b.chevrons.length; c++) {
        const pulse = 0.75 + 0.3 * Math.sin(elapsed * 9 - c * 1.1);
        b.chevrons[c].scale.setScalar(pulse);
      }
    }

    // Cristais de água + barreiras de fogo
    for (let i = 0; i < this.gateSwitches.length; i++) {
      const sw = this.gateSwitches[i];
      sw.orb.rotation.y += dt * 2.2;
      sw.orb.position.y = 0.85 + Math.sin(elapsed * 3.5 + i) * 0.1;
    }
    for (let i = 0; i < this.flameGates.length; i++) {
      const g = this.flameGates[i];
      if (g.active) {
        g.wall.material.emissiveIntensity = 1.0 + Math.sin(elapsed * 8 + i) * 0.3;
      }
    }

    if (playerPos) {
      this.dirLight.target.position.set(playerPos.x * 0.4, playerPos.y + 1, playerPos.z - 6);
      this.dirLight.position.set(playerPos.x * 0.4 + 14, playerPos.y + 25, playerPos.z + 14);

      const isSnow = this.config.moteType === 'snow';
      for (let i = 0; i < this.airMotes.length; i++) {
        const m = this.airMotes[i];
        const cycle = (elapsed * m.speed * 0.28 + m.phase) % 1;
        const mz = playerPos.z - 10 + m.offsetZ * 0.75;
        const baseY = this.getContinuousPathY(mz);
        const yOff = isSnow ? (1 - cycle) * 4.5 : cycle * 3.8;
        m.mesh.position.set(
          playerPos.x * 0.4 + m.offsetX + Math.sin(elapsed * 1.6 + m.phase) * 0.45,
          baseY + 0.4 + yOff,
          mz
        );
        m.mesh.rotation.y += dt * 1.8;
      }
    }

    for (let i = 0; i < this.smokePuffs.length; i++) {
      const puff = this.smokePuffs[i];
      const cycle = (elapsed * 0.14 + puff.userData.phase) % 1;
      puff.position.set(
        puff.userData.baseX + Math.sin(elapsed + i) * 1.2,
        42.0 + cycle * 18,
        Math.cos(elapsed * 0.7 + i) * 1.0
      );
      puff.scale.setScalar(0.75 + cycle * 1.7);
    }

    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 46) c.position.x = -46;
    }

    for (let i = 0; i < this.waterfalls.length; i++) {
      const wf = this.waterfalls[i];
      if (wf.isIce) continue;
      const splashPulse = 1 + Math.sin(elapsed * 7 + i) * 0.12;
      wf.splash.scale.set(splashPulse, 1, splashPulse);
      for (let d = 0; d < wf.drops.length; d++) {
        const drop = wf.drops[d];
        const cyc = (elapsed * 0.85 + drop.userData.phase) % 1;
        drop.position.y = 5.4 - cyc * 6.5;
      }
    }

    if (this.portalRing && this.portalField) {
      this.portalRing.rotation.z += dt * (this.portalOpen ? 2.4 : 0.45);
      const pulse = 1 + Math.sin(elapsed * (this.portalOpen ? 6 : 3)) * 0.06;
      this.portalField.scale.set(pulse, pulse, 1);
    }

    for (let i = 0; i < this.levers.length; i++) {
      const l = this.levers[i];
      if (!l.activated) {
        l.ringMat.opacity = 0.45 + Math.sin(elapsed * 5 + i) * 0.35;
      }
    }

    if (this.enzoCage && !this.enzoCage.freed) {
      this.enzoCage.enzoPreview.position.y = 0.75 + Math.sin(elapsed * 5) * 0.08;
      this.enzoCage.wingL.rotation.z = Math.sin(elapsed * 11) * 0.42;
      this.enzoCage.wingR.rotation.z = -Math.sin(elapsed * 11) * 0.42;
      this.enzoCage.rescueRing.material.opacity = 0.5 + Math.sin(elapsed * 6) * 0.35;
    }

    if (this.lavaMesh) {
      this.lavaMesh.material.emissiveIntensity = 0.85 + Math.sin(elapsed * 3.2) * 0.22;
    }
    if (this.swampMesh) {
      this.swampMesh.material.emissiveIntensity = 0.48 + Math.sin(elapsed * 2.5) * 0.14;
    }

    // FASE 7: Plataformas Rítmicas sincronizadas com a música + luz da caverna
    if (this.rhythmPlatforms.length > 0) {
      const cycle = this.soundFX ? this.soundFX.getRhythmCycle(elapsed) : (elapsed * 1.1) % 2;
      const activeGroup = cycle < 1.0 ? 0 : 1;
      const localT = cycle - activeGroup;
      if (this._lastRhythmGroup !== -1 && activeGroup !== this._lastRhythmGroup) {
        this.soundFX?.playRhythmChime(activeGroup);
      }
      this._lastRhythmGroup = activeGroup;

      for (let i = 0; i < this.rhythmPlatforms.length; i++) {
        const p = this.rhythmPlatforms[i];
        const isActive = p.groupIndex === activeGroup;
        p.active = isActive;
        if (isActive) {
          p.mesh.scale.set(1, 1, 1);
          const warn = localT > 0.74 ? Math.sin(elapsed * 34) > 0 : false;
          p.mat.opacity = warn ? 0.45 : 0.94;
          p.mat.emissiveIntensity = warn ? 0.28 : 0.98;
        } else {
          p.mesh.scale.set(0.84, 0.45, 0.84);
          p.mat.opacity = 0.16;
          p.mat.emissiveIntensity = 0.15;
        }
      }
    }

    if (this.cavernLight && playerPos && this.config.id === 7) {
      this.cavernLight.position.set(playerPos.x, playerPos.y + 3.4, playerPos.z - 0.8);
    }

    // FASE 8: Troncos flutuantes que afundam quando pisados
    for (let i = 0; i < this.sinkingPlatforms.length; i++) {
      const s = this.sinkingPlatforms[i];
      if (s.sunk) {
        s.respawnTimer += dt;
        if (s.respawnTimer >= 2.2) {
          s.sunk = false;
          s.standingTime = 0;
          s.curY = s.baseY;
          s.mat.emissiveIntensity = 0.2;
          s.mesh.position.set(s.x, s.baseY - 0.22, s.z);
          s.mesh.visible = true;
        }
        continue;
      }

      const standing =
        playerPos &&
        Math.abs(playerPos.x - s.x) <= s.halfW + 0.2 &&
        Math.abs(playerPos.z - s.z) <= s.halfD + 0.2 &&
        Math.abs(playerPos.y - s.curY) < 0.46;

      if (standing) {
        s.standingTime += dt;
        const frac = Math.min(1, s.standingTime / s.sinkDelay);
        s.curY = s.baseY - frac * 0.52;
        s.mat.emissiveIntensity = 0.2 + frac * 0.7;
        s.mesh.position.set(s.x + Math.sin(elapsed * 44) * 0.045, s.curY - 0.22, s.z);
        if (s.standingTime >= s.sinkDelay) {
          s.sunk = true;
          s.respawnTimer = 0;
          s.mesh.visible = false;
          this.soundFX?.playSinkSplash();
        }
      } else {
        s.standingTime = Math.max(0, s.standingTime - dt * 1.5);
        const frac = Math.min(1, s.standingTime / s.sinkDelay);
        s.curY = s.baseY - frac * 0.52;
        s.mat.emissiveIntensity = 0.2 + frac * 0.7;
        s.mesh.position.set(s.x, s.curY - 0.22, s.z);
      }
    }

    // FASE 9: Blocos que desabam das Ruínas Lunares
    for (let i = 0; i < this.crumblingPlatforms.length; i++) {
      const c = this.crumblingPlatforms[i];
      if (c.state === 'idle') {
        const standing =
          playerPos &&
          Math.abs(playerPos.x - c.x) <= c.halfW + 0.2 &&
          Math.abs(playerPos.z - c.z) <= c.halfD + 0.2 &&
          Math.abs(playerPos.y - c.baseY) < 0.46;
        if (standing) {
          c.state = 'shaking';
          c.timer = 0;
        }
      } else if (c.state === 'shaking') {
        c.timer += dt;
        c.mesh.position.x = c.x + Math.sin(elapsed * 52) * 0.075;
        c.mat.opacity = Math.max(0.35, 1 - (c.timer / 1.1) * 0.55);
        if (c.timer >= 1.1) {
          c.state = 'fallen';
          c.timer = 0;
          c.mesh.visible = false;
          this.soundFX?.playCrumble();
        }
      } else if (c.state === 'fallen') {
        c.timer += dt;
        if (c.timer >= 2.4) {
          c.state = 'idle';
          c.timer = 0;
          c.mesh.position.set(c.x, c.baseY - 0.25, c.z);
          c.mat.opacity = 1;
          c.mesh.visible = true;
        }
      }
    }

    // FASE 10: Cristais Aéreos rotacionando
    for (let i = 0; i < this.airCrystals.length; i++) {
      const ac = this.airCrystals[i];
      ac.mesh.position.y = ac.y + Math.sin(elapsed * 2.8 + i * 1.1) * 0.22;
      ac.orb.rotation.y += dt * (ac.activated ? 4.2 : 2.1);
      ac.ring.rotation.z -= dt * (ac.activated ? 3.5 : 1.7);
    }
  }
}
