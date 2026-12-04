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

const NITRO_STREAKS = [
  { top: '4%', width: '78%', height: '3px', opacity: 0.75, blur: '1px', color: 'rgba(59, 130, 246, 0.85)' },
  { top: '14%', width: '96%', height: '6px', opacity: 0.9, blur: '1.5px', color: 'rgba(19, 104, 246, 0.95)' },
  { top: '27%', width: '68%', height: '2.5px', opacity: 0.65, blur: '0.8px', color: 'rgba(96, 165, 250, 0.8)' },
  { top: '38%', width: '100%', height: '8px', opacity: 0.95, blur: '2px', color: 'rgba(37, 99, 235, 0.95)' },
  { top: '53%', width: '84%', height: '4px', opacity: 0.8, blur: '1px', color: 'rgba(19, 104, 246, 0.9)' },
  { top: '65%', width: '92%', height: '7px', opacity: 0.85, blur: '1.8px', color: 'rgba(59, 130, 246, 0.9)' },
  { top: '79%', width: '74%', height: '3px', opacity: 0.7, blur: '1px', color: 'rgba(96, 165, 250, 0.85)' },
  { top: '90%', width: '88%', height: '4px', opacity: 0.6, blur: '1.5px', color: 'rgba(37, 99, 235, 0.75)' },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const remap = (v: number, inMin: number, inMax: number) =>
  clamp01((v - inMin) / (inMax - inMin));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Wheel layers cut from public/us_truck.png (1672 x 941). Each entry is an ellipse
// [centerX, centerY, radiusX, radiusY] in image pixels. The rim and the hub (offset by the
// wheel's dish) spin as separate layers so the bolt holes and lug nuts turn naturally.
const TRUCK_IMG_W = 1672;
const TRUCK_IMG_H = 941;
type Ellipse = [number, number, number, number];
const TRUCK_WHEELS: { id: string; rim: Ellipse; hub: Ellipse }[] = [
  { id: 'drive1', rim: [563, 610.5, 12.5, 31], hub: [569, 609.5, 7, 14] },
  { id: 'drive2', rim: [612, 613, 13, 32.5], hub: [620, 610.5, 7, 14.5] },
  { id: 'front', rim: [889, 631, 22, 41.5], hub: [882.5, 630.5, 14, 22.5] },
];
const WHEEL_TURNS = 9; // full wheel rotations across the whole drive

const SpinningWheelLayer: React.FC<{ src: string; ellipse: Ellipse; angle: number }> = ({
  src,
  ellipse,
  angle,
}) => {
  const [cx, cy, rx, ry] = ellipse;
  const stretch = ry / rx; // sprite is stored as a circle, squashed back into the wheel's ellipse
  return (
    <span
      className="absolute block"
      style={{
        left: `${((cx - rx) / TRUCK_IMG_W) * 100}%`,
        top: `${((cy - ry) / TRUCK_IMG_H) * 100}%`,
        width: `${((2 * rx) / TRUCK_IMG_W) * 100}%`,
        height: `${((2 * ry) / TRUCK_IMG_H) * 100}%`,
      }}
    >
      <img
        src={src}
        alt=""
        draggable={false}
        className="absolute top-0 h-full max-w-none select-none will-change-transform"
        style={{
          width: `${stretch * 100}%`,
          left: `${((1 - stretch) / 2) * 100}%`,
          transform: `scaleX(${1 / stretch}) rotate(${angle}deg)`,
        }}
      />
    </span>
  );
};

export const HeroTruckScroll: React.FC<HeroTruckScrollProps> = ({ onOpenShowreel }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const routineRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);
  const [nitro, setNitro] = useState(0);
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
    let decayId: number | null = null;
    let prevP = 0;
    let nitroVal = 0;

    const tickNitroDecay = () => {
      nitroVal *= 0.88;
      if (nitroVal < 0.01) {
        nitroVal = 0;
        setNitro(0);
        decayId = null;
        return;
      }
      setNitro(nitroVal);
      decayId = requestAnimationFrame(tickNitroDecay);
    };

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
      const delta = Math.abs(p - prevP);
      prevP = p;
      setProgress(p);

      if (delta > 0.0002 && p > 0.01 && p < 0.78) {
        nitroVal = Math.min(1, Math.max(nitroVal, 0.45) + delta * 18);
        setNitro(nitroVal);
        if (decayId === null) {
          decayId = requestAnimationFrame(tickNitroDecay);
        }
      }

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
      if (decayId !== null) cancelAnimationFrame(decayId);
    };
  }, []);

  const routineLetters = useMemo(() => 'the routine.'.split(''), []);

  // Deterministic broken-letter fragments per character so each letter shatters on truck impact
  const letterFragments = useMemo(() => {
    const shapes = [
      'polygon(10% 0%, 100% 18%, 78% 100%, 0% 76%)',
      'polygon(48% 0%, 100% 68%, 12% 100%)',
      'polygon(0% 22%, 86% 0%, 100% 84%, 22% 100%)',
      'polygon(20% 0%, 95% 35%, 65% 100%, 0% 60%)',
      'polygon(0% 0%, 100% 28%, 58% 100%)',
    ];
    return routineLetters.map((_, charIdx) =>
      Array.from({ length: 6 }).map((__, fragIdx) => {
        const seed = charIdx * 17 + fragIdx * 31;
        const spread = ((seed % 100) / 100 - 0.5) * 2; // -1..1
        return {
          ox: ((seed * 7) % 22) - 11,
          oy: ((seed * 13) % 34) - 17,
          vx: 55 + ((seed * 19) % 115),
          vy: spread * 75 - 45,
          gravity: 85 + ((seed * 11) % 60),
          rot: spread * (240 + ((seed * 23) % 220)),
          w: 6 + (seed % 9),
          h: 5 + ((seed * 3) % 8),
          clipPath: shapes[(charIdx + fragIdx) % shapes.length],
          isAccent: fragIdx === 5 && charIdx % 2 === 0,
        };
      })
    );
  }, [routineLetters]);

  // Drive progress: 0.02 -> 0.75 moves truck diagonally bottom-left -> through "the routine." -> top-right
  const driveT = remap(progress, 0.02, 0.75);
  const truckW = targetPos.w < 640 ? 300 : 520;
  const truckH = Math.round(truckW * (941 / 1672));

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

  const truckVisible = progress > 0.01 && progress < 0.78;

  // Wheels roll clockwise in step with how far the truck has driven
  const wheelAngle = driveT * 360 * WHEEL_TURNS;

  // Width collapse & "and" appearance happen right after the truck clears "the routine."
  const collapseT = easeOutCubic(remap(progress, 0.48, 0.80));
  const andT = easeOutCubic(remap(progress, 0.64, 0.88));

  return (
    <section ref={wrapperRef} className="relative h-[420vh]">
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
                const letterT = easeOutCubic(remap(driveT, hitStart, hitStart + 0.26));
                const dir = idx % 2 === 0 ? -1 : 1;
                const dx = letterT * (28 + idx * 4);
                const dy = letterT * (dir * 14 - 10);
                const rot = letterT * dir * 18;
                const letterOpacity = Math.max(0, 1 - letterT * 2.4);
                const fragOpacity = letterT > 0.02 && letterT < 0.98 ? Math.sin(letterT * Math.PI) : 0;
                return (
                  <span key={idx} className="relative inline-block">
                    <span
                      style={{
                        display: 'inline-block',
                        transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) skewX(${letterT * dir * 16}deg) scale(${1 - letterT * 0.35})`,
                        opacity: letterOpacity,
                      }}
                      className="text-[var(--text-primary)]"
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>

                    {ch !== ' ' && fragOpacity > 0 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 z-40"
                      >
                        {letterFragments[idx].map((f, fIdx) => (
                          <span
                            key={fIdx}
                            style={{
                              position: 'absolute',
                              left: `${f.ox}px`,
                              top: `${f.oy}px`,
                              width: `${f.w}px`,
                              height: `${f.h}px`,
                              clipPath: f.clipPath,
                              backgroundColor: f.isAccent ? '#1368f6' : 'var(--text-primary)',
                              transform: `translate3d(${f.vx * letterT}px, ${f.vy * letterT + f.gravity * letterT * letterT}px, 0) rotate(${f.rot * letterT}deg) scale(${1 - letterT * 0.45})`,
                              opacity: fragOpacity,
                            }}
                          />
                        ))}
                      </span>
                    )}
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
            {/* Nitro Blue Speed Lines — visible & stretched dynamically while scrolling */}
            {nitro > 0.01 && (
              <div
                aria-hidden="true"
                style={{
                  left: '-14%',
                  top: '43%',
                  width: '32%',
                  height: '24%',
                  opacity: nitro,
                  transform: `rotate(-5deg) scaleX(${0.55 + nitro * 0.65})`,
                  transformOrigin: 'right center',
                }}
                className="pointer-events-none absolute z-0"
              >
                {NITRO_STREAKS.map((streak, idx) => (
                  <span
                    key={idx}
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: streak.top,
                      width: streak.width,
                      height: streak.height,
                      opacity: streak.opacity,
                      filter: `blur(${streak.blur})`,
                      background: `linear-gradient(to left, ${streak.color}, rgba(59, 130, 246, 0.35) 55%, transparent)`,
                      borderRadius: '9999px',
                    }}
                  />
                ))}
              </div>
            )}

            {/* Semi-Truck Image (transparent PNG from public/us_truck_2.png) with live spinning wheels */}
            <div className="relative z-10 drop-shadow-[0_24px_32px_rgba(8,28,84,0.35)]">
              <img
                src={`${import.meta.env.BASE_URL}us_truck_2.png`}
                alt=""
                width={truckW}
                height={truckH}
                draggable={false}
                decoding="async"
                className="block w-full h-auto select-none"
              />
              {TRUCK_WHEELS.map((w) => (
                <React.Fragment key={w.id}>
                  <SpinningWheelLayer
                    src={`${import.meta.env.BASE_URL}wheels/${w.id}_rim.webp`}
                    ellipse={w.rim}
                    angle={wheelAngle}
                  />
                  <SpinningWheelLayer
                    src={`${import.meta.env.BASE_URL}wheels/${w.id}_hub.webp`}
                    ellipse={w.hub}
                    angle={wheelAngle}
                  />
                </React.Fragment>
              ))}
            </div>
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
