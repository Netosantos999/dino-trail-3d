import * as THREE from 'three';

export const EXTENDED_LEVEL_CONFIGS = [
  {
    id: 7,
    layoutType: 'crystalCavern',
    name: 'Fase 7: Caverna Bioluminescente',
    shortName: 'Caverna Cristais',
    description: 'Salte em pontes de cristal no ritmo da música e desvie de morcegos-dino!',
    goalLabel: 'CRISTAIS',
    goalIcon: '🔮',
    goalCount: 7,
    collectibleType: 'luminousCrystal',
    skyColor: 0x090b26,
    fogColor: 0x1a1b4f,
    trailColor: 0x28295c,
    edgeColor: 0x62f2ff,
    ambientGround: 0x111233,
    hasLava: false,
    hasSwampWater: false,
    hasEdgeDrop: true,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    airCrystalsRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'none',
    bossThrowInterval: 99,
    boulderSpeed: 0,
    fireballChance: 0,
    pterodactylCount: 6,
    waterfallType: 'ice',
    moteType: 'crystal',
    story: {
      title: 'A Caverna dos Cristais Bioluminescentes',
      narrative:
        'Com os mapas antigos da Ilha de Feiticeiro que a prima Noemi trouxe, Levi, Enzo e Noemi descobriram uma caverna secreta sob Massapê iluminada por cristais gigantes! Mas morcegos-dino guardam as passagens e as pontes luminosas piscam e desaparecem exatamente no ritmo da música!',
      mission:
        '🎯 Missão do Trio: Acompanhe o ritmo das plataformas brilhantes, desvie dos morcegos-dino e colete 7 Cristais Luminosos!'
    }
  },
  {
    id: 8,
    layoutType: 'riverRapids',
    name: 'Fase 8: Corredeiras do Rio Massapê',
    shortName: 'Rio Massapê',
    description: 'Enfrente a correnteza, salte em troncos que afundam e pegue 8 Pérolas!',
    goalLabel: 'PÉROLAS',
    goalIcon: '🦪',
    goalCount: 8,
    collectibleType: 'pearlEgg',
    skyColor: 0x4fb3cc,
    fogColor: 0x89e0e8,
    trailColor: 0x697d76,
    edgeColor: 0x3eb89a,
    ambientGround: 0x165e70,
    hasLava: false,
    hasSwampWater: true,
    hasEdgeDrop: true,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    airCrystalsRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'none',
    bossThrowInterval: 99,
    boulderSpeed: 0,
    fireballChance: 0,
    pterodactylCount: 3,
    waterfallType: 'water',
    moteType: 'pollen',
    story: {
      title: 'As Corredeiras do Rio Massapê',
      narrative:
        'As chuvas mágicas do Ceará encheram o grande Rio Massapê! A correnteza forte empurra qualquer aventureiro descuidado, enquanto troncos flutuantes afundam poucos segundos depois que os primos pisam neles! Só pulos sincronizados entre Levi, Enzo e Noemi revelarão as 8 Pérolas do Rio!',
      mission:
        '🎯 Missão do Trio: Pule rápido antes que os troncos afundem, vença a correnteza e colete 8 Pérolas do Rio!'
    }
  },
  {
    id: 9,
    layoutType: 'lunarRuins',
    name: 'Fase 9: Ruínas e Gravidade Lunar',
    shortName: 'Ruínas Lunares',
    description: 'Pulos gigantes em baixa gravidade, blocos que desabam e totens giratórios!',
    goalLabel: 'RELÍQUIAS',
    goalIcon: '🏺',
    goalCount: 8,
    collectibleType: 'lunarRelic',
    skyColor: 0x402969,
    fogColor: 0xe3b168,
    trailColor: 0xc9a059,
    edgeColor: 0xffe48f,
    ambientGround: 0x614828,
    hasLava: false,
    hasSwampWater: false,
    hasEdgeDrop: true,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: false,
    leversRequired: 0,
    airCrystalsRequired: 0,
    needsEnzoRescue: false,
    projectileMode: 'none',
    bossThrowInterval: 99,
    boulderSpeed: 0,
    fireballChance: 0,
    pterodactylCount: 2,
    waterfallType: 'water',
    moteType: 'dust',
    story: {
      title: 'As Ruínas Antigas de Gravidade Lunar',
      narrative:
        'Acima das nuvens douradas de Massapê flutuam ruínas milenares onde a gravidade é quase lunar! Os três primos dão saltos gigantescos entre colunas celestes e Enzo plana por distâncias enormes, mas cuidado: blocos antigos desabam ao toque e totens giratórios protegem as 8 Relíquias Ancestrais!',
      mission:
        '🎯 Missão do Trio: Aproveite a baixa gravidade, desvie dos totens giratórios e pegue 8 Relíquias Ancestrais!'
    }
  },
  {
    id: 10,
    layoutType: 'skyFortress',
    name: 'Fase 10: Fortaleza Celeste Suprema',
    shortName: 'Fortaleza Celeste',
    description: 'Batalha final épica! Enzo ativa 4 cristais no céu e Levi quebra o escudo!',
    goalLabel: 'COROAS',
    goalIcon: '👑',
    goalCount: 9,
    collectibleType: 'skyCrown',
    skyColor: 0x171133,
    fogColor: 0x4a1f4a,
    trailColor: 0x4b3469,
    edgeColor: 0xffd552,
    ambientGround: 0x241438,
    hasLava: false,
    hasSwampWater: false,
    hasEdgeDrop: true,
    hasWind: false,
    isSlippery: false,
    hasStalactites: false,
    hasMeteors: true,
    leversRequired: 0,
    airCrystalsRequired: 4,
    needsEnzoRescue: false,
    projectileMode: 'arena',
    bossThrowInterval: 2.35,
    boulderSpeed: 10.6,
    fireballChance: 0.62,
    pterodactylCount: 0,
    waterfallType: 'lava',
    moteType: 'ember',
    story: {
      title: 'A Fortaleza Celeste do Imperador Dino!',
      narrative:
        'No topo da grande tempestade ergue-se a Fortaleza Celeste do Imperador Dino Supremo! Levi, Enzo e Noemi unem todas as suas forças: escalam juntos pelas correntes de ar e, lá no trono celeste, Enzo voa para ativar os 4 Cristais Aéreos enquanto Levi usa a Clava de Osso para estilhaçar o escudo dourado do Imperador!',
      mission:
        '🎯 Batalha Final Épica: Colete 9 Coroas Jurássicas, ative os 4 Cristais Aéreos com Enzo e quebre o escudo com Levi!'
    }
  }
];

