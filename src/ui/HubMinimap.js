/**
 * Minimapa / Bússola leve em Canvas 2D (sem WebGL extra) exibido durante
 * a exploração da Ilha de Massapê (HUB_ISLAND) mostrando o jogador e os 6 portais.
 */
export class HubMinimap {
  constructor() {
    this.container = document.getElementById('hud-minimap');
    this.canvas = document.getElementById('hub-minimap-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.centerZ = -10.5;
    this.worldRadius = 29.0;
  }

  setVisible(visible) {
    if (!this.container) return;
    this.container.classList.toggle('hidden', !visible);
  }

  _toMap(wx, wz, size) {
    const pad = 10;
    const drawR = size * 0.5 - pad;
    const mx = size * 0.5 + (wx / this.worldRadius) * drawR;
    const my = size * 0.5 + ((wz - this.centerZ) / this.worldRadius) * drawR;
    return { x: mx, y: my };
  }

  render(playerPos, facingYaw, portals, elapsed = 0) {
    if (!this.ctx || !this.canvas || !this.container || this.container.classList.contains('hidden')) {
      return;
    }

    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;

    ctx.clearRect(0, 0, size, size);

    // Recorte circular estilo bússola náutica
    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.clip();

    // Mar ao redor da ilha
    ctx.fillStyle = '#124659';
    ctx.fillRect(0, 0, size, size);

    // Ilha principal + contorno da praia
    const islCenter = this._toMap(0, -4, size);
    const islR = (26.0 / this.worldRadius) * (half - 10);
    ctx.beginPath();
    ctx.arc(islCenter.x, islCenter.y, islR, 0, Math.PI * 2);
    ctx.fillStyle = '#3b7338';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#d9be7e';
    ctx.stroke();

    // Trilhas principais conectando a praça central aos portais
    const hubStart = this._toMap(0, 4.5, size);
    ctx.strokeStyle = 'rgba(232, 200, 140, 0.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    if (portals && portals.length > 0) {
      for (let i = 0; i < portals.length; i++) {
        const p = portals[i];
        const pt = this._toMap(p.x, p.z, size);
        ctx.beginPath();
        if (p.levelId === 3) {
          const p1 = this._toMap(portals[0].x, portals[0].z, size);
          ctx.moveTo(p1.x, p1.y);
        } else if (p.levelId === 4) {
          const p2 = this._toMap(portals[1].x, portals[1].z, size);
          ctx.moveTo(p2.x, p2.y);
        } else if (p.levelId === 6) {
          const p5 = this._toMap(portals[4].x, portals[4].z, size);
          ctx.moveTo(p5.x, p5.y);
        } else {
          ctx.moveTo(hubStart.x, hubStart.y);
        }
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      }

      // Marcadores dos 6 portais
      for (let i = 0; i < portals.length; i++) {
        const p = portals[i];
        const pt = this._toMap(p.x, p.z, size);

        if (p.unlocked && !p.completed) {
          const pulseR = 11 + Math.sin(elapsed * 5 + i) * 2.5;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255, 224, 92, 0.72)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = !p.unlocked ? '#8a393d' : p.completed ? '#47eb86' : '#ffd242';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#112116';
        ctx.stroke();

        ctx.fillStyle = !p.unlocked ? '#ffd1d1' : '#0f1f14';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(p.levelId), pt.x, pt.y + 0.5);
      }
    }

    // Posição e direção do jogador ativo (Levi / Enzo)
    if (playerPos) {
      const pp = this._toMap(playerPos.x, playerPos.z, size);
      ctx.save();
      ctx.translate(pp.x, pp.y);
      // No mundo 3D: yaw = Math.PI aponta para -Z (topo do minimapa)
      ctx.rotate(-facingYaw + Math.PI);

      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(6, 6);
      ctx.lineTo(0, 3);
      ctx.lineTo(-6, 6);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#112416';
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    // Borda externa dourada com letra N (Norte / Cratera)
    ctx.beginPath();
    ctx.arc(half, half, half - 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 218, 102, 0.85)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#ffe580';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('N', half, 4);
  }
}
