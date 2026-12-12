const $ = id => document.getElementById(id);

export function bindInput(game) {
  const canvas = game.canvas;

  // ---------------------------------------------------------------- KEYBOARD
  window.addEventListener('keydown', e => {
    if (e.repeat) { game.keys[e.code] = true; return; }
    game.keys[e.code] = true;
    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    game.audioInit();
    if (!game.inMatch) return;

    if (e.code === 'Escape') {
      if (game.mapOpen) game.closeMap();
      else if (game.resultsShown) { }
      else game.togglePause();
      return;
    }
    if (game.resultsShown || game.match?.over) return;
    if (e.code === 'Tab' || e.code === 'KeyM') {
      e.preventDefault();
      if (!game.paused || game.mapOpen) game.toggleMap();
      return;
    }
    if (game.paused) return;

    const pc = game.playerCtrl;
    switch (e.code) {
      case 'KeyV': pc?.toggleCamera(); break;
      case 'KeyR': pc?.startReload(); break;
      case 'KeyG': pc?.throwGrenade(); break;
      case 'KeyE': pc?.toggleVehicle(); break;
      case 'KeyC': pc?.toggleCrouch(); break;
      case 'KeyX': case 'KeyQ':
        if (pc?.inVehicle) pc.dropFlares(); else pc?.fireIgla();
        break;
      case 'KeyF': if (!pc?.inVehicle) pc?.startReload(); break;
      case 'KeyL':
        if (pc?.inVehicle && pc.inVehicle.type === 'jet') game.input.gearToggle = true;
        break;
      case 'KeyH':
        if (pc?.inVehicle && pc.inVehicle.type === 'heli') {
          pc.hoverAssist = !pc.hoverAssist;
          game.hud.notify('HOVER ASSIST ' + (pc.hoverAssist ? 'ON' : 'OFF'));
        }
        break;
      case 'KeyP':
        game.settings.perf = !game.settings.perf;
        $('perf')?.classList.toggle('hidden', !game.settings.perf);
        game.saveSettings();
        break;
      case 'KeyI':
        pc?.toggleCamera();
        break;
    }
  });

  window.addEventListener('keyup', e => { game.keys[e.code] = false; });
  window.addEventListener('blur', () => { game.keys = {}; game.mouseDown = false; game.input.fireTertiary = false; });

  // ---------------------------------------------------------------- MOUSE
  canvas.addEventListener('mousedown', e => {
    game.audioInit();
    if (!game.inMatch || game.paused || game.resultsShown) return;
    if (e.button === 0) {
      game.mouseDown = true;
      if (!game.touchEnabled && document.pointerLockElement !== canvas) {
        game.requestPointerLock();
        return;
      }
    }
    if (e.button === 1) {
      e.preventDefault();
      game.input.fireTertiary = true;
    }
    if (e.button === 2) {
      if (game.playerCtrl) game.playerCtrl.aimHeld = true;
    }
  });
  window.addEventListener('mouseup', e => {
    if (e.button === 0) game.mouseDown = false;
    if (e.button === 1) game.input.fireTertiary = false;
    if (e.button === 2 && game.playerCtrl) game.playerCtrl.aimHeld = false;
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('mousemove', e => {
    if (document.pointerLockElement === canvas && game.inMatch && !game.paused && game.playerCtrl) {
      game.playerCtrl.look(e.movementX || 0, e.movementY || 0);
    }
  });
  document.addEventListener('wheel', e => {
    if (!game.inMatch || game.paused || !game.playerCtrl?.s?.inVehicle) return;
    game.camera.fov = Math.max(35, Math.min(85, game.camera.fov + Math.sign(e.deltaY) * 3));
    game.camera.updateProjectionMatrix();
  }, { passive: true });

  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) {
      game.pointerLocked = true;
      return;
    }
    game.pointerLocked = false;
    if (game.inMatch && !game.paused && !game.resultsShown && !game.mapOpen && !game.touchEnabled && !game.playerCtrl?.dead && !game.spectating &&
      game.time > (game.ignoreUnlockUntil || 0)) {
      game.openPause();
    }
  });

  // first gesture unlocks audio
  document.addEventListener('pointerdown', () => game.audioInit(), { once: true });

  // ---------------------------------------------------------------- TOUCH
  bindTouch(game);
}

