import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { ColorwayAndFilm } from './components/ColorwayAndFilm';
import { SpecsSection } from './components/SpecsSection';
import { CartDrawer, PocketCartItem } from './components/CartDrawer';
import {
  CAMERA_COLORWAYS,
  CameraColorwayId,
  COLORWAY_THEMES,
  FILM_PACKS,
} from './data/pocketData';

export function App() {
  const [activeColorway, setActiveColorway] = useState<CameraColorwayId>('marigold');
  const [selectedFilmId, setSelectedFilmId] = useState<string>('zink-20');
  const [cart, setCart] = useState<PocketCartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const theme = COLORWAY_THEMES[activeColorway];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', theme.canvasBg);
    root.style.setProperty('--theme-ink', theme.ink);
    root.style.setProperty('--cta-from', theme.ctaFrom);
    root.style.setProperty('--cta-to', theme.ctaTo);
    root.style.setProperty('--cta-bevel', theme.ctaBevel);
    root.style.setProperty('--cta-glow', theme.ctaGlow);
    root.style.setProperty('--cta-text', theme.ctaText);
    document.body.style.backgroundColor = theme.canvasBg;
    document.body.style.color = theme.ink;
  }, [theme]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddBundle = (includeFilm = true) => {
    const colorway = CAMERA_COLORWAYS.find((c) => c.id === activeColorway) ?? CAMERA_COLORWAYS[0];
    const film = FILM_PACKS.find((f) => f.id === selectedFilmId) ?? FILM_PACKS[0];
    const itemPrice = includeFilm ? colorway.price + film.price : colorway.price;
    const itemId = includeFilm ? `${colorway.id}-${film.id}` : `${colorway.id}-camera`;
    const subtitle = includeFilm && film.price > 0
      ? `Includes ${film.name} (${film.sheets} sheets)`
      : 'Includes 10 Starter ZINK Sheets';

    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) => (i.id === itemId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          id: itemId,
          name: `POCKET 01 — ${colorway.name}`,
          subtitle,
          price: itemPrice,
          qty: 1,
          image: colorway.image,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 theme-${activeColorway}`}
      style={{
        backgroundColor: theme.canvasBg,
        color: theme.ink,
        ['--theme-bg' as string]: theme.canvasBg,
        ['--theme-ink' as string]: theme.ink,
        ['--cta-from' as string]: theme.ctaFrom,
        ['--cta-to' as string]: theme.ctaTo,
        ['--cta-bevel' as string]: theme.ctaBevel,
        ['--cta-glow' as string]: theme.ctaGlow,
        ['--cta-text' as string]: theme.ctaText,
      }}
    >
      <Navbar
        theme={theme}
        cartCount={cartCount}
        onScrollTo={scrollTo}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroStage
          theme={theme}
          activeColorway={activeColorway}
          onSelectColorway={setActiveColorway}
          onPreOrder={() => handleAddBundle(false)}
        />

        <ColorwayAndFilm
          theme={theme}
          activeColorway={activeColorway}
          onSelectColorway={setActiveColorway}
          selectedFilmId={selectedFilmId}
          onSelectFilmId={setSelectedFilmId}
          onAddBundle={() => handleAddBundle(true)}
        />

        <SpecsSection theme={theme} />
      </main>

      <CartDrawer
        theme={theme}
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
        onClear={() => setCart([])}
      />
    </div>
  );
}

export default App;
