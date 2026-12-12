import * as THREE from 'three';
import { clamp, formatTime, dist2 } from './util.js';
import { openingOwner } from './spawnRules.js';

const FLAG_HEX = { blue: 0x4b9fe8, red: 0xe8614f, neutral: 0x9aa6a6 };

export class MatchManager {
  constructor(game) {
    this.game = game;
    this.match = null;
    this.rallyT = 0;
  }

  reset(team, mode, opts = {}) {
    const g = this.game;
    const tickets = opts.tickets || 350;
    this.match = {
      mode, playerTeam: team,
      startTickets: tickets, blueTickets: tickets, redTickets: tickets,
      active: true, over: false, noEnd: mode === 'sandbox' || mode === 'testing',
      startedAt: g.time, endAt: g.time + 900,
      blueDeaths: 0, redDeaths: 0
    };
    g.match = this.match;
    g.matchTime = 0;
    g.captureTime = {};
    for (const cp of g.capturePoints) {
      g.captureTime[cp.id] = 0;
      const st = g.captureState[cp.id];
      const owner = openingOwner(cp);
      st.owner = owner; st.progress = owner === 'neutral' ? 0 : 100;
      st.captureTeam = null; st.contested = false;
      this.paintFlag(cp.id, st.owner);
    }
    g.zoneCounts = {};
    return this.match;
  }

  paintFlag(id, owner) {
    const flag = this.game.world.flags && this.game.world.flags[id];
    if (flag && flag.clothMat) flag.clothMat.color.setHex(FLAG_HEX[owner] || FLAG_HEX.neutral);
  }

  onDeath(team) {
    const m = this.match;
    if (!m || m.over) return;
    if (team === 'blue') { m.blueTickets = Math.max(0, m.blueTickets - .45); m.blueDeaths++; }
    else if (team === 'red') { m.redTickets = Math.max(0, m.redTickets - .45); m.redDeaths++; }
  }

  capturePointNear(x, z, extra = 0) {
    for (const cp of this.game.capturePoints) {
      if (dist2(x, z, cp.x, cp.z) < cp.r + extra) return cp;
    }
    return null;
  }