function addRhythmPlatform(builder, { x, y, z, halfW = 1.9, halfD = 1.9, groupIndex = 0 }) {
  const isCyan = groupIndex === 0;
  const mat = new THREE.MeshStandardMaterial({
    color: isCyan ? 0x4ae8ff : 0xd26bff,
    emissive: isCyan ? 0x0f7ba6 : 0x6f19a8,
    emissiveIntensity: 0.9,
    transparent: true,
    opacity: 0.92,
    flatShading: true
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.45, halfD * 2), mat);
  mesh.position.set(x, y - 0.225, z);
  mesh.receiveShadow = true;
  builder.worldGroup.add(mesh);

  builder.rhythmPlatforms.push({
    mesh,
    mat,
    x,
    y,
    z,
    halfW,
    halfD,
    groupIndex,
    active: true,
    material: 'ice'
  });
}

function addSinkingLog(builder, { x, y, z, halfW = 1.75, halfD = 1.65 }) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0x8d5b32,
    emissive: 0x261508,
    emissiveIntensity: 0.2,
    flatShading: true
  });
  const holder = new THREE.Group();
  holder.position.set(x, y - 0.22, z);
  const log = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.44, halfD * 2), mat);
  log.receiveShadow = true;
  holder.add(log);
  builder.worldGroup.add(holder);

  builder.sinkingPlatforms.push({
    mesh: holder,
    mat,
    x,
    z,
    baseY: y,
    curY: y,
    halfW,
    halfD,
    standingTime: 0,
    sinkDelay: 1.45,
    sunk: false,
    respawnTimer: 0,
    material: 'wood'
  });
}

