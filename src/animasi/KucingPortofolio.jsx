import { useState, useRef, useEffect } from 'react';

const TEKS = {
  happy: ['meow~ ✦', 'nyaa~'],
  pet: ['purrr~ ♡', 'enak~ ♡', 'lagi dong~ ♡', 'nyaman~ ♡'],
  love: ['lopyu ♡', 'purrr ♡'],
  grabbed: ['ehh?!', 'turunin!', 'waaa!'],
  flying: ['waaa!!', 'tolong!!'],
  dizzy: ['pusing @_@', 'aduh...'],
  angry: ['hiss!', 'grrr!'],
  sleepy: ['zZz...', 'ngantuk~'],
  catch: ['hap! ✦', 'dapet! ✦', 'yey! ✦'],
  confused: ['hmm...?', 'eh? ??', 'sedang apa?'],
  ask: [
    'sedang apa?',
    'apakah kamu tertarik melihat profile ku?',
    'mau lihat skill Leo?',
    'coba usap kepalaku deh~',
  ],
};

const lerp = (a, b, t) => a + (b - a) * t;

export default function KucingPortofolio() {
  const trackRef = useRef(null);
  const posRef = useRef(null);
  const animRef = useRef(null);
  const shadowRef = useRef(null);
  const pupilRef = useRef(null);
  const tailRef = useRef(null);
  const armLRef = useRef(null);
  const armRRef = useRef(null);
  const pawLRef = useRef(null);
  const pawRRef = useRef(null);
  const headRef = useRef(null);
  const earLRef = useRef(null);
  const earRRef = useRef(null);

  const [ui, setUi] = useState({ emotion: 'walk', mode: 'walk', side: true });
  const [bubble, setBubble] = useState('');
  const [starTarget, setStarTarget] = useState(null);
  const [sparks, setSparks] = useState([]);

  const sRef = useRef({
    x: 34,
    y: 0,
    vx: 0,
    vy: 0,
    dir: 1,
    rot: 0,
    sx: 1,
    sy: 1,
    stepY: 0,
    headTilt: 0,
    earFlat: 0,
    // rantai ekor 3 segmen biar lentur
    tailA1: 0,
    tailA2: 0,
    tailA3: 0,
    mode: 'walk', // walk | chase | pounce | pet | grab | thrown | landed | crouch | hop
    emotion: 'walk',
    gait: 0,
    time: 0,
    // usap-usap
    rubLastX: null,
    rubDir: 0,
    rubCount: 0,
    rubLastT: 0,
    rubLean: 0,
    // drag
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    prevX: 0,
    prevY: 0,
    prevT: 0,
    shakeCount: 0,
    lastShakeDir: 0,
    tapCount: 0,
    lastTap: 0,
    until: 0,
    // kejar bintang & liat layar
    starX: null,
    starY: -28,
    starCooldown: 9,
    lookCooldown: 2.2,
    lastTrailX: 34,
    // lompat
    hopStart: 0,
    hopDur: 0.48,
    hopFromX: 0,
    hopFromY: 0,
    hopToX: 0,
    hopPeakY: -65,
    hopCatch: false,
  });

  const uiCache = useRef({ emotion: 'walk', mode: 'walk', side: true });
  const bubbleTimer = useRef(null);
  const sparkId = useRef(0);

  const isSideMode = (mode, emotion) => {
    if (mode === 'chase' || mode === 'crouch' || mode === 'hop' || mode === 'pounce') return true;
    if (mode === 'walk' && emotion === 'walk') return true;
    return false;
  };

  const syncUi = (emotion, mode) => {
    const side = isSideMode(mode, emotion);
    if (
      uiCache.current.emotion !== emotion ||
      uiCache.current.mode !== mode ||
      uiCache.current.side !== side
    ) {
      uiCache.current = { emotion, mode, side };
      setUi({ emotion, mode, side });
    }
  };

  const showBubble = (jenis, durasi = 1400) => {
    const list = TEKS[jenis];
    if (!list) return;
    setBubble(list[Math.floor(Math.random() * list.length)]);
    clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(''), durasi);
  };

  const spawnSparks = (x, y, count = 4, big = false, heart = false) => {
    const batch = Array.from({ length: count }, (_, i) => {
      const id = ++sparkId.current;
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const dist = big ? 18 + Math.random() * 14 : 6 + Math.random() * 7;
      return {
        id,
        x,
        y,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - (big ? 14 : 5),
        big,
        heart,
      };
    });
    setSparks((prev) => [...prev.slice(-14), ...batch]);
    setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setSparks((prev) => prev.filter((p) => !ids.has(p.id)));
    }, big ? 680 : 520);
  };

  // mata ikut kursor
  useEffect(() => {
    const onMove = (e) => {
      if (!pupilRef.current || !posRef.current) return;
      const rect = posRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.4;
      const dx = Math.max(-2.2, Math.min(2.2, (e.clientX - cx) / 110));
      const dy = Math.max(-1.8, Math.min(1.8, (e.clientY - cy) / 110));
      pupilRef.current.style.transform = `translate(${(dx * sRef.current.dir).toFixed(2)}px, ${dy.toFixed(2)}px)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const tickRef = useRef(null);
  const lastTimeRef = useRef(0);

  // logika animasi & fisika 60fps (selalu up-to-date saat HMR)
  tickRef.current = (now) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = Math.min(0.032, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      const s = sRef.current;
      s.time += dt;
      if (s.lookCooldown === undefined) s.lookCooldown = 2.0;
      if (s.starCooldown === undefined) s.starCooldown = 8.5;

      const track = trackRef.current;
      const catW = window.innerWidth < 768 ? 64 : 84;
      const trackW = track ? track.clientWidth : 340;
      const maxTrackX = Math.max(40, trackW - catW);

      let targetRot = 0;
      let targetSx = 1;
      let targetSy = 1;
      let targetStepY = 0;
      let targetHeadTilt = 0;
      let targetEarFlat = 0;
      let armLAng = 10, armRAng = -10;
      let pawLx = 0, pawLy = 0, pawRx = 0, pawRy = 0;

      if (s.mode === 'pet') {
        const purr = Math.sin(s.time * 12) * 0.012;
        targetSx = 1.01 + purr;
        targetSy = 0.99 - purr;
        targetStepY = 0.5;
        targetHeadTilt = s.rubLean * 8;
        targetEarFlat = 7;
        armLAng = 16;
        armRAng = -16;
        s.rubLean *= Math.pow(0.92, dt * 60);

        if (now > s.until) {
          s.mode = 'walk';
          s.emotion = 'walk';
          syncUi(s.emotion, s.mode);
        }
      } else if (s.mode === 'walk') {
        if (now > s.until) {
          if (s.emotion !== 'walk') {
            s.emotion = 'walk';
            syncUi(s.emotion, s.mode);
          }

          const speed = window.innerWidth < 768 ? 44 : 58;
          s.x += s.dir * speed * dt;
          s.gait += dt * 9.2;
          s.lookCooldown -= dt;
          s.starCooldown -= dt;

          if (Math.abs(s.x - s.lastTrailX) > 48) {
            s.lastTrailX = s.x;
            spawnSparks(s.x + (s.dir > 0 ? 14 : catW - 14), 56, 1, false);
          }

          if (s.x >= maxTrackX) {
            s.x = maxTrackX;
            s.dir = -1;
          } else if (s.x <= 4) {
            s.x = 4;
            s.dir = 1;
          }

          // jalan hadap samping: langkah kaki & ayunan tangan depan-belakang
          const swing = Math.sin(s.gait);
          const hop = Math.abs(swing);
          targetStepY = -hop * 4.5;
          targetRot = 3;
          targetSx = 1 - hop * 0.03;
          targetSy = 1 + hop * 0.04;
          targetHeadTilt = swing * 2.5;
          pawLx = swing * 7.5;
          pawLy = Math.min(0, -Math.cos(s.gait) * 4.5);
          pawRx = -swing * 7.5;
          pawRy = Math.min(0, Math.cos(s.gait) * 4.5);
          armLAng = -swing * 34;
          armRAng = swing * 34;

          // sering berhenti liat ke layar (bingung atau nanya agak lama)
          if (s.lookCooldown <= 0) {
            const tanya = Math.random() < 0.55;
            const jenis = tanya ? 'ask' : 'confused';
            const durasi = tanya ? 5000 : 4400;
            s.until = now + durasi;
            s.lookCooldown = 4.2 + Math.random() * 2.8;
            s.emotion = jenis;
            syncUi(s.emotion, s.mode);
            showBubble(jenis, durasi - 200);
          } else if (s.starCooldown <= 0 && maxTrackX > 95) {
            const tx = s.x < maxTrackX * 0.5
              ? Math.min(maxTrackX - 10, s.x + 85 + Math.random() * 90)
              : Math.max(10, s.x - 85 - Math.random() * 90);
            s.starX = tx;
            s.starY = -26 - Math.random() * 14;
            s.dir = tx >= s.x ? 1 : -1;
            s.mode = 'chase';
            s.emotion = 'excited';
            setStarTarget({ x: tx + catW * 0.5, y: s.starY + 32 });
            syncUi(s.emotion, s.mode);
          } else if (Math.random() < 0.0008) {
            s.until = now + 2800;
            s.emotion = Math.random() < 0.55 ? 'sleepy' : 'happy';
            syncUi(s.emotion, s.mode);
            showBubble(s.emotion, 2000);
          }
        } else if (s.emotion === 'sleepy') {
          // napas lembut tanpa gepeng
          const br = Math.sin(s.time * 2.2) * 0.016;
          targetSx = 1.01 + br;
          targetSy = 0.98 - br;
          targetStepY = 1;
          targetHeadTilt = 4;
          targetEarFlat = 6;
          armLAng = 16;
          armRAng = -16;
        } else if (s.emotion === 'confused') {
          // liat ke layar sambil miring kepala bingung
          const br = Math.sin(s.time * 2.6) * 0.014;
          targetSx = 1 + br;
          targetSy = 1 - br;
          targetHeadTilt = 11 + Math.sin(s.time * 1.8) * 2;
          targetEarFlat = 4;
          armLAng = 12;
          armRAng = -12;
        } else if (s.emotion === 'ask') {
          // liat ke layar sambil nanya ramah
          const br = Math.sin(s.time * 3) * 0.015;
          targetSx = 1 + br;
          targetSy = 1 - br;
          targetHeadTilt = Math.sin(s.time * 2.2) * 4;
          armLAng = 8;
          armRAng = -28;
        } else {
          const br = Math.sin(s.time * 3.2) * 0.018;
          targetSx = 1 + br;
          targetSy = 1 - br;
          targetHeadTilt = Math.sin(s.time * 2.2) * 2.5;
          armLAng = 12;
          armRAng = -12;
        }
      } else if (s.mode === 'chase') {
        const dist = s.starX - s.x;
        const speed = window.innerWidth < 768 ? 92 : 124;
        s.dir = dist >= 0 ? 1 : -1;
        s.x += Math.sign(dist) * Math.min(Math.abs(dist), speed * dt);
        s.gait += dt * 16;

        if (Math.abs(s.x - s.lastTrailX) > 28) {
          s.lastTrailX = s.x;
          spawnSparks(s.x + (s.dir > 0 ? 14 : catW - 14), 56, 1, false);
        }

        const swing = Math.sin(s.gait);
        const hop = Math.abs(swing);
        targetStepY = -hop * 7.2;
        targetRot = 8;
        targetSx = 0.94 + (1 - hop) * 0.1;
        targetSy = 1.08 - (1 - hop) * 0.1;
        pawLx = swing * 9;
        pawLy = -hop * 4.5;
        pawRx = -swing * 9;
        pawRy = -hop * 4.5;
        armLAng = -swing * 46 - 10;
        armRAng = swing * 46 - 10;

        if (Math.abs(s.starX - s.x) < 42) {
          s.mode = 'pounce';
          s.emotion = 'happy';
          s.hopStart = now;
          s.hopDur = 0.46;
          s.hopFromX = s.x;
          s.hopFromY = 0;
          s.hopToX = s.starX;
          s.hopPeakY = s.starY - 12;
          s.hopCatch = true;
          syncUi(s.emotion, s.mode);
        }
      } else if (s.mode === 'crouch') {
        targetSx = 1.16;
        targetSy = 0.8;
        targetStepY = 5;
        targetHeadTilt = -6;
        targetEarFlat = 12;
        armLAng = -25;
        armRAng = 25;

        if (now > s.until) {
          const targetX = Math.min(Math.max(16, s.x), maxTrackX - 16);
          const dist = Math.hypot(targetX - s.x, s.y);
          s.mode = 'hop';
          s.emotion = 'happy';
          s.hopStart = now;
          s.hopDur = Math.min(0.64, Math.max(0.44, dist / 430));
          s.hopFromX = s.x;
          s.hopFromY = s.y;
          s.hopToX = targetX;
          s.hopPeakY = Math.min(s.y, 0) - Math.min(96, Math.max(56, dist * 0.36));
          s.hopCatch = false;
          s.dir = targetX >= s.x ? 1 : -1;
          syncUi(s.emotion, s.mode);
        }
      } else if (s.mode === 'hop' || s.mode === 'pounce') {
        const rawT = Math.min(1, (now - s.hopStart) / (s.hopDur * 1000));
        const inv = 1 - rawT;
        const midX = (s.hopFromX + s.hopToX) * 0.5;
        s.x = inv * inv * s.hopFromX + 2 * inv * rawT * midX + rawT * rawT * s.hopToX;
        s.y = inv * inv * s.hopFromY + 2 * inv * rawT * s.hopPeakY + rawT * rawT * 0;

        if (rawT < 0.35) {
          targetSx = 0.88;
          targetSy = 1.15;
          targetRot = -11;
          armLAng = -75;
          armRAng = -95;
          pawLx = -6; pawLy = 4;
          pawRx = 5; pawRy = -3;
        } else if (rawT < 0.7) {
          targetSx = 1.04;
          targetSy = 0.96;
          targetRot = 0;
          armLAng = s.mode === 'pounce' ? -115 : -65;
          armRAng = s.mode === 'pounce' ? -130 : -75;
          pawLx = -4; pawLy = -1;
          pawRx = 5; pawRy = -2;
        } else {
          targetSx = 0.92;
          targetSy = 1.1;
          targetRot = 9;
          armLAng = -35;
          armRAng = -45;
          pawLx = -2; pawLy = 3;
          pawRx = 6; pawRy = 4;
        }

        if (s.hopCatch && rawT >= 0.46) {
          s.hopCatch = false;
          setStarTarget(null);
          spawnSparks(s.hopToX + catW * 0.5, s.starY + 32, 6, true);
          showBubble('catch', 1200);
        }

        if (rawT >= 1) {
          const wasPounce = s.mode === 'pounce';
          s.x = s.hopToX;
          s.y = 0;
          s.sx = 1.18;
          s.sy = 0.82;
          s.rot = 0;
          s.mode = 'walk';
          s.emotion = 'happy';
          s.until = now + (wasPounce ? 850 : 750);
          s.starCooldown = 8 + Math.random() * 5;
          if (!wasPounce) {
            spawnSparks(s.x + catW * 0.5, 58, 5, true);
            showBubble('happy', 1100);
          }
          syncUi(s.emotion, s.mode);
        }
      } else if (s.mode === 'grab') {
        // tangan kiri (+) & tangan kanan (-) terangkat ke atas panik
        const panicA = Math.sin(s.time * 22);
        const panicB = Math.sin(s.time * 17.3 + 1.1);
        targetSx = 0.93;
        targetSy = 1.09;
        targetRot = panicB * 4.5 + Math.max(-14, Math.min(14, s.vx * 0.018 * s.dir));
        targetHeadTilt = panicA * 3.5;
        targetEarFlat = 20;
        armLAng = 108 + panicA * 26;
        armRAng = -108 + panicB * 26;
        pawLx = panicA * 4; pawLy = 4 + panicB * 2.2;
        pawRx = -panicB * 4; pawRy = 4 - panicA * 2.2;
      } else if (s.mode === 'thrown') {
        const gravity = 1520;
        const floorY = window.innerWidth < 768 ? 145 : 190;
        const padX = Math.min(130, window.innerWidth * 0.2);
        const minX = -padX;
        const maxX = maxTrackX + padX;

        s.vy += gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= Math.pow(0.99, dt * 60);

        const vyNorm = Math.max(-1, Math.min(1, s.vy / 650));
        const panicA = Math.sin(s.time * 25);
        const panicB = Math.cos(s.time * 19.5);
        targetRot = vyNorm * 16 + panicB * 3;
        targetSx = 0.93;
        targetSy = 1.08;
        targetHeadTilt = panicA * 4;
        targetEarFlat = 22;
        armLAng = 118 + panicA * 28;
        armRAng = -118 + panicB * 28;
        pawLx = panicA * 4.5; pawLy = 3 + panicB * 2.5;
        pawRx = -panicA * 4.5; pawRy = 3 - panicB * 2.5;

        if (s.x < minX) {
          s.x = minX;
          s.vx = Math.abs(s.vx) * 0.55;
          s.dir = 1;
          s.sx = 0.84;
          s.sy = 1.16;
        } else if (s.x > maxX) {
          s.x = maxX;
          s.vx = -Math.abs(s.vx) * 0.55;
          s.dir = -1;
          s.sx = 0.84;
          s.sy = 1.16;
        }

        if (s.y < -130) {
          s.y = -130;
          s.vy = Math.abs(s.vy) * 0.45;
        }

        if (s.y >= floorY) {
          s.y = floorY;
          const impact = Math.abs(s.vy);
          if (impact > 200) {
            s.vy = -impact * 0.4;
            s.vx *= 0.7;
            s.sx = 1.2;
            s.sy = 0.8;
            spawnSparks(s.x + catW * 0.5, s.y + 56, 4, false);
            if (impact > 520) {
              s.emotion = 'dizzy';
              syncUi(s.emotion, s.mode);
              showBubble('dizzy', 1500);
            }
          } else {
            s.vy = 0;
            s.vx = 0;
            s.sx = 1.18;
            s.sy = 0.82;
            s.mode = 'landed';
            s.until = now + 850;
            if (s.emotion === 'flying' || s.emotion === 'grabbed') {
              s.emotion = 'dizzy';
              showBubble('dizzy', 1300);
            }
            syncUi(s.emotion, s.mode);
          }
        }
      } else if (s.mode === 'landed') {
        armLAng = 16;
        armRAng = -16;
        if (now > s.until) {
          if (Math.abs(s.y) < 10 && s.x >= 0 && s.x <= maxTrackX) {
            s.y = 0;
            s.mode = 'walk';
            s.emotion = 'happy';
            s.until = now + 700;
            syncUi(s.emotion, s.mode);
          } else {
            const targetX = Math.min(Math.max(16, s.x), maxTrackX - 16);
            s.dir = targetX >= s.x ? 1 : -1;
            s.mode = 'crouch';
            s.emotion = 'walk';
            s.until = now + 240;
            syncUi(s.emotion, s.mode);
          }
        }
      }

      // smoothing 60fps
      const k = 1 - Math.exp(-15 * dt);
      s.rot = lerp(s.rot, targetRot, k);
      s.sx = lerp(s.sx, targetSx, k);
      s.sy = lerp(s.sy, targetSy, k);
      s.stepY = lerp(s.stepY, targetStepY, k);
      s.headTilt = lerp(s.headTilt, targetHeadTilt, k);
      s.earFlat = lerp(s.earFlat, targetEarFlat, k);

      // fisika ekor lentur 3 segmen (selalu menjulur ke luar kiri biar tidak ketutup badan)
      const isPanic = s.mode === 'grab' || s.mode === 'thrown' || s.emotion === 'angry';
      const tailFreq = isPanic ? 13 : s.mode === 'pet' ? 5 : 3.2;
      const tailAmp = isPanic ? 0.36 : s.mode === 'pet' ? 0.32 : 0.22;
      const baseWave = Math.sin(s.time * tailFreq) * tailAmp + Math.max(-0.35, Math.min(0.35, s.vy * 0.0007));
      s.tailA1 = lerp(s.tailA1, baseWave, 1 - Math.exp(-11 * dt));
      s.tailA2 = lerp(s.tailA2, s.tailA1 * 1.2 + Math.sin(s.time * tailFreq - 1.0) * tailAmp * 0.7, 1 - Math.exp(-9 * dt));
      s.tailA3 = lerp(s.tailA3, s.tailA2 * 1.15 + Math.sin(s.time * tailFreq - 2.0) * tailAmp * 0.9, 1 - Math.exp(-8 * dt));

      const sideNow = uiCache.current.side;
      if (tailRef.current) {
        const x0 = sideNow ? 36 : 33;
        const y0 = 74;
        const seg = 13;
        // mulai ke kiri-bawah (-3.0 rad) lalu melengkung ke kiri-atas biar selalu terlihat jelas di luar badan
        const a1 = -2.95 + s.tailA1;
        const x1 = x0 + Math.cos(a1) * seg;
        const y1 = y0 + Math.sin(a1) * seg;
        const a2 = -2.25 + s.tailA2;
        const x2 = x1 + Math.cos(a2) * seg;
        const y2 = y1 + Math.sin(a2) * seg;
        const a3 = -1.75 + s.tailA3;
        const x3 = x2 + Math.cos(a3) * (seg * 0.95);
        const y3 = y2 + Math.sin(a3) * (seg * 0.95);
        tailRef.current.setAttribute(
          'd',
          `M ${x0} ${y0} C ${x1.toFixed(1)} ${y1.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}, ${x3.toFixed(1)} ${y3.toFixed(1)}`
        );
      }

      if (posRef.current) {
        posRef.current.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      }
      if (animRef.current) {
        animRef.current.style.transform = `translateY(${s.stepY.toFixed(2)}px) scaleX(${s.dir}) rotate(${s.rot.toFixed(2)}deg) scale(${s.sx.toFixed(3)}, ${s.sy.toFixed(3)})`;
      }
      if (headRef.current) {
        headRef.current.setAttribute('transform', `rotate(${s.headTilt.toFixed(1)}, 54, 42)`);
      }
      if (earLRef.current) {
        earLRef.current.setAttribute('transform', `rotate(${(-s.earFlat).toFixed(1)}, 36, 25)`);
      }
      if (earRRef.current) {
        earRRef.current.setAttribute('transform', `rotate(${s.earFlat.toFixed(1)}, 70, 25)`);
      }
      if (armLRef.current) {
        const px = sideNow ? 56 : 35;
        armLRef.current.setAttribute('transform', `rotate(${armLAng.toFixed(1)}, ${px}, 62)`);
      }
      if (armRRef.current) {
        const px = sideNow ? 52 : 71;
        armRRef.current.setAttribute('transform', `rotate(${armRAng.toFixed(1)}, ${px}, 62)`);
      }
      if (pawLRef.current) {
        pawLRef.current.setAttribute('transform', `translate(${pawLx.toFixed(1)}, ${pawLy.toFixed(1)})`);
      }
      if (pawRRef.current) {
        pawRRef.current.setAttribute('transform', `translate(${pawRx.toFixed(1)}, ${pawRy.toFixed(1)})`);
      }
      if (shadowRef.current) {
        const air = s.mode === 'grab' || s.mode === 'thrown' || s.mode === 'hop' || s.mode === 'pounce';
        const airScale = air ? Math.max(0.45, 1 - Math.abs(s.y) / 180) : 1;
        shadowRef.current.style.opacity = air ? (0.12 * airScale).toFixed(2) : '0.24';
        shadowRef.current.style.transform = `scaleX(${airScale.toFixed(2)})`;
      }

  };

  useEffect(() => {
    let rafId;
    const step = (now) => {
      tickRef.current?.(now);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(bubbleTimer.current);
    };
  }, []);

  // deteksi usap-usap kursor (langsung balik hadap layar)
  const handleHoverRub = (e) => {
    const s = sRef.current;
    if (s.mode === 'grab' || s.mode === 'thrown' || s.mode === 'hop' || s.mode === 'pounce') return;

    const now = performance.now();
    if (s.rubLastX === null || now - s.rubLastT > 550) {
      s.rubLastX = e.clientX;
      s.rubCount = 0;
      s.rubDir = 0;
      s.rubLastT = now;
      return;
    }

    const dx = e.clientX - s.rubLastX;
    if (Math.abs(dx) > 7) {
      const curDir = dx > 0 ? 1 : -1;
      s.rubLean = curDir * s.dir;
      if (s.rubDir !== 0 && curDir !== s.rubDir) {
        s.rubCount += 1;
        if (s.rubCount >= 2) {
          setStarTarget(null);
          const wasPet = s.mode === 'pet';
          s.mode = 'pet';
          s.emotion = 'pet';
          s.until = now + 950;
          syncUi('pet', 'pet');
          if (!wasPet || s.rubCount % 3 === 0) {
            showBubble('pet', 1300);
            spawnSparks(s.x + 42, s.y + 16, 3, true, true);
          }
        }
      }
      s.rubDir = curDir;
      s.rubLastX = e.clientX;
      s.rubLastT = now;
    }
  };

  const handleHoverLeave = () => {
    sRef.current.rubLastX = null;
    sRef.current.rubCount = 0;
  };

  // mulai grab (balik hadap layar)
  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = sRef.current;
    setStarTarget(null);
    s.mode = 'grab';
    s.emotion = 'grabbed';
    s.moved = false;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.originX = s.x;
    s.originY = s.y;
    s.prevX = e.clientX;
    s.prevY = e.clientY;
    s.prevT = performance.now();
    s.vx = 0;
    s.vy = 0;
    s.shakeCount = 0;
    s.lastShakeDir = 0;
    syncUi(s.emotion, s.mode);
    showBubble('grabbed', 1200);
  };

  // geser
  const handlePointerMove = (e) => {
    const s = sRef.current;
    if (s.mode !== 'grab') {
      handleHoverRub(e);
      return;
    }

    const now = performance.now();
    const dt = Math.max(0.008, (now - s.prevT) / 1000);
    const stepX = e.clientX - s.prevX;
    const stepY = e.clientY - s.prevY;

    s.vx = s.vx * 0.55 + (stepX / dt) * 0.45;
    s.vy = s.vy * 0.55 + (stepY / dt) * 0.45;
    s.prevX = e.clientX;
    s.prevY = e.clientY;
    s.prevT = now;

    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (Math.hypot(dx, dy) > 6) s.moved = true;

    if (Math.abs(stepX) > 6) {
      const curDir = stepX > 0 ? 1 : -1;
      if (s.lastShakeDir !== 0 && curDir !== s.lastShakeDir) {
        s.shakeCount += 1;
        if (s.shakeCount >= 4) {
          s.emotion = 'dizzy';
          syncUi(s.emotion, s.mode);
          showBubble('dizzy', 1500);
        }
      }
      s.lastShakeDir = curDir;
      s.dir = curDir;
    }

    const track = trackRef.current;
    const maxW = track ? Math.max(80, track.clientWidth - 78) : 260;
    const padX = Math.min(120, window.innerWidth * 0.18);
    s.x = Math.min(Math.max(-padX, s.originX + dx), maxW + padX);
    s.y = Math.min(Math.max(-120, s.originY + dy), 185);
  };

  // lepas / lempar
  const handlePointerUp = (e) => {
    const s = sRef.current;
    if (s.mode !== 'grab') return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const now = performance.now();
    const speed = Math.hypot(s.vx, s.vy);

    if (!s.moved) {
      s.tapCount = now - s.lastTap < 900 ? s.tapCount + 1 : 1;
      s.lastTap = now;
      s.sx = 1.15;
      s.sy = 0.85;

      if (s.tapCount >= 5) {
        s.mode = 'walk';
        s.emotion = 'angry';
        s.until = now + 1400;
        showBubble('angry', 1300);
        s.tapCount = 0;
      } else {
        s.mode = 'pet';
        s.emotion = s.tapCount >= 2 ? 'love' : 'pet';
        s.until = now + 1400;
        showBubble(s.tapCount >= 2 ? 'love' : 'pet', 1300);
        spawnSparks(s.x + 42, s.y + 18, 4, true, true);
      }
      syncUi(s.emotion, s.mode);
      return;
    }

    if (speed > 240 || Math.abs(s.y) > 22) {
      s.vx = Math.max(-1000, Math.min(1000, s.vx));
      s.vy = Math.max(-950, Math.min(850, s.vy));
      s.mode = 'thrown';
      s.emotion = speed > 360 ? 'flying' : 'grabbed';
      if (speed > 360) showBubble('flying', 1200);
      syncUi(s.emotion, s.mode);
    } else {
      s.mode = 'landed';
      s.sx = 1.16;
      s.sy = 0.84;
      s.until = now + 800;
      s.emotion = s.shakeCount >= 4 ? 'dizzy' : 'happy';
      syncUi(s.emotion, s.mode);
      showBubble(s.emotion, 1200);
    }
  };

  return (
    <div
      ref={trackRef}
      className="relative w-full h-16 sm:h-20 md:h-24 overflow-visible select-none pointer-events-none"
    >
      <style>{`
        @keyframes ac-blink {
          0%, 91%, 100% { transform: scaleY(1); }
          95%           { transform: scaleY(0.08); }
        }
        @keyframes ac-pupil-shake {
          0%, 100% { transform: translate(0px, 0px); }
          25%      { transform: translate(-1px, 0.8px); }
          50%      { transform: translate(1px, -0.8px); }
          75%      { transform: translate(-0.8px, -0.6px); }
        }
        @keyframes ac-sweat {
          0%   { transform: translateY(0px); opacity: 0.95; }
          100% { transform: translateY(7px); opacity: 0; }
        }
        @keyframes ac-dizzy-spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes ac-pop {
          0%   { opacity: 0; transform: translate(-50%, 5px) scale(0.8); }
          100% { opacity: 1; transform: translate(-50%, 0px) scale(1); }
        }
        @keyframes ac-star-float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px) scale(1) rotate(0deg); }
          50%      { transform: translate(-50%, -50%) translateY(-6px) scale(1.18) rotate(18deg); }
        }
        @keyframes ac-spark-fade {
          0%   { opacity: 0.95; transform: translate(-50%, -50%) scale(0.6); }
          100% { opacity: 0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.25); }
        }
        .ac-blink { transform-origin: center; transform-box: fill-box; animation: ac-blink 3.8s ease-in-out infinite; }
        .ac-panic-pupil { animation: ac-pupil-shake 0.14s linear infinite; }
        .ac-sweat { animation: ac-sweat 0.65s ease-in infinite; }
        .ac-dizzy-l { transform-origin: 42px 42px; animation: ac-dizzy-spin 1.1s linear infinite; }
        .ac-dizzy-r { transform-origin: 68px 42px; animation: ac-dizzy-spin 1.1s linear infinite reverse; }
        .ac-pop { animation: ac-pop 0.18s ease-out forwards; }
        .ac-star { animation: ac-star-float 1.1s ease-in-out infinite; }
        .ac-spark { animation: ac-spark-fade 0.58s ease-out forwards; }
      `}</style>

      {/* bintang emas target */}
      {starTarget && (
        <div
          className="ac-star absolute z-20 pointer-events-none text-amber-400 text-lg md:text-xl drop-shadow-[0_0_8px_rgba(245,158,11,0.85)]"
          style={{ left: starTarget.x, top: starTarget.y }}
        >
          ✦
        </div>
      )}

      {/* jejak & percikan */}
      {sparks.map((sp) => (
        <span
          key={sp.id}
          className={`ac-spark absolute z-20 pointer-events-none ${sp.heart ? 'text-amber-400 text-sm' : sp.big ? 'text-amber-400 text-sm' : 'text-amber-400 text-[10px]'}`}
          style={{
            left: sp.x,
            top: sp.y,
            '--dx': `${sp.dx}px`,
            '--dy': `${sp.dy}px`,
          }}
        >
          {sp.heart ? '♡' : '✦'}
        </span>
      ))}

      {/* kucing anime */}
      <div
        ref={posRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handleHoverLeave}
        onDragStart={(e) => e.preventDefault()}
        title="Usap-usap untuk elus, tarik & lempar!"
        style={{
          transform: 'translate3d(34px, 0px, 0)',
          touchAction: 'none',
          willChange: 'transform',
        }}
        className={`absolute bottom-0 left-0 pointer-events-auto select-none z-30 ${
          ui.mode === 'grab' ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* balon teks */}
        {bubble && (
          <div className="ac-pop absolute -top-8 left-1/2 bg-black text-amber-400 text-[10px] md:text-[11px] font-mono font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-md border border-amber-400/40 pointer-events-none z-40">
            {bubble}
          </div>
        )}

        {/* tanda tanya saat bingung */}
        {ui.emotion === 'confused' && (
          <span className="ac-pop absolute -top-2 -right-2 text-amber-500 font-mono font-black text-base md:text-lg pointer-events-none select-none z-30">
            ?
          </span>
        )}

        <div
          ref={animRef}
          style={{ transformOrigin: 'center 90%', willChange: 'transform' }}
        >
          <svg
            viewBox="0 0 100 92"
            className="w-16 h-15 sm:w-20 sm:h-18 md:w-24 md:h-[5.4rem] overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* bayangan lantai */}
            <ellipse
              ref={shadowRef}
              cx="53"
              cy="87"
              rx="23"
              ry="3.6"
              fill="rgba(0,0,0,0.22)"
              style={{ transformOrigin: '53px 87px' }}
            />

            {/* ekor lentur 3 segmen */}
            <path
              ref={tailRef}
              d="M 35 73 C 20 71, 11 58, 17 46"
              stroke="#141418"
              strokeWidth="7.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* === MODE HADAP SAMPING (saat jalan / lari / lompat) === */}
            {ui.side ? (
              <g>
                {/* tangan jauh (di belakang badan) */}
                <g ref={armLRef}>
                  <path
                    d="M 55 61 C 62 64, 65 70, 62 74 C 59 77, 53 74, 52 68 Z"
                    fill="#2b2b33"
                    stroke="#09090b"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                </g>

                {/* kaki jauh (di belakang badan) */}
                <g ref={pawLRef}>
                  <ellipse cx="52" cy="82" rx="7.6" ry="5.5" fill="#2b2b33" stroke="#09090b" strokeWidth="2.1" />
                </g>

                {/* badan hadap samping */}
                <path
                  d="M 35 66 C 35 55, 42 50, 54 50 C 65 50, 71 57, 70 67 C 69 78, 61 83, 51 83 C 40 83, 35 77, 35 66 Z"
                  fill="#1c1c22"
                  stroke="#09090b"
                  strokeWidth="2.4"
                />

                {/* kaki dekat (di depan badan) */}
                <g ref={pawRRef}>
                  <ellipse cx="54" cy="82.5" rx="7.8" ry="5.6" fill="#3a3a44" stroke="#09090b" strokeWidth="2.1" />
                </g>

                {/* tangan dekat (di samping badan hadap depan) */}
                <g ref={armRRef}>
                  <path
                    d="M 51 61 C 59 64, 62 71, 59 75 C 55 78, 49 75, 48 68 Z"
                    fill="#3a3a44"
                    stroke="#09090b"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                </g>

                {/* kepala hadap samping */}
                <g ref={headRef}>
                  {/* telinga jauh */}
                  <g ref={earRRef}>
                    <path
                      d="M 61 24 C 66 13, 72 7, 77 9 C 80 11, 79 20, 75 29 Z"
                      fill="#141418"
                      stroke="#09090b"
                      strokeWidth="2.3"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* siluet kepala profil samping + moncong kecil */}
                  <path
                    d="M 25 40 C 25 24, 38 16, 56 16 C 72 16, 83 25, 84 38 C 86 41, 88 44, 86 47 C 84 55, 72 62, 54 62 C 36 62, 25 54, 25 40 Z"
                    fill="#1c1c22"
                    stroke="#09090b"
                    strokeWidth="2.4"
                  />

                  {/* telinga dekat */}
                  <g ref={earLRef}>
                    <path
                      d="M 38 28 C 35 15, 39 5, 46 5 C 53 5, 60 14, 62 24 Z"
                      fill="#1c1c22"
                      stroke="#09090b"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 41 24 C 40 16, 42.5 11, 46 11 C 50 11, 54.5 16.5, 56 23 Z"
                      fill="#d4d4d8"
                    />
                  </g>

                  {/* mata profil samping */}
                  {ui.emotion === 'happy' ? (
                    <path d="M 62 42 Q 69 34 76 42" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                  ) : (
                    <g className="ac-blink">
                      <ellipse cx="69" cy="40.5" rx="7.6" ry={ui.emotion === 'excited' ? '8.8' : '7.8'} fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      {ui.emotion === 'walk' && (
                        <path d="M 61 36 Q 69 38.5 77 36 L 77 31 L 61 31 Z" fill="#1c1c22" />
                      )}
                      <g ref={pupilRef} style={{ transition: 'transform 120ms ease-out' }}>
                        <ellipse cx="71.2" cy="41.5" rx={ui.emotion === 'excited' ? '4.8' : '4.2'} ry={ui.emotion === 'excited' ? '5.6' : '4.8'} fill="#09090b" />
                        <circle cx="69.2" cy="38.8" r="2" fill="#ffffff" />
                        <circle cx="73" cy="43.8" r="0.95" fill="#ffffff" />
                      </g>
                    </g>
                  )}

                  {/* mulut samping minimalis */}
                  <path d="M 78 51.5 Q 81.8 53 84.5 50.2" stroke="#f4f4f5" strokeWidth="1.5" strokeLinecap="round" fill="none" />

                  {/* kumis samping */}
                  <g stroke="#09090b" strokeWidth="1.5" strokeLinecap="round">
                    <line x1="78" y1="47.5" x2="90" y2="45.5" />
                    <line x1="78" y1="50.5" x2="90" y2="52" />
                  </g>
                </g>
              </g>
            ) : (
              /* === MODE HADAP LAYAR (saat diusap, diangkat, lempar, pusing, senang, tidur) === */
              <g>
                {/* tangan belakang (abu gelap) */}
                <g ref={armLRef}>
                  <path
                    d="M 35 61 C 28 65, 25 71, 28 75 C 31 78, 37 75, 39 69 Z"
                    fill="#3a3a44"
                    stroke="#09090b"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                </g>

                {/* kaki kiri */}
                <g ref={pawLRef}>
                  <ellipse cx="43" cy="82" rx="7.2" ry="5.6" fill="#2e2e36" stroke="#09090b" strokeWidth="2.1" />
                </g>

                {/* badan */}
                <path
                  d="M 32 66 C 31 56, 39 50, 53 50 C 67 50, 74 56, 73 67 C 72 78, 64 83, 52 83 C 39 83, 33 78, 32 66 Z"
                  fill="#1c1c22"
                  stroke="#09090b"
                  strokeWidth="2.4"
                />

                {/* kaki kanan */}
                <g ref={pawRRef}>
                  <ellipse cx="63" cy="82" rx="7.2" ry="5.6" fill="#3a3a44" stroke="#09090b" strokeWidth="2.1" />
                </g>

                {/* tangan kanan (abu gelap) */}
                <g ref={armRRef}>
                  <path
                    d="M 70 61 C 77 65, 80 71, 77 75 C 74 78, 68 75, 66 69 Z"
                    fill="#3a3a44"
                    stroke="#09090b"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                </g>

                {/* kepala hadap layar */}
                <g ref={headRef}>
                  {/* telinga kiri */}
                  <g ref={earLRef}>
                    <path
                      d="M 28 33 C 23 19, 25 7, 32 6 C 39 5, 47 14, 51 23 Z"
                      fill="#1c1c22"
                      stroke="#09090b"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 31 28 C 29 19, 30 12.5, 33.5 12 C 37.5 11.5, 42.5 17, 45 23 Z"
                      fill="#d4d4d8"
                    />
                  </g>

                  {/* telinga kanan */}
                  <g ref={earRRef}>
                    <path
                      d="M 79 33 C 84 19, 82 7, 75 6 C 68 5, 60 14, 56 23 Z"
                      fill="#1c1c22"
                      stroke="#09090b"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 76 28 C 78 19, 77 12.5, 73.5 12 C 69.5 11.5, 64.5 17, 62 23 Z"
                      fill="#d4d4d8"
                    />
                  </g>

                  {/* bentuk kepala */}
                  <path
                    d="M 21 41 C 21 25, 35 17, 54 17 C 73 17, 86 25, 86 41 C 86 55, 73 62, 54 62 C 35 62, 21 55, 21 41 Z"
                    fill="#1c1c22"
                    stroke="#09090b"
                    strokeWidth="2.4"
                  />

                  {/* ekspresi mata */}
                  {(ui.emotion === 'happy' || ui.emotion === 'pet') && (
                    <g stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" fill="none">
                      <path d="M 35 43 Q 42 35 49 43" />
                      <path d="M 61 43 Q 68 35 75 43" />
                    </g>
                  )}

                  {ui.emotion === 'love' && (
                    <g fill="#fbbf24">
                      <path d="M 42 48.5 C 35.5 43.5, 35.5 37, 39.6 37 C 41 37, 42 38.6, 42 38.6 C 42 38.6, 43 37, 44.4 37 C 48.5 37, 48.5 43.5, 42 48.5 Z" />
                      <path d="M 68 48.5 C 61.5 43.5, 61.5 37, 65.6 37 C 67 37, 68 38.6, 68 38.6 C 68 38.6, 69 37, 70.4 37 C 74.5 37, 74.5 43.5, 68 48.5 Z" />
                    </g>
                  )}

                  {ui.emotion === 'sleepy' && (
                    <g stroke="#fbbf24" strokeWidth="2.8" strokeLinecap="round" fill="none">
                      <path d="M 35 44 Q 42 48 49 44" />
                      <path d="M 61 44 Q 68 48 75 44" />
                    </g>
                  )}

                  {(ui.emotion === 'flying' || ui.emotion === 'grabbed') && (
                    <g>
                      <circle cx="42" cy="42" r="8.6" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      <circle cx="68" cy="42" r="8.6" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      <g className="ac-panic-pupil">
                        <circle cx="42.5" cy="42.5" r={ui.emotion === 'flying' ? '2.4' : '3.2'} fill="#09090b" />
                        <circle cx="68.5" cy="42.5" r={ui.emotion === 'flying' ? '2.4' : '3.2'} fill="#09090b" />
                        <circle cx="39.5" cy="39" r="2" fill="#ffffff" />
                        <circle cx="65.5" cy="39" r="2" fill="#ffffff" />
                      </g>
                      <path d="M 34 32 Q 40 33 45 29" stroke="#d4d4d8" strokeWidth="1.7" strokeLinecap="round" fill="none" />
                      <path d="M 76 32 Q 70 33 65 29" stroke="#d4d4d8" strokeWidth="1.7" strokeLinecap="round" fill="none" />
                      <path className="ac-sweat" d="M 27 32 Q 24.5 36.5 27 39 Q 29.5 36.5 27 32 Z" fill="#38bdf8" />
                    </g>
                  )}

                  {ui.emotion === 'dizzy' && (
                    <g>
                      <circle cx="42" cy="42" r="8.2" fill="#fef3c7" stroke="#09090b" strokeWidth="1.5" />
                      <circle cx="68" cy="42" r="8.2" fill="#fef3c7" stroke="#09090b" strokeWidth="1.5" />
                      <g className="ac-dizzy-l" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" fill="none">
                        <path d="M 42 42 C 42 40.5, 44 40.5, 44 42 C 44 44.5, 40 45, 39.5 42 C 39 38.5, 44.5 37.2, 46.5 40.5 C 48 43.2, 45.8 47.5, 41.5 47.2" />
                      </g>
                      <g className="ac-dizzy-r" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" fill="none">
                        <path d="M 68 42 C 68 40.5, 70 40.5, 70 42 C 70 44.5, 66 45, 65.5 42 C 65 38.5, 70.5 37.2, 72.5 40.5 C 74 43.2, 71.8 47.5, 67.5 47.2" />
                      </g>
                    </g>
                  )}

                  {ui.emotion === 'angry' && (
                    <g>
                      <path d="M 33 38 L 50 42 C 49 48, 36 49, 33 38 Z" fill="#fbbf24" stroke="#09090b" strokeWidth="1.4" />
                      <path d="M 77 38 L 60 42 C 61 48, 74 49, 77 38 Z" fill="#fbbf24" stroke="#09090b" strokeWidth="1.4" />
                      <circle cx="43" cy="43" r="2.8" fill="#09090b" />
                      <circle cx="67" cy="43" r="2.8" fill="#09090b" />
                    </g>
                  )}

                  {/* mata bingung liat ke kita (satu gede, satu agak nyipit + tanda ?) */}
                  {ui.emotion === 'confused' && (
                    <g>
                      <ellipse cx="42" cy="42" rx="8.4" ry="8.4" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      <ellipse cx="68" cy="42.5" rx="7.6" ry="6.2" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      <g ref={pupilRef} style={{ transition: 'transform 120ms ease-out' }}>
                        <circle cx="42.5" cy="42" r="4.4" fill="#09090b" />
                        <circle cx="67.8" cy="42.5" r="3.8" fill="#09090b" />
                        <circle cx="40.3" cy="39.5" r="2" fill="#ffffff" />
                        <circle cx="66" cy="40.5" r="1.7" fill="#ffffff" />
                      </g>
                      <path d="M 62 33 Q 68 31 74 34" stroke="#d4d4d8" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                    </g>
                  )}

                  {/* mata ramah nanya liat ke kita */}
                  {ui.emotion === 'ask' && (
                    <g className="ac-blink">
                      <ellipse cx="42" cy="42" rx="8.4" ry="8.6" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      <ellipse cx="68" cy="42" rx="8.4" ry="8.6" fill="#fbbf24" stroke="#09090b" strokeWidth="1.5" />
                      <g ref={pupilRef} style={{ transition: 'transform 120ms ease-out' }}>
                        <ellipse cx="42.5" cy="42.2" rx="4.8" ry="5.2" fill="#09090b" />
                        <ellipse cx="68.5" cy="42.2" rx="4.8" ry="5.2" fill="#09090b" />
                        <circle cx="40" cy="39.5" r="2.2" fill="#ffffff" />
                        <circle cx="66" cy="39.5" r="2.2" fill="#ffffff" />
                        <circle cx="44.8" cy="44.8" r="1" fill="#ffffff" />
                        <circle cx="70.8" cy="44.8" r="1" fill="#ffffff" />
                      </g>
                    </g>
                  )}

                  {/* mulut minimalis imut */}
                  {ui.emotion === 'angry' ? (
                    <g>
                      <path d="M 48.5 51.5 Q 55 48.5 61.5 51.5 Q 59.5 57.5 55 57.5 Q 50.5 57.5 48.5 51.5 Z" fill="#e11d48" stroke="#09090b" strokeWidth="1.3" />
                      <polygon points="50.5,51.2 52.8,51.2 51.7,54" fill="#ffffff" />
                      <polygon points="57.2,51.2 59.5,51.2 58.3,54" fill="#ffffff" />
                    </g>
                  ) : ui.emotion === 'grabbed' || ui.emotion === 'flying' ? (
                    <path
                      d="M 51 54.5 C 51 50.8, 59 50.8, 59 54.5 C 59 56.5, 51 56.5, 51 54.5 Z"
                      fill="#f43f5e"
                      stroke="#09090b"
                      strokeWidth="1.3"
                    />
                  ) : ui.emotion === 'confused' ? (
                    <circle cx="55" cy="53" r="2.1" fill="#f4f4f5" />
                  ) : ui.emotion === 'pet' || ui.emotion === 'happy' || ui.emotion === 'love' || ui.emotion === 'ask' ? (
                    <g>
                      <path d="M 51 51.5 Q 53 54 55 51.8 Q 57 54 59 51.5" stroke="#f4f4f5" strokeWidth="1.7" strokeLinecap="round" fill="none" />
                      <path d="M 53.2 53.2 Q 55 56.2 56.8 53.2 Z" fill="#fb7185" />
                    </g>
                  ) : (
                    <path
                      d="M 51.8 51.8 Q 53.4 53.6 55 51.8 Q 56.6 53.6 58.2 51.8"
                      stroke="#f4f4f5"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}

                  {/* kumis */}
                  <g stroke="#09090b" strokeWidth="1.5" strokeLinecap="round">
                    <line x1="84" y1="45" x2="93" y2="43.5" />
                    <line x1="84" y1="49" x2="93" y2="50.5" />
                    <line x1="23" y1="45" x2="14" y2="43.5" />
                    <line x1="23" y1="49" x2="14" y2="50.5" />
                  </g>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
