import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'droplet'
  | 'sun'
  | 'palette'
  | 'heart'
  | 'feather'
  | 'flower'
  | 'wand';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-lipstick',
    title: 'رژ لب مخملی',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'رژ لب‌های مات مخملی در ۳ شید منتخب',
        caption: 'انتخاب آسان بین زرشکی کلاسیک، رز چوبی و نود گرم با بافت نرم روی لب.',
        accentLabel: 'آرایش لب',
        targetProductId: 'mohsen-velvet-lipstick',
        gradientClass: 'from-[#1c1d20] via-[#4a1e21] to-[#1c1d20]',
      },
      {
        id: 'st-1-2',
        headline: 'مشاهده کد رنگ و موجودی هر شید',
        caption: 'در صفحه محصول می‌توانید دقیقاً کد رنگ موردنظر و موجودی نمونه را بررسی کنید.',
        accentLabel: 'انتخاب رنگ',
        targetProductId: 'mohsen-velvet-lipstick',
        gradientClass: 'from-[#1c1d20] via-[#5c2326] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-foundation',
    title: 'کرم‌پودر ابریشمی',
    icon: 'sparkles',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-2-1',
        headline: 'پوشش طبیعی و سبک برای طول روز',
        caption: 'کرم‌پودر Silk Luminous در سه تناژ عاجی روشن، بژ طبیعی و شنی گرم.',
        accentLabel: 'زیرساز صورت',
        targetProductId: 'mohsen-silk-foundation',
        gradientClass: 'from-[#1c1d20] via-[#2b373c] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-serum',
    title: 'سرم هیالورونیک',
    icon: 'droplet',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'آبرسانی عمیق و آماده‌سازی پوست',
        caption: 'سرم ۲٪ هیالورونیک اسید با جذب سریع، مناسب قبل از میکاپ و روتین شبانه.',
        accentLabel: 'مراقبت از پوست',
        targetProductId: 'mohsen-hyaluronic-serum',
        gradientClass: 'from-[#1c1d20] via-[#264750] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-eyeshadow',
    title: 'سایه و ریمل',
    icon: 'palette',
    slides: [
      {
        id: 'st-4-1',
        headline: 'پالت ۱۲ رنگ نود و برنز + ریمل حجم‌دهنده',
        caption: 'هماهنگی کامل رنگ‌های مات و شیمر برای میکاپ روزمره و کار حرفه‌ای.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'mohsen-nude-eyeshadow',
        gradientClass: 'from-[#1c1d20] via-[#343b3e] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-sunscreen',
    title: 'فلوئید ضدآفتاب',
    icon: 'sun',
    slides: [
      {
        id: 'st-5-1',
        headline: 'محافظت روزانه بدون رد سفیدی',
        caption: 'بافت فوق‌سبک SPF 50+ در دو نسخه بی‌رنگ و بژ ملایم.',
        accentLabel: 'محافظت پوست',
        targetProductId: 'mohsen-sunscreen-fluid',
        gradientClass: 'from-[#1c1d20] via-[#2c444b] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-hair',
    title: 'اکسیر مو آرگان',
    icon: 'feather',
    slides: [
      {
        id: 'st-6-1',
        headline: 'درخشندگی و محافظت حرارتی ساقه مو',
        caption: 'روغن آرگان ۱۰۰ میلی‌لیتر بدون ایجاد سنگینی یا چسبندگی.',
        accentLabel: 'مراقبت از مو',
        targetProductId: 'mohsen-argan-elixir',
        gradientClass: 'from-[#1c1d20] via-[#323d41] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-bodymist',
    title: 'بادی‌اسپلش',
    icon: 'flower',
    slides: [
      {
        id: 'st-7-1',
        headline: 'طراوت روزانه با رایحه گل رز و وانیل',
        caption: 'بادی‌اسپلش‌های ۲۰۰ میلی‌لیتری برای حس شادابی بعد از استحمام.',
        accentLabel: 'مراقبت فردی',
        targetProductId: 'mohsen-floral-bodymist',
        gradientClass: 'from-[#1c1d20] via-[#4a2024] to-[#1c1d20]',
      },
    ],
  },
  {
    id: 'story-brushes',
    title: 'ست براش میکاپ',
    icon: 'wand',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست ۷ تکه براش نرم و بیوتی بلندر',
        caption: 'ابزار کاربردی برای فید یکدست کرم‌پودر، رژگونه و سایه چشم.',
        accentLabel: 'ابزار آرایشی',
        targetProductId: 'mohsen-pro-brush-set',
        gradientClass: 'from-[#1c1d20] via-[#2f3b3f] to-[#1c1d20]',
      },
    ],
  },
];
