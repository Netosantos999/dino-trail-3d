/**
 * Sintetizador musical dinâmico, efeitos sonoros arcade (Web Audio API)
 * e narração falada natural em voz feminina (Web Speech API - PT-BR) com cadência por frases.
 */
export class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicEnabled = true;

    this.musicState = 'silent'; // 'silent' | 'menu' | 'explore' | 'club' | 'danger'
    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.currentStepDur = 0.25;
    this.schedulerId = null;

    this.lastStepSoundTime = 0;
    this.lastRollSoundTime = 0;

    // Narração da história em voz feminina natural PT-BR
    this.narrationEnabled = true;
    this.isNarrating = false;
    this.narrationDucking = false;
    this.onNarrationChange = null;
    this._narrationToken = 0;
    this._pauseTimeoutId = null;
    this._availableVoices = [];
    this._selectedVoiceIndex = 0;
    this._selectedFemaleVoice = null;
    this._selectedVoiceIsNatural = false;
    this._selectedVoiceIsExplicitFemale = false;
    this._pendingAndroidText = '';
    this._activeAndroidUtterance = null;
    this._androidSpeakNext = null;

    this._initAndroidTTSHooks();
    this._initVoices();
  }

  _hasAndroidBridge() {
    return typeof window !== 'undefined' && Boolean(window.AndroidTTS);
  }

  _initAndroidTTSHooks() {
    if (typeof window === 'undefined') return;
    window.__onAndroidTTSReady = () => {
      if (this._pendingAndroidText) {
        const queued = this._pendingAndroidText;
        this._pendingAndroidText = '';
        this.speakStory(queued);
      }
      this.onNarrationChange?.(this.isNarrating);
    };

    window.__onAndroidTTSEvent = (utteranceId, eventType) => {
      const handler = this._activeAndroidUtterance;
      if (!handler || handler.uid !== utteranceId) return;
      if (eventType === 'start') {
        handler.onStart?.();
      } else if (eventType === 'done') {
        handler.onDone?.();
      } else if (eventType === 'error') {
        handler.onError?.();
      }
    };
  }

  _initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const refresh = () => {
      this._refreshRankedVoices();
    };
    refresh();
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
  }

  _refreshRankedVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return [];

    const topNaturalFemale = ['francisca', 'thalita', 'brenda', 'elza', 'giovanna', 'leila', 'manuela', 'raquel', 'yara', 'leticia', 'letícia'];
    const femaleKeywords = [
      ...topNaturalFemale,
      'camila',
      'vitoria',
      'vitória',
      'luciana',
      'maria',
      'fernanda',
      'heloisa',
      'female',
      'feminina',
      'mulher',
      'pt-br-x-afs',
      'pt-br-x-ptd',
      'pt-br-x-pte'
    ];
    const maleKeywords = [
      'antonio',
      'antônio',
      'daniel',
      'donato',
      'fabio',
      'fábio',
      'humberto',
      'julio',
      'júlio',
      'nicolau',
      'valerio',
      'valério',
      'male',
      'masculin',
      'homem',
      'pt-br-x-ptf'
    ];

    const ranked = [];
    for (let i = 0; i < voices.length; i++) {
      const v = voices[i];
      const lang = (v.lang || '').toLowerCase();
      if (!lang.startsWith('pt')) continue;

      const name = (v.name || '').toLowerCase();
      const isNatural =
        name.includes('natural') ||
        name.includes('online') ||
        name.includes('neural') ||
        name.includes('google');
      const isTopNatural = topNaturalFemale.some((kw) => name.includes(kw));
      const isFemale = femaleKeywords.some((kw) => name.includes(kw));
      const isMale = maleKeywords.some((kw) => name.includes(kw));

      let score = lang.includes('br') ? 120 : 40;
      if (isNatural) score += 320;
      if (isTopNatural) score += 140;
      if (isFemale) score += 180;
      if (isMale) score -= 500;

      ranked.push({ voice: v, score, isNatural, isFemale, isMale });
    }

    const nonMale = ranked.filter((r) => !r.isMale);
    const filtered = nonMale.length > 0 ? nonMale : ranked;

    filtered.sort((a, b) => b.score - a.score);
    this._availableVoices = filtered;

    if (filtered.length > 0) {
      const idx = Math.min(this._selectedVoiceIndex, filtered.length - 1);
      const chosen = filtered[idx];
      this._selectedFemaleVoice = chosen.voice;
      this._selectedVoiceIsNatural = chosen.isNatural;
      this._selectedVoiceIsExplicitFemale = chosen.isFemale;
    }

    return filtered;
  }

  cycleVoice() {
    if (this._hasAndroidBridge()) {
      try {
        return window.AndroidTTS.cycleVoice() || this.getVoiceDisplayName();
      } catch {
        return this.getVoiceDisplayName();
      }
    }
    if (this._availableVoices.length <= 1) return this.getVoiceDisplayName();
    this._selectedVoiceIndex = (this._selectedVoiceIndex + 1) % this._availableVoices.length;
    const chosen = this._availableVoices[this._selectedVoiceIndex];
    this._selectedFemaleVoice = chosen.voice;
    this._selectedVoiceIsNatural = chosen.isNatural;
    this._selectedVoiceIsExplicitFemale = chosen.isFemale;
    return this.getVoiceDisplayName();
  }

  isSpeechSupported() {
    return this._hasAndroidBridge() || (typeof window !== 'undefined' && 'speechSynthesis' in window);
  }

  getVoiceDisplayName() {
    if (this._hasAndroidBridge()) {
      try {
        return window.AndroidTTS.getVoiceLabel() || 'Voz Feminina PT-BR';
      } catch {
        return 'Voz Feminina PT-BR';
      }
    }
    if (!this._selectedFemaleVoice) {
      this._refreshRankedVoices();
    }
    const v = this._selectedFemaleVoice;
    if (!v) return 'Voz Feminina PT-BR';
    return v.name
      .replace(/Microsoft\s+/i, '')
      .replace(/\s*-\s*Portuguese\s*\(Brazil\)/i, '')
      .replace(/Online\s*\(Natural\)/i, 'Natural')
      .trim();
  }

  _splitStoryIntoSentences(rawText) {
    const clean = rawText
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];

    // Divide em frases naturais (e em pausas longas) para leitura humana sem cortes
    const rawSentences = clean
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 1);

    const parts = [];
    for (let i = 0; i < rawSentences.length; i++) {
      const s = rawSentences[i];
      if (s.length > 135) {
        const sub = s
          .split(/(?<=[,:;])\s+/)
          .map((c) => c.trim())
          .filter((c) => c.length > 1);
        parts.push(...sub);
      } else {
        parts.push(s);
      }
    }
    return parts.length > 0 ? parts : [clean];
  }

  speakStory(text) {
    if (!this.isSpeechSupported() || this.muted || !this.narrationEnabled || !text) {
      return false;
    }

    const sentences = this._splitStoryIntoSentences(text);
    if (sentences.length === 0) return false;

    const token = ++this._narrationToken;
    if (this._pauseTimeoutId) {
      clearTimeout(this._pauseTimeoutId);
      this._pauseTimeoutId = null;
    }

    const finishAll = () => {
      if (token !== this._narrationToken) return;
      this._activeAndroidUtterance = null;
      this.isNarrating = false;
      this.narrationDucking = false;
      this.onNarrationChange?.(false);
    };

    // Rota nativa Android (Capacitor WebView via android.speech.tts.TextToSpeech)
    if (this._hasAndroidBridge()) {
      let ready = false;
      try {
        ready = Boolean(window.AndroidTTS.isAvailable());
      } catch {
        ready = false;
      }

      if (!ready) {
        this._pendingAndroidText = text;
        return true;
      }

      this._pendingAndroidText = '';
      const speakAndroidNext = (index) => {
        if (token !== this._narrationToken) return;
        if (index >= sentences.length) {
          finishAll();
          return;
        }
        const uid = `dt_${token}_${index}`;
        this._activeAndroidUtterance = {
          uid,
          onStart: () => {
            if (token !== this._narrationToken) return;
            this.isNarrating = true;
            this.narrationDucking = true;
            this.onNarrationChange?.(true);
          },
          onDone: () => {
            if (token !== this._narrationToken) return;
            const pauseMs = index === sentences.length - 2 ? 300 : 190;
            this._pauseTimeoutId = setTimeout(() => {
              this._pauseTimeoutId = null;
              speakAndroidNext(index + 1);
            }, pauseMs);
          },
          onError: () => {
            finishAll();
          }
        };

        try {
          window.AndroidTTS.speak(sentences[index], 0.98, 1.05, uid);
        } catch {
          finishAll();
        }
      };

      speakAndroidNext(0);
      return true;
    }

    const synth = window.speechSynthesis;
    if (!this._selectedFemaleVoice) {
      this._refreshRankedVoices();
    }

    const voice = this._selectedFemaleVoice;
    const isNatural = this._selectedVoiceIsNatural;
    const isExplicitFemale = this._selectedVoiceIsExplicitFemale;

    const speakNext = (index) => {
      if (token !== this._narrationToken) return;
      if (index >= sentences.length) {
        finishAll();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(sentences[index]);
      utterance.lang = 'pt-BR';
      if (voice) {
        utterance.voice = voice;
      }
      // Mantém tom natural (1.0 em vozes neurais/Google evita distorção metálica)
      utterance.rate = isNatural ? 0.98 : 0.94;
      utterance.pitch = isNatural || isExplicitFemale ? 1.0 : 1.06;
      utterance.volume = 1.0;

      utterance.onstart = () => {
        if (token !== this._narrationToken) return;
        this.isNarrating = true;
        this.narrationDucking = true;
        this.onNarrationChange?.(true);
      };

      utterance.onend = () => {
        if (token !== this._narrationToken) return;
        const pauseMs = index === sentences.length - 2 ? 320 : 210;
        this._pauseTimeoutId = setTimeout(() => {
          this._pauseTimeoutId = null;
          speakNext(index + 1);
        }, pauseMs);
      };

      utterance.onerror = () => {
        finishAll();
      };

      try {
        synth.speak(utterance);
      } catch {
        finishAll();
      }
    };

    const needsCancelDelay = synth.speaking || synth.pending;
    if (needsCancelDelay) {
      synth.cancel();
      this._pauseTimeoutId = setTimeout(() => {
        this._pauseTimeoutId = null;
        speakNext(0);
      }, 45);
    } else {
      speakNext(0);
    }

    return true;
  }

  stopNarration() {
    this._narrationToken++;
    this._pendingAndroidText = '';
    this._activeAndroidUtterance = null;
    if (this._pauseTimeoutId) {
      clearTimeout(this._pauseTimeoutId);
      this._pauseTimeoutId = null;
    }
    if (this._hasAndroidBridge()) {
      try {
        window.AndroidTTS.stop();
      } catch {
        // Ignora erro ao parar TTS nativo
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignora erro ao cancelar fala
      }
    }
    if (this.isNarrating || this.narrationDucking) {
      this.isNarrating = false;
      this.narrationDucking = false;
      this.onNarrationChange?.(false);
    }
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this._ensureMusicLoop();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopNarration();
    }
    return this.muted;
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    return this.musicEnabled;
  }

  setMusicState(state) {
    if (this.musicState === state) return;
    this.musicState = state;
    if (this.ctx && state !== 'silent') {
      this.nextStepTime = Math.max(this.nextStepTime, this.ctx.currentTime + 0.05);
    }
  }

  _canPlay() {
    if (this.muted) return false;
    if (!this.ctx) this.unlock();
    return Boolean(this.ctx && this.ctx.state === 'running');
  }

  _ensureMusicLoop() {
    if (this.schedulerId !== null) return;
    this.schedulerId = setInterval(() => this._tickMusic(), 60);
  }

  _tickMusic() {
    if (this.muted || !this.musicEnabled || this.musicState === 'silent') return;
    if (!this.ctx || this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;
    if (this.nextStepTime < now) {
      this.nextStepTime = now + 0.04;
    }

    const bpm =
      this.musicState === 'club'
        ? 152
        : this.musicState === 'danger'
          ? 138
          : this.musicState === 'menu'
            ? 98
            : 120;
    const stepDur = 60 / bpm / 2;
    this.currentStepDur = stepDur;

    while (this.nextStepTime < now + 0.14) {
      this._scheduleMusicStep(this.stepIndex % 16, this.nextStepTime, stepDur);
      this.nextStepTime += stepDur;
      this.stepIndex = (this.stepIndex + 1) % 16;
    }
  }

  /**
   * Fase rítmica determinística (0..2) sincronizada com a batida da música
   * (e fallback suave caso o som esteja no mudo, para nunca travar a Fase 7).
   */
  getRhythmCycle(elapsed) {
    if (
      !this.muted &&
      this.musicEnabled &&
      this.musicState !== 'silent' &&
      this.ctx &&
      this.ctx.state === 'running'
    ) {
      const barDur = Math.max(0.4, this.currentStepDur * 8);
      return (this.ctx.currentTime / barDur) % 2;
    }
    return (elapsed * 0.44) % 2;
  }

  _scheduleMusicStep(step, t, stepDur) {
    const mode = this.musicState;
    const duck = this.narrationDucking ? 0.22 : 1.0;

    if (
      step % 4 === 0 ||
      (mode === 'danger' && step % 4 === 2) ||
      (mode === 'club' && step % 2 === 0)
    ) {
      const kickVol = (mode === 'menu' ? 0.045 : 0.085) * duck;
      this._toneAt(118, 42, 0.12, 'sine', kickVol, t);
    }

    if (step % 2 === 1) {
      const shakerVol = (mode === 'club' ? 0.035 : 0.02) * duck;
      this._noiseAt(0.045, 2800, shakerVol, t);
    }

    if (step === 3 || step === 7 || step === 11 || step === 14) {
      const congaFreq = step === 7 ? 310 : 240;
      this._toneAt(congaFreq, congaFreq * 0.86, 0.07, 'triangle', 0.035 * duck, t);
    }

    const exploreBass = [
      110, 0, 110, 130.81, 146.83, 0, 130.81, 98, 110, 0, 110, 146.83, 164.81, 0, 146.83, 130.81
    ];
    const dangerBass = [
      110, 110, 116.54, 110, 123.47, 110, 116.54, 98, 110, 110, 130.81, 123.47, 116.54, 110,
      103.83, 98
    ];
    const bassNotes = mode === 'danger' ? dangerBass : exploreBass;
    const bFreq = bassNotes[step];
    if (bFreq > 0) {
      this._toneAt(
        bFreq,
        bFreq * 0.98,
        stepDur * 0.85,
        mode === 'club' ? 'sawtooth' : 'triangle',
        (mode === 'menu' ? 0.028 : 0.055) * duck,
        t
      );
    }

    const exploreMelody = [
      440, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25, 440, 523.25, 659.25, 0, 783.99, 659.25,
      587.33, 523.25
    ];
    const clubMelody = [
      587.33, 659.25, 783.99, 880, 783.99, 659.25, 880, 1046.5, 880, 783.99, 659.25, 783.99, 880,
      987.77, 1046.5, 880
    ];
    const dangerMelody = [
      440, 0, 466.16, 440, 523.25, 0, 466.16, 415.3, 440, 0, 523.25, 554.37, 587.33, 523.25,
      466.16, 415.3
    ];

    const mel = mode === 'club' ? clubMelody : mode === 'danger' ? dangerMelody : exploreMelody;
    const mFreq = mel[step];
    if (mFreq > 0) {
      const melVol = (mode === 'menu' ? 0.025 : mode === 'club' ? 0.06 : 0.045) * duck;
      const wave = mode === 'club' ? 'square' : 'triangle';
      this._toneAt(mFreq, mFreq, stepDur * 0.9, wave, melVol, t);
    }
  }

  _toneAt(freqStart, freqEnd, duration, type, gainValue, startTime) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainValue, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  _noiseAt(duration, filterFreq, gainValue, startTime) {
    if (!this.ctx) return;
    const bufferSize = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, startTime);
    filter.Q.setValueAtTime(1.2, startTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainValue, startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    source.start(startTime);
    source.stop(startTime + duration + 0.02);
  }

  _tone(freqStart, freqEnd, duration, type = 'sine', gainValue = 0.16, delay = 0) {
    if (!this._canPlay()) return;
    this._toneAt(freqStart, freqEnd, duration, type, gainValue, this.ctx.currentTime + delay);
  }

  _noise(duration, filterFreq = 800, gainValue = 0.18, delay = 0) {
    if (!this._canPlay()) return;
    this._noiseAt(duration, filterFreq, gainValue, this.ctx.currentTime + delay);
  }

  playStep(surface = 'dirt') {
    if (!this._canPlay()) return;
    const now = performance.now();
    if (now - this.lastStepSoundTime < 185) return;
    this.lastStepSoundTime = now;

    if (surface === 'wood') {
      this._tone(210, 120, 0.05, 'triangle', 0.075);
    } else if (surface === 'ice') {
      this._tone(680, 420, 0.045, 'sine', 0.045);
      this._noise(0.035, 3200, 0.03);
    } else {
      this._tone(132, 74, 0.055, 'triangle', 0.06);
    }
  }

  playJump() {
    this._tone(240, 560, 0.16, 'triangle', 0.15);
    this._tone(360, 720, 0.12, 'sine', 0.08, 0.03);
  }

  playWingFlap() {
    this._noise(0.11, 520, 0.12);
    this._tone(320, 480, 0.11, 'sine', 0.08);
  }

  playRescue() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this._tone(n, n * 1.02, 0.18, 'triangle', 0.14, idx * 0.06);
    });
  }

  playCollect(kind = 'egg') {
    if (kind === 'club') {
      this._tone(392, 523, 0.11, 'square', 0.1);
      this._tone(523, 659, 0.11, 'square', 0.1, 0.08);
      this._tone(659, 784, 0.22, 'triangle', 0.15, 0.16);
      return;
    }

    if (kind === 'crystal' || kind === 'ice') {
      this._tone(698, 1046, 0.1, 'sine', 0.14);
      this._tone(1046, 1568, 0.18, 'triangle', 0.12, 0.06);
      return;
    }

    if (kind === 'fire') {
      this._tone(523, 659, 0.09, 'triangle', 0.14);
      this._tone(659, 988, 0.16, 'sine', 0.14, 0.07);
      return;
    }

    if (kind === 'amber') {
      this._tone(587, 880, 0.11, 'sine', 0.13);
      this._tone(880, 1174, 0.16, 'triangle', 0.11, 0.06);
      return;
    }

    this._tone(523.25, 659.25, 0.09, 'sine', 0.14);
    this._tone(659.25, 1046.5, 0.15, 'triangle', 0.13, 0.07);
  }

  playClubSwing() {
    this._noise(0.14, 1100, 0.16);
    this._tone(260, 120, 0.13, 'sawtooth', 0.08);
  }

  playRockSmash() {
    this._noise(0.24, 420, 0.28);
    this._tone(175, 45, 0.22, 'sawtooth', 0.18);
    this._tone(540, 820, 0.12, 'triangle', 0.1, 0.04);
  }

  playTRexRoar() {
    this._tone(115, 58, 0.42, 'sawtooth', 0.16);
    this._tone(84, 44, 0.46, 'triangle', 0.15, 0.04);
    this._noise(0.36, 320, 0.16);
  }

  playDinoCall(species = 'brachiosaurus') {
    if (!this._canPlay()) return;
    if (species === 'brachiosaurus') {
      // Chamado longo e melódico estilo Braquiossauro clássico
      this._tone(185, 255, 0.45, 'triangle', 0.13);
      this._tone(255, 138, 0.65, 'sine', 0.14, 0.36);
      return;
    }
    if (species === 'raptor') {
      // Latido agudo ritmado estilo Velociraptor
      this._tone(780, 520, 0.09, 'square', 0.08);
      this._tone(860, 490, 0.09, 'square', 0.08, 0.12);
      this._tone(680, 920, 0.12, 'triangle', 0.1, 0.24);
      return;
    }
    if (species === 'triceratops') {
      // Mugido grave amigável
      this._tone(138, 92, 0.38, 'sawtooth', 0.1);
      this._tone(108, 76, 0.32, 'triangle', 0.12, 0.12);
      return;
    }
    // Estegossauro / Anquilossauro
    this._tone(165, 112, 0.28, 'triangle', 0.12);
    this._tone(128, 96, 0.26, 'sine', 0.1, 0.15);
  }

  playAmbientDinoCall() {
    if (!this._canPlay() || this.narrationDucking) return;
    const pick = Math.random();
    if (pick < 0.45) {
      // Chamado distante suave de Braquiossauro ecoando no vale
      this._tone(195, 265, 0.5, 'sine', 0.055);
      this._tone(265, 150, 0.68, 'sine', 0.05, 0.4);
    } else if (pick < 0.8) {
      // Pio distante de Pterodáctilo / Raptor
      this._tone(920, 620, 0.14, 'triangle', 0.045);
      this._tone(840, 580, 0.14, 'triangle', 0.04, 0.18);
    } else {
      // Grunhido grave distante na selva
      this._tone(110, 74, 0.42, 'triangle', 0.055);
    }
  }

  playBoulderRoll() {
    if (!this._canPlay()) return;
    const now = performance.now();
    if (now - this.lastRollSoundTime < 450) return;
    this.lastRollSoundTime = now;
    this._tone(92, 66, 0.18, 'triangle', 0.055);
    this._noise(0.16, 220, 0.04);
  }

  playWindGust() {
    this._noise(0.55, 650, 0.085);
  }

  playHazardImpact() {
    this._noise(0.2, 480, 0.16);
    this._tone(150, 55, 0.18, 'triangle', 0.11);
  }

  playLeverActivate() {
    this._tone(220, 330, 0.14, 'square', 0.1);
    this._tone(440, 660, 0.22, 'triangle', 0.14, 0.09);
  }

  playBossDefeat() {
    this._tone(190, 48, 0.65, 'sawtooth', 0.18);
    this._noise(0.55, 280, 0.22);
    this.playPortalOpen();
  }

  playDamage() {
    this._tone(210, 75, 0.26, 'sawtooth', 0.18);
    this._noise(0.16, 300, 0.14);
  }

  playPortalOpen() {
    const notes = [392, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((n, idx) => {
      this._tone(n, n * 1.04, 0.24, 'triangle', 0.14, idx * 0.07);
    });
  }

  playLevelComplete() {
    const melody = [523.25, 659.25, 783.99, 1046.5];
    melody.forEach((n, idx) => {
      this._tone(n, n, 0.2, 'triangle', 0.16, idx * 0.11);
    });
  }

  playVictory() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5, 1567.98];
    fanfare.forEach((n, idx) => {
      const dur = idx === fanfare.length - 1 ? 0.42 : 0.14;
      this._tone(n, n * 1.01, dur, 'triangle', 0.17, idx * 0.1);
    });
  }

  playGameOver() {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => {
      this._tone(n, n * 0.92, 0.22, 'sawtooth', 0.11, idx * 0.14);
    });
  }

  playBounce() {
    this._tone(210, 520, 0.18, 'sine', 0.18);
    this._tone(360, 720, 0.14, 'triangle', 0.12, 0.05);
  }

  playBoost() {
    this._noise(0.18, 1600, 0.09);
    this._tone(440, 880, 0.16, 'triangle', 0.13);
    this._tone(660, 1180, 0.18, 'sine', 0.11, 0.05);
  }

  playUpdraft() {
    this._noise(0.28, 950, 0.07);
    this._tone(330, 660, 0.24, 'sine', 0.11);
  }

  playWaterSwitch() {
    this._noise(0.22, 1300, 0.12);
    this._tone(493.88, 783.99, 0.16, 'sine', 0.15);
    this._tone(783.99, 1046.5, 0.22, 'triangle', 0.13, 0.08);
  }

  playIceBreak() {
    this._noise(0.22, 2400, 0.18);
    this._tone(920, 340, 0.14, 'triangle', 0.14);
    this._tone(1320, 680, 0.12, 'sine', 0.11, 0.04);
  }

  playShockwave() {
    this._tone(130, 48, 0.45, 'sawtooth', 0.16);
    this._noise(0.32, 340, 0.14);
  }

  playBossHit() {
    this._noise(0.26, 480, 0.22);
    this._tone(240, 72, 0.34, 'sawtooth', 0.18);
    this._tone(523.25, 783.99, 0.18, 'triangle', 0.14, 0.08);
  }

  playChallengeStart() {
    this._tone(440, 587.33, 0.12, 'triangle', 0.15);
    this._tone(587.33, 880, 0.18, 'sine', 0.14, 0.09);
  }

  playChallengeWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this._tone(n, n * 1.02, 0.18, 'triangle', 0.15, idx * 0.07);
    });
  }

  playHeartUp() {
    this._tone(523.25, 783.99, 0.12, 'sine', 0.15);
    this._tone(783.99, 1046.5, 0.2, 'triangle', 0.14, 0.08);
  }

  playShieldBreak() {
    this._noise(0.18, 1800, 0.15);
    this._tone(720, 280, 0.22, 'triangle', 0.14);
  }

  playHubSecret() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this._tone(n, n * 1.03, 0.2, 'triangle', 0.15, idx * 0.06);
    });
  }

  playRhythmChime(active = true) {
    this._tone(active ? 659.25 : 440, active ? 880 : 392, 0.14, 'sine', 0.07);
  }

  playSinkSplash() {
    this._noise(0.24, 720, 0.14);
    this._tone(240, 140, 0.2, 'sine', 0.11);
  }

  playCrumble() {
    this._noise(0.28, 360, 0.18);
    this._tone(140, 62, 0.24, 'sawtooth', 0.13);
  }

  playAirCrystal() {
    this._tone(659.25, 987.77, 0.15, 'sine', 0.16);
    this._tone(987.77, 1318.5, 0.22, 'triangle', 0.14, 0.07);
  }

  playSkyShieldBreak() {
    this._noise(0.32, 2200, 0.22);
    this._tone(880, 220, 0.28, 'sawtooth', 0.16);
    this._tone(587.33, 1174.66, 0.26, 'triangle', 0.15, 0.1);
  }

  playCameraSnap() {
    this._tone(420, 620, 0.08, 'sine', 0.08);
  }

  playNoemiSwap() {
    this._tone(587.33, 880, 0.1, 'sine', 0.13);
    this._tone(880, 1174.66, 0.14, 'triangle', 0.11, 0.07);
  }

  playCompassPulse() {
    this._tone(987.77, 1318.5, 0.09, 'sine', 0.065);
    this._tone(1318.5, 1567.98, 0.11, 'sine', 0.045, 0.05);
  }
}
