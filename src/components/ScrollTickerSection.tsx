/**
 * ScrollTickerSection
 *
 * A GSAP ScrollTrigger horizontal ticker-tape section placed before the final waitlist CTA.
 *
 * Key mechanics:
 *  - Pins the full-viewport opaque white <section> with `pinSpacing: true` so the
 *    document flow reserves the exact horizontal scroll distance and the following
 *    WaitlistCTA section never overlaps or bleeds through.
 *  - Refreshes ScrollTrigger once webfonts finish loading so strip width is exact.
 *  - Uses the site's loaded Clash Display + Satoshi font families for cohesion.
 */
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ShieldCheck,
  BadgeCheck,
  TrendingUp,
  Cpu,
  Layers,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ── Inline SVG punctuation marks ──────────────────────────────────── */
function WaveCurve({ color = '#1e5dd7' }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 80 32"
      fill="none"
      aria-hidden="true"
      className="inline-block align-middle shrink-0"
      style={{ width: '1.8em', height: '0.5em' }}
    >
      <path
        d="M4 16 C 18 4, 30 28, 44 16 S 64 4, 76 16"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function DividerSlash({ color = 'rgba(15, 23, 42, 0.2)' }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      aria-hidden="true"
      className="inline-block align-middle shrink-0"
      style={{ width: '0.45em', height: '0.72em' }}
    >
      <line x1="18" y1="4" x2="6" y2="28" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function InlineArrow({ color = '#1e5dd7' }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 56 24"
      fill="none"
      aria-hidden="true"
      className="inline-block align-middle shrink-0"
      style={{ width: '1.3em', height: '0.48em' }}
    >
      <path
        d="M2 12 H50 M42 4 L52 12 L42 20"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Compact label pill ────────────────────────────────────────────── */
function LabelPill({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#1e5dd7]/20 bg-[#eff6ff] text-[#1e5dd7] shrink-0"
      style={{
        fontSize: '0.2em',
        lineHeight: 1.2,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 700,
      }}
    >
      <Icon className="w-[1.25em] h-[1.25em]" strokeWidth={2.2} aria-hidden="true" />
      {label}
    </span>
  );
}

const plain = 'text-[#64748b] font-medium';
const strong = 'text-[#0f172a] font-bold tracking-[-0.03em]';
const accent = 'text-[#1e5dd7] font-bold tracking-[-0.03em]';

function TickerStrip() {
  return (
    <>
      <span className={plain}>In every</span>
      <span className={strong}>career,</span>
      <DividerSlash />
      <span className={plain}>replace resume noise with</span>
      <LabelPill icon={Cpu} label="Live Evaluation" />
      <span className={accent}>Real Skill</span>
      <WaveCurve />
      <span className={plain}>backed by</span>
      <LabelPill icon={ShieldCheck} label="Verified" />
      <span className={strong}>Objective Credentials</span>
      <InlineArrow />
      <span className={plain}>that connect</span>
      <LabelPill icon={BadgeCheck} label="Trusted" />
      <span className={strong}>Proven Talent</span>
      <WaveCurve color="rgba(30, 93, 215, 0.35)" />
      <span className={plain}>and</span>
      <LabelPill icon={Layers} label="Merit-First" />
      <span className={accent}>Opportunity</span>
      <InlineArrow color="#0f172a" />
      <LabelPill icon={TrendingUp} label="Next Step" />
      <span className={strong}>Directly.</span>
    </>
  );
}

export function ScrollTickerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const strip = stripRef.current;
    if (!section || !strip) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;

    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, strip.scrollWidth - window.innerWidth + Math.round(window.innerWidth * 0.08));

      gsap.to(strip, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, section);

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }).catch(() => {});
    }

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ticker"
      aria-label="SkillMint mission statement"
      className="relative z-10 w-full h-screen bg-white border-t border-b border-slate-200/70 flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle eyebrow label */}
      <div className="absolute top-24 md:top-28 left-0 right-0 flex justify-center pointer-events-none">
        <span
          className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400"
          style={{ fontFamily: "'Satoshi', sans-serif" }}
        >
          Why SkillMint Exists
        </span>
      </div>

      {/* Left fade mask */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[8vw] z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #ffffff 15%, transparent)' }}
      />
      {/* Right fade mask */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-[8vw] z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #ffffff 15%, transparent)' }}
      />

      {/* Horizontal ticker strip */}
      <div
        ref={stripRef}
        className="display-font flex items-center whitespace-nowrap will-change-transform"
        style={{
          gap: 'clamp(20px, 2.5vw, 44px)',
          paddingLeft: '8vw',
          paddingRight: '8vw',
          fontSize: 'clamp(40px, 5.6vw, 86px)',
          lineHeight: 1.05,
        }}
      >
        <TickerStrip />
      </div>

      {/* Clean bottom scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2.5 text-slate-400"
        style={{
          fontFamily: "'Satoshi', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontWeight: 700,
        }}
      >
        <span>Scroll to read</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#1e5dd7]" strokeWidth={2.2} />
      </div>
    </section>
  );
}

export default ScrollTickerSection;
