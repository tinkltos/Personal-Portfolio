import { useEffect, useRef, useState } from 'react';
import { isTelegramWebView } from '../../utils/telegram';

interface DeviceCapabilities {
  reducedMotion: boolean;
  finePointer: boolean;
  richEffects: boolean;
  isTelegram: boolean;
}

function getCapabilities(): DeviceCapabilities {
  if (typeof window === 'undefined') {
    return { reducedMotion: false, finePointer: false, richEffects: false, isTelegram: false };
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wideViewport = window.innerWidth >= 768;
  const cores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 8;
  const isTelegram = isTelegramWebView();
  // Disable rich effects in Telegram WebView for performance
  const richEffects = !reducedMotion && wideViewport && cores > 4 && !isTelegram;

  return { reducedMotion, finePointer, richEffects, isTelegram };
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

  // In Telegram WebView, disable pointer tracking and reduce animation complexity
  useEffect(() => {
    if (!caps.isTelegram) return;

    // Telegram WebView: disable expensive effects
    if (farLayerRef.current) farLayerRef.current.style.transform = 'translate3d(0, 0, 0)';
    if (midLayerRef.current) midLayerRef.current.style.transform = 'translate3d(0, 0, 0)';
    if (gridLayerRef.current) gridLayerRef.current.style.transform = 'translate3d(0, 0, 0)';
    if (glowLayerRef.current) {
      glowLayerRef.current.style.transform = 'translate3d(0, 0, 0)';
      glowLayerRef.current.style.opacity = '0';
    }
  }, [caps.isTelegram]);

  useEffect(() => {
    const resetTransforms = () => {
      if (farLayerRef.current) farLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (midLayerRef.current) midLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (gridLayerRef.current) gridLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (glowLayerRef.current) glowLayerRef.current.style.opacity = '0';
    };

    // Skip all animation in Telegram WebView or reduced motion or when richEffects disabled
    if (caps.reducedMotion || caps.isTelegram || !caps.richEffects) {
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
      const clampedScroll = Math.min(state.currentScroll, 3000);
      const px = state.currentNormX;
      const py = state.currentNormY;

      if (farLayerRef.current) {
        const fx = px * 6;
        const fy = -clampedScroll * 0.04 + py * 6;
        farLayerRef.current.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0)`;
      }

      if (midLayerRef.current) {
        const mx = px * 10;
        const my = -clampedScroll * 0.08 + py * 10;
        midLayerRef.current.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
      }

      if (caps.richEffects && gridLayerRef.current) {
        const gx = px * 14;
        const gy = -((state.currentScroll * 0.12) % 60) + py * 14;
        gridLayerRef.current.style.transform = `translate3d(${gx.toFixed(2)}px, ${gy.toFixed(2)}px, 0)`;
      }

      if (caps.finePointer && caps.richEffects && glowLayerRef.current) {
        const lx = state.currentPxX - 200;
        const ly = state.currentPxY - 200;
        glowLayerRef.current.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0)`;
        glowLayerRef.current.style.opacity = state.pointerActive ? '1' : '0';
      }
    };

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;
      const alpha = 1 - Math.pow(1 - 0.06, dt / 16.667);

      state.currentScroll += (state.targetScroll - state.currentScroll) * alpha;
      state.currentNormX += (state.targetNormX - state.currentNormX) * alpha;
      state.currentNormY += (state.targetNormY - state.currentNormY) * alpha;
      state.currentPxX += (state.targetPxX - state.currentPxX) * alpha;
      state.currentPxY += (state.targetPxY - state.currentPxY) * alpha;

      applyTransforms();

      const settled =
        Math.abs(state.targetScroll - state.currentScroll) < 0.05 &&
        Math.abs(state.currentNormX - state.targetNormX) < 0.001 &&
        Math.abs(state.currentNormY - state.targetNormY) < 0.001 &&
        Math.abs(state.currentPxX - state.targetPxX) < 0.25 &&
        Math.abs(state.currentPxY - state.targetPxY) < 0.25;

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
      {/* Layer 0: Deep perimeter vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 80% at 50% 30%, transparent 40%, rgba(4, 5, 8, 0.65) 100%)',
        }}
      />

      {/* Layer 1: Far atmospheric color washes */}
      <div
        ref={farLayerRef}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute -top-[18vh] left-1/2 -translate-x-1/2 w-[min(1100px,100vw)] h-[60vh] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(96, 165, 250, 0.045) 0%, rgba(37, 99, 235, 0.015) 40%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-[48vh] -left-[10vw] w-[min(850px,80vw)] h-[50vh] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(129, 170, 255, 0.028) 0%, rgba(59, 130, 246, 0.008) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Layer 2: Mid architectural drafting plane */}
      <div
        ref={midLayerRef}
        className="absolute -inset-4 will-change-transform"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 70% at 55% 35%, black 15%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 70% at 55% 35%, black 15%, transparent 90%)',
        }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Concentric arcs framing the Hero inspector card area */}
          <circle
            cx="1140"
            cy="180"
            r="380"
            stroke="rgba(255, 255, 255, 0.028)"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx="1140"
            cy="180"
            r="620"
            stroke="rgba(255, 255, 255, 0.018)"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
          />

          {/* Subtle datum hairlines */}
          <line
            x1="0"
            y1="200"
            x2="1440"
            y2="200"
            stroke="rgba(255, 255, 255, 0.018)"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1="840"
            y1="0"
            x2="840"
            y2="900"
            stroke="rgba(255, 255, 255, 0.015)"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
          />

          {/* Precision crosshair registration marks */}
          <g stroke="rgba(255, 255, 255, 0.055)" strokeWidth="0.75" vectorEffect="non-scaling-stroke">
            <path d="M834 200 H846 M840 194 V206" />
            <path d="M714 200 H726 M720 194 V206" />
            <path d="M834 580 H846 M840 574 V586" />
            <path d="M1134 180 H1146 M1140 174 V186" />
          </g>
        </svg>
      </div>

      {/* Layer 3: Near precision micro-grid */}
      {caps.richEffects && (
        <div
          ref={gridLayerRef}
          className="absolute -inset-[60px] will-change-transform"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.012) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.012) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 12%, transparent 88%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 60% at 50% 30%, black 12%, transparent 88%)',
          }}
        />
      )}

      {/* Layer 4: Mouse-following soft glow */}
      {caps.finePointer && caps.richEffects && (
        <div
          ref={glowLayerRef}
          className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full will-change-transform transition-opacity duration-500"
          style={{
            opacity: 0,
            background:
              'radial-gradient(circle at center, rgba(96, 165, 250, 0.035) 0%, rgba(59, 130, 246, 0.008) 35%, transparent 65%)',
          }}
        />
      )}
    </div>
  );
}