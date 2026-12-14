import React, { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';
import {
  CAMERA_COLORWAYS,
  CameraColorwayId,
  ColorwayTheme,
} from '../data/pocketData';

interface HeroStageProps {
  theme: ColorwayTheme;
  activeColorway: CameraColorwayId;
  onSelectColorway: (id: CameraColorwayId) => void;
  onPreOrder: () => void;
}

export const HeroStage: React.FC<HeroStageProps> = ({
  theme,
  activeColorway,
  onSelectColorway,
  onPreOrder,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cameraWrapRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const dogRef = useRef<HTMLDivElement>(null);
  const friendsRef = useRef<HTMLDivElement>(null);
  const shutterBoostRef = useRef(0);

  const [flashKey, setFlashKey] = useState(0);
  const [shutterHover, setShutterHover] = useState(false);

  const colorway = CAMERA_COLORWAYS.find((c) => c.id === activeColorway) ?? CAMERA_COLORWAYS[0];

  const handleTestShutter = () => {
    setFlashKey((k) => k + 1);
    const next = shutterBoostRef.current >= 0.95 ? 0.34 : Math.min(1, shutterBoostRef.current + 0.42);
    shutterBoostRef.current = next;
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;
    let curScroll = 0;
    let curPrint = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'coarse') return;
      targetMX = (e.clientX / (window.innerWidth || 1) - 0.5) * 2;
      targetMY = (e.clientY / (window.innerHeight || 1) - 0.5) * 2;
    };

    const tick = () => {
      curMX += (targetMX - curMX) * 0.08;
      curMY += (targetMY - curMY) * 0.08;

      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
        curScroll += (raw - curScroll) * 0.14;
      }

      const targetPrint = Math.min(1, curScroll * 0.95 + shutterBoostRef.current);
      curPrint += (targetPrint - curPrint) * 0.12;

      // Giant background Fredoka typography subtle depth separation
      if (headlineRef.current) {
        const hY = curScroll * 26 - curMY * 6;
        const hX = -curMX * 8;
        const hScale = 1 - curScroll * 0.035;
        headlineRef.current.style.transform = `translate3d(${hX.toFixed(2)}px, ${hY.toFixed(2)}px, 0) scale(${hScale.toFixed(4)})`;
      }

      // Camera 3D mouse + organic scroll tilt (photo strip lives inside this container so it stays locked to the slot)
      if (cameraWrapRef.current) {
        const rx = -curMY * 6.5 + curScroll * 4.5;
        const ry = curMX * 8.5 - curScroll * 3.5;
        const rz = -curScroll * 5.2 + curMX * 1.4;
        const ty = -curScroll * 18 + curMY * 10;
        const sc = 1 + curScroll * 0.038;
        cameraWrapRef.current.style.transform = `perspective(1100px) translate3d(${(curMX * 12).toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      }

      // Printing Photo Strip slides dramatically upward along the slot's +21.4 deg print axis
      if (stripRef.current) {
        const translateYPercent = 30 - curPrint * 42;
        const microTilt = -6.2 + curPrint * 3.8;
        const stripScale = 0.96 + curPrint * 0.06;
        stripRef.current.style.transform = `translate3d(0, ${translateYPercent.toFixed(2)}%, 0) rotate(${microTilt.toFixed(2)}deg) scale(${stripScale.toFixed(3)})`;
      }

      // Flanking instant photo stickers drifting & tilting playfully with organic parallax
      if (dogRef.current) {
        const dogX = -curMX * 20 - curScroll * 28;
        const dogY = -curScroll * 92 - curMY * 14;
        const dogRot = -14 - curScroll * 8.5 + curMX * 2;
        const dogScale = 1 + curScroll * 0.06;
        dogRef.current.style.transform = `translate3d(${dogX.toFixed(2)}px, ${dogY.toFixed(2)}px, 0) rotate(${dogRot.toFixed(2)}deg) scale(${dogScale.toFixed(3)})`;
      }
      if (friendsRef.current) {
        const frX = curMX * 24 + curScroll * 30;
        const frY = -curScroll * 118 + curMY * 16;
        const frRot = 12 + curScroll * 9.5 + curMX * 2;
        const frScale = 1 + curScroll * 0.07;
        friendsRef.current.style.transform = `translate3d(${frX.toFixed(2)}px, ${frY.toFixed(2)}px, 0) rotate(${frRot.toFixed(2)}deg) scale(${frScale.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[165vh] w-full border-b transition-colors duration-300"
      style={{
        backgroundColor: theme.canvasBg,
        borderColor: theme.border,
      }}
    >
      <div className="sticky top-0 h-[100svh] w-full drafting-grid overflow-hidden flex flex-col justify-between pt-20 pb-7 px-5 sm:px-8 lg:px-12">
        {/* Flash pulse overlay when TEST SHUTTER pressed */}
        {flashKey > 0 && (
          <div
            key={flashKey}
            className="flash-burst pointer-events-none fixed inset-0 z-40 bg-white"
            aria-hidden="true"
          />
        )}

        {/* Architectural subtle side frame guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-5 right-5 sm:left-8 sm:right-8 lg:left-10 lg:right-10 max-w-[1380px] mx-auto border-x transition-colors duration-300"
          style={{ borderColor: theme.border }}
        />

        {/* Center Layered Stage */}
        <div className="relative flex-1 flex items-center justify-center">
          {/* Layer 2: Giant Centered Background Fredoka Headline (z-10) */}
          <h1
            ref={headlineRef}
            className="relative z-10 font-fredoka font-bold uppercase text-[clamp(4.8rem,23vw,7rem)] sm:text-[clamp(5.6rem,15.5vw,15rem)] leading-[0.84] tracking-[-0.02em] text-center select-none transition-colors duration-300 will-change-transform"
            style={{ color: theme.headline }}
          >
            {[
              { text: 'SNAP.', delay: '40ms' },
              { text: 'PRINT.', delay: '110ms' },
              { text: 'STICK.', delay: '180ms' },
            ].map((line) => (
              <span key={line.text} className="block overflow-hidden py-[0.02em]">
                <span
                  className="block te-mask-line"
                  style={{ animationDelay: line.delay }}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          {/* Layer 3 & 4 Composite Rig Centered Over Headline (z-20 above z-10 headline) */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div className="relative w-[300px] sm:w-[465px] lg:w-[540px] xl:w-[575px] aspect-[4/3] flex items-center justify-center translate-y-[3%]">
              {/* Choreographed entrance wrapper so cameraWrapRef rAF 3D transform never fights CSS animation */}
              <div
                className="w-full h-full te-camera-in"
                style={{ animationDelay: '160ms' }}
              >
                {/* Layer 4A: Foreground Tactile Camera Body + Slot-Locked Printing Photo Strip */}
                <div
                  ref={cameraWrapRef}
                  className="relative z-20 w-full h-full flex items-center justify-center will-change-transform"
                >
                  <img
                    src={colorway.image}
                    alt={`POCKET 01 ${colorway.name} handheld instant-print camera`}
                    className="relative z-10 w-full h-full object-contain select-none transition-opacity duration-200"
                    style={{
                      filter: 'drop-shadow(0 28px 34px rgba(17, 24, 39, 0.24))',
                    }}
                  />

                  {/* Layer 3: Slot-Clipped Portal aligned directly to camera's top slot (+21.4 deg) */}
                  <div
                    className="absolute z-20 overflow-hidden pointer-events-none flex items-end justify-center"
                    style={{
                      left: '46.5%',
                      bottom: '63.8%',
                      width: '37.4%',
                      height: '108%',
                      transformOrigin: '50% 100%',
                      transform: 'rotate(21.4deg)',
                    }}
                  >
                    <div
                      ref={stripRef}
                      className="w-full origin-bottom will-change-transform"
                      style={{ transform: 'translate3d(0, 30%, 0) rotate(-6.2deg) scale(0.96)' }}
                    >
                      <img
                        src="/assets/photo-strip-curling.png"
                        alt="Three-frame glossy instant photo strip printing from POCKET 01 top slot"
                        className="w-full h-auto object-contain select-none block"
                        style={{
                          filter: 'drop-shadow(0 10px 18px rgba(17, 24, 39, 0.18))',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer 4B: Left Dog Polaroid Sticker (z-25) */}
              <div
                ref={dogRef}
                className="hidden sm:block absolute z-[25] -left-[14%] bottom-[1%] w-[134px] lg:w-[162px] will-change-transform"
                style={{ transform: 'rotate(-14deg)' }}
              >
                <div className="te-sticker-in" style={{ animationDelay: '320ms' }}>
                  <img
                    src="/assets/sticker-polaroid-dog.png"
                    alt="Peeling instant sticker of happy Jack Russell terrier"
                    className="w-full h-auto object-contain select-none"
                    style={{ filter: 'drop-shadow(0 16px 22px rgba(17, 24, 39, 0.22))' }}
                  />
                </div>
              </div>

              {/* Layer 4C: Right Friends Selfie Sticker (z-25) */}
              <div
                ref={friendsRef}
                className="hidden sm:block absolute z-[25] -right-[14%] top-[35%] w-[128px] lg:w-[156px] will-change-transform"
                style={{ transform: 'rotate(12deg)' }}
              >
                <div className="te-sticker-in" style={{ animationDelay: '390ms' }}>
                  <img
                    src="/assets/sticker-polaroid-friends.png"
                    alt="Peeling instant sticker of two smiling friends"
                    className="w-full h-auto object-contain select-none"
                    style={{ filter: 'drop-shadow(0 16px 22px rgba(17, 24, 39, 0.22))' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 5: Bottom Action HUD */}
        <div className="relative z-30 max-w-[1380px] w-full mx-auto flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4">
          {/* Left: Tactile Test Shutter + Quick Shell Color Keycaps */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <div className="te-pop-in" style={{ animationDelay: '380ms' }}>
              <button
                type="button"
                onClick={handleTestShutter}
                onMouseEnter={() => setShutterHover(true)}
                onMouseLeave={() => setShutterHover(false)}
                className="tactile-keycap inline-flex items-center gap-2 font-bold text-xs tracking-wider px-4 py-2.5 rounded-xl"
                style={{
                  backgroundColor: shutterHover ? theme.shutterHoverBg : theme.shutterBg,
                  color: theme.shutterText,
                }}
              >
                <Camera className="w-4 h-4" />
                <span>TEST SHUTTER</span>
              </button>
            </div>

            <div
              role="radiogroup"
              aria-label="Camera edition colorway"
              className="te-pop-in inline-flex items-center gap-2.5 rounded-xl px-3 py-2.5 border-2 border-[#111827] transition-colors duration-300"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 4px 0 #111827',
                animationDelay: '440ms',
              }}
            >
              {CAMERA_COLORWAYS.map((c, idx) => {
                const active = c.id === activeColorway;
                return (
                  <div
                    key={c.id}
                    className="te-pop-in"
                    style={{ animationDelay: `${470 + idx * 45}ms` }}
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={c.name}
                      title={c.name}
                      onClick={() => onSelectColorway(c.id)}
                      className={`relative w-7 h-7 rounded-lg border-2 border-[#111827] flex items-center justify-center transition-all duration-150 active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-[#111827] focus-visible:outline-offset-2 ${
                        active ? '-translate-y-0.5' : 'hover:-translate-y-0.5 opacity-85 hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: c.swatchHex,
                        boxShadow: active ? '0 3px 0 #111827' : '0 2px 0 #111827',
                      }}
                    >
                      {active && (
                        <span
                          className="w-2.5 h-2.5 rounded-sm border border-[#111827]"
                          style={{
                            backgroundColor: c.id === 'chalk' ? '#111827' : '#FFFFFF',
                          }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: ZERO INK Spec Keycap + Tactile 3D Pre-Order CTA */}
          <div className="flex flex-col items-center sm:items-end gap-2.5">
            <div
              className="te-pop-in inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wider border-2 border-[#111827] transition-colors duration-300"
              style={{
                backgroundColor: theme.surfaceBg,
                color: theme.ink,
                boxShadow: '0 3px 0 #111827',
                animationDelay: '460ms',
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-sm border border-[#111827] shrink-0"
                style={{ backgroundColor: theme.badgeBg }}
                aria-hidden="true"
              />
              <span>ZERO INK // 2-SEC PRINT</span>
            </div>

            <div className="te-pop-in" style={{ animationDelay: '520ms' }}>
              <button
                type="button"
                onClick={onPreOrder}
                className="tactile-btn font-bold text-sm sm:text-base tracking-wide px-7 sm:px-9 py-3.5 rounded-xl inline-flex items-center gap-2.5 whitespace-nowrap tabular-nums"
              >
                {theme.id === 'chalk' && (
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-[#111827] shrink-0"
                    style={{ backgroundColor: theme.ctaAccentDot }}
                    aria-hidden="true"
                  />
                )}
                <span>PRE-ORDER — ${colorway.price}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
