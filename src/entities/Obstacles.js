import * as THREE from 'three';

const BOULDER_POOL_SIZE = 16;
const FIREBALL_POOL_SIZE = 12;
const PTERO_POOL_SIZE = 7;
const SPIKELOG_POOL_SIZE = 6;
const TOTEM_POOL_SIZE = 4;
const DEBRIS_POOL_SIZE = 32;
const FALLING_HAZARD_POOL_SIZE = 6;
const WIND_STREAK_POOL_SIZE = 16;
const SHOCKWAVE_POOL_SIZE = 3;

/**
 * Gerenciador de obstáculos com Object Pooling para 60 FPS estáveis:
 * - Pedras rolantes e bolas de magma em 3 modos: trilha, zigue-zague (Fase 3) e radial na Arena (Fase 6)
 * - Ondas de choque expansivas no chão da Arena Circular (Fase 6)
 * - Pterodáctilos patrulheiros e troncos com espinhos
 * - Estalactites de gelo (Fase 5) e meteoros na cratera (Fase 6)
 * - Rajadas visuais de vento (Fase 4) e estilhaços de destruição
 */
export class Obstacles {
  constructor(scene, soundFX) {
    this.scene = scene;
    this.soundFX = soundFX;

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.boulders = [];
    this.fireballs = [];
    this.pteros = [];
    this.spikeLogs = [];
    this.totems = [];
    this.debris = [];
    this.fallingHazards = [];
    this.windStreaks = [];
    this.shockwaves = [];

    this.hazardSpawnTimer = 1.8;

    this._initPools();
  }

  _initPools() {
    const boulderGeo = new THREE.DodecahedronGeometry(0.62, 0);
    const chipGeo = new THREE.DodecahedronGeometry(0.3, 0);
    const boulderMat = new THREE.MeshStandardMaterial({
      color: 0x7c7166,
      roughness: 0.92,
      flatShading: true
    });
    const boulderLightMat = new THREE.MeshStandardMaterial({
      color: 0x998c7f,
      roughness: 0.88,
      flatShading: true
    });

    for (let i = 0; i < BOULDER_POOL_SIZE; i++) {
      const holder = new THREE.Group();
      const core = new THREE.Mesh(boulderGeo, boulderMat);
      core.castShadow = true;
      holder.add(core);

      const chip1 = new THREE.Mesh(chipGeo, boulderLightMat);
      chip1.position.set(0.38, 0.24, 0.18);
      holder.add(chip1);

      const chip2 = new THREE.Mesh(chipGeo, boulderMat);
      chip2.position.set(-0.36, -0.2, -0.22);
      holder.add(chip2);

      holder.visible = false;
      this.group.add(holder);

      this.boulders.push({
        active: false,
        mode: 'trail',
        mesh: holder,
        radius: 0.65,
        speed: 11,
        laneNorm: 0,
        vx: 0,
        vz: 0,
        wpIndex: 0,
        wpT: 0,
        x: 0,
        y: 0,
        z: 0,
        age: 0
      });
    }

    const fireCoreGeo = new THREE.IcosahedronGeometry(0.6, 0);
    const crustGeo = new THREE.DodecahedronGeometry(0.32, 0);
    const fireCoreMat = new THREE.MeshStandardMaterial({
      color: 0xff6a00,
      emissive: 0xff3b00,
      emissiveIntensity: 1.65,
      flatShading: true
    });
    const crustMat = new THREE.MeshStandardMaterial({
      color: 0x3b201b,
      roughness: 0.9,
      flatShading: true
    });
    const fireHaloGeo = new THREE.IcosahedronGeometry(0.8, 0);
    const fireHaloMat = new THREE.MeshBasicMaterial({
      color: 0xffcf2e,
      transparent: true,
      opacity: 0.38
    });

    for (let i = 0; i < FIREBALL_POOL_SIZE; i++) {
      const holder = new THREE.Group();
      const core = new THREE.Mesh(fireCoreGeo, fireCoreMat);
      core.castShadow = true;
      holder.add(core);

      const c1 = new THREE.Mesh(crustGeo, crustMat);
      c1.position.set(0.34, 0.26, 0.18);
      holder.add(c1);

      const c2 = new THREE.Mesh(crustGeo, crustMat);
      c2.position.set(-0.32, -0.24, -0.2);
      holder.add(c2);

      const halo = new THREE.Mesh(fireHaloGeo, fireHaloMat);
      holder.add(halo);

      holder.visible = false;
      this.group.add(holder);

      this.fireballs.push({
        active: false,
        mode: 'trail',
        mesh: holder,
        halo,
        radius: 0.65,
        speed: 12,
        laneNorm: 0,
        vx: 0,
        vz: 0,
        wpIndex: 0,
        wpT: 0,
        x: 0,
        y: 0,
        z: 0,
        age: 0
      });
    }

    this._flyerMats = {
      pteroBody: new THREE.MeshStandardMaterial({ color: 0x7b47c9, flatShading: true }),
      pteroWing: new THREE.MeshStandardMaterial({
        color: 0x9b6ae0,
        side: THREE.DoubleSide,
        flatShading: true
      }),
      pteroBeak: new THREE.MeshStandardMaterial({ color: 0xffbe3b, flatShading: true }),
      batBody: new THREE.MeshStandardMaterial({
        color: 0x2f1d59,
        emissive: 0x1a0d38,
        emissiveIntensity: 0.6,
        flatShading: true
      }),
      batWing: new THREE.MeshStandardMaterial({
        color: 0x5c2ecc,
        emissive: 0x2a0f70,
        emissiveIntensity: 0.55,
        side: THREE.DoubleSide,
        flatShading: true
      }),
      batBeak: new THREE.MeshStandardMaterial({
        color: 0x5ef2ff,
        emissive: 0x1cd4ff,
        emissiveIntensity: 0.9,
        flatShading: true
      })
    };

    for (let i = 0; i < PTERO_POOL_SIZE; i++) {
      const holder = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 1.05), this._flyerMats.pteroBody);
      body.castShadow = true;
      holder.add(body);

