import heroCosmeticsImg from '../assets/images/hero_mohsen_cosmetics_1796635448559.jpg';
import foundationBottleImg from '../assets/images/product_foundation_bottle_1796635448900.jpg';
import hyaluronicSerumImg from '../assets/images/product_hyaluronic_serum_1796635449611.jpg';
import hairElixirBrushImg from '../assets/images/product_hair_elixir_brush_1796635449389.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-foundation-guide',
    title: 'راهنمای انتخاب کرم‌پودر و زیرساز متناسب با نوع و تناژ پوست',
    excerpt:
      'چطور بین فینیش مات، نیمه‌مات و ابریشمی انتخاب کنیم تا آرایش در طول روز یکدست و طبیعی بماند؟',
    content: [
      'انتخاب کرم‌پودر مناسب پیش از هر چیز به شناخت نوع پوست (خشک، نرمال، مختلط یا چرب) و آندرتون رنگ پوست بستگی دارد.',
      'برای پوست‌های مختلط و چرب، فرمولاسیون‌های فاقد چربی با جلوه نیمه‌مات ماندگاری بالاتری دارند؛ در حالی که پوست‌های خشک با آماده‌سازی توسط سرم آبرسان و کرم‌پودرهای ابریشمی نتیجه طبیعی‌تری می‌گیرند.',
      'تست رنگ در نور طبیعی روی خط فک و گردن کمک می‌کند بهترین تطابق را میان شماره ۱۰ تا ۳۰ انتخاب کنید.',
    ],
    author: 'تحریریه زیبایی محسن',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroCosmeticsImg,
    featured: true,
  },
  {
    id: 'art-skincare-layering',
    title: 'ترتیب صحیح استفاده از میسلار واتر، سرم هیالورونیک و ضدآفتاب',
    excerpt: 'چیدمان یک روتین ساده صبحگاهی برای حفظ رطوبت پوست پیش از شروع میکاپ.',
    content: [
      'پوست تمیز و مرطوب پایه یک آرایش ماندگار است. پس از پاک‌سازی ملایم صورت، زدن سرم هیالورونیک روی پوست کمی نم‌دار رطوبت را در سطح پوست نگه می‌دارد.',
      'در گام آخر روتین روزانه، استفاده از فلوئید ضدآفتاب با بافت سبک بدون ایجاد رد سفیدی از پوست محافظت می‌کند.',
    ],
    author: 'بخش مراقبت پوست محسن',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: hyaluronicSerumImg,
  },
  {
    id: 'art-brush-care',
    title: 'اصول شست‌وشو و نگهداری براش‌ها و اسفنج‌های آرایشی',
    excerpt: 'چند نکته کاربردی برای افزایش دوام براش‌های میکاپ و حفظ بهداشت پوست.',
    content: [
      'تجمع مواد آرایشی روی الیاف براش و بیوتی بلندر هم کیفیت پخش کرم‌پودر و سایه را کاهش می‌دهد و هم ممکن است به پوست حساسیت بدهد.',
      'شست‌وشوی منظم با شوینده ملایم و خشک‌کردن براش‌ها به‌صورت افقی یا سر به پایین مانع آسیب به چسب و دسته براش می‌شود.',
    ],
    author: 'تحریریه زیبایی محسن',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: hairElixirBrushImg,
  },
  {
    id: 'art-makeup-prep',
    title: 'نکات کلیدی برای جلوگیری از ماسیدگی کرم‌پودر در میکاپ روزانه و حرفه‌ای',
    excerpt: 'نقش آبرسانی کافی، مقدار مصرف مناسب و فید مرحله‌به‌مرحله در لطافت آرایش صورت.',
    content: [
      'استفاده از لایه‌های نازک کرم‌پودر با بیوتی بلندر مرطوب و دادن زمان کوتاه برای جذب محصولات مراقبتی، اصلی‌ترین راز یکدست ماندن میکاپ در طول روز است.',
    ],
    author: 'تحریریه زیبایی محسن',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: foundationBottleImg,
  },
];
