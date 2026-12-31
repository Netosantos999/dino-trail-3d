/**
 * Minimapa / Bússola leve em Canvas 2D (sem WebGL extra) exibido durante
 * a exploração da Ilha de Massapê (HUB_ISLAND) mostrando o jogador e os 10 portais.
 */
export class HubMinimap {
  constructor() {
    this.container = document.getElementById('hud-minimap');
    this.canvas = document.getElementById('hub-minimap-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.centerX = -11.5;
    this.centerZ = -4.0;
    this.worldRadius = 50.0;
  }

  setVisible(visible) {
    if (!this.container) return;
    this.container.classList.toggle('hidden', !visible);
  }

  _toMap(wx, wz, size) {
    const pad = 10;
    const drawR = size * 0.5 - pad;
    const mx = size * 0.5 + ((wx - this.centerX) / this.worldRadius) * drawR;
    const my = size * 0.5 + ((wz - this.centerZ) / this.worldRadius) * drawR;
    return { x: mx, y: my };
  }

  render(playerPos, facingYaw, portals, elapsed = 0, camYaw = 0) {
    if (!this.ctx || !this.canvas || !this.container || this.container.classList.contains('hidden')) {
      return;
    }

    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.clip();

    // Mar ao redor do arquipélago
    ctx.fillStyle = '#124659';
    ctx.fillRect(0, 0, size, size);

    // Ilha principal de Massapê + contorno da praia
    const islCenter = this._toMap(0, -6.0, size);
    const islR = (33.5 / this.worldRadius) * (half - 10);
    ctx.beginPath();
    ctx.arc(islCenter.x, islCenter.y, islR, 0, Math.PI * 2);
    ctx.fillStyle = '#3b7338';
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#d9be7e';
    ctx.stroke();

    // Ponte de madeira e cordas conectando Massapê -> Ilha de Feiticeiro
    const brA = this._toMap(-27.8, 8.0, size);
    const brB = this._toMap(-36.4, 8.0, size);
    ctx.strokeStyle = '#a36532';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(brA.x, brA.y);
    ctx.lineTo(brB.x, brB.y);
    ctx.stroke();

    // Ilha de Feiticeiro (terra natal da Noemi)
    const fCenter = this._toMap(-46.5, 8.0, size);
    const fR = (12.2 / this.worldRadius) * (half - 10);
    ctx.beginPath();
    ctx.arc(fCenter.x, fCenter.y, fR, 0, Math.PI * 2);
    ctx.fillStyle = '#3c8f5c';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#d9be7e';
    ctx.stroke();

    ctx.fillStyle = '#ffe999';
    ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🏕️', fCenter.x, fCenter.y);

    // Trilhas principais conectando a praça central aos 10 portais
    const hubStart = this._toMap(0, 4.5, size);
    ctx.strokeStyle = 'rgba(232, 200, 140, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    if (portals && portals.length > 0) {
      for (let i = 0; i < portals.length; i++) {
        const p = portals[i];
        const pt = this._toMap(p.x, p.z, size);
        ctx.beginPath();
        if (p.levelId === 3 && portals[0]) {
          const p1 = this._toMap(portals[0].x, portals[0].z, size);
          ctx.moveTo(p1.x, p1.y);
        } else if (p.levelId === 4 && portals[1]) {
          const p2 = this._toMap(portals[1].x, portals[1].z, size);
          ctx.moveTo(p2.x, p2.y);
        } else if (p.levelId === 6 && portals[4]) {
          const p5 = this._toMap(portals[4].x, portals[4].z, size);
          ctx.moveTo(p5.x, p5.y);
        } else if (p.levelId === 7 && portals[0]) {
          const p1 = this._toMap(portals[0].x, portals[0].z, size);
          ctx.moveTo(p1.x, p1.y);
        } else if (p.levelId === 8 && portals[1]) {
          const p2 = this._toMap(portals[1].x, portals[1].z, size);
          ctx.moveTo(p2.x, p2.y);
        } else if (p.levelId === 9 && portals[2]) {
          const p3 = this._toMap(portals[2].x, portals[2].z, size);
          ctx.moveTo(p3.x, p3.y);
        } else if (p.levelId === 10 && portals[3]) {
          const p4 = this._toMap(portals[3].x, portals[3].z, size);
          ctx.moveTo(p4.x, p4.y);
        } else {
          ctx.moveTo(hubStart.x, hubStart.y);
        }
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }

      // Marcadores dos 10 portais
      for (let i = 0; i < portals.length; i++) {
        const p = portals[i];
        const pt = this._toMap(p.x, p.z, size);

        if (p.unlocked && !p.completed) {
          const pulseR = 9.5 + Math.sin(elapsed * 5 + i) * 2.0;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255, 224, 92, 0.72)';
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6.8, 0, Math.PI * 2);
        ctx.fillStyle = !p.unlocked ? '#8a393d' : p.completed ? '#47eb86' : '#ffd242';
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = '#112116';
        ctx.stroke();

        ctx.fillStyle = !p.unlocked ? '#ffd1d1' : '#0f1f14';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(p.levelId), pt.x, pt.y + 0.5);
      }
    }

    // Posição, cone sutil da câmera e direção do jogador ativo
    if (playerPos) {
      const pp = this._toMap(playerPos.x, playerPos.z, size);
      ctx.save();
      ctx.translate(pp.x, pp.y);

      // Arco sutil indicando direção da câmera inteligente
      ctx.save();
      ctx.rotate(-camYaw);
      ctx.fillStyle = 'rgba(130, 238, 255, 0.24)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 15, -Math.PI * 0.72, -Math.PI * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.rotate(-facingYaw + Math.PI);
      ctx.beginPath();
      ctx.moveTo(0, -7.5);
      ctx.lineTo(5.5, 5.5);
      ctx.lineTo(0, 2.5);
      ctx.lineTo(-5.5, 5.5);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#112416';
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 218, 102, 0.85)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#ffe580';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('N', half, 4);
  }
}