      const head = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.72, 4), this._flyerMats.pteroBeak);
      head.rotation.x = Math.PI / 2;
      head.position.set(0, 0.12, 0.75);
      holder.add(head);

      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 4), this._flyerMats.pteroBody);
      crest.rotation.x = -Math.PI / 3;
      crest.position.set(0, 0.28, 0.28);
      holder.add(crest);

      const leftWingPivot = new THREE.Group();
      leftWingPivot.position.set(-0.22, 0.08, 0.05);
      const leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.58), this._flyerMats.pteroWing);
      leftWing.position.x = -0.58;
      leftWingPivot.add(leftWing);
      holder.add(leftWingPivot);

      const rightWingPivot = new THREE.Group();
      rightWingPivot.position.set(0.22, 0.08, 0.05);
      const rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.58), this._flyerMats.pteroWing);
      rightWing.position.x = 0.58;
      rightWingPivot.add(rightWing);
      holder.add(rightWingPivot);

      holder.visible = false;
      this.group.add(holder);

      this.pteros.push({
        active: false,
        variant: 'ptero',
        mesh: holder,
        body,
        head,
        crest,
        leftWing,
        rightWing,
        leftWingPivot,
        rightWingPivot,
        z: 0,
        baseY: 0,
        centerX: 0,
        sweep: 2.2,
        speed: 2.1,
        phase: 0,
        x: 0,
        y: 0
      });
    }

    // Pool de Totens Giratórios das Ruínas Antigas (Fase 9)
    const totemBaseMat = new THREE.MeshStandardMaterial({ color: 0xc29b57, flatShading: true });
    const totemBeamMat = new THREE.MeshStandardMaterial({
      color: 0xffd24a,
      emissive: 0xa66400,
      emissiveIntensity: 0.65,
      flatShading: true
    });
    const totemGemMat = new THREE.MeshStandardMaterial({
      color: 0xd46eff,
      emissive: 0x7a1fd4,
      emissiveIntensity: 0.9,
      flatShading: true
    });
    for (let i = 0; i < TOTEM_POOL_SIZE; i++) {
      const holder = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1.5, 7), totemBaseMat);
      post.position.y = 0.75;
      post.castShadow = true;
      holder.add(post);

      const spinner = new THREE.Group();
      spinner.position.y = 0.92;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.28, 0.28), totemBeamMat);
      beam.castShadow = true;
      spinner.add(beam);

      [-2.25, 2.25].forEach((bx) => {
        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), totemGemMat);
        orb.position.x = bx;
        spinner.add(orb);
      });
      holder.add(spinner);

      holder.visible = false;
      this.group.add(holder);

      this.totems.push({
        active: false,
        mesh: holder,
        spinner,
        x: 0,
        y: 0,
        z: 0,
        halfArm: 2.35,
        rotSpeed: 1.7,
        angle: 0
      });
    }

    const logMat = new THREE.MeshStandardMaterial({ color: 0x6b4122, flatShading: true });
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0xd9b382, flatShading: true });
    const logGeo = new THREE.CylinderGeometry(0.32, 0.34, 1.95, 7);
    const spikeGeo = new THREE.ConeGeometry(0.12, 0.48, 4);

    for (let i = 0; i < SPIKELOG_POOL_SIZE; i++) {
      const holder = new THREE.Group();
      const log = new THREE.Mesh(logGeo, logMat);
      log.rotation.z = Math.PI / 2;
      log.position.y = 0.3;
      log.castShadow = true;
      holder.add(log);

      for (let s = -2; s <= 2; s++) {
        const sp = new THREE.Mesh(spikeGeo, spikeMat);
        sp.position.set(s * 0.36, 0.68, 0);
        sp.rotation.x = s % 2 === 0 ? 0.16 : -0.16;
        holder.add(sp);
      }

      holder.visible = false;
      this.group.add(holder);

      this.spikeLogs.push({
        active: false,
        mesh: holder,
        x: 0,
        y: 0,
        z: 0,
        halfLen: 0.96
      });
    }

    // Pool de estalactites e meteoros
    const icicleGeo = new THREE.ConeGeometry(0.55, 2.2, 6);
    const icicleMat = new THREE.MeshStandardMaterial({
      color: 0x9cf0ff,
      emissive: 0x2a88ad,
      emissiveIntensity: 0.55,
      flatShading: true
    });
    const meteorGeo = new THREE.DodecahedronGeometry(0.75, 0);
    const meteorMat = new THREE.MeshStandardMaterial({
      color: 0xff5a00,
      emissive: 0xff2a00,
      emissiveIntensity: 1.5,
      flatShading: true
    });
    const warnRingGeo = new THREE.RingGeometry(0.72, 1.05, 16);

    for (let i = 0; i < FALLING_HAZARD_POOL_SIZE; i++) {
      const icicleMesh = new THREE.Mesh(icicleGeo, icicleMat);
      icicleMesh.rotation.x = Math.PI;
      icicleMesh.castShadow = true;
      icicleMesh.visible = false;
      this.group.add(icicleMesh);

      const meteorMesh = new THREE.Mesh(meteorGeo, meteorMat);
      meteorMesh.castShadow = true;
      meteorMesh.visible = false;
      this.group.add(meteorMesh);

      const warnMat = new THREE.MeshBasicMaterial({
        color: 0xff4238,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
      });
      const warnRing = new THREE.Mesh(warnRingGeo, warnMat);
      warnRing.rotation.x = -Math.PI / 2;
      warnRing.visible = false;
      this.group.add(warnRing);

      this.fallingHazards.push({
        active: false,
        kind: 'stalactite',
        icicleMesh,
        meteorMesh,
        warnRing,
        tx: 0,
        ty: 0,
        tz: 0,
        x: 0,
        y: 0,
        z: 0,
        warnTimer: 0
      });
    }

    // Ondas de choque circulares da Arena do Rei T-Rex (Fase 6)
    const shockGeo = new THREE.RingGeometry(0.86, 1.14, 28);
    for (let i = 0; i < SHOCKWAVE_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xff6b1f,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(shockGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      this.group.add(mesh);
      this.shockwaves.push({
        active: false,
        mesh,
        cx: 0,
        cz: -30,
        y: 4.1,
        radius: 2.0,
        maxRadius: 14.5,
        speed: 8.6,
        hitPlayer: false
      });
    }

    // Vento visual (Fase 4)
    const streakGeo = new THREE.BoxGeometry(2.6, 0.055, 0.055);
    const streakMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55
    });
    for (let i = 0; i < WIND_STREAK_POOL_SIZE; i++) {
      const mesh = new THREE.Mesh(streakGeo, streakMat);
      mesh.visible = false;
      this.group.add(mesh);
      this.windStreaks.push({
        mesh,
        offsetZ: (Math.random() * 2 - 1) * 14,
        offsetY: 0.6 + Math.random() * 2.5,
        x: (Math.random() * 2 - 1) * 5,
        speed: 14 + Math.random() * 8
      });
    }

    // Estilhaços
    const debrisGeo = new THREE.TetrahedronGeometry(0.22, 0);
    for (let i = 0; i < DEBRIS_POOL_SIZE; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0x8f857a, flatShading: true });
      const mesh = new THREE.Mesh(debrisGeo, mat);
      mesh.visible = false;
      this.group.add(mesh);
      this.debris.push({
        active: false,
        mesh,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0
      });
    }
  }

  reset(levelBuilder) {
    this.boulders.forEach((b) => {
      b.active = false;
      b.mesh.visible = false;
    });
    this.fireballs.forEach((f) => {
      f.active = false;
      f.mesh.visible = false;
    });
    this.pteros.forEach((p) => {
      p.active = false;
      p.mesh.visible = false;
    });
    this.totems.forEach((t) => {
      t.active = false;
      t.mesh.visible = false;
    });
    this.spikeLogs.forEach((l) => {
      l.active = false;
      l.mesh.visible = false;
    });
    this.fallingHazards.forEach((h) => {
      h.active = false;
      h.icicleMesh.visible = false;
      h.meteorMesh.visible = false;
      h.warnRing.visible = false;
    });
    this.shockwaves.forEach((s) => {
      s.active = false;
      s.mesh.visible = false;
    });
    this.windStreaks.forEach((w) => {
      w.mesh.visible = false;
    });
    this.debris.forEach((d) => {
      d.active = false;
      d.mesh.visible = false;
    });

    this.hazardSpawnTimer = 1.8;

    const logSpecs = levelBuilder.spikeLogSpecs || [];
    for (let i = 0; i < Math.min(this.spikeLogs.length, logSpecs.length); i++) {
      const log = this.spikeLogs[i];
      const spec = logSpecs[i];
      log.active = true;
      log.x = spec.x;
      log.y = spec.y;
      log.z = spec.z;
      log.halfLen = spec.halfLen ?? 0.96;
      log.mesh.position.set(log.x, log.y, log.z);
      log.mesh.visible = true;
    }

    const pteroSpecs = levelBuilder.pteroSpecs || [];
    for (let i = 0; i < Math.min(this.pteros.length, pteroSpecs.length); i++) {
      const p = this.pteros[i];
      const spec = pteroSpecs[i];
      p.active = true;
      p.variant = spec.variant || 'ptero';
      const isBat = p.variant === 'bat';
      p.body.material = isBat ? this._flyerMats.batBody : this._flyerMats.pteroBody;
      p.crest.material = isBat ? this._flyerMats.batBody : this._flyerMats.pteroBody;
      p.head.material = isBat ? this._flyerMats.batBeak : this._flyerMats.pteroBeak;
      p.leftWing.material = isBat ? this._flyerMats.batWing : this._flyerMats.pteroWing;
      p.rightWing.material = isBat ? this._flyerMats.batWing : this._flyerMats.pteroWing;
      p.z = spec.z;
      p.centerX = spec.centerX ?? 0;
      p.baseY = spec.y;
      p.sweep = spec.sweep ?? 3.6;
      p.speed = spec.speed ?? 1.85;
      p.phase = i * 1.9;
      p.x = p.centerX;
      p.y = p.baseY;
      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.visible = true;
    }

    const totemSpecs = levelBuilder.totemSpecs || [];
    for (let i = 0; i < Math.min(this.totems.length, totemSpecs.length); i++) {
      const t = this.totems[i];
      const spec = totemSpecs[i];
      t.active = true;
      t.x = spec.x;
      t.y = spec.y;
      t.z = spec.z;
      t.rotSpeed = spec.rotSpeed ?? 1.7;
      t.angle = i * 1.1;
      t.mesh.position.set(t.x, t.y, t.z);
      t.spinner.rotation.y = t.angle;
      t.mesh.visible = true;
    }
  }

  clearActiveAttacks() {
    this.boulders.forEach((b) => {
      b.active = false;
      b.mesh.visible = false;
    });
    this.fireballs.forEach((f) => {
      f.active = false;
      f.mesh.visible = false;
    });
    this.fallingHazards.forEach((h) => {
      h.active = false;
      h.icicleMesh.visible = false;
      h.meteorMesh.visible = false;
      h.warnRing.visible = false;
    });
    this.shockwaves.forEach((s) => {
      s.active = false;
      s.mesh.visible = false;
    });
  }

  spawnShockwave(arenaConfig) {
    if (!arenaConfig) return;
    const slot = this.shockwaves.find((s) => !s.active);
    if (!slot) return;
    slot.active = true;
    slot.cx = arenaConfig.cx;
    slot.cz = arenaConfig.cz;
    slot.y = arenaConfig.y + 0.14;
    slot.radius = 2.1;
    slot.maxRadius = arenaConfig.radius + 0.3;
    slot.speed = 8.4;
    slot.hitPlayer = false;
    slot.mesh.position.set(slot.cx, slot.y, slot.cz);
    slot.mesh.scale.setScalar(slot.radius);
    slot.mesh.material.opacity = 0.9;
    slot.mesh.visible = true;
  }

  spawnProjectile({ isFireball, speed, playerPos, levelBuilder }) {
    const mode = levelBuilder.config.projectileMode;
    if (mode === 'none') return;

    const pool = isFireball ? this.fireballs : this.boulders;
    const item = pool.find((entry) => !entry.active);
    if (!item) return;

    item.active = true;
    item.mode = mode;
    item.age = 0;

    if (mode === 'zigzag') {
      const wps = levelBuilder.zigzagWaypoints;
      if (!wps || wps.length < 2) {
        item.active = false;
        return;
      }
      item.wpIndex = 0;
      item.wpT = 0;
      item.speed = speed * (isFireball ? 1.12 : 1.0);
      item.x = wps[0].x;
      item.y = wps[0].y + item.radius;
      item.z = wps[0].z;
    } else if (mode === 'arena' && levelBuilder.arenaConfig) {
      const arena = levelBuilder.arenaConfig;
      const dx = (playerPos?.x ?? 0) - arena.cx;
      const dz = (playerPos?.z ?? arena.cz + 6) - arena.cz;
      const len = Math.max(0.1, Math.hypot(dx, dz));
      const spread = (Math.random() - 0.5) * 0.32;
      const baseAng = Math.atan2(dz, dx) + spread;
      item.speed = speed * (isFireball ? 1.08 : 0.95);
      item.vx = Math.cos(baseAng) * item.speed;
      item.vz = Math.sin(baseAng) * item.speed;
      item.x = arena.cx + (dx / len) * 2.1;
      item.z = arena.cz + (dz / len) * 2.1;
      item.y = arena.y + item.radius;
    } else {
      const startZ = -68.0;
      const cx = levelBuilder.getPathCenterX(startZ);
      const hw = levelBuilder.getPathHalfWidth(startZ);
      const px = playerPos?.x ?? 0;
      const playerLaneNorm = Math.max(-0.85, Math.min(0.85, (px - cx) / Math.max(1.5, hw)));
      const laneNorm = Math.random() < 0.45 ? playerLaneNorm : (Math.random() * 2 - 1) * 0.78;
      item.z = startZ;
      item.laneNorm = laneNorm;
      item.speed = speed * (isFireball ? 1.1 : 1.0) * (0.94 + Math.random() * 0.14);
      item.x = cx + laneNorm * Math.max(0.5, hw - 0.7);
      item.y = levelBuilder.getContinuousPathY(startZ) + item.radius;
    }

    item.mesh.position.set(item.x, item.y, item.z);
    item.mesh.visible = true;
  }

  _spawnFallingHazard(kind, playerPos, levelBuilder) {
    const slot = this.fallingHazards.find((h) => !h.active);
    if (!slot) return;

    let tx, ty, tz;
    if (levelBuilder.arenaConfig) {
      const arena = levelBuilder.arenaConfig;
      const ang = Math.atan2(playerPos.z - arena.cz, playerPos.x - arena.cx) + (Math.random() - 0.5) * 1.4;
      const rad = 4.0 + Math.random() * (arena.radius - 5.2);
      tx = arena.cx + Math.cos(ang) * rad;
      tz = arena.cz + Math.sin(ang) * rad;
      ty = arena.y;
    } else {
      const ahead = 4 + Math.random() * 11;
      tz = Math.max(-72.0, Math.min(-6.0, playerPos.z - ahead));
      tx = levelBuilder.getBranchTargetX(tz, Math.random() * 2 - 1);
      ty = levelBuilder.getContinuousPathY(tz);
    }

    slot.active = true;
    slot.kind = kind;
    slot.tx = tx;
    slot.ty = ty;
    slot.tz = tz;
    slot.warnTimer = kind === 'stalactite' ? 1.25 : 1.15;

    slot.x = kind === 'meteor' ? tx + (Math.random() - 0.5) * 4.5 : tx;
    slot.y = ty + 14.5;
    slot.z = kind === 'meteor' ? tz - 3.5 : tz;

    slot.warnRing.position.set(tx, ty + 0.08, tz);
    slot.warnRing.material.color.setHex(kind === 'stalactite' ? 0x5ce6ff : 0xff451f);
    slot.warnRing.visible = true;

    slot.icicleMesh.visible = kind === 'stalactite';
    slot.meteorMesh.visible = kind === 'meteor';
    const activeMesh = kind === 'stalactite' ? slot.icicleMesh : slot.meteorMesh;
    activeMesh.position.set(slot.x, slot.y, slot.z);
  }

  _spawnDebris(x, y, z, colorHex = 0x8f857a) {
    let spawned = 0;
    for (let i = 0; i < this.debris.length && spawned < 9; i++) {
      const d = this.debris[i];
      if (d.active) continue;
      d.active = true;
      d.life = 0.55;
      d.mesh.material.color.setHex(colorHex);
      d.mesh.position.set(x, y, z);
      d.mesh.scale.setScalar(1);
      d.mesh.visible = true;

      const angle = (spawned / 9) * Math.PI * 2 + Math.random() * 0.4;
      const horiz = 3.2 + Math.random() * 3.2;
      d.vx = Math.cos(angle) * horiz;
      d.vy = 4.2 + Math.random() * 3.5;
      d.vz = Math.sin(angle) * horiz;
      spawned++;
    }
  }

  update(dt, elapsed, levelBuilder, playerPos, windForceX = 0, bossDefeated = false, onImpactShake = null) {
    this._updateRollingPool(this.boulders, dt, levelBuilder, false, playerPos);
    this._updateRollingPool(this.fireballs, dt, levelBuilder, true, playerPos);

    for (let i = 0; i < this.pteros.length; i++) {
      const p = this.pteros[i];
      if (!p.active) continue;

      const prevX = p.x;
      const angle = elapsed * p.speed + p.phase;
      p.x = p.centerX + Math.sin(angle) * p.sweep;
      p.y = p.baseY + Math.cos(angle * 2) * 0.25;
      p.mesh.position.set(p.x, p.y, p.z);

      const vx = p.x - prevX;
      p.mesh.rotation.y = vx >= 0 ? Math.PI / 2 : -Math.PI / 2;

      const flap = Math.sin(elapsed * (p.variant === 'bat' ? 16 : 12) + p.phase) * 0.65;
      p.leftWingPivot.rotation.z = flap;
      p.rightWingPivot.rotation.z = -flap;
    }

    // Totens giratórios das Ruínas Antigas (Fase 9)
    for (let i = 0; i < this.totems.length; i++) {
      const t = this.totems[i];
      if (!t.active) continue;
      t.angle += t.rotSpeed * dt;
      t.spinner.rotation.y = t.angle;
    }

    // Ondas de choque circulares (Fase 6)
    for (let i = 0; i < this.shockwaves.length; i++) {
      const s = this.shockwaves[i];
      if (!s.active) continue;
      s.radius += s.speed * dt;
      if (s.radius >= s.maxRadius) {
        s.active = false;
        s.mesh.visible = false;
        continue;
      }
      s.mesh.scale.setScalar(s.radius);
      const ratio = (s.radius - 2.0) / Math.max(1, s.maxRadius - 2.0);
      s.mesh.material.opacity = (1 - ratio * 0.75) * 0.9;
    }

    // Estalactites (Fase 5) e Meteoros (Fase 6)
    const cfg = levelBuilder.config;
    if ((cfg.hasStalactites || (cfg.hasMeteors && !bossDefeated)) && playerPos) {
      this.hazardSpawnTimer -= dt;
      if (this.hazardSpawnTimer <= 0) {
        this._spawnFallingHazard(cfg.hasStalactites ? 'stalactite' : 'meteor', playerPos, levelBuilder);
        this.hazardSpawnTimer = cfg.hasMeteors ? 1.8 : 1.9;
      }
    }

    for (let i = 0; i < this.fallingHazards.length; i++) {
      const h = this.fallingHazards[i];
      if (!h.active) continue;

      const mesh = h.kind === 'stalactite' ? h.icicleMesh : h.meteorMesh;
      const ringScale = 0.8 + Math.abs(Math.sin(elapsed * 11)) * 0.35;
      h.warnRing.scale.setScalar(ringScale);

      if (h.warnTimer > 0) {
        h.warnTimer -= dt;
        mesh.position.x = h.x + Math.sin(elapsed * 45) * 0.08;
      } else {
        const speedY = 26.0;
        h.y -= speedY * dt;
        if (h.kind === 'meteor') {
          h.x += (h.tx - h.x) * Math.min(1, dt * 4.5);
          h.z += (h.tz - h.z) * Math.min(1, dt * 4.5);
          mesh.rotation.x += dt * 7;
          mesh.rotation.z += dt * 5;
        }
        mesh.position.set(h.x, h.y, h.z);

        if (h.y <= h.ty + 0.35) {
          h.active = false;
          h.icicleMesh.visible = false;
          h.meteorMesh.visible = false;
          h.warnRing.visible = false;
          this._spawnDebris(h.tx, h.ty + 0.4, h.tz, h.kind === 'stalactite' ? 0x99f0ff : 0xff6200);
          this.soundFX.playHazardImpact();
          onImpactShake?.(0.18, h.tx, h.ty, h.tz);
        }
      }
    }

    // Vento visual (Fase 4)
    const showWind = Math.abs(windForceX) > 0.25 && playerPos;
    for (let i = 0; i < this.windStreaks.length; i++) {
      const w = this.windStreaks[i];
      w.mesh.visible = Boolean(showWind);
      if (!showWind) continue;
      const dir = windForceX > 0 ? 1 : -1;
      w.x += dir * w.speed * dt;
      if (w.x > 6.5) w.x = -6.5;
      if (w.x < -6.5) w.x = 6.5;
      const wz = playerPos.z - 4 + w.offsetZ * 0.5;
      w.mesh.position.set(w.x, levelBuilder.getContinuousPathY(wz) + w.offsetY, wz);
    }

    // Estilhaços
    for (let i = 0; i < this.debris.length; i++) {
      const d = this.debris[i];
      if (!d.active) continue;
      d.life -= dt;
      if (d.life <= 0) {
        d.active = false;
        d.mesh.visible = false;
        continue;
      }
      d.vy -= 18 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
      d.mesh.rotation.x += 8 * dt;
      d.mesh.rotation.y += 6 * dt;
      d.mesh.scale.setScalar(Math.max(0.1, d.life / 0.55));
    }
  }

  _updateRollingPool(pool, dt, levelBuilder, isFireball, playerPos) {
    for (let i = 0; i < pool.length; i++) {
      const item = pool[i];
      if (!item.active) continue;
      item.age += dt;

      if (item.mode === 'zigzag') {
        const wps = levelBuilder.zigzagWaypoints;
        if (!wps || item.wpIndex >= wps.length - 1) {
          item.active = false;
          item.mesh.visible = false;
          continue;
        }
        const a = wps[item.wpIndex];
        const b = wps[item.wpIndex + 1];
        const segLen = Math.max(0.5, Math.hypot(b.x - a.x, b.z - a.z));
        item.wpT += (item.speed * dt) / segLen;
        while (item.wpT >= 1.0 && item.wpIndex < wps.length - 2) {
          item.wpT -= 1.0;
          item.wpIndex++;
        }
        if (item.wpIndex >= wps.length - 1 || (item.wpIndex === wps.length - 2 && item.wpT >= 1.0)) {
          item.active = false;
          item.mesh.visible = false;
          continue;
        }
        const curA = wps[item.wpIndex];
        const curB = wps[item.wpIndex + 1];
        item.x = THREE.MathUtils.lerp(curA.x, curB.x, item.wpT);
        item.z = THREE.MathUtils.lerp(curA.z, curB.z, item.wpT);
        item.y = THREE.MathUtils.lerp(curA.y, curB.y, item.wpT) + item.radius;
      } else if (item.mode === 'arena' && levelBuilder.arenaConfig) {
        const arena = levelBuilder.arenaConfig;
        item.x += item.vx * dt;
        item.z += item.vz * dt;
        if (Math.hypot(item.x - arena.cx, item.z - arena.cz) > arena.radius + 0.5) {
          item.active = false;
          item.mesh.visible = false;
          continue;
        }
        item.y = arena.y + item.radius;
      } else {
        item.z += item.speed * dt;
        if (item.z > 4.5) {
          item.active = false;
          item.mesh.visible = false;
          continue;
        }
        item.x = levelBuilder.getBranchTargetX(item.z, item.laneNorm);
        item.y = levelBuilder.getContinuousPathY(item.z) + item.radius;
      }

      if (isFireball) {
        item.y += Math.abs(Math.sin(item.age * 5.2)) * 0.78;
        item.halo.scale.setScalar(1 + Math.sin(item.age * 15) * 0.16);
      }

      item.mesh.position.set(item.x, item.y, item.z);
      item.mesh.rotation.x += (item.speed * dt) / item.radius;
      item.mesh.rotation.z += dt * (isFireball ? 3.5 : 1.4);

      if (playerPos && Math.hypot(playerPos.x - item.x, playerPos.z - item.z) < 6.5) {
        this.soundFX.playBoulderRoll();
      }
    }
  }

  checkInteractions(player, onSmash, onHit) {
    const px = player.position.x;
    const py = player.position.y;
    const pz = player.position.z;
    const hasClub = player.isClubActive();
    const isSwinging = player.isClubSwinging();

    const checkRollingList = (list, isFireball) => {
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (!item.active) continue;

        const horiz = Math.hypot(px - item.x, pz - item.z);
        if (hasClub) {
          const smashRange = isSwinging ? 2.4 : 1.42;
          if (horiz < smashRange && Math.abs(py + 0.75 - item.y) < 1.9) {
            if (!isSwinging) player.triggerClubSwing();
            item.active = false;
            item.mesh.visible = false;
            this._spawnDebris(item.x, item.y, item.z, isFireball ? 0xff7b00 : 0x8f857a);
            this.soundFX.playRockSmash();
            onSmash?.(isFireball);
            continue;
          }
        }

        const hitRadius = player.radius + item.radius * 0.74;
        const overlapsY = py < item.y + item.radius * 0.78 && py + 1.4 > item.y - item.radius * 0.7;
        if (horiz < hitRadius && overlapsY) {
          item.active = false;
          item.mesh.visible = false;
          this._spawnDebris(item.x, item.y, item.z, isFireball ? 0xff7b00 : 0x8f857a);
          onHit?.();
          return;
        }
      }
    };

    checkRollingList(this.boulders, false);
    checkRollingList(this.fireballs, true);

    // Ondas de choque da Arena Circular (pule ou voe por cima!)
    for (let i = 0; i < this.shockwaves.length; i++) {
      const s = this.shockwaves[i];
      if (!s.active || s.hitPlayer) continue;
      const dist = Math.hypot(px - s.cx, pz - s.cz);
      if (Math.abs(dist - s.radius) < 0.78 && py < s.y + 0.85) {
        s.hitPlayer = true;
        onHit?.();
        return;
      }
    }

    // Estalactites e Meteoros
    for (let i = 0; i < this.fallingHazards.length; i++) {
      const h = this.fallingHazards[i];
      if (!h.active || h.warnTimer > 0) continue;

      const horiz = Math.hypot(px - h.x, pz - h.z);
      const vertDist = Math.abs(py + 0.85 - h.y);
      if (hasClub && horiz < (isSwinging ? 2.4 : 1.5) && vertDist < 2.2) {
        if (!isSwinging) player.triggerClubSwing();
        h.active = false;
        h.icicleMesh.visible = false;
        h.meteorMesh.visible = false;
        h.warnRing.visible = false;
        this._spawnDebris(h.x, h.y, h.z, h.kind === 'stalactite' ? 0x99f0ff : 0xff6200);
        this.soundFX.playRockSmash();
        onSmash?.(h.kind === 'meteor');
        continue;
      }

      if (horiz < 1.1 && py < h.y + 0.9 && py + 1.5 > h.y - 1.1) {
        h.active = false;
        h.icicleMesh.visible = false;
        h.meteorMesh.visible = false;
        h.warnRing.visible = false;
        this._spawnDebris(h.x, h.y, h.z, h.kind === 'stalactite' ? 0x99f0ff : 0xff6200);
        onHit?.();
        return;
      }
    }

    // Pterodáctilos
    for (let i = 0; i < this.pteros.length; i++) {
      const p = this.pteros[i];
      if (!p.active) continue;

      const dx = px - p.x;
      const dz = pz - p.z;
      const horiz = Math.hypot(dx, dz);
      const vertDist = Math.abs(py + 0.85 - p.y);

      if (hasClub && horiz < (isSwinging ? 2.2 : 1.35) && vertDist < 1.6) {
        if (!isSwinging) player.triggerClubSwing();
        p.active = false;
        p.mesh.visible = false;
        this._spawnDebris(p.x, p.y, p.z, 0x9b6ae0);
        this.soundFX.playRockSmash();
        onSmash?.(false);
        continue;
      }

      if (Math.abs(dx) < 0.95 && Math.abs(dz) < 0.68 && py < p.y + 0.45 && py + 1.45 > p.y - 0.45) {
        onHit?.();
        return;
      }
    }

    // Troncos com espinhos
    for (let i = 0; i < this.spikeLogs.length; i++) {
      const l = this.spikeLogs[i];
      if (!l.active) continue;
      if (
        Math.abs(px - l.x) < l.halfLen + 0.28 &&
        Math.abs(pz - l.z) < 0.5 &&
        py < l.y + 0.75
      ) {
        onHit?.();
        return;
      }
    }

    // Totens giratórios antigos (Fase 9)
    for (let i = 0; i < this.totems.length; i++) {
      const t = this.totems[i];
      if (!t.active) continue;
      const dx = px - t.x;
      const dz = pz - t.z;
      const dirX = Math.cos(t.angle);
      const dirZ = -Math.sin(t.angle);
      const proj = dx * dirX + dz * dirZ;
      const perp = Math.abs(-dx * dirZ + dz * dirX);
      if (Math.abs(proj) <= t.halfArm && perp < 0.54 && py < t.y + 1.32 && py + 1.3 > t.y + 0.45) {
        if (clubActive) {
          t.active = false;
          t.mesh.visible = false;
          this._spawnShards(t.x, t.y + 1.0, t.z, 0xffd24a);
          onSmash?.(t.x, t.y + 1.0, t.z, 220);
        } else {
          onHit?.();
          return;
        }
      }
    }
  }
}