function addCrumblingBlock(builder, { x, y, z, halfW = 1.8, halfD = 1.75 }) {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xdeb76b,
    emissive: 0x5c3e12,
    emissiveIntensity: 0.25,
    transparent: true,
    opacity: 1,
    flatShading: true
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.5, halfD * 2), mat);
  mesh.position.set(x, y - 0.25, z);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  builder.worldGroup.add(mesh);

  builder.crumblingPlatforms.push({
    mesh,
    mat,
    x,
    z,
    baseY: y,
    halfW,
    halfD,
    state: 'idle', // 'idle' | 'shaking' | 'fallen'
    timer: 0,
    material: 'dirt'
  });
}

function addBiolumCrystalCluster(builder, x, y, z, hexColor = 0x5ef2ff, scale = 1.0) {
  const mat = new THREE.MeshStandardMaterial({
    color: hexColor,
    emissive: hexColor,
    emissiveIntensity: 0.85,
    flatShading: true
  });
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  for (let i = 0; i < 3; i++) {
    const spike = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), mat);
    spike.scale.set(0.65, 1.8 - i * 0.35, 0.65);
    spike.position.set((i - 1) * 0.32, 0.55 - i * 0.1, (i % 2) * 0.2);
    spike.rotation.z = (i - 1) * 0.24;
    g.add(spike);
  }
  builder.worldGroup.add(g);
}