function bindTouch(game) {
  const zone = $('stick-zone'), knob = zone?.querySelector('.stick-knob');
  const look = $('look-zone');
  let stickId = null, stickCenter = null, stickRadius = 60;
  let lookId = null, lookX = 0, lookY = 0;

  if (zone) {
    zone.addEventListener('pointerdown', e => {
      if (stickId !== null) return;
      stickId = e.pointerId;
      const r = zone.getBoundingClientRect();
      stickRadius = Math.max(1, r.width * .36);
      stickCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      try { zone.setPointerCapture(e.pointerId); } catch {}
      moveStick(e);
    });
    const moveStick = e => {
      if (e.pointerId !== stickId || !stickCenter) return;
      let dx = (e.clientX - stickCenter.x) / stickRadius;
      let dy = (e.clientY - stickCenter.y) / stickRadius;
      const len = Math.hypot(dx, dy);
      if (len > 1) { dx /= len; dy /= len; }
      game.playerCtrl.touchMove.x = dx;
      game.playerCtrl.touchMove.y = dy;
      if (knob) knob.style.transform = `translate(calc(-50% + ${dx * stickRadius * .7}px), calc(-50% + ${dy * stickRadius * .7}px))`;
    };
    zone.addEventListener('pointermove', moveStick);
    const endStick = e => {
      if (e.pointerId !== stickId) return;
      stickId = null;
      game.playerCtrl.touchMove.x = 0; game.playerCtrl.touchMove.y = 0;
      if (knob) knob.style.transform = 'translate(-50%,-50%)';
    };
    zone.addEventListener('pointerup', endStick);
    zone.addEventListener('pointercancel', endStick);
  }

  if (look) {
    look.addEventListener('pointerdown', e => {
      if (lookId !== null) return;
      lookId = e.pointerId; lookX = e.clientX; lookY = e.clientY;
      try { look.setPointerCapture(e.pointerId); } catch {}
    });
    look.addEventListener('pointermove', e => {
      if (e.pointerId !== lookId) return;
      const dx = e.clientX - lookX, dy = e.clientY - lookY;
      lookX = e.clientX; lookY = e.clientY;
      game.playerCtrl.look(dx * 1.6, dy * 1.6);
    });
    const endLook = e => { if (e.pointerId === lookId) lookId = null; };
    look.addEventListener('pointerup', endLook);
    look.addEventListener('pointercancel', endLook);
  }

  document.querySelectorAll('.tbtn').forEach(btn => {
    const action = btn.dataset.touch;
    const pc = () => game.playerCtrl;
    const down = e => {
      e.preventDefault(); e.stopPropagation();
      game.audioInit();
      if (!game.inMatch || game.paused) return;
      btn.classList.add('on');
      switch (action) {
        case 'fire': pc().touchFire = true; break;
        case 'aim': pc().aimHeld = !pc().aimHeld; btn.classList.toggle('on', pc().aimHeld); break;
        case 'reload': pc().startReload(); break;
        case 'jump': pc().tryJump(); break;
        case 'crouch': pc().toggleCrouch(); break;
        case 'use': pc().toggleVehicle(); break;
        case 'grenade': pc().throwGrenade(); break;
        case 'igla': pc().fireIgla(); break;
        case 'flare': pc().dropFlares(); break;
        case 'thrUp': pc().touchUp = true; break;
        case 'thrDown': pc().touchDown = true; break;
        case 'brake': pc().touchBrake = true; break;
        case 'gear': if (pc().inVehicle) game.input.gearToggle = true; break;
        case 'camera': pc().toggleCamera(); break;
        case 'hover':
          pc().hoverAssist = !pc().hoverAssist;
          game.hud.notify('HOVER ASSIST ' + (pc().hoverAssist ? 'ON' : 'OFF'));
          break;
      }
    };
    const up = e => {
      btn.classList.remove('on');
      switch (action) {
        case 'fire': pc().touchFire = false; break;
        case 'thrUp': pc().touchUp = false; break;
        case 'thrDown': pc().touchDown = false; break;
        case 'brake': pc().touchBrake = false; break;
      }
      if (action === 'aim') btn.classList.toggle('on', pc().aimHeld);
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('pointerleave', up);
  });
}