  update(dt) {
    const g = this.game, m = this.match;
    if (!m || !m.active || m.over) return;
    g.matchTime += dt;

    let blueFlags = 0, redFlags = 0;
    const counts = {};

    for (const cp of g.capturePoints) {
      let blue = 0, red = 0;
      for (const s of g.soldiers) {
        if (s.dead) continue;
        const x = s.inVehicle ? s.inVehicle.pos.x : s.pos.x;
        const z = s.inVehicle ? s.inVehicle.pos.z : s.pos.z;
        if (dist2(x, z, cp.x, cp.z) > cp.r) continue;
        if (s.team === 'blue') blue++; else red++;
      }
      counts[cp.id] = { blue, red };
      const st = g.captureState[cp.id];
      const wasOwner = st.owner;

      // The carrier is a staging platform, not a capturable objective.  This
      // also guarantees red can never flip point F and inherit its staging.
      if (cp.type === 'carrier') {
        st.contested = false;
        st.captureTeam = null;
        st.progress = st.owner === 'neutral' ? 0 : 100;
        if (st.owner === 'blue') blueFlags++;
        else if (st.owner === 'red') redFlags++;
        continue;
      }

      if (blue > 0 && red > 0) {
        st.contested = true;
        st.captureTeam = null;
      } else if (blue > 0 || red > 0) {
        st.contested = false;
        const team = blue > 0 ? 'blue' : 'red';
        const n = blue > 0 ? blue : red;
        if (st.owner === team) {
          st.progress = 100; st.captureTeam = null;
        } else {
          if (st.captureTeam !== team) { st.captureTeam = team; st.progress = 0; }
          // Gradual capture: one infantryman needs ~25s, while a full squad
          // takes a sector in roughly 8-12s. The old 7.5s base rate flipped
          // flags almost instantly when two or three bots touched them.
          const rate = (100 / 14) * clamp(.5 + n * .22, .5, 1.9);
          st.progress = Math.min(100, st.progress + dt * rate);
          if (st.progress >= 100) {
            const prevOwner = st.owner;
            st.owner = team; st.progress = 100; st.captureTeam = null;
            g.captureTime[cp.id] = g.matchTime;
            this.onCaptured(cp, team, blue, red, prevOwner);
            g.ai?.onCapture?.(cp, team);
          }
        }
      } else {
        st.contested = false;
        if (st.captureTeam && st.owner !== st.captureTeam) {
          st.progress = Math.max(0, st.progress - dt * 8);
          if (st.progress <= 0) st.captureTeam = null;
        } else if (st.owner !== 'neutral') {
          st.progress = 100;
        }
      }

      if (st.owner === 'blue') blueFlags++;
      else if (st.owner === 'red') redFlags++;
      if (wasOwner !== st.owner) this.paintFlag(cp.id, st.owner);
    }
    g.zoneCounts = counts;
    g.blueFlags = blueFlags; g.redFlags = redFlags;

    // ticket bleed
    if (!m.noEnd) {
      const blueAdv = blueFlags - redFlags;
      if (blueAdv > 0) {
        m.redTickets = Math.max(0, m.redTickets - dt * (.16 + .11 * (blueAdv - 1)));
      } else if (blueAdv < 0) {
        m.blueTickets = Math.max(0, m.blueTickets - dt * (.16 + .11 * (-blueAdv - 1)));
      }
      if (m.redTickets <= 0 || m.blueTickets <= 0) { this.finish(m.blueTickets <= 0 ? 'red' : 'blue'); return; }
      if (g.time > m.endAt) {
        const winner = m.blueTickets === m.redTickets
          ? (blueFlags === redFlags ? 'draw' : blueFlags > redFlags ? 'blue' : 'red')
          : (m.blueTickets > m.redTickets ? 'blue' : 'red');
        this.finish(winner); return;
      }
    }

    // player respawn countdown
    const pc = g.playerCtrl;
    if (pc && pc.dead && pc.respawnT > 0) {
      pc.respawnT -= dt;
      if (pc.respawnT <= 0) g.respawnPlayer();
    }

    // occasional radio chatter
    this.rallyT -= dt;
    if (this.rallyT <= 0) {
      this.rallyT = 15 + Math.random() * 12;
      g.audio.radio();
      g.hud.radio(g.audio.radioText());
    }
  }

  onCaptured(cp, team, blue, red, prevOwner = 'neutral') {
    const g = this.game, m = this.match;
    g.hud.toast(cp.name, team);
    g.audio.alarm();
    this.paintFlag(cp.id, team);
    const verb = prevOwner === 'neutral' ? 'SECURED' : 'CAPTURED';
    g.hud.radio(`<b class="${team}">${cp.name}</b> ${verb} — ${blue} BLUE / ${red} RED`);

    const pc = g.playerCtrl;
    const st = g.captureState[cp.id];
    if (pc && pc.s && !pc.s.dead) {
      const inside = st.owner === pc.team &&
        dist2(pc.s.inVehicle ? pc.s.inVehicle.pos.x : pc.s.pos.x, pc.s.inVehicle ? pc.s.inVehicle.pos.z : pc.s.pos.z, cp.x, cp.z) < cp.r;
      if (inside && team === pc.team) {
        pc.captures++;
        g.hud.notify(`CAPTURE CREDIT +1 — ${cp.name}`, 2.6);
        g.audio.hit(true);
      }
    }
    if (team === g.playerCtrl?.team && st.owner === team) g.hud.notify(`OBJECTIVE ${cp.name} SECURED`, 2.2);
  }

  finish(winner) {
    const g = this.game, m = this.match;
    if (!m || m.over) return;
    m.over = true; m.active = false; m.winner = winner;
    g.onMatchEnd(winner);
  }
}