export function buildStage7CrystalCavern(builder) {
  builder._trailStartY = 0;
  builder._trailEndY = 8.0;
  builder._trailMinZ = -70;
  builder._spawnPos.set(0, 0.3, 1.5);
  builder._bossPos.set(-4.5, 8.0, -76.0); // Escondido fora do caminho (bossThrowInterval: 99)
  builder._portalPos.set(0, 8.0, -68.5);
  builder.arenaConfig = null;

  // Ilha inicial da caverna
  builder._addDiscIsland({
    cx: 0,
    cz: 0,
    radius: 4.5,
    y: 0,
    topHex: 0x2f316b,
    rimHex: 0x5ef2ff,
    cliffHex: 0x151536,
    depth: 4.2
  });

  // Seção 1: Pontes rítmicas duplas (z -6..-20)
  addRhythmPlatform(builder, { x: -2.0, y: 1.0, z: -7.0, groupIndex: 0 });
  addRhythmPlatform(builder, { x: 2.0, y: 1.0, z: -7.0, groupIndex: 1 });
  addRhythmPlatform(builder, { x: 0.0, y: 2.0, z: -12.0, groupIndex: 1 });
  addRhythmPlatform(builder, { x: -2.2, y: 3.0, z: -17.0, groupIndex: 0 });
  addRhythmPlatform(builder, { x: 2.2, y: 3.0, z: -17.0, groupIndex: 0 });

  // Checkpoint rochoso central 1
  builder._addDiscIsland({
    cx: 0,
    cz: -23.0,
    radius: 4.2,
    y: 3.2,
    topHex: 0x353775,
    rimHex: 0xd16bff,
    cliffHex: 0x151536,
    depth: 5.0
  });
  builder._addBouncePad({ x: -2.4, y: 3.2, z: -23.0, radius: 1.2, impulse: 14.5, style: 'mushroom' });

  // Seção 2: Zigue-zague rítmico elevado (z -29..-44)
  addRhythmPlatform(builder, { x: -2.4, y: 4.4, z: -29.5, groupIndex: 0 });
  addRhythmPlatform(builder, { x: 2.4, y: 4.4, z: -29.5, groupIndex: 1 });
  addRhythmPlatform(builder, { x: 0.0, y: 5.2, z: -35.0, groupIndex: 1 });
  addRhythmPlatform(builder, { x: -2.6, y: 6.0, z: -40.5, groupIndex: 0 });
  addRhythmPlatform(builder, { x: 2.6, y: 6.0, z: -40.5, groupIndex: 0 });

  // Checkpoint rochoso 2
  builder._addDiscIsland({
    cx: 0,
    cz: -46.5,
    radius: 4.2,
    y: 6.2,
    topHex: 0x353775,
    rimHex: 0x5ef2ff,
    cliffHex: 0x151536,
    depth: 6.0
  });

  // Seção 3: Passarela rítmica final até o santuário do portal
  addRhythmPlatform(builder, { x: 0.0, y: 6.8, z: -53.0, groupIndex: 1 });
  addRhythmPlatform(builder, { x: -2.2, y: 7.4, z: -58.5, groupIndex: 0 });
  addRhythmPlatform(builder, { x: 2.2, y: 7.4, z: -58.5, groupIndex: 1 });

  builder._addDiscIsland({
    cx: 0,
    cz: -66.0,
    radius: 5.0,
    y: 8.0,
    topHex: 0x3d3f85,
    rimHex: 0x73f5ff,
    cliffHex: 0x151536,
    depth: 6.5
  });

  // Cristais decorativos nas bordas
  for (let i = 0; i < 8; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    addBiolumCrystalCluster(builder, side * (6.2 + (i % 3) * 1.4), i * 0.9, -4 - i * 8, i % 2 === 0 ? 0x5ef2ff : 0xd26bff, 1.3);
  }

  builder.collectibleAnchors = [
    { x: -2.0, y: 2.0, z: -7.0, kind: 'goal' },
    { x: 0.0, y: 3.0, z: -12.0, kind: 'goal' },
    { x: 0.0, y: 4.1, z: -23.0, kind: 'goal' },
    { x: -2.4, y: 5.4, z: -29.5, kind: 'goal' },
    { x: 0.0, y: 6.2, z: -35.0, kind: 'goal' },
    { x: 0.0, y: 7.1, z: -46.5, kind: 'goal' },
    { x: 0.0, y: 8.9, z: -63.0, kind: 'goal' }
  ];
  builder.clubAnchors = [
    { x: 2.4, y: 4.15, z: -23.0 },
    { x: -2.2, y: 7.15, z: -46.5 }
  ];
  builder.challengeAnchors = [
    { x: 0.0, y: 3.25, z: -25.0, type: 'stars', reward: 'shield' },
    { x: 0.0, y: 6.25, z: -48.5, type: 'rings', reward: 'super' }
  ];

  // 6 Morcegos-Dino patrulheiros
  builder.pteroSpecs = [
    { centerX: 0, y: 2.4, z: -9.5, sweep: 3.6, speed: 2.2, variant: 'bat' },
    { centerX: 0, y: 4.2, z: -17.0, sweep: 3.8, speed: 2.4, variant: 'bat' },
    { centerX: 0, y: 5.6, z: -32.0, sweep: 4.0, speed: 2.5, variant: 'bat' },
    { centerX: 0, y: 7.2, z: -40.5, sweep: 4.2, speed: 2.3, variant: 'bat' },
    { centerX: 0, y: 8.2, z: -55.5, sweep: 3.9, speed: 2.6, variant: 'bat' },
    { centerX: 0, y: 9.0, z: -61.5, sweep: 3.6, speed: 2.4, variant: 'bat' }
  ];

  builder.dinoAnchors = [
    {
      isGuide: true,
      species: 'triceratops',
      name: 'Tricerátops das Cavernas',
      icon: '🔮',
      x: -2.8,
      y: 0.0,
      z: -1.5,
      yaw: 0.65,
      message: 'As pontes ciano e roxa piscam no ritmo da música! Observe o brilho antes de pular!'
    },
    {
      isGuide: true,
      species: 'raptor',
      name: 'Raptor Guia',
      icon: '🦎',
      x: 2.6,
      y: 6.2,
      z: -46.5,
      yaw: -0.7,
      message: 'Pegue a Clava de Osso para espantar os morcegos-dino na subida final!'
    }
  ];
}

