/**
 * Motor de mini-filme animado em Canvas 2D (60 FPS, zero contexto WebGL extra)
 * exibido dentro da caixa de cinema da tela de História antes de cada capítulo.
 * Desenha cenas animadas com Levi (cabelo branco espetado), Enzo, Rei T-Rex e cenários dinâmicos.
 */
export class StoryMovie {
  constructor() {
    this.canvas = document.getElementById('story-movie-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.sceneBadgeEl = document.getElementById('story-movie-scene');
    this.captionEl = document.getElementById('story-movie-caption');
    this.progressEl = document.getElementById('story-movie-progress');
    this.replayBtn = document.getElementById('btn-story-replay');

    this.active = false;
    this.chapterId = 1;
    this.time = 0;
    this.scenes = [];
    this.totalDuration = 16;

    if (this.replayBtn) {
      this.replayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.restart();
      });
    }
    if (this.canvas) {
      this.canvas.addEventListener('click', () => this.restart());
    }
  }

  start(chapterId) {
    this.chapterId = chapterId || 1;
    this.scenes = this._buildScenesForChapter(this.chapterId);
    this.totalDuration = this.scenes.reduce((acc, s) => acc + s.duration, 0) || 15;
    this.time = 0;
    this.active = true;
    this.update(0);
  }

  restart() {
    this.time = 0;
    this.update(0);
  }

  stop() {
    this.active = false;
  }

  update(dt) {
    if (!this.active || !this.ctx || !this.canvas || this.scenes.length === 0) return;

    this.time = (this.time + dt) % this.totalDuration;

    // Descobre qual cena está tocando no momento
    let acc = 0;
    let sceneIdx = 0;
    let localTime = 0;
    for (let i = 0; i < this.scenes.length; i++) {
      const s = this.scenes[i];
      if (this.time < acc + s.duration || i === this.scenes.length - 1) {
        sceneIdx = i;
        localTime = Math.max(0, this.time - acc);
        break;
      }
      acc += s.duration;
    }

    const activeScene = this.scenes[sceneIdx];
    const progressT = Math.max(0, Math.min(1, localTime / activeScene.duration));

    if (this.sceneBadgeEl) {
      this.sceneBadgeEl.textContent = `🎬 CENA ${sceneIdx + 1}/${this.scenes.length}`;
    }
    if (this.captionEl) {
      this.captionEl.textContent = activeScene.caption;
    }
    if (this.progressEl) {
      this.progressEl.style.width = `${((this.time / this.totalDuration) * 100).toFixed(1)}%`;
    }

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.save();
    ctx.clearRect(0, 0, w, h);

    // Leve tremor de câmera se a cena definir intensidade
    const shake = activeScene.shake ? activeScene.shake(progressT) : 0;
    if (shake > 0) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    activeScene.draw(ctx, w, h, progressT, this.time);

    // Transição cinematográfica suave entre cenas
    if (localTime < 0.28) {
      ctx.fillStyle = `rgba(8, 12, 10, ${(1 - localTime / 0.28) * 0.72})`;
      ctx.fillRect(-10, -10, w + 20, h + 20);
    } else if (activeScene.duration - localTime < 0.22) {
      const fadeOut = 1 - (activeScene.duration - localTime) / 0.22;
      ctx.fillStyle = `rgba(8, 12, 10, ${fadeOut * 0.65})`;
      ctx.fillRect(-10, -10, w + 20, h + 20);
    }

    ctx.restore();
  }

  /* ==========================================================================
   * Roteiros Animados por Capítulo
   * ========================================================================== */

  _buildScenesForChapter(id) {
    if (id === 1) return this._chapter1Scenes();
    if (id === 2) return this._chapter2Scenes();
    if (id === 3) return this._chapter3Scenes();
    if (id === 4) return this._chapter4Scenes();
    if (id === 5) return this._chapter5Scenes();
    if (id === 6) return this._chapter6Scenes();
    if (id === 7) return this._chapter7Scenes();
    if (id === 8) return this._chapter8Scenes();
    if (id === 9) return this._chapter9Scenes();
    return this._chapter10Scenes();
  }

  _chapter1Scenes() {
    return [
      {
        duration: 4.4,
        caption: 'Em Massapê (CE), Levi, Enzo e a prima Noemi de Feiticeiro brincavam...',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#7ed9a9', '#e8f5b8', true);
          this._drawVolcanoBg(ctx, w, h, w * 0.76, h * 0.68, 0.85, false);
          this._drawPalm(ctx, w * 0.14, h * 0.74, 0.9, Math.sin(gt * 2) * 0.05);
          this._drawPalm(ctx, w * 0.88, h * 0.74, 0.82, -Math.sin(gt * 2) * 0.05);
          this._drawGround(ctx, w, h, '#4ba843', '#8c6239');

          this._drawMushroom(ctx, w * 0.26, h * 0.75, Math.abs(Math.sin(gt * 5)) * 0.25);
          // 4 Ovos no ninho
          for (let i = 0; i < 4; i++) {
            this._drawEgg(ctx, w * (0.64 + i * 0.052), h * 0.72, '#ffe866', '#e09b16', 0.42);
          }
          // Levi pulando feliz + Noemi acenando + Enzo voando em volta
          const jumpY = Math.abs(Math.sin(gt * 4.5)) * 22;
          this._drawLevi(ctx, w * 0.26, h * 0.63 - jumpY, 0.84, 'happy', gt);
          this._drawNoemi(ctx, w * 0.41, h * 0.68, 0.84, 'happy', gt);
          this._drawEnzo(
            ctx,
            w * 0.52 + Math.sin(gt * 2.5) * 18,
            h * 0.4 + Math.cos(gt * 3.5) * 10,
            0.78,
            gt * 10,
            'happy'
          );
        }
      },
      {
        duration: 4.4,
        caption: 'De repente, o Rei T-Rex invadiu rugindo e roubou os Ovos!',
        shake: (p) => (p < 0.35 ? 6 * (1 - p / 0.35) : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#5b7268', '#d9a46c', false);
          this._drawVolcanoBg(ctx, w, h, w * 0.22, h * 0.68, 0.9, true);
          this._drawGround(ctx, w, h, '#458a3b', '#755131');

          const rexX = w * (1.1 - Math.min(1, p * 1.4) * 0.42);
          this._drawTRex(ctx, rexX, h * 0.68, 1.0, Math.sin(gt * 14) > 0 ? 1 : 0.4, 0, false);

          // Ovos voando para as garras do T-Rex
          const grab = Math.min(1, Math.max(0, (p - 0.35) / 0.5));
          for (let i = 0; i < 4; i++) {
            const ex = w * (0.48 + i * 0.04) * (1 - grab) + (rexX - 24) * grab;
            const ey = h * 0.72 * (1 - grab) + h * 0.48 * grab;
            this._drawEgg(ctx, ex, ey, '#ffe866', '#e09b16', 0.36);
          }
          this._drawLevi(ctx, w * 0.2, h * 0.71, 0.84, 'shock', gt);
          this._drawExclamation(ctx, w * 0.2, h * 0.48, gt);
        }
      },
      {
        duration: 4.4,
        caption: 'E prendeu o primo Enzo em uma jaula na Trilha da Selva!',
        shake: (p) => (p > 0.35 && p < 0.55 ? 5 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#7bc49e', '#d6e3a8', true);
          this._drawGround(ctx, w, h, '#4ba843', '#8c6239');
          this._drawPalm(ctx, w * 0.14, h * 0.74, 0.85, 0);

          const dropT = Math.min(1, p / 0.42);
          const cageY = -40 * (1 - dropT) + h * 0.72 * dropT;
          this._drawEnzo(ctx, w * 0.62, h * 0.64, 0.76, gt * 12, 'trapped');
          this._drawCage(ctx, w * 0.62, cageY, 1.0);

          if (p > 0.45) {
            this._drawBubbleText(ctx, w * 0.62, h * 0.32, 'Socorro, Levi!');
          }
          this._drawLevi(ctx, w * 0.26, h * 0.71, 0.86, 'shock', gt);
        }
      },
      {
        duration: 4.2,
        caption: 'Levi e Noemi partiram juntos pelos cogumelos para salvar Enzo!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#87ddb2', '#eef7c3', true);
          this._drawVolcanoBg(ctx, w, h, w * 0.78, h * 0.68, 0.85, false);
          this._drawGround(ctx, w, h, '#4ba843', '#8c6239');
          this._drawMushroom(ctx, w * 0.48, h * 0.74, p > 0.35 && p < 0.65 ? 0.3 : 0);

          // Plataforma alta na copa da árvore com ovo dourado
          this._drawTreeCanopyPlatform(ctx, w * 0.78, h * 0.44);
          this._drawEgg(ctx, w * 0.78, h * 0.36, '#ffe866', '#e09b16', 0.4);

          const lx = w * (0.14 + p * 0.62);
          const arc = p > 0.35 ? Math.sin(Math.min(1, (p - 0.35) / 0.65) * Math.PI) * 76 : 0;
          this._drawNoemi(ctx, lx - 24, h * 0.7 - arc * 0.85, 0.82, 'run', gt);
          this._drawLevi(ctx, lx, h * 0.71 - arc, 0.86, 'hero', gt);
        }
      }
    ];
  }

  _chapter2Scenes() {
    return [
      {
        duration: 4.8,
        caption: 'Levi, Enzo e a prima Noemi chegaram às Ilhas do Pântano Mágico!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#1d3c47', '#4a7c7d', false);
          this._drawSwampWater(ctx, w, h, gt);
          this._drawSwampIsland(ctx, w * 0.25, h * 0.74, 62);
          this._drawSwampIsland(ctx, w * 0.75, h * 0.72, 56);
          this._drawEgg(ctx, w * 0.75, h * 0.62, '#ffb830', '#d95c00', 0.42, true);
          this._drawNoemi(ctx, w * 0.14, h * 0.67, 0.8, 'happy', gt);
          this._drawLevi(ctx, w * 0.26, h * 0.66, 0.84, 'hero', gt);
          this._drawEnzo(ctx, w * 0.38, h * 0.46 + Math.sin(gt * 4) * 8, 0.76, gt * 9, 'happy');
        }
      },
      {
        duration: 5.2,
        caption: 'Jangadas de madeira deslizam sobre a água e gêiseres lançam ao alto!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#1d3c47', '#4a7c7d', false);
          this._drawSwampWater(ctx, w, h, gt);
          this._drawSwampIsland(ctx, w * 0.16, h * 0.76, 48);
          this._drawSwampIsland(ctx, w * 0.82, h * 0.66, 54);

          // Jangada móvel carregando Levi
          const raftX = w * (0.28 + Math.sin(p * Math.PI) * 0.3);
          this._drawRaft(ctx, raftX, h * 0.74, 58);
          const bounceY = p > 0.6 ? Math.sin(((p - 0.6) / 0.4) * Math.PI) * 58 : 0;
          this._drawLevi(ctx, raftX, h * 0.67 - bounceY, 0.82, 'run', gt);

          // Gêiser de vapor azul
          this._drawGeyser(ctx, w * 0.66, h * 0.76, p > 0.55 ? 1 : 0.4, gt);
          this._drawEgg(ctx, w * 0.82, h * 0.56, '#ffb830', '#d95c00', 0.42, true);
        }
      },
      {
        duration: 4.8,
        caption: 'Enzo plana desviando dos pterodáctilos para pegar os 6 Âmbares!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#1d3c47', '#4a7c7d', false);
          this._drawSwampWater(ctx, w, h, gt);
          this._drawSwampIsland(ctx, w * 0.82, h * 0.72, 56);
          this._drawPortal2D(ctx, w * 0.84, h * 0.56, true, gt);

          this._drawPtero(ctx, w * (0.9 - p * 0.7), h * 0.32 + Math.sin(gt * 6) * 8, gt * 11);
          this._drawEnzo(ctx, w * (0.2 + p * 0.48), h * 0.46 + Math.sin(gt * 4) * 10, 0.84, gt * 11, 'happy');
          this._drawLevi(ctx, w * (0.18 + p * 0.45), h * 0.65, 0.78, 'run', gt);
        }
      }
    ];
  }

  _chapter3Scenes() {
    return [
      {
        duration: 4.6,
        caption: 'O Rei T-Rex bloqueou os patamares do vulcão com barreiras de fogo!',
        shake: (p) => (p < 0.3 ? 5 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#381214', '#8f2c1b', false);
          this._drawVolcanoBg(ctx, w, h, w * 0.5, h * 0.72, 1.05, true);
          this._drawZigZagTiers(ctx, w, h);
          this._drawFlameWall(ctx, w * 0.54, h * 0.52, gt);
          this._drawTRex(ctx, w * 0.78, h * 0.32, 0.62, 1, 0, false);
          this._drawLevi(ctx, w * 0.18, h * 0.74, 0.76, 'shock', gt);
        }
      },
      {
        duration: 5.0,
        caption: 'Bolas de fogo descem em zigue-zague pelas rampas quentes!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#381214', '#8f2c1b', false);
          this._drawZigZagTiers(ctx, w, h);
          this._drawFlameWall(ctx, w * 0.62, h * 0.52, gt);

          // Bolas de magma descendo
          const bx = w * (0.76 - p * 0.54);
          const by = h * (0.34 + p * 0.22) - Math.abs(Math.sin(p * Math.PI * 3)) * 18;
          this._drawFireball(ctx, bx, by, gt);
          this._drawEgg(ctx, w * 0.76, h * 0.48, '#ff7722', '#cc1800', 0.38);

          const jump = Math.abs(Math.sin(p * Math.PI * 2)) * 28;
          this._drawLevi(ctx, w * 0.26, h * 0.74 - jump, 0.76, 'run', gt);
          this._drawEnzo(ctx, w * 0.16, h * 0.58, 0.68, gt * 9, 'happy');
        }
      },
      {
        duration: 4.8,
        caption: 'Pise nos Cristais de Água para apagar o fogo e salvar 5 Ovos!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#381214', '#8f2c1b', false);
          this._drawZigZagTiers(ctx, w, h);

          // Cristal azul de água pisado em p > 0.35
          const triggered = p > 0.35;
          this._drawWaterCrystal(ctx, w * 0.34, h * 0.53, triggered, gt);
          if (!triggered) {
            this._drawFlameWall(ctx, w * 0.62, h * 0.52, gt);
          } else {
            this._drawWaterSplash(ctx, w * 0.62, h * 0.52, (p - 0.35) / 0.65);
          }
          this._drawEgg(ctx, w * 0.76, h * 0.48, '#ff7722', '#cc1800', 0.4);
          this._drawLevi(ctx, w * (0.18 + p * 0.48), h * 0.51, 0.76, 'hero', gt);
        }
      }
    ];
  }

  _chapter4Scenes() {
    return [
      {
        duration: 4.6,
        caption: 'Acima das nuvens, o Cânion dos Ventos separa altos pilares!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#5ca8d6', '#f0be86', true);
          this._drawWindStreaks(ctx, w, h, gt);
          this._drawCanyonPillar(ctx, w * 0.2, h * 0.72, 46);
          this._drawCanyonPillar(ctx, w * 0.54, h * 0.58, 42);
          this._drawCanyonPillar(ctx, w * 0.84, h * 0.48, 46);
          this._drawLevi(ctx, w * 0.2, h * 0.64, 0.8, 'hero', gt);
          this._drawEnzo(ctx, w * 0.34, h * 0.46, 0.74, gt * 9, 'happy');
        }
      },
      {
        duration: 5.0,
        caption: 'Colunas azuis de vento elevam Levi e recarregam as asas do Enzo!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#5ca8d6', '#f0be86', true);
          this._drawCanyonPillar(ctx, w * 0.2, h * 0.74, 46);
          this._drawCanyonPillar(ctx, w * 0.82, h * 0.54, 48);
          this._drawUpdraft2D(ctx, w * 0.5, h * 0.86, h * 0.24, gt);

          const flyX = w * (0.2 + p * 0.62);
          const lift = Math.sin(p * Math.PI) * 58;
          this._drawEnzo(ctx, flyX + 14, h * 0.54 - lift, 0.82, gt * 13, 'happy');
          this._drawLevi(ctx, flyX - 14, h * 0.65 - lift, 0.78, 'hero', gt);
        }
      },
      {
        duration: 4.6,
        caption: 'Coletem os 7 Cristais Azuis flutuando nos anéis do céu!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#5ca8d6', '#f0be86', true);
          this._drawCanyonPillar(ctx, w * 0.82, h * 0.62, 54);
          this._drawUpdraft2D(ctx, w * 0.45, h * 0.86, h * 0.25, gt);

          for (let i = 0; i < 3; i++) {
            this._drawWaterCrystal(ctx, w * (0.38 + i * 0.14), h * (0.44 - i * 0.06), false, gt);
          }
          this._drawEnzo(ctx, w * (0.2 + p * 0.56), h * 0.45 + Math.sin(gt * 4) * 8, 0.82, gt * 12, 'happy');
          this._drawLevi(ctx, w * (0.14 + p * 0.52), h * 0.56, 0.78, 'run', gt);
        }
      }
    ];
  }

  _chapter5Scenes() {
    return [
      {
        duration: 4.6,
        caption: 'A caverna gelada esconde uma pista escorregadia e estalactites!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#10253b', '#264d73', false);
          this._drawSnowParticles(ctx, w, h, gt);
          this._drawGround(ctx, w, h, '#8ee0fa', '#214563');
          this._drawIceWall(ctx, w * 0.65, h * 0.72, false);
          this._drawEgg(ctx, w * 0.8, h * 0.65, '#a6f4ff', '#1b89c4', 0.4);
          this._drawLevi(ctx, w * 0.22, h * 0.7, 0.84, 'shock', gt);
          this._drawStalactite(ctx, w * 0.44, h * (0.12 + p * 0.48));
        }
      },
      {
        duration: 4.8,
        caption: 'Passem pelas Faixas Turbo azuis para ganhar super velocidade!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#10253b', '#264d73', false);
          this._drawSnowParticles(ctx, w, h, gt);
          this._drawGround(ctx, w, h, '#8ee0fa', '#214563');
          this._drawTurboStrip(ctx, w * 0.38, h * 0.76, gt);

          const spd = p > 0.3 ? Math.pow((p - 0.3) / 0.7, 0.8) : 0;
          const lx = w * (0.16 + p * 0.24 + spd * 0.48);
          if (p > 0.3) {
            ctx.strokeStyle = 'rgba(130, 240, 255, 0.8)';
            ctx.lineWidth = 3;
            for (let s = 0; s < 3; s++) {
              ctx.beginPath();
              ctx.moveTo(lx - 45 - s * 16, h * (0.64 + s * 0.04));
              ctx.lineTo(lx - 18, h * (0.64 + s * 0.04));
              ctx.stroke();
            }
          }
          this._drawLevi(ctx, lx, h * 0.7, 0.84, 'run', gt);
          this._drawEnzo(ctx, lx - 24, h * 0.52, 0.74, gt * 11, 'happy');
        }
      },
      {
        duration: 4.8,
        caption: 'Quebrem os muros de gelo com a Clava para salvar 8 Ovos!',
        shake: (p) => (p > 0.45 && p < 0.65 ? 7 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#10253b', '#264d73', false);
          this._drawSnowParticles(ctx, w, h, gt);
          this._drawGround(ctx, w, h, '#8ee0fa', '#214563');

          const broken = p > 0.48;
          this._drawIceWall(ctx, w * 0.58, h * 0.72, broken, Math.max(0, (p - 0.48) / 0.52));
          this._drawEgg(ctx, w * 0.76, h * 0.65, '#a6f4ff', '#1b89c4', 0.44);
          this._drawLevi(ctx, w * (0.24 + Math.min(0.45, p) * 0.55), h * 0.7, 0.86, 'club', gt);
        }
      }
    ];
  }

  _chapter6Scenes() {
    return [
      {
        duration: 4.4,
        caption: 'A Cratera de Massapê! O Rei T-Rex aguarda no centro da arena!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#24080a', '#6b1a14', false);
          this._drawCraterFloor(ctx, w, h);
          this._drawTRex(ctx, w * 0.54, h * 0.66, 1.0, Math.sin(gt * 9) > 0.3 ? 1 : 0.2, 0, false);
          this._drawMeteor(ctx, w * 0.85 - p * 90, h * (0.1 + p * 0.48));
          this._drawLevi(ctx, w * 0.16, h * 0.73, 0.8, 'hero', gt);
          this._drawEnzo(ctx, w * 0.25, h * 0.54, 0.74, gt * 10, 'happy');
        }
      },
      {
        duration: 4.8,
        caption: 'Pulem as ondas de fogo circulares lançadas pelo gigante!',
        shake: (p) => (p > 0.2 && p < 0.36 ? 6 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#24080a', '#6b1a14', false);
          this._drawCraterFloor(ctx, w, h);
          this._drawTRex(ctx, w * 0.72, h * 0.66, 0.96, 0.5, p < 0.25 ? 1 : 0, false);

          // Onda de choque expandindo pelo chão
          if (p > 0.2) {
            const waveX = w * (0.7 - ((p - 0.2) / 0.8) * 0.62);
            ctx.strokeStyle = '#ff6a1a';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.ellipse(waveX, h * 0.76, 18, 9, 0, 0, Math.PI * 2);
            ctx.stroke();
          }

          const jumpY = p > 0.4 && p < 0.85 ? Math.sin(((p - 0.4) / 0.45) * Math.PI) * 55 : 0;
          this._drawLevi(ctx, w * 0.24, h * 0.73 - jumpY, 0.8, 'hero', gt);
          this._drawEnzo(ctx, w * 0.36, h * 0.44 + Math.sin(gt * 6) * 8, 0.76, gt * 12, 'happy');
        }
      },
      {
        duration: 4.6,
        caption: 'Ativem as 3 alavancas da arena para acertar o Rei T-Rex!',
        shake: (p) => (p > 0.5 && p < 0.78 ? 8 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#24080a', '#6b1a14', false);
          this._drawCraterFloor(ctx, w, h);
          const pulled = p > 0.3;
          this._drawLever2D(ctx, w * 0.22, h * 0.76, pulled);
          this._drawLevi(ctx, w * 0.22, h * 0.73, 0.8, 'hero', gt);

          const hit = p > 0.52;
          if (pulled && !hit) {
            const bx = w * (0.24 + ((p - 0.3) / 0.22) * 0.48);
            const by = h * 0.68 - Math.sin(((p - 0.3) / 0.22) * Math.PI) * 50;
            ctx.fillStyle = '#ffe159';
            ctx.beginPath();
            ctx.arc(bx, by, 10, 0, Math.PI * 2);
            ctx.fill();
          }
          this._drawTRex(ctx, w * 0.74, h * 0.66, 0.96, hit ? 1 : 0, 0, hit);
        }
      },
      {
        duration: 4.6,
        caption: 'Resgatem 6 Ovos Ancestrais e derrotem o Rei T-Rex juntos!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#2d1522', '#ff8b42', true);
          this._drawCraterFloor(ctx, w, h);
          this._drawPortal2D(ctx, w * 0.78, h * 0.58, true, gt);
          for (let i = 0; i < 3; i++) {
            this._drawEgg(ctx, w * (0.56 + i * 0.06), h * 0.73, '#4cff94', '#16874b', 0.38);
          }
          const bounce = Math.abs(Math.sin(gt * 6)) * 18;
          this._drawLevi(ctx, w * 0.32, h * 0.71 - bounce, 0.86, 'happy', gt);
          this._drawEnzo(ctx, w * 0.48, h * 0.48 + Math.sin(gt * 5) * 10, 0.82, gt * 12, 'happy');
        }
      }
    ];
  }

  _chapter7Scenes() {
    return [
      {
        duration: 4.6,
        caption: 'Sob a Ilha de Massapê abre-se a Caverna dos Cristais Bioluminescentes!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#0b0c2b', '#1b2059', false);
          this._drawGround(ctx, w, h, '#2c2f6e', '#171738');
          this._drawBiolumCrystal(ctx, w * 0.2, h * 0.71, '#68f2ff', gt);
          this._drawBiolumCrystal(ctx, w * 0.78, h * 0.71, '#d16bff', gt + 1.2);
          this._drawBiolumCrystal(ctx, w * 0.56, h * 0.71, '#4cffd5', gt + 2.1);
          this._drawNoemi(ctx, w * (0.16 + p * 0.16), h * 0.71, 0.8, 'run', gt);
          this._drawLevi(ctx, w * (0.28 + p * 0.16), h * 0.71, 0.84, 'hero', gt);
          this._drawEnzo(ctx, w * 0.42, h * 0.48 + Math.sin(gt * 4) * 8, 0.76, gt * 10, 'happy');
        }
      },
      {
        duration: 4.8,
        caption: 'Pontes de cristal aparecem e somem no ritmo da música da caverna!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#0b0c2b', '#1b2059', false);
          this._drawGround(ctx, w, h, '#2c2f6e', '#171738');
          const beatA = Math.sin(gt * 3.2) >= 0;
          ctx.fillStyle = beatA ? 'rgba(92, 240, 255, 0.92)' : 'rgba(92, 240, 255, 0.22)';
          ctx.fillRect(w * 0.26, h * 0.54, 72, 11);
          ctx.fillStyle = !beatA ? 'rgba(210, 107, 255, 0.92)' : 'rgba(210, 107, 255, 0.22)';
          ctx.fillRect(w * 0.56, h * 0.46, 72, 11);
          this._drawCrystalBat(ctx, w * (0.85 - p * 0.65), h * 0.28 + Math.sin(gt * 7) * 9, gt * 13);
          this._drawLevi(ctx, w * (0.28 + p * 0.32), h * 0.52 - Math.abs(Math.sin(p * Math.PI * 2)) * 22, 0.8, 'run', gt);
          this._drawEnzo(ctx, w * 0.22, h * 0.38, 0.72, gt * 11, 'happy');
        }
      },
      {
        duration: 4.4,
        caption: 'Desviem dos morcegos-dino e resgatem os 7 Cristais Luminosos!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#10123b', '#272a6e', false);
          this._drawGround(ctx, w, h, '#323882', '#171738');
          this._drawPortal2D(ctx, w * 0.82, h * 0.71, true, gt);
          this._drawBiolumCrystal(ctx, w * 0.6, h * 0.6, '#6bffea', gt);
          this._drawCrystalBat(ctx, w * 0.48, h * 0.3, gt * 14);
          this._drawLevi(ctx, w * (0.18 + p * 0.46), h * 0.71, 0.84, 'hero', gt);
          this._drawEnzo(ctx, w * (0.25 + p * 0.46), h * 0.5, 0.76, gt * 11, 'happy');
        }
      }
    ];
  }

  _chapter8Scenes() {
    return [
      {
        duration: 4.6,
        caption: 'Chegaram às Corredeiras do Rio Massapê, com águas rápidas e cachoeiras!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#286d8a', '#8fe3e8', true);
          this._drawRiverRapids(ctx, w, h, gt);
          this._drawSwampIsland(ctx, w * 0.2, h * 0.74, 46);
          this._drawRaft(ctx, w * 0.56, h * 0.72, 62);
          this._drawEgg(ctx, w * 0.56, h * 0.62, '#fff5fa', '#7ce8ff', 0.38, true);
          this._drawLevi(ctx, w * 0.2, h * 0.66, 0.82, 'hero', gt);
          this._drawEnzo(ctx, w * 0.34, h * 0.46 + Math.sin(gt * 4) * 8, 0.76, gt * 10, 'happy');
        }
      },
      {
        duration: 4.8,
        caption: 'Cuidado! Os troncos afundam ao pisar e a correnteza empurra sem parar!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#286d8a', '#8fe3e8', true);
          this._drawRiverRapids(ctx, w, h, gt);
          const sink = p > 0.45 ? (p - 0.45) * 26 : 0;
          this._drawRaft(ctx, w * 0.36, h * 0.72 + sink, 56);
          this._drawRaft(ctx, w * 0.72, h * 0.68, 56);
          const jump = p > 0.4 ? Math.sin(Math.min(1, (p - 0.4) / 0.55) * Math.PI) * 56 : 0;
          this._drawLevi(ctx, w * (0.36 + Math.max(0, p - 0.4) * 0.52), h * 0.66 + sink * 0.5 - jump, 0.82, 'run', gt);
          this._drawEnzo(ctx, w * 0.52, h * 0.42, 0.76, gt * 12, 'happy');
        }
      },
      {
        duration: 4.4,
        caption: 'Saltem sobre as cachoeiras e coletem as 8 Pérolas do Rio!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#286d8a', '#8fe3e8', true);
          this._drawRiverRapids(ctx, w, h, gt);
          this._drawSwampIsland(ctx, w * 0.8, h * 0.72, 50);
          this._drawPortal2D(ctx, w * 0.82, h * 0.58, true, gt);
          this._drawEgg(ctx, w * 0.6, h * 0.56, '#fff5fa', '#7ce8ff', 0.42, true);
          this._drawNoemi(ctx, w * (0.12 + p * 0.44), h * 0.66, 0.78, 'run', gt);
          this._drawLevi(ctx, w * (0.22 + p * 0.46), h * 0.65, 0.82, 'hero', gt);
          this._drawEnzo(ctx, w * (0.3 + p * 0.44), h * 0.44, 0.78, gt * 12, 'happy');
        }
      }
    ];
  }

  _chapter9Scenes() {
    return [
      {
        duration: 4.6,
        caption: 'Entre nuvens douradas flutuam as Ruínas Antigas de Gravidade Lunar!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#422c6b', '#f2bd6b', true);
          this._drawFloatingTemple(ctx, w * 0.25, h * 0.75, 78);
          this._drawFloatingTemple(ctx, w * 0.75, h * 0.66, 76);
          const moonJump = Math.abs(Math.sin(p * Math.PI)) * 68;
          this._drawLevi(ctx, w * (0.25 + p * 0.48), h * 0.68 - moonJump, 0.82, 'hero', gt);
          this._drawEnzo(ctx, w * 0.42, h * 0.36 + Math.sin(gt * 3) * 10, 0.76, gt * 8, 'happy');
        }
      },
      {
        duration: 4.8,
        caption: 'Dê pulos gigantes na baixa gravidade antes que os blocos desabem!',
        shake: (p) => (p > 0.55 && p < 0.75 ? 4 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#422c6b', '#f2bd6b', true);
          this._drawFloatingTemple(ctx, w * 0.2, h * 0.74, 58);
          const drop = p > 0.55 ? (p - 0.55) * 90 : 0;
          this._drawFloatingTemple(ctx, w * 0.52, h * 0.68 + drop, 54);
          this._drawFloatingTemple(ctx, w * 0.82, h * 0.6, 58);
          this._drawTotem2D(ctx, w * 0.8, h * 0.44, gt);
          const arc = Math.sin(p * Math.PI) * 72;
          this._drawLevi(ctx, w * (0.2 + p * 0.58), h * 0.66 - arc, 0.8, 'run', gt);
        }
      },
      {
        duration: 4.4,
        caption: 'Desviem dos totens giratórios e salvem 8 Relíquias Ancestrais!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#422c6b', '#f2bd6b', true);
          this._drawFloatingTemple(ctx, w * 0.5, h * 0.72, 180);
          this._drawPortal2D(ctx, w * 0.8, h * 0.58, true, gt);
          this._drawTotem2D(ctx, w * 0.52, h * 0.56, gt * 2);
          this._drawEgg(ctx, w * 0.62, h * 0.54, '#ffe169', '#bf7a00', 0.4, true);
          this._drawLevi(ctx, w * (0.2 + p * 0.42), h * 0.64, 0.82, 'hero', gt);
          this._drawEnzo(ctx, w * 0.34, h * 0.4, 0.78, gt * 10, 'happy');
        }
      }
    ];
  }

  _chapter10Scenes() {
    return [
      {
        duration: 4.8,
        caption: 'Acima da tempestade ergue-se a Fortaleza Celeste do Imperador Dino!',
        shake: (p) => (p < 0.25 ? 5 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#19132e', '#592347', false);
          this._drawUpdraft2D(ctx, w * 0.26, h * 0.85, h * 0.35, gt);
          this._drawFloatingTemple(ctx, w * 0.66, h * 0.68, 120);
          this._drawSkyImperator(ctx, w * 0.72, h * 0.64, 0.86, true, gt);
          this._drawLevi(ctx, w * 0.24, h * 0.74 - p * 44, 0.78, 'hero', gt);
          this._drawEnzo(ctx, w * 0.36, h * 0.52 - p * 34, 0.76, gt * 12, 'happy');
        }
      },
      {
        duration: 5.0,
        caption: 'Enzo deve voar alto para ativar os 4 Cristais Aéreos da fortaleza!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#19132e', '#592347', false);
          this._drawFloatingTemple(ctx, w * 0.5, h * 0.76, 175);
          this._drawWaterCrystal(ctx, w * 0.34, h * 0.3, p > 0.35, gt);
          this._drawWaterCrystal(ctx, w * 0.68, h * 0.28, p > 0.7, gt + 1);
          this._drawEnzo(ctx, w * (0.2 + p * 0.54), h * 0.32 + Math.sin(gt * 6) * 8, 0.84, gt * 14, 'happy');
          this._drawLevi(ctx, w * 0.26, h * 0.68, 0.8, 'hero', gt);
        }
      },
      {
        duration: 5.0,
        caption: 'E Levi usa a Clava de Osso para quebrar o escudo do Imperador no chão!',
        shake: (p) => (p > 0.48 && p < 0.72 ? 8 : 0),
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#221536', '#752b4f', false);
          this._drawFloatingTemple(ctx, w * 0.5, h * 0.76, 180);
          const broken = p > 0.5;
          this._drawSkyImperator(ctx, w * 0.68, h * 0.68, 0.96, !broken, gt);
          this._drawLevi(ctx, w * (0.22 + Math.min(0.32, p * 0.6)), h * 0.68, 0.84, 'hero', gt);
          if (broken) {
            this._drawWaterSplash(ctx, w * 0.62, h * 0.54, (p - 0.5) * 2);
          }
        }
      },
      {
        duration: 4.8,
        caption: 'Conquistem as 9 Coroas Jurássicas e salvem Massapê para sempre!',
        draw: (ctx, w, h, p, gt) => {
          this._drawSky(ctx, w, h, '#2c2966', '#ffd269', true);
          this._drawFloatingTemple(ctx, w * 0.5, h * 0.74, 185);
          this._drawPortal2D(ctx, w * 0.8, h * 0.58, true, gt);
          for (let i = 0; i < 3; i++) {
            this._drawEgg(ctx, w * (0.54 + i * 0.065), h * 0.64, '#ffe852', '#ff8c00', 0.4, true);
          }
          const bounce = Math.abs(Math.sin(gt * 6)) * 18;
          this._drawNoemi(ctx, w * 0.16, h * 0.68 - bounce * 0.6, 0.82, 'happy', gt);
          this._drawLevi(ctx, w * 0.28, h * 0.66 - bounce, 0.86, 'happy', gt);
          this._drawEnzo(ctx, w * 0.42, h * 0.46 + Math.sin(gt * 5) * 10, 0.82, gt * 12, 'happy');
        }
      }
    ];
  }

  /* ==========================================================================
   * Desenhadores Cartoon 2D (Levi Cabelo Branco, Enzo, Rei T-Rex, Cenários)
   * ========================================================================== */

  _drawSky(ctx, w, h, topCol, botCol, hasSun) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, topCol);
    grad.addColorStop(1, botCol);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    if (hasSun) {
      ctx.fillStyle = 'rgba(255, 246, 175, 0.85)';
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.22, 24, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawGround(ctx, w, h, topHex, dirtHex) {
    ctx.fillStyle = dirtHex;
    ctx.fillRect(0, h * 0.74, w, h * 0.26);
    ctx.fillStyle = topHex;
    ctx.fillRect(0, h * 0.71, w, h * 0.08);
  }

  _drawVolcanoBg(ctx, w, h, vx, baseY, scale, erupting) {
    ctx.save();
    ctx.translate(vx, baseY);
    ctx.scale(scale, scale);
    ctx.fillStyle = erupting ? '#4a2926' : '#4a4742';
    ctx.beginPath();
    ctx.moveTo(-64, 15);
    ctx.lineTo(-16, -78);
    ctx.lineTo(16, -78);
    ctx.lineTo(64, 15);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = erupting ? '#ff5500' : '#ff7b29';
    ctx.beginPath();
    ctx.ellipse(0, -78, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = erupting ? 'rgba(255, 130, 50, 0.55)' : 'rgba(235, 242, 235, 0.5)';
    ctx.beginPath();
    ctx.arc(-6, -96, 12, 0, Math.PI * 2);
    ctx.arc(8, -108, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawPalm(ctx, x, baseY, s, sway) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(s, s);
    ctx.rotate(sway);
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(-5, -62, 10, 62);
    ctx.fillStyle = '#3cb846';
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(0, -62);
      ctx.rotate(-1.3 + i * 0.65);
      ctx.beginPath();
      ctx.ellipse(18, 0, 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  _drawMushroom(ctx, x, baseY, squash = 0) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(1 + squash * 0.35, 1 - squash * 0.25);
    ctx.fillStyle = '#fff0d4';
    ctx.fillRect(-8, -22, 16, 22);
    ctx.fillStyle = '#ff3d54';
    ctx.beginPath();
    ctx.ellipse(0, -24, 26, 13, 0, Math.PI, Math.PI * 2);
    ctx.lineTo(-26, -22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff8eb';
    ctx.beginPath();
    ctx.arc(-10, -28, 4, 0, Math.PI * 2);
    ctx.arc(8, -30, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawTreeCanopyPlatform(ctx, x, y) {
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(x - 6, y, 12, 70);
    ctx.fillStyle = '#53ad3b';
    ctx.beginPath();
    ctx.roundRect(x - 38, y - 10, 76, 14, 7);
    ctx.fill();
  }

  _drawEgg(ctx, x, y, colA, colB, s = 0.45) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(255, 238, 120, 0.38)';
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    const grad = ctx.createLinearGradient(0, -20, 0, 20);
    grad.addColorStop(0, colA);
    grad.addColorStop(1, colB);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-5, -7, 4, 7, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawLevi(ctx, x, y, s, pose, gt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // Cauda verde
    ctx.fillStyle = '#3ab833';
    ctx.beginPath();
    ctx.moveTo(-12, 4);
    ctx.lineTo(-34, -4 + Math.sin(gt * 8) * 3);
    ctx.lineTo(-10, 14);
    ctx.closePath();
    ctx.fill();

    // Perninhas
    const step = pose === 'run' ? Math.sin(gt * 14) * 6 : 0;
    ctx.fillStyle = '#339e2d';
    ctx.fillRect(-10, 14 + step * 0.5, 8, 12);
    ctx.fillRect(4, 14 - step * 0.5, 8, 12);

    // Corpo e barriguinha
    ctx.fillStyle = '#47cc3d';
    ctx.beginPath();
    ctx.ellipse(0, 2, 16, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#bdf587';
    ctx.beginPath();
    ctx.ellipse(6, 4, 9, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Espinhos laranja nas costas
    ctx.fillStyle = '#eb5e24';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-13, -8 + i * 9);
      ctx.lineTo(-21, -5 + i * 9);
      ctx.lineTo(-13, -1 + i * 9);
      ctx.closePath();
      ctx.fill();
    }

    // Cabeça e focinho
    ctx.fillStyle = '#47cc3d';
    ctx.beginPath();
    ctx.ellipse(4, -20, 15, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(17, -18, 9, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabelo branco estilizado de herói!
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#c8dff5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-10, -27);
    ctx.lineTo(-14, -39);
    ctx.lineTo(-4, -34);
    ctx.lineTo(1, -44);
    ctx.lineTo(8, -34);
    ctx.lineTo(17, -40);
    ctx.lineTo(14, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Olho brilhante
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(10, -22, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#142016';
    ctx.beginPath();
    ctx.arc(11.5, -22, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Clava de osso se estiver em modo ataque
    if (pose === 'club') {
      ctx.save();
      ctx.translate(14, -2);
      ctx.rotate(Math.sin(gt * 14) * 0.9 - 0.5);
      ctx.fillStyle = '#fff5db';
      ctx.fillRect(0, -18, 5, 22);
      ctx.beginPath();
      ctx.arc(0, -18, 4.5, 0, Math.PI * 2);
      ctx.arc(5, -18, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  _drawEnzo(ctx, x, y, s, flapPhase, mood) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const wingY = Math.sin(flapPhase) * 14;

    // Asa de trás
    ctx.fillStyle = '#33bce8';
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(-26, -14 + wingY);
    ctx.lineTo(-14, 6);
    ctx.closePath();
    ctx.fill();

    // Corpo azul turquesa
    ctx.fillStyle = '#22b5eb';
    ctx.beginPath();
    ctx.ellipse(0, 2, 13, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cachecol amarelo
    ctx.fillStyle = '#ffce30';
    ctx.fillRect(-10, -12, 20, 6);
    ctx.fillRect(-14, -10, 6, 12);

    // Cabeça e bico
    ctx.fillStyle = '#22b5eb';
    ctx.beginPath();
    ctx.arc(3, -19, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffce30';
    ctx.beginPath();
    ctx.moveTo(11, -21);
    ctx.lineTo(25, -18);
    ctx.lineTo(11, -14);
    ctx.closePath();
    ctx.fill();

    // Olho
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7, -21, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#101820';
    ctx.beginPath();
    ctx.arc(8.2, -21, 2, 0, Math.PI * 2);
    ctx.fill();

    // Asa da frente
    ctx.fillStyle = '#5ee0ff';
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.lineTo(mood === 'trapped' ? -18 : -24, -16 - wingY);
    ctx.lineTo(8, 5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  _drawNoemi(ctx, x, y, s, pose, gt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    const step = pose === 'run' ? Math.sin(gt * 14) * 5.2 : 0;
    const flutter = Math.sin(gt * 8.5) * 2.5;

    // Cabelo longo ondulado preto-café fluindo atrás dos ombros
    ctx.fillStyle = '#1b1412';
    [
      [-9, -24, 9.5],
      [9, -24, 8.5],
      [-12, -14, 7.8],
      [-11, -3, 7.2],
      [11, -13, 6.2],
      [0, -29, 10.5],
      [-5, -33, 7.5]
    ].forEach(([cx, cy, r]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bolsa transversal de couro atrás/quadril com mapas enrolados
    ctx.fillStyle = '#f2e3c2';
    ctx.fillRect(-15, -5, 4, 9);
    ctx.fillRect(-11, -6, 4, 9);
    ctx.fillStyle = '#7a4626';
    ctx.beginPath();
    ctx.roundRect(-16, 1, 10, 12, 3);
    ctx.fill();

    // Perninhas + meias dobradas creme + botas marrons
    ctx.fillStyle = '#e6aa82';
    ctx.fillRect(-6.5, 9 + step * 0.4, 4.8, 7.5);
    ctx.fillRect(2, 9 - step * 0.4, 4.8, 7.5);
    ctx.fillStyle = '#e6dac0';
    ctx.fillRect(-7, 15 + step * 0.4, 5.8, 3);
    ctx.fillRect(1.5, 15 - step * 0.4, 5.8, 3);
    ctx.fillStyle = '#7a4d2c';
    ctx.fillRect(-7.5, 17.5 + step * 0.4, 7, 5);
    ctx.fillRect(1.5, 17.5 - step * 0.4, 7, 5);

    // Shorts cáqui
    ctx.fillStyle = '#7d6b4d';
    ctx.fillRect(-8.5, 3, 17, 7);

    // Camisa turquesa + colete bege com bolsos + alça transversal
    ctx.fillStyle = '#1f8e94';
    ctx.beginPath();
    ctx.roundRect(-8.5, -12, 17, 17, 4.5);
    ctx.fill();
    ctx.fillStyle = '#d8c298';
    ctx.fillRect(-8.5, -12, 5.5, 15);
    ctx.fillRect(3, -12, 5.5, 15);
    ctx.strokeStyle = '#7a4626';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(6, -11);
    ctx.lineTo(-10, 5);
    ctx.stroke();

    // Bússola dourada pendurada no quadril
    ctx.fillStyle = '#f2c846';
    ctx.beginPath();
    ctx.arc(7.5, 5, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff8e0';
    ctx.beginPath();
    ctx.arc(7.5, 5, 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Mini pterossauro dourado empoleirado no ombro esquerdo
    ctx.save();
    ctx.translate(-10, -14);
    ctx.fillStyle = '#fcd572';
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.lineTo(-7, -6 - flutter * 0.4);
    ctx.lineTo(-2, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f29f35';
    ctx.beginPath();
    ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
    ctx.arc(-1, -4.2, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fcd572';
    ctx.beginPath();
    ctx.moveTo(-3.5, -4.5);
    ctx.lineTo(-8.5, -3.5);
    ctx.lineTo(-3.2, -2.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Rosto fofinho com pele dourada-rosada e bochechas coradas
    ctx.fillStyle = '#e6aa82';
    ctx.beginPath();
    ctx.arc(2, -21, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f28782';
    ctx.beginPath();
    ctx.ellipse(5, -18, 2.4, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Franjinha delicada + bandana turquesa com listra laranja + 2 penas listradas
    ctx.fillStyle = '#1b1412';
    ctx.beginPath();
    ctx.arc(2, -26, 9, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2ea7a1';
    ctx.fillRect(-8.5, -29.5, 20.5, 5.2);
    ctx.fillStyle = '#e87a38';
    ctx.fillRect(-8.5, -27.8, 20.5, 1.8);
    // Laço traseiro da bandana
    ctx.fillStyle = '#e87a38';
    ctx.beginPath();
    ctx.moveTo(-9, -27);
    ctx.lineTo(-15, -29);
    ctx.lineTo(-13, -24);
    ctx.closePath();
    ctx.fill();
    // Penas creme com ponta marrom
    ctx.fillStyle = '#f5ead2';
    ctx.beginPath();
    ctx.moveTo(4, -29);
    ctx.lineTo(11, -42);
    ctx.lineTo(8, -28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#804f29';
    ctx.beginPath();
    ctx.moveTo(8, -36);
    ctx.lineTo(11, -42);
    ctx.lineTo(9.5, -35);
    ctx.closePath();
    ctx.fill();

    // Olho grande expressivo + brilho + sorriso feliz
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(6.5, -21.5, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#26150d';
    ctx.beginPath();
    ctx.arc(7.1, -21.5, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7.6, -22.2, 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(5.8, -17.5, 2.5, 0.15, Math.PI * 0.85);
    ctx.stroke();

    // Cajado de madeira bifurcado com concha espiral pendurada
    ctx.save();
    ctx.translate(10.5, -1);
    ctx.rotate(pose === 'run' ? -0.3 + Math.sin(gt * 10) * 0.24 : -0.16);
    ctx.strokeStyle = '#825530';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.lineTo(0, -18);
    ctx.moveTo(0, -13);
    ctx.lineTo(-4.5, -18);
    ctx.stroke();
    ctx.strokeStyle = '#e6dac0';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(0, 4);
    ctx.stroke();
    // Conchinha amonite pendurada
    ctx.strokeStyle = '#cbb384';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-4, -17);
    ctx.lineTo(-4.5, -11);
    ctx.stroke();
    ctx.fillStyle = '#edd6a6';
    ctx.strokeStyle = '#804f29';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-4.5, -9.5, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  _drawCage(ctx, x, baseY, s) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(s, s);
    ctx.strokeStyle = '#6e4320';
    ctx.lineWidth = 4;
    ctx.strokeRect(-26, -54, 52, 54);
    for (let i = -14; i <= 14; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, -54);
      ctx.lineTo(i, 0);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffd23f';
    ctx.fillRect(-6, -32, 12, 13);
    ctx.restore();
  }

  _drawTRex(ctx, x, baseY, s, roarAmt, stompAmt, hitFlash) {
    ctx.save();
    ctx.translate(x, baseY - stompAmt * 12);
    ctx.scale(s, s);

    const bodyCol = hitFlash ? '#ffeb70' : '#c95226';
    const darkCol = hitFlash ? '#ff9933' : '#7d2912';

    // Cauda e pernas
    ctx.fillStyle = darkCol;
    ctx.beginPath();
    ctx.moveTo(14, -10);
    ctx.lineTo(54, -22);
    ctx.lineTo(18, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-16, -2, 12, 18);
    ctx.fillRect(6, -2, 12, 18);

    // Tronco gigante
    ctx.fillStyle = bodyCol;
    ctx.beginPath();
    ctx.ellipse(0, -24, 24, 30, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2ad5c';
    ctx.beginPath();
    ctx.ellipse(-8, -22, 12, 22, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Cabeça + mandíbula rugindo
    ctx.fillStyle = bodyCol;
    ctx.fillRect(-38, -68, 34, 20);
    ctx.fillStyle = darkCol;
    ctx.save();
    ctx.translate(-10, -48);
    ctx.rotate(-roarAmt * 0.35);
    ctx.fillRect(-26, 0, 26, 9);
    ctx.restore();

    // Dentes brancos
    ctx.fillStyle = '#fff5d6';
    for (let t = 0; t < 3; t++) {
      ctx.beginPath();
      ctx.moveTo(-34 + t * 8, -48);
      ctx.lineTo(-30 + t * 8, -41);
      ctx.lineTo(-26 + t * 8, -48);
      ctx.fill();
    }

    // Olho amarelo furioso
    ctx.fillStyle = '#ffe600';
    ctx.beginPath();
    ctx.arc(-18, -60, 4.5, 0, Math.PI * 2);
    ctx.fill();

    if (roarAmt > 0.35 && !hitFlash) {
      ctx.strokeStyle = 'rgba(255, 190, 50, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(-44, -54, 12, 2.2, 4.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-44, -54, 22, 2.2, 4.1);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSwampWater(ctx, w, h, gt) {
    ctx.fillStyle = '#147a72';
    ctx.fillRect(0, h * 0.68, w, h * 0.32);
    ctx.fillStyle = 'rgba(84, 240, 214, 0.35)';
    for (let i = 0; i < 6; i++) {
      const rx = ((i * 75 + gt * 24) % (w + 40)) - 20;
      ctx.fillRect(rx, h * (0.74 + (i % 3) * 0.06), 34, 4);
    }
  }

  _drawSwampIsland(ctx, x, y, r) {
    ctx.fillStyle = '#3c3020';
    ctx.fillRect(x - r * 0.85, y, r * 1.7, 26);
    ctx.fillStyle = '#4ca85d';
    ctx.beginPath();
    ctx.ellipse(x, y, r, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#735b3a';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.84, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawRaft(ctx, x, y, width) {
    ctx.fillStyle = '#8d5b34';
    ctx.fillRect(x - width * 0.5, y - 6, width, 12);
    ctx.fillStyle = '#5c361a';
    ctx.fillRect(x - width * 0.5, y + 3, width, 4);
  }

  _drawGeyser(ctx, x, y, power, gt) {
    ctx.fillStyle = '#4a646e';
    ctx.beginPath();
    ctx.ellipse(x, y, 22, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(92, 242, 255, ${0.4 + power * 0.4})`;
    ctx.fillRect(x - 10, y - 48 * power - Math.sin(gt * 10) * 6, 20, 48 * power);
  }

  _drawPtero(ctx, x, y, flap) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#8c5ad9';
    ctx.beginPath();
    ctx.moveTo(-22, Math.sin(flap) * 14);
    ctx.lineTo(0, 0);
    ctx.lineTo(22, -Math.sin(flap) * 14);
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffbe3b';
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.lineTo(-22, 5);
    ctx.lineTo(-8, 8);
    ctx.fill();
    ctx.restore();
  }

  _drawZigZagTiers(ctx, w, h) {
    ctx.fillStyle = '#453b47';
    ctx.fillRect(w * 0.08, h * 0.76, w * 0.84, 14);
    ctx.fillRect(w * 0.08, h * 0.54, w * 0.84, 14);
    ctx.fillRect(w * 0.25, h * 0.34, w * 0.68, 14);
    ctx.strokeStyle = '#c24829';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w * 0.78, h * 0.76);
    ctx.lineTo(w * 0.86, h * 0.54);
    ctx.moveTo(w * 0.22, h * 0.54);
    ctx.lineTo(w * 0.28, h * 0.34);
    ctx.stroke();
  }

  _drawFlameWall(ctx, x, baseY, gt) {
    ctx.fillStyle = `rgba(255, 72, 18, ${0.75 + Math.sin(gt * 12) * 0.2})`;
    ctx.fillRect(x - 10, baseY - 36, 20, 36);
  }

  _drawWaterCrystal(ctx, x, y, activated, gt) {
    ctx.save();
    ctx.translate(x, y + Math.sin(gt * 4) * 3);
    ctx.fillStyle = activated ? '#5cff9d' : '#29e3ff';
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 14);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  _drawWaterSplash(ctx, x, y, t) {
    ctx.fillStyle = `rgba(82, 232, 255, ${(1 - t) * 0.9})`;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(x + i * 12 * t, y - 18 - (1 - t) * 16, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawFireball(ctx, x, y, gt) {
    ctx.fillStyle = 'rgba(255, 200, 46, 0.5)';
    ctx.beginPath();
    ctx.arc(x, y, 16 + Math.sin(gt * 16) * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff5100';
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawCanyonPillar(ctx, x, topY, width) {
    ctx.fillStyle = '#994c26';
    ctx.fillRect(x - width * 0.45, topY, width * 0.9, 130);
    ctx.fillStyle = '#d47c45';
    ctx.fillRect(x - width * 0.5, topY - 4, width, 10);
  }

  _drawUpdraft2D(ctx, x, botY, topY, gt) {
    const grad = ctx.createLinearGradient(0, botY, 0, topY);
    grad.addColorStop(0, 'rgba(110, 244, 255, 0.05)');
    grad.addColorStop(0.5, 'rgba(110, 244, 255, 0.32)');
    grad.addColorStop(1, 'rgba(110, 244, 255, 0.05)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - 24, topY, 48, botY - topY);
    ctx.strokeStyle = 'rgba(210, 252, 255, 0.85)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const cyc = (gt * 0.8 + i * 0.33) % 1;
      const ry = botY - cyc * (botY - topY);
      ctx.beginPath();
      ctx.ellipse(x, ry, 20, 6, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  _drawWindStreaks(ctx, w, h, gt) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 5; i++) {
      const sx = ((gt * 180 + i * 85) % (w + 60)) - 30;
      const sy = h * (0.2 + i * 0.12);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + 40, sy);
      ctx.stroke();
    }
  }

  _drawSnowParticles(ctx, w, h, gt) {
    ctx.fillStyle = 'rgba(230, 250, 255, 0.75)';
    for (let i = 0; i < 14; i++) {
      const sx = ((i * 53 + Math.sin(gt + i) * 12) % w + w) % w;
      const sy = (gt * 42 + i * 29) % h;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawTurboStrip(ctx, x, y, gt) {
    ctx.fillStyle = '#18c2ff';
    ctx.fillRect(x - 28, y - 5, 56, 8);
    ctx.fillStyle = '#ffffff';
    for (let i = -1; i <= 1; i++) {
      const ax = x + i * 14 + ((gt * 40) % 14);
      ctx.beginPath();
      ctx.moveTo(ax - 4, y - 5);
      ctx.lineTo(ax + 4, y - 1);
      ctx.lineTo(ax - 4, y + 3);
      ctx.fill();
    }
  }

  _drawIceWall(ctx, x, baseY, broken, burstT = 0) {
    if (!broken) {
      ctx.fillStyle = '#8ef2ff';
      ctx.fillRect(x - 16, baseY - 42, 32, 42);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 16, baseY - 42, 32, 42);
    } else {
      ctx.fillStyle = `rgba(142, 242, 255, ${1 - burstT})`;
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        ctx.fillRect(x + Math.cos(ang) * burstT * 38, baseY - 22 + Math.sin(ang) * burstT * 34, 8, 8);
      }
    }
  }

  _drawStalactite(ctx, x, y) {
    ctx.fillStyle = '#9cf0ff';
    ctx.beginPath();
    ctx.moveTo(x - 9, y);
    ctx.lineTo(x + 9, y);
    ctx.lineTo(x, y + 26);
    ctx.closePath();
    ctx.fill();
  }

  _drawCraterFloor(ctx, w, h) {
    ctx.fillStyle = '#ff4800';
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    ctx.fillStyle = '#38303b';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.76, w * 0.44, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c93b24';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  _drawMeteor(ctx, x, y) {
    ctx.fillStyle = '#ff5a00';
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawLever2D(ctx, x, baseY, pulled) {
    ctx.fillStyle = '#5c6268';
    ctx.fillRect(x - 10, baseY - 8, 20, 8);
    ctx.strokeStyle = '#99653a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, baseY - 8);
    ctx.lineTo(x + (pulled ? 10 : -10), baseY - 26);
    ctx.stroke();
    ctx.fillStyle = pulled ? '#4eff8a' : '#ff3b3b';
    ctx.beginPath();
    ctx.arc(x + (pulled ? 10 : -10), baseY - 26, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawPortal2D(ctx, x, baseY, open, gt) {
    ctx.fillStyle = '#767a73';
    ctx.fillRect(x - 24, baseY - 46, 8, 46);
    ctx.fillRect(x + 16, baseY - 46, 8, 46);
    ctx.fillRect(x - 28, baseY - 52, 56, 10);
    ctx.fillStyle = open ? '#3bff8b' : '#ff3842';
    ctx.beginPath();
    ctx.ellipse(x, baseY - 24, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = open ? '#ffd74a' : '#99352f';
    ctx.lineWidth = 3 + Math.sin(gt * 6) * 0.8;
    ctx.stroke();
  }

  _drawExclamation(ctx, x, y, gt) {
    ctx.fillStyle = '#ffdf4d';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', x, y + Math.sin(gt * 14) * 3);
  }

  _drawBubbleText(ctx, x, y, text) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x - 52, y - 14, 104, 24, 10);
    ctx.fill();
    ctx.fillStyle = '#1b2b1e';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(text, x, y + 2);
  }

  _drawBiolumCrystal(ctx, x, baseY, color, gt) {
    const glow = 0.65 + Math.sin(gt * 4) * 0.25;
    ctx.fillStyle = color;
    ctx.globalAlpha = glow * 0.32;
    ctx.beginPath();
    ctx.arc(x, baseY - 20, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, baseY - 40);
    ctx.lineTo(x + 11, baseY - 12);
    ctx.lineTo(x + 6, baseY);
    ctx.lineTo(x - 6, baseY);
    ctx.lineTo(x - 11, baseY - 12);
    ctx.closePath();
    ctx.fill();
  }

  _drawCrystalBat(ctx, x, y, flap) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#9c4dff';
    ctx.beginPath();
    ctx.moveTo(-18, Math.sin(flap) * 11);
    ctx.lineTo(0, -2);
    ctx.lineTo(18, -Math.sin(flap) * 11);
    ctx.lineTo(0, 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#5ef2ff';
    ctx.beginPath();
    ctx.arc(-4, 1, 2.2, 0, Math.PI * 2);
    ctx.arc(4, 1, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawRiverRapids(ctx, w, h, gt) {
    ctx.fillStyle = '#1b82a6';
    ctx.fillRect(0, h * 0.66, w, h * 0.34);
    ctx.fillStyle = 'rgba(215, 252, 255, 0.55)';
    for (let i = 0; i < 8; i++) {
      const rx = ((i * 62 - gt * 85) % (w + 60) + (w + 60)) % (w + 60) - 30;
      ctx.fillRect(rx, h * (0.72 + (i % 4) * 0.055), 32, 4);
    }
  }

  _drawFloatingTemple(ctx, x, y, width) {
    ctx.fillStyle = '#d1a45a';
    ctx.fillRect(x - width * 0.5, y - 6, width, 13);
    ctx.fillStyle = '#8f6934';
    ctx.fillRect(x - width * 0.44, y + 7, width * 0.88, 12);
    ctx.fillStyle = '#f5d98e';
    ctx.fillRect(x - width * 0.45, y - 9, width * 0.9, 4);
  }

  _drawTotem2D(ctx, x, baseY, gt) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.fillStyle = '#b88644';
    ctx.fillRect(-9, -46, 18, 46);
    const barW = 24 + Math.cos(gt * 4) * 16;
    ctx.fillStyle = '#ffe159';
    ctx.fillRect(-barW, -32, barW * 2, 7);
    ctx.restore();
  }

  _drawSkyImperator(ctx, x, baseY, s, shielded, gt) {
    this._drawTRex(ctx, x, baseY, s, Math.sin(gt * 8) > 0 ? 0.8 : 0.2, 0, false);
    // Coroa dourada do Imperador
    ctx.save();
    ctx.translate(x - 20 * s, baseY - 72 * s);
    ctx.fillStyle = '#ffe14d';
    ctx.beginPath();
    ctx.moveTo(-10, 4);
    ctx.lineTo(-8, -8);
    ctx.lineTo(-2, 0);
    ctx.lineTo(2, -10);
    ctx.lineTo(8, 0);
    ctx.lineTo(12, -8);
    ctx.lineTo(14, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (shielded) {
      ctx.save();
      ctx.strokeStyle = 'rgba(110, 240, 255, 0.88)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x - 4 * s, baseY - 34 * s, 44 * s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
}
