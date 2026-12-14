import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { ColorwayTheme } from '../data/pocketData';

interface NavbarProps {
  theme: ColorwayTheme;
  cartCount: number;
  onScrollTo: (id: string) => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, cartCount, onScrollTo, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      const threshold = hero ? Math.max(200, hero.offsetHeight - window.innerHeight * 0.85) : window.innerHeight * 0.85;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header
      className={`te-nav-in fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md border-b-2' : 'border-b-0'
      }`}
      style={{
        backgroundColor: scrolled ? theme.navBg : 'transparent',
        borderColor: scrolled ? '#111827' : 'transparent',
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
          className="inline-flex items-center gap-2.5 group focus:outline-none transition-transform duration-150 active:translate-y-[1px]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 28"
            className="w-7 h-5 shrink-0 transition-all duration-300 group-hover:-rotate-3"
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
            className="transition-all duration-150 hover:opacity-75 active:translate-y-[1px]"
          >
            SPECS
          </button>
          <span className="hidden sm:inline" style={{ color: theme.border }}>
            |
          </span>
          <button
            type="button"
            onClick={() => onScrollTo('film')}
            className="transition-all duration-150 hover:opacity-75 active:translate-y-[1px]"
          >
            FILM
          </button>
          <span className="hidden sm:inline" style={{ color: theme.border }}>
            |
          </span>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 transition-all duration-150 hover:opacity-80 active:translate-y-[1px]"
          >
            <span>PRE-ORDER</span>
            {cartCount > 0 ? (
              <span
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-lg border-2 border-[#111827] tabular-nums transition-colors duration-300"
                style={{
                  backgroundColor: theme.primary,
                  color: theme.primaryText,
                  boxShadow: '0 2px 0 #111827',
                }}
              >
                <ShoppingBag className="w-3 h-3" style={{ color: theme.id === 'chalk' ? theme.badgeBg : theme.primaryText }} />
                {cartCount}
              </span>
            ) : (
              <span
                className="w-2.5 h-2.5 rounded-sm border border-[#111827] inline-block transition-colors duration-300"
                style={{
                  backgroundColor: theme.badgeBg,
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
