export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  shortName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  audienceSummary: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const LOGO_ASSET_PATH = `${import.meta.env.BASE_URL}assets/aistudio/279642262_716956059504181_8657263246256386548_n_8fd30d51.jpg`;

export const BRAND: BrandConfig = {
  id: 'mohsen-makeup',
  persianName: 'لوازم آرایشی و بهداشتی محسن',
  shortName: 'محسن',
  latinName: 'Mohsen Makeup',
  domainTitle: 'محصولات آرایشی، بهداشتی و مراقبت از پوست و مو',
  slogan: 'زیبایی طبیعی، انتخاب حرفه‌ای',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لوازم آرایشی و بهداشتی محسن برای معرفی و نمایش انواع محصولات میکاپ، مراقبت از پوست و مو، مراقبت فردی و ابزار آرایشی ویژه مصرف روزمره، بانوان، آرایشگران و میکاپ‌آرتیست‌ها.',
  audienceSummary: 'مناسب بانوان، دختران جوان، میکاپ‌آرتیست‌ها و سالن‌های زیبایی',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی‌ها به‌صورت نمونه نمایش داده می‌شوند.',
  logoUrl: LOGO_ASSET_PATH,
  palette: {
    // Bright luminous ice-mist palette directly matching the Mohsen Makeup logo
    primary: '#7d292b',
    primaryHover: '#641e20',
    primarySoft: 'rgba(125, 41, 43, 0.09)',
    secondary: '#2f6d79',
    background: '#f4fafc',
    surface: '#ffffff',
    surfaceAlt: '#e6f3f7',
    text: '#1c1d20',
    muted: '#51636b',
    border: '#d6e7ed',
    dark: '#1c1d20',
    darkElevated: '#26282c',
  },
  searchKeywords: [
    'رژ لب مخملی',
    'کرم‌پودر',
    'سرم هیالورونیک',
    'پالت سایه',
    'ضدآفتاب',
    'روغن آرگان',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
