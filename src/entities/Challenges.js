import * as THREE from 'three';

const TOTEM_POOL_SIZE = 2;
const ITEM_POOL_SIZE = 4;

/**
 * Desafios cronometrados opcionais espalhados pelas fases para Levi e Enzo
 * conquistarem vidas extras (+1 ❤️) e poderes especiais (Escudo, Super Velocidade/Pulo e Clava)!
 * Totalmente baseado em Object Pooling para 60 FPS no celular.
 */
export class Challenges {
  constructor(scene, soundFX) {
    this.scene = scene;
    this.soundFX = soundFX;

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.totems = [];
    this.items = [];
    this.activeChallenge = null;

    this._initPools();
  }

  _initPools() {
    // Pool de Totens de Desafio (anel roxo-dourado + estrela flutuante)
    const starGeo = new THREE.OctahedronGeometry(0.45, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffe44d,
      emissive: 0xd99b00,
      emissiveIntensity: 0.9,
      flatShading: true
    });
    const ringGeo = new THREE.RingGeometry(1.05, 1.38, 20);

    for (let i = 0; i < TOTEM_POOL_SIZE; i++) {
      const holder = new THREE.Group();
      const star = new THREE.Mesh(starGeo, starMat);
      star.position.y = 1.15;
      star.castShadow = true;
      holder.add(star);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xc84bff,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.06;
      holder.add(ring);

      holder.visible = false;
      this.group.add(holder);

      this.totems.push({
        active: false,
        completed: false,
        spec: null,
        mesh: holder,
        star,
        ringMat
      });
    }

    // Pool de itens de desafio (estrelas, anéis aéreos e cristais-alvo esmagáveis)
    const itemStarMat = new THREE.MeshStandardMaterial({
      color: 0xffe64d,
      emissive: 0xffaa00,
      emissiveIntensity: 1.0,
      flatShading: true
    });
    const itemRingGeo = new THREE.TorusGeometry(0.95, 0.14, 6, 16);
    const itemRingMat = new THREE.MeshStandardMaterial({
      color: 0x4ef5ff,
      emissive: 0x16b0db,
      emissiveIntensity: 0.95,
      flatShading: true
    });
    const targetGeo = new THREE.DodecahedronGeometry(0.65, 0);
    const targetMat = new THREE.MeshStandardMaterial({
      color: 0xff3b9d,
      emissive: 0xb50e63,
      emissiveIntensity: 0.85,
      flatShading: true
    });

