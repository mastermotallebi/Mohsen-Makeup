export type CategoryId =
  | 'all'
  | 'face-makeup'
  | 'lips-eyes'
  | 'skincare'
  | 'haircare'
  | 'personal-care'
  | 'beauty-tools';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام محصولات نمونه آرایشی، بهداشتی و مراقبت فردی در فروشگاه محسن',
  },
  {
    id: 'face-makeup',
    title: 'آرایش صورت',
    shortTitle: 'صورت',
    description: 'کرم‌پودر، رژگونه فشرده، پنکک و زیرسازهای آرایشی با بافت سبک',
  },
  {
    id: 'lips-eyes',
    title: 'آرایش چشم و لب',
    shortTitle: 'چشم و لب',
    description: 'رژ لب مخملی، پالت سایه ۱۲ رنگ و ریمل‌های حجم‌دهنده روزمره و حرفه‌ای',
  },
  {
    id: 'skincare',
    title: 'مراقبت از پوست',
    shortTitle: 'پوست',
    description: 'سرم‌های آبرسان، فلوئید ضدآفتاب و پاک‌کننده‌های ملایم صورت',
  },
  {
    id: 'haircare',
    title: 'مراقبت از مو',
    shortTitle: 'مو',
    description: 'اکسیر مغذی آرگان و ماسک‌های ترمیم‌کننده و نرم‌کننده مو',
  },
  {
    id: 'personal-care',
    title: 'مراقبت فردی',
    shortTitle: 'مراقبت فردی',
    description: 'بادی‌اسپلش‌های خوشبو و محصولات بهداشت و لطافت بدن',
  },
  {
    id: 'beauty-tools',
    title: 'ابزار و براش میکاپ',
    shortTitle: 'ابزار میکاپ',
    description: 'ست براش‌های حرفه‌ای، بیوتی بلندر و اکسسوری‌های میز آرایش',
  },
];
