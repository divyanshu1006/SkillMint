/**
 * FlipWord — Physical 3D Rolodex / slot-machine word switcher
 *
 * Physics:
 *  - Both faces are mounted rigidly on a single 3D rotating drum (radius = h / 2),
 *    so the bottom edge of the outgoing word and top edge of the incoming word stay
 *    welded together throughout the entire 90° rotation with zero overlap or gap.
 *  - The drum sits at translateZ(-r) so the active front face rests exactly at z = 0
 *    for native 1:1 pixel crispness and zero perspective zoom.
 *  - At rest, the incoming face is strictly hidden (visibility: hidden, opacity: 0)
 *    so no flattened sliver can ever bleed underneath the active word.
 *
 * Layout & Alignment:
 *  - An in-flow invisible sizer renders the longest word, locking the container width
 *    and preserving exact native font baseline & line-height on first paint.
 *  - Text is LEFT-aligned inside the container so it stays flush against preceding text.
 *  - Avoid CSS `filter` (e.g. drop-shadow-*) in `wordClassName`, as filters flatten preserve-3d.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

interface FlipWordProps {
  /** Array of words / phrases to cycle through. */
  words: string[];
  /** Delay between flips in ms. Default 2600. */
  interval?: number;
  /** Duration of one flip transition in ms. Default 420. */
  duration?: number;
  /** Extra Tailwind classes applied to each word span (font, colour…). */
  wordClassName?: string;
}

export function FlipWord({
  words,
  interval = 2600,
  duration = 420,
  wordClassName = '',
}: FlipWordProps) {
  const [currIdx, setCurrIdx] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const sizerRef = useRef<HTMLSpanElement>(null);
  const [radius, setRadius] = useState<number | null>(null);

  const safeIdx = words.length > 0 ? currIdx % words.length : 0;
  const nextIdx = words.length > 0 ? (safeIdx + 1) % words.length : 0;

  const longestWord = useMemo(
    () => words.reduce((a, b) => (a.length >= b.length ? a : b), ''),
    [words]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useLayoutEffect(() => {
    const el = sizerRef.current;
    if (!el) return;

    const measure = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 0) setRadius(h / 2);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    if (document.fonts) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => ro.disconnect();
  }, [longestWord]);

  useEffect(() => {
    if (words.length < 2) return;

    let waitTimer: number | undefined;
    let resetTimer: number | undefined;
    let cancelled = false;

    const clearTimers = () => {
      if (waitTimer !== undefined) window.clearTimeout(waitTimer);
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
      waitTimer = undefined;
      resetTimer = undefined;
    };

    const scheduleNext = () => {
      clearTimers();
      if (cancelled || document.hidden) return;

      waitTimer = window.setTimeout(() => {
        if (cancelled || document.hidden) return;

        if (prefersReducedMotion) {
          setCurrIdx(i => (i + 1) % words.length);
          scheduleNext();
          return;
        }

        setFlipping(true);
        resetTimer = window.setTimeout(() => {
          if (cancelled) return;
          setCurrIdx(i => (i + 1) % words.length);
          setFlipping(false);
          scheduleNext();
        }, duration + 30);
      }, interval);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        clearTimers();
        setFlipping(false);
      } else {
        scheduleNext();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    scheduleNext();

    return () => {
      cancelled = true;
      clearTimers();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [words.length, interval, duration, prefersReducedMotion]);

  if (words.length === 0) return null;

  const r = radius != null ? `${radius}px` : '0.54em';
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

  const drumTransform = flipping
    ? `translateZ(-${r}) rotateX(90deg)`
    : `translateZ(-${r}) rotateX(0deg)`;

  const baseFaceStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'block',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    transformStyle: 'preserve-3d',
  };

  return (
    <span
      aria-live="polite"
      aria-label={words[safeIdx]}
      className="inline-block relative text-left align-baseline"
      style={{
        perspective: '900px',
        perspectiveOrigin: '50% 50%',
        overflow: 'visible',
      }}
    >
      {/* In-flow invisible sizer: reserves width of longest word & exact baseline */}
      <span
        ref={sizerRef}
        aria-hidden="true"
        className={`invisible block whitespace-nowrap text-left select-none pointer-events-none ${wordClassName}`}
      >
        {longestWord}
      </span>

      {/* Single rotating 3D drum */}
      <span
        className="absolute inset-0 block"
        style={{
          transformStyle: 'preserve-3d',
          transform: drumTransform,
          transition: flipping ? `transform ${duration}ms ${ease}` : 'none',
          willChange: flipping ? 'transform' : 'auto',
        }}
      >
        {/* Outgoing / active word — front face, rotates 90° backward (up & away) */}
        <span
          aria-hidden={flipping}
          className={wordClassName}
          style={{
            ...baseFaceStyle,
            transform: `rotateX(0deg) translateZ(${r})`,
            opacity: flipping ? 0 : 1,
            transition: flipping
              ? `opacity ${Math.round(duration * 0.45)}ms ease-in ${Math.round(duration * 0.45)}ms`
              : 'none',
          }}
        >
          {words[safeIdx]}
        </span>

        {/* Incoming word — bottom face, flips up smoothly from below */}
        <span
          aria-hidden={!flipping}
          className={wordClassName}
          style={{
            ...baseFaceStyle,
            transform: `rotateX(-90deg) translateZ(${r})`,
            visibility: flipping ? 'visible' : 'hidden',
            opacity: flipping ? 1 : 0,
            transition: flipping
              ? `opacity ${Math.round(duration * 0.4)}ms ease-out`
              : 'none',
          }}
        >
          {words[nextIdx]}
        </span>
      </span>
    </span>
  );
}
