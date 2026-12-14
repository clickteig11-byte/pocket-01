import React, { useEffect, useRef, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  CAMERA_COLORWAYS,
  CameraColorwayId,
  ColorwayTheme,
  FILM_PACKS,
} from '../data/pocketData';

interface ColorwayAndFilmProps {
  theme: ColorwayTheme;
  activeColorway: CameraColorwayId;
  onSelectColorway: (id: CameraColorwayId) => void;
  selectedFilmId: string;
  onSelectFilmId: (id: string) => void;
  onAddBundle: () => void;
}

export const ColorwayAndFilm: React.FC<ColorwayAndFilmProps> = ({
  theme,
  activeColorway,
  onSelectColorway,
  selectedFilmId,
  onSelectFilmId,
  onAddBundle,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const previewImgRef = useRef<HTMLImageElement>(null);
  const [visible, setVisible] = useState(false);

  const colorway = CAMERA_COLORWAYS.find((c) => c.id === activeColorway) ?? CAMERA_COLORWAYS[0];
  const film = FILM_PACKS.find((f) => f.id === selectedFilmId) ?? FILM_PACKS[0];
  const bundleTotal = colorway.price + film.price;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.4)) / vh));

        if (leftCardRef.current) {
          leftCardRef.current.style.transform = `translate3d(0, ${(progress * -14).toFixed(2)}px, 0) rotate(${(progress * -0.7).toFixed(2)}deg)`;
        }
        if (rightCardRef.current) {
          rightCardRef.current.style.transform = `translate3d(0, ${(progress * 14).toFixed(2)}px, 0) rotate(${(progress * 0.7).toFixed(2)}deg)`;
        }
        if (previewImgRef.current) {
          previewImgRef.current.style.transform = `translate3d(0, ${(progress * -10).toFixed(2)}px, 0) rotate(${(progress * 4.5).toFixed(2)}deg) scale(${(1 + Math.abs(progress) * 0.03).toFixed(3)})`;
        }
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="film"
      ref={sectionRef}
      className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b scroll-mt-16 transition-colors duration-300"
      style={{
        backgroundColor: theme.canvasBg,
        borderColor: theme.border,
      }}
    >
      <div className="max-w-[1380px] mx-auto">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 transition-[opacity,transform] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div>
            <h2
              className="font-fredoka font-bold text-5xl sm:text-6xl lg:text-[5.25rem] xl:text-[5.75rem] uppercase leading-[0.9] tracking-tight transition-colors duration-300"
              style={{ color: theme.headline }}
            >
              PICK YOUR SHELL &amp; ZINK PAPER
            </h2>
            <p
              className="mt-3 text-xs sm:text-sm max-w-[56ch] leading-relaxed"
              style={{ color: theme.inkMuted }}
            >
              Every POCKET 01 includes a braided USB-C cable, silicone wrist strap, and 10 sticky-back sheets out of the box.
            </p>
          </div>
          <div
            className="inline-flex items-center gap-2 text-xs font-bold tracking-wider tabular-nums px-3 py-1.5 rounded-xl border-2 border-[#111827] transition-colors duration-300"
            style={{
              backgroundColor: theme.surfaceBg,
              color: theme.ink,
              boxShadow: '0 3px 0 #111827',
            }}
          >
            <span
              className="w-2.5 h-2.5 rounded-sm border border-[#111827] shrink-0"
              style={{ backgroundColor: theme.badgeBg }}
              aria-hidden="true"
            />
            <span>BATCH 02 // ZERO-INK THERMAL CARTRIDGES</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Colorway Preview */}
          <div
            className={`lg:col-span-6 flex transition-[opacity,transform] duration-700 delay-75 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div
              ref={leftCardRef}
              className="w-full rounded-2xl border-2 border-[#111827] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 will-change-transform"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 6px 0 #111827',
              }}
            >
            <div className="flex items-center justify-between gap-4">
              <div>
                <span
                  className="inline-block text-[11px] font-bold tracking-wider px-3 py-1 rounded-lg border-2 border-[#111827]"
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeText,
                    boxShadow: '0 2px 0 #111827',
                  }}
                >
                  {colorway.badge}
                </span>
                <h3
                  className="mt-3 font-fredoka font-bold text-3xl tracking-tight transition-colors duration-300"
                  style={{ color: theme.ink }}
                >
                  {colorway.name}
                </h3>
                <p className="mt-1 text-xs" style={{ color: theme.inkMuted }}>
                  {colorway.subtitle}
                </p>
              </div>
              <div
                className="text-right font-bold text-2xl tabular-nums transition-colors duration-300"
                style={{ color: theme.primary }}
              >
                ${colorway.price}
              </div>
            </div>

            <div
              className="my-6 aspect-[4/3] drafting-grid rounded-xl border-2 border-[#111827] flex items-center justify-center p-6 overflow-hidden transition-colors duration-300"
            >
              <img
                ref={previewImgRef}
                src={colorway.image}
                alt={`POCKET 01 ${colorway.name} colorway`}
                className="w-full h-full object-contain transition-transform duration-300 hover:scale-105 will-change-transform"
                style={{ filter: 'drop-shadow(0 22px 26px rgba(17, 24, 39, 0.22))' }}
              />
            </div>

            <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Select camera edition">
              {CAMERA_COLORWAYS.map((c) => {
                const active = c.id === activeColorway;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelectColorway(c.id)}
                    className="p-3 rounded-xl border-2 border-[#111827] text-left transition-all duration-150 flex items-center justify-between gap-2 active:translate-y-[3px]"
                    style={{
                      backgroundColor: active ? theme.surfaceTint : theme.surfaceBg,
                      boxShadow: active ? '0 4px 0 #111827' : '0 2px 0 #111827',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-5 h-5 rounded-md border-2 border-[#111827] shrink-0"
                        style={{ backgroundColor: c.swatchHex }}
                      />
                      <span
                        className="text-[11px] font-bold leading-tight truncate"
                        style={{ color: theme.ink }}
                      >
                        {c.name.split(' ')[0]}
                      </span>
                    </div>
                    {active && (
                      <span
                        className="w-2.5 h-2.5 rounded-sm border border-[#111827] shrink-0"
                        style={{ backgroundColor: theme.badgeBg }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            </div>
          </div>

          {/* Right: ZINK Sticky-Back Cartridge Add-On Builder */}
          <div
            className={`lg:col-span-6 flex transition-[opacity,transform] duration-700 delay-150 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div
              ref={rightCardRef}
              className="w-full rounded-2xl border-2 border-[#111827] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 will-change-transform"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 6px 0 #111827',
              }}
            >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3
                  className="font-fredoka font-bold text-2xl sm:text-3xl tracking-tight"
                  style={{ color: theme.ink }}
                >
                  ADD ZINK STICKY FILM
                </h3>
                <span
                  className="text-[11px] font-bold tracking-wider px-2.5 py-1 rounded-lg border-2 border-[#111827] transition-colors duration-300"
                  style={{
                    backgroundColor: theme.id === 'chalk' ? theme.badgeBg : theme.surfaceTint,
                    color: theme.id === 'chalk' ? theme.badgeText : theme.primary,
                    boxShadow: '0 2px 0 #111827',
                  }}
                >
                  NO INK RIBBONS
                </span>
              </div>

              <div className="space-y-3" role="radiogroup" aria-label="Select ZINK paper add-on">
                {FILM_PACKS.map((pack) => {
                  const selected = pack.id === selectedFilmId;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => onSelectFilmId(pack.id)}
                      className="w-full text-left p-4 rounded-xl border-2 border-[#111827] transition-all duration-150 flex items-center justify-between gap-4 hover:-translate-y-0.5 active:translate-y-[2px]"
                      style={{
                        backgroundColor: selected ? theme.surfaceTint : theme.surfaceBg,
                        boxShadow: selected ? '0 4px 0 #111827' : '0 2px 0 #111827',
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="mt-0.5 w-5 h-5 rounded-md border-2 border-[#111827] flex items-center justify-center shrink-0 transition-colors duration-200"
                          style={{
                            backgroundColor: selected ? theme.primary : 'transparent',
                            color: theme.id === 'chalk' ? theme.badgeBg : theme.primaryText,
                          }}
                        >
                          {selected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold" style={{ color: theme.ink }}>
                            {pack.name} ({pack.sheets} Sheets)
                          </div>
                          <div className="mt-0.5 text-[11px]" style={{ color: theme.inkMuted }}>
                            {pack.note}
                          </div>
                        </div>
                      </div>
                      <span
                        className="text-xs sm:text-sm font-bold tabular-nums shrink-0"
                        style={{ color: theme.primary }}
                      >
                        {pack.price === 0 ? 'INCLUDED' : `+$${pack.price}`}
                      </span>
                    </button>
                  );
                })}
              </div>
              {/* ZINK Thermal Layer & Peel-Back Spec Strip */}
              <div
                className="mt-5 rounded-xl border-2 border-[#111827] p-3.5 drafting-grid transition-colors duration-300"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] font-bold tracking-wider" style={{ color: theme.ink }}>
                    ZINK® CRYSTAL STACK // ZERO INK
                  </span>
                  <span
                    className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-md border border-[#111827]"
                    style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                  >
                    2×3&quot; PEEL-BACK
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { code: 'Y / M / C', label: 'DYE CRYSTALS', dot: '#FFB800' },
                    { code: '313×400', label: 'THERMAL DPI', dot: '#2563EB' },
                    { code: '100%', label: 'WATERPROOF', dot: '#111827' },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-lg border-2 border-[#111827] px-2.5 py-2 transition-colors duration-300"
                      style={{ backgroundColor: theme.surfaceBg }}
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-sm border border-[#111827] shrink-0"
                          style={{ backgroundColor: spec.dot }}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-bold tabular-nums" style={{ color: theme.ink }}>
                          {spec.code}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[9px] font-bold tracking-wider" style={{ color: theme.inkMuted }}>
                        {spec.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="mt-6 pt-5 border-t-2 space-y-4 transition-colors duration-300"
              style={{ borderColor: '#111827' }}
            >
              <div className="flex items-center justify-between gap-4 text-xs sm:text-sm font-bold" style={{ color: theme.ink }}>
                <span>BUNDLE SUMMARY ({colorway.name.toUpperCase()} + {film.sheets} SHEETS)</span>
                <span className="text-lg tabular-nums shrink-0" style={{ color: theme.primary }}>
                  ${bundleTotal}
                </span>
              </div>

              <button
                type="button"
                onClick={onAddBundle}
                className="w-full tactile-btn font-bold text-sm tracking-wider py-4 rounded-xl inline-flex items-center justify-center gap-2 tabular-nums"
              >
                <Sparkles
                  className="w-4 h-4"
                  style={{ color: theme.id === 'chalk' ? theme.badgeBg : theme.ctaText }}
                />
                <span>PRE-ORDER BUNDLE — ${bundleTotal}</span>
              </button>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
