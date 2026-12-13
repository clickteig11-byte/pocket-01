export type CameraColorwayId = 'marigold' | 'cobalt' | 'chalk';

export interface CameraColorway {
  id: CameraColorwayId;
  name: string;
  subtitle: string;
  swatchHex: string;
  accentHex: string;
  image: string;
  price: number;
  badge: string;
}

export interface ColorwayTheme {
  id: CameraColorwayId;
  canvasBg: string;
  navBg: string;
  surfaceBg: string;
  surfaceTint: string;
  gridLine: string;
  gridDot: string;
  headline: string;
  primary: string;
  primaryDeep: string;
  primaryText: string;
  ink: string;
  inkMuted: string;
  border: string;
  borderStrong: string;
  badgeBg: string;
  badgeText: string;
  shutterBg: string;
  shutterHoverBg: string;
  shutterText: string;
  shutterBorder: string;
  ctaFrom: string;
  ctaTo: string;
  ctaBevel: string;
  ctaGlow: string;
  ctaText: string;
  ctaAccentDot: string;
  footerBg: string;
  footerText: string;
  footerAccentBg: string;
  footerAccentText: string;
}

export const COLORWAY_THEMES: Record<CameraColorwayId, ColorwayTheme> = {
  marigold: {
    id: 'marigold',
    canvasBg: '#F8F9FA',
    navBg: 'rgba(248, 249, 250, 0.88)',
    surfaceBg: '#FFFFFF',
    surfaceTint: 'rgba(37, 99, 235, 0.06)',
    gridLine: 'rgba(37, 99, 235, 0.11)',
    gridDot: 'rgba(37, 99, 235, 0.24)',
    headline: '#2563EB',
    primary: '#2563EB',
    primaryDeep: '#1D4ED8',
    primaryText: '#FFFFFF',
    ink: '#111827',
    inkMuted: 'rgba(17, 24, 39, 0.72)',
    border: 'rgba(37, 99, 235, 0.18)',
    borderStrong: '#2563EB',
    badgeBg: '#FFB800',
    badgeText: '#111827',
    shutterBg: '#FFB800',
    shutterHoverBg: '#FFC633',
    shutterText: '#111827',
    shutterBorder: '#111827',
    ctaFrom: '#3B82F6',
    ctaTo: '#2563EB',
    ctaBevel: '#1D4ED8',
    ctaGlow: 'rgba(37, 99, 235, 0.28)',
    ctaText: '#FFFFFF',
    ctaAccentDot: '#FFB800',
    footerBg: '#2563EB',
    footerText: '#FFFFFF',
    footerAccentBg: '#FFB800',
    footerAccentText: '#111827',
  },
  cobalt: {
    id: 'cobalt',
    canvasBg: '#F1F5FF',
    navBg: 'rgba(241, 245, 255, 0.90)',
    surfaceBg: '#FFFFFF',
    surfaceTint: 'rgba(29, 78, 216, 0.07)',
    gridLine: 'rgba(29, 78, 216, 0.12)',
    gridDot: 'rgba(29, 78, 216, 0.28)',
    headline: '#1E40AF',
    primary: '#1E40AF',
    primaryDeep: '#1E3A8A',
    primaryText: '#FFFFFF',
    ink: '#0F172A',
    inkMuted: 'rgba(15, 23, 42, 0.74)',
    border: 'rgba(29, 78, 216, 0.20)',
    borderStrong: '#2563EB',
    badgeBg: '#FFB800',
    badgeText: '#0F172A',
    shutterBg: '#FFB800',
    shutterHoverBg: '#FFC633',
    shutterText: '#0F172A',
    shutterBorder: '#0F172A',
    ctaFrom: '#3B82F6',
    ctaTo: '#2563EB',
    ctaBevel: '#1E40AF',
    ctaGlow: 'rgba(37, 99, 235, 0.34)',
    ctaText: '#FFFFFF',
    ctaAccentDot: '#FFB800',
    footerBg: '#1E40AF',
    footerText: '#FFFFFF',
    footerAccentBg: '#FFB800',
    footerAccentText: '#0F172A',
  },
  chalk: {
    id: 'chalk',
    canvasBg: '#F4F3EF',
    navBg: 'rgba(244, 243, 239, 0.90)',
    surfaceBg: '#FFFFFF',
    surfaceTint: 'rgba(17, 24, 39, 0.06)',
    gridLine: 'rgba(17, 24, 39, 0.10)',
    gridDot: 'rgba(17, 24, 39, 0.24)',
    headline: '#111827',
    primary: '#111827',
    primaryDeep: '#030712',
    primaryText: '#FFFFFF',
    ink: '#111827',
    inkMuted: 'rgba(17, 24, 39, 0.72)',
    border: 'rgba(17, 24, 39, 0.16)',
    borderStrong: '#111827',
    badgeBg: '#FFB800',
    badgeText: '#111827',
    shutterBg: '#FFB800',
    shutterHoverBg: '#FFC633',
    shutterText: '#111827',
    shutterBorder: '#111827',
    ctaFrom: '#27272A',
    ctaTo: '#111827',
    ctaBevel: '#030712',
    ctaGlow: 'rgba(17, 24, 39, 0.28)',
    ctaText: '#FFFFFF',
    ctaAccentDot: '#FFB800',
    footerBg: '#111827',
    footerText: '#F4F3EF',
    footerAccentBg: '#FFB800',
    footerAccentText: '#111827',
  },
};

export const CAMERA_COLORWAYS: CameraColorway[] = [
  {
    id: 'marigold',
    name: 'Marigold Yellow',
    subtitle: 'Signature warm polymer body with cobalt tactile D-pad',
    swatchHex: '#FFB800',
    accentHex: '#2563EB',
    image: '/assets/camera-body.png',
    price: 149,
    badge: 'FLAGSHIP',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Blue',
    subtitle: 'Electric studio blue shell with marigold shutter & dial',
    swatchHex: '#2563EB',
    accentHex: '#FFB800',
    image: '/assets/camera-body-cobalt.png',
    price: 149,
    badge: 'STUDIO EDITION',
  },
  {
    id: 'chalk',
    name: 'Chalk White',
    subtitle: 'Clean matte ceramic-tone housing with blue & yellow accents',
    swatchHex: '#E5E7EB',
    accentHex: '#111827',
    image: '/assets/camera-body-chalk.png',
    price: 149,
    badge: 'MINIMAL',
  },
];

export interface FilmPackOption {
  id: string;
  name: string;
  sheets: number;
  price: number;
  note: string;
}

export const FILM_PACKS: FilmPackOption[] = [
  {
    id: 'starter-only',
    name: 'Starter Pack Included',
    sheets: 10,
    price: 0,
    note: '10 sticky-back ZINK sheets already in box',
  },
  {
    id: 'zink-20',
    name: 'Weekend Twin Pack',
    sheets: 20,
    price: 14,
    note: '2 cartridges of 2×3" smudge-proof peel stickers',
  },
  {
    id: 'zink-50',
    name: 'Roadtrip 50-Pack',
    sheets: 50,
    price: 29,
    note: '5 cartridges — save 18% vs individual packs',
  },
  {
    id: 'zink-100',
    name: 'Creator Studio Box',
    sheets: 100,
    price: 49,
    note: '10 cartridges + archival metal tin included',
  },
];

export interface CameraSpecRow {
  label: string;
  value: string;
  detail: string;
}

export const CAMERA_SPECS: CameraSpecRow[] = [
  {
    label: 'PRINT ENGINE',
    value: '2-Second ZINK Thermal',
    detail: '313 × 400 dpi zero-ink dye crystal heating — water-resistant & tear-proof',
  },
  {
    label: 'OPTICS & SENSOR',
    value: '28mm f/2.8 Fixed Glass',
    detail: '12MP CMOS sensor with optical tunnel viewfinder + auto-xenon flash',
  },
  {
    label: 'FILM FORMAT',
    value: '2×3" Peel-And-Stick',
    detail: 'Borderless or classic white frame prints directly out of top slot',
  },
  {
    label: 'CONTROLS',
    value: 'Tactile D-Pad + Mode Dial',
    detail: '4 built-in film color stocks + double-exposure toggle on physical dial',
  },
  {
    label: 'DIMENSIONS & POWER',
    value: '185g • USB-C Fast Charge',
    detail: '900mAh Li-Ion prints up to 45 stickers per charge; microSD slot up to 128GB',
  },
];

export const FILM_FILTERS = [
  { id: 'vivid', label: 'VIVID POP', css: 'saturate(1.25) contrast(1.06)', profile: 'STOCK 01 // +25% SATURATION • CRISP PUNCH' },
  { id: 'sunny', label: 'GOLDEN FILM', css: 'sepia(0.18) saturate(1.15) brightness(1.03)', profile: 'STOCK 02 // WARM TUNGSTEN • +15% CHROMA' },
  { id: 'cool', label: 'COBALT COOL', css: 'hue-rotate(-8deg) saturate(1.1) contrast(1.08)', profile: 'STOCK 03 // COOL DAYLIGHT • +8% CONTRAST' },
  { id: 'mono', label: 'CHALK MONO', css: 'grayscale(1) contrast(1.18)', profile: 'STOCK 04 // SILVER B&W • +18% CONTRAST' },
];