export function buildStage8RiverRapids(builder) {
  builder._trailStartY = 1.0;
  builder._trailEndY = 7.5;
  builder._trailMinZ = -70;
  builder._spawnPos.set(0, 1.3, 1.2);
  builder._bossPos.set(0, 7.5, -78.0);
  builder._portalPos.set(0, 7.5, -67.5);
  builder.arenaConfig = null;

  // Grande rio turbulento abaixo das corredeiras
  const riverGeo = new THREE.PlaneGeometry(110, 140, 10, 16);
  builder.swampMesh = new THREE.Mesh(
    riverGeo,
    new THREE.MeshStandardMaterial({
      color: 0x169cc2,
      emissive: 0x0b5973,
      emissiveIntensity: 0.62,
      roughness: 0.22,
      flatShading: true
    })
  );
  builder.swampMesh.rotation.x = -Math.PI / 2;
  builder.swampMesh.position.set(0, 0.2, -34);
  builder.worldGroup.add(builder.swampMesh);

  // Margem de partida
  builder._addDiscIsland({
    cx: 0,
    cz: 0,
    radius: 4.5,
    y: 1.0,
    topHex: 0x4ca862,
    rimHex: 0x6b7068,
    cliffHex: 0x42403a,
    depth: 2.0
  });

  // Zona 1: Corredeira baixa (correnteza empurra para trás +Z e troncos que afundam!)
  builder.fluidZones.push({ minX: -12, maxX: 12, minZ: -62, maxZ: -3.5, pushX: 0, pushZ: 2.25 });

  addSinkingLog(builder, { x: -1.6, y: 1.35, z: -6.8 });
  addSinkingLog(builder, { x: 1.8, y: 1.7, z: -11.6 });
  addSinkingLog(builder, { x: -0.6, y: 2.1, z: -16.6 });

  // Ilha rochosa com correnteza de rio (chão raso com água escorrendo)
  builder._addBoxPlatform({
    minX: -3.6,
    maxX: 3.6,
    minZ: -25.0,
    maxZ: -20.2,
    yStart: 2.2,
    yEnd: 2.8,
    material: 'dirt',
    colorHex: 0x3b8ea8,
    edgeHex: 0x73857d,
    cliffHex: 0x3a4742
  });
  builder._addBouncePad({ x: 2.4, y: 2.8, z: -22.2, radius: 1.2, impulse: 14.8, style: 'geyser' });

  // Zona 2: Saltos entre cachoeiras e troncos móveis + afundantes
  addSinkingLog(builder, { x: -2.2, y: 3.4, z: -29.2 });
  addSinkingLog(builder, { x: 2.0, y: 3.8, z: -34.0 });
  builder._addDiscIsland({
    cx: 0,
    cz: -39.5,
    radius: 3.6,
    y: 4.2,
    topHex: 0x55a86b,
    rimHex: 0x6d756d,
    cliffHex: 0x3e423d,
    depth: 5.0
  });
  builder._addBouncePad({ x: -1.8, y: 4.2, z: -41.0, radius: 1.25, impulse: 15.2, style: 'geyser' });

  // Zona 3: Corredeira superior + jangada + troncos rápidos
  addSinkingLog(builder, { x: 1.8, y: 5.0, z: -46.5 });
  addSinkingLog(builder, { x: -1.8, y: 5.6, z: -51.5 });
  addSinkingLog(builder, { x: 0.4, y: 6.2, z: -56.8 });

  builder._addDiscIsland({
    cx: 0,
    cz: -65.0,
    radius: 5.2,
    y: 7.5,
    topHex: 0x4fb569,
    rimHex: 0x737d72,
    cliffHex: 0x3e423d,
    depth: 8.2
  });

  builder.collectibleAnchors = [
    { x: -1.6, y: 2.3, z: -6.8, kind: 'goal' },
    { x: 1.8, y: 2.7, z: -11.6, kind: 'goal' },
    { x: 0.0, y: 3.5, z: -22.5, kind: 'goal' },
    { x: -2.2, y: 4.4, z: -29.2, kind: 'goal' },
    { x: 2.0, y: 4.8, z: -34.0, kind: 'goal' },
    { x: 0.0, y: 5.1, z: -39.5, kind: 'goal' },
    { x: 1.8, y: 6.0, z: -46.5, kind: 'goal' },
    { x: -1.8, y: 6.6, z: -51.5, kind: 'goal' }
  ];
  builder.clubAnchors = [{ x: -2.2, y: 3.4, z: -22.5 }];
  builder.challengeAnchors = [
    { x: 0.0, y: 4.25, z: -38.5, type: 'rings', reward: 'super' },
    { x: 0.0, y: 2.5, z: -21.0, type: 'stars', reward: 'shield' }
  ];
  builder.pteroSpecs = [
    { centerX: 0, y: 4.6, z: -14.0, sweep: 3.8, speed: 1.9, variant: 'ptero' },
    { centerX: 0, y: 6.4, z: -36.5, sweep: 4.2, speed: 2.1, variant: 'ptero' },
    { centerX: 0, y: 8.0, z: -54.0, sweep: 4.0, speed: 2.2, variant: 'ptero' }
  ];
  builder.dinoAnchors = [
    {
      isGuide: true,
      species: 'stegosaurus',
      name: 'Estegossauro Ribeirinho',
      icon: '🦪',
      x: -2.8,
      y: 1.0,
      z: -1.2,
      yaw: 0.6,
      message: 'A correnteza empurra para trás e os troncos afundam se você parar neles! Pule pelos gêiseres!'
    },
    {
      isGuide: true,
      species: 'brachiosaurus',
      name: 'Braquiossauro',
      icon: '🦕',
      x: 5.6,
      y: 1.0,
      z: -39.5,
      yaw: -0.9,
      message: 'Falta pouco até o topo das corredeiras! Usem os troncos e gêiseres sem parar!'
    }
  ];
  builder._buildWaterfalls();
}

