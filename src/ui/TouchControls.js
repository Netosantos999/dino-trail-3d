/**
 * Controles responsivos Mobile (Joystick virtual + botões PULAR / CLAVA)
 * e suporte completo a teclado (WASD/Setas, Espaço, E) para testes no PC.
 */
export class TouchControls {
  constructor({ onJump, onClub, onSwapHero, onCenterCamera, onAnyInput }) {
    this.onJump = onJump;
    this.onClub = onClub;
    this.onSwapHero = onSwapHero;
    this.onCenterCamera = onCenterCamera;
    this.onAnyInput = onAnyInput;

    this.container = document.getElementById('touch-controls');
    this.joystickZone = document.getElementById('joystick-zone');
    this.joystickBase = document.getElementById('joystick-base');
    this.joystickKnob = document.getElementById('joystick-knob');
    this.btnJump = document.getElementById('btn-jump');
    this.btnJumpLabel = this.btnJump.querySelector('.btn-text');
    this.btnClub = document.getElementById('btn-club');

    this.joyX = 0;
    this.joyY = 0;
    this.joyPointerId = null;
    this.joyCenter = { x: 0, y: 0 };
    this.maxRadius = 42;

    this.keys = new Set();
    this.jumpHeld = false;
    this.enabled = false;

    this._bindTouchEvents();
    this._bindKeyboardEvents();
  }

  _bindTouchEvents() {
    const preventTouch = (e) => {
      if (this.enabled) {
        e.preventDefault();
      }
    };

    this.container.addEventListener('touchstart', preventTouch, { passive: false });
    this.container.addEventListener('touchmove', preventTouch, { passive: false });
    this.container.addEventListener('touchend', preventTouch, { passive: false });

    // Joystick analógico via Pointer Events (suporta multi-touch com botões)
    this.joystickZone.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.onAnyInput?.();

      if (this.joyPointerId !== null) return;
      this.joyPointerId = e.pointerId;
      this.joystickZone.setPointerCapture(e.pointerId);
      this.joystickZone.classList.add('active');

      const rect = this.joystickBase.getBoundingClientRect();
      this.joyCenter.x = rect.left + rect.width / 2;
      this.joyCenter.y = rect.top + rect.height / 2;
      this._updateJoystick(e.clientX, e.clientY);
    });

    this.joystickZone.addEventListener('pointermove', (e) => {
      if (!this.enabled || e.pointerId !== this.joyPointerId) return;
      e.preventDefault();
      this._updateJoystick(e.clientX, e.clientY);
    });

    const releaseJoystick = (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      this.joyPointerId = null;
      this.joyX = 0;
      this.joyY = 0;
      this.joystickZone.classList.remove('active');
      this.joystickKnob.style.transform = 'translate3d(0, 0, 0)';
    };

    this.joystickZone.addEventListener('pointerup', releaseJoystick);
    this.joystickZone.addEventListener('pointercancel', releaseJoystick);

    // Botão PULAR
    this.btnJump.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.onAnyInput?.();
      try {
        this.btnJump.setPointerCapture(e.pointerId);
      } catch {
        // Ignora se navegador não suportar capture no botão
      }
      this.btnJump.classList.add('pressed');
      this.jumpHeld = true;
      this.onJump?.();
    });

    const releaseJump = () => {
      this.btnJump.classList.remove('pressed');
      this.jumpHeld = false;
    };
    this.btnJump.addEventListener('pointerup', releaseJump);
    this.btnJump.addEventListener('pointercancel', releaseJump);

    // Botão CLAVA
    this.btnClub.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.onAnyInput?.();
      try {
        this.btnClub.setPointerCapture(e.pointerId);
      } catch {
        // Ignora se navegador não suportar capture no botão
      }
      this.btnClub.classList.add('pressed');
      this.onClub?.();
    });

    const releaseClub = () => this.btnClub.classList.remove('pressed');
    this.btnClub.addEventListener('pointerup', releaseClub);
    this.btnClub.addEventListener('pointercancel', releaseClub);
  }

  _bindKeyboardEvents() {
    window.addEventListener('keydown', (e) => {
      this.onAnyInput?.();
      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code) &&
        this.enabled
      ) {
        e.preventDefault();
      }

      if (!e.repeat && this.enabled) {
        if (e.code === 'Space') {
          this.onJump?.();
        } else if (e.code === 'KeyE') {
          this.onClub?.();
        } else if (e.code === 'KeyQ') {
          this.onSwapHero?.();
        } else if (e.code === 'KeyC') {
          this.onCenterCamera?.();
        }
      }
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.reset();
    });
  }

  _updateJoystick(clientX, clientY) {
    let dx = clientX - this.joyCenter.x;
    let dy = clientY - this.joyCenter.y;
    const dist = Math.hypot(dx, dy);

    if (dist > this.maxRadius) {
      const scale = this.maxRadius / dist;
      dx *= scale;
      dy *= scale;
    }

    this.joyX = dx / this.maxRadius;
    this.joyY = dy / this.maxRadius;
    this.joystickKnob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  }

  setVisible(visible) {
    this.enabled = visible;
    this.container.classList.toggle('hidden', !visible);
    if (!visible) {
      this.reset();
    }
  }

  setClubEnabled(hasClub) {
    this.btnClub.classList.toggle('disabled', !hasClub);
  }

  setJumpLabel(label) {
    if (this.btnJumpLabel) {
      this.btnJumpLabel.textContent = label;
    }
  }

  isJumpHeld() {
    return this.jumpHeld || this.keys.has('Space');
  }

  reset() {
    this.joyPointerId = null;
    this.joyX = 0;
    this.joyY = 0;
    this.jumpHeld = false;
    this.keys.clear();
    this.joystickZone.classList.remove('active');
    this.joystickKnob.style.transform = 'translate3d(0, 0, 0)';
    this.btnJump.classList.remove('pressed');
    this.btnClub.classList.remove('pressed');
  }

  /**
   * Retorna vetor de movimento (x: esquerda/direita, z: frente=-1 / trás=+1).
   */
  getMoveVector(out) {
    let x = this.joyX;
    let z = this.joyY;

    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) z -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) z += 1;

    const len = Math.hypot(x, z);
    if (len > 1) {
      x /= len;
      z /= len;
    } else if (len < 0.08) {
      x = 0;
      z = 0;
    }

    out.x = x;
    out.z = z;
    return out;
  }
}
