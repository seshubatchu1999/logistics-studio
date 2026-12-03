import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface HeroTruckScrollProps {
  onOpenShowreel: () => void;
}

const WavyUnderline: React.FC = () => (
  <span className="block w-full overflow-hidden h-[11px] mt-1 wave-draw-in">
    <svg
      className="wave-svg-inner w-[200%] h-[11px] text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors duration-300"
      viewBox="0 0 240 10"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M0 5 Q 6 0, 12 5 T 24 5 T 36 5 T 48 5 T 60 5 T 72 5 T 84 5 T 96 5 T 108 5 T 120 5 T 132 5 T 144 5 T 156 5 T 168 5 T 180 5 T 192 5 T 204 5 T 216 5 T 228 5 T 240 5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const remap = (v: number, inMin: number, inMax: number) =>
  clamp01((v - inMin) / (inMax - inMin));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const HeroTruckScroll: React.FC<HeroTruckScrollProps> = ({ onOpenShowreel }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const routineRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);
  const [targetPos, setTargetPos] = useState({ x: 600, y: 260, w: 1200, h: 700 });

  const measureTarget = () => {
    const sticky = stickyRef.current;
    const routine = routineRef.current;
    if (!sticky || !routine) return;
    const sRect = sticky.getBoundingClientRect();
    const rRect = routine.getBoundingClientRect();
    if (rRect.width > 10) {
      setTargetPos({
        x: rRect.left - sRect.left + rRect.width / 2,
        y: rRect.top - sRect.top + rRect.height / 2,
        w: sRect.width,
        h: sRect.height,
      });
    }
  };

  useLayoutEffect(() => {
    measureTarget();
    const timer = window.setTimeout(measureTarget, 100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const p = clamp01(-rect.top / scrollable);
      setProgress(p);
      if (p < 0.05) {
        measureTarget();
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    const onResize = () => {
      measureTarget();
      onScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Deterministic shatter shards bursting from the exact "the routine." impact point
  const shards = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => {
        const angle = ((i * 137.5) % 360) * (Math.PI / 180);
        const dist = 50 + ((i * 31) % 210);
        const size = 6 + (i % 11);
        const rot = ((i * 53) % 360) - 180;
        const colors = ['#081c54', '#002ca0', '#f2652f', '#1368f6'];
        return {
          id: i,
          dx: Math.cos(angle) * dist + 90,
          dy: Math.sin(angle) * dist - 30,
          size,
          rot,
          color: colors[i % colors.length],
          isTri: i % 2 === 0,
        };
      }),
    []
  );

  const routineLetters = useMemo(() => 'the routine.'.split(''), []);

  // Drive progress: 0.02 -> 0.72 moves truck diagonally bottom-left -> through "the routine." -> top-right
  const driveT = remap(progress, 0.02, 0.72);
  const truckW = targetPos.w < 640 ? 220 : 320;
  const truckH = targetPos.w < 640 ? 120 : 175;

  // Truck starts bottom-left and passes straight through (targetPos.x, targetPos.y) at driveT = 0.45
  const impactT = 0.45;
  const startX = -truckW * 1.1;
  const endX = targetPos.w + truckW * 0.4;
  // Linear interpolation calibrated so center/bumper hits targetPos.x around driveT = 0.45
  const truckCenterX =
    driveT <= impactT
      ? startX + (targetPos.x - startX) * (driveT / impactT)
      : targetPos.x + (endX - targetPos.x) * ((driveT - impactT) / (1 - impactT));

  // Diagonal climb: starts +200px below targetPos.y, hits targetPos.y as the cab smashes "the routine.", exits top-right
  const slopeDrop = 200;
  const truckCenterY = targetPos.y + ((0.38 - driveT) / 0.38) * slopeDrop;

  const truckVisible = progress > 0.01 && progress < 0.76;

  // Shatter shards burst right as the truck strikes "the routine."
  const burstT = easeOutCubic(remap(driveT, 0.34, 0.85));

  // Width collapse & "and" appearance happen right after the truck clears "the routine."
  const collapseT = easeOutCubic(remap(progress, 0.46, 0.78));
  const andT = easeOutCubic(remap(progress, 0.62, 0.88));

  return (
    <section ref={wrapperRef} className="relative h-[220vh]">
      <div
        ref={stickyRef}
        className="sticky top-[80px] h-[calc(100vh-80px)] flex flex-col items-center justify-center px-6 overflow-hidden"
      >
        {/* Main Headline */}
        <h1 className="relative z-10 flex flex-wrap items-center justify-center gap-y-4 text-[34px] sm:text-[52px] lg:text-[66px] font-bold tracking-tight leading-[1.15] text-center">
          {/* "Automate" */}
          <a
            href="#edi-services"
            style={{
              animationDelay: '0ms',
              transform: `translateX(${collapseT * 8}px)`,
            }}
            className="hero-word-animate hero-word-group group inline-block text-[var(--text-primary)] hover:text-[var(--accent-blue)] transition-colors duration-300"
          >
            <span>Automate</span>
            <WavyUnderline />
          </a>

          {/* "the routine." — each letter gets knocked away right when truck bumper hits it */}
          <span
            ref={routineRef}
            aria-hidden={collapseT > 0.85}
            style={{
              maxWidth: `${(1 - collapseT) * 440}px`,
              marginLeft: `${(1 - collapseT) * 14}px`,
              marginRight: `${(1 - collapseT) * 18}px`,
            }}
            className="inline-flex overflow-visible whitespace-nowrap items-center"
          >
            <span className="hero-word-animate inline-flex" style={{ animationDelay: '100ms' }}>
              {routineLetters.map((ch, idx) => {
                const hitStart = 0.28 + (idx / (routineLetters.length - 1)) * 0.18;
                const letterT = easeOutCubic(remap(driveT, hitStart, hitStart + 0.24));
                const dir = idx % 2 === 0 ? -1 : 1;
                const dx = letterT * (65 + idx * 14);
                const dy = letterT * (dir * (40 + (idx % 4) * 26) - 35);
                const rot = letterT * dir * (35 + idx * 16);
                return (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-block',
                      transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) scale(${
                        1 - letterT * 0.4
                      })`,
                      opacity: 1 - letterT,
                    }}
                    className="text-[var(--text-primary)]"
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                );
              })}
            </span>
          </span>

          {/* "and" */}
          <span
            style={{
              maxWidth: `${andT * 150}px`,
              marginLeft: `${andT * 14}px`,
              marginRight: `${andT * 14}px`,
              opacity: andT,
              transform: `translateY(${(1 - andT) * 16}px) scale(${0.85 + andT * 0.15})`,
            }}
            className="inline-block overflow-hidden whitespace-nowrap text-[var(--brand-secondary)]"
          >
            and
          </span>

          {/* "Accelerate with AI." */}
          <a
            href="#strategy-engineering"
            style={{
              animationDelay: '180ms',
              transform: `translateX(${-collapseT * 8}px)`,
            }}
            className="hero-word-animate hero-word-group group inline-block text-[var(--text-primary)] hover:text-[var(--accent-blue)] transition-colors duration-300"
          >
            <span>Accelerate with AI.</span>
            <WavyUnderline />
          </a>
        </h1>

        {/* Flying Shatter Shards Centered at "the routine." */}
        {burstT > 0.02 && burstT < 0.98 && (
          <div
            className="pointer-events-none absolute z-20"
            style={{ left: `${targetPos.x}px`, top: `${targetPos.y}px` }}
          >
            {shards.map((s) => (
              <span
                key={s.id}
                style={{
                  position: 'absolute',
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  backgroundColor: s.isTri ? 'transparent' : s.color,
                  borderLeft: s.isTri ? `${s.size / 2}px solid transparent` : undefined,
                  borderRight: s.isTri ? `${s.size / 2}px solid transparent` : undefined,
                  borderBottom: s.isTri ? `${s.size}px solid ${s.color}` : undefined,
                  transform: `translate3d(${s.dx * burstT}px, ${
                    s.dy * burstT
                  }px, 0) rotate(${s.rot * burstT}deg)`,
                  opacity: Math.sin(burstT * Math.PI),
                }}
              />
            ))}
          </div>
        )}

        {/* Semi-Truck Driving Directly Through "the routine." */}
        {truckVisible && (
          <div
            aria-hidden="true"
            style={{
              left: `${truckCenterX - truckW / 2}px`,
              top: `${truckCenterY - truckH / 2}px`,
              width: `${truckW}px`,
              transform: `rotate(-14deg) scale(${0.92 + Math.sin(driveT * Math.PI) * 0.18})`,
            }}
            className="pointer-events-none absolute z-30 will-change-transform"
          >
            {/* Tire Smoke / Dust Trail */}
            <div className="absolute -left-24 bottom-3 flex items-center gap-2 opacity-70">
              <span className="w-20 h-3 rounded-full bg-gradient-to-l from-[var(--text-muted)]/45 to-transparent blur-[3px]" />
              <span className="w-12 h-4 rounded-full bg-[var(--text-muted)]/25 blur-[4px]" />
            </div>

            {/* Stylized Semi-Truck Cab SVG */}
            <svg
              width={truckW}
              height={truckH}
              viewBox="0 0 300 165"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_24px_32px_rgba(8,28,84,0.35)] w-full h-auto"
            >
              {/* Chassis */}
              <rect x="20" y="112" width="248" height="16" rx="4" fill="#081c54" />
              {/* Trailer / Sleeper Cab */}
              <rect x="34" y="28" width="132" height="88" rx="10" fill="#002ca0" />
              <rect x="44" y="42" width="44" height="24" rx="4" fill="#1368f6" opacity="0.45" />
              {/* Orange Accent Stripe */}
              <rect x="34" y="96" width="218" height="9" rx="2" fill="#f2652f" />
              {/* Front Hood & Engine */}
              <path
                d="M166 56H228C242 56 254 66 258 80L264 112H166V56Z"
                fill="#002ca0"
              />
              {/* Windshield */}
              <path d="M166 36H202L218 58H166V36Z" fill="#081c54" />
              <path d="M170 40H199L212 56H170V40Z" fill="#7dd3fc" opacity="0.85" />
              {/* Grille & Headlight */}
              <rect x="246" y="72" width="14" height="30" rx="3" fill="#e2e8f4" />
              <rect x="252" y="96" width="12" height="8" rx="2" fill="#edad4f" />
              {/* Exhaust Stack */}
              <rect x="150" y="14" width="8" height="44" rx="3" fill="#7a869a" />
              {/* Wheels */}
              {[
                { cx: 64, r: 22 },
                { cx: 114, r: 22 },
                { cx: 228, r: 22 },
              ].map((w, idx) => (
                <g key={idx}>
                  <circle cx={w.cx} cy="130" r={w.r} fill="#081c54" />
                  <circle cx={w.cx} cy="130" r={w.r * 0.55} fill="#cbd5e1" />
                  <circle cx={w.cx} cy="130" r={w.r * 0.22} fill="#f2652f" />
                </g>
              ))}
            </svg>
          </div>
        )}

        {/* Rotating Circular Showreel Button */}
        <button
          type="button"
          onClick={onOpenShowreel}
          aria-label="Watch our showreel"
          style={{
            opacity: 1 - remap(progress, 0.1, 0.35) * 0.35,
            transform: `scale(${1 - remap(progress, 0.1, 0.45) * 0.08})`,
          }}
          className="showreel-btn-entrance mt-20 sm:mt-28 relative w-[128px] h-[128px] flex items-center justify-center group cursor-pointer z-10"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full animate-spin-slow text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors"
          >
            <defs>
              <path
                id="showreelCirclePath"
                d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
              />
            </defs>
            <text fill="currentColor" fontSize="9.5" fontWeight="600" letterSpacing="2.2">
              <textPath href="#showreelCirclePath" startOffset="0%">
                Watch our showreel • Watch our showreel •
              </textPath>
            </text>
          </svg>
          <span className="absolute w-12 h-12 rounded-full bg-[var(--bg-secondary)] group-hover:bg-[var(--accent-blue)] text-[var(--text-primary)] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:scale-110">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </span>
        </button>

        {/* Subtle Scroll Hint at Progress = 0 */}
        <div
          style={{ opacity: 1 - remap(progress, 0, 0.12) }}
          className="absolute bottom-6 text-[12px] tracking-widest uppercase text-[var(--text-muted)] pointer-events-none"
        >
          Scroll to transform
        </div>
      </div>
    </section>
  );
};
