import { useEffect, useRef, useState } from 'react';

/**
 * Global preloader styled as a macOS bash session typing itself:
 * the page stays covered (and scroll-locked) until the showcase video is
 * ready to play, with a hard timeout fallback so the page always reveals.
 */

/** HAVE_FUTURE_DATA — enough buffered to start playback. */
const READY_STATE_NEEDED = 3;
const POLL_MS = 150;
/** Safety valve: reveal anyway after this long (slow network / error). */
const MAX_WAIT_MS = 6000;
const FADE_MS = 500;
const TYPE_MS = 16;

const PROMPT_USER = 'taras@portfolio';

type ScriptLine = { kind: 'cmd' | 'out'; text: string; buffer?: boolean };

const SCRIPT: ScriptLine[] = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'taras.lytvynskyi — full-stack & ai automation' },
  { kind: 'cmd', text: './showcase --reel' },
  { kind: 'out', text: 'compiling hero modules' },
  { kind: 'out', text: 'mounting cinematic reel' },
  { kind: 'out', text: 'buffering capabilities.mp4', buffer: true },
];

export function Preloader() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [ready, setReady] = useState(false);
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(true);
  const finished = useRef(false);

  // Typewriter: reveals the script line by line.
  useEffect(() => {
    if (typingDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLineIdx(SCRIPT.length - 1);
      setCharIdx(SCRIPT[SCRIPT.length - 1].text.length);
      setTypingDone(true);
      return;
    }
    let line = 0;
    let char = 0;
    const iv = window.setInterval(() => {
      char += 1;
      const len = SCRIPT[line].text.length;
      if (char > len) {
        if (line === SCRIPT.length - 1) {
          window.clearInterval(iv);
          setTypingDone(true);
          return;
        }
        line += 1;
        char = 0;
        setLineIdx(line);
        setCharIdx(0);
      } else {
        setCharIdx(char);
      }
    }, TYPE_MS);
    return () => window.clearInterval(iv);
  }, [typingDone]);

  // Buffer progress readout while waiting for the video.
  useEffect(() => {
    if (typingDone && !ready) {
      const iv = window.setInterval(() => {
        setPct((p) => Math.min(p + 3 + Math.round(Math.random() * 6), 96));
      }, 140);
      return () => window.clearInterval(iv);
    }
  }, [typingDone, ready]);

  // Gate: wait for the showcase video, then reveal.
  useEffect(() => {
    const poll = window.setInterval(() => {
      const video = document.querySelector<HTMLVideoElement>('#showcase video');
      if (video && video.readyState >= READY_STATE_NEEDED) {
        window.clearInterval(poll);
        window.clearTimeout(timeout);
        setReady(true);
      }
    }, POLL_MS);

    const timeout = window.setTimeout(() => {
      window.clearInterval(poll);
      setReady(true); // fallback reveal
    }, MAX_WAIT_MS);

    return () => {
      window.clearInterval(poll);
      window.clearTimeout(timeout);
    };
  }, []);

  // Reveal once typing and the video are both settled.
  useEffect(() => {
    if (!typingDone || !ready || finished.current) return;
    finished.current = true;
    document.body.style.overflow = '';
    const t = window.setTimeout(() => setHidden(true), 450);
    const u = window.setTimeout(() => setMounted(false), 450 + FADE_MS);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(u);
    };
  }, [typingDone, ready]);

  // Lock scroll while the loader is up.
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!mounted) return null;

  const cursor = (
    <span className="cursor-blink ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-accent-bright/80" />
  );

  const rendered = SCRIPT.slice(0, lineIdx + 1).map((line, i) => {
    const isActive = i === lineIdx && !typingDone;
    const complete = i < lineIdx || typingDone;
    const shown = complete ? line.text : line.text.slice(0, charIdx);
    if (line.kind === 'cmd') {
      return (
        <div key={i}>
          <span className="text-accent-bright">{PROMPT_USER}</span>
          <span className="text-text-muted"> ~ % </span>
          <span className="text-text">{shown}</span>
          {isActive && cursor}
        </div>
      );
    }
    return (
      <div key={i} className="pl-4 text-text-muted">
        <span className="text-text-light">› </span>
        {shown}
        {complete &&
          (line.buffer ? (
            <span className="text-accent-bright">
              {' '}
              … {ready ? '100%' : `${pct}%`} [ {ready ? 'ok' : '··'} ]
            </span>
          ) : (
            <span className="text-accent-bright"> … ok</span>
          ))}
        {isActive && cursor}
      </div>
    );
  });

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-bg-deep p-4 transition-opacity ${
        hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div className="w-full max-w-xl rounded-xl border border-white/10 bg-black/50 backdrop-blur-md shadow-2xl shadow-black/60">
        {/* macOS window chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[11px] tracking-wide text-text-muted">
            bash — portfolio
          </span>
        </div>
        {/* Typed session */}
        <div className="px-5 py-4 text-left font-mono text-[12px] leading-6 sm:text-[13px]">
          {rendered}
        </div>
      </div>
    </div>
  );
}