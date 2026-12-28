import React, { useEffect, useRef, useState } from 'react';

const MAX_FISH = 14;
const VIEWBOX_W = 520;
const VIEWBOX_H = 440;

// 2.5D Basket geometry in SVG coordinate space (shallow harvest basket)
const BASKET_TOP_Y = 342;
const BASKET_RIM_RX = 116;
const BASKET_RIM_RY = 16;
const BASKET_BOTTOM_Y = 404;
const BASKET_CENTER_X = 260;
const BASKET_TOP_HALF_W = 110;
const BASKET_BOTTOM_HALF_W = 82;

const FISH_VARIANTS = [
  { color: '#315D50', opacity: 0.96, scale: 0.94, flip: false },
  { color: '#54796B', opacity: 0.92, scale: 0.88, flip: true },
  { color: '#315D50', opacity: 0.9, scale: 1.0, flip: false },
  { color: '#54796B', opacity: 0.95, scale: 0.84, flip: true },
  { color: '#315D50', opacity: 0.94, scale: 0.92, flip: true },
  { color: '#54796B', opacity: 0.88, scale: 0.96, flip: false },
];

const STATIC_REDUCED_MOTION_FISH = [
  { x: 215, y: 386, angle: -38, scale: 0.92, flip: false, color: '#315D50', opacity: 0.94 },
  { x: 260, y: 388, angle: 12, scale: 0.94, flip: true, color: '#54796B', opacity: 0.92 },
  { x: 302, y: 384, angle: 40, scale: 0.9, flip: true, color: '#315D50', opacity: 0.94 },
  { x: 202, y: 362, angle: -46, scale: 0.88, flip: false, color: '#54796B', opacity: 0.9 },
  { x: 245, y: 364, angle: -18, scale: 0.96, flip: false, color: '#315D50', opacity: 0.96 },
  { x: 284, y: 362, angle: 24, scale: 0.92, flip: true, color: '#54796B', opacity: 0.92 },
  { x: 318, y: 360, angle: 44, scale: 0.86, flip: true, color: '#315D50', opacity: 0.9 },
  { x: 228, y: 342, angle: -24, scale: 0.94, flip: false, color: '#54796B', opacity: 0.94 },
  { x: 288, y: 342, angle: 26, scale: 0.92, flip: true, color: '#315D50', opacity: 0.95 },
];

function getBasketHalfWidthAtY(y) {
  const t = Math.max(0, Math.min(1, (y - BASKET_TOP_Y) / (BASKET_BOTTOM_Y - BASKET_TOP_Y)));
  return BASKET_TOP_HALF_W + (BASKET_BOTTOM_HALF_W - BASKET_TOP_HALF_W) * t;
}

const CatfishSilhouette = ({ color, opacity }) => (
  <g fill={color} fillOpacity={opacity}>
    <path
      d="M -21 15 C -28 13, -31 18, -29 24"
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M -21 20 C -24 24, -23 28, -20 31"
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M -16 23 C -17 29, -14 34, -10 37"
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path d="M -14 3 C -16 -4, -12 -6, -9 -1 C -10 2, -12 3, -14 3 Z" />
    <path d="M -4 14 C 2 19, 8 19, 7 14 C 5 11, 0 11, -4 14 Z" />
    <path
      d="
        M -21 21
        C -25 15, -21 6, -13 1
        C -5 -4, 4 -5, 11 -11
        C 16 -15, 16 -22, 12 -27
        C 8 -30, 5 -30, 6 -33
        C 7 -36, 12 -35, 15 -33
        C 16 -36, 20 -38, 22 -35
        C 24 -32, 22 -27, 21 -24
        C 24 -15, 21 -4, 13 5
        C 5 13, -4 17, -11 21
        C -16 24, -19 24, -21 21
        Z
      "
    />
  </g>
);

export const FallingCatfishAnimation = ({ className = '' }) => {
  const containerRef = useRef(null);
  const svgRef = useRef(null);
  const fishGroupRefs = useRef([]);
  const overlayFishRefs = useRef([]);
  const stackGroupRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const bodiesRef = useRef([]);
  const draggedIdxRef = useRef(null);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const lastPointerRef = useRef({ x: 0, y: 0, time: 0 });
  const throwVelRef = useRef({ vx: 0, vy: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const getSvgCoords = (clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    const transformed = pt.matrixTransform(ctm.inverse());
    return { x: transformed.x, y: transformed.y };
  };

  const handleFishPointerDown = (idx, e) => {
    const b = bodiesRef.current[idx];
    if (!b || !b.active || b.state === 'popping') return;

    e.preventDefault();
    e.stopPropagation();

    const pos = getSvgCoords(e.clientX, e.clientY);
    draggedIdxRef.current = idx;
    b.state = 'grabbed';
    b.settled = false;
    b.vx = 0;
    b.vy = 0;
    b.vAngle = 0;

    pointerOffsetRef.current = { x: b.x - pos.x, y: b.y - pos.y };
    lastPointerRef.current = { x: pos.x, y: pos.y, time: performance.now() };
    throwVelRef.current = { vx: 0, vy: 0 };
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      const idx = draggedIdxRef.current;
      if (idx === null) return;

      const b = bodiesRef.current[idx];
      if (!b) return;

      const pos = getSvgCoords(e.clientX, e.clientY);
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastPointerRef.current.time) / 1000);

      const vx = (pos.x - lastPointerRef.current.x) / dt;
      const vy = (pos.y - lastPointerRef.current.y) / dt;
      throwVelRef.current = {
        vx: Math.max(-950, Math.min(950, vx * 0.65)),
        vy: Math.max(-950, Math.min(950, vy * 0.65)),
      };

      b.x = pos.x + pointerOffsetRef.current.x;
      b.y = pos.y + pointerOffsetRef.current.y;
      b.angle = Math.max(-45, Math.min(45, throwVelRef.current.vx * 0.05));

      lastPointerRef.current = { x: pos.x, y: pos.y, time: now };
    };

    const handlePointerUp = () => {
      const idx = draggedIdxRef.current;
      if (idx === null) return;

      const b = bodiesRef.current[idx];
      if (b) {
        b.state = 'thrown';
        b.vx = throwVelRef.current.vx;
        b.vy = throwVelRef.current.vy;
        b.vAngle = throwVelRef.current.vx * 0.35 + (Math.random() - 0.5) * 40;
        b.settled = false;
      }
      draggedIdxRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();
    let spawnTimer = 0.2;
    let nextSpawnDelay = 0.65;
    let spawnedCount = 0;
    let cyclePauseTimer = 0;
    let fadeOpacity = 1;
    let phase = 'spawning';

    const bodies = Array.from({ length: MAX_FISH }, (_, idx) => {
      const variant = FISH_VARIANTS[idx % FISH_VARIANTS.length];
      return {
        active: false,
        state: 'falling', // 'falling' | 'grabbed' | 'thrown' | 'popping'
        x: BASKET_CENTER_X,
        y: -60,
        vx: 0,
        vy: 0,
        angle: 0,
        vAngle: 0,
        radius: 18 * variant.scale,
        scale: variant.scale,
        flip: variant.flip,
        swayFreq: 1.8 + (idx % 4) * 0.4,
        swayAmp: 14 + (idx % 3) * 6,
        swayPhase: idx * 1.3,
        popTimer: 0,
        popScale: 1,
        popOpacity: 1,
        settled: false,
      };
    });
    bodiesRef.current = bodies;

    const respawnFishAtTop = (b) => {
      const spread = (Math.random() - 0.5) * 116;
      b.active = true;
      b.state = 'falling';
      b.settled = false;
      b.x = BASKET_CENTER_X + spread;
      b.y = -36 - Math.random() * 20;
      b.vx = (Math.random() - 0.5) * 18;
      b.vy = 62 + Math.random() * 38;
      b.angle = (Math.random() - 0.5) * 20;
      b.vAngle = (Math.random() - 0.5) * 20;
      b.popTimer = 0;
      b.popScale = 1;
      b.popOpacity = 1;
    };

    const resetAllBodies = () => {
      for (let i = 0; i < bodies.length; i += 1) {
        if (bodies[i].state === 'grabbed' || bodies[i].state === 'popping') continue;
        bodies[i].active = false;
        bodies[i].state = 'falling';
        bodies[i].y = -60;
        bodies[i].settled = false;
        bodies[i].popTimer = 0;
        bodies[i].popScale = 1;
        bodies[i].popOpacity = 1;
        const el = fishGroupRefs.current[i];
        const ov = overlayFishRefs.current[i];
        if (el) el.setAttribute('transform', 'translate(-200, -200)');
        if (ov) ov.setAttribute('transform', 'translate(-200, -200)');
      }
      spawnedCount = 0;
      spawnTimer = 0.15;
      fadeOpacity = 1;
      if (stackGroupRef.current) {
        stackGroupRef.current.style.opacity = '1';
      }
      phase = 'spawning';
    };

    const spawnNextFish = () => {
      if (spawnedCount >= MAX_FISH) return;
      respawnFishAtTop(bodies[spawnedCount]);
      spawnedCount += 1;
      nextSpawnDelay = 0.42 + Math.random() * 0.45;
    };

    const clampToBasket = (b) => {
      const wallMargin = 20 * b.scale;
      if (b.y + b.radius > BASKET_TOP_Y - 2) {
        const halfW = Math.max(24, getBasketHalfWidthAtY(Math.max(BASKET_TOP_Y, b.y)) - wallMargin);
        const minX = BASKET_CENTER_X - halfW;
        const maxX = BASKET_CENTER_X + halfW;

        if (b.x < minX) {
          b.x = minX;
          b.vx = Math.abs(b.vx) * 0.22;
          b.vAngle += 8;
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx) * 0.22;
          b.vAngle -= 8;
        }
      }

      const floorY = BASKET_BOTTOM_Y - 16 * b.scale;
      if (b.y > floorY) {
        b.y = floorY;
        if (Math.abs(b.vy) > 20) {
          b.vy = -b.vy * 0.22;
        } else {
          b.vy = 0;
        }
        b.vx *= 0.84;
        b.vAngle *= 0.75;
      }
    };

    const stepPhysics = (dt, elapsedSec) => {
      const gravity = 285;
      const restitution = 0.22;
      const anyInteracting = bodies.some((b) => b.active && b.state !== 'falling');

      if (phase === 'spawning') {
        spawnTimer += dt;
        if (spawnTimer >= nextSpawnDelay && spawnedCount < MAX_FISH) {
          spawnTimer = 0;
          spawnNextFish();
        }
        const allSettled =
          spawnedCount === MAX_FISH &&
          !anyInteracting &&
          bodies.every((b) => !b.active || b.settled);
        if (allSettled) {
          phase = 'resting';
          cyclePauseTimer = 0;
        }
      } else if (phase === 'resting') {
        if (!anyInteracting) {
          cyclePauseTimer += dt;
          if (cyclePauseTimer >= 4.2) {
            phase = 'fading';
            cyclePauseTimer = 0;
          }
        }
      } else if (phase === 'fading') {
        if (!anyInteracting) {
          cyclePauseTimer += dt;
          fadeOpacity = Math.max(0, 1 - cyclePauseTimer / 0.9);
          if (stackGroupRef.current) {
            stackGroupRef.current.style.opacity = String(fadeOpacity);
          }
          if (fadeOpacity <= 0) {
            resetAllBodies();
          }
        }
      }

      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];
        if (!b.active) continue;

        if (b.state === 'grabbed') continue;

        if (b.state === 'thrown') {
          b.vy += gravity * 1.45 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.angle += b.vAngle * dt;
          b.vx *= 0.992;

          // Cek apakah dilempar tepat ke dalam mulut keranjang
          if (
            b.y >= BASKET_TOP_Y - 12 &&
            b.y <= BASKET_BOTTOM_Y &&
            Math.abs(b.x - BASKET_CENTER_X) <= BASKET_TOP_HALF_W
          ) {
            b.state = 'falling';
            continue;
          }

          // Jika menyentuh tanah (bawah kotak) atau keluar sisi kotak -> animasi pop lalu turun lagi dari atas
          const hitGround = b.y > VIEWBOX_H - 18;
          const outSide = b.x < 18 || b.x > VIEWBOX_W - 18;

          if (hitGround || outSide) {
            b.state = 'popping';
            b.popTimer = 0;
            b.x = Math.max(24, Math.min(VIEWBOX_W - 24, b.x));
            b.y = Math.min(VIEWBOX_H - 18, b.y);
            b.vx = 0;
            b.vy = 0;
            b.vAngle = 0;
          }
          continue;
        }

        if (b.state === 'popping') {
          // Efek pop: membesar cepat sebentar (0 - 0.1s), lalu mengecil & memudar (0.1 - 0.28s)
          b.popTimer += dt;
          if (b.popTimer < 0.1) {
            const p = b.popTimer / 0.1;
            b.popScale = 1 + p * 0.45;
            b.popOpacity = 1;
          } else if (b.popTimer < 0.28) {
            const p = (b.popTimer - 0.1) / 0.18;
            b.popScale = 1.45 * (1 - p);
            b.popOpacity = Math.max(0, 1 - p);
          } else {
            // Selesai pop -> muncul lagi jatuh dari atas
            respawnFishAtTop(b);
          }
          continue;
        }

        // State default: 'falling'
        b.vy += gravity * dt;

        if (b.y < BASKET_TOP_Y - 10) {
          const swayForce = Math.sin(elapsedSec * b.swayFreq + b.swayPhase) * b.swayAmp;
          b.vx += swayForce * dt * 1.2;
          if (b.y > 160) {
            const distFromCenter = b.x - BASKET_CENTER_X;
            if (Math.abs(distFromCenter) > 68) {
              b.vx -= Math.sign(distFromCenter) * 140 * dt;
            }
          }
          b.vx *= 0.985;
        } else {
          b.vx *= 0.94;
        }

        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.vAngle * dt;
        b.vAngle *= 0.94;

        clampToBasket(b);
      }

      // Pairwise collision hanya untuk ikan yang di state 'falling'
      for (let iter = 0; iter < 2; iter += 1) {
        for (let i = 0; i < bodies.length; i += 1) {
          const a = bodies[i];
          if (!a.active || a.state !== 'falling') continue;

          for (let j = i + 1; j < bodies.length; j += 1) {
            const b = bodies[j];
            if (!b.active || b.state !== 'falling') continue;

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const minDist = (a.radius + b.radius) * 0.78;
            const distSq = dx * dx + dy * dy;

            if (distSq > 0.0001 && distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq);
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = minDist - dist;

              a.x -= nx * overlap * 0.5;
              a.y -= ny * overlap * 0.5;
              b.x += nx * overlap * 0.5;
              b.y += ny * overlap * 0.5;

              if (iter === 0) {
                const rvx = b.vx - a.vx;
                const rvy = b.vy - a.vy;
                const velAlongNormal = rvx * nx + rvy * ny;

                if (velAlongNormal < 0) {
                  const impulse = -(1 + restitution) * velAlongNormal * 0.5;
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;

                  a.vx *= 0.9;
                  b.vx *= 0.9;
                  a.vAngle += (Math.random() - 0.5) * 6;
                  b.vAngle += (Math.random() - 0.5) * 6;
                }
              }
            }
          }
        }

        for (let i = 0; i < bodies.length; i += 1) {
          if (bodies[i].active && bodies[i].state === 'falling') {
            clampToBasket(bodies[i]);
          }
        }
      }

      // Render transform ke layer dalam atau overlay (tetap ter-clip di dalam kotak putih)
      for (let i = 0; i < bodies.length; i += 1) {
        const b = bodies[i];
        const el = fishGroupRefs.current[i];
        const ov = overlayFishRefs.current[i];
        if (!el || !ov) continue;

        if (!b.active) {
          el.setAttribute('transform', 'translate(-200, -200)');
          ov.setAttribute('transform', 'translate(-200, -200)');
          continue;
        }

        if (b.state === 'falling' && b.y > BASKET_TOP_Y + 8) {
          const speed = Math.hypot(b.vx, b.vy);
          if (speed < 15) {
            b.settled = true;
            b.vx *= 0.8;
            b.vy *= 0.8;
            b.vAngle *= 0.8;
          }
        }

        const currentScale = b.state === 'popping' ? b.scale * b.popScale : b.scale;
        const scaleX = b.flip ? -currentScale : currentScale;
        const tf = `translate(${b.x.toFixed(1)}, ${b.y.toFixed(1)}) rotate(${b.angle.toFixed(1)}) scale(${scaleX.toFixed(3)}, ${currentScale.toFixed(3)})`;

        if (b.state === 'falling') {
          el.setAttribute('transform', tf);
          ov.setAttribute('transform', 'translate(-999, -999)');
          ov.style.opacity = '1';
        } else {
          el.setAttribute('transform', 'translate(-999, -999)');
          ov.setAttribute('transform', tf);
          ov.style.opacity = b.state === 'popping' ? String(b.popOpacity) : '1';
        }
      }
    };

    const loop = (now) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.035, (now - lastTime) / 1000);
      lastTime = now;

      stepPhysics(dt, now / 1000);
      rafId = requestAnimationFrame(loop);
    };

    const resumeIfReady = () => {
      if (isVisible && !document.hidden && rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        resumeIfReady();
      },
      { threshold: 0.1 }
    );

    const handleVisibilityChange = () => {
      resumeIfReady();
    };

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-lg bg-[#F3F5F4] border border-[#D8DFDC]/60 select-none ${className}`}
      aria-label="Animasi ikan lele jatuh ke dalam keranjang bambu yang bisa ditangkap dan dilempar"
      role="img"
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        className="w-full h-auto block overflow-hidden touch-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath id="fishInteriorClip">
            <path
              d={`
                M 0 -120
                L ${VIEWBOX_W} -120
                L ${VIEWBOX_W} ${BASKET_TOP_Y}
                L ${BASKET_CENTER_X + BASKET_TOP_HALF_W} ${BASKET_TOP_Y}
                L ${BASKET_CENTER_X + BASKET_BOTTOM_HALF_W} ${BASKET_BOTTOM_Y - 2}
                Q ${BASKET_CENTER_X} ${BASKET_BOTTOM_Y + 12} ${BASKET_CENTER_X - BASKET_BOTTOM_HALF_W} ${BASKET_BOTTOM_Y - 2}
                L ${BASKET_CENTER_X - BASKET_TOP_HALF_W} ${BASKET_TOP_Y}
                L 0 ${BASKET_TOP_Y}
                Z
              `}
            />
          </clipPath>

          <linearGradient id="basketInteriorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D5A42" />
            <stop offset="45%" stopColor="#544430" />
            <stop offset="100%" stopColor="#3F3222" />
          </linearGradient>

          <clipPath id="basketFrontClip">
            <path
              d={`
                M ${BASKET_CENTER_X - BASKET_RIM_RX} ${BASKET_TOP_Y}
                A ${BASKET_RIM_RX} ${BASKET_RIM_RY} 0 0 0 ${BASKET_CENTER_X + BASKET_RIM_RX} ${BASKET_TOP_Y}
                L ${BASKET_CENTER_X + BASKET_BOTTOM_HALF_W + 2} ${BASKET_BOTTOM_Y}
                Q ${BASKET_CENTER_X} ${BASKET_BOTTOM_Y + 16} ${BASKET_CENTER_X - BASKET_BOTTOM_HALF_W - 2} ${BASKET_BOTTOM_Y}
                Z
              `}
            />
          </clipPath>
        </defs>

        {/* LAYER 1: Minimalist Pond Backdrop & Decorations */}
        <g aria-hidden="true">
          <g stroke="#D8DFDC" strokeWidth="1.2" strokeLinecap="round" opacity="0.75">
            <line x1="175" y1="30" x2="175" y2="120" strokeDasharray="6 10" />
            <line x1="220" y1="55" x2="220" y2="165" strokeDasharray="4 12" />
            <line x1="265" y1="20" x2="265" y2="140" strokeDasharray="8 10" />
            <line x1="310" y1="45" x2="310" y2="155" strokeDasharray="5 11" />
            <line x1="350" y1="35" x2="350" y2="115" strokeDasharray="6 9" />
          </g>

          <g fill="none" stroke="#AFC5B9" strokeWidth="1.2" opacity="0.55">
            <circle cx="132" cy="240" r="4" />
            <circle cx="144" cy="212" r="2.5" />
            <circle cx="388" cy="255" r="4.5" />
            <circle cx="376" cy="224" r="2.5" />
            <circle cx="260" cy="195" r="3" />
          </g>

          <path
            d="M 0 385 Q 130 368 260 384 T 520 380 L 520 440 L 0 440 Z"
            fill="#C9D9D2"
            opacity="0.45"
          />
          <path
            d="M 0 404 Q 140 390 280 405 T 520 400 L 520 440 L 0 440 Z"
            fill="#AFC5B9"
            opacity="0.38"
          />

          <g fill="#AFC5B9" opacity="0.55">
            <path d="M 34 440 Q 22 390 42 355 Q 52 395 48 440 Z" />
            <path d="M 52 440 Q 58 398 78 372 Q 74 408 66 440 Z" />
            <path d="M 18 440 Q 8 408 22 384 Q 30 412 28 440 Z" />

            <path d="M 484 440 Q 496 390 476 358 Q 466 395 470 440 Z" />
            <path d="M 464 440 Q 456 400 438 376 Q 444 410 452 440 Z" />
          </g>

          <ellipse cx={BASKET_CENTER_X} cy={BASKET_BOTTOM_Y + 12} rx="98" ry="12" fill="#806C50" opacity="0.18" />
        </g>

        {/* LAYER 2 & 3: Back Oval Rim & Dark Interior Cavity */}
        <g aria-hidden="true">
          <path
            d={`
              M ${BASKET_CENTER_X - BASKET_RIM_RX + 4} ${BASKET_TOP_Y}
              A ${BASKET_RIM_RX - 4} ${BASKET_RIM_RY - 2} 0 0 1 ${BASKET_CENTER_X + BASKET_RIM_RX - 4} ${BASKET_TOP_Y}
              L ${BASKET_CENTER_X + BASKET_BOTTOM_HALF_W} ${BASKET_BOTTOM_Y}
              Q ${BASKET_CENTER_X} ${BASKET_BOTTOM_Y + 14} ${BASKET_CENTER_X - BASKET_BOTTOM_HALF_W} ${BASKET_BOTTOM_Y}
              Z
            `}
            fill="url(#basketInteriorGrad)"
          />
          <path
            d={`M ${BASKET_CENTER_X - BASKET_RIM_RX} ${BASKET_TOP_Y} A ${BASKET_RIM_RX} ${BASKET_RIM_RY} 0 0 1 ${BASKET_CENTER_X + BASKET_RIM_RX} ${BASKET_TOP_Y}`}
            fill="none"
            stroke="#806C50"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={`M ${BASKET_CENTER_X - BASKET_RIM_RX + 2} ${BASKET_TOP_Y - 1} A ${BASKET_RIM_RX - 2} ${BASKET_RIM_RY - 1} 0 0 1 ${BASKET_CENTER_X + BASKET_RIM_RX - 2} ${BASKET_TOP_Y - 1}`}
            fill="none"
            stroke="#A58B65"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* LAYER 4: Clipped Fish Physics Layer */}
        <g clipPath="url(#fishInteriorClip)">
          <g ref={stackGroupRef}>
            {reducedMotion
              ? STATIC_REDUCED_MOTION_FISH.map((fish, idx) => (
                <g
                  key={idx}
                  transform={`translate(${fish.x}, ${fish.y}) rotate(${fish.angle}) scale(${fish.flip ? -fish.scale : fish.scale}, ${fish.scale})`}
                >
                  <CatfishSilhouette color={fish.color} opacity={fish.opacity} />
                </g>
              ))
              : Array.from({ length: MAX_FISH }, (_, idx) => {
                const variant = FISH_VARIANTS[idx % FISH_VARIANTS.length];
                return (
                  <g
                    key={idx}
                    ref={(el) => {
                      fishGroupRefs.current[idx] = el;
                    }}
                    transform="translate(-200, -200)"
                    className="cursor-grab active:cursor-grabbing"
                    onPointerDown={(e) => handleFishPointerDown(idx, e)}
                  >
                    <CatfishSilhouette color={variant.color} opacity={variant.opacity} />
                  </g>
                );
              })}
          </g>
        </g>

        {/* LAYER 5: Woven Bamboo Basket Front Wall & Front Oval Rim */}
        <g aria-hidden="true">
          <path
            d={`
              M ${BASKET_CENTER_X - BASKET_RIM_RX} ${BASKET_TOP_Y}
              A ${BASKET_RIM_RX} ${BASKET_RIM_RY} 0 0 0 ${BASKET_CENTER_X + BASKET_RIM_RX} ${BASKET_TOP_Y}
              L ${BASKET_CENTER_X + BASKET_BOTTOM_HALF_W + 2} ${BASKET_BOTTOM_Y}
              Q ${BASKET_CENTER_X} ${BASKET_BOTTOM_Y + 16} ${BASKET_CENTER_X - BASKET_BOTTOM_HALF_W - 2} ${BASKET_BOTTOM_Y}
              Z
            `}
            fill="#A58B65"
          />

          <g clipPath="url(#basketFrontClip)">
            <g stroke="#806C50" strokeWidth="2" opacity="0.55" fill="none">
              <path d={`M ${BASKET_CENTER_X - 108} 368 Q ${BASKET_CENTER_X} 384 ${BASKET_CENTER_X + 108} 368`} />
              <path d={`M ${BASKET_CENTER_X - 96} 386 Q ${BASKET_CENTER_X} 402 ${BASKET_CENTER_X + 96} 386`} />
            </g>
            <g stroke="#806C50" strokeWidth="2.2" opacity="0.45" fill="none">
              <line x1="170" y1="344" x2="192" y2="410" />
              <line x1="200" y1="350" x2="214" y2="412" />
              <line x1="230" y1="354" x2="235" y2="414" />
              <line x1="260" y1="356" x2="260" y2="415" />
              <line x1="290" y1="354" x2="285" y2="414" />
              <line x1="320" y1="350" x2="306" y2="412" />
              <line x1="350" y1="344" x2="328" y2="410" />
            </g>
            <path
              d={`
                M 278 ${BASKET_TOP_Y}
                A ${BASKET_RIM_RX} ${BASKET_RIM_RY} 0 0 0 ${BASKET_CENTER_X + BASKET_RIM_RX} ${BASKET_TOP_Y}
                L ${BASKET_CENTER_X + BASKET_BOTTOM_HALF_W + 2} ${BASKET_BOTTOM_Y}
                Q 304 ${BASKET_BOTTOM_Y + 12} 278 ${BASKET_BOTTOM_Y + 10}
                Z
              `}
              fill="#806C50"
              opacity="0.22"
            />
          </g>

          <path
            d={`M ${BASKET_CENTER_X - BASKET_RIM_RX} ${BASKET_TOP_Y} A ${BASKET_RIM_RX} ${BASKET_RIM_RY} 0 0 0 ${BASKET_CENTER_X + BASKET_RIM_RX} ${BASKET_TOP_Y}`}
            fill="none"
            stroke="#806C50"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={`M ${BASKET_CENTER_X - BASKET_RIM_RX + 2} ${BASKET_TOP_Y - 1} A ${BASKET_RIM_RX - 2} ${BASKET_RIM_RY - 1} 0 0 0 ${BASKET_CENTER_X + BASKET_RIM_RX - 2} ${BASKET_TOP_Y - 1}`}
            fill="none"
            stroke="#C58B2B"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* LAYER 6: Overlay untuk ikan yang sedang dipegang / dilempar / pop (tetap ter-clip di kotak putih) */}
        {!reducedMotion && (
          <g>
            {Array.from({ length: MAX_FISH }, (_, idx) => {
              const variant = FISH_VARIANTS[idx % FISH_VARIANTS.length];
              return (
                <g
                  key={`ov-${idx}`}
                  ref={(el) => {
                    overlayFishRefs.current[idx] = el;
                  }}
                  transform="translate(-999, -999)"
                  className="cursor-grabbing"
                  onPointerDown={(e) => handleFishPointerDown(idx, e)}
                >
                  <CatfishSilhouette color={variant.color} opacity={variant.opacity} />
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
};