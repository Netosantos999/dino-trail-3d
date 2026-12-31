import * as THREE from 'three';

const BURST_POOL_SIZE = 24;

/**
 * Gerencia os colecionáveis de meta das 6 fases (Ovos Dourados, Âmbares, Ovos de Fogo,
 * Cristais Azuis, Ovos Congelados, Ovos Ancestrais), a Clava de Osso e partículas de brilho.
 */
export class Collectibles {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.burstGroup = new THREE.Group();
    this.scene.add(this.group);
    this.scene.add(this.burstGroup);

    this.items = [];
    this.burstPool = [];
    this._initBurstPool();
  }

  _initBurstPool() {
    const sparkGeo = new THREE.OctahedronGeometry(0.14, 0);
    for (let i = 0; i < BURST_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffe86b,
        transparent: true,
        opacity: 1
      });
      const mesh = new THREE.Mesh(sparkGeo, mat);
      mesh.visible = false;
      this.burstGroup.add(mesh);
      this.burstPool.push({
        active: false,
        mesh,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.48
      });
    }
  }

  _spawnBurst(x, y, z, colorHex) {
    let count = 0;
    for (let i = 0; i < this.burstPool.length && count < 8; i++) {
      const p = this.burstPool[i];
      if (p.active) continue;
      p.active = true;
      p.life = p.maxLife;
      p.mesh.material.color.setHex(colorHex);
      p.mesh.material.opacity = 1;
      p.mesh.position.set(x, y, z);
      p.mesh.scale.setScalar(1);
      p.mesh.visible = true;

      const angle = (count / 8) * Math.PI * 2;
      p.vx = Math.cos(angle) * 3.0;
      p.vy = 2.8 + Math.random() * 2.4;
      p.vz = Math.sin(angle) * 3.0;
      count++;
    }
  }

  clear() {
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      this.group.remove(child);
      child.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
    }
    this.items = [];
    for (let i = 0; i < this.burstPool.length; i++) {
      this.burstPool[i].active = false;
      this.burstPool[i].mesh.visible = false;
    }
  }

  buildForLevel(levelBuilder) {
    this.clear();
    this.levelBuilder = levelBuilder;
    const cfg = levelBuilder.config;

    const goalSpecs = levelBuilder.collectibleAnchors || [];
    const clubSpecs = levelBuilder.clubAnchors || [];

    goalSpecs.forEach((spec) => {
      const itemType = spec.type || cfg.collectibleType;
      const { holder, burstColor } = this._createGoalMesh(itemType);
      holder.position.set(spec.x, spec.y, spec.z);
      this.group.add(holder);

      this.items.push({
        kind: 'goal',
        secretId: spec.id || null,
        collectibleType: itemType,
        burstColor,
        mesh: holder,
        baseY: spec.y,
        x: spec.x,
        z: spec.z,
        movingIdx: spec.movingIdx ?? -1,
        offsetX: 0,
        offsetZ: 0,
        collected: false,
        respawnTimer: 0,
        phase: Math.random() * Math.PI * 2
      });
    });

    clubSpecs.forEach((clubSpec, idx) => {
      const clubMesh = this._createBoneClubMesh();
      clubMesh.position.set(clubSpec.x, clubSpec.y, clubSpec.z);
      this.group.add(clubMesh);

      this.items.push({
        kind: 'club',
        collectibleType: 'club',
        burstColor: 0xffe66d,
        mesh: clubMesh,
        baseY: clubSpec.y,
        x: clubSpec.x,
        z: clubSpec.z,
        movingIdx: clubSpec.movingIdx ?? -1,
        offsetX: 0,
        offsetZ: 0,
        collected: false,
        respawnDelay: cfg.layoutType === 'bossArena' ? 12.0 : 0,
        respawnTimer: 0,
        phase: idx * 1.4
      });
    });
  }

  _createGoalMesh(type) {
    const holder = new THREE.Group();
    let burstColor = 0xffea70;
    let haloColor = 0xffe66d;

    if (type === 'goldEgg') {
      const egg = new THREE.Mesh(
        new THREE.SphereGeometry(0.43, 10, 9),
        new THREE.MeshStandardMaterial({
          color: 0xffd842,
          emissive: 0xa66900,
          emissiveIntensity: 0.62,
          roughness: 0.25,
          metalness: 0.35,
          flatShading: true
        })
      );
      egg.scale.set(0.95, 1.32, 0.95);
      egg.castShadow = true;
      holder.add(egg);
    } else if (type === 'amber') {
      burstColor = 0xffaa33;
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.48, 0),
        new THREE.MeshStandardMaterial({
          color: 0xff8c1a,
          emissive: 0xa63c00,
          emissiveIntensity: 0.78,
          roughness: 0.2,
          metalness: 0.25,
          flatShading: true
        })
      );
      gem.scale.set(0.92, 1.25, 0.92);
      gem.castShadow = true;
      holder.add(gem);
    } else if (type === 'fireEgg') {
      burstColor = 0xff6f2e;
      haloColor = 0xffae33;
      const fireEgg = new THREE.Mesh(
        new THREE.SphereGeometry(0.44, 10, 9),
        new THREE.MeshStandardMaterial({
          color: 0xff3c1f,
          emissive: 0xcc2200,
          emissiveIntensity: 0.95,
          roughness: 0.35,
          flatShading: true
        })
      );
      fireEgg.scale.set(0.95, 1.34, 0.95);
      fireEgg.castShadow = true;
      holder.add(fireEgg);

      const flameCrown = new THREE.Mesh(
        new THREE.ConeGeometry(0.26, 0.42, 5),
        new THREE.MeshStandardMaterial({
          color: 0xffe14d,
          emissive: 0xff9900,
          emissiveIntensity: 1.0,
          flatShading: true
        })
      );
      flameCrown.position.y = 0.62;
      holder.add(flameCrown);
    } else if (type === 'blueCrystal') {
      burstColor = 0x5ce6ff;
      haloColor = 0x70ecff;
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.48, 0),
        new THREE.MeshStandardMaterial({
          color: 0x24c7ff,
          emissive: 0x0a6eb8,
          emissiveIntensity: 0.85,
          roughness: 0.18,
          metalness: 0.3,
          flatShading: true
        })
      );
      crystal.scale.set(0.84, 1.38, 0.84);
      crystal.castShadow = true;
      holder.add(crystal);
    } else if (type === 'iceEgg') {
      burstColor = 0xb8f5ff;
      haloColor = 0x9ef0ff;
      const iceEgg = new THREE.Mesh(
        new THREE.SphereGeometry(0.43, 10, 9),
        new THREE.MeshStandardMaterial({
          color: 0xa6f2ff,
          emissive: 0x2d8fb5,
          emissiveIntensity: 0.72,
          roughness: 0.2,
          metalness: 0.2,
          flatShading: true
        })
      );
      iceEgg.scale.set(0.95, 1.32, 0.95);
      iceEgg.castShadow = true;
      holder.add(iceEgg);

      const shard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0x5cd6ff,
          emissiveIntensity: 0.8,
          flatShading: true
        })
      );
      shard.position.y = 0.62;
      holder.add(shard);
    } else if (type === 'luminousCrystal') {
      // Cristal Luminoso Bioluminescente (Fase 7)
      burstColor = 0xd67bff;
      haloColor = 0x5ef2ff;
      const lum = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.46, 0),
        new THREE.MeshStandardMaterial({
          color: 0x62f5ff,
          emissive: 0x7b2cff,
          emissiveIntensity: 1.0,
          roughness: 0.15,
          metalness: 0.25,
          flatShading: true
        })
      );
      lum.scale.set(0.85, 1.48, 0.85);
      lum.castShadow = true;
      holder.add(lum);

      const sub = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshStandardMaterial({
          color: 0xe270ff,
          emissive: 0x9c2eff,
          emissiveIntensity: 1.0,
          flatShading: true
        })
      );
      sub.position.set(0.26, -0.15, 0.15);
      sub.rotation.z = -0.45;
      holder.add(sub);
    } else if (type === 'pearlEgg') {
      // Pérola do Rio (Fase 8)
      burstColor = 0xa6f7ff;
      haloColor = 0xffffff;
      const pearl = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.42, 1),
        new THREE.MeshStandardMaterial({
          color: 0xf4ffff,
          emissive: 0x45b8d9,
          emissiveIntensity: 0.65,
          roughness: 0.12,
          metalness: 0.35,
          flatShading: true
        })
      );
      pearl.castShadow = true;
      holder.add(pearl);
    } else if (type === 'lunarRelic') {
      // Relíquia Ancestral Lunar (Fase 9)
      burstColor = 0xffe469;
      haloColor = 0xc996ff;
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.18, 8),
        new THREE.MeshStandardMaterial({
          color: 0xffd74f,
          emissive: 0xa66e00,
          emissiveIntensity: 0.85,
          metalness: 0.4,
          roughness: 0.28,
          flatShading: true
        })
      );
      disc.rotation.x = Math.PI / 2;
      disc.castShadow = true;
      holder.add(disc);

      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshStandardMaterial({
          color: 0xd48cff,
          emissive: 0x7c2eff,
          emissiveIntensity: 0.95,
          flatShading: true
        })
      );
      holder.add(core);
    } else if (type === 'skyCrown') {
      // Coroa Jurássica Celeste (Fase 10)
      burstColor = 0xffe85c;
      haloColor = 0xffae2b;
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.36, 0.28, 7),
        new THREE.MeshStandardMaterial({
          color: 0xffe042,
          emissive: 0xc27800,
          emissiveIntensity: 0.9,
          metalness: 0.48,
          roughness: 0.24,
          flatShading: true
        })
      );
      band.castShadow = true;
      holder.add(band);

      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.2, 0),
        new THREE.MeshStandardMaterial({
          color: 0x5ef2ff,
          emissive: 0x16a8ff,
          emissiveIntensity: 1.0,
          flatShading: true
        })
      );
      gem.position.y = 0.26;
      holder.add(gem);
    } else {
      // Ovo Ancestral (Fase 6)
      burstColor = 0x6bff9e;
      haloColor = 0xffd747;
      const ancEgg = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 10, 9),
        new THREE.MeshStandardMaterial({
          color: 0x3be07e,
          emissive: 0x16803e,
          emissiveIntensity: 0.85,
          roughness: 0.25,
          metalness: 0.35,
          flatShading: true
        })
      );
      ancEgg.scale.set(0.96, 1.34, 0.96);
      ancEgg.castShadow = true;
      holder.add(ancEgg);

      const goldBand = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.06, 5, 12),
        new THREE.MeshStandardMaterial({
          color: 0xffd747,
          emissive: 0xa87600,
          emissiveIntensity: 0.8,
          flatShading: true
        })
      );
      goldBand.rotation.x = Math.PI / 2;
      holder.add(goldBand);
    }

    const sparkGeo = new THREE.OctahedronGeometry(0.085, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: haloColor });
    for (let s = 0; s < 3; s++) {
      const angle = (s * Math.PI * 2) / 3;
      const spark = new THREE.Mesh(sparkGeo, sparkMat);
      spark.position.set(Math.cos(angle) * 0.6, 0.1 + s * 0.15, Math.sin(angle) * 0.6);
      holder.add(spark);
    }

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.045, 5, 14),
      new THREE.MeshBasicMaterial({
        color: haloColor,
        transparent: true,
        opacity: 0.78
      })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -0.35;
    holder.add(halo);

    return { holder, burstColor };
  }

  _createBoneClubMesh() {
    const holder = new THREE.Group();
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xfff8e6,
      emissive: 0x7a5c14,
      emissiveIntensity: 0.6,
      roughness: 0.36,
      flatShading: true
    });

    const boneGroup = new THREE.Group();
    boneGroup.rotation.z = 0.62;

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.05, 7), boneMat);
    shaft.castShadow = true;
    boneGroup.add(shaft);

    const knobOffsets = [
      [-0.12, 0.52],
      [0.12, 0.52],
      [-0.12, -0.52],
      [0.12, -0.52]
    ];
    knobOffsets.forEach(([kx, ky]) => {
      const knob = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), boneMat);
      knob.position.set(kx, ky, 0);
      boneGroup.add(knob);
    });

    holder.add(boneGroup);

    const sparkGeo = new THREE.OctahedronGeometry(0.1, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfff59e });
    for (let s = 0; s < 4; s++) {
      const angle = (s * Math.PI) / 2;
      const spark = new THREE.Mesh(sparkGeo, sparkMat);
      spark.position.set(Math.cos(angle) * 0.72, 0.25 * (s % 2 === 0 ? 1 : -1), Math.sin(angle) * 0.72);
      holder.add(spark);
    }

    const aura = new THREE.Mesh(
      new THREE.TorusGeometry(0.7, 0.06, 5, 16),
      new THREE.MeshBasicMaterial({
        color: 0xffe047,
        transparent: true,
        opacity: 0.88
      })
    );
    aura.rotation.x = Math.PI / 2;
    aura.position.y = -0.45;
    holder.add(aura);

    return holder;
  }

  /**
   * Localiza o Ovo Secreto ativo mais próximo do jogador sem alocações no loop.
   */
  getNearestActiveSecret(pos, maxDist = 24, outInfo = null) {
    let bestItem = null;
    let bestDistSq = maxDist * maxDist;

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.collected || !item.secretId) continue;
      const dx = item.x - pos.x;
      const dz = item.z - pos.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestItem = item;
      }
    }

    if (!bestItem) return null;
    const dist = Math.sqrt(bestDistSq);
    if (outInfo) {
      outInfo.x = bestItem.x;
      outInfo.y = bestItem.baseY;
      outInfo.z = bestItem.z;
      outInfo.dist = dist;
      return outInfo;
    }
    return { x: bestItem.x, y: bestItem.baseY, z: bestItem.z, dist };
  }

  /**
   * Pulso visual da Bússola de Exploradora da Noemi reaproveitando o burstPool pré-alocado.
   */
  spawnCompassPulse(px, py, pz, tx, ty, tz) {
    const dx = tx - px;
    const dy = ty - (py + 0.9);
    const dz = tz - pz;
    const len = Math.max(0.01, Math.hypot(dx, dy, dz));
    const nx = dx / len;
    const ny = dy / len;
    const nz = dz / len;

    let count = 0;
    for (let i = 0; i < this.burstPool.length && count < 3; i++) {
      const p = this.burstPool[i];
      if (p.active) continue;
      p.active = true;
      p.life = 0.44;
      p.mesh.material.color.setHex(count === 0 ? 0xffdf4d : 0x5ef2ff);
      p.mesh.material.opacity = 1;
      const spread = (count - 1) * 0.22;
      p.mesh.position.set(px + nx * 0.75, py + 1.05, pz + nz * 0.75);
      p.mesh.scale.setScalar(0.85 - count * 0.12);
      p.mesh.visible = true;

      p.vx = nx * 5.2 + -nz * spread;
      p.vy = 2.4 + ny * 2.2;
      p.vz = nz * 5.2 + nx * spread;
      count++;
    }
  }

  update(dt, elapsed, player, onCollectGoal, onCollectClub) {
    // Atualiza partículas de explosão de coleta
    for (let i = 0; i < this.burstPool.length; i++) {
      const p = this.burstPool[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.vy -= 10 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.y += 8 * dt;
      const ratio = p.life / p.maxLife;
      p.mesh.scale.setScalar(0.4 + ratio * 0.8);
      p.mesh.material.opacity = ratio;
    }

    const px = player.position.x;
    const py = player.position.y + 0.75;
    const pz = player.position.z;

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.collected) {
        if (item.respawnDelay > 0 && item.respawnTimer > 0) {
          item.respawnTimer -= dt;
          if (item.respawnTimer <= 0) {
            item.collected = false;
            item.mesh.visible = true;
          }
        }
        continue;
      }

      if (item.movingIdx >= 0 && this.levelBuilder?.movingPlatforms?.[item.movingIdx]) {
        const raft = this.levelBuilder.movingPlatforms[item.movingIdx];
        item.x = raft.curX + item.offsetX;
        item.z = raft.curZ + item.offsetZ;
        item.mesh.position.x = item.x;
        item.mesh.position.z = item.z;
      }

      item.mesh.rotation.y += dt * (item.kind === 'club' ? 2.6 : 1.9);
      item.mesh.position.y = item.baseY + Math.sin(elapsed * 3.4 + item.phase) * 0.18;
      const pulse = 1 + Math.sin(elapsed * 4.5 + item.phase) * 0.08;
      item.mesh.scale.setScalar(pulse);

      const dx = px - item.x;
      const dy = py - item.mesh.position.y;
      const dz = pz - item.z;
      const dist = Math.hypot(dx, dy * 0.7, dz);

      if (dist < 1.32) {
        item.collected = true;
        item.mesh.visible = false;
        if (item.respawnDelay > 0) {
          item.respawnTimer = item.respawnDelay;
        }
        this._spawnBurst(item.x, item.mesh.position.y, item.z, item.burstColor);

        if (item.kind === 'club') {
          onCollectClub?.();
        } else {
          onCollectGoal?.(item.collectibleType, item.secretId);
        }
      }
    }
  }
}