export function buildStage9LunarRuins(builder) {
  builder._trailStartY = 1.0;
  builder._trailEndY = 12.0;
  builder._trailMinZ = -70;
  builder._spawnPos.set(0, 1.3, 1.2);
  builder._bossPos.set(0, 12.0, -78.0);
  builder._portalPos.set(0, 12.0, -68.0);
  builder.arenaConfig = null;

  // Todo o templo flutuante fica em zona de Baixa Gravidade Lunar (0.48x)!
  builder.gravityZones.push({ minX: -18, maxX: 18, minZ: -74, maxZ: 5, gravityMult: 0.48 });

  // Pátio inicial do Templo Antigo
  builder._addDiscIsland({
    cx: 0,
    cz: 0,
    radius: 4.5,
    y: 1.0,
    topHex: 0xd9b366,
    rimHex: 0xffe494,
    cliffHex: 0x6e5128,
    depth: 2.2
  });

  // Pilares de pedra + blocos que desabam (z -7..-24)
  addCrumblingBlock(builder, { x: -2.0, y: 2.4, z: -7.2 });
  addCrumblingBlock(builder, { x: 2.0, y: 2.4, z: -7.2 });
  addCrumblingBlock(builder, { x: 0.0, y: 4.2, z: -13.5 });
  addCrumblingBlock(builder, { x: 0.0, y: 5.8, z: -19.8 });

  // Arena intermediária com Totens Giratórios
  builder._addDiscIsland({
    cx: 0,
    cz: -27.5,
    radius: 5.0,
    y: 6.4,
    topHex: 0xd9b366,
    rimHex: 0xffe494,
    cliffHex: 0x6e5128,
    depth: 4.2
  });

  // Segunda subida lunar com blocos que desabam + saltos gigantes
  addCrumblingBlock(builder, { x: -2.5, y: 7.8, z: -35.5 });
  addCrumblingBlock(builder, { x: 2.5, y: 7.8, z: -35.5 });
  addCrumblingBlock(builder, { x: 0.0, y: 9.4, z: -42.5 });

  builder._addDiscIsland({
    cx: 0,
    cz: -50.0,
    radius: 4.8,
    y: 10.2,
    topHex: 0xe3bf74,
    rimHex: 0xfff0a8,
    cliffHex: 0x6e5128,
    depth: 4.6
  });

  addCrumblingBlock(builder, { x: 0.0, y: 11.2, z: -57.5 });

  builder._addDiscIsland({
    cx: 0,
    cz: -66.0,
    radius: 5.0,
    y: 12.0,
    topHex: 0xe8c77d,
    rimHex: 0xfff4b8,
    cliffHex: 0x6e5128,
    depth: 5.5
  });

  // Totens giratórios nos pátios do templo
  builder.totemSpecs = [
    { x: 0.0, y: 6.4, z: -27.5, rotSpeed: 1.75 },
    { x: -1.8, y: 10.2, z: -49.5, rotSpeed: -1.9 },
    { x: 1.8, y: 10.2, z: -51.0, rotSpeed: 1.9 },
    { x: 0.0, y: 12.0, z: -63.8, rotSpeed: 1.65 }
  ];

  builder.collectibleAnchors = [
    { x: -2.0, y: 4.4, z: -7.2, kind: 'goal' },
    { x: 0.0, y: 6.5, z: -13.5, kind: 'goal' },
    { x: 0.0, y: 8.1, z: -19.8, kind: 'goal' },
    { x: -3.2, y: 8.6, z: -27.5, kind: 'goal' },
    { x: 3.2, y: 8.6, z: -27.5, kind: 'goal' },
    { x: -2.5, y: 9.8, z: -35.5, kind: 'goal' },
    { x: 0.0, y: 11.8, z: -42.5, kind: 'goal' },
    { x: 0.0, y: 13.4, z: -57.5, kind: 'goal' }
  ];
  builder.clubAnchors = [
    { x: 0.0, y: 7.3, z: -24.0 },
    { x: 0.0, y: 11.1, z: -47.0 }
  ];
  builder.challengeAnchors = [
    { x: 0.0, y: 6.45, z: -29.8, type: 'rings', reward: 'super' },
    { x: 0.0, y: 10.25, z: -51.5, type: 'targets', reward: 'shield' }
  ];
  builder.pteroSpecs = [
    { centerX: 0, y: 7.6, z: -16.5, sweep: 4.0, speed: 1.8, variant: 'ptero' },
    { centerX: 0, y: 12.4, z: -39.0, sweep: 4.5, speed: 2.0, variant: 'ptero' }
  ];
  builder.dinoAnchors = [
    {
      isGuide: true,
      species: 'ankylosaurus',
      name: 'Anquilossauro Lunar',
      icon: '🏺',
      x: -2.8,
      y: 1.0,
      z: -1.4,
      yaw: 0.65,
      message: 'Baixa gravidade ativa! Pule alto até as relíquias no ar e cuidado com os blocos que desabam!'
    }
  ];
}