    for (let i = 0; i < ITEM_POOL_SIZE; i++) {
      const holder = new THREE.Group();

      const starMesh = new THREE.Mesh(starGeo, itemStarMat);
      holder.add(starMesh);

      const ringMesh = new THREE.Mesh(itemRingGeo, itemRingMat);
      holder.add(ringMesh);

      const targetMesh = new THREE.Mesh(targetGeo, targetMat);
      holder.add(targetMesh);

      holder.visible = false;
      this.group.add(holder);

      this.items.push({
        active: false,
        kind: 'stars',
        mesh: holder,
        starMesh,
        ringMesh,
        targetMesh,
        x: 0,
        y: 0,
        z: 0,
        phase: i * 1.1
      });
    }
  }

  clear() {
    this.activeChallenge = null;
    for (let i = 0; i < this.totems.length; i++) {
      this.totems[i].active = false;
      this.totems[i].completed = false;
      this.totems[i].spec = null;
      this.totems[i].mesh.visible = false;
    }
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].active = false;
      this.items[i].mesh.visible = false;
    }
  }

  buildForLevel(levelBuilder) {
    this.clear();
    const specs = levelBuilder.challengeAnchors || [];
    for (let i = 0; i < Math.min(TOTEM_POOL_SIZE, specs.length); i++) {
      const t = this.totems[i];
      const spec = specs[i];
      t.active = true;
      t.completed = false;
      t.spec = spec;
      t.mesh.position.set(spec.x, spec.y, spec.z);
      t.mesh.visible = true;
    }
  }

  _startChallenge(totem, player, levelBuilder, callbacks) {
    const spec = totem.spec;
    totem.active = false;
    totem.mesh.visible = false;

    const type = spec.type; // 'stars' | 'rings' | 'targets'
    const offsets =
      type === 'stars'
        ? [
            { dx: -1.8, dy: 0.9, dz: -2.2 },
            { dx: 1.8, dy: 0.9, dz: -2.2 },
            { dx: -1.8, dy: 0.9, dz: 2.0 },
            { dx: 1.8, dy: 0.9, dz: 2.0 }
          ]
        : type === 'rings'
          ? [
              { dx: -1.8, dy: 2.6, dz: -1.8 },
              { dx: 0.0, dy: 3.4, dz: 0.0 },
              { dx: 1.8, dy: 2.6, dz: -1.8 }
            ]
          : [
              { dx: -2.1, dy: 0.8, dz: -2.0 },
              { dx: 2.1, dy: 0.8, dz: -2.0 },
              { dx: 0.0, dy: 0.8, dz: 2.2 }
            ];

    if (type === 'targets') {
      player.activateClub(12.0);
    }

    for (let i = 0; i < offsets.length; i++) {
      const item = this.items[i];
      const off = offsets[i];
      const ix = spec.x + off.dx;
      const iz = spec.z + off.dz;
      let iy = spec.y + off.dy;
      if (type !== 'rings') {
        const surf = levelBuilder.getSurfaceAt(ix, iz, spec.y + 1.5);
        if (surf.hasGround) {
          iy = surf.y + off.dy;
        }
      }

      item.active = true;
      item.kind = type;
      item.x = ix;
      item.y = iy;
      item.z = iz;
      item.starMesh.visible = type === 'stars';
      item.ringMesh.visible = type === 'rings';
      item.targetMesh.visible = type === 'targets';
      item.mesh.position.set(ix, iy, iz);
      item.mesh.visible = true;
    }

    this.activeChallenge = {
      totem,
      type,
      reward: spec.reward || 'shield', // 'shield' | 'super' | 'club'
      title:
        type === 'stars'
          ? 'ESTRELAS'
          : type === 'rings'
            ? 'ANÉIS AÉREOS'
            : 'ALVOS COM CLAVA',
      collected: 0,
      total: offsets.length,
      timeLeft: 12.0
    };

    this.soundFX?.playChallengeStart();
    callbacks?.onStart?.(this.activeChallenge);
  }

  update(dt, elapsed, player, levelBuilder, callbacks) {
    const px = player.position.x;
    const py = player.position.y;
    const pz = player.position.z;

    // 1. Animação e gatilho de Totens quando nenhum desafio está ativo
    for (let i = 0; i < this.totems.length; i++) {
      const t = this.totems[i];
      if (!t.active) continue;
      t.star.rotation.y += dt * 2.4;
      t.star.position.y = 1.15 + Math.sin(elapsed * 4.2 + i) * 0.16;
      t.ringMat.opacity = 0.55 + Math.sin(elapsed * 5.5 + i) * 0.3;

      if (!this.activeChallenge) {
        const dist = Math.hypot(px - t.spec.x, pz - t.spec.z);
        if (dist < 1.55 && Math.abs(py - t.spec.y) < 1.8) {
          this._startChallenge(t, player, levelBuilder, callbacks);
          break;
        }
      }
    }

    if (!this.activeChallenge) return;

    const ch = this.activeChallenge;
    ch.timeLeft -= dt;
    if (ch.timeLeft <= 0) {
      for (let i = 0; i < this.items.length; i++) {
        this.items[i].active = false;
        this.items[i].mesh.visible = false;
      }
      // Permite tentar de novo depois se falhou!
      ch.totem.active = true;
      ch.totem.mesh.visible = true;
      this.activeChallenge = null;
      callbacks?.onFail?.(ch);
      return;
    }

    // 2. Atualiza itens ativos do desafio
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (!item.active) continue;

      item.mesh.rotation.y += dt * (item.kind === 'rings' ? 1.8 : 2.8);
      item.mesh.position.y = item.y + Math.sin(elapsed * 4.0 + item.phase) * 0.14;

      const horiz = Math.hypot(px - item.x, pz - item.z);
      const vert = Math.abs(py + 0.8 - item.mesh.position.y);
      const canHit =
        item.kind === 'targets'
          ? player.isClubActive() && horiz < (player.isClubSwinging() ? 2.45 : 1.55) && vert < 2.1
          : horiz < 1.45 && vert < 1.75;

      if (canHit) {
        if (item.kind === 'targets') {
          player.triggerClubSwing();
          this.soundFX?.playRockSmash();
        } else {
          this.soundFX?.playCollect('crystal');
        }
        item.active = false;
        item.mesh.visible = false;
        ch.collected++;
        callbacks?.onItemHit?.(item, ch);

        if (ch.collected >= ch.total) {
          ch.totem.completed = true;
          this.activeChallenge = null;
          this.soundFX?.playChallengeWin();
          callbacks?.onComplete?.(ch);
          return;
        }
      }
    }

    callbacks?.onTick?.(ch);
  }
}
