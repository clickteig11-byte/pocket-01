import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { ColorwayTheme } from '../data/pocketData';

interface NavbarProps {
  theme: ColorwayTheme;
  cartCount: number;
  onScrollTo: (id: string) => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, cartCount, onScrollTo, onOpenCart }) => {
  return (
    <header
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-colors duration-300"
      style={{
        backgroundColor: theme.navBg,
        borderColor: theme.border,
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 group focus:outline-none"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 28"
            className="w-7 h-5 shrink-0 transition-colors duration-300"
            style={{ color: theme.headline }}
            fill="currentColor"
          >
            <rect x="1" y="4" width="34" height="22" rx="5" />
            <rect x="6" y="1" width="9" height="4" rx="1.5" />
            <circle cx="18" cy="15" r="6" fill={theme.canvasBg} />
            <circle cx="18" cy="15" r="2.8" fill={theme.headline} />
            <circle cx="29" cy="9" r="1.6" fill={theme.badgeBg} />
          </svg>
          <span
            className="font-fredoka font-bold text-xl sm:text-2xl tracking-tight transition-colors duration-300"
            style={{ color: theme.headline }}
          >
            POCKET 01
          </span>
        </a>

        <div
          className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-bold tracking-wider transition-colors duration-300"
          style={{ color: theme.ink }}
        >
          <button
            type="button"
            onClick={() => onScrollTo('specs')}
            className="transition-opacity duration-150 hover:opacity-75"
          >
            SPECS
          </button>
          <span className="hidden sm:inline" style={{ color: theme.border }}>
            |
          </span>
          <button
            type="button"
            onClick={() => onScrollTo('film')}
            className="transition-opacity duration-150 hover:opacity-75"
          >
            FILM
          </button>
          <span className="hidden sm:inline" style={{ color: theme.border }}>
            |
          </span>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 transition-opacity duration-150 hover:opacity-80"
          >
            <span>PRE-ORDER</span>
            {cartCount > 0 ? (
              <span
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full tabular-nums transition-colors duration-300"
                style={{
                  backgroundColor: theme.primary,
                  color: theme.primaryText,
                }}
              >
                <ShoppingBag className="w-3 h-3" style={{ color: theme.id === 'chalk' ? theme.badgeBg : theme.primaryText }} />
                {cartCount}
              </span>
            ) : (
              <span
                className="w-2.5 h-2.5 rounded-full inline-block transition-colors duration-300"
                style={{
                  backgroundColor: theme.id === 'marigold' ? 'rgba(37, 99, 235, 0.30)' : theme.badgeBg,
                  boxShadow: theme.id === 'chalk' ? '0 0 0 1.5px #111827' : undefined,
                }}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};
