import * as THREE from 'three';

const DUST_POOL_SIZE = 20;

/**
 * Gerencia o trio de amigos heróis de Massapê & Feiticeiro:
 * - Levi (dinossauro verde com cabelo branco estilizado)
 * - Enzo (dinossauro voador azul-turquesa com cachecol amarelo)
 * - Noemi (menina humana aventureira, prima de Levi e Enzo, vinda da Ilha de Feiticeiro)
 * O jogador alterna livremente entre eles enquanto os outros acompanham em formação de trio.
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

    this.companion2Root = new THREE.Group();
    this.companion2Mount = new THREE.Group();
    this.companion2Root.add(this.companion2Mount);
    this.scene.add(this.companion2Root);

    this.position = this.root.position;
    this.velocity = new THREE.Vector3();
    this.radius = 0.56;

    this.moveSpeed = 8.2;
    this.gravity = 28.0;
    this.jumpSpeed = 11.4;

    this.activeHero = 'levi'; // 'levi' | 'enzo' | 'noemi'
    this.companionEnabled = true;
    this.roster = { levi: true, enzo: false, noemi: true };
    this.companionIds = ['noemi', null];

    this.onGround = true;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.airFlapsLeft = 0;
    this.maxAirFlaps = 2;
    this.flapAnimTimer = 0;
    this.climbBoostCooldown = 0;
    this.climbSpinTimer = 0;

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
    this.comp2WalkCycle = 0;
    this.dustTimer = 0;
    this.currentGroundMaterial = 'dirt';
    this._prevMoveDirX = 0;
    this._prevMoveDirZ = -1;
    this.facingYaw = Math.PI;
    this.compYaw = Math.PI;
    this.comp2Yaw = Math.PI;
    this.lastSafePos = new THREE.Vector3(0, 0, 1.5);
    this._fluidPushVec = { x: 0, z: 0 };

    this.dustGroup = new THREE.Group();
    this.scene.add(this.dustGroup);
    this.dustPool = [];

    this._buildLeviModel();
    this._buildEnzoModel();
    this._buildNoemiModel();
    this._buildSharedClubEffects();
    this._initDustPool();

    this.companionSlots = [
      {
        root: this.companionRoot,
        mount: this.companionMount,
        getYaw: () => this.compYaw,
        setYaw: (v) => {
          this.compYaw = v;
        }
      },
      {
        root: this.companion2Root,
        mount: this.companion2Mount,
        getYaw: () => this.comp2Yaw,
        setYaw: (v) => {
          this.comp2Yaw = v;
        }
      }
    ];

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

  _buildNoemiModel() {
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xe6aa82,
      roughness: 0.65,
      flatShading: true
    });
    const blushMat = new THREE.MeshStandardMaterial({
      color: 0xf28782,
      roughness: 0.72,
      flatShading: true
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x1c1412,
      roughness: 0.82,
      flatShading: true
    });
    const bandanaMat = new THREE.MeshStandardMaterial({
      color: 0x2ea7a1,
      roughness: 0.56,
      flatShading: true
    });
    const bandanaTrimMat = new THREE.MeshStandardMaterial({
      color: 0xe87a38,
      roughness: 0.56,
      flatShading: true
    });
    const featherBaseMat = new THREE.MeshStandardMaterial({
      color: 0xf5ead2,
      roughness: 0.65,
      flatShading: true
    });
    const featherTipMat = new THREE.MeshStandardMaterial({
      color: 0x804f29,
      roughness: 0.7,
      flatShading: true
    });
    const tunicMat = new THREE.MeshStandardMaterial({
      color: 0x1f8e94,
      roughness: 0.6,
      flatShading: true
    });
    const collarTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd96b43,
      roughness: 0.65,
      flatShading: true
    });
    const vestMat = new THREE.MeshStandardMaterial({
      color: 0xd8c298,
      roughness: 0.72,
      flatShading: true
    });
    const leatherMat = new THREE.MeshStandardMaterial({
      color: 0x7a4626,
      roughness: 0.74,
      flatShading: true
    });
    const scrollMat = new THREE.MeshStandardMaterial({
      color: 0xf2e3c2,
      roughness: 0.78,
      flatShading: true
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf2c846,
      roughness: 0.35,
      metalness: 0.25,
      flatShading: true
    });
    const ropeMat = new THREE.MeshStandardMaterial({
      color: 0xcbb384,
      roughness: 0.85,
      flatShading: true
    });
    const shortsMat = new THREE.MeshStandardMaterial({
      color: 0x7d6b4d,
      roughness: 0.8,
      flatShading: true
    });
    const sockMat = new THREE.MeshStandardMaterial({
      color: 0xe6dac0,
      roughness: 0.82,
      flatShading: true
    });
    const bootMat = new THREE.MeshStandardMaterial({
      color: 0x7a4d2c,
      roughness: 0.75,
      flatShading: true
    });
    const soleMat = new THREE.MeshStandardMaterial({
      color: 0x452b1a,
      roughness: 0.85,
      flatShading: true
    });
    const staffMat = new THREE.MeshStandardMaterial({
      color: 0x825530,
      roughness: 0.72,
      flatShading: true
    });
    const petMat = new THREE.MeshStandardMaterial({
      color: 0xf29f35,
      roughness: 0.52,
      flatShading: true
    });
    const petBellyMat = new THREE.MeshStandardMaterial({
      color: 0xfcd572,
      roughness: 0.58,
      flatShading: true
    });
    this.noemiStaffTipMat = new THREE.MeshStandardMaterial({
      color: 0xedd6a6,
      emissive: 0x735224,
      emissiveIntensity: 0.25,
      roughness: 0.45,
      flatShading: true
    });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x26150d, flatShading: true });
    const browMat = new THREE.MeshStandardMaterial({ color: 0x1b120e, flatShading: true });

    this.noemiGroup = new THREE.Group();
    this.noemiBody = new THREE.Group();
    this.noemiGroup.add(this.noemiBody);

    // Túnica turquesa com gola terracota e cintura delicada
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.6, 8), tunicMat);
    torso.position.set(0, 0.84, 0);
    torso.castShadow = true;
    this.noemiBody.add(torso);

    const vNeck = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.16, 4), collarTrimMat);
    vNeck.rotation.z = Math.PI;
    vNeck.position.set(0, 1.07, 0.23);
    this.noemiBody.add(vNeck);

    // Colete de exploradora bege com bolsos e pala traseira elegante
    [-0.145, 0.145].forEach((vx) => {
      const vestFront = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 0.15), vestMat);
      vestFront.position.set(vx, 0.86, 0.17);
      vestFront.castShadow = true;
      this.noemiBody.add(vestFront);

      const pocketTop = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.04), vestMat);
      pocketTop.position.set(vx, 0.96, 0.25);
      this.noemiBody.add(pocketTop);

      const pocketBot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.05), vestMat);
      pocketBot.position.set(vx, 0.74, 0.255);
      this.noemiBody.add(pocketBot);
    });

    const vestBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.16), vestMat);
    vestBack.position.set(0, 0.87, -0.14);
    vestBack.castShadow = true;
    this.noemiBody.add(vestBack);

    const vestCollar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.34), vestMat);
    vestCollar.position.set(0, 1.11, -0.02);
    this.noemiBody.add(vestCollar);

    // Shorts cáqui de exploradora + cinto trançado + bússola dourada + corda enrolada
    const shorts = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.24, 8), shortsMat);
    shorts.position.set(0, 0.52, 0);
    shorts.castShadow = true;
    this.noemiBody.add(shorts);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.295, 0.07, 8), leatherMat);
    belt.position.set(0, 0.61, 0);
    this.noemiBody.add(belt);

    const compassCase = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.045, 10), goldMat);
    compassCase.rotation.z = Math.PI / 2;
    compassCase.position.set(0.31, 0.52, 0.08);
    this.noemiBody.add(compassCase);

    const compassFace = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.052, 8), scrollMat);
    compassFace.rotation.z = Math.PI / 2;
    compassFace.position.set(0.315, 0.52, 0.08);
    this.noemiBody.add(compassFace);

    const ropeCoil = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.024, 5, 10), ropeMat);
    ropeCoil.rotation.y = Math.PI / 2;
    ropeCoil.position.set(-0.29, 0.51, 0.11);
    this.noemiBody.add(ropeCoil);

    // Alça transversal + bolsa de couro na lateral esquerda com mapas enrolados
    const strapFront = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.66, 0.04), leatherMat);
    strapFront.position.set(-0.02, 0.85, 0.24);
    strapFront.rotation.z = -0.62;
    this.noemiBody.add(strapFront);

    const strapBack = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.66, 0.04), leatherMat);
    strapBack.position.set(-0.02, 0.85, -0.225);
    strapBack.rotation.z = -0.62;
    this.noemiBody.add(strapBack);

    const satchel = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.26), leatherMat);
    satchel.position.set(-0.34, 0.56, -0.04);
    satchel.rotation.z = 0.12;
    satchel.castShadow = true;
    this.noemiBody.add(satchel);

    [-0.07, 0.03].forEach((mz) => {
      const mapScroll = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 7), scrollMat);
      mapScroll.position.set(-0.37, 0.72, -0.04 + mz);
      mapScroll.rotation.z = 0.25;
      this.noemiBody.add(mapScroll);
    });

    // Mini pterossauro dourado fofinho empoleirado no ombro esquerdo (fiel à imagem)
    const petGroup = new THREE.Group();
    petGroup.position.set(-0.29, 1.21, -0.02);
    petGroup.rotation.y = 0.25;
    this.noemiBody.add(petGroup);

    const petBody = new THREE.Mesh(new THREE.SphereGeometry(0.105, 7, 6), petMat);
    petBody.scale.set(0.85, 1.0, 1.15);
    petGroup.add(petBody);
    const petBelly = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 5), petBellyMat);
    petBelly.position.set(0, -0.02, 0.045);
    petGroup.add(petBelly);
    const petHead = new THREE.Mesh(new THREE.SphereGeometry(0.078, 7, 6), petMat);
    petHead.position.set(0, 0.11, 0.05);
    petGroup.add(petHead);
    const petBeak = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.14, 4), petBellyMat);
    petBeak.rotation.x = Math.PI / 2;
    petBeak.position.set(0, 0.1, 0.15);
    petGroup.add(petBeak);
    const petCrest = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), petMat);
    petCrest.rotation.x = -0.85;
    petCrest.position.set(0, 0.17, -0.02);
    petGroup.add(petCrest);
    const petEyeGeo = new THREE.SphereGeometry(0.018, 5, 4);
    [-1, 1].forEach((side) => {
      const pEye = new THREE.Mesh(petEyeGeo, pupilMat);
      pEye.position.set(side * 0.055, 0.12, 0.085);
      petGroup.add(pEye);
    });
    this.noemiPetWingL = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 3), petBellyMat);
    this.noemiPetWingL.rotation.z = 1.15;
    this.noemiPetWingL.position.set(-0.14, 0.06, -0.02);
    petGroup.add(this.noemiPetWingL);
    this.noemiPetWingR = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 3), petBellyMat);
    this.noemiPetWingR.rotation.z = -1.15;
    this.noemiPetWingR.position.set(0.14, 0.06, -0.02);
    petGroup.add(this.noemiPetWingR);

    // Cabeça humana proporcional e fofinha + olhos grandes + bochechas rosadas
    this.noemiHead = new THREE.Group();
    this.noemiHead.position.set(0, 1.33, 0.02);
    this.noemiBody.add(this.noemiHead);

    const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.295, 1), skinMat);
    skull.position.set(0, 0.12, 0.03);
    skull.scale.set(0.97, 0.98, 0.93);
    skull.castShadow = true;
    this.noemiHead.add(skull);

    // Orelhinhas delicadas
    const earGeo = new THREE.SphereGeometry(0.058, 6, 5);
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(earGeo, skinMat);
      ear.position.set(side * 0.28, 0.11, 0.02);
      ear.scale.set(0.55, 0.85, 0.7);
      this.noemiHead.add(ear);
    });

    // Olhos expressivos grandes + brilhos + sobrancelhas + bochechas rosadas + sorriso
    const eyeGeo = new THREE.SphereGeometry(0.074, 8, 6);
    const pupilGeo = new THREE.SphereGeometry(0.048, 7, 6);
    const glintGeo = new THREE.SphereGeometry(0.018, 5, 4);
    const cheekGeo = new THREE.SphereGeometry(0.048, 6, 5);
    [-1, 1].forEach((side) => {
      const eye = new THREE.Mesh(eyeGeo, eyeWhiteMat);
      eye.scale.set(1.0, 1.15, 0.65);
      eye.position.set(side * 0.12, 0.145, 0.255);
      this.noemiHead.add(eye);

      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.scale.set(1.0, 1.1, 0.65);
      pupil.position.set(side * 0.12, 0.145, 0.292);
      this.noemiHead.add(pupil);

      const glint = new THREE.Mesh(glintGeo, eyeWhiteMat);
      glint.position.set(side * 0.135, 0.17, 0.318);
      this.noemiHead.add(glint);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.03), browMat);
      brow.position.set(side * 0.12, 0.24, 0.26);
      brow.rotation.z = side * -0.14;
      this.noemiHead.add(brow);

      const cheek = new THREE.Mesh(cheekGeo, blushMat);
      cheek.scale.set(1.25, 0.75, 0.45);
      cheek.position.set(side * 0.175, 0.065, 0.242);
      this.noemiHead.add(cheek);
    });

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), skinMat);
    nose.position.set(0, 0.09, 0.31);
    this.noemiHead.add(nose);

    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.068, 0.016, 5, 10, Math.PI),
      eyeWhiteMat
    );
    smile.rotation.z = Math.PI;
    smile.position.set(0, 0.028, 0.285);
    this.noemiHead.add(smile);

    // Bandana turquesa estampada com detalhes laranja + laços + 2 penas tropicais
    const bandana = new THREE.Mesh(new THREE.CylinderGeometry(0.305, 0.315, 0.125, 10), bandanaMat);
    bandana.position.set(0, 0.275, 0.02);
    bandana.rotation.x = -0.12;
    this.noemiHead.add(bandana);

    const bandanaBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.312, 0.32, 0.042, 10),
      bandanaTrimMat
    );
    bandanaBand.position.set(0, 0.275, 0.025);
    bandanaBand.rotation.x = -0.12;
    this.noemiHead.add(bandanaBand);

    const knot = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), bandanaTrimMat);
    knot.position.set(-0.28, 0.27, -0.14);
    this.noemiHead.add(knot);
    [-0.14, 0.18].forEach((rotOff, idx) => {
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 4), bandanaMat);
      tail.position.set(-0.34, 0.23 - idx * 0.06, -0.2);
      tail.rotation.z = 1.95 + rotOff;
      this.noemiHead.add(tail);
    });

    // Duas penas listradas creme/marrom no alto direito da bandana
    const feather1 = new THREE.Group();
    feather1.position.set(0.22, 0.42, -0.02);
    feather1.rotation.z = -0.34;
    feather1.rotation.x = -0.12;
    const f1Base = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.3, 5), featherBaseMat);
    f1Base.scale.set(1.2, 1, 0.42);
    feather1.add(f1Base);
    const f1Tip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 5), featherTipMat);
    f1Tip.scale.set(1.15, 1, 0.42);
    f1Tip.position.y = 0.12;
    feather1.add(f1Tip);
    this.noemiHead.add(feather1);

    const feather2 = new THREE.Group();
    feather2.position.set(0.28, 0.37, -0.08);
    feather2.rotation.z = -0.68;
    const f2Base = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.21, 5), featherBaseMat);
    f2Base.scale.set(1.1, 1, 0.4);
    feather2.add(f2Base);
    const f2Tip = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.08, 5), featherTipMat);
    f2Tip.position.y = 0.08;
    feather2.add(f2Tip);
    this.noemiHead.add(feather2);

    // Cabelo longo ondulado preto-café suave (franjinha fofa + ondas descendo pelas costas)
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.31, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.position.set(0, 0.17, 0.01);
    hairCap.castShadow = true;
    this.noemiHead.add(hairCap);

    // Franja repartida delicada sob a bandana
    [-0.11, 0.11].forEach((bx, idx) => {
      const bang = new THREE.Mesh(new THREE.SphereGeometry(0.115, 7, 5), hairMat);
      bang.scale.set(1.15, 0.58, 0.72);
      bang.position.set(bx, 0.225, 0.235);
      bang.rotation.z = idx === 0 ? 0.24 : -0.24;
      this.noemiHead.add(bang);
    });

    // Mechas onduladas fluindo atrás da cabeça e descendo pelos ombros/costas (sem aspecto quadrado)
    const waveGeo = new THREE.SphereGeometry(0.145, 7, 6);
    [
      [0, 0.16, -0.26, 1.32, 1.12, 0.88],
      [-0.18, 0.12, -0.22, 1.02, 1.15, 0.85],
      [0.18, 0.12, -0.22, 1.02, 1.15, 0.85],
      [-0.26, 0.02, -0.14, 0.88, 1.18, 0.82],
      [0.26, 0.02, -0.14, 0.88, 1.18, 0.82],
      [-0.15, -0.05, -0.25, 1.02, 1.25, 0.82],
      [0.15, -0.05, -0.25, 1.02, 1.25, 0.82],
      [0, -0.07, -0.27, 1.16, 1.3, 0.82],
      [-0.21, -0.22, -0.2, 0.82, 1.18, 0.78],
      [0.21, -0.22, -0.2, 0.82, 1.18, 0.78],
      [-0.08, -0.27, -0.25, 0.96, 1.22, 0.76],
      [0.08, -0.27, -0.25, 0.96, 1.22, 0.76],
      [0, -0.4, -0.24, 0.86, 1.02, 0.7]
    ].forEach(([wx, wy, wz, sx, sy, sz]) => {
      const wave = new THREE.Mesh(waveGeo, hairMat);
      wave.position.set(wx, wy, wz);
      wave.scale.set(sx, sy, sz);
      wave.castShadow = true;
      this.noemiHead.add(wave);
    });

    // Braços articulados com manguinha da camisa turquesa + barra terracota
    this.noemiLeftArm = new THREE.Group();
    this.noemiLeftArm.position.set(-0.31, 1.01, 0.04);
    this.noemiBody.add(this.noemiLeftArm);
    const sleeveL = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.092, 0.16, 7), tunicMat);
    sleeveL.position.set(0, -0.06, 0.02);
    this.noemiLeftArm.add(sleeveL);
    const cuffL = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.094, 0.04, 7), collarTrimMat);
    cuffL.position.set(0, -0.14, 0.02);
    this.noemiLeftArm.add(cuffL);
    const nArmL = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.056, 0.34, 6), skinMat);
    nArmL.position.set(0, -0.28, 0.04);
    this.noemiLeftArm.add(nArmL);

    this.noemiRightArm = new THREE.Group();
    this.noemiRightArm.position.set(0.31, 1.01, 0.06);
    this.noemiBody.add(this.noemiRightArm);
    const sleeveR = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.092, 0.16, 7), tunicMat);
    sleeveR.position.set(0, -0.06, 0.02);
    this.noemiRightArm.add(sleeveR);
    const cuffR = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.094, 0.04, 7), collarTrimMat);
    cuffR.position.set(0, -0.14, 0.02);
    this.noemiRightArm.add(cuffR);
    const nArmR = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.056, 0.34, 6), skinMat);
    nArmR.position.set(0, -0.28, 0.04);
    this.noemiRightArm.add(nArmR);

    // Cajado de madeira bifurcado com ataduras claras e concha espiral pendurada
    this.noemiStaffMesh = new THREE.Group();
    this.noemiStaffMesh.position.set(0.04, -0.4, 0.12);
    this.noemiStaffMesh.rotation.x = 0.68;
    const staffShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 1.32, 6), staffMat);
    staffShaft.position.y = 0.34;
    staffShaft.castShadow = true;
    this.noemiStaffMesh.add(staffShaft);

    const staffWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.24, 6), sockMat);
    staffWrap.position.y = 0.36;
    this.noemiStaffMesh.add(staffWrap);

    const staffFork = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.24, 5), staffMat);
    staffFork.position.set(-0.07, 0.96, 0);
    staffFork.rotation.z = 0.55;
    this.noemiStaffMesh.add(staffFork);

    const staffCord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 4), ropeMat);
    staffCord.position.set(-0.12, 0.88, 0.02);
    this.noemiStaffMesh.add(staffCord);

    this.noemiStaffTip = new THREE.Mesh(
      new THREE.TorusGeometry(0.085, 0.034, 6, 10),
      this.noemiStaffTipMat
    );
    this.noemiStaffTip.position.set(-0.12, 0.77, 0.02);
    this.noemiStaffMesh.add(this.noemiStaffTip);

    this.noemiRightArm.add(this.noemiStaffMesh);

    // Perninhas, meias dobradas creme e botas marrons de trilha
    this.noemiLeftLeg = new THREE.Group();
    this.noemiLeftLeg.position.set(-0.13, 0.44, 0);
    this.noemiGroup.add(this.noemiLeftLeg);
    const nLegL = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.066, 0.24, 6), skinMat);
    nLegL.position.y = -0.12;
    this.noemiLeftLeg.add(nLegL);
    const nSockL = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.078, 0.09, 6), sockMat);
    nSockL.position.y = -0.24;
    this.noemiLeftLeg.add(nSockL);
    const nBootL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.27), bootMat);
    nBootL.position.set(0, -0.34, 0.04);
    nBootL.castShadow = true;
    this.noemiLeftLeg.add(nBootL);
    const nSoleL = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.05, 0.29), soleMat);
    nSoleL.position.set(0, -0.42, 0.04);
    this.noemiLeftLeg.add(nSoleL);

    this.noemiRightLeg = new THREE.Group();
    this.noemiRightLeg.position.set(0.13, 0.44, 0);
    this.noemiGroup.add(this.noemiRightLeg);
    const nLegR = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.066, 0.24, 6), skinMat);
    nLegR.position.y = -0.12;
    this.noemiRightLeg.add(nLegR);
    const nSockR = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.078, 0.09, 6), sockMat);
    nSockR.position.y = -0.24;
    this.noemiRightLeg.add(nSockR);
    const nBootR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.27), bootMat);
    nBootR.position.set(0, -0.34, 0.04);
    nBootR.castShadow = true;
    this.noemiRightLeg.add(nBootR);
    const nSoleR = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.05, 0.29), soleMat);
    nSoleR.position.set(0, -0.42, 0.04);
    this.noemiRightLeg.add(nSoleR);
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

    this.companion2ShadowMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.45, 14),
      new THREE.MeshBasicMaterial({
        color: 0x0b140d,
        transparent: true,
        opacity: 0.3,
        depthWrite: false
      })
    );
    this.companion2ShadowMesh.rotation.x = -Math.PI / 2;
    this.companion2ShadowMesh.visible = false;
    this.scene.add(this.companion2ShadowMesh);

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

  _getHeroGroup(heroId) {
    if (heroId === 'enzo') return this.enzoGroup;
    if (heroId === 'noemi') return this.noemiGroup;
    return this.leviGroup;
  }

  _syncHeroMounts() {
    const activeGroup = this._getHeroGroup(this.activeHero);
    this.activeMount.add(activeGroup);
    activeGroup.scale.set(1, 1, 1);
    activeGroup.rotation.y = this.facingYaw;

    const order = ['levi', 'enzo', 'noemi'];
    const compList = [];
    for (let i = 0; i < order.length; i++) {
      const id = order[i];
      if (id !== this.activeHero && this.roster[id]) {
        compList.push(id);
      }
    }

    this.companionIds[0] = compList[0] || null;
    this.companionIds[1] = compList[1] || null;

    if (this.companionIds[0]) {
      const g1 = this._getHeroGroup(this.companionIds[0]);
      this.companionMount.add(g1);
      g1.scale.set(1, 1, 1);
      g1.rotation.y = this.compYaw;
      this.companionRoot.visible = this.companionEnabled;
    } else {
      this.companionRoot.visible = false;
      this.companionShadowMesh.visible = false;
    }

    if (this.companionIds[1]) {
      const g2 = this._getHeroGroup(this.companionIds[1]);
      this.companion2Mount.add(g2);
      g2.scale.set(1, 1, 1);
      g2.rotation.y = this.comp2Yaw;
      this.companion2Root.visible = this.companionEnabled;
    } else {
      this.companion2Root.visible = false;
      this.companion2ShadowMesh.visible = false;
    }
  }

  setActiveHero(heroId, keepPosition = true) {
    const valid = heroId === 'enzo' || heroId === 'noemi' ? heroId : 'levi';
    const targetHero = valid === 'enzo' && !this.roster.enzo ? 'levi' : valid;
    const prevHero = this.activeHero;
    this.activeHero = targetHero;

    if (keepPosition && prevHero !== targetHero) {
      this.activeMount.scale.set(1.16, 0.86, 1.16);
    }

    this._syncHeroMounts();
    this._syncClubVisuals();
  }

  swapHero() {
    const cycle = this.roster.enzo ? ['levi', 'enzo', 'noemi'] : ['levi', 'noemi'];
    const idx = cycle.indexOf(this.activeHero);
    const next = cycle[(idx + 1) % cycle.length];
    this.setActiveHero(next, true);
    this.airFlapsLeft = this.activeHero === 'enzo' ? this.maxAirFlaps : 0;
    return this.activeHero;
  }

  setRoster({ levi = true, enzo = false, noemi = true } = {}) {
    this.roster.levi = Boolean(levi);
    this.roster.enzo = Boolean(enzo);
    this.roster.noemi = Boolean(noemi);
    if (this.activeHero === 'enzo' && !this.roster.enzo) {
      this.activeHero = 'levi';
    }
    this._syncHeroMounts();
  }

  setCompanionEnabled(enabled) {
    this.companionEnabled = Boolean(enabled);
    if (enabled && arguments.length === 1) {
      // Compatibilidade quando a Fase 1 liberta o Enzo durante a partida
      if (this.companionIds[0] !== 'enzo' && !this.roster.enzo) {
        this.roster.enzo = true;
      }
    }
    this._syncHeroMounts();

    if (!this.companionEnabled) {
      this.companionRoot.visible = false;
      this.companion2Root.visible = false;
      this.companionShadowMesh.visible = false;
      this.companion2ShadowMesh.visible = false;
    } else {
      this.companionRoot.position.set(
        this.position.x - 1.25,
        this.position.y + (this.companionIds[0] === 'enzo' ? 1.45 : 0),
        Math.min(28.0, this.position.z + 1.25)
      );
      this.companion2Root.position.set(
        this.position.x + 1.25,
        this.position.y + (this.companionIds[1] === 'enzo' ? 1.45 : 0),
        Math.min(28.0, this.position.z + 1.45)
      );
    }
  }

  _syncClubVisuals() {
    const hasClub = this.clubTimer > 0;
    this.leviClubMesh.visible = hasClub && this.activeHero === 'levi';
    this.enzoClubMesh.visible = hasClub && this.activeHero === 'enzo';
    this.clubAura.visible = hasClub;
    if (this.noemiStaffTipMat) {
      if (hasClub) {
        this.noemiStaffTipMat.color.setHex(0xffeb66);
        this.noemiStaffTipMat.emissive.setHex(0xff9900);
        this.noemiStaffTipMat.emissiveIntensity = 1.25;
        this.noemiStaffTip.scale.setScalar(1.45);
      } else {
        this.noemiStaffTipMat.color.setHex(0xedd6a6);
        this.noemiStaffTipMat.emissive.setHex(0x735224);
        this.noemiStaffTipMat.emissiveIntensity = 0.25;
        this.noemiStaffTip.scale.setScalar(1.0);
      }
    }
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

  reset(heroId = 'levi', enzoUnlocked = false, spawnPos = null) {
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
    this.climbBoostCooldown = 0;
    this.climbSpinTimer = 0;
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
    this.comp2Yaw = Math.PI;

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
    this.companion2ShadowMesh.visible = false;

    this.roster.levi = true;
    this.roster.enzo = Boolean(enzoUnlocked);
    this.roster.noemi = true;
    this.setActiveHero(heroId, false);
    this.setCompanionEnabled(true);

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

  update(dt, moveInput, levelBuilder, bossPos, windPushX = 0, barrierCallbacks = null, extraColliders = null, jumpHeld = false) {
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
    if (this.climbBoostCooldown > 0) this.climbBoostCooldown = Math.max(0, this.climbBoostCooldown - dt);
    if (this.climbSpinTimer > 0) this.climbSpinTimer = Math.max(0, this.climbSpinTimer - dt);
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

    let fluidVx = 0;
    let fluidVz = 0;
    if (levelBuilder.getFluidPushAt) {
      levelBuilder.getFluidPushAt(this.position.x, this.position.y, this.position.z, this._fluidPushVec);
      fluidVx = this._fluidPushVec.x;
      fluidVz = this._fluidPushVec.z;
    }

    const vx = this.velocity.x + windPushX + fluidVx + (this.onGround ? this.platformVx : 0);
    const vz = this.velocity.z + fluidVz + (this.onGround ? this.platformVz : 0);

    this.position.x += vx * dt;
    this.position.z += vz * dt;

    levelBuilder.resolveSolidCollisions?.(this.position, this.radius, this.position.y, extraColliders);

    if (bossPos) {
      const dx = this.position.x - bossPos.x;
      const dz = this.position.z - bossPos.z;
      const dist = Math.hypot(dx, dz);
      const isArenaBoss =
        levelBuilder.config.layoutType === 'bossArena' || levelBuilder.config.layoutType === 'skyFortress';
      const minBossDist = isArenaBoss ? 2.85 : 1.85;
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
      levelBuilder.config.layoutType === 'skyFortress' ||
      levelBuilder.config.layoutType === 'hubIsland'
    ) {
      levelBuilder.clampPositionToSafeBounds(this.position);
    } else {
      this.position.z = Math.max(-72.0, Math.min(3.5, this.position.z));
    }

    const gravMult = levelBuilder.getGravityMultAt
      ? levelBuilder.getGravityMultAt(this.position.x, this.position.y, this.position.z)
      : 1.0;
    const activeFlaps = this.superPowerTimer > 0 ? this.maxAirFlaps + 1 : this.maxAirFlaps + (gravMult < 0.8 ? 1 : 0);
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
      const baseImpulse = this.activeHero === 'enzo' ? 10.6 : this.activeHero === 'noemi' ? 11.8 : this.jumpSpeed;
      this.velocity.y = baseImpulse * jumpMult;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.activeMount.scale.set(0.84, 1.22, 0.84);
      this.soundFX.playJump();
    }

    // Agilidade de Escalada / Impulso de Cipó exclusivo da Noemi perto de bordas altas
    if (
      this.activeHero === 'noemi' &&
      (this.jumpBufferTimer > 0 || jumpHeld) &&
      this.climbBoostCooldown <= 0 &&
      levelBuilder.getClimbBoostTarget
    ) {
      const ledge = levelBuilder.getClimbBoostTarget(this.position.x, this.position.y, this.position.z);
      if (ledge) {
        const neededVy = ledge.topY - this.position.y > 1.7 ? 14.2 : 12.6;
        if (this.velocity.y < neededVy) {
          this.velocity.y = neededVy;
          this.onGround = false;
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          this.climbBoostCooldown = 0.55;
          this.climbSpinTimer = 0.36;
          this.activeMount.scale.set(0.84, 1.26, 0.84);
          this.soundFX.playBounce();
          this._spawnDust('dirt');
        }
      }
    }

    const wasOnGround = this.onGround;
    const prevY = this.position.y;

    const baseGrav = this.gravity * gravMult;
    const effGravity =
      !this.onGround && this.activeHero === 'enzo' && this.velocity.y < 0
        ? baseGrav * 0.54
        : baseGrav;
    this.velocity.y -= effGravity * dt;
    if (!this.onGround && this.activeHero === 'enzo') {
      this.velocity.y = Math.max(this.velocity.y, gravMult < 0.8 ? -2.9 : -4.4);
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
        this.shadowRingMesh.material.color.setHex(
          this.activeHero === 'enzo' ? 0x6ef2ff : this.activeHero === 'noemi' ? 0x3ef0d0 : 0xffdf6b
        );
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
    this._updateCompanion(dt, elapsed, levelBuilder, extraColliders);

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
    } else if (this.activeHero === 'noemi') {
      this.noemiGroup.rotation.y = this.facingYaw;
      this._animateNoemiRig(dt, elapsed, speed, this.onGround, true);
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

  _animateNoemiRig(dt, elapsed, speed, grounded, isPlayer) {
    if (grounded && speed > 0.45) {
      const cycle = isPlayer
        ? (this.walkCycle += dt * speed * 2.35)
        : (this.comp2WalkCycle += dt * speed * 2.35);
      const swing = Math.sin(cycle) * 0.68;
      this.noemiLeftLeg.rotation.x = swing;
      this.noemiRightLeg.rotation.x = -swing;
      this.noemiBody.position.y = Math.abs(Math.sin(cycle)) * 0.08;
      this.noemiLeftArm.rotation.x = -swing * 0.52;
    } else if (!grounded) {
      this.noemiLeftLeg.rotation.x = -0.42;
      this.noemiRightLeg.rotation.x = 0.32;
      this.noemiBody.position.y = 0;
      this.noemiLeftArm.rotation.x = -0.75;
    } else {
      this.noemiLeftLeg.rotation.x *= 0.82;
      this.noemiRightLeg.rotation.x *= 0.82;
      this.noemiBody.position.y = Math.sin(elapsed * 3.8) * 0.025;
      this.noemiLeftArm.rotation.x = Math.sin(elapsed * 2.2) * 0.06;
    }

    if (this.noemiPetWingL && this.noemiPetWingR) {
      const wingFlutter = Math.sin(elapsed * 7.2) * 0.22;
      this.noemiPetWingL.rotation.z = 1.15 + wingFlutter;
      this.noemiPetWingR.rotation.z = -1.15 - wingFlutter;
    }

    if (isPlayer && this.climbSpinTimer > 0) {
      const p = 1 - this.climbSpinTimer / 0.36;
      this.noemiRightArm.rotation.x = -2.2 + Math.sin(p * Math.PI * 2) * 0.7;
      this.noemiStaffMesh.rotation.x = 0.2 + p * Math.PI * 2;
      this.noemiRightArm.rotation.y = 0;
    } else if (isPlayer && this.swingTimer > 0) {
      const p = 1 - this.swingTimer / 0.34;
      this.noemiRightArm.rotation.x = -1.6 + Math.sin(p * Math.PI) * 2.4;
      this.noemiRightArm.rotation.y = Math.sin(p * Math.PI) * 0.85;
      this.noemiStaffMesh.rotation.x = 0.72;
    } else if (isPlayer && this.clubTimer > 0) {
      this.noemiRightArm.rotation.x = -0.4 + Math.sin(elapsed * 8) * 0.14;
      this.noemiRightArm.rotation.y = 0;
      this.noemiStaffMesh.rotation.x = 0.72;
    } else {
      this.noemiRightArm.rotation.x = -this.noemiLeftArm.rotation.x * 0.65 - 0.18;
      this.noemiRightArm.rotation.y = 0;
      this.noemiStaffMesh.rotation.x = 0.72;
    }
  }

  _stepCompanionSlot(slotIdx, heroId, totalActive, dt, elapsed, levelBuilder, extraColliders) {
    const slotRoot = slotIdx === 0 ? this.companionRoot : this.companion2Root;
    const shadowMesh = slotIdx === 0 ? this.companionShadowMesh : this.companion2ShadowMesh;
    if (!heroId) {
      slotRoot.visible = false;
      shadowMesh.visible = false;
      return;
    }
    slotRoot.visible = true;

    const px = this.position.x;
    const py = this.position.y;
    const pz = this.position.z;

    const distBack = totalActive > 1 ? 1.45 : 1.25;
    const backX = -Math.sin(this.facingYaw) * distBack;
    const backZ = -Math.cos(this.facingYaw) * distBack;
    const sideAngle = this.facingYaw + Math.PI * 0.5;
    const sideSign = slotIdx === 0 ? -1.18 : 1.18;

    const tx = px + backX + Math.sin(sideAngle) * sideSign;
    const tz = pz + backZ + Math.cos(sideAngle) * sideSign;

    let ty = py;
    let compGrounded = true;

    if (heroId === 'enzo') {
      ty = py + 1.48 + Math.sin(elapsed * 4.2 + slotIdx) * 0.18;
      compGrounded = false;
    } else {
      const surf = levelBuilder.getSurfaceAt(tx, tz, Math.max(py, slotRoot.position.y) + 1.6);
      if (!surf.hasGround) {
        ty = py + 0.45 + Math.sin(elapsed * 5.0 + slotIdx) * 0.14;
        compGrounded = false;
      } else {
        ty = surf.y;
        compGrounded = true;
      }
    }

    const prevX = slotRoot.position.x;
    const prevZ = slotRoot.position.z;
    const blend = 1 - Math.exp(-6.5 * dt);

    slotRoot.position.x = THREE.MathUtils.lerp(prevX, tx, blend);
    slotRoot.position.y = THREE.MathUtils.lerp(slotRoot.position.y, ty, blend * 1.15);
    slotRoot.position.z = THREE.MathUtils.lerp(prevZ, tz, blend);

    levelBuilder.resolveSolidCollisions?.(
      slotRoot.position,
      0.44,
      slotRoot.position.y,
      extraColliders
    );
    if (heroId !== 'enzo') {
      const resolvedSurf = levelBuilder.getSurfaceAt(
        slotRoot.position.x,
        slotRoot.position.z,
        Math.max(py, slotRoot.position.y) + 1.5
      );
      if (resolvedSurf.hasGround) {
        slotRoot.position.y = Math.max(slotRoot.position.y, resolvedSurf.y);
      }
    }

    const mvX = (slotRoot.position.x - prevX) / Math.max(0.001, dt);
    const mvZ = (slotRoot.position.z - prevZ) / Math.max(0.001, dt);
    const compSpeed = Math.hypot(mvX, mvZ);

    const curYaw = slotIdx === 0 ? this.compYaw : this.comp2Yaw;
    const targetYaw = compSpeed > 0.35 ? Math.atan2(mvX, mvZ) : this.facingYaw;
    let diff = targetYaw - curYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const nextYaw = curYaw + diff * Math.min(1, dt * 10);
    if (slotIdx === 0) this.compYaw = nextYaw;
    else this.comp2Yaw = nextYaw;

    if (heroId === 'enzo') {
      this.enzoGroup.rotation.y = nextYaw;
      this._animateEnzoRig(dt, elapsed, compSpeed, compGrounded, false);
    } else if (heroId === 'noemi') {
      this.noemiGroup.rotation.y = nextYaw;
      this._animateNoemiRig(dt, elapsed, compSpeed, compGrounded, false);
    } else {
      this.leviGroup.rotation.y = nextYaw;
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
      slotRoot.position.x,
      slotRoot.position.z,
      slotRoot.position.y + 1.0
    );
    if (compSurf.hasGround) {
      const compAlt = Math.max(0, slotRoot.position.y - compSurf.y);
      shadowMesh.position.set(slotRoot.position.x, compSurf.y + 0.038, slotRoot.position.z);
      shadowMesh.scale.setScalar(Math.max(0.45, 1.0 - compAlt * 0.08));
      shadowMesh.material.opacity = Math.max(0.12, 0.3 - compAlt * 0.03);
      shadowMesh.visible = true;
    } else {
      shadowMesh.visible = false;
    }
  }

  _updateCompanion(dt, elapsed, levelBuilder, extraColliders = null) {
    if (!this.companionEnabled) {
      this.companionRoot.visible = false;
      this.companion2Root.visible = false;
      this.companionShadowMesh.visible = false;
      this.companion2ShadowMesh.visible = false;
      return;
    }
    const totalActive = (this.companionIds[0] ? 1 : 0) + (this.companionIds[1] ? 1 : 0);
    this._stepCompanionSlot(0, this.companionIds[0], totalActive, dt, elapsed, levelBuilder, extraColliders);
    this._stepCompanionSlot(1, this.companionIds[1], totalActive, dt, elapsed, levelBuilder, extraColliders);
  }
}
