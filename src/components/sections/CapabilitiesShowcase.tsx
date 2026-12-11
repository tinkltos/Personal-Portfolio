import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from '../../i18n';

/**
 * Cinematic capabilities showcase (Remotion-rendered video).
 * The video is a self-contained section: dark cinematic reel with
 * EN headlines + UA subtitles, looped. Playback starts only while the
 * section is in the viewport; sound is opt-in via the toggle button.
 */
export function CapabilitiesShowcase() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            /* autoplay blocked until user gesture — sound toggle covers it */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    setMuted(next);
    video.muted = next;
    if (!next) {
      void video.play().catch(() => {
        /* ignore */
      });
    }
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="section border-t border-border"
      aria-labelledby="showcase-title"
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <span className="section-kicker">{t.showcase.kicker}</span>
          <h2 id="showcase-title" className="section-title">
            {t.showcase.title}
          </h2>
          <p className="section-subtitle">{t.showcase.subtitle}</p>
        </motion.div>

        <div className="surface-panel relative overflow-hidden rounded-2xl">
          <video
            ref={videoRef}
            src="/capabilities-showcase.mp4"
            loop
            muted
            playsInline
            preload="metadata"
            className="block w-full"
            aria-label={t.showcase.videoLabel}
          />
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? 'Увімкнути звук' : 'Вимкнути звук'}
            className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
