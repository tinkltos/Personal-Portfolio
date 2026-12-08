import { useEffect, useRef, useState } from 'react';

interface DeviceCapabilities {
  reducedMotion: boolean;
  finePointer: boolean;
  richEffects: boolean;
}

function getCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined') {
    return { reducedMotion: false, finePointer: false, richEffects: false };
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wideViewport = window.innerWidth >= 768;
  const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 8;
  const richEffects = !reducedMotion && wideViewport && cores > 4;

  return { reducedMotion, finePointer, richEffects };
}

export function Background() {
  const [caps, setCaps] = useState<DeviceCapabilities>(getCapabilities);

  const farLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const gridLayerRef = useRef<HTMLDivElement>(null);
  const glowLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const updateCaps = () => setCaps(getCapabilities());

    motionQuery.addEventListener('change', updateCaps);
    pointerQuery.addEventListener('change', updateCaps);
    window.addEventListener('resize', updateCaps, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', updateCaps);
      pointerQuery.removeEventListener('change', updateCaps);
      window.removeEventListener('resize', updateCaps);
    };
  }, []);

  useEffect(() => {
    const resetTransforms = () => {
      if (farLayerRef.current) farLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (midLayerRef.current) midLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (gridLayerRef.current) gridLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (glowLayerRef.current) glowLayerRef.current.style.opacity = '0';
    };

    if (caps.reducedMotion) {
      resetTransforms();
      return;
    }

    let rafId: number | null = null;
    let lastTime = performance.now();

    const state = {
      targetScroll: window.scrollY,
      currentScroll: window.scrollY,
      targetNormX: 0,
      targetNormY: 0,
      currentNormX: 0,
      currentNormY: 0,
      targetPxX: window.innerWidth * 0.5,
      targetPxY: window.innerHeight * 0.3,
      currentPxX: window.innerWidth * 0.5,
      currentPxY: window.innerHeight * 0.3,
      pointerActive: false,
    };

    const applyTransforms = () => {
      const clampedScroll = Math.min(state.currentScroll, 2600);
      const px = state.currentNormX;
      const py = state.currentNormY;

      if (farLayerRef.current) {
        const fx = px * 8;
        const fy = -clampedScroll * 0.05 + py * 8;
        farLayerRef.current.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0)`;
      }

      if (midLayerRef.current) {
        const mx = px * 14;
        const my = -clampedScroll * 0.1 + py * 14;
        midLayerRef.current.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      }

      if (caps.richEffects && gridLayerRef.current) {
        const gx = px * 20;
        const gy = -((state.currentScroll * 0.16) % 72) + py * 20;
        gridLayerRef.current.style.transform = `translate3d(${gx.toFixed(2)}px, ${gy.toFixed(2)}px, 0)`;
      }

      if (caps.finePointer && caps.richEffects && glowLayerRef.current) {
        const lx = state.currentPxX - 240;
        const ly = state.currentPxY - 240;
        glowLayerRef.current.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0)`;
        glowLayerRef.current.style.opacity = state.pointerActive ? '1' : '0';
      }
    };

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      const alpha = 1 - Math.pow(1 - 0.08, dt / 16.667);

      state.currentScroll += (state.targetScroll - state.currentScroll) * alpha;
      state.currentNormX += (state.targetNormX - state.currentNormX) * alpha;
      state.currentNormY += (state.targetNormY - state.currentNormY) * alpha;
      state.currentPxX += (state.targetPxX - state.currentPxX) * alpha;
      state.currentPxY += (state.targetPxY - state.currentPxY) * alpha;

      applyTransforms();

      const settled =
        Math.abs(state.targetScroll - state.currentScroll) < 0.05 &&
        Math.abs(state.targetNormX - state.currentNormX) < 0.001 &&
        Math.abs(state.targetNormY - state.currentNormY) < 0.001 &&
        Math.abs(state.targetPxX - state.currentPxX) < 0.25 &&
        Math.abs(state.targetPxY - state.currentPxY) < 0.25;

      if (settled || document.hidden) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(step);
    };

    const wake = () => {
      if (document.hidden || rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const onScroll = () => {
      state.targetScroll = window.scrollY;
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !caps.finePointer || !caps.richEffects) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      state.targetNormX = (e.clientX / w - 0.5) * 2;
      state.targetNormY = (e.clientY / h - 0.5) * 2;
      state.targetPxX = e.clientX;
      state.targetPxY = e.clientY;
      state.pointerActive = true;
      wake();
    };

    const onPointerLeave = () => {
      state.targetNormX = 0;
      state.targetNormY = 0;
      state.pointerActive = false;
      wake();
    };

    const onVisibilityChange = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    applyTransforms();

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (caps.finePointer && caps.richEffects) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onPointerLeave);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [caps]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden bg-bg"
      aria-hidden="true"
    >
      {/* Layer 0: Obsidian perimeter vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 50% 35%, transparent 45%, rgba(4, 5, 8, 0.55) 100%)',
        }}
      />

      {/* Layer 1: Far atmospheric studio washes */}
      <div
        ref={farLayerRef}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute -top-[22vh] left-1/2 -translate-x-1/2 w-[min(1200px,110vw)] h-[65vh] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(148, 179, 253, 0.055) 0%, rgba(59, 130, 246, 0.018) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-[52vh] -left-[12vw] w-[min(900px,85vw)] h-[55vh] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(165, 180, 252, 0.032) 0%, rgba(59, 130, 246, 0.01) 48%, transparent 74%)',
          }}
        />
      </div>

      {/* Layer 2: Mid architectural drafting plane */}
      <div
        ref={midLayerRef}
        className="absolute -inset-6 will-change-transform"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 75% at 55% 40%, black 20%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 55% 40%, black 20%, transparent 92%)',
        }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Off-axis concentric arcs framing the Hero inspector card */}
          <circle
            cx="1160"
            cy="190"
            r="420"
            stroke="rgba(255, 255, 255, 0.035)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx="1160"
            cy="190"
            r="680"
            stroke="rgba(255, 255, 255, 0.025)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* Horizontal & vertical datum hairlines */}
          <line
            x1="0"
            y1="220"
            x2="1440"
            y2="220"
            stroke="rgba(255, 255, 255, 0.024)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="864"
            y1="0"
            x2="864"
            y2="900"
            stroke="rgba(255, 255, 255, 0.022)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* Precision crosshair registration marks */}
          <g stroke="rgba(255, 255, 255, 0.075)" strokeWidth="1" vectorEffect="non-scaling-stroke">
            <path d="M858 220 H870 M864 214 V226" />
            <path d="M734 220 H746 M740 214 V226" />
            <path d="M858 610 H870 M864 604 V616" />
            <path d="M1154 190 H1166 M1160 184 V196" />
          </g>
        </svg>
      </div>

      {/* Layer 3: Near precision micro-grid + subtle desktop grazing light */}
      {caps.richEffects && (
        <div
          ref={gridLayerRef}
          className="absolute -inset-[72px] will-change-transform"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.018) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.018) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 75% 65% at 50% 35%, black 15%, transparent 90%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 50% 35%, black 15%, transparent 90%)',
          }}
        />
      )}

      {caps.finePointer && caps.richEffects && (
        <div
          ref={glowLayerRef}
          className="absolute top-0 left-0 w-[480px] h-[480px] rounded-full will-change-transform transition-opacity duration-500"
          style={{
            opacity: 0,
            background:
              'radial-gradient(circle at center, rgba(148, 185, 255, 0.042) 0%, rgba(96, 165, 250, 0.012) 40%, transparent 70%)',
          }}
        />
      )}
    </div>
  );
}
