import type { CategoryId } from './categories';

import heroCosmeticsImg from '../assets/images/hero_mohsen_cosmetics_1796635448559.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796635448258.jpg';
import foundationBottleImg from '../assets/images/product_foundation_bottle_1796635448900.jpg';
import hyaluronicSerumImg from '../assets/images/product_hyaluronic_serum_1796635449611.jpg';
import eyeshadowMascaraImg from '../assets/images/product_eyeshadow_mascara_1796635450897.jpg';
import hairElixirBrushImg from '../assets/images/product_hair_elixir_brush_1796635449389.jpg';
import bodyMistSvg from '../assets/images/product_body_mist.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کلکسیون منتخب لوازم آرایشی و بهداشتی محسن',
    title: 'زیبایی طبیعی، انتخاب حرفه‌ای',
    subtitle:
      'تنوع کامل محصولات میکاپ، سرم‌های مراقبت پوست و ابزار آرایشی مناسب استفاده روزانه و میکاپ‌آرتیست‌ها',
    ctaLabel: 'مشاهده محصولات آرایشی',
    targetCategory: 'face-makeup',
    image: heroCosmeticsImg,
    gradientBg: 'from-[#eef7fa] via-[#f4fafc] to-[#e1f0f5]',
  },
  {
    id: 'slide-lipstick',
    eyebrow: 'آرایش لب مخملی و بادوام',
    title: 'طیف رنگ‌های ماندگار Velvet Matte',
    subtitle:
      'از نودهای ملایم روزانه تا زرشکی کلاسیک؛ امکان انتخاب دقیق کد رنگ و بررسی موجودی هر شید',
    ctaLabel: 'انتخاب رنگ رژ لب',
    targetProductId: 'mohsen-velvet-lipstick',
    image: velvetLipstickImg,
    gradientBg: 'from-[#eef7fa] via-[#f8f0f1] to-[#e5f2f6]',
  },
  {
    id: 'slide-skincare',
    eyebrow: 'روتین شفاف مراقبت از پوست',
    title: 'آبرسانی عمیق و آماده‌سازی پوست',
    subtitle:
      'سرم هیالورونیک، فلوئید ضدآفتاب و پاک‌کننده‌های ملایم برای شادابی روزانه و زیرساز بی‌نقص میکاپ',
    ctaLabel: 'مشاهده مراقبت از پوست',
    targetCategory: 'skincare',
    image: hyaluronicSerumImg,
    gradientBg: 'from-[#eef7fa] via-[#e4f3f7] to-[#f4fafc]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-lips-eyes',
    tag: 'چشم و لب',
    title: 'رژ لب مخملی و پالت سایه',
    subtitle: 'تنوع رنگ روزمره و مجلسی',
    categoryId: 'lips-eyes',
    image: eyeshadowMascaraImg,
    surfaceGradient: 'from-white via-[#f7eff0] to-[#e6f3f7]',
  },
  {
    id: 'quad-face',
    tag: 'زیرساز و گریم',
    title: 'کرم‌پودر و رژگونه ابریشمی',
    subtitle: 'پوشش یکدست متناسب با تناژ پوست',
    categoryId: 'face-makeup',
    image: foundationBottleImg,
    surfaceGradient: 'from-white via-[#eef7fa] to-[#dff0f5]',
  },
  {
    id: 'quad-skincare',
    tag: 'روتین روزانه',
    title: 'سرم، ضدآفتاب و میسلار',
    subtitle: 'آبرسانی و پاک‌سازی ملایم',
    categoryId: 'skincare',
    image: hyaluronicSerumImg,
    surfaceGradient: 'from-white via-[#e9f5f8] to-[#d9edf3]',
  },
  {
    id: 'quad-hair-body',
    tag: 'مو و مراقبت فردی',
    title: 'اکسیر آرگان و بادی‌اسپلش',
    subtitle: 'لطافت مو و رایحه ماندگار بدن',
    categoryId: 'personal-care',
    image: bodyMistSvg,
    surfaceGradient: 'from-white via-[#f2f8fa] to-[#e4f1f5]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-loreal', name: "L'Oréal Paris", subtitle: 'آرایش صورت و مراقبت مو (نمونه)' },
  { id: 'b-mac', name: 'MAC Cosmetics', subtitle: 'رژ لب و گریم حرفه‌ای (نمونه)' },
  { id: 'b-maybelline', name: 'Maybelline', subtitle: 'ریمل و کانسیلر روزمره (نمونه)' },
  { id: 'b-ordinary', name: 'The Ordinary', subtitle: 'سرم‌های تخصصی پوست (نمونه)' },
  { id: 'b-laroche', name: 'La Roche-Posay', subtitle: 'ضدآفتاب و شوینده ملایم (نمونه)' },
  { id: 'b-nyx', name: 'NYX Professional', subtitle: 'میکاپ خلاقانه و سایه (نمونه)' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-cerave', name: 'CeraVe', subtitle: 'آبرسان و ترمیم‌کننده پوست (نمونه)' },
  { id: 'b-bioderma', name: 'Bioderma', subtitle: 'میسلار واتر و بهداشت پوست (نمونه)' },
  { id: 'b-kiko', name: 'KIKO Milano', subtitle: 'رژگونه و محصولات لب (نمونه)' },
  { id: 'b-garnier', name: 'Garnier', subtitle: 'پاک‌کننده و مراقبت مو (نمونه)' },
  { id: 'b-nars', name: 'NARS', subtitle: 'زیرساز و پالت‌های رنگی (نمونه)' },
  { id: 'b-realtech', name: 'Real Techniques', subtitle: 'براش و بیوتی بلندر (نمونه)' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-face',
    title: 'میکاپ تخصصی صورت و لب',
    subtitle: 'کرم‌پودر، رژگونه فشرده و رژ لب‌های مخملی با انتخاب کد رنگ',
    categoryId: 'face-makeup',
    image: foundationBottleImg,
  },
  {
    id: 'spot-hair-tools',
    title: 'مراقبت مو و ست براش حرفه‌ای',
    subtitle: 'اکسیر آرگان، ماسک ترمیم‌کننده و ابزارهای میز آرایش',
    categoryId: 'haircare',
    image: hairElixirBrushImg,
  },
];
