import * as THREE from 'three';
import { LevelBuilder, LEVEL_CONFIGS } from './world/LevelBuilder.js';
import { Player } from './entities/Player.js';
import { BossTRex } from './entities/BossTRex.js';
import { Obstacles } from './entities/Obstacles.js';
import { Collectibles } from './entities/Collectibles.js';
import { Challenges } from './entities/Challenges.js';
import { DinoNPCs } from './entities/DinoNPCs.js';
import { TouchControls } from './ui/TouchControls.js';
import { HUD } from './ui/HUD.js';
import { StoryMovie } from './ui/StoryMovie.js';
import { SoundFX } from './audio/SoundFX.js';

const STORAGE_KEY = 'dino_trail_3d_save_v1';

const STATES = {
  MENU: 'MENU',
  LEVEL_SELECT: 'LEVEL_SELECT',
  STORY: 'STORY',
  PLAYING: 'PLAYING',
  LEVEL_COMPLETE: 'LEVEL_COMPLETE',
  GAME_OVER: 'GAME_OVER',
  VICTORY: 'VICTORY'
};

class DinoTrailGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.soundFX = new SoundFX();

    this.state = STATES.MENU;
    this.saveData = this._loadSave();
    this.currentLevelIndex = Math.max(0, Math.min(LEVEL_CONFIGS.length - 1, this.saveData.unlockedLevel - 1));
    this.preferredHero = this.saveData.preferredHero || 'levi';
    this.enzoFreedThisRun = false;
    this.score = 0;
    this.collectedCount = 0;
    this.leversActivated = 0;
    this.portalHintCooldown = 0;
    this.levelData = null;

    // Vento da Fase 4
    this.windTimer = 0;
    this.windDir = 1;
    this.windForceX = 0;
    this.windSoundPlayed = false;

    // Camera shake e sons atmosféricos de dinossauros
    this.shakeTimer = 0;
    this.shakeDuration = 0.2;
    this.shakeIntensity = 0;
    this.ambientDinoTimer = 8.0;

    this._moveVec = { x: 0, z: 0 };
    this._worldMoveVec = { x: 0, z: 0 };
    this._camTargetPos = new THREE.Vector3();
    this._camLookAt = new THREE.Vector3();
    this._camCurrentLook = new THREE.Vector3(0, 2, -12);
    this.barrierToastCooldown = 0;

    this._initRendererAndScene();
    this._initModules();
    this._initScreensUI();
    this._bindResize();

    this._loadLevelScene(this.currentLevelIndex);
    this._setState(STATES.MENU);

    this.lastTime = performance.now();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _initRendererAndScene() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(64, 9 / 16, 0.2, 220);
    this.camera.position.set(0, 8, 14);
  }

  _initModules() {
    this.levelBuilder = new LevelBuilder(this.scene);
    this.player = new Player(this.scene, this.soundFX);
    this.boss = new BossTRex(this.scene, this.soundFX);
    this.obstacles = new Obstacles(this.scene, this.soundFX);
    this.collectibles = new Collectibles(this.scene);
    this.challenges = new Challenges(this.scene, this.soundFX);
    this.dinoNPCs = new DinoNPCs(this.scene);
    this.storyMovie = new StoryMovie();

    this.hud = new HUD({
      onSwapHero: () => this._handleSwapHero(),
      onToggleMusic: () => {
        this.soundFX.unlock();
        const enabled = this.soundFX.toggleMusic();
        this.hud.setMusicEnabled(enabled);
      },
      onToggleMute: () => {
        this.soundFX.unlock();
        const muted = this.soundFX.toggleMute();
        this.hud.setMuted(muted);
      },
      onPause: () => {
        if (this.state === STATES.PLAYING) {
          this._setState(STATES.LEVEL_SELECT);
        }
      }
    });

    this.controls = new TouchControls({
      onAnyInput: () => this.soundFX.unlock(),
      onSwapHero: () => this._handleSwapHero(),
      onJump: () => {
        if (this.state === STATES.PLAYING) {
          this.player.requestJump();
        }
      },
      onClub: () => {
        if (this.state === STATES.PLAYING) {
          if (this.player.isClubActive()) {
            this.player.triggerClubSwing();
          } else {
            this.hud.showToast('🦴 Pegue a Clava de Osso na trilha!', 1600);
          }
        }
      }
    });
  }

  _initScreensUI() {
    this.overlayScreen = document.getElementById('overlay-screen');
    this.screens = {
      [STATES.MENU]: document.getElementById('screen-menu'),
      [STATES.LEVEL_SELECT]: document.getElementById('screen-levels'),
      [STATES.STORY]: document.getElementById('screen-story'),
      [STATES.LEVEL_COMPLETE]: document.getElementById('screen-complete'),
      [STATES.GAME_OVER]: document.getElementById('screen-gameover'),
      [STATES.VICTORY]: document.getElementById('screen-victory')
    };

    this.levelListEl = document.getElementById('level-list');
    this.storyChapterEl = document.getElementById('story-chapter');
    this.storyStageIconEl = document.getElementById('story-stage-icon');
    this.storyTitleEl = document.getElementById('story-title-text');
    this.storyTextEl = document.getElementById('story-text');
    this.storyMissionEl = document.getElementById('story-mission');
    this.btnStoryVoice = document.getElementById('btn-story-voice');
    this.btnVoiceCycle = document.getElementById('btn-voice-cycle');
    this.storyVoiceStatusEl = document.getElementById('story-voice-status');
    this._currentStorySpeechText = '';

    this.pickMenuLevi = document.getElementById('pick-menu-levi');
    this.pickMenuEnzo = document.getElementById('pick-menu-enzo');
    this.pickMenuEnzoSub = document.getElementById('pick-menu-enzo-sub');
    this.storyHeroPicker = document.getElementById('story-hero-picker');
    this.pickStoryLevi = document.getElementById('pick-story-levi');
    this.pickStoryEnzo = document.getElementById('pick-story-enzo');

    this.pickMenuLevi.addEventListener('click', () => this._selectPreferredHero('levi'));
    this.pickMenuEnzo.addEventListener('click', () => {
      if (this._isEnzoUnlocked()) this._selectPreferredHero('enzo');
    });
    this.pickStoryLevi.addEventListener('click', () => this._selectPreferredHero('levi'));
    this.pickStoryEnzo.addEventListener('click', () => {
      if (this._isEnzoUnlocked()) this._selectPreferredHero('enzo');
    });

    this.soundFX.onNarrationChange = (speaking) => {
      this._updateStoryVoiceUI(speaking);
    };

    this.btnStoryVoice.addEventListener('click', () => {
      this.soundFX.unlock();
      if (this.soundFX.isNarrating) {
        this.soundFX.stopNarration();
      } else {
        this.soundFX.speakStory(this._currentStorySpeechText);
      }
    });

    this.btnVoiceCycle.addEventListener('click', () => {
      this.soundFX.unlock();
      const wasSpeaking = this.soundFX.isNarrating;
      this.soundFX.cycleVoice();
      this._updateStoryVoiceUI(false);
      if (wasSpeaking || this.state === STATES.STORY) {
        this.soundFX.speakStory(this._currentStorySpeechText);
      }
    });

    this.completeDescEl = document.getElementById('complete-desc');
    this.completeScoreEl = document.getElementById('complete-score');
    this.gameoverScoreEl = document.getElementById('gameover-score');
    this.victoryScoreEl = document.getElementById('victory-score');

    document.getElementById('btn-play').addEventListener('click', () => {
      this.soundFX.unlock();
      const targetIdx = Math.max(
        0,
        Math.min(LEVEL_CONFIGS.length - 1, this.saveData.unlockedLevel - 1)
      );
      this.startLevel(targetIdx, true, true);
    });

    document.getElementById('btn-levels').addEventListener('click', () => {
      this.soundFX.unlock();
      this._setState(STATES.LEVEL_SELECT);
    });

    document.getElementById('btn-back-menu').addEventListener('click', () => {
      this._setState(STATES.MENU);
    });

    document.getElementById('btn-start-story').addEventListener('click', () => {
      this.soundFX.unlock();
      this.beginGameplay();
    });

    document.getElementById('btn-story-levels').addEventListener('click', () => {
      this._setState(STATES.LEVEL_SELECT);
    });

    document.getElementById('btn-next-level').addEventListener('click', () => {
      this.soundFX.unlock();
      const nextIdx = Math.min(LEVEL_CONFIGS.length - 1, this.currentLevelIndex + 1);
      this.startLevel(nextIdx, false, true);
    });

    document.getElementById('btn-complete-levels').addEventListener('click', () => {
      this._setState(STATES.LEVEL_SELECT);
    });

    document.getElementById('btn-retry').addEventListener('click', () => {
      this.soundFX.unlock();
      this.startLevel(this.currentLevelIndex, true, false);
    });

    document.getElementById('btn-gameover-menu').addEventListener('click', () => {
      this._setState(STATES.MENU);
    });

    document.getElementById('btn-victory-replay').addEventListener('click', () => {
      this.soundFX.unlock();
      this.startLevel(0, true, true);
    });

    document.getElementById('btn-victory-levels').addEventListener('click', () => {
      this._setState(STATES.LEVEL_SELECT);
    });

    window.addEventListener('keydown', (e) => {
      if (this.state === STATES.STORY && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.soundFX.unlock();
        this.beginGameplay();
      }
    });
  }

  _bindResize() {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      this.renderer.setSize(width, height, false);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const aspect = width / Math.max(1, height);
      this.camera.aspect = aspect;
      this.camera.fov = aspect < 0.8 ? 64 : 50;
      this.camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    handleResize();
  }

  _loadSave() {
    const fallback = {
      unlockedLevel: 1,
      enzoRescued: false,
      preferredHero: 'levi',
      highScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
      completed: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        unlockedLevel: Math.max(1, Math.min(LEVEL_CONFIGS.length, Number(parsed.unlockedLevel) || 1)),
        enzoRescued: Boolean(parsed.enzoRescued || Number(parsed.unlockedLevel) >= 2),
        preferredHero: parsed.preferredHero === 'enzo' ? 'enzo' : 'levi',
        highScores: { ...fallback.highScores, ...(parsed.highScores || {}) },
        completed: { ...fallback.completed, ...(parsed.completed || {}) }
      };
    } catch {
      return fallback;
    }
  }

  _isEnzoUnlocked() {
    return (
      Boolean(this.saveData.enzoRescued) ||
      this.saveData.unlockedLevel >= 2 ||
      new URLSearchParams(window.location.search).has('unlockAll')
    );
  }

  _selectPreferredHero(heroId) {
    this.preferredHero = heroId === 'enzo' ? 'enzo' : 'levi';
    this.saveData.preferredHero = this.preferredHero;
    this._persistSave();
    this._syncHeroPickerUI();
    if (this.state === STATES.STORY && !this.levelData?.config?.needsEnzoRescue) {
      this.player.setActiveHero(this.preferredHero, false);
    }
  }

  _syncHeroPickerUI() {
    const unlocked = this._isEnzoUnlocked();
    this.pickMenuLevi.classList.toggle('active', this.preferredHero === 'levi' || !unlocked);
    this.pickMenuEnzo.classList.toggle('active', unlocked && this.preferredHero === 'enzo');
    this.pickMenuEnzo.classList.toggle('locked', !unlocked);
    this.pickMenuEnzo.disabled = !unlocked;
    this.pickMenuEnzoSub.textContent = unlocked ? 'Asas / Voo duplo' : 'Liberte na Fase 1';

    if (this.storyHeroPicker) {
      const showStoryPicker = unlocked && !this.levelData?.config?.needsEnzoRescue;
      this.storyHeroPicker.classList.toggle('hidden', !showStoryPicker);
      this.pickStoryLevi.classList.toggle('active', this.preferredHero === 'levi');
      this.pickStoryEnzo.classList.toggle('active', this.preferredHero === 'enzo');
    }
  }

  _handleSwapHero() {
    if (this.state !== STATES.PLAYING) return;
    const cfg = this.levelData?.config;
    const canSwap = cfg?.needsEnzoRescue ? this.enzoFreedThisRun : this._isEnzoUnlocked();
    if (!canSwap) return;

    const newHero = this.player.swapHero();
    this.preferredHero = newHero;
    this.saveData.preferredHero = newHero;
    this._persistSave();
    this.hud.setHeroButton(true, newHero);
    this.controls.setJumpLabel(newHero === 'enzo' ? 'VOAR!' : 'PULAR');
    this.soundFX.playCollect('crystal');
    this.hud.showToast(
      newHero === 'enzo'
        ? '🦅 Jogando com ENZO! Toque PULAR no ar para voar!'
        : '🦕 Jogando com LEVI! Ambos seguem juntos!',
      1900
    );
  }

  _persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.saveData));
    } catch {
      // Ignora falhas de armazenamento privado
    }
  }

  _renderLevelSelect() {
    this.levelListEl.innerHTML = '';
    const unlockAll = new URLSearchParams(window.location.search).has('unlockAll');

    LEVEL_CONFIGS.forEach((cfg, idx) => {
      const isUnlocked = unlockAll || cfg.id <= this.saveData.unlockedLevel;
      const isCompleted = Boolean(this.saveData.completed[cfg.id]);
      const bestScore = this.saveData.highScores[cfg.id] || 0;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card${isUnlocked ? '' : ' locked'}${isCompleted ? ' completed' : ''}`;
      card.disabled = !isUnlocked;

      const info = document.createElement('div');
      info.className = 'level-card-info';

      const title = document.createElement('div');
      title.className = 'level-card-title';
      title.textContent = `${cfg.goalIcon} ${cfg.name}`;

      const meta = document.createElement('div');
      meta.className = 'level-card-meta';
      meta.textContent = isUnlocked
        ? `${cfg.description}${bestScore > 0 ? ` · Recorde: ${bestScore}` : ''}`
        : `Complete a Fase ${cfg.id - 1} para desbloquear`;

      info.appendChild(title);
      info.appendChild(meta);

      const badge = document.createElement('div');
      badge.className = 'level-card-badge';
      badge.textContent = !isUnlocked ? '🔒' : isCompleted ? '⭐' : '▶';

      card.appendChild(info);
      card.appendChild(badge);

      if (isUnlocked) {
        card.addEventListener('click', () => {
          this.soundFX.unlock();
          this.startLevel(idx, true, true);
        });
      }

      this.levelListEl.appendChild(card);
    });
  }

  _setState(nextState) {
    if (nextState !== STATES.STORY) {
      this.soundFX.stopNarration();
      this.storyMovie.stop();
    }
    if (nextState !== STATES.PLAYING) {
      this.hud.hideDinoDialogue();
    }
    this.state = nextState;

    const isPlaying = nextState === STATES.PLAYING;
    this.hud.setVisible(isPlaying);
    this.controls.setVisible(isPlaying);
    this.overlayScreen.classList.toggle('hidden', isPlaying);

    Object.entries(this.screens).forEach(([key, el]) => {
      el.classList.toggle('hidden', key !== nextState);
    });

    if (
      nextState === STATES.MENU ||
      nextState === STATES.LEVEL_SELECT ||
      nextState === STATES.STORY
    ) {
      this.soundFX.setMusicState('menu');
    } else if (nextState === STATES.PLAYING) {
      this._syncDynamicMusic();
    } else {
      this.soundFX.setMusicState('silent');
    }

    if (nextState === STATES.MENU || nextState === STATES.STORY) {
      this._syncHeroPickerUI();
    }

    if (nextState === STATES.LEVEL_SELECT) {
      this._renderLevelSelect();
    }
  }

  _syncDynamicMusic() {
    if (this.state !== STATES.PLAYING) return;
    if (this.player.isClubActive()) {
      this.soundFX.setMusicState('club');
    } else if (this.player.hearts <= 1) {
      this.soundFX.setMusicState('danger');
    } else {
      this.soundFX.setMusicState('explore');
    }
  }

  _triggerCameraShake(intensity = 0.25, duration = 0.22) {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDuration = Math.max(0.05, duration);
    this.shakeTimer = duration;
  }

  _loadLevelScene(levelIndex) {
    this.currentLevelIndex = levelIndex;
    this.levelData = this.levelBuilder.build(levelIndex);
    const cfg = this.levelData.config;

    const startsWithEnzo = !cfg.needsEnzoRescue && this._isEnzoUnlocked();
    const initialHero = startsWithEnzo ? this.preferredHero : 'levi';
    this.enzoFreedThisRun = !cfg.needsEnzoRescue;

    this.player.reset(initialHero, startsWithEnzo, this.levelData.spawnPos);
    this.boss.reset(cfg, this.levelData.bossPos);
    this.obstacles.reset(this.levelBuilder);
    this.collectibles.buildForLevel(this.levelBuilder);
    this.challenges.buildForLevel(this.levelBuilder);
    this.dinoNPCs.buildForLevel(this.levelBuilder);

    this.collectedCount = 0;
    this.leversActivated = 0;
    this.portalHintCooldown = 0;
    this.barrierToastCooldown = 0;
    this.windTimer = 0;
    this.windDir = 1;
    this.windForceX = 0;
    this.windSoundPlayed = false;
    this.shakeTimer = 0;
    this.ambientDinoTimer = 9.0 + Math.random() * 5.0;
    this.hud.hideDinoDialogue();

    this.levelBuilder.setPortalOpen(false);
    this._snapCameraToPlayer();
  }

  startLevel(levelIndex, resetScore, showStory = true) {
    if (resetScore) {
      this.score = 0;
    }
    this._loadLevelScene(levelIndex);

    const cfg = this.levelData.config;
    const canSwap = cfg.needsEnzoRescue ? this.enzoFreedThisRun : this._isEnzoUnlocked();

    this.hud.setLevelInfo(cfg);
    this.hud.updateHearts(this.player.hearts, this.player.maxHearts);
    this.hud.updateScore(this.score);
    this.hud.updateClubTimer(0);
    this.hud.setHeroButton(canSwap, this.player.activeHero);
    this.hud.setMusicEnabled(this.soundFX.musicEnabled);
    this.hud.setMuted(this.soundFX.muted);
    this.controls.setClubEnabled(false);
    this.controls.setJumpLabel(this.player.activeHero === 'enzo' ? 'VOAR!' : 'PULAR');

    if (cfg.needsEnzoRescue && !this.enzoFreedThisRun) {
      this.hud.setSpecialStatus('🍄 PULE NOS COGUMELOS E LIBERTE O ENZO!', 'boss-mode');
    } else if (cfg.layoutType === 'swampRafts') {
      this.hud.setSpecialStatus('🪵 SUBA NAS JANGADAS MÓVEIS E GÊISERES!');
    } else if (cfg.layoutType === 'volcanoZigZag') {
      this.hud.setSpecialStatus('💧 PISE NOS CRISTAIS DE ÁGUA PARA APAGAR O FOGO!');
    } else if (cfg.layoutType === 'iceSlide') {
      this.hud.setSpecialStatus('⚡ FAIXAS TURBO E CLAVA NOS BLOCOS DE GELO!');
    } else if (cfg.leversRequired > 0) {
      this.hud.setSpecialStatus(`⚙️ ALAVANCAS: 0/${cfg.leversRequired} · PULE AS ONDAS!`, 'boss-mode');
    } else {
      this.hud.setSpecialStatus('');
    }

    if (showStory && cfg.story) {
      this.storyChapterEl.textContent = `📖 CAPÍTULO ${cfg.id} DE ${LEVEL_CONFIGS.length} · ${cfg.shortName.toUpperCase()}`;
      this.storyStageIconEl.textContent = cfg.goalIcon;
      this.storyTitleEl.textContent = cfg.story.title;
      this.storyTextEl.textContent = cfg.story.narrative;
      this.storyMissionEl.textContent = cfg.story.mission;
      this._currentStorySpeechText = `Capítulo ${cfg.id}: ${cfg.story.title}. ${cfg.story.narrative} ${cfg.story.mission}`;
      this._updateStoryVoiceUI(false);
      this.storyMovie.start(cfg.id);
      this._setState(STATES.STORY);
      this.soundFX.speakStory(this._currentStorySpeechText);
    } else {
      this.beginGameplay();
    }
  }

  _updateStoryVoiceUI(speaking) {
    if (!this.btnStoryVoice || !this.storyVoiceStatusEl) return;
    if (!this.soundFX.isSpeechSupported()) {
      this.btnStoryVoice.classList.add('hidden');
      this.storyVoiceStatusEl.textContent = 'Narração não suportada neste aparelho';
      return;
    }
    this.btnStoryVoice.classList.remove('hidden');
    this.btnStoryVoice.classList.toggle('speaking', speaking);
    this.btnStoryVoice.textContent = speaking ? '⏹ Parar Voz' : '🎙️ Ouvir História';
    this.storyVoiceStatusEl.textContent = speaking
      ? `🔊 ${this.soundFX.getVoiceDisplayName()}`
      : this.soundFX.getVoiceDisplayName();
  }

  beginGameplay() {
    const cfg = this.levelData.config;
    if (!cfg.needsEnzoRescue && this._isEnzoUnlocked()) {
      this.player.setActiveHero(this.preferredHero, false);
      this.hud.setHeroButton(true, this.player.activeHero);
      this.controls.setJumpLabel(this.player.activeHero === 'enzo' ? 'VOAR!' : 'PULAR');
    }
    this._snapCameraToPlayer();
    this._setState(STATES.PLAYING);
    const goalToast = cfg.needsEnzoRescue
      ? '🦕 Vai, Levi! Liberte o primo Enzo e pegue os 4 Ovos!'
      : cfg.leversRequired > 0
        ? `🦕🦅 Juntos, Levi e Enzo! ${cfg.goalCount} ${cfg.goalLabel} e 3 alavancas!`
        : `🦕🦅 Vai, Levi e Enzo! Colete ${cfg.goalCount} ${cfg.goalLabel} juntos!`;
    this.hud.showToast(goalToast, 2800);
  }

  _snapCameraToPlayer() {
    this.camera.position.set(
      this.player.position.x,
      this.player.position.y + 6.8,
      this.player.position.z + 10.6
    );
    this._camCurrentLook.set(
      this.player.position.x,
      this.player.position.y + 2.2,
      this.player.position.z - 5.0
    );
    this.camera.lookAt(this._camCurrentLook);
  }

  _updateCamera(dt, elapsed) {
    if (
      this.state === STATES.MENU ||
      this.state === STATES.LEVEL_SELECT ||
      this.state === STATES.STORY
    ) {
      const angle = elapsed * 0.25;
      this.camera.position.set(Math.sin(angle) * 6.5, 8.6, 12.6 + Math.cos(angle) * 1.5);
      this.camera.lookAt(0, 6.5, -26);
      return;
    }

    const px = this.player.position.x;
    const py = this.player.position.y;
    const pz = this.player.position.z;
    const layout = this.levelData?.config?.layoutType;
    const arena = this.levelData?.arenaConfig;

    if (layout === 'bossArena' && arena && pz <= arena.entryEndZ + 2.0) {
      const dx = px - arena.cx;
      const dz = pz - arena.cz;
      const dist = Math.hypot(dx, dz);
      const nx = dist > 1.2 ? dx / dist : 0;
      const nz = dist > 1.2 ? dz / dist : 1;

      this._camTargetPos.set(px + nx * 11.0, py + 7.4, pz + nz * 11.0);
      this._camLookAt.set(
        THREE.MathUtils.lerp(px, arena.cx, 0.56),
        py + 2.2,
        THREE.MathUtils.lerp(pz, arena.cz, 0.56)
      );
      const arenaSmooth = 1 - Math.exp(-5.0 * dt);
      this.camera.position.lerp(this._camTargetPos, arenaSmooth);
      this._camCurrentLook.lerp(this._camLookAt, arenaSmooth * 1.15);
    } else if (layout === 'volcanoZigZag') {
      this._camTargetPos.set(px * 0.78, py + 7.4, pz + 11.2);
      this._camLookAt.set(px * 0.72, py + 2.0, pz - 4.5);
      const smooth = 1 - Math.exp(-7.2 * dt);
      this.camera.position.lerp(this._camTargetPos, smooth);
      this._camCurrentLook.lerp(this._camLookAt, smooth * 1.15);
    } else {
      const pathCx = this.levelBuilder.getPathCenterX(pz);
      this._camTargetPos.set(px * 0.68 + pathCx * 0.32, py + 6.8, pz + 10.6);
      const smooth = 1 - Math.exp(-7.5 * dt);
      this.camera.position.lerp(this._camTargetPos, smooth);

      const progress = Math.max(0, Math.min(1, -pz / 70));
      this._camLookAt.set(THREE.MathUtils.lerp(px * 0.6, pathCx * 0.4, progress * 0.4), py + 2.2, pz - 5.0);
      this._camCurrentLook.lerp(this._camLookAt, smooth * 1.15);
    }

    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const decay = this.shakeTimer / this.shakeDuration;
      const amp = this.shakeIntensity * decay;
      this.camera.position.x += (Math.random() * 2 - 1) * amp;
      this.camera.position.y += (Math.random() * 2 - 1) * amp * 0.7;
      if (this.shakeTimer <= 0) {
        this.shakeIntensity = 0;
      }
    }

    this.camera.lookAt(this._camCurrentLook);
  }

  _handlePlayerHit(fellIntoHazard) {
    if (fellIntoHazard) {
      this.player.hearts = Math.max(0, this.player.hearts - 1);
      this.player.invulnTimer = 1.65;
      this.soundFX.playDamage();
      this._triggerCameraShake(0.24, 0.24);
      this.hud.updateHearts(this.player.hearts, this.player.maxHearts);
      this._syncDynamicMusic();

      if (this.player.hearts <= 0) {
        this._triggerGameOver();
        return;
      }
      this.player.respawnAtSafeSpot(this.levelData.spawnPos);
      const cfg = this.levelData.config;
      const msg = cfg.hasSwampWater
        ? '💦 Splash no pântano! De volta à ilha!'
        : cfg.hasWind
          ? '💨 O vento derrubou! De volta ao pilar!'
          : cfg.hasLava
            ? '🔥 Cuidado com a lava!'
            : '🌿 De volta para a trilha segura!';
      this.hud.showToast(msg, 1500);
      return;
    }

    const dmgResult = this.player.takeDamage();
    if (dmgResult === 'shielded') {
      this._triggerCameraShake(0.18, 0.18);
      this.collectibles._spawnBurst(
        this.player.position.x,
        this.player.position.y + 1.0,
        this.player.position.z,
        0x4ef2ff
      );
      this.hud.showToast('🛡️ O ESCUDO PROTEGEU LEVI E ENZO!', 1400);
      return;
    }

    if (dmgResult) {
      this._triggerCameraShake(0.24, 0.22);
      this.hud.updateHearts(this.player.hearts, this.player.maxHearts);
      this._syncDynamicMusic();

      if (this.player.hearts <= 0) {
        this._triggerGameOver();
      } else {
        this.hud.showToast('💥 Ai! Desvie dos obstáculos!', 1300);
      }
    }
  }

  _triggerGameOver() {
    this.soundFX.playGameOver();
    this.gameoverScoreEl.textContent = String(this.score).padStart(5, '0');
    this._setState(STATES.GAME_OVER);
  }

  _isStageGoalComplete() {
    const cfg = this.levelData.config;
    return (
      this.collectedCount >= cfg.goalCount &&
      this.leversActivated >= cfg.leversRequired &&
      (!cfg.needsEnzoRescue || this.enzoFreedThisRun)
    );
  }

  _tryOpenPortal() {
    if (!this._isStageGoalComplete()) return;
    if (this.levelBuilder.portalOpen) return;
    this.levelBuilder.setPortalOpen(true);
    this.soundFX.playPortalOpen();
    const cfg = this.levelData.config;
    this.hud.updateGoal(this.collectedCount, cfg.goalCount, cfg.goalLabel, cfg.goalIcon, true);
    this.hud.showToast('✨ PORTAL ABERTO NO TOPO!', 2600);
  }

  _completeCurrentLevel() {
    const cfg = this.levelData.config;
    const bonus = this.player.hearts * 100 + 250;
    this.score += bonus;

    this.saveData.completed[cfg.id] = true;
    this.saveData.highScores[cfg.id] = Math.max(this.saveData.highScores[cfg.id] || 0, this.score);
    if (cfg.id < LEVEL_CONFIGS.length) {
      this.saveData.unlockedLevel = Math.max(this.saveData.unlockedLevel, cfg.id + 1);
    }
    this._persistSave();

    if (this.currentLevelIndex >= LEVEL_CONFIGS.length - 1) {
      this.soundFX.playVictory();
      this.victoryScoreEl.textContent = String(this.score).padStart(5, '0');
      this._setState(STATES.VICTORY);
    } else {
      this.soundFX.playLevelComplete();
      this.completeDescEl.textContent = `${cfg.name} concluída (+${bonus} bônus)!`;
      this.completeScoreEl.textContent = String(this.score).padStart(5, '0');
      this._setState(STATES.LEVEL_COMPLETE);
    }
  }

  _updateWind(dt, cfg) {
    if (!cfg.hasWind) {
      this.windForceX = 0;
      return;
    }

    this.windTimer += dt;
    const cycle = 5.4;
    if (this.windTimer >= cycle) {
      this.windTimer -= cycle;
      this.windDir *= -1;
      this.windSoundPlayed = false;
    }

    if (this.windTimer < 2.1) {
      this.windForceX = 0;
      this.hud.setSpecialStatus('🍃 Vento calmo no cânion');
    } else if (this.windTimer < 2.9) {
      this.windForceX = this.windDir * 0.6;
      this.hud.setSpecialStatus(
        this.windDir > 0 ? '⚠️ VENTO VINDO ➡' : '⬅ VENTO VINDO ⚠️'
      );
    } else {
      this.windForceX = this.windDir * 3.15;
      if (!this.windSoundPlayed) {
        this.soundFX.playWindGust();
        this.windSoundPlayed = true;
      }
      this.hud.setSpecialStatus(
        this.windDir > 0 ? '💨 RAJADA FORTE ➡' : '⬅ RAJADA FORTE 💨'
      );
    }
  }

  _updateEnzoRescue(cfg) {
    if (!cfg.needsEnzoRescue || this.enzoFreedThisRun || !this.levelData.enzoCage) return;

    const cage = this.levelData.enzoCage;
    const dist = Math.hypot(this.player.position.x - cage.x, this.player.position.z - cage.z);
    if (dist < 2.25 && Math.abs(this.player.position.y - cage.y) < 2.0) {
      if (this.levelBuilder.openEnzoCage()) {
        this.enzoFreedThisRun = true;
        this.saveData.enzoRescued = true;
        this._persistSave();

        this.player.setCompanionEnabled(true);
        this.collectibles._spawnBurst(cage.x, cage.y + 1.0, cage.z, 0x38ecff);
        this.hud.setHeroButton(true, this.player.activeHero);
        this.score += 250;
        this.hud.updateScore(this.score);
        this.soundFX.playRescue();
        this._triggerCameraShake(0.28, 0.25);

        this.hud.setSpecialStatus('🦅 ENZO LIBERTADO! JUNTOS ATÉ O PORTAL!', 'boss-defeated');
        this.hud.showToast(
          '🦅 ENZO LIBERTADO! Toque em 🦕 LEVI ⇄ para voar com ele!',
          3200
        );
        this._tryOpenPortal();
      }
    }
  }

  _updateLevers(cfg) {
    if (cfg.leversRequired <= 0) return;

    const levers = this.levelData.levers;
    const px = this.player.position.x;
    const py = this.player.position.y;
    const pz = this.player.position.z;

    for (let i = 0; i < levers.length; i++) {
      const lever = levers[i];
      if (lever.activated) continue;

      const dist = Math.hypot(px - lever.x, pz - lever.z);
      if (dist < 1.25 && Math.abs(py - lever.y) < 1.8) {
        if (this.levelBuilder.activateLever(lever)) {
          this.leversActivated++;
          this.score += 150;
          this.hud.updateScore(this.score);
          this.soundFX.playLeverActivate();
          this._triggerCameraShake(0.2, 0.24);

          if (this.leversActivated >= cfg.leversRequired) {
            this.boss.triggerDefeat();
            this.obstacles.clearActiveAttacks();
            this._triggerCameraShake(0.45, 0.52);
            this.hud.setSpecialStatus('🏆 REI T-REX DERROTADO!', 'boss-defeated');
            this.hud.showToast(
              this.collectedCount >= cfg.goalCount
                ? '💥 REI T-REX DERROTADO! Entre no portal!'
                : '💥 REI T-REX DERROTADO! Pegue os ovos restantes!',
              2800
            );
            this._tryOpenPortal();
          } else {
            this.boss.triggerHit();
            this.hud.setSpecialStatus(
              `⚙️ ALAVANCAS: ${this.leversActivated}/${cfg.leversRequired} · ACERTOU O T-REX!`,
              'boss-mode'
            );
            this.hud.showToast(
              `💥 ACERTOU O REI T-REX! (${this.leversActivated}/${cfg.leversRequired}) +150`,
              1800
            );
          }
        }
      }
    }
  }

  _updatePlaying(dt, elapsed) {
    if (this.portalHintCooldown > 0) {
      this.portalHintCooldown = Math.max(0, this.portalHintCooldown - dt);
    }
    if (this.barrierToastCooldown > 0) {
      this.barrierToastCooldown = Math.max(0, this.barrierToastCooldown - dt);
    }

    const cfg = this.levelData.config;

    // 1. Vento lateral (Fase 4)
    this._updateWind(dt, cfg);

    // 2. Direção relativa à câmera + física do jogador
    this.controls.getMoveVector(this._moveVec);
    let fx = 0;
    let fz = -1;
    if (cfg.layoutType === 'bossArena') {
      const dx = this._camCurrentLook.x - this.camera.position.x;
      const dz = this._camCurrentLook.z - this.camera.position.z;
      const len = Math.hypot(dx, dz);
      if (len > 0.05) {
        fx = dx / len;
        fz = dz / len;
      }
    }
    const rx = -fz;
    const rz = fx;
    const rawRight = this._moveVec.x;
    const rawFwd = -this._moveVec.z;
    this._worldMoveVec.x = rx * rawRight + fx * rawFwd;
    this._worldMoveVec.z = rz * rawRight + fz * rawFwd;

    const { fellIntoHazard } = this.player.update(
      dt,
      this._worldMoveVec,
      this.levelBuilder,
      this.levelData.bossPos,
      this.windForceX,
      {
        onSwitchActivated: (sw) => {
          this.soundFX.playWaterSwitch();
          this.score += 120;
          this.hud.updateScore(this.score);
          this.collectibles._spawnBurst(sw.x, sw.y + 0.8, sw.z, 0x38ecff);
          this._triggerCameraShake(0.22, 0.2);
          this.hud.showToast('💧 BARREIRA DE FOGO APAGADA! +120', 1800);
        },
        onBlockedByGate: () => {
          if (this.barrierToastCooldown <= 0) {
            this.hud.showToast('🔥 Pise no cristal azul de água para apagar!', 1600);
            this.barrierToastCooldown = 1.6;
          }
        },
        onBlockBroken: (blk) => {
          this.soundFX.playIceBreak();
          this.obstacles._spawnDebris(blk.x, blk.y + 1.0, blk.z, 0x99f0ff);
          this.score += 100;
          this.hud.updateScore(this.score);
          this._triggerCameraShake(0.26, 0.22);
          this.hud.showToast('🧊 MURO QUEBRADO! +100', 1100);
        },
        onBlockedByIce: () => {
          if (this.barrierToastCooldown <= 0) {
            this.hud.showToast('🧊 Pegue a Clava de Osso ou contorne o muro!', 1600);
            this.barrierToastCooldown = 1.6;
          }
        }
      }
    );

    if (fellIntoHazard) {
      this._handlePlayerHit(true);
      if (this.state !== STATES.PLAYING) return;
    }

    // 3. Chefe T-Rex (arremesso em trilha, zigue-zague ou arena + ondas de choque)
    this.boss.update(
      dt,
      elapsed,
      ({ isFireball }) => {
        this.obstacles.spawnProjectile({
          isFireball,
          speed: cfg.boulderSpeed,
          playerPos: this.player.position,
          levelBuilder: this.levelBuilder
        });
      },
      this.player.position,
      () => {
        this.obstacles.spawnShockwave(this.levelData.arenaConfig);
        this._triggerCameraShake(0.28, 0.25);
        this.hud.showToast('🔥 PULE A ONDA DE FOGO!', 1100);
      }
    );

    // 4. Atualização e colisão de obstáculos
    this.obstacles.update(
      dt,
      elapsed,
      this.levelBuilder,
      this.player.position,
      this.windForceX,
      this.boss.defeated,
      (shakeAmt, ix, iy, iz) => {
        const dist = Math.hypot(this.player.position.x - ix, this.player.position.z - iz);
        if (dist < 14) {
          this._triggerCameraShake(shakeAmt, 0.2);
        }
      }
    );

    this.obstacles.checkInteractions(
      this.player,
      (isFireball) => {
        const pts = isFireball ? 200 : 150;
        this.score += pts;
        this.hud.updateScore(this.score);
        this._triggerCameraShake(0.32, 0.22);
        this.hud.showToast(`🦴 ESMAGOU! +${pts}`, 950);
      },
      () => {
        this._handlePlayerHit(false);
      }
    );

    if (this.state !== STATES.PLAYING) return;

    // 5. Resgate do primo Enzo (Fase 1), Alavancas (Fase 6) e Dinossauros Aliados
    this._updateEnzoRescue(cfg);
    this._updateLevers(cfg);

    this.dinoNPCs.update(dt, elapsed, this.player.position, (talk) => {
      this.soundFX.playDinoCall(talk.species);
      this.hud.showDinoDialogue(talk, 5200);
    });

    this.ambientDinoTimer -= dt;
    if (this.ambientDinoTimer <= 0) {
      this.soundFX.playAmbientDinoCall();
      this.ambientDinoTimer = 11.0 + Math.random() * 7.0;
    }

    // 6. Colecionáveis e Power-up Clava de Osso
    this.collectibles.update(
      dt,
      elapsed,
      this.player,
      (collectibleType) => {
        this.collectedCount++;
        this.score += 100;
        this.hud.updateScore(this.score);
        this.hud.updateGoal(
          this.collectedCount,
          cfg.goalCount,
          cfg.goalLabel,
          cfg.goalIcon,
          this._isStageGoalComplete()
        );

        const soundType =
          collectibleType === 'amber'
            ? 'amber'
            : collectibleType === 'fireEgg'
              ? 'fire'
              : collectibleType === 'blueCrystal'
                ? 'crystal'
                : collectibleType === 'iceEgg'
                  ? 'ice'
                  : 'egg';
        this.soundFX.playCollect(soundType);

        if (this.collectedCount >= cfg.goalCount) {
          if (cfg.needsEnzoRescue && !this.enzoFreedThisRun) {
            this.hud.showToast('✅ Ovos completos! Agora liberte o primo Enzo na jaula!', 2600);
          } else if (cfg.leversRequired > this.leversActivated) {
            this.hud.showToast(
              `✅ Ovos completos! Ative as ${cfg.leversRequired - this.leversActivated} alavancas no topo!`,
              2400
            );
          } else {
            this._tryOpenPortal();
          }
        }
      },
      () => {
        this.player.activateClub(8.0);
        this.score += 50;
        this.hud.updateScore(this.score);
        this.soundFX.playCollect('club');
        this._syncDynamicMusic();
        this.hud.showToast('🦴 CLAVA DE OSSO! Esmague os obstáculos!', 2200);
      }
    );

    // 7. Desafios cronometrados para vidas extras e poderes!
    this.challenges.update(dt, elapsed, this.player, this.levelBuilder, {
      onStart: (ch) => {
        this.hud.showToast(`⭐ DESAFIO ${ch.title}: Complete em 12s para +1 ❤️ e Poder!`, 2400);
      },
      onItemHit: (item) => {
        this.collectibles._spawnBurst(item.x, item.y, item.z, 0xffe44d);
        this.score += 50;
        this.hud.updateScore(this.score);
      },
      onFail: () => {
        this.hud.showToast('⏰ Tempo esgotado! Você pode tentar o desafio de novo!', 2000);
      },
      onComplete: (ch) => {
        this.score += 300;
        this.hud.updateScore(this.score);
        const heartRes = this.player.healHeart(true);
        this.hud.updateHearts(this.player.hearts, this.player.maxHearts);
        this.collectibles._spawnBurst(
          this.player.position.x,
          this.player.position.y + 1.1,
          this.player.position.z,
          0x4eff99
        );

        let powerLabel = '';
        if (ch.reward === 'super') {
          this.player.activateSuperPower(11.0);
          powerLabel = '⚡ SUPER VELOCIDADE & PULO!';
        } else {
          this.player.activateShield(12.0);
          powerLabel = '🛡️ ESCUDO PROTETOR!';
        }
        if (ch.type === 'targets') {
          this.player.activateClub(12.0);
        }

        const heartText = heartRes.bonusMax
          ? '💖 +1 VIDA BÔNUS (6/6) + '
          : heartRes.gained
            ? '❤️ +1 VIDA + '
            : '✨ +300 PTS + ';
        this.hud.showToast(`🏆 DESAFIO COMPLETO! ${heartText}${powerLabel}`, 3000);
        this._syncDynamicMusic();
      }
    });

    // Atualiza barra de status de Desafios e Poderes
    const ch = this.challenges.activeChallenge;
    if (ch) {
      this.hud.setSpecialStatus(
        `⭐ DESAFIO ${ch.title}: ${ch.collected}/${ch.total} (${ch.timeLeft.toFixed(1)}s)`,
        'boss-mode'
      );
    } else if (this.player.shieldTimer > 0 && this.player.superPowerTimer > 0) {
      this.hud.setSpecialStatus(
        `🛡️ ESCUDO (${Math.ceil(this.player.shieldTimer)}s) · ⚡ SUPER (${Math.ceil(this.player.superPowerTimer)}s)`,
        'boss-defeated'
      );
    } else if (this.player.shieldTimer > 0) {
      this.hud.setSpecialStatus(
        `🛡️ ESCUDO PROTETOR ATIVO (${Math.ceil(this.player.shieldTimer)}s)`,
        'boss-defeated'
      );
    } else if (this.player.superPowerTimer > 0) {
      this.hud.setSpecialStatus(
        `⚡ SUPER VELOCIDADE E PULO (${Math.ceil(this.player.superPowerTimer)}s)`,
        'boss-defeated'
      );
    } else if (!cfg.hasWind) {
      if (cfg.needsEnzoRescue && !this.enzoFreedThisRun) {
        this.hud.setSpecialStatus('🍄 PULE NOS COGUMELOS E LIBERTE O ENZO!', 'boss-mode');
      } else if (cfg.needsEnzoRescue && this.enzoFreedThisRun) {
        this.hud.setSpecialStatus('🦅 ENZO LIBERTADO! JUNTOS ATÉ O PORTAL!', 'boss-defeated');
      } else if (cfg.leversRequired > 0) {
        if (this.leversActivated >= cfg.leversRequired) {
          this.hud.setSpecialStatus('🏆 REI T-REX DERROTADO!', 'boss-defeated');
        } else {
          this.hud.setSpecialStatus(
            `⚙️ ALAVANCAS: ${this.leversActivated}/${cfg.leversRequired} · PULE AS ONDAS!`,
            'boss-mode'
          );
        }
      } else if (cfg.layoutType === 'swampRafts') {
        this.hud.setSpecialStatus('🪵 SUBA NAS JANGADAS MÓVEIS E GÊISERES!');
      } else if (cfg.layoutType === 'volcanoZigZag') {
        this.hud.setSpecialStatus('💧 PISE NOS CRISTAIS DE ÁGUA PARA APAGAR O FOGO!');
      } else if (cfg.layoutType === 'iceSlide') {
        this.hud.setSpecialStatus('⚡ FAIXAS TURBO E CLAVA NOS BLOCOS DE GELO!');
      } else {
        this.hud.setSpecialStatus('');
      }
    }

    // Sincroniza música dinâmica e UI da Clava / Voo
    const clubTime = this.player.clubTimer;
    this.hud.updateClubTimer(clubTime, Math.max(this.player.clubMaxDuration, clubTime));
    this.controls.setClubEnabled(clubTime > 0);
    if (this.player.activeHero === 'enzo') {
      this.controls.setJumpLabel(
        !this.player.onGround && this.player.airFlapsLeft > 0 ? 'VOAR!' : 'PULAR'
      );
    } else {
      this.controls.setJumpLabel('PULAR');
    }
    this._syncDynamicMusic();

    // 7. Checagem do Portal no topo
    const portalPos = this.levelData.portalPos;
    const portalDist = Math.hypot(
      this.player.position.x - portalPos.x,
      this.player.position.z - portalPos.z
    );
    if (portalDist < 1.65 && Math.abs(this.player.position.y - portalPos.y) < 2.2) {
      if (this._isStageGoalComplete()) {
        this._completeCurrentLevel();
      } else if (this.portalHintCooldown <= 0) {
        const remEggs = Math.max(0, cfg.goalCount - this.collectedCount);
        const remLevers = Math.max(0, cfg.leversRequired - this.leversActivated);
        const needEnzo = cfg.needsEnzoRescue && !this.enzoFreedThisRun;
        const msg = needEnzo
          ? '🔒 Liberte o primo Enzo na jaula primeiro!'
          : remLevers > 0 && remEggs > 0
            ? `🔒 Faltam ${remEggs} ${cfg.goalLabel} e ${remLevers} alavancas!`
            : remLevers > 0
              ? `🔒 Ative as ${remLevers} alavancas para derrotar o T-Rex!`
              : `🔒 Faltam ${remEggs} ${cfg.goalLabel} para abrir o portal!`;
        this.hud.showToast(msg, 1800);
        this.portalHintCooldown = 1.6;
      }
    }
  }

  _loop(now) {
    requestAnimationFrame(this._loop);

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    const elapsed = now / 1000;

    if (this.state === STATES.PLAYING) {
      this._updatePlaying(dt, elapsed);
    } else {
      if (this.state === STATES.STORY) {
        this.storyMovie.update(dt);
      }
      this.boss.update(dt, elapsed, null);
      this.dinoNPCs.update(dt, elapsed, null, null);
    }

    this.levelBuilder.update(dt, elapsed, this.player.position);
    this._updateCamera(dt, elapsed);
    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new DinoTrailGame();
});
