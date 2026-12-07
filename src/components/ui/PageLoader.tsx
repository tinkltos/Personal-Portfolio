import { useEffect, useLayoutEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADER_MESSAGES = [
  '> Initializing environment',
  '> Loading components',
  '> Establishing connection',
  '> Compiling interface',
  '> Checking dependencies',
  '> System ready',
];

const FINAL_MESSAGES = [
  'ACCESS GRANTED',
  'SYSTEM READY',
  'INITIALIZATION COMPLETE',
  'BOOT SEQUENCE FINISHED',
];

interface PageLoaderProps {
  isReady: boolean;
  onComplete: () => void;
}

export function PageLoader({ isReady, onComplete }: PageLoaderProps) {
  const [messages, setMessages] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [finalMessage, setFinalMessage] = useState('');
  const [showLoader, setShowLoader] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const messageIndexRef = useRef(0);
  const progressIntervalRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);
  const messageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalMessageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number>(0);
  const isInitializedRef = useRef(false);

  const clearAllTimers = useCallback(() => {
    if (progressIntervalRef.current) {
      cancelAnimationFrame(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = null;
    }
    if (finalMessageTimeoutRef.current) {
      clearTimeout(finalMessageTimeoutRef.current);
      finalMessageTimeoutRef.current = null;
    }
  }, []);

  const addMessage = useCallback((msg: string) => {
    setMessages((prev) => [...prev, msg]);
  }, []);

  const shuffleMessages = useCallback(() => {
    return [...LOADER_MESSAGES].sort(() => Math.random() - 0.5);
  }, []);

  const startMessageSequence = useCallback(() => {
    if (reducedMotion) return;

    const shuffled = shuffleMessages();
    messageIndexRef.current = 0;

    const nextMessage = () => {
      if (messageIndexRef.current < shuffled.length && showLoader) {
        addMessage(shuffled[messageIndexRef.current]);
        messageIndexRef.current++;

        const delay = 400 + Math.random() * 600;
        messageTimeoutRef.current = setTimeout(nextMessage, delay);
      }
    };

    nextMessage();
  }, [addMessage, shuffleMessages, reducedMotion, showLoader]);

  const animateProgress = useCallback(() => {
    if (reducedMotion) {
      setProgress(100);
      return;
    }

    let currentProgress = 0;
    const targetProgress = 90;
    const duration = 2000 + Math.random() * 1500;
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      currentProgress = targetProgress * eased;

      if (currentProgress >= targetProgress) {
        setProgress(targetProgress);
        return;
      }

      setProgress(currentProgress);
      progressIntervalRef.current = requestAnimationFrame(updateProgress);
    };

    progressIntervalRef.current = requestAnimationFrame(updateProgress);
  }, [reducedMotion]);

  const complete = useCallback(() => {
    clearAllTimers();

    if (reducedMotion) {
      setProgress(100);
      setFinalMessage(FINAL_MESSAGES[Math.floor(Math.random() * FINAL_MESSAGES.length)]);
      finalMessageTimeoutRef.current = setTimeout(() => {
        onComplete();
        setShowLoader(false);
      }, 200);
      return;
    }

    setProgress(100);
    setFinalMessage(FINAL_MESSAGES[Math.floor(Math.random() * FINAL_MESSAGES.length)]);

    finalMessageTimeoutRef.current = setTimeout(() => {
      onComplete();
      setShowLoader(false);
    }, 500);
  }, [clearAllTimers, onComplete, reducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);

    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useLayoutEffect(() => {
    if (!isInitializedRef.current) {
      isInitializedRef.current = true;
      startTimeRef.current = Date.now();
      startMessageSequence();
      animateProgress();
    }
  }, [startMessageSequence, animateProgress]);

  useEffect(() => {
    if (isReady && showLoader) {
      const elapsed = Date.now() - startTimeRef.current;
      const minDisplayTime = reducedMotion ? 0 : 1500;

      if (elapsed >= minDisplayTime) {
        complete();
      } else {
        const delay = minDisplayTime - elapsed;
        setTimeout(complete, delay);
      }
    }
  }, [isReady, complete, reducedMotion, showLoader]);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  if (!showLoader) {
    return null;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeInOut' } }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg p-6"
        role="status"
        aria-label="Loading"
        aria-live="polite"
        style={{ 
          overflow: 'hidden',
          fontFamily: 'var(--font-mono), "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        }}
      >
        <div className="w-full max-w-md flex flex-col items-center gap-8">
          <div className="w-full flex flex-col gap-3 text-text-muted text-sm">
            {messages.map((msg, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="block font-mono"
              >
                {msg}
              </motion.span>
            ))}
          </div>

          <div className="w-full relative">
            <div className="h-1 bg-border-light rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-accent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
                style={{ 
                  minWidth: progress > 0 && progress < 100 ? '4px' : undefined,
                }}
              />
            </div>
            <motion.span
              className="absolute -top-7 right-0 text-xs text-accent font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {Math.floor(progress)}%
            </motion.span>
          </div>

          {finalMessage && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
              className="text-accent font-mono text-sm tracking-wide"
            >
              {finalMessage}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-text-muted text-xs font-mono"
            aria-hidden="true"
          >
            _
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}