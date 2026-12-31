import * as THREE from 'three';

const DUST_POOL_SIZE = 20;

/**
 * Gerencia os primos heróis Levi (dinossauro terrestre com bandana vermelha)
 * e Enzo (dinossauro voador azul-turquesa com asas articuladas e cachecol amarelo).
 * O jogador pode controlar qualquer um dos dois, enquanto o outro acompanha toda a trilha juntos.
 */
export class Player {
  constructor(scene, soundFX) {
    this.scene = scene;
    this.soundFX = soundFX;

    this.root = new THREE.Group();
    this.activeMount = new THREE.Group();
    this.root.add(this.activeMount);

    this.companionRoot = new THREE.Group();
    this.companionMount = new THREE.Group();
    this.companionRoot.add(this.companionMount);
    this.scene.add(this.companionRoot);

    this.position = this.root.position;
    this.velocity = new THREE.Vector3();
    this.radius = 0.56;

    this.moveSpeed = 8.2;
    this.gravity = 28.0;
    this.jumpSpeed = 11.4;

    this.activeHero = 'levi'; // 'levi' | 'enzo'
    this.companionEnabled = false;

    this.onGround = true;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.airFlapsLeft = 0;
    this.maxAirFlaps = 2;
    this.flapAnimTimer = 0;

    this.hearts = 5;
    this.maxHearts = 5;
    this.invulnTimer = 0;

    this.clubTimer = 0;
    this.clubMaxDuration = 8.0;
    this.shieldTimer = 0;
    this.superPowerTimer = 0;
    this.swingTimer = 0;
    this.swingCooldown = 0;
    this.waveTimer = 0;
    this.boostTimer = 0;
    this.boostSoundCooldown = 0;
    this.updraftSoundCooldown = 0;
    this.platformVx = 0;
    this.platformVz = 0;

    this.walkCycle = 0;
    this.compWalkCycle = 0;
    this.dustTimer = 0;
    this.currentGroundMaterial = 'dirt';
    this._prevMoveDirX = 0;
    this._prevMoveDirZ = -1;
    this.facingYaw = Math.PI;
    this.compYaw = Math.PI;
    this.lastSafePos = new THREE.Vector3(0, 0, 1.5);

    this.dustGroup = new THREE.Group();
    this.scene.add(this.dustGroup);
    this.dustPool = [];

    this._buildLeviModel();
    this._buildEnzoModel();
    this._buildSharedClubEffects();
    this._initDustPool();

    this.scene.add(this.root);
    this.setActiveHero('levi', false);
  }

  _buildLeviModel() {
    const greenMat = new THREE.MeshStandardMaterial({
      color: 0x45c43d,
      roughness: 0.65,
      flatShading: true
    });
    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0xb7f27e,
      roughness: 0.72,
      flatShading: true
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0xf7fbff,
      emissive: 0xd4e4ff,
      emissiveIntensity: 0.25,
      roughness: 0.42,
      flatShading: true
    });
    const spikeMat = new THREE.MeshStandardMaterial({
      color: 0xeb5e24,
      emissive: 0x3b1200,
      emissiveIntensity: 0.2,
      roughness: 0.55,
      flatShading: true
    });
    const clawMat = new THREE.MeshStandardMaterial({ color: 0xfff0c9, flatShading: true });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x111a12, flatShading: true });
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xfff5db,
      emissive: 0x45320c,
      emissiveIntensity: 0.35,
      roughness: 0.5,
      flatShading: true
    });

    this.leviGroup = new THREE.Group();
    this.leviBody = new THREE.Group();
    this.leviGroup.add(this.leviBody);

    const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(0.46, 1), greenMat);
    torso.position.set(0, 0.8, 0);
    torso.scale.set(0.92, 1.05, 1.05);
    torso.rotation.x = 0.22;
    torso.castShadow = true;
    this.leviBody.add(torso);

    const belly = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), bellyMat);
    belly.position.set(0, 0.76, 0.2);
    belly.scale.set(0.84, 0.96, 0.75);
    belly.rotation.x = 0.22;
    this.leviBody.add(belly);

    this.leviHead = new THREE.Group();
    this.leviHead.position.set(0, 1.36, 0.22);
    this.leviBody.add(this.leviHead);

    const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.39, 1), greenMat);
    skull.position.set(0, 0.14, 0.08);
    skull.scale.set(0.96, 0.92, 1.05);
    skull.castShadow = true;
    this.leviHead.add(skull);

    const snout = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), greenMat);
    snout.position.set(0, 0.04, 0.42);
    snout.scale.set(0.92, 0.74, 1.02);
    snout.castShadow = true;
    this.leviHead.add(snout);

    const eyeGeo = new THREE.SphereGeometry(0.095, 7, 6);
    const pupilGeo = new THREE.SphereGeometry(0.058, 6, 5);
    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(eyeGeo, eyeWhiteMat);
      eye.position.set(side * 0.25, 0.22, 0.31);
      this.leviHead.add(eye);

      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(side * 0.28, 0.22, 0.37);
      this.leviHead.add(pupil);
    });

    // Cabelo branco estilizado de herói do Levi (sem bandana!)
    const hairCrown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35, 1), hairMat);
    hairCrown.position.set(0, 0.43, 0.04);
    hairCrown.scale.set(1.06, 0.56, 1.08);
    hairCrown.castShadow = true;
    this.leviHead.add(hairCrown);

    [
      [0, 0.58, 0.18, 0.45, 0.0, 0.15, 0.38],
      [-0.17, 0.56, 0.12, 0.25, 0.35, 0.14, 0.36],
      [0.17, 0.56, 0.12, 0.25, -0.35, 0.14, 0.36],
      [0, 0.6, -0.06, -0.38, 0.0, 0.17, 0.42],
      [-0.2, 0.52, -0.1, -0.42, 0.48, 0.14, 0.36],
      [0.2, 0.52, -0.1, -0.42, -0.48, 0.14, 0.36],
      [0, 0.46, -0.26, -0.82, 0.0, 0.15, 0.36]
    ].forEach(([hx, hy, hz, rx, rz, r, h]) => {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(r, h, 5), hairMat);
      tuft.position.set(hx, hy, hz);
      tuft.rotation.set(rx, 0, rz);
      tuft.castShadow = true;
      this.leviHead.add(tuft);
    });

    for (let i = 0; i < 4; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.25, 5), spikeMat);
      spike.position.set(0, 1.24 - i * 0.2, -0.24 - i * 0.14);
      spike.rotation.x = -0.82;
      this.leviBody.add(spike);
    }

    this.leviTail = new THREE.Group();
    this.leviTail.position.set(0, 0.56, -0.34);
    this.leviBody.add(this.leviTail);

    const tail1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.48, 7), greenMat);
    tail1.position.set(0, -0.04, -0.22);
    tail1.rotation.x = Math.PI / 2 - 0.28;
    tail1.castShadow = true;
    this.leviTail.add(tail1);

    const tail2 = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.68, 7), greenMat);
    tail2.position.set(0, -0.06, -0.68);
    tail2.rotation.x = -Math.PI / 2 - 0.18;
    tail2.castShadow = true;
    this.leviTail.add(tail2);

    for (let t = 0; t < 2; t++) {
      const tsp = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.19, 4), spikeMat);
      tsp.position.set(0, 0.13 - t * 0.04, -0.24 - t * 0.28);
      tsp.rotation.x = -0.75;
      this.leviTail.add(tsp);
    }

    this.leviLeftArm = new THREE.Group();
    this.leviLeftArm.position.set(-0.4, 0.94, 0.24);
    this.leviBody.add(this.leviLeftArm);
    const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.34, 6), greenMat);
    leftArm.position.set(0, -0.11, 0.12);
    leftArm.rotation.x = -0.58;
    this.leviLeftArm.add(leftArm);

    this.leviRightArm = new THREE.Group();
    this.leviRightArm.position.set(0.4, 0.94, 0.24);
    this.leviBody.add(this.leviRightArm);
    const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.34, 6), greenMat);
    rightArm.position.set(0, -0.11, 0.12);
    rightArm.rotation.x = -0.58;
    this.leviRightArm.add(rightArm);

    // Clava de Osso do Levi
    this.leviClubMesh = this._createClubMesh(boneMat);
    this.leviClubMesh.position.set(0.06, -0.22, 0.26);
    this.leviClubMesh.rotation.x = 0.85;
    this.leviClubMesh.visible = false;
    this.leviRightArm.add(this.leviClubMesh);

    this.leviLeftLeg = new THREE.Group();
    this.leviLeftLeg.position.set(-0.24, 0.48, 0);
    this.leviGroup.add(this.leviLeftLeg);
    const leftLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.42, 6), greenMat);
    leftLeg.position.y = -0.2;
    leftLeg.castShadow = true;
    this.leviLeftLeg.add(leftLeg);
    const leftFoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.4), greenMat);
    leftFoot.position.set(0, -0.4, 0.08);
    this.leviLeftLeg.add(leftFoot);
    [-0.08, 0.08].forEach((cx) => {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), clawMat);
      claw.rotation.x = Math.PI / 2;
      claw.position.set(cx, -0.42, 0.3);
      this.leviLeftLeg.add(claw);
    });

    this.leviRightLeg = new THREE.Group();
    this.leviRightLeg.position.set(0.24, 0.48, 0);
    this.leviGroup.add(this.leviRightLeg);
    const rightLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.42, 6), greenMat);
    rightLeg.position.y = -0.2;
    rightLeg.castShadow = true;
    this.leviRightLeg.add(rightLeg);
    const rightFoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.4), greenMat);
    rightFoot.position.set(0, -0.4, 0.08);
    this.leviRightLeg.add(rightFoot);
    [-0.08, 0.08].forEach((cx) => {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), clawMat);
      claw.rotation.x = Math.PI / 2;
      claw.position.set(cx, -0.42, 0.3);
      this.leviRightLeg.add(claw);
    });
  }

  _buildEnzoModel() {
    const blueMat = new THREE.MeshStandardMaterial({
      color: 0x22b5eb,
      roughness: 0.62,
      flatShading: true
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0x4dd5ff,
      roughness: 0.58,
      side: THREE.DoubleSide,
      flatShading: true
    });
    const bellyMat = new THREE.MeshStandardMaterial({
      color: 0xb0f2ff,
      roughness: 0.7,
      flatShading: true
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffce30,
      emissive: 0x4f3200,
      emissiveIntensity: 0.25,
      roughness: 0.55,
      flatShading: true
    });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x101820, flatShading: true });
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xfff5db,
      emissive: 0x45320c,
      emissiveIntensity: 0.35,
      roughness: 0.5,
      flatShading: true
    });

    this.enzoGroup = new THREE.Group();
    this.enzoBody = new THREE.Group();
    this.enzoGroup.add(this.enzoBody);

    const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), blueMat);
    torso.position.set(0, 0.84, 0);
    torso.scale.set(0.9, 1.0, 1.15);
    torso.rotation.x = 0.28;
    torso.castShadow = true;
    this.enzoBody.add(torso);

    const belly = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), bellyMat);
    belly.position.set(0, 0.8, 0.2);
    belly.scale.set(0.82, 0.94, 0.74);
    belly.rotation.x = 0.28;
    this.enzoBody.add(belly);

    // Cachecol amarelo voador do Enzo
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 6, 12), goldMat);
    scarf.rotation.x = Math.PI / 2 + 0.14;
    scarf.position.set(0, 1.18, 0.15);
    this.enzoBody.add(scarf);

    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.05), goldMat);
    scarfTail.position.set(0, 1.08, -0.2);
    scarfTail.rotation.x = -0.85;
    this.enzoBody.add(scarfTail);

    // Cabeça + crista + bico estilizado
    this.enzoHead = new THREE.Group();
    this.enzoHead.position.set(0, 1.36, 0.22);
    this.enzoBody.add(this.enzoHead);

    const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), blueMat);
    skull.position.set(0, 0.14, 0.08);
    skull.castShadow = true;
    this.enzoHead.add(skull);

    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.64, 4), goldMat);
    crest.rotation.x = -Math.PI / 2.6;
    crest.position.set(0, 0.36, -0.24);
    this.enzoHead.add(crest);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.56, 5), goldMat);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.08, 0.52);
    beak.castShadow = true;
    this.enzoHead.add(beak);

    const eyeGeo = new THREE.SphereGeometry(0.088, 7, 6);
    const pupilGeo = new THREE.SphereGeometry(0.052, 6, 5);
    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(eyeGeo, eyeWhiteMat);
      eye.position.set(side * 0.24, 0.2, 0.28);
      this.enzoHead.add(eye);

      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(side * 0.27, 0.2, 0.34);
      this.enzoHead.add(pupil);
    });

    // Asas articuladas do Enzo
    this.enzoLeftWing = new THREE.Group();
    this.enzoLeftWing.position.set(-0.36, 0.98, 0.05);
    this.enzoBody.add(this.enzoLeftWing);
    const wingBladeL = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.56), wingMat);
    wingBladeL.position.set(-0.48, 0, -0.05);
    wingBladeL.castShadow = true;
    this.enzoLeftWing.add(wingBladeL);

    const wingTipL = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 4), blueMat);
    wingTipL.rotation.z = Math.PI / 2;
    wingTipL.position.set(-1.12, 0, -0.05);
    this.enzoLeftWing.add(wingTipL);

    this.enzoRightWing = new THREE.Group();
    this.enzoRightWing.position.set(0.36, 0.98, 0.05);
    this.enzoBody.add(this.enzoRightWing);
    const wingBladeR = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.56), wingMat);
    wingBladeR.position.set(0.48, 0, -0.05);
    wingBladeR.castShadow = true;
    this.enzoRightWing.add(wingBladeR);

    const wingTipR = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 4), blueMat);
    wingTipR.rotation.z = -Math.PI / 2;
    wingTipR.position.set(1.12, 0, -0.05);
    this.enzoRightWing.add(wingTipR);

    // Clava do Enzo
    this.enzoRightArm = new THREE.Group();
    this.enzoRightArm.position.set(0.34, 0.86, 0.28);
    this.enzoBody.add(this.enzoRightArm);
    this.enzoClubMesh = this._createClubMesh(boneMat);
    this.enzoClubMesh.position.set(0.06, -0.18, 0.24);
    this.enzoClubMesh.rotation.x = 0.85;
    this.enzoClubMesh.visible = false;
    this.enzoRightArm.add(this.enzoClubMesh);

    // Cauda fina e perninhas
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.72, 6), blueMat);
    tail.position.set(0, 0.62, -0.56);
    tail.rotation.x = -Math.PI / 2 - 0.12;
    this.enzoBody.add(tail);

    this.enzoLeftLeg = new THREE.Group();
    this.enzoLeftLeg.position.set(-0.2, 0.48, 0);
    this.enzoGroup.add(this.enzoLeftLeg);
    const eLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.42, 6), goldMat);
    eLegL.position.y = -0.21;
    this.enzoLeftLeg.add(eLegL);
    const eFootL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.34), goldMat);
    eFootL.position.set(0, -0.41, 0.08);
    this.enzoLeftLeg.add(eFootL);

    this.enzoRightLeg = new THREE.Group();
    this.enzoRightLeg.position.set(0.2, 0.48, 0);
    this.enzoGroup.add(this.enzoRightLeg);
    const eLegR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.42, 6), goldMat);
    eLegR.position.y = -0.21;
    this.enzoRightLeg.add(eLegR);
    const eFootR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.34), goldMat);
    eFootR.position.set(0, -0.41, 0.08);
    this.enzoRightLeg.add(eFootR);
  }

  _createClubMesh(boneMat) {
    const club = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.12, 0.96, 6), boneMat);
    shaft.position.y = 0.42;
    shaft.castShadow = true;
    club.add(shaft);

    const knobA = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), boneMat);
    knobA.position.set(-0.1, 0.88, 0);
    club.add(knobA);

    const knobB = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), boneMat);
    knobB.position.set(0.1, 0.88, 0);
    club.add(knobB);
    return club;
  }

  _buildSharedClubEffects() {
    this.clubAura = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.78, 16),
      new THREE.MeshBasicMaterial({
        color: 0xffd23f,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      })
    );
    this.clubAura.rotation.x = -Math.PI / 2;
    this.clubAura.position.y = 0.06;
    this.clubAura.visible = false;
    this.root.add(this.clubAura);

    this.clubWaveMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.05, 18),
      new THREE.MeshBasicMaterial({
        color: 0xffe875,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      })
    );
    this.clubWaveMesh.rotation.x = -Math.PI / 2;
    this.clubWaveMesh.position.y = 0.35;
    this.clubWaveMesh.visible = false;
    this.root.add(this.clubWaveMesh);

    this.shadowMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.58, 16),
      new THREE.MeshBasicMaterial({
        color: 0x0b140d,
        transparent: true,
        opacity: 0.4,
        depthWrite: false
      })
    );
    this.shadowMesh.rotation.x = -Math.PI / 2;
    this.scene.add(this.shadowMesh);

    this.shadowRingMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.52, 0.64, 18),
      new THREE.MeshBasicMaterial({
        color: 0x6ef2ff,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    this.shadowRingMesh.rotation.x = -Math.PI / 2;
    this.shadowRingMesh.visible = false;
    this.scene.add(this.shadowRingMesh);

    this.companionShadowMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.45, 14),
      new THREE.MeshBasicMaterial({
        color: 0x0b140d,
        transparent: true,
        opacity: 0.3,
        depthWrite: false
      })
    );
    this.companionShadowMesh.rotation.x = -Math.PI / 2;
    this.companionShadowMesh.visible = false;
    this.scene.add(this.companionShadowMesh);

    this.shieldMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.02, 1),
      new THREE.MeshBasicMaterial({
        color: 0x4ef2ff,
        wireframe: true,
        transparent: true,
        opacity: 0.55
      })
    );
    this.shieldMesh.position.y = 0.95;
    this.shieldMesh.visible = false;
    this.root.add(this.shieldMesh);

    this.superAuraMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.68, 0.95, 18),
      new THREE.MeshBasicMaterial({
        color: 0x4fff88,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      })
    );
    this.superAuraMesh.rotation.x = -Math.PI / 2;
    this.superAuraMesh.position.y = 0.1;
    this.superAuraMesh.visible = false;
    this.root.add(this.superAuraMesh);
  }

  _initDustPool() {
    const dustGeo = new THREE.IcosahedronGeometry(0.16, 0);
    for (let i = 0; i < DUST_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xd6ba92,
        transparent: true,
        opacity: 0.72
      });
      const mesh = new THREE.Mesh(dustGeo, mat);
      mesh.visible = false;
      this.dustGroup.add(mesh);
      this.dustPool.push({
        active: false,
        mesh,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.36
      });
    }
  }

  setActiveHero(heroId, keepPosition = true) {
    const targetHero = heroId === 'enzo' ? 'enzo' : 'levi';
    const prevHero = this.activeHero;
    this.activeHero = targetHero;

    const activeGroup = targetHero === 'enzo' ? this.enzoGroup : this.leviGroup;
    const partnerGroup = targetHero === 'enzo' ? this.leviGroup : this.enzoGroup;

    if (keepPosition && prevHero !== targetHero) {
      this.activeMount.scale.set(1.16, 0.86, 1.16);
    }

    this.activeMount.add(activeGroup);
    this.companionMount.add(partnerGroup);
    activeGroup.scale.set(1, 1, 1);
    partnerGroup.scale.set(1, 1, 1);
    activeGroup.rotation.y = this.facingYaw;
    partnerGroup.rotation.y = this.compYaw;

    this._syncClubVisuals();
  }

  swapHero() {
    const next = this.activeHero === 'levi' ? 'enzo' : 'levi';
    this.setActiveHero(next, true);
    this.airFlapsLeft = this.activeHero === 'enzo' ? this.maxAirFlaps : 0;
    return this.activeHero;
  }

  setCompanionEnabled(enabled) {
    this.companionEnabled = Boolean(enabled);
    this.companionRoot.visible = this.companionEnabled;
    if (!this.companionEnabled) {
      this.companionShadowMesh.visible = false;
    } else {
      this.companionRoot.position.set(
        this.position.x + (this.activeHero === 'levi' ? -1.35 : 1.35),
        this.position.y + (this.activeHero === 'levi' ? 1.5 : 0),
        Math.min(14.0, this.position.z + 1.35)
      );
    }
  }

  _syncClubVisuals() {
    const hasClub = this.clubTimer > 0;
    this.leviClubMesh.visible = hasClub && this.activeHero === 'levi';
    this.enzoClubMesh.visible = hasClub && this.activeHero === 'enzo';
    this.clubAura.visible = hasClub;
  }

  _spawnDust(surfaceMaterial) {
    const slot = this.dustPool.find((d) => !d.active);
    if (!slot) return;
    slot.active = true;
    slot.life = slot.maxLife;
    const color =
      surfaceMaterial === 'ice'
        ? 0xdff8ff
        : surfaceMaterial === 'wood'
          ? 0xb58656
          : 0xd4b992;
    slot.mesh.material.color.setHex(color);
    slot.mesh.material.opacity = 0.7;
    slot.mesh.position.set(
      this.position.x + (Math.random() - 0.5) * 0.4,
      this.position.y + 0.12,
      this.position.z + (Math.random() - 0.5) * 0.35
    );
    slot.mesh.scale.setScalar(0.75);
    slot.mesh.visible = true;
    slot.vx = (Math.random() - 0.5) * 1.1;
    slot.vy = 0.9 + Math.random() * 0.7;
    slot.vz = (Math.random() - 0.5) * 1.1;
  }

  _updateDustPool(dt) {
    for (let i = 0; i < this.dustPool.length; i++) {
      const d = this.dustPool[i];
      if (!d.active) continue;
      d.life -= dt;
      if (d.life <= 0) {
        d.active = false;
        d.mesh.visible = false;
        continue;
      }
      const t = 1 - d.life / d.maxLife;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
      d.mesh.scale.setScalar(0.75 + t * 0.8);
      d.mesh.material.opacity = (1 - t) * 0.65;
    }
  }

  reset(heroId = 'levi', companionEnabled = false, spawnPos = null) {
    const sx = spawnPos ? spawnPos.x : 0;
    const sy = spawnPos ? spawnPos.y : 0;
    const sz = spawnPos ? spawnPos.z : 1.5;

    this.position.set(sx, sy, sz);
    this.velocity.set(0, 0, 0);
    this.lastSafePos.set(sx, sy, sz);
    this.onGround = true;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.airFlapsLeft = heroId === 'enzo' ? this.maxAirFlaps : 0;
    this.flapAnimTimer = 0;
    this.hearts = 5;
    this.maxHearts = 5;
    this.invulnTimer = 0;
    this.clubTimer = 0;
    this.shieldTimer = 0;
    this.superPowerTimer = 0;
    this.swingTimer = 0;
    this.swingCooldown = 0;
    this.waveTimer = 0;
    this.boostTimer = 0;
    this.boostSoundCooldown = 0;
    this.updraftSoundCooldown = 0;
    this.platformVx = 0;
    this.platformVz = 0;
    this.dustTimer = 0;
    this.facingYaw = Math.PI;
    this.compYaw = Math.PI;

    this.activeMount.visible = true;
    this.activeMount.scale.set(1, 1, 1);
    this.clubAura.visible = false;
    this.clubWaveMesh.visible = false;
    this.shieldMesh.visible = false;
    this.superAuraMesh.visible = false;
    this.currentGroundMaterial = 'dirt';
    this._prevMoveDirX = 0;
    this._prevMoveDirZ = -1;
    this.shadowMesh.position.set(sx, sy + 0.04, sz);
    this.shadowMesh.visible = true;
    this.shadowRingMesh.position.set(sx, sy + 0.045, sz);
    this.shadowRingMesh.visible = false;
    this.companionShadowMesh.visible = false;

    this.setActiveHero(heroId, false);
    this.setCompanionEnabled(companionEnabled);

    for (let i = 0; i < this.dustPool.length; i++) {
      this.dustPool[i].active = false;
      this.dustPool[i].mesh.visible = false;
    }
  }

  requestJump() {
    // Se está jogando com o Enzo no ar, permite bater asas para planar/subir!
    if (!this.onGround && this.coyoteTimer <= 0 && this.activeHero === 'enzo' && this.airFlapsLeft > 0) {
      this.velocity.y = 8.4;
      this.airFlapsLeft--;
      this.flapAnimTimer = 0.28;
      this.activeMount.scale.set(1.16, 0.88, 1.16);
      this.soundFX.playWingFlap();
      return;
    }
    this.jumpBufferTimer = 0.13;
  }

  activateClub(duration = 8.0) {
    this.clubTimer = Math.max(this.clubTimer, duration);
    this._syncClubVisuals();
  }

  activateShield(duration = 12.0) {
    this.shieldTimer = Math.max(this.shieldTimer, duration);
    this.shieldMesh.visible = true;
  }

  activateSuperPower(duration = 10.0) {
    this.superPowerTimer = Math.max(this.superPowerTimer, duration);
    this.superAuraMesh.visible = true;
  }

  healHeart(allowBonus = true) {
    if (this.hearts < this.maxHearts) {
      this.hearts += 1;
      this.soundFX.playHeartUp();
      return { gained: true, bonusMax: false };
    }
    if (allowBonus && this.maxHearts < 6) {
      this.maxHearts = 6;
      this.hearts = 6;
      this.soundFX.playHeartUp();
      return { gained: true, bonusMax: true };
    }
    return { gained: false, bonusMax: false };
  }

  triggerClubSwing() {
    if (this.clubTimer <= 0 || this.swingCooldown > 0) return false;
    this.swingTimer = 0.34;
    this.swingCooldown = 0.36;
    this.waveTimer = 0.28;
    this.clubWaveMesh.visible = true;
    this.clubWaveMesh.scale.setScalar(0.7);
    this.soundFX.playClubSwing();
    return true;
  }

  isClubActive() {
    return this.clubTimer > 0;
  }

  isClubSwinging() {
    return this.swingTimer > 0;
  }

  takeDamage() {
    if (this.invulnTimer > 0) return false;
    if (this.shieldTimer > 0) {
      this.shieldTimer = 0;
      this.shieldMesh.visible = false;
      this.invulnTimer = 1.5;
      this.velocity.y = Math.max(this.velocity.y, 4.5);
      this.onGround = false;
      this.soundFX.playShieldBreak();
      return 'shielded';
    }
    this.hearts = Math.max(0, this.hearts - 1);
    this.invulnTimer = 1.65;
    this.velocity.y = Math.max(this.velocity.y, 5.2);
    this.onGround = false;
    this.soundFX.playDamage();
    return true;
  }

  respawnAtSafeSpot(fallbackPos = null) {
    const safe = this.lastSafePos || fallbackPos;
    if (safe) {
      this.position.copy(safe);
    }
    this.position.y += 0.35;
    this.velocity.set(0, 0, 0);
    this.platformVx = 0;
    this.platformVz = 0;
    this.boostTimer = 0;
    this.airFlapsLeft = this.activeHero === 'enzo' ? this.maxAirFlaps : 0;
    this.onGround = false;
  }

  update(dt, moveInput, levelBuilder, bossPos, windPushX = 0, barrierCallbacks = null) {
    const elapsed = performance.now() / 1000;
    this._updateDustPool(dt);

    if (this.invulnTimer > 0) {
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      this.activeMount.visible = Math.floor(this.invulnTimer * 16) % 2 === 0;
    } else {
      this.activeMount.visible = true;
    }

    if (this.clubTimer > 0) {
      this.clubTimer = Math.max(0, this.clubTimer - dt);
      this.clubAura.rotation.z += dt * 3.5;
      const pulse = 1 + Math.sin(elapsed * 12) * 0.12;
      this.clubAura.scale.setScalar(pulse);
      if (this.clubTimer <= 0) {
        this._syncClubVisuals();
      }
    }

    if (this.shieldTimer > 0) {
      this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      this.shieldMesh.visible = true;
      this.shieldMesh.rotation.y += dt * 1.8;
      this.shieldMesh.rotation.x += dt * 0.9;
      const sp = 1 + Math.sin(elapsed * 7) * 0.05;
      this.shieldMesh.scale.setScalar(sp);
      if (this.shieldTimer <= 0) {
        this.shieldMesh.visible = false;
      }
    }

    if (this.superPowerTimer > 0) {
      this.superPowerTimer = Math.max(0, this.superPowerTimer - dt);
      this.superAuraMesh.visible = true;
      this.superAuraMesh.rotation.z -= dt * 4.5;
      const sa = 1 + Math.sin(elapsed * 10) * 0.14;
      this.superAuraMesh.scale.setScalar(sa);
      if (this.superPowerTimer <= 0) {
        this.superAuraMesh.visible = false;
      }
    }

    if (this.waveTimer > 0) {
      this.waveTimer = Math.max(0, this.waveTimer - dt);
      const p = 1 - this.waveTimer / 0.28;
      this.clubWaveMesh.scale.setScalar(0.7 + p * 2.0);
      this.clubWaveMesh.material.opacity = (1 - p) * 0.85;
      if (this.waveTimer <= 0) {
        this.clubWaveMesh.visible = false;
      }
    }

    if (this.flapAnimTimer > 0) this.flapAnimTimer = Math.max(0, this.flapAnimTimer - dt);
    if (this.swingTimer > 0) this.swingTimer = Math.max(0, this.swingTimer - dt);
    if (this.swingCooldown > 0) this.swingCooldown = Math.max(0, this.swingCooldown - dt);
    if (this.boostTimer > 0) this.boostTimer = Math.max(0, this.boostTimer - dt);
    if (this.boostSoundCooldown > 0) this.boostSoundCooldown = Math.max(0, this.boostSoundCooldown - dt);
    if (this.updraftSoundCooldown > 0) this.updraftSoundCooldown = Math.max(0, this.updraftSoundCooldown - dt);

    const speedMult =
      (this.boostTimer > 0 ? 1.65 : 1.0) * (this.superPowerTimer > 0 ? 1.32 : 1.0);
    const targetVx = moveInput.x * this.moveSpeed * speedMult;
    const targetVz = moveInput.z * this.moveSpeed * speedMult;

    const isOnIce =
      levelBuilder.config.isSlippery ||
      (this.onGround && this.currentGroundMaterial === 'ice');

    if (isOnIce && this.onGround) {
      const hasInput = Math.abs(moveInput.x) > 0.05 || Math.abs(moveInput.z) > 0.05;
      const rate = hasInput ? 11.5 : 3.4;
      const blend = 1 - Math.exp(-rate * dt);
      this.velocity.x = THREE.MathUtils.lerp(this.velocity.x, targetVx, blend);
      this.velocity.z = THREE.MathUtils.lerp(this.velocity.z, targetVz, blend);
    } else {
      this.velocity.x = targetVx;
      this.velocity.z = targetVz;
    }

    const vx = this.velocity.x + windPushX + (this.onGround ? this.platformVx : 0);
    const vz = this.velocity.z + (this.onGround ? this.platformVz : 0);

    this.position.x += vx * dt;
    this.position.z += vz * dt;

    if (bossPos) {
      const dx = this.position.x - bossPos.x;
      const dz = this.position.z - bossPos.z;
      const dist = Math.hypot(dx, dz);
      const minBossDist = levelBuilder.config.layoutType === 'bossArena' ? 2.85 : 1.85;
      if (dist < minBossDist && dist > 0.001) {
        this.position.x = bossPos.x + (dx / dist) * minBossDist;
        this.position.z = bossPos.z + (dz / dist) * minBossDist;
      }
    }

    // Barreiras interativas (Fase 3 fogo/cristais de água, Fase 5 muros de gelo quebráveis)
    levelBuilder.resolveBarrierCollisions(this.position, this, barrierCallbacks);

    if (
      !levelBuilder.config.hasEdgeDrop ||
      levelBuilder.config.layoutType === 'bossArena' ||
      levelBuilder.config.layoutType === 'hubIsland'
    ) {
      levelBuilder.clampPositionToSafeBounds(this.position);
    } else {
      this.position.z = Math.max(-72.0, Math.min(3.5, this.position.z));
    }

    const activeFlaps = this.superPowerTimer > 0 ? this.maxAirFlaps + 1 : this.maxAirFlaps;
    if (this.onGround) {
      this.coyoteTimer = 0.14;
      this.airFlapsLeft = this.activeHero === 'enzo' ? activeFlaps : 0;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      const jumpMult = this.superPowerTimer > 0 ? 1.18 : 1.0;
      this.velocity.y = (this.activeHero === 'enzo' ? 10.6 : this.jumpSpeed) * jumpMult;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.activeMount.scale.set(0.84, 1.22, 0.84);
      this.soundFX.playJump();
    }

    const wasOnGround = this.onGround;
    const prevY = this.position.y;

    const effGravity =
      !this.onGround && this.activeHero === 'enzo' && this.velocity.y < 0
        ? this.gravity * 0.54
        : this.gravity;
    this.velocity.y -= effGravity * dt;
    if (!this.onGround && this.activeHero === 'enzo') {
      this.velocity.y = Math.max(this.velocity.y, -4.4);
    }
    this.position.y += this.velocity.y * dt;

    // 1. Cogumelos-Mola e Gêiseres (Bounce Pads)
    const bounceImpulse = levelBuilder.tryTriggerBouncePad(
      this.position.x,
      this.position.y,
      this.position.z,
      this.velocity.y
    );
    if (bounceImpulse > 0) {
      this.velocity.y = bounceImpulse;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.airFlapsLeft = this.activeHero === 'enzo' ? this.maxAirFlaps : 0;
      this.activeMount.scale.set(0.82, 1.28, 0.82);
      this.soundFX.playBounce();
      this._spawnDust('dirt');
    }

    // 2. Correntes de Ar Ascendentes (Fase 4 - recarregam asas e levantam o dino)
    const updraft = levelBuilder.getUpdraftAt(this.position.x, this.position.y, this.position.z);
    if (updraft) {
      this.velocity.y = Math.max(this.velocity.y, updraft.liftSpeed);
      this.onGround = false;
      this.airFlapsLeft = this.activeHero === 'enzo' ? this.maxAirFlaps : 0;
      if (this.updraftSoundCooldown <= 0) {
        this.soundFX.playUpdraft();
        this.updraftSoundCooldown = 0.55;
      }
    }

    // 3. Pouso em plataformas (incluindo plataformas elevadas one-way e jangadas móveis!)
    const surface = levelBuilder.getSurfaceAt(this.position.x, this.position.z, prevY);
    this.platformVx = 0;
    this.platformVz = 0;

    if (surface.hasGround && !updraft) {
      if (wasOnGround && this.velocity.y <= 0 && Math.abs(prevY - surface.y) < 0.85) {
        this.position.y = surface.y;
        this.velocity.y = 0;
        this.onGround = true;
        this.platformVx = surface.vx || 0;
        this.platformVz = surface.vz || 0;
      } else if (this.velocity.y <= 0 && prevY >= surface.y - 0.55 && this.position.y <= surface.y) {
        this.position.y = surface.y;
        this.velocity.y = 0;
        this.onGround = true;
        this.platformVx = surface.vx || 0;
        this.platformVz = surface.vz || 0;
        if (!wasOnGround) {
          this.activeMount.scale.set(1.18, 0.82, 1.18);
          this._spawnDust(surface.material);
        }
      } else if (this.position.y > surface.y + 0.08) {
        this.onGround = false;
      }
    } else if (!updraft) {
      this.onGround = false;
    }

    // 4. Faixas Turbo de Gelo (Fase 5)
    if (this.onGround) {
      const boostPad = levelBuilder.getBoostAt(this.position.x, this.position.y, this.position.z);
      if (boostPad) {
        this.boostTimer = 1.25;
        if (this.boostSoundCooldown <= 0) {
          this.soundFX.playBoost();
          this.boostSoundCooldown = 0.7;
          this._spawnDust('ice');
        }
      }
    }

    if (surface.hasGround) {
      this.currentGroundMaterial = surface.material || 'dirt';
    }

    // 5. Atualiza sombra projetada e anel de aterrissagem no chão abaixo do jogador
    const shadowSurf = levelBuilder.getSurfaceAt(this.position.x, this.position.z, this.position.y + 0.4);
    if (shadowSurf.hasGround) {
      const alt = Math.max(0, this.position.y - shadowSurf.y);
      const sScale = Math.max(0.45, 1.0 - alt * 0.065);
      this.shadowMesh.position.set(this.position.x, shadowSurf.y + 0.04, this.position.z);
      this.shadowMesh.scale.setScalar(sScale);
      this.shadowMesh.material.opacity = Math.max(0.16, 0.42 - alt * 0.03);
      this.shadowMesh.visible = true;

      if (alt > 0.25) {
        this.shadowRingMesh.position.set(this.position.x, shadowSurf.y + 0.046, this.position.z);
        this.shadowRingMesh.scale.setScalar(Math.max(0.65, 1.05 - alt * 0.04));
        this.shadowRingMesh.material.color.setHex(this.activeHero === 'enzo' ? 0x6ef2ff : 0xffdf6b);
        this.shadowRingMesh.material.opacity = Math.min(0.85, 0.25 + alt * 0.14);
        this.shadowRingMesh.visible = true;
      } else {
        this.shadowRingMesh.visible = false;
      }
    } else {
      this.shadowMesh.visible = false;
      this.shadowRingMesh.visible = false;
    }

    // 6. Checkpoint seguro garantido (apenas piso sólido estático longe das bordas!)
    if (this.onGround && surface.hasGround && surface.isSafeLedge) {
      this.lastSafePos.set(this.position.x, surface.y, this.position.z);
    }

    // 7. Recuperação anti-soft-lock: NUNCA permite cair no infinito em nenhuma fase
    const refY = levelBuilder.getSafeFloorRefY(this.position.x, this.position.z);
    const fellIntoHazard = this.position.y < refY - 2.4 || this.position.y < -8.0;

    const surfaceMat = surface.hasGround ? surface.material : levelBuilder.getSurfaceMaterial(this.position.z);
    this._animateActiveHero(dt, elapsed, this.velocity.x, this.velocity.z, surfaceMat);
    this._updateCompanion(dt, elapsed, levelBuilder);

    return { fellIntoHazard };
  }

  _animateActiveHero(dt, elapsed, vx, vz, surfaceMaterial) {
    const speed = Math.hypot(vx, vz);
    if (speed > 0.25) {
      const dirX = vx / speed;
      const dirZ = vz / speed;
      const dot = dirX * this._prevMoveDirX + dirZ * this._prevMoveDirZ;
      if (this.onGround && speed > 2.2 && dot < 0.45 && this.dustTimer <= 0.05) {
        this._spawnDust(surfaceMaterial);
        this.dustTimer = 0.09;
      }
      this._prevMoveDirX = dirX;
      this._prevMoveDirZ = dirZ;

      const targetYaw = Math.atan2(vx, vz);
      let diff = targetYaw - this.facingYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.facingYaw += diff * Math.min(1, dt * 14);
    }

    this.activeMount.scale.x += (1 - this.activeMount.scale.x) * Math.min(1, dt * 12);
    this.activeMount.scale.y += (1 - this.activeMount.scale.y) * Math.min(1, dt * 12);
    this.activeMount.scale.z += (1 - this.activeMount.scale.z) * Math.min(1, dt * 12);

    if (this.activeHero === 'levi') {
      this.leviGroup.rotation.y = this.facingYaw;
      this._animateLeviRig(this.leviBody, this.leviTail, this.leviLeftLeg, this.leviRightLeg, this.leviLeftArm, this.leviRightArm, dt, elapsed, speed, this.onGround, true);
    } else {
      this.enzoGroup.rotation.y = this.facingYaw;
      this._animateEnzoRig(dt, elapsed, speed, this.onGround, true);
    }

    if (this.onGround && speed > 0.45) {
      this.soundFX.playStep(surfaceMaterial);
      this.dustTimer -= dt;
      if (this.dustTimer <= 0) {
        this._spawnDust(surfaceMaterial);
        this.dustTimer = 0.11;
      }
    }
  }

  _animateLeviRig(body, tail, legL, legR, armL, armR, dt, elapsed, speed, grounded, allowClubSwing) {
    if (grounded && speed > 0.45) {
      const cycle = allowClubSwing
        ? (this.walkCycle += dt * speed * 2.2)
        : (this.compWalkCycle += dt * speed * 2.2);
      const swing = Math.sin(cycle) * 0.65;
      legL.rotation.x = swing;
      legR.rotation.x = -swing;
      body.position.y = Math.abs(Math.sin(cycle)) * 0.08;
      tail.rotation.y = Math.sin(cycle) * 0.32;
      armL.rotation.x = -swing * 0.35;
    } else if (!grounded) {
      legL.rotation.x = -0.35;
      legR.rotation.x = 0.35;
      body.position.y = 0;
    } else {
      legL.rotation.x *= 0.82;
      legR.rotation.x *= 0.82;
      body.position.y = Math.sin(elapsed * 4) * 0.03;
      tail.rotation.y = Math.sin(elapsed * 3) * 0.12;
    }

    if (allowClubSwing && this.swingTimer > 0) {
      const p = 1 - this.swingTimer / 0.34;
      armR.rotation.x = -1.6 + Math.sin(p * Math.PI) * 2.4;
      armR.rotation.y = Math.sin(p * Math.PI) * 0.8;
    } else if (allowClubSwing && this.clubTimer > 0) {
      armR.rotation.x = -0.35 + Math.sin(elapsed * 8) * 0.12;
      armR.rotation.y = 0;
    } else {
      armR.rotation.x = -armL.rotation.x;
      armR.rotation.y = 0;
    }
  }

  _animateEnzoRig(dt, elapsed, speed, grounded, isPlayer) {
    const isFlapping = isPlayer && (!grounded || this.flapAnimTimer > 0);
    const wingFreq = isFlapping ? 15 : !grounded ? 8 : 5;
    const wingAmp = isFlapping ? 0.72 : !grounded ? 0.45 : 0.22;
    const flap = Math.sin(elapsed * wingFreq) * wingAmp + (isFlapping ? 0.15 : 0.22);

    this.enzoLeftWing.rotation.z = flap;
    this.enzoRightWing.rotation.z = -flap;

    if (grounded && speed > 0.45) {
      const cycle = isPlayer
        ? (this.walkCycle += dt * speed * 2.1)
        : (this.compWalkCycle += dt * speed * 2.1);
      const swing = Math.sin(cycle) * 0.55;
      this.enzoLeftLeg.rotation.x = swing;
      this.enzoRightLeg.rotation.x = -swing;
      this.enzoBody.position.y = Math.abs(Math.sin(cycle)) * 0.07;
    } else if (!grounded) {
      this.enzoLeftLeg.rotation.x = -0.4;
      this.enzoRightLeg.rotation.x = -0.2;
      this.enzoBody.position.y = Math.sin(elapsed * 6) * 0.05;
    } else {
      this.enzoLeftLeg.rotation.x *= 0.82;
      this.enzoRightLeg.rotation.x *= 0.82;
      this.enzoBody.position.y = Math.sin(elapsed * 4.5) * 0.04;
    }

    if (isPlayer && this.swingTimer > 0) {
      const p = 1 - this.swingTimer / 0.34;
      this.enzoRightArm.rotation.x = -1.6 + Math.sin(p * Math.PI) * 2.4;
    } else if (isPlayer && this.clubTimer > 0) {
      this.enzoRightArm.rotation.x = -0.35 + Math.sin(elapsed * 8) * 0.12;
    } else {
      this.enzoRightArm.rotation.x = 0;
    }
  }

  _updateCompanion(dt, elapsed, levelBuilder) {
    if (!this.companionEnabled) {
      this.companionRoot.visible = false;
      return;
    }
    this.companionRoot.visible = true;

    const px = this.position.x;
    const py = this.position.y;
    const pz = this.position.z;

    const backX = -Math.sin(this.facingYaw) * 1.25;
    const backZ = -Math.cos(this.facingYaw) * 1.25;
    const sideAngle = this.facingYaw + Math.PI * 0.5;
    const sideSign = this.activeHero === 'levi' ? -1.15 : 1.15;

    const tx = px + backX + Math.sin(sideAngle) * sideSign;
    const tz = pz + backZ + Math.cos(sideAngle) * sideSign;

    let ty = py;
    let compGrounded = true;

    if (this.activeHero === 'levi') {
      // Enzo voa suavemente acompanhando o primo Levi
      ty = py + 1.45 + Math.sin(elapsed * 4.2) * 0.18;
      compGrounded = false;
    } else {
      // Levi acompanha na superfície segura ou pula ao lado
      const surf = levelBuilder.getSurfaceAt(tx, tz, py + 1.5);
      if (!surf.hasGround) {
        ty = py + 0.45 + Math.sin(elapsed * 5.0) * 0.14;
        compGrounded = false;
      } else {
        ty = surf.y;
        compGrounded = true;
      }
    }

    const prevX = this.companionRoot.position.x;
    const prevZ = this.companionRoot.position.z;
    const blend = 1 - Math.exp(-6.5 * dt);

    this.companionRoot.position.x = THREE.MathUtils.lerp(prevX, tx, blend);
    this.companionRoot.position.y = THREE.MathUtils.lerp(this.companionRoot.position.y, ty, blend * 1.15);
    this.companionRoot.position.z = THREE.MathUtils.lerp(prevZ, tz, blend);

    const mvX = (this.companionRoot.position.x - prevX) / Math.max(0.001, dt);
    const mvZ = (this.companionRoot.position.z - prevZ) / Math.max(0.001, dt);
    const compSpeed = Math.hypot(mvX, mvZ);

    const targetYaw = compSpeed > 0.35 ? Math.atan2(mvX, mvZ) : this.facingYaw;
    let diff = targetYaw - this.compYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.compYaw += diff * Math.min(1, dt * 10);

    if (this.activeHero === 'levi') {
      this.enzoGroup.rotation.y = this.compYaw;
      this._animateEnzoRig(dt, elapsed, compSpeed, compGrounded, false);
    } else {
      this.leviGroup.rotation.y = this.compYaw;
      this._animateLeviRig(
        this.leviBody,
        this.leviTail,
        this.leviLeftLeg,
        this.leviRightLeg,
        this.leviLeftArm,
        this.leviRightArm,
        dt,
        elapsed,
        compSpeed,
        compGrounded,
        false
      );
    }

    const compSurf = levelBuilder.getSurfaceAt(
      this.companionRoot.position.x,
      this.companionRoot.position.z,
      this.companionRoot.position.y + 1.0
    );
    if (compSurf.hasGround) {
      const compAlt = Math.max(0, this.companionRoot.position.y - compSurf.y);
      this.companionShadowMesh.position.set(
        this.companionRoot.position.x,
        compSurf.y + 0.038,
        this.companionRoot.position.z
      );
      this.companionShadowMesh.scale.setScalar(Math.max(0.45, 1.0 - compAlt * 0.08));
      this.companionShadowMesh.material.opacity = Math.max(0.12, 0.3 - compAlt * 0.03);
      this.companionShadowMesh.visible = true;
    } else {
      this.companionShadowMesh.visible = false;
    }
  }
}
