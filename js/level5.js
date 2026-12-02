'use strict';
/* =============================================================================
   Zizzy — level 5 "The Radio Club": what radio amateurs (hams) do, for
   players of about 7. Every puzzle is one idea, and every wrong try explains
   why instead of punishing:
     club room   a call sign is a radio name nobody else has; on the radio
                 only one talks at a time, and 'over' hands the turn over
     garden      a fox hunt: a hidden transmitter beeps, and a receiver beeps
                 faster the closer it gets; the sprinkler is a hazard (water
                 and electric things don't mix)
     workshop    soldering: the hot iron melts solder, which joins the last
                 wire of a radio kit (the receiver for the fox hunt)
     roof        a beam antenna works like a torch: point it at the lighthouse
                 (level 4's keeper is a radio amateur too)
     star deck   the space station flies over now and then; radio waves go in
                 straight lines, so call it while it is in the sky
   Hooks for the engine (see game.js); the map is in world5.js.
   ============================================================================= */
(function (root) {
  (root.ZIZZY_LEVELS = root.ZIZZY_LEVELS || [])[4] = E => {
    const { L, px, drawTextCentered } = E;
    const S = () => E.S;
    const WORLD = root.ZIZZY_WORLDS[4], spark = id => WORLD.sparks.find(s => s.id === id);

    // garden: the fox hides under the middle bush; the sprinkler waters now and then
    const FOX = { x: 200, near: 12 };
    const BUSHES = [168, 200, 232];
    const SPRAY = { period: 160, warn: 30, on: 80, x0: 116, x1: 140 };
    const sprayPhase = () => S().tick % SPRAY.period;
    const sprayLive = () => sprayPhase() >= SPRAY.warn && sprayPhase() < SPRAY.on;
    const hunting = () => E.has('finder') && !S().flags.foxFound;
    const foxDist = () => Math.abs(S().p.x - FOX.x);
    // roof: the beam antenna on its mast; it points at the forest, the sky, then the lighthouse
    const MAST = { x: 120, top: 84 }, AIMS = [Math.PI, Math.PI * 1.5, Math.PI * 2], LIGHTHOUSE = 2;   // (turning over the top)
    // star deck: the space station crosses the sky, then goes round the far side of the Earth
    const ISS = { period: 600, up: 330 };
    const issPhase = () => S().tick % ISS.period;
    const issUp = () => issPhase() < ISS.up;

    const ring = (g, ink, cx, cy, r, from = 0, to = Math.PI * 2) => {
      for (let a = from; a <= to; a += 0.5 / r) px(g, ink, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r));
    };
    function stars(g, seed, n, y1 = 120) {
      for (let i = 0; i < n; i++) {
        const x = 12 + ((i * 97 + seed * 31) % 232), y = 36 + ((i * 53 + seed * 17) % (y1 - 36));
        px(g, i % 5 ? 'w' : 'W', x, y);
      }
    }
    function bush(g, x) {
      px(g, 'g', x - 12, 164, 24, 12); px(g, 'g', x - 8, 158, 16, 6); px(g, 'G', x - 6, 160, 4, 3); px(g, 'G', x + 3, 166, 4, 3);
    }

    function askOver() {
      const s = S();
      s.overAsked = true;
      E.ask(L('l5.radio'), [L('l5.radio.a'), L('l5.radio.b')], i => {
        if (i !== 1) { E.sound.fizz(); return E.showDialog(L('l5.radio.no')); }
        s.flags.overDone = true;
        E.collectSpark(spark('over')); E.sound.solve();
        E.showDialog(L('l5.radio.yes', { n: s.sparks }));
      });
    }

    return {
      roomKey: 'l5.room.', intro: 'l5.intro', wonBanner: 'playAgain',
      init(st) {
        Object.assign(st.flags, { overDone: false, kitDone: false, foxFound: false, beamDone: false });
        Object.assign(st, { overAsked: false, beamSeen: false, aim: 0, antA: AIMS[0], ironT: 0 });
      },
      blocked: () => null,
      support: () => null,
      hazards: [
        { room: 1, x0: SPRAY.x0, x1: SPRAY.x1, y0: 120, y1: 180, active: sprayLive, sfx: 'fizz', msg: L('l5.hazard.water') }
      ],
      tick() {
        const s = S(), f = s.flags, sound = E.sound, t = s.tick;
        // the antenna turns smoothly to where it is aimed
        const want = AIMS[s.aim];
        s.antA += Math.max(-0.05, Math.min(0.05, want - s.antA));
        if (s.ironT > 0) s.ironT--;
        if (s.room === 1) {
          if (sprayPhase() === SPRAY.warn) sound.noise(0.9, { vol: 0.5, lowpass: 3000 });
          // the receiver: beeps come faster and louder the closer the fox is
          if (hunting() && !s.dialog) {
            const d = foxDist(), every = 6 + Math.floor(d / 6);
            if (t % every === 0) sound.tone(1400, 0.04, { vol: Math.max(0.15, 1 - d / 200) });
          }
        }
        // the space station comes over the horizon: tell Zizzy, once all is ready
        if (s.room === 4 && !f.won && issPhase() === 0 && s.sparks >= WORLD.sparks.length && !s.dialog) E.hint(L('l5.iss.rise'));
      },

      use(at, cx, cy, auto) {
        const s = S(), f = s.flags, D = E.showDialog, has = E.has, sound = E.sound;
        if (s.room === 0) {
          if (at(104, 176, 100, 180)) {
            if (f.overDone) return E.say(L('l5.radio.after')), true;
            if (auto && s.overAsked) return E.hint(L('l4.askAgain')), true;
            return askOver(), true;
          }
          if (at(56, 100, 100, 180)) return D(L('l5.sign')), true;
        }
        if (s.room === 1) {
          if (at(150, 250, 100, 180)) {
            if (f.foxFound) return E.say(L('l5.fox.after')), true;
            if (!has('finder')) return D(L('l5.fox.need')), true;
            if (Math.abs(cx - FOX.x) > FOX.near) return E.say(L(Math.abs(cx - FOX.x) < 40 ? 'l5.fox.warm' : 'l5.fox.cold')), true;
            f.foxFound = true;
            E.collectSpark(spark('fox')); sound.solve();
            return D(L('l5.fox.done', { n: s.sparks })), true;
          }
        }
        if (s.room === 2) {
          if (at(104, 176, 100, 180)) {
            if (f.kitDone) return E.say(L('l5.kit.after')), true;
            if (!has('solder')) return D(L('l5.kit.need')), true;
            f.kitDone = true; s.ironT = 120; E.takeItem('solder');
            E.collectSpark(spark('kit')); sound.solve();
            if (!E.giveItem('finder')) s.items.push({ id: 'finder', room: 2, x: Math.round(s.p.x) - 14, y: 176 });
            return D(L('l5.kit.done', { n: s.sparks })), true;
          }
        }
        if (s.room === 3) {
          if (at(96, 160, 100, 180)) {
            if (f.beamDone) return E.say(L('l5.beam.after')), true;
            if (!s.beamSeen) { s.beamSeen = true; return D(L('l5.beam')), true; }
            if (auto) return E.hint(L('l5.beam.hint')), true;
            s.aim = (s.aim + 1) % AIMS.length; sound.clank();
            if (s.aim !== LIGHTHOUSE) return E.say(L('l5.beam.aim' + s.aim), 160), true;
            f.beamDone = true;
            E.collectSpark(spark('beam')); sound.solve();
            return D(L('l5.beam.done', { n: s.sparks })), true;
          }
        }
        if (s.room === 4) {
          if (at(40, 104, 120, 180)) {
            if (s.sparks < WORLD.sparks.length) return D(L('l5.iss.need', { n: s.sparks })), true;
            if (!issUp()) return D(L('l5.iss.wait')), true;
            if (auto) return E.hint(L('l5.iss.rise')), true;   // the big moment is Zizzy's own call
            return E.win('l5.win'), true;
          }
          if (at(144, 196, 100, 180)) return D(L('l5.telescope')), true;
        }
        return false;
      },
      onWonUse: () => E.restart(),

      decor: {
        0(g) {
          // the call sign poster, the radio desk, cards from friends on the wall
          px(g, 'w', 54, 96, 52, 28); px(g, 'K', 56, 98, 48, 24);
          drawTextCentered(g, 'Z1ZZY', 80, 106, PAL.Y);
          px(g, 'y', 112, 148, 60, 4); px(g, 'y', 114, 152, 3, 24); px(g, 'y', 167, 152, 3, 24);       // the desk
          px(g, 'w', 120, 128, 40, 20); px(g, 'K', 122, 130, 36, 16);                                  // the radio
          px(g, 'w', 126, 134, 12, 6); ring(g, 'w', 150, 138, 4);
          px(g, 'w', 164, 136, 2, 12); px(g, 'W', 162, 132, 6, 5);                                     // the microphone
          const INKS = ['R', 'G', 'C', 'M', 'Y', 'B'];
          for (let i = 0; i < 6; i++) { px(g, 'w', 184 + (i % 3) * 16, 56 + Math.floor(i / 3) * 18, 12, 9); px(g, INKS[i], 186 + (i % 3) * 16, 58 + Math.floor(i / 3) * 18, 8, 2); }
          px(g, 'w', 136, 62, 2, 66);                                                                  // the aerial lead up to the roof
        },
        1(g) {
          // a night garden: stars, the moon, the apple tree, the bushes, the sprinkler's pipe
          stars(g, 1, 26, 100);
          ring(g, 'W', 220, 48, 8); ring(g, 'W', 220, 48, 6); px(g, 'W', 216, 44, 9, 9);
          px(g, 'g', 28, 72, 88, 6); px(g, 'g', 20, 78, 104, 26); px(g, 'G', 36, 82, 6, 4); px(g, 'G', 84, 88, 6, 4); px(g, 'G', 60, 76, 6, 4);
          px(g, 'R', 48, 96, 3, 3); px(g, 'R', 100, 84, 3, 3); px(g, 'R', 30, 90, 3, 3);              // apples
          px(g, 'y', 44, 104, 8, 8); px(g, 'y', 44, 120, 8, 24); px(g, 'y', 44, 152, 8, 24);           // the trunk, between the branches
          for (const x of BUSHES) bush(g, x);
          px(g, 'c', 104, 174, 48, 2); px(g, 'w', 126, 166, 4, 8);                                     // the hose and the sprinkler
          for (let x = 10; x < 246; x += 7) px(g, 'G', x, 174 - (x % 3), 1, 2 + (x % 3));             // grass
        },
        2(g) {
          // the workbench, the radio kit, the soldering iron on its stand, a safety sign
          px(g, 'y', 104, 144, 80, 4); px(g, 'y', 108, 148, 4, 28); px(g, 'y', 176, 148, 4, 28);
          px(g, 'g', 116, 134, 28, 10); for (let i = 0; i < 5; i++) px(g, i % 2 ? 'R' : 'Y', 119 + i * 5, 136, 3, 3);
          px(g, 'w', 124, 131, 4, 3); px(g, 'w', 132, 131, 2, 3);
          px(g, 'w', 156, 140, 16, 4); px(g, 'w', 160, 128, 2, 12);                                    // the iron's stand
          px(g, 'w', 196, 60, 40, 34); px(g, 'K', 198, 62, 36, 30);
          drawTextCentered(g, 'HOT!', 216, 66, PAL.R); px(g, 'R', 210, 78, 12, 10); px(g, 'Y', 214, 80, 4, 6);
          // shelves of parts: drawers with little knobs
          for (let i = 0; i < 4; i++) { px(g, 'r', 60 + i * 10, 112, 8, 6); px(g, 'W', 63 + i * 10, 114, 2, 2); }
        },
        3(g) {
          // the night over the roof: the forest on the left, the lighthouse far off on the right
          stars(g, 3, 22, 110);
          for (let i = 0; i < 4; i++) { const x = 14 + i * 12; for (let k = 0; k < 14; k++) px(g, 'g', x + 6 - (k >> 1), 146 + k, k + 1, 1); px(g, 'y', x + 5, 160, 2, 16); }
          px(g, 'w', 238, 132, 8, 44); px(g, 'R', 238, 144, 8, 4); px(g, 'R', 238, 160, 8, 4); px(g, 'w', 236, 128, 12, 4);
          px(g, 'w', MAST.x - 1, MAST.top, 3, 176 - MAST.top);                                         // the mast
          px(g, 'w', MAST.x - 8, 168, 17, 8); px(g, 'K', MAST.x - 6, 170, 13, 4);                     // the rotator box
          px(g, 'c', MAST.x + 2, 172, 86, 2);                                                          // the cable to the ladder
        },
        4(g) {
          // the star deck: lots of stars, the radio for space calls, a telescope
          stars(g, 4, 40, 140);
          px(g, 'y', 48, 148, 52, 4); px(g, 'y', 50, 152, 3, 24); px(g, 'y', 95, 152, 3, 24);
          px(g, 'w', 56, 132, 32, 16); px(g, 'K', 58, 134, 28, 12); px(g, 'G', 62, 138, 4, 4); px(g, 'w', 70, 138, 12, 4);
          px(g, 'w', 92, 112, 2, 36); for (let i = 0; i < 4; i++) px(g, 'w', 86 + i, 112 + i * 4, 14 - i * 2, 1);   // a little space aerial
          for (let i = 0; i < 18; i++) px(g, 'w', 160 + i, 150 - Math.round(i * 0.7), 4, 3);         // the telescope
          px(g, 'y', 166, 150, 2, 26); px(g, 'y', 160, 160, 2, 16); px(g, 'y', 172, 160, 2, 16);
        }
      },

      draw() {
        const s = S(), t = s.tick, f = s.flags, ctx = E.ctx;
        if (s.room === 0) {
          // the radio's lights: busy while Tom talks, calm after
          px(ctx, (t >> 3) % 2 || f.overDone ? 'G' : 'R', 130, 136, 4, 2);
          if (!f.overDone && t % 50 < 25) { ring(ctx, 'C', 140, 124, 4, -2.6, -0.5); ring(ctx, 'C', 140, 124, 8, -2.6, -0.5); }
        } else if (s.room === 1) {
          // the sprinkler: drips, then a fountain
          const ph = sprayPhase();
          if (ph < SPRAY.warn) { if (t % 8 < 4) px(ctx, 'C', 128, 164 - (t % 4), 1, 1); }
          else if (ph < SPRAY.on) {
            for (let i = 0; i < 14; i++) {
              const a = -Math.PI / 2 + ((i / 13) - 0.5) * 1.6, k = ((t * 2 + i * 7) % 30) / 30;
              px(ctx, i % 2 ? 'C' : 'B', Math.round(128 + Math.cos(a) * 44 * k), Math.round(164 + Math.sin(a) * 50 * k + 40 * k * k), 1, 2);
            }
          }
          // the fox: a little box with an aerial, out from under its bush once found
          if (f.foxFound) { px(ctx, 'r', FOX.x - 4, 168, 9, 8); px(ctx, 'W', FOX.x - 2, 170, 2, 2); px(ctx, 'w', FOX.x + 2, 158, 1, 10); }
          else if (hunting() && foxDist() < 30 && t % 20 < 4) px(ctx, 'R', FOX.x, 159, 1, 1);
        } else if (s.room === 2) {
          // the soldering iron: its tip glows while it is hot, a curl of smoke
          const hot = s.ironT > 0;
          px(ctx, 'w', 148, 126, 14, 3); px(ctx, hot ? (t % 8 < 4 ? 'R' : 'Y') : 'r', 144, 127, 4, 1);
          if (hot) for (let i = 0; i < 3; i++) px(ctx, 'w', 146 + Math.round(Math.sin((t + i * 9) / 6) * 2), 122 - i * 4 - (t % 4), 1, 1);
          // the last wire: loose, then joined with a shiny drop of solder
          px(ctx, f.kitDone ? 'W' : 'c', 128, 133, 1, 1);
          if (!f.kitDone) px(ctx, 'c', 129 + ((t >> 4) % 2), 128, 1, 5);
          else px(ctx, 'c', 128, 128, 1, 5);
        } else if (s.room === 3) {
          // the beam antenna: a boom with elements, and waves going out where it points
          const a = s.antA, c = Math.cos(a), sn = Math.sin(a), ox = MAST.x, oy = MAST.top;
          for (let d = -14; d <= 26; d++) px(ctx, 'W', Math.round(ox + c * d), Math.round(oy + sn * d));
          [-14, -4, 6, 16, 26].forEach((d, i) => {
            const h = 10 - i;
            for (let e = -h; e <= h; e++) px(ctx, 'w', Math.round(ox + c * d - sn * e), Math.round(oy + sn * d + c * e));
          });
          const fx = ox + c * 30, fy = oy + sn * 30, r = 4 + (t % 24);
          for (const rr of [r, (r + 8) % 28 + 4]) ring(ctx, f.beamDone ? 'G' : 'C', fx, fy, rr, a - 0.5, a + 0.5);
          if (t % 60 < 30) px(ctx, 'Y', 240, 124, 4, 4);                                             // the lighthouse lamp
        } else if (s.room === 4) {
          // the space station: over the sky, then round the far side of the Earth
          const ph = issPhase();
          if (ph < ISS.up) {
            const k = ph / ISS.up, x = Math.round(-12 + k * 280), y = Math.round(96 - Math.sin(k * Math.PI) * 56);
            px(ctx, 'b', x - 9, y - 2, 6, 5); px(ctx, 'b', x + 4, y - 2, 6, 5); px(ctx, 'W', x - 3, y, 7, 2);
            if (t % 20 < 10) px(ctx, 'R', x, y - 1, 1, 1);
          }
          px(ctx, s.sparks >= WORLD.sparks.length ? (t % 30 < 15 ? 'G' : 'g') : 'r', 80, 138, 4, 4);
          if (f.won) for (const rr of [4 + (t % 20), 4 + ((t + 10) % 20)]) ring(ctx, 'C', 93, 108, rr, -2.4, -0.7);
        }
      },
      overlay() {
        const s = S();
        if (s.room !== 1 || !hunting() || s.dialog) return;
        // the receiver's signal meter: more bars the closer the fox is
        const ctx = E.ctx, bars = Math.max(0, 5 - Math.floor(foxDist() / 36));
        px(ctx, 'K', 4, 20, 40, 14);
        for (let i = 0; i < 5; i++) px(ctx, i < bars ? (i < 2 ? 'G' : i < 4 ? 'Y' : 'R') : 'w', 7 + i * 7, 31 - (i + 1) * 2, 5, (i + 1) * 2);
      }
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