export function buildStage10SkyFortress(builder) {
  const arenaCx = 0;
  const arenaCz = -44.0;
  const arenaRadius = 14.8;
  const arenaY = 12.0;

  builder._trailStartY = 0;
  builder._trailEndY = arenaY;
  builder._trailMinZ = -60;
  builder._spawnPos.set(0, 0.35, 1.5);
  builder._bossPos.set(arenaCx, arenaY, arenaCz);
  builder._portalPos.set(0, arenaY, -57.2);

  builder.arenaConfig = {
    cx: arenaCx,
    cz: arenaCz,
    radius: arenaRadius,
    y: arenaY,
    entryEndZ: -28.0
  };

  // ETAPA 1: Subida vertical na tempestade com correntes de ar e plataformas móveis (z 0..-28)
  builder._addDiscIsland({
    cx: 0,
    cz: 0,
    radius: 4.4,
    y: 0.0,
    topHex: 0x4b3366,
    rimHex: 0xffd552,
    cliffHex: 0x221236,
    depth: 2.4
  });

  // Corrente de ar 1 -> Ilha flutuante média
  builder._addUpdraft({ x: 0, yBottom: 0.0, yTop: 7.2, z: -5.8, radius: 2.5, liftSpeed: 11.5 });

  builder._addDiscIsland({
    cx: 0,
    cz: -12.0,
    radius: 3.8,
    y: 5.5,
    topHex: 0x563975,
    rimHex: 0xffd552,
    cliffHex: 0x221236,
    depth: 2.6
  });

  // Plataforma móvel celeste + Corrente de ar 2 -> Arena do Trono
  builder._addMovingRaft({
    baseX: 0,
    baseZ: -18.5,
    y: 6.8,
    halfW: 2.2,
    halfD: 2.0,
    ampX: 2.4,
    ampZ: 0.0,
    speed: 1.5,
    style: 'sky'
  });
  builder._addUpdraft({ x: 0, yBottom: 6.2, yTop: 13.8, z: -24.5, radius: 2.7, liftSpeed: 12.2 });

  // ETAPA 2: Grande Fortaleza Circular do Imperador Dino Supremo
  builder._addDiscIsland({
    cx: arenaCx,
    cz: arenaCz,
    radius: arenaRadius,
    y: arenaY,
    topHex: 0x432b5e,
    rimHex: 0xffe04a,
    cliffHex: 0x211133,
    depth: 6.0
  });

  // Trono dourado no centro
  const throne = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 3.2, 0.6, 10),
    new THREE.MeshStandardMaterial({ color: 0x805616, flatShading: true })
  );
  throne.position.set(arenaCx, arenaY + 0.3, arenaCz);
  throne.receiveShadow = true;
  builder.worldGroup.add(throne);

  // 2 Correntes de ar laterais na arena para Enzo voar até os 4 Cristais Aéreos
  builder._addUpdraft({ x: -9.5, yBottom: arenaY, yTop: arenaY + 6.5, z: arenaCz, radius: 2.2, liftSpeed: 11.4 });
  builder._addUpdraft({ x: 9.5, yBottom: arenaY, yTop: arenaY + 6.5, z: arenaCz, radius: 2.2, liftSpeed: 11.4 });

  // 4 Cristais Aéreos altos (Enzo voa para ativar os 4!)
  const crystalGeo = new THREE.OctahedronGeometry(0.62, 0);
  const ringGeo = new THREE.TorusGeometry(1.1, 0.1, 6, 16);
  const crystalCoords = [
    { x: -7.5, y: arenaY + 4.3, z: arenaCz - 6.5 },
    { x: 7.5, y: arenaY + 4.3, z: arenaCz - 6.5 },
    { x: -7.5, y: arenaY + 4.3, z: arenaCz + 6.5 },
    { x: 7.5, y: arenaY + 4.3, z: arenaCz + 6.5 }
  ];
  crystalCoords.forEach((cc) => {
    const holder = new THREE.Group();
    holder.position.set(cc.x, cc.y, cc.z);

    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x5ef2ff,
      emissive: 0x1680b8,
      emissiveIntensity: 0.95,
      flatShading: true
    });
    const orb = new THREE.Mesh(crystalGeo, orbMat);
    holder.add(orb);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffe04a,
      transparent: true,
      opacity: 0.85
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    holder.add(ring);

    builder.worldGroup.add(holder);
    builder.airCrystals.push({
      mesh: holder,
      orb,
      orbMat,
      ring,
      ringMat,
      x: cc.x,
      y: cc.y,
      z: cc.z,
      activated: false
    });
  });

  // 9 Coroas Jurássicas (4 na subida + 5 ao redor da arena do trono)
  builder.collectibleAnchors = [
    { x: 0.0, y: 3.4, z: -5.8, kind: 'goal' },
    { x: -1.8, y: 6.4, z: -12.0, kind: 'goal' },
    { x: 1.8, y: 6.4, z: -12.0, kind: 'goal' },
    { x: 0.0, y: 9.8, z: -24.5, kind: 'goal' }
  ];
  for (let i = 0; i < 5; i++) {
    const ang = ((i * 72 + 18) * Math.PI) / 180;
    const dist = 10.6;
    builder.collectibleAnchors.push({
      x: arenaCx + Math.cos(ang) * dist,
      y: arenaY + 1.0,
      z: arenaCz + Math.sin(ang) * dist,
      kind: 'goal'
    });
  }

  builder.clubAnchors = [
    { x: -4.8, y: arenaY + 0.95, z: arenaCz + 9.2 },
    { x: 4.8, y: arenaY + 0.95, z: arenaCz - 8.5 }
  ];
  builder.challengeAnchors = [
    { x: 0.0, y: arenaY + 0.05, z: arenaCz + 11.2, type: 'stars', reward: 'shield' }
  ];
  builder.dinoAnchors = [
    {
      isGuide: true,
      species: 'brachiosaurus',
      name: 'Guardião Celeste',
      icon: '👑',
      x: -3.2,
      y: 0.0,
      z: -1.2,
      yaw: 0.7,
      message: 'Subam pelas correntes de ar! Lá no topo, Enzo ativa os 4 Cristais no céu e Levi quebra o escudo com a Clava!'
    }
  ];
}
