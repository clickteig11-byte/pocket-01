import React, { useState } from 'react';
import { CAMERA_SPECS, ColorwayTheme, FILM_FILTERS } from '../data/pocketData';

interface SpecsSectionProps {
  theme: ColorwayTheme;
}

export const SpecsSection: React.FC<SpecsSectionProps> = ({ theme }) => {
  const [filterId, setFilterId] = useState(FILM_FILTERS[0].id);
  const activeFilter = FILM_FILTERS.find((f) => f.id === filterId) ?? FILM_FILTERS[0];

  return (
    <>
      <section
        id="specs"
        className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 border-b scroll-mt-16 transition-colors duration-300"
        style={{
          backgroundColor: theme.canvasBg,
          borderColor: theme.border,
        }}
      >
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Hardware Blueprint Specs */}
          <div className="lg:col-span-7">
            <h2
              className="font-fredoka font-bold text-4xl sm:text-5xl uppercase leading-[0.96] transition-colors duration-300"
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
              className="rounded-3xl border overflow-hidden shadow-sm transition-colors duration-300"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.border,
              }}
            >
              {CAMERA_SPECS.map((row, idx) => (
                <div
                  key={row.label}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors duration-300"
                  style={{
                    borderBottom: idx < CAMERA_SPECS.length - 1 ? `1px solid ${theme.border}` : 'none',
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

          {/* Right: Live Viewfinder Sticker Dial Preview */}
          <div
            className="lg:col-span-5 rounded-3xl border p-6 sm:p-8 shadow-sm transition-colors duration-300"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.border,
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-fredoka font-bold text-2xl" style={{ color: theme.ink }}>
                4-STOCK FILM DIAL
              </h3>
              <span
                className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                style={{
                  backgroundColor: theme.badgeBg,
                  color: theme.badgeText,
                }}
              >
                TAP TO PREVIEW
              </span>
            </div>

            <div
              className="drafting-grid rounded-2xl border p-6 flex items-center justify-center gap-4 transition-colors duration-300"
              style={{ borderColor: theme.border }}
            >
              <img
                src="/assets/sticker-polaroid-dog.png"
                alt="Dog sticker preview with active film stock filter"
                className="w-36 sm:w-44 h-auto object-contain -rotate-6 transition-all duration-200"
                style={{
                  filter: `${activeFilter.css} drop-shadow(0 12px 16px rgba(17,24,39,0.18))`,
                }}
              />
              <img
                src="/assets/sticker-polaroid-friends.png"
                alt="Friends sticker preview with active film stock filter"
                className="w-36 sm:w-44 h-auto object-contain rotate-6 transition-all duration-200"
                style={{
                  filter: `${activeFilter.css} drop-shadow(0 12px 16px rgba(17,24,39,0.18))`,
                }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {FILM_FILTERS.map((f) => {
                const active = f.id === filterId;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterId(f.id)}
                    className="py-2.5 px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors duration-150"
                    style={{
                      backgroundColor: active ? theme.primary : theme.canvasBg,
                      color: active ? theme.primaryText : theme.ink,
                      borderColor: active ? theme.primary : 'rgba(17, 24, 39, 0.15)',
                    }}
                  >
                    {active && (
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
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
        </div>
      </section>

      <footer
        className="py-10 px-5 sm:px-8 lg:px-12 text-xs transition-colors duration-300"
        style={{
          backgroundColor: theme.footerBg,
          color: theme.footerText,
        }}
      >
        <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <span className="font-fredoka font-bold text-xl tracking-tight">POCKET 01 LABS</span>
            <span
              className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full"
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
