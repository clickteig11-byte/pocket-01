import React, { useEffect, useRef, useState } from 'react';
import { CAMERA_SPECS, ColorwayTheme, FILM_FILTERS } from '../data/pocketData';

interface SpecsSectionProps {
  theme: ColorwayTheme;
}

export const SpecsSection: React.FC<SpecsSectionProps> = ({ theme }) => {
  const [filterId, setFilterId] = useState(FILM_FILTERS[0].id);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const dialCardRef = useRef<HTMLDivElement>(null);
  const dogStickerRef = useRef<HTMLImageElement>(null);
  const friendsStickerRef = useRef<HTMLImageElement>(null);

  const activeFilter = FILM_FILTERS.find((f) => f.id === filterId) ?? FILM_FILTERS[0];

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
        const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.45)) / vh));

        if (dialCardRef.current) {
          dialCardRef.current.style.transform = `translate3d(0, ${(progress * -16).toFixed(2)}px, 0) rotate(${(progress * 0.85).toFixed(2)}deg)`;
        }
        if (dogStickerRef.current) {
          dogStickerRef.current.style.transform = `translate3d(${(progress * -8).toFixed(2)}px, ${(progress * -10).toFixed(2)}px, 0) rotate(${(-6 - progress * 6).toFixed(2)}deg)`;
        }
        if (friendsStickerRef.current) {
          friendsStickerRef.current.style.transform = `translate3d(${(progress * 8).toFixed(2)}px, ${(progress * 10).toFixed(2)}px, 0) rotate(${(6 + progress * 6).toFixed(2)}deg)`;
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
    <>
      <section
        id="specs"
        ref={sectionRef}
        className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b scroll-mt-16 transition-colors duration-300"
        style={{
          backgroundColor: theme.canvasBg,
          borderColor: theme.border,
        }}
      >
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Hardware Blueprint Specs */}
          <div
            className={`lg:col-span-7 transition-[opacity,transform] duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <h2
              className="font-fredoka font-bold text-5xl sm:text-6xl lg:text-[5.25rem] xl:text-[5.75rem] uppercase leading-[0.9] tracking-tight transition-colors duration-300"
              style={{ color: theme.headline }}
            >
              POCKET HARDWARE BLUEPRINT
            </h2>
            <p
              className="mt-3 text-xs sm:text-sm max-w-[50ch] leading-relaxed mb-8"
              style={{ color: theme.inkMuted }}
            >
              Built around solid polycarbonate shell architecture, zero-ink thermal print heads, and zero-lag optical framing.
            </p>

            <div
              className="rounded-2xl border-2 border-[#111827] overflow-hidden transition-colors duration-300"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 6px 0 #111827',
              }}
            >
              {CAMERA_SPECS.map((row, idx) => (
                <div
                  key={row.label}
                  className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 transition-[opacity,transform,background-color] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                  style={{
                    borderBottom: idx < CAMERA_SPECS.length - 1 ? '2px solid #111827' : 'none',
                    transitionDelay: visible ? `${80 + idx * 55}ms` : '0ms',
                  }}
                >
                  <div>
                    <div
                      className="text-[11px] font-bold tracking-wider transition-colors duration-300"
                      style={{ color: theme.primary }}
                    >
                      {row.label}
                    </div>
                    <div className="mt-1 text-xs" style={{ color: theme.inkMuted }}>
                      {row.detail}
                    </div>
                  </div>
                  <div
                    className="text-xs sm:text-sm font-bold sm:text-right shrink-0"
                    style={{ color: theme.ink }}
                  >
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Viewfinder Sticker Dial Preview + In The Box */}
          <div
            className={`lg:col-span-5 flex flex-col gap-6 transition-[opacity,transform] duration-700 delay-150 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div
              ref={dialCardRef}
              className="rounded-2xl border-2 border-[#111827] p-6 sm:p-7 transition-colors duration-300 will-change-transform"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 6px 0 #111827',
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-fredoka font-bold text-2xl tracking-tight" style={{ color: theme.ink }}>
                  4-STOCK FILM DIAL
                </h3>
                <span
                  className="text-[11px] font-bold px-2.5 py-1 rounded-lg border-2 border-[#111827]"
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeText,
                  }}
                >
                  TAP TO PREVIEW
                </span>
              </div>

              <div
                className="drafting-grid rounded-xl border-2 border-[#111827] p-4 sm:p-5 flex flex-col items-center gap-3 overflow-hidden transition-colors duration-300"
              >
                <div className="flex items-center justify-center gap-3 sm:gap-4 w-full">
                  <img
                    ref={dogStickerRef}
                    src="/assets/sticker-polaroid-dog.png"
                    alt="Dog sticker preview with active film stock filter"
                    className="w-28 sm:w-36 h-auto object-contain -rotate-6 transition-all duration-200 will-change-transform"
                    style={{
                      filter: `${activeFilter.css} drop-shadow(0 12px 16px rgba(17,24,39,0.18))`,
                    }}
                  />
                  <img
                    ref={friendsStickerRef}
                    src="/assets/sticker-polaroid-friends.png"
                    alt="Friends sticker preview with active film stock filter"
                    className="w-28 sm:w-36 h-auto object-contain rotate-6 transition-all duration-200 will-change-transform"
                    style={{
                      filter: `${activeFilter.css} drop-shadow(0 12px 16px rgba(17,24,39,0.18))`,
                    }}
                  />
                </div>
                <div
                  className="w-full rounded-lg border-2 border-[#111827] px-3 py-1.5 text-[10px] font-bold tracking-wider text-center transition-colors duration-300"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    color: theme.primary,
                  }}
                >
                  {activeFilter.profile}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {FILM_FILTERS.map((f) => {
                  const active = f.id === filterId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilterId(f.id)}
                      className="tactile-keycap py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2"
                      style={{
                        backgroundColor: active ? theme.primary : theme.canvasBg,
                        color: active ? theme.primaryText : theme.ink,
                      }}
                    >
                      {active && (
                        <span
                          className="w-2.5 h-2.5 rounded-sm border border-[#111827] shrink-0"
                          style={{ backgroundColor: theme.badgeBg }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In The Box Hardware Kit Card */}
            <div
              className="rounded-2xl border-2 border-[#111827] p-5 sm:p-6 transition-colors duration-300"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 6px 0 #111827',
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="font-fredoka font-bold text-lg tracking-tight" style={{ color: theme.ink }}>
                  IN THE BOX // $149 KIT
                </span>
                <span className="text-[10px] font-bold tracking-wider" style={{ color: theme.primary }}>
                  READY TO SHOOT
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { item: 'POCKET 01 BODY', spec: '185g Polycarbonate' },
                  { item: '10× ZINK SHEETS', spec: 'Starter Cartridge' },
                  { item: 'BRAIDED USB-C', spec: '1.2m Fast Charge' },
                  { item: 'WRIST STRAP', spec: 'Matte Silicone' },
                ].map((box) => (
                  <div
                    key={box.item}
                    className="rounded-xl border-2 border-[#111827] px-3 py-2.5 transition-colors duration-300"
                    style={{ backgroundColor: theme.canvasBg }}
                  >
                    <div className="text-[11px] font-bold" style={{ color: theme.ink }}>
                      {box.item}
                    </div>
                    <div className="text-[10px] mt-0.5" style={{ color: theme.inkMuted }}>
                      {box.spec}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        className="py-10 px-5 sm:px-8 lg:px-12 text-xs border-t-2 border-[#111827] transition-colors duration-300"
        style={{
          backgroundColor: theme.footerBg,
          color: theme.footerText,
        }}
      >
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="font-fredoka font-bold text-xl tracking-tight">POCKET 01 LABS</span>
            <span
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-lg border-2 border-[#111827]"
              style={{
                backgroundColor: theme.footerAccentBg,
                color: theme.footerAccentText,
              }}
            >
              BATCH 02
            </span>
          </div>
          <div className="flex flex-wrap gap-5 opacity-90">
            <span>2-SEC THERMAL ZINK</span>
            <span>ZERO INK CARTRIDGES</span>
            <span>© 2026 POCKET LABS</span>
          </div>
        </div>
      </footer>
    </>
  );
};
