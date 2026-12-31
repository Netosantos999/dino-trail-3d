import * as THREE from 'three';

/**
 * Modelo 3D procedural do Rei T-Rex gigante no topo da montanha,
 * com animação de rugido visual/sonoro ao arremessar obstáculos e animação de derrota na Fase 6.
 */
export class BossTRex {
  constructor(scene, soundFX) {
    this.scene = scene;
    this.soundFX = soundFX;
    this.root = new THREE.Group();

    this.throwInterval = 2.2;
    this.fireballChance = 0;
    this.timer = 1.4;
    this.shockwaveTimer = 5.0;
    this.arenaMode = false;
    this.windupDuration = 0.52;
    this.isWindingUp = false;
    this.nextIsFireball = false;
    this.throwAnimTimer = 0;
    this.roarTimer = 0;
    this.hitStunTimer = 0;
    this.defeated = false;
    this.defeatTime = 0;

    this._buildModel();
    this.scene.add(this.root);
  }

  _buildModel() {
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xc95226,
      roughness: 0.72,
      flatShading: true
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x7d2912,
      roughness: 0.82,
      flatShading: true
    });
    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0xf2ad5c,
      roughness: 0.76,
      flatShading: true
    });
    const hornMat = new THREE.MeshStandardMaterial({
      color: 0xffe6a8,
      roughness: 0.58,
      flatShading: true
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0xffe600,
      emissive: 0xff8800,
      emissiveIntensity: 0.85,
      flatShading: true
    });

    this.bodyPivot = new THREE.Group();
    this.root.add(this.bodyPivot);

    const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), bodyMat);
    torso.position.set(0, 2.2, 0);
    torso.scale.set(0.95, 1.08, 1.15);
    torso.rotation.x = 0.35;
    torso.castShadow = true;
    this.bodyPivot.add(torso);

    const belly = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), bellyMat);
    belly.position.set(0, 2.05, 0.52);
    belly.scale.set(0.85, 1.02, 0.72);
    belly.rotation.x = 0.35;
    this.bodyPivot.add(belly);

    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 3.42, 0.76);
    this.bodyPivot.add(this.headGroup);

    const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), bodyMat);
    skull.position.set(0, 0.35, 0.28);
    skull.scale.set(0.96, 0.82, 1.12);
    skull.castShadow = true;
    this.headGroup.add(skull);

    const upperSnout = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.54, 1.18), bodyMat);
    upperSnout.position.set(0, 0.28, 1.28);
    upperSnout.castShadow = true;
    this.headGroup.add(upperSnout);

    [-1, 1].forEach((side) => {
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.78), darkMat);
      brow.position.set(side * 0.52, 0.68, 0.65);
      brow.rotation.z = -side * 0.2;
      this.headGroup.add(brow);
    });

    this.jawGroup = new THREE.Group();
    this.jawGroup.position.set(0, -0.02, 0.56);
    this.headGroup.add(this.jawGroup);

    const lowerJaw = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.32, 1.32), darkMat);
    lowerJaw.position.set(0, -0.14, 0.66);
    this.jawGroup.add(lowerJaw);

    const toothGeo = new THREE.ConeGeometry(0.085, 0.24, 4);
    for (let i = -2; i <= 2; i++) {
      const upperTooth = new THREE.Mesh(toothGeo, hornMat);
      upperTooth.position.set(i * 0.19, -0.05, 1.68);
      upperTooth.rotation.x = Math.PI;
      this.headGroup.add(upperTooth);

      const lowerTooth = new THREE.Mesh(toothGeo, hornMat);
      lowerTooth.position.set(i * 0.17, 0.08, 1.18);
      this.jawGroup.add(lowerTooth);
    }

    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 5), eyeMat);
      eye.position.set(side * 0.62, 0.52, 0.78);
      this.headGroup.add(eye);
    });

    // Coroa dourada do Imperador Dino Supremo (Fase 10)
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xffe042,
      emissive: 0xc27800,
      emissiveIntensity: 0.7,
      metalness: 0.45,
      roughness: 0.25,
      flatShading: true
    });
    this.imperialCrown = new THREE.Group();
    this.imperialCrown.position.set(0, 0.98, 0.42);
    const crownRing = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.44, 0.34, 7), crownMat);
    this.imperialCrown.add(crownRing);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.34, 4), crownMat);
      tip.position.set(Math.cos(a) * 0.42, 0.28, Math.sin(a) * 0.42);
      this.imperialCrown.add(tip);
    }
    this.imperialCrown.visible = false;
    this.headGroup.add(this.imperialCrown);

    // Escudo celeste do Imperador Dino (Fase 10)
    this.imperialShieldMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.65, 1),
      new THREE.MeshBasicMaterial({
        color: 0xffe04d,
        wireframe: true,
        transparent: true,
        opacity: 0.58
      })
    );
    this.imperialShieldMesh.position.y = 2.2;
    this.imperialShieldMesh.visible = false;
    this.root.add(this.imperialShieldMesh);

    // Anel visual de onda sonora do rugido
    this.roarRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.075, 5, 14),
      new THREE.MeshBasicMaterial({
        color: 0xffaa33,
        transparent: true,
        opacity: 0.85
      })
    );
    this.roarRing.position.set(0, 0.2, 1.9);
    this.roarRing.visible = false;
    this.headGroup.add(this.roarRing);

    for (let i = 0; i < 4; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.52, 4), darkMat);
      spike.position.set(0, 3.55 - i * 0.55, -0.25 - i * 0.38);
      spike.rotation.x = -0.7;
      this.bodyPivot.add(spike);
    }

    this.tailGroup = new THREE.Group();
    this.tailGroup.position.set(0, 1.55, -0.82);
    this.bodyPivot.add(this.tailGroup);

    const tail1 = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.68, 1.45, 7), bodyMat);
    tail1.position.set(0, -0.1, -0.65);
    tail1.rotation.x = Math.PI / 2 - 0.25;
    this.tailGroup.add(tail1);

    const tail2 = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.65, 7), darkMat);
    tail2.position.set(0, -0.25, -1.85);
    tail2.rotation.x = -Math.PI / 2 - 0.12;
    this.tailGroup.add(tail2);

    this.armsGroup = new THREE.Group();
    this.armsGroup.position.set(0, 2.45, 0.92);
    this.bodyPivot.add(this.armsGroup);

    [-1, 1].forEach((side) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.92, 6), bodyMat);
      arm.position.set(side * 0.96, -0.26, 0.32);
      arm.rotation.x = -0.75;
      arm.castShadow = true;
      this.armsGroup.add(arm);
    });

    this.heldRock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.62, 0),
      new THREE.MeshStandardMaterial({ color: 0x7a7066, flatShading: true })
    );
    this.heldRock.position.set(0, -0.15, 0.95);
    this.heldRock.visible = false;
    this.armsGroup.add(this.heldRock);

    this.heldFire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.62, 0),
      new THREE.MeshStandardMaterial({
        color: 0xff6a00,
        emissive: 0xff3300,
        emissiveIntensity: 1.4,
        flatShading: true
      })
    );
    this.heldFire.position.set(0, -0.15, 0.95);
    this.heldFire.visible = false;
    this.armsGroup.add(this.heldFire);

    [-1, 1].forEach((side) => {
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 1.35, 7), darkMat);
      thigh.position.set(side * 0.65, 0.72, 0);
      thigh.castShadow = true;
      this.root.add(thigh);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.28, 1.05), darkMat);
      foot.position.set(side * 0.65, 0.14, 0.22);
      this.root.add(foot);
    });
  }

  setVisible(visible) {
    this.root.visible = Boolean(visible);
  }

  reset(levelConfig, bossPos) {
    this.root.visible = true;
    this.root.position.copy(bossPos);
    this.root.rotation.set(0, 0.28, 0);
    this.bodyPivot.rotation.set(0, 0, 0);
    this.bodyPivot.position.set(0, 0, 0);
    this.imperialMode = levelConfig.layoutType === 'skyFortress';
    this.arenaMode = levelConfig.layoutType === 'bossArena' || this.imperialMode;
    this.skyShieldActive = this.imperialMode;
    this.skyShieldVulnerable = false;
    this.imperialCrown.visible = this.imperialMode;
    this.imperialShieldMesh.visible = this.imperialMode;
    if (this.imperialMode) {
      this.imperialShieldMesh.material.color.setHex(0xffe04d);
      this.imperialShieldMesh.material.opacity = 0.56;
    }

    this.throwInterval = levelConfig.bossThrowInterval;
    this.fireballChance = levelConfig.fireballChance;
    this.timer = this.arenaMode ? 1.8 : 1.25;
    this.shockwaveTimer = 5.2;
    this.isWindingUp = false;
    this.throwAnimTimer = 0;
    this.roarTimer = 0;
    this.hitStunTimer = 0;
    this.defeated = false;
    this.defeatTime = 0;
    this.heldRock.visible = false;
    this.heldFire.visible = false;
    this.roarRing.visible = false;
  }

  setSkyShieldVulnerable(vulnerable) {
    this.skyShieldVulnerable = Boolean(vulnerable);
    if (!this.skyShieldActive) return;
    if (this.skyShieldVulnerable) {
      this.imperialShieldMesh.material.color.setHex(0x5ef2ff);
      this.imperialShieldMesh.material.opacity = 0.78;
    } else {
      this.imperialShieldMesh.material.color.setHex(0xffe04d);
      this.imperialShieldMesh.material.opacity = 0.56;
    }
  }

  breakSkyShield() {
    if (!this.skyShieldActive) return false;
    this.skyShieldActive = false;
    this.skyShieldVulnerable = false;
    this.imperialShieldMesh.visible = false;
    this.soundFX?.playSkyShieldBreak();
    this.triggerDefeat();
    return true;
  }

  triggerHit() {
    if (this.defeated) return;
    this.hitStunTimer = 0.72;
    this.roarTimer = 0.5;
    this.roarRing.visible = true;
    this.roarRing.scale.setScalar(0.8);
    this.soundFX?.playBossHit();
  }

  triggerDefeat() {
    if (this.defeated) return;
    this.defeated = true;
    this.defeatTime = 0;
    this.heldRock.visible = false;
    this.heldFire.visible = false;
    this.roarRing.visible = false;
    this.soundFX?.playBossDefeat();
  }

  update(dt, elapsed, onThrow, playerPos = null, onShockwave = null) {
    if (this.defeated) {
      this.defeatTime += dt;
      const fallProgress = Math.min(1, this.defeatTime / 0.85);
      this.bodyPivot.rotation.z = fallProgress * 1.15;
      this.bodyPivot.position.y = -fallProgress * 0.85;
      this.headGroup.rotation.z = Math.sin(elapsed * 10) * 0.18;
      this.jawGroup.rotation.x = 0.25;
      return;
    }

    if (this.arenaMode && playerPos) {
      const targetYaw = Math.atan2(
        playerPos.x - this.root.position.x,
        playerPos.z - this.root.position.z
      );
      let diff = targetYaw - this.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.root.rotation.y += diff * Math.min(1, dt * 4.5);
    }

    if (this.hitStunTimer > 0) {
      this.hitStunTimer = Math.max(0, this.hitStunTimer - dt);
      this.bodyPivot.rotation.x = -Math.sin((this.hitStunTimer / 0.72) * Math.PI) * 0.35;
      this.headGroup.rotation.z = Math.sin(elapsed * 28) * 0.22;
      this.jawGroup.rotation.x = 0.65;
      return;
    }
    this.bodyPivot.rotation.x = 0;

    if (this.arenaMode && onShockwave) {
      this.shockwaveTimer -= dt;
      if (this.shockwaveTimer <= 0) {
        this.shockwaveTimer = 5.4;
        this.throwAnimTimer = 0.4;
        this.soundFX?.playShockwave();
        onShockwave();
      }
    }

    if (onThrow && this.throwInterval < 50) {
      this.timer -= dt;

      if (!this.isWindingUp && this.timer <= this.windupDuration) {
        this.isWindingUp = true;
        this.nextIsFireball = Math.random() < this.fireballChance;
        this.heldRock.visible = !this.nextIsFireball;
        this.heldFire.visible = this.nextIsFireball;
      }

      if (this.timer <= 0) {
        this.isWindingUp = false;
        this.heldRock.visible = false;
        this.heldFire.visible = false;
        this.throwAnimTimer = 0.36;
        this.roarTimer = 0.45;
        this.roarRing.visible = true;
        this.roarRing.scale.setScalar(0.6);
        this.timer = this.throwInterval * (0.85 + Math.random() * 0.32);

        this.soundFX?.playTRexRoar();
        onThrow({
          isFireball: this.nextIsFireball
        });
      }
    }

    if (this.throwAnimTimer > 0) {
      this.throwAnimTimer = Math.max(0, this.throwAnimTimer - dt);
    }

    if (this.roarTimer > 0) {
      this.roarTimer = Math.max(0, this.roarTimer - dt);
      const p = 1 - this.roarTimer / 0.45;
      this.roarRing.scale.setScalar(0.6 + p * 2.5);
      this.roarRing.position.z = 1.85 + p * 1.4;
      this.roarRing.material.opacity = (1 - p) * 0.85;
      this.headGroup.rotation.z = Math.sin(p * Math.PI * 6) * 0.08;
      if (this.roarTimer <= 0) {
        this.roarRing.visible = false;
        this.headGroup.rotation.z = 0;
      }
    }

    this.bodyPivot.position.y = Math.sin(elapsed * 2.8) * 0.06;
    this.tailGroup.rotation.y = Math.sin(elapsed * 2.2) * 0.22;

    if (this.imperialShieldMesh && this.imperialShieldMesh.visible) {
      this.imperialShieldMesh.rotation.y += dt * (this.skyShieldVulnerable ? 2.8 : 1.1);
      this.imperialShieldMesh.rotation.x += dt * 0.65;
      const sp = 1 + Math.sin(elapsed * (this.skyShieldVulnerable ? 10 : 4)) * 0.06;
      this.imperialShieldMesh.scale.setScalar(sp);
    }

    if (this.isWindingUp) {
      const p = 1 - Math.max(0, this.timer) / this.windupDuration;
      this.armsGroup.rotation.x = -1.75 * p;
      this.headGroup.rotation.x = -0.4 * p;
      this.jawGroup.rotation.x = 0.56 * p;
    } else if (this.throwAnimTimer > 0) {
      const p = this.throwAnimTimer / 0.36;
      this.armsGroup.rotation.x = 0.9 * (1 - p) - 1.5 * p;
      this.headGroup.rotation.x = 0.24 * (1 - p) - 0.25 * p;
      this.jawGroup.rotation.x = 0.62 * p;
    } else {
      this.armsGroup.rotation.x *= 0.85;
      this.headGroup.rotation.x = Math.sin(elapsed * 1.9) * 0.06;
      this.jawGroup.rotation.x = 0.08 + Math.max(0, Math.sin(elapsed * 2.5)) * 0.14;
    }
  }
}
