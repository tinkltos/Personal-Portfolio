import { useEffect, useRef, useState } from 'react';

const CODE_FRAGMENTS = [
  'const build = (env) => env.production ? minify(source) : source;',
  'async function deploy(config) { await pipeline.run(config); }',
  'type Result<T> = T | Error;',
  'interface Config { env: string; retries: number; }',
  'const parse = (input: string): AST => tokenizer.parse(input);',
  'function* fibonacci() { let [a, b] = [0, 1]; while (true) { yield a; [a, b] = [b, a + b]; } }',
  'const server = createServer((req, res) => res.end("ok"));',
  'type EventMap = { deploy: Config; build: Source; test: Suite; };',
  'const memoize = <T>(fn: T) => { const cache = new Map(); return (...args) => { const key = JSON.stringify(args); if (cache.has(key)) return cache.get(key); const result = fn(...args); cache.set(key, result); return result; }; };',
  'export default { name: "app", version: "1.0.0", main: "index.js" };',
  'const handler = async (event) => { try { return await process(event); } catch (e) { logger.error(e); throw e; } };',
  'type DeepPartial<T> = { [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P] };',
];

const FRAGMENT_CLASSES = [
  'fragment-dim',
  'fragment-subtle',
  'fragment-muted',
];

// Much more subtle noise - lower opacity, higher frequency for finer grain
const NOISE_SVG = `data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E`;

export function Background() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fragmentsRef = useRef<(HTMLDivElement | null)[]>([]);
  const animationFrameRef = useRef<number>(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePosition({ x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) });
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const animate = () => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      fragmentsRef.current.forEach((el, index) => {
        if (!el) return;
        const speed = 0.015 + (index % 3) * 0.008;
        const offset = Math.sin(elapsed * speed + index) * 1.5;
        const parallaxX = (mousePosition.x - 0.5) * 6 * ((index % 3) + 1) * 0.25;
        const parallaxY = (mousePosition.y - 0.5) * 6 * ((index % 3) + 1) * 0.25;
        el.style.transform = `translate3d(${parallaxX}px, ${offset + parallaxY}px, 0)`;
      });
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [reducedMotion, mousePosition]);

  const createFragment = (index: number) => {
    const fragment = CODE_FRAGMENTS[index % CODE_FRAGMENTS.length];
    const className = FRAGMENT_CLASSES[index % FRAGMENT_CLASSES.length];
    const top = 5 + (index * 12) % 85;
    const left = 5 + (index * 17) % 85;
    const delay = (index * 0.5) % 4;
    const duration = 25 + (index % 4) * 8;

    return (
      <div
        key={index}
        ref={(el) => { fragmentsRef.current[index] = el; }}
        className={`code-fragment ${className}`}
        style={{
          top: `${top}%`,
          left: `${left}%`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
        aria-hidden="true"
      >
        {fragment}
      </div>
    );
  };

  if (reducedMotion) {
    return (
      <div
        ref={containerRef}
        className="bg-background fixed inset-0 z-0 pointer-events-none overflow-hidden"
        style={{ background: 'var(--color-bg)' }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-accent/3 to-transparent" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="bg-background fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-accent/2 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/3 to-transparent" />
      
      {/* Very subtle noise overlay */}
      <div 
        className="absolute inset-0 opacity-20" 
        style={{ backgroundImage: `url("${NOISE_SVG}")` }} 
      />

      {/* Fewer, more subtle code fragments */}
      <div className="code-fragments-container absolute inset-0">
        {Array.from({ length: 6 }, (_, i) => createFragment(i))}
      </div>

      {/* Ambient light spots - more restrained */}
      <div className="ambient-lights absolute inset-0">
        <div className="light-spot light-1" />
        <div className="light-spot light-2" />
        <div className="light-spot light-3" />
      </div>
    </div>
  );
}