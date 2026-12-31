import * as THREE from 'three';

/**
 * Gerencia outros dinossauros clássicos do universo jurássico
 * (Tricerátops, Braquiossauro, Estegossauro, Velociraptor e Anquilossauro)
 * que compõem os cenários, sinalizam caminhos e conversam com o jogador.
 */
export class DinoNPCs {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.npcs = [];
    this.colliders = [];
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
    this.npcs = [];
    this.colliders = [];
  }

  getColliders() {
    return this.colliders;
  }

  buildForLevel(levelBuilder) {
    this.clear();
    const anchors = levelBuilder.dinoAnchors || [];

    anchors.forEach((a) => {
      const built = this._buildDinoModel(a.species);
      built.root.position.set(a.x, a.y, a.z);
      built.root.rotation.y = a.yaw ?? 0;

      const bodyRadius =
        a.species === 'brachiosaurus'
          ? 1.15
          : a.species === 'ankylosaurus'
            ? 0.92
            : a.species === 'triceratops' || a.species === 'stegosaurus'
              ? 0.82
              : 0.6;
      this.colliders.push({
        x: a.x,
        z: a.z,
        radius: bodyRadius,
        bottomY: a.y - 0.5,
        topY: a.y + (a.species === 'brachiosaurus' ? 4.2 : 2.1),
        climbable: false
      });

      if (a.isGuide) {
        const ledge = new THREE.Mesh(
          new THREE.CylinderGeometry(1.1, 1.4, 2.2, 7),
          new THREE.MeshStandardMaterial({ color: 0x5c5752, flatShading: true })
        );
        ledge.position.y = -1.1;
        built.root.add(ledge);

        const bubble = this._createSpeechBubble();
        bubble.position.set(0, built.talkHeight, 0);
        built.root.add(bubble);

        this.group.add(built.root);
        this.npcs.push({
          isGuide: true,
          isRepeatable: Boolean(a.isRepeatable),
          species: a.species,
          name: a.name,
          icon: a.icon,
          message: a.message,
          x: a.x,
          y: a.y,
          z: a.z,
          baseYaw: built.root.rotation.y,
          root: built.root,
          headPivot: built.headPivot,
          tailPivot: built.tailPivot,
          bubble,
          talked: false,
          cooldown: 0,
          nodTimer: 0,
          phase: Math.random() * Math.PI * 2
        });
      } else {
        const mound = new THREE.Mesh(
          new THREE.DodecahedronGeometry(1.7, 0),
          new THREE.MeshStandardMaterial({ color: 0x59544e, flatShading: true })
        );
        mound.scale.set(1.3, 0.7, 1.3);
        mound.position.y = -0.5;
        built.root.add(mound);

        this.group.add(built.root);
        this.npcs.push({
          isGuide: false,
          species: a.species,
          x: a.x,
          y: a.y,
          z: a.z,
          baseYaw: built.root.rotation.y,
          root: built.root,
          headPivot: built.headPivot,
          tailPivot: built.tailPivot,
          bubble: null,
          talked: true,
          cooldown: 0,
          nodTimer: 0,
          phase: Math.random() * Math.PI * 2
        });
      }
    });
  }

  _createSpeechBubble() {
    const holder = new THREE.Group();
    const bg = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.52, 0.14),
      new THREE.MeshStandardMaterial({
        color: 0xfff8dc,
        emissive: 0x6b5614,
        emissiveIntensity: 0.45,
        flatShading: true
      })
    );
    holder.add(bg);

    const dotMat = new THREE.MeshBasicMaterial({ color: 0x267339 });
    const dotGeo = new THREE.BoxGeometry(0.11, 0.11, 0.18);
    [-0.18, 0, 0.18].forEach((dx) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(dx, 0, 0.02);
      holder.add(dot);
    });

    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.24, 4),
      new THREE.MeshStandardMaterial({ color: 0xfff8dc, flatShading: true })
    );
    tip.rotation.x = Math.PI;
    tip.position.set(0, -0.34, 0);
    holder.add(tip);

    return holder;
  }

  _buildDinoModel(species) {
    if (species === 'brachiosaurus') return this._buildBrachiosaurus();
    if (species === 'triceratops') return this._buildTriceratops();
    if (species === 'stegosaurus') return this._buildStegosaurus();
    if (species === 'ankylosaurus') return this._buildAnkylosaurus();
    return this._buildRaptor();
  }

  _buildBrachiosaurus() {
    const root = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x699c62, flatShading: true });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xb7d996, flatShading: true });

    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), bodyMat);
    body.position.set(0, 1.85, 0);
    body.scale.set(0.95, 1.0, 1.45);
    body.castShadow = true;
    root.add(body);

    const legGeo = new THREE.CylinderGeometry(0.24, 0.28, 1.5, 6);
    [
      [-0.55, -0.75],
      [0.55, -0.75],
      [-0.55, 0.75],
      [0.55, 0.75]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, bodyMat);
      leg.position.set(lx, 0.75, lz);
      leg.castShadow = true;
      root.add(leg);
    });

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 2.35, 0.95);
    root.add(headPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.44, 3.6, 7), bodyMat);
    neck.position.set(0, 1.65, 0.45);
    neck.rotation.x = 0.24;
    neck.castShadow = true;
    headPivot.add(neck);

    const neckBelly = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 3.2, 6), bellyMat);
    neckBelly.position.set(0, 1.55, 0.62);
    neckBelly.rotation.x = 0.24;
    headPivot.add(neckBelly);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.85), bodyMat);
    head.position.set(0, 3.45, 1.05);
    headPivot.add(head);

    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.34), bellyMat);
    crest.position.set(0, 3.74, 0.92);
    headPivot.add(crest);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 1.75, -1.25);
    root.add(tailPivot);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.38, 2.2, 6), bodyMat);
    tail.rotation.x = -Math.PI / 2 - 0.15;
    tail.position.z = -1.0;
    tailPivot.add(tail);

    return { root, headPivot, tailPivot, talkHeight: 6.2 };
  }

  _buildTriceratops() {
    const root = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8f7a58, flatShading: true });
    const frillMat = new THREE.MeshStandardMaterial({ color: 0x6e5b3f, flatShading: true });
    const hornMat = new THREE.MeshStandardMaterial({ color: 0xfff3d4, flatShading: true });

    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 1), bodyMat);
    body.position.set(0, 0.95, 0);
    body.scale.set(0.95, 0.88, 1.32);
    body.castShadow = true;
    root.add(body);

    const legGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.72, 6);
    [
      [-0.4, -0.5],
      [0.4, -0.5],
      [-0.4, 0.5],
      [0.4, 0.5]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, frillMat);
      leg.position.set(lx, 0.36, lz);
      leg.castShadow = true;
      root.add(leg);
    });

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.05, 0.78);
    root.add(headPivot);

    const frill = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.56, 0.16, 8), frillMat);
    frill.rotation.x = Math.PI / 2 - 0.28;
    frill.position.set(0, 0.24, 0.02);
    frill.castShadow = true;
    headPivot.add(frill);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.48, 0.74), bodyMat);
    head.position.set(0, 0.04, 0.38);
    headPivot.add(head);

    const hornGeo = new THREE.ConeGeometry(0.07, 0.56, 5);
    [-0.2, 0.2].forEach((hx) => {
      const horn = new THREE.Mesh(hornGeo, hornMat);
      horn.rotation.x = Math.PI / 2 - 0.32;
      horn.position.set(hx, 0.26, 0.78);
      headPivot.add(horn);
    });
    const noseHorn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 5), hornMat);
    noseHorn.rotation.x = Math.PI / 2 - 0.55;
    noseHorn.position.set(0, 0.22, 0.72);
    headPivot.add(noseHorn);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.85, -0.82);
    root.add(tailPivot);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.15, 6), bodyMat);
    tail.rotation.x = -Math.PI / 2 - 0.12;
    tail.position.z = -0.5;
    tailPivot.add(tail);

    return { root, headPivot, tailPivot, talkHeight: 2.3 };
  }

  _buildStegosaurus() {
    const root = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x568c54, flatShading: true });
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xd98026, flatShading: true });
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0xfff0c4, flatShading: true });

    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.74, 1), bodyMat);
    body.position.set(0, 0.92, 0);
    body.scale.set(0.88, 0.92, 1.38);
    body.castShadow = true;
    root.add(body);

    const legGeo = new THREE.CylinderGeometry(0.15, 0.18, 0.68, 6);
    [
      [-0.38, -0.5],
      [0.38, -0.5],
      [-0.38, 0.5],
      [0.38, 0.5]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, bodyMat);
      leg.position.set(lx, 0.34, lz);
      root.add(leg);
    });

    // Placas dorsais características em formato losango
    const plateGeo = new THREE.OctahedronGeometry(0.28, 0);
    for (let p = 0; p < 5; p++) {
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.scale.set(0.22, 1.25, 0.9);
      plate.position.set(p % 2 === 0 ? -0.1 : 0.1, 1.56 - Math.abs(p - 2) * 0.1, 0.55 - p * 0.32);
      root.add(plate);
    }

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.88, 0.86);
    root.add(headPivot);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.6), bodyMat);
    head.position.set(0, 0, 0.3);
    headPivot.add(head);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.82, -0.88);
    root.add(tailPivot);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.2, 6), bodyMat);
    tail.rotation.x = -Math.PI / 2;
    tail.position.z = -0.55;
    tailPivot.add(tail);

    [-0.16, 0.16].forEach((sx) => {
      const tsp = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.38, 4), spikeMat);
      tsp.rotation.z = sx > 0 ? -0.8 : 0.8;
      tsp.position.set(sx, 0.12, -0.95);
      tailPivot.add(tsp);
    });

    return { root, headPivot, tailPivot, talkHeight: 2.4 };
  }

  _buildAnkylosaurus() {
    const root = new THREE.Group();
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x735b49, flatShading: true });
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0xe6d4b3, flatShading: true });

    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), shellMat);
    body.position.set(0, 0.72, 0);
    body.scale.set(1.15, 0.62, 1.35);
    body.castShadow = true;
    root.add(body);

    const legGeo = new THREE.CylinderGeometry(0.15, 0.16, 0.52, 6);
    [
      [-0.5, -0.45],
      [0.5, -0.45],
      [-0.5, 0.45],
      [0.5, 0.45]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, shellMat);
      leg.position.set(lx, 0.26, lz);
      root.add(leg);
    });

    for (let s = 0; s < 6; s++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 4), spikeMat);
      sp.position.set(s % 2 === 0 ? -0.45 : 0.45, 1.12, 0.4 - Math.floor(s / 2) * 0.42);
      root.add(sp);
    }

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.68, 0.92);
    root.add(headPivot);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.6), shellMat);
    head.position.set(0, 0, 0.25);
    headPivot.add(head);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.62, -0.95);
    root.add(tailPivot);
    const tailRod = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.1, 6), shellMat);
    tailRod.rotation.x = Math.PI / 2;
    tailRod.position.z = -0.5;
    tailPivot.add(tailRod);

    const club = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), spikeMat);
    club.position.z = -1.08;
    tailPivot.add(club);

    return { root, headPivot, tailPivot, talkHeight: 2.0 };
  }

  _buildRaptor() {
    const root = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x3f6b7a, flatShading: true });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0x4fd4ff, flatShading: true });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0xffd53d, flatShading: true });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.92), bodyMat);
    torso.position.set(0, 0.78, 0);
    torso.rotation.x = 0.25;
    torso.castShadow = true;
    root.add(torso);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.84), stripeMat);
    stripe.position.set(0, 0.85, 0);
    stripe.rotation.x = 0.25;
    root.add(stripe);

    [-0.18, 0.18].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.56, 6), bodyMat);
      leg.position.set(lx, 0.28, 0);
      root.add(leg);
    });

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.12, 0.42);
    root.add(headPivot);

    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.64), bodyMat);
    snout.position.set(0, 0.08, 0.26);
    headPivot.add(snout);

    [-0.17, 0.17].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.08), eyeMat);
      eye.position.set(ex, 0.14, 0.22);
      headPivot.add(eye);
    });

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.68, -0.45);
    root.add(tailPivot);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.25, 6), bodyMat);
    tail.rotation.x = -Math.PI / 2 - 0.1;
    tail.position.z = -0.6;
    tailPivot.add(tail);

    return { root, headPivot, tailPivot, talkHeight: 2.1 };
  }

  update(dt, elapsed, playerPos, onTalk) {
    for (let i = 0; i < this.npcs.length; i++) {
      const npc = this.npcs[i];

      npc.tailPivot.rotation.y = Math.sin(elapsed * 2.4 + npc.phase) * 0.24;

      if (npc.nodTimer > 0) {
        npc.nodTimer = Math.max(0, npc.nodTimer - dt);
        npc.headPivot.rotation.x = Math.sin(elapsed * 14) * 0.16;
      } else {
        npc.headPivot.rotation.x = Math.sin(elapsed * 1.8 + npc.phase) * 0.08;
      }

      if (npc.bubble) {
        npc.bubble.position.y =
          (npc.species === 'brachiosaurus' ? 6.0 : 2.25) + Math.sin(elapsed * 3.8 + npc.phase) * 0.12;
        npc.bubble.rotation.y = Math.sin(elapsed * 1.5) * 0.25;
        npc.bubble.visible = !npc.talked;
      }

      if (!npc.isGuide || !playerPos) continue;

      if (npc.cooldown > 0) {
        npc.cooldown = Math.max(0, npc.cooldown - dt);
      }

      const dist = Math.hypot(playerPos.x - npc.x, playerPos.z - npc.z);
      if (npc.isRepeatable && npc.talked && npc.cooldown <= 0 && dist > 6.2) {
        npc.talked = false;
      }

      if (dist < 4.5) {
        // Olha suavemente na direção do Levi / Enzo
        const targetYaw = Math.atan2(playerPos.x - npc.x, playerPos.z - npc.z);
        let diff = targetYaw - npc.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        npc.root.rotation.y += diff * Math.min(1, dt * 5);

        if (!npc.talked && npc.cooldown <= 0) {
          npc.talked = true;
          npc.cooldown = 12.0;
          npc.nodTimer = 1.4;
          onTalk?.({
            species: npc.species,
            name: npc.name,
            icon: npc.icon,
            message: npc.message,
            x: npc.x,
            y: npc.y,
            z: npc.z
          });
        }
      }
    }
  }
}
