/**
 * Interface superior limpa (HUD) com placa de osso para corações,
 * botão de trocar entre Levi e Enzo, pontuação, meta e botões de música/som.
 */
export class HUD {
  constructor({ onToggleMusic, onToggleMute, onPause, onSwapHero }) {
    this.root = document.getElementById('hud');
    this.jungleFrame = document.getElementById('jungle-frame');
    this.heartsEl = document.getElementById('hud-hearts');
    this.scoreEl = document.getElementById('hud-score');
    this.levelNameEl = document.getElementById('hud-level-name');
    this.goalBadgeEl = document.getElementById('hud-goal-badge');
    this.goalIconEl = document.getElementById('hud-goal-icon');
    this.goalTextEl = document.getElementById('hud-goal-text');

    this.clubBarEl = document.getElementById('hud-club-bar');
    this.clubFillEl = document.getElementById('hud-club-fill');
    this.clubTimeEl = document.getElementById('hud-club-time');
    this.specialBadgeEl = document.getElementById('hud-special-badge');
    this.dialogueEl = document.getElementById('hud-dino-dialogue');
    this.dialogueIconEl = document.getElementById('dino-dialogue-icon');
    this.dialogueSpeakerEl = document.getElementById('dino-dialogue-speaker');
    this.dialogueTextEl = document.getElementById('dino-dialogue-text');
    this.toastEl = document.getElementById('hud-toast');

    this.btnHero = document.getElementById('btn-hero');
    this.btnMusic = document.getElementById('btn-music');
    this.btnMute = document.getElementById('btn-mute');
    this.btnPause = document.getElementById('btn-pause');

    this.toastTimeout = null;
    this.dialogueTimeout = null;
    this.lastHearts = -1;
    this.lastMaxHearts = -1;

    this.btnHero.addEventListener('click', (e) => {
      e.stopPropagation();
      onSwapHero?.();
    });

    this.btnMusic.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleMusic?.();
    });

    this.btnMute.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleMute?.();
    });

    this.btnPause.addEventListener('click', (e) => {
      e.stopPropagation();
      onPause?.();
    });
  }

  setVisible(visible) {
    this.root.classList.toggle('hidden', !visible);
    if (this.jungleFrame) {
      this.jungleFrame.classList.toggle('hidden', !visible);
    }
  }

  setHeroButton(visible, activeHero = 'levi') {
    this.btnHero.classList.toggle('hidden', !visible);
    this.btnHero.classList.toggle('enzo-active', activeHero === 'enzo');
    this.btnHero.textContent = activeHero === 'enzo' ? '🦅 ENZO ⇄' : '🦕 LEVI ⇄';
  }

  setMuted(muted) {
    this.btnMute.textContent = muted ? '🔇' : '🔊';
    this.btnMute.classList.toggle('muted-btn', muted);
  }

  setMusicEnabled(enabled) {
    this.btnMusic.textContent = enabled ? '🎵' : '🎶';
    this.btnMusic.classList.toggle('muted-btn', !enabled);
    this.btnMusic.title = enabled ? 'Desativar Música' : 'Ativar Música';
  }

  updateHearts(hearts, maxHearts = 5) {
    if (hearts === this.lastHearts && maxHearts === this.lastMaxHearts) return;
    this.lastHearts = hearts;
    this.lastMaxHearts = maxHearts;
    this.heartsEl.innerHTML = '';

    const svgNS = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < maxHearts; i++) {
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('class', `heart-svg${i < hearts ? '' : ' lost'}`);

      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute(
        'd',
        'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
      );
      path.setAttribute('fill', '#ef333a');
      path.setAttribute('stroke', '#631015');
      path.setAttribute('stroke-width', '1.6');
      svg.appendChild(path);

      this.heartsEl.appendChild(svg);
    }
  }

  updateScore(score) {
    this.scoreEl.textContent = String(score).padStart(5, '0');
  }

  setLevelInfo(levelConfig) {
    this.levelNameEl.textContent = levelConfig.name.toUpperCase();
    this.goalIconEl.textContent = levelConfig.goalIcon;
    this.updateGoal(0, levelConfig.goalCount, levelConfig.goalLabel, levelConfig.goalIcon);
    this.setSpecialStatus('');
  }

  updateGoal(collected, target, label, icon, portalOpenOverride = null) {
    if (icon) this.goalIconEl.textContent = icon;
    const isComplete = portalOpenOverride !== null ? portalOpenOverride : collected >= target;
    this.goalBadgeEl.classList.toggle('ready', isComplete);
    this.goalTextEl.textContent = isComplete
      ? `${label}: ${collected}/${target} ✨`
      : `${label}: ${collected}/${target}`;
  }

  updateClubTimer(timeLeft, maxDuration = 8) {
    if (timeLeft <= 0) {
      this.clubBarEl.classList.add('hidden');
      return;
    }
    this.clubBarEl.classList.remove('hidden');
    const pct = Math.max(0, Math.min(100, (timeLeft / maxDuration) * 100));
    this.clubFillEl.style.width = `${pct.toFixed(1)}%`;
    this.clubTimeEl.textContent = `${timeLeft.toFixed(1)}s`;
  }

  setSpecialStatus(text, variant = '') {
    if (!text) {
      this.specialBadgeEl.classList.add('hidden');
      this.specialBadgeEl.className = 'hud-special-badge hidden';
      return;
    }
    this.specialBadgeEl.textContent = text;
    this.specialBadgeEl.className = `hud-special-badge${variant ? ` ${variant}` : ''}`;
  }

  showDinoDialogue({ icon, name, message }, durationMs = 4800) {
    if (!this.dialogueEl) return;
    if (this.dialogueTimeout) {
      clearTimeout(this.dialogueTimeout);
    }
    this.dialogueIconEl.textContent = icon || '🦕';
    this.dialogueSpeakerEl.textContent = name || 'Dinossauro Amigo';
    this.dialogueTextEl.textContent = `"${message}"`;
    this.dialogueEl.classList.remove('hidden');

    this.dialogueTimeout = setTimeout(() => {
      this.dialogueEl.classList.add('hidden');
      this.dialogueTimeout = null;
    }, durationMs);
  }

  hideDinoDialogue() {
    if (this.dialogueTimeout) {
      clearTimeout(this.dialogueTimeout);
      this.dialogueTimeout = null;
    }
    if (this.dialogueEl) {
      this.dialogueEl.classList.add('hidden');
    }
  }

  showToast(message, durationMs = 2200) {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastEl.textContent = message;
    this.toastEl.classList.remove('hidden');
    this.toastTimeout = setTimeout(() => {
      this.toastEl.classList.add('hidden');
      this.toastTimeout = null;
    }, durationMs);
  }
}
