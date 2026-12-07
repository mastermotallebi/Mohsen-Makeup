import type { CategoryId } from './categories';

import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1796635448258.jpg';
import foundationBottleImg from '../assets/images/product_foundation_bottle_1796635448900.jpg';
import hyaluronicSerumImg from '../assets/images/product_hyaluronic_serum_1796635449611.jpg';
import eyeshadowMascaraImg from '../assets/images/product_eyeshadow_mascara_1796635450897.jpg';
import hairElixirBrushImg from '../assets/images/product_hair_elixir_brush_1796635449389.jpg';
import sunscreenFluidSvg from '../assets/images/product_sunscreen_fluid.svg';
import compactBlushSvg from '../assets/images/product_compact_blush.svg';
import hairMaskJarSvg from '../assets/images/product_hair_mask_jar.svg';
import micellarCleanserSvg from '../assets/images/product_micellar_cleanser.svg';
import bodyMistSvg from '../assets/images/product_body_mist.svg';
import makeupBrushesSvg from '../assets/images/product_makeup_brushes.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mohsen-velvet-lipstick',
    title: 'رژ لب جامد مخملی محسن سری Velvet Matte',
    englishModel: 'Velvet Matte Lipstick · 4g',
    brandName: 'Mohsen Collection (نمونه)',
    categoryId: 'lips-eyes',
    categoryLabel: 'آرایش چشم و لب',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'رژ لب مات مخملی با بافت سبک، پیگمنت غنی و مرطوب‌کننده بدون ایجاد خشکی روی لب.',
    fullDescription:
      'این محصول یک نمونه نمایشی در فروشگاه لوازم آرایشی و بهداشتی محسن است. بافت نرم و مات مخملی آن برای میکاپ روزمره و آرایش حرفه‌ای مناسب بوده و در سه رنگ پرکاربرد نود گرم، رز چوبی و زرشکی کلاسیک تعریف شده است.',
    variants: [
      {
        id: 'lip-crimson-09',
        label: 'زرشکی کلاسیک · کد ۰۹',
        colorName: 'زرشکی کلاسیک (Crimson 09)',
        colorHex: '#821c27',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'Shade 09 · مات مخملی (۴ گرم)',
        price: 485000,
        originalPrice: 560000,
        stock: 14,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-rosewood-04',
        label: 'رز چوبی · کد ۰۴',
        colorName: 'رز چوبی (Rosewood 04)',
        colorHex: '#a55c55',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'Shade 04 · مات مخملی (۴ گرم)',
        price: 485000,
        originalPrice: 560000,
        stock: 9,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-nude-02',
        label: 'نود گرم · کد ۰۲',
        colorName: 'نود گرم (Warm Nude 02)',
        colorHex: '#b47f69',
        optionGroupLabel: 'کد رنگ و جلوه',
        optionValue: 'Shade 02 · مات مخملی (۴ گرم)',
        price: 465000,
        stock: 0,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رژ لب جامد (نمونه نمایشی)' },
      { label: 'جلوه نهایی', value: 'مات مخملی با بافت نرم' },
      { label: 'وزن خالص', value: '۴ گرم' },
      { label: 'ترکیبات شاخص', value: 'شی‌باتر و ویتامین E برای نرمی لب' },
      { label: 'کاربرد پیشنهادی', value: 'استفاده روزمره و میکاپ مجلسی' },
    ],
    faqs: [
      {
        question: 'آیا این رژ لب باعث پوسته‌پوسته شدن لب می‌شود؟',
        answer:
          'در این محصول نمونه، فرمولاسیون کرمی-مات همراه با ترکیبات نرم‌کننده در نظر گرفته شده تا جلوه‌ای یکدست بدون احساس کشیدگی روی لب ایجاد کند.',
      },
      {
        question: 'چگونه رنگ مناسب پوست خود را انتخاب کنیم؟',
        answer:
          'شید ۰۲ (نود گرم) برای آرایش روزانه، شید ۰۴ (رز چوبی) برای تناژ خنثی و شید ۰۹ (زرشکی کلاسیک) برای جلوه شاخص شبانه انتخاب می‌شود.',
      },
    ],
  },
  {
    id: 'mohsen-silk-foundation',
    title: 'کرم‌پودر ابریشمی با پوشش طبیعی مدل Silk Luminous',
    englishModel: 'Silk Luminous Foundation · 35ml',
    brandName: 'Mohsen Collection (نمونه)',
    categoryId: 'face-makeup',
    categoryLabel: 'آرایش صورت',
    image: foundationBottleImg,
    gallery: [foundationBottleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کرم‌پودر مایع با کاور متوسط رو به بالا، جلوه نیمه‌مات طبیعی و بافت سبک برای استفاده طولانی‌مدت.',
    fullDescription:
      'کرم‌پودر Silk Luminous به‌عنوان یک محصول نمونه برای نمایش انتخاب تناژ رنگ پوست طراحی شده است. این محصول با فینیش یکدست روی پوست می‌نشیند و برای آرایشگران، میکاپ‌آرتیست‌ها و استفاده روزمره قابل انتخاب است.',
    variants: [
      {
        id: 'found-beige-20',
        label: 'بژ طبیعی · شماره ۲۰',
        colorName: 'بژ طبیعی (Natural Beige 20)',
        colorHex: '#d7b290',
        optionGroupLabel: 'شماره رنگ و حجم',
        optionValue: 'No. 20 Natural Beige · 35ml',
        price: 890000,
        originalPrice: 1020000,
        stock: 11,
        image: foundationBottleImg,
      },
      {
        id: 'found-ivory-10',
        label: 'عاجی روشن · شماره ۱۰',
        colorName: 'عاجی روشن (Light Ivory 10)',
        colorHex: '#e9ceb4',
        optionGroupLabel: 'شماره رنگ و حجم',
        optionValue: 'No. 10 Light Ivory · 35ml',
        price: 890000,
        stock: 7,
        image: foundationBottleImg,
      },
      {
        id: 'found-sand-30',
        label: 'شنی گرم · شماره ۳۰',
        colorName: 'شنی گرم (Warm Sand 30)',
        colorHex: '#c29770',
        optionGroupLabel: 'شماره رنگ و حجم',
        optionValue: 'No. 30 Warm Sand · 35ml',
        price: 890000,
        stock: 5,
        image: foundationBottleImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کرم‌پودر مایع پمپی (نمونه نمایشی)' },
      { label: 'حجم', value: '۳۵ میلی‌لیتر' },
      { label: 'میزان پوشش‌دهی', value: 'متوسط تا بالا (قابل لایه‌سازی)' },
      { label: 'نوع پوست مناسب', value: 'پوست نرمال، مختلط و چرب' },
      { label: 'جلوه نهایی', value: 'نیمه‌مات مخملی بدون ماسیدگی' },
    ],
    faqs: [
      {
        question: 'بهترین ابزار برای پخش یکنواخت این کرم‌پودر چیست؟',
        answer:
          'استفاده از بیوتی بلندر مرطوب جلوه طبیعی‌تر و استفاده از براش کابوکی پوشش بالاتری ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'mohsen-hyaluronic-serum',
    title: 'سرم آبرسان و شاداب‌کننده هیالورونیک اسید ۲٪ + B5',
    englishModel: 'Hyaluronic Revitalizing Serum · 30ml',
    brandName: 'Skin Lab Demo',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: hyaluronicSerumImg,
    gallery: [hyaluronicSerumImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سرم قطره‌چکانی سبک با جذب سریع برای آبرسانی عمیق لایه‌های سطحی پوست و آماده‌سازی پیش از میکاپ.',
    fullDescription:
      'سرم هیالورونیک اسید یک کالای نمونه در دسته مراقبت از پوست فروشگاه محسن است. این سرم با رطوبت‌رسانی سریع و بدون ایجاد چسبندگی، به‌عنوان پایه روتین روزانه و زیرساز ملایم پیش از کرم‌پودر معرفی می‌شود.',
    variants: [
      {
        id: 'serum-30ml',
        label: 'بطری شیشه‌ای ۳۰ میلی‌لیتر',
        colorName: 'شفاف طلایی',
        colorHex: '#d9b56a',
        optionGroupLabel: 'حجم بسته',
        optionValue: '30ml Dropper',
        price: 740000,
        originalPrice: 860000,
        stock: 16,
        image: hyaluronicSerumImg,
      },
      {
        id: 'serum-50ml',
        label: 'بطری سالنی ۵۰ میلی‌لیتر',
        colorName: 'حجم اقتصادی',
        colorHex: '#bfa054',
        optionGroupLabel: 'حجم بسته',
        optionValue: '50ml Pro Size',
        price: 1090000,
        stock: 6,
        image: hyaluronicSerumImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم مراقبتی صورت (نمونه نمایشی)' },
      { label: 'حجم‌های موجود', value: '۳۰ و ۵۰ میلی‌لیتر با قطره‌چکان شیشه‌ای' },
      { label: 'مناسب برای', value: 'انواع پوست به‌ویژه پوست‌های دهیدراته' },
      { label: 'زمان مصرف', value: 'صبح و شب روی پوست کمی مرطوب' },
    ],
    faqs: [
      {
        question: 'آیا پیش از آرایش می‌توان از این سرم استفاده کرد؟',
        answer:
          'بله؛ زدن ۲ تا ۳ قطره روی پوست تمیز پیش از مرطوب‌کننده و کرم‌پودر به نشستن بهتر مواد آرایشی کمک می‌کند.',
      },
    ],
  },
  {
    id: 'mohsen-nude-eyeshadow',
    title: 'ست پالت سایه ۱۲ رنگ نود و برنز به همراه ریمل حجم‌دهنده',
    englishModel: 'Nude & Bronze Eye Studio Set',
    brandName: 'Mohsen Collection (نمونه)',
    categoryId: 'lips-eyes',
    categoryLabel: 'آرایش چشم و لب',
    image: eyeshadowMascaraImg,
    gallery: [eyeshadowMascaraImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پالت ۱۲ رنگ شامل طیف‌های مات و شیمر کاربردی با پیگمنت بالا به همراه ریمل مشکی حجم‌دهنده.',
    fullDescription:
      'مجموعه چشم Nude & Bronze ترکیبی از رنگ‌های قهوه‌ای گرم، کرم، برنز شاین و دودی است که برای میکاپ روزمره، عروس و کار سالنی طراحی شده است (اطلاعات و قیمت به‌صورت نمونه).',
    variants: [
      {
        id: 'eye-nude-bronze',
        label: 'پالت نود و برنز + ریمل مشکی',
        colorName: 'تناژ گرم و برنز',
        colorHex: '#8e6b4f',
        optionGroupLabel: 'مدل پالت',
        optionValue: 'Warm Nude 12-Pan + Mascara',
        price: 1180000,
        originalPrice: 1350000,
        stock: 8,
        image: eyeshadowMascaraImg,
      },
      {
        id: 'eye-smoky-taupe',
        label: 'پالت تاوپ و دودی + ریمل مشکی',
        colorName: 'تناژ سرد و دودی',
        colorHex: '#524b4b',
        optionGroupLabel: 'مدل پالت',
        optionValue: 'Cool Taupe 12-Pan + Mascara',
        price: 1180000,
        stock: 5,
        image: eyeshadowMascaraImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پالت سایه ۱۲ رنگ + ریمل مژه (نمونه نمایشی)' },
      { label: 'بافت رنگ‌ها', value: 'ترکیب مات مخملی و شیمر ریز' },
      { label: 'امکانات پالت', value: 'دارای آینه داخلی تمام‌قد' },
      { label: 'رنگ ریمل', value: 'مشکی کربنی با برس حجم‌دهنده' },
    ],
    faqs: [
      {
        question: 'آیا رنگ‌های پالت ریزش پودری زیادی دارند؟',
        answer:
          'بافت فشرده نمونه به‌گونه‌ای توصیف شده که هنگام برداشت با براش کمترین ریزش زیر چشم را داشته باشد.',
      },
    ],
  },
  {
    id: 'mohsen-argan-elixir',
    title: 'اکسیر مغذی و نرم‌کننده مو حاوی روغن آرگان خالص ۱۰۰ میلی‌لیتر',
    englishModel: 'Pure Argan Hair Elixir · 100ml',
    brandName: 'Botanical Care Demo',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: hairElixirBrushImg,
    gallery: [hairElixirBrushImg, hairMaskJarSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'روغن پمپی سبک برای کنترل وزی، درخشندگی ساقه مو و محافظت پیش از سشوار و اتو مو.',
    fullDescription:
      'اکسیر موی آرگان یکی از کالاهای نمونه بخش مراقبت از مو در فروشگاه محسن است. استفاده از مقدار کم روی موی نم‌دار یا خشک، شانه‌پذیری را آسان‌تر کرده و لطافت ساقه مو را بدون چرب‌کردن بیش از حد حفظ می‌کند.',
    variants: [
      {
        id: 'argan-100ml',
        label: 'بطری پمپی ۱۰۰ میلی‌لیتر',
        colorName: 'کهربایی طبیعی',
        colorHex: '#b8762c',
        optionGroupLabel: 'حجم',
        optionValue: '100ml Pump Bottle',
        price: 690000,
        originalPrice: 790000,
        stock: 15,
        image: hairElixirBrushImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم و روغن مراقبت از مو (نمونه نمایشی)' },
      { label: 'حجم', value: '۱۰۰ میلی‌لیتر' },
      { label: 'مناسب برای', value: 'موهای خشک، رنگ‌شده و وز' },
      { label: 'نحوه مصرف', value: '۱ تا ۲ پمپ روی ساقه و نوک مو' },
    ],
    faqs: [
      {
        question: 'آیا نیاز به آبکشی بعد از زدن روغن آرگان هست؟',
        answer:
          'خیر، این محصول بدون نیاز به آبکشی روی ساقه موی تمیز و نم‌دار استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'mohsen-sunscreen-fluid',
    title: 'فلوئید ضدآفتاب سبک با محافظت +SPF50 مناسب استفاده روزانه',
    englishModel: 'Invisible Daily Fluid SPF 50+ · 50ml',
    brandName: 'Skin Lab Demo',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: sunscreenFluidSvg,
    gallery: [sunscreenFluidSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ضدآفتاب با بافت آبکی بدون رد سفیدی و سنگینی، سازگار با کرم‌پودر و پوست‌های مستعد چربی.',
    fullDescription:
      'فلوئید ضدآفتاب در دو مدل بی‌رنگ و بژ ملایم به‌صورت محصول نمونه در بخش مراقبت از پوست فروشگاه محسن قرار گرفته است تا انتخاب سریع بین مدل‌های بدون رنگ و رنگی را نمایش دهد.',
    variants: [
      {
        id: 'sun-clear-50',
        label: 'بی‌رنگ · ۵۰ میلی‌لیتر',
        colorName: 'بی‌رنگ (Invisible)',
        colorHex: '#efe9df',
        optionGroupLabel: 'مدل و حجم',
        optionValue: 'Clear Fluid · 50ml SPF50+',
        price: 620000,
        originalPrice: 710000,
        stock: 18,
        image: sunscreenFluidSvg,
      },
      {
        id: 'sun-tinted-50',
        label: 'بژ ملایم · ۵۰ میلی‌لیتر',
        colorName: 'بژ طبیعی (Light Tint)',
        colorHex: '#dfc1a3',
        optionGroupLabel: 'مدل و حجم',
        optionValue: 'Tinted Fluid · 50ml SPF50+',
        price: 645000,
        stock: 9,
        image: sunscreenFluidSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'فلوئید ضدآفتاب صورت (نمونه نمایشی)' },
      { label: 'فاکتور حفاظتی', value: 'SPF 50+ (طیف گسترده UVA/UVB)' },
      { label: 'حجم', value: '۵۰ میلی‌لیتر' },
      { label: 'بافت', value: 'فلوئید رقیق با جذب سریع و بدون سفیدی' },
    ],
    faqs: [
      {
        question: 'آیا روی این ضدآفتاب می‌توان کرم‌پودر زد؟',
        answer:
          'بله، پس از گذشت چند دقیقه و جذب کامل، به‌عنوان پایه زیر آرایش قابل استفاده است.',
      },
    ],
  },
  {
    id: 'mohsen-silk-blush',
    title: 'رژگونه پودری فشرده با جلوه ابریشمی مدل Velvet Cheek',
    englishModel: 'Velvet Cheek Pressed Blush · 9g',
    brandName: 'Mohsen Collection (نمونه)',
    categoryId: 'face-makeup',
    categoryLabel: 'آرایش صورت',
    image: compactBlushSvg,
    gallery: [compactBlushSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'رژگونه نرم با رنگ‌دهی قابل کنترل و آینه داخلی برای ایجاد طراوت طبیعی روی گونه‌ها.',
    fullDescription:
      'رژگونه فشرده Velvet Cheek نمونه‌ای از محصولات آرایش صورت است که در دو طیف پرطرفدار رز هلویی و تراکوتا رز عرضه می‌شود.',
    variants: [
      {
        id: 'blush-rose',
        label: 'تراکوتا رز · ۹ گرم',
        colorName: 'تراکوتا رز',
        colorHex: '#d9827c',
        optionGroupLabel: 'کد رنگ',
        optionValue: '01 Terracotta Rose · 9g',
        price: 410000,
        originalPrice: 470000,
        stock: 13,
        image: compactBlushSvg,
      },
      {
        id: 'blush-peach',
        label: 'هلویی ملایم · ۹ گرم',
        colorName: 'هلویی ملایم',
        colorHex: '#e49f88',
        optionGroupLabel: 'کد رنگ',
        optionValue: '02 Soft Peach · 9g',
        price: 410000,
        stock: 7,
        image: compactBlushSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رژگونه فشرده آینه‌دار (نمونه نمایشی)' },
      { label: 'وزن خالص', value: '۹ گرم' },
      { label: 'جلوه', value: 'ابریشمی طبیعی با پخش آسان' },
    ],
    faqs: [],
  },
  {
    id: 'mohsen-keratin-hair-mask',
    title: 'ماسک موی ترمیم‌کننده و کراتینه داخل حمام حجم ۳۰۰ گرم',
    englishModel: 'Keratin Repair Hair Mask · 300g',
    brandName: 'Botanical Care Demo',
    categoryId: 'haircare',
    categoryLabel: 'مراقبت از مو',
    image: hairMaskJarSvg,
    gallery: [hairMaskJarSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ماسک تغذیه‌کننده ساقه مو با بافت غلیظ جهت نرم‌کنندگی و کاهش گره‌خوردگی موهای دکلره و خشک.',
    fullDescription:
      'این ماسک موی کاسه‌ای نمونه‌ای برای نمایش محصولات تخصصی مراقبت مو در فروشگاه محسن است و برای استفاده هفتگی داخل حمام روی ساقه مو طراحی شده است.',
    variants: [
      {
        id: 'mask-300g',
        label: 'کاسه ۳۰۰ گرمی',
        colorName: 'کرم طلایی',
        colorHex: '#d4b483',
        optionGroupLabel: 'وزن بسته',
        optionValue: '300g Jar · آبکشی',
        price: 540000,
        stock: 10,
        image: hairMaskJarSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ماسک موی آبکشی داخل حمام (نمونه نمایشی)' },
      { label: 'وزن', value: '۳۰۰ گرم' },
      { label: 'زمان مکث', value: '۳ تا ۵ دقیقه روی ساقه مو سپس آبکشی' },
    ],
    faqs: [],
  },
  {
    id: 'mohsen-micellar-water',
    title: 'میسلار واتر پاک‌کننده آرایش صورت و چشم ۴۰۰ میلی‌لیتر',
    englishModel: 'Gentle Micellar Cleansing Water · 400ml',
    brandName: 'Skin Lab Demo',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت از پوست',
    image: micellarCleanserSvg,
    gallery: [micellarCleanserSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'محلول پاک‌کننده ملایم بدون الکل برای پاک‌کردن آرایش روزانه، آلودگی و چربی اضافه پوست.',
    fullDescription:
      'میسلار واتر ۴۰۰ میلی‌لیتری یکی از اقلام ضروری بهداشت پوست و پاک‌سازی آرایش پس از پایان روز یا پیش از آماده‌سازی پوست در سالن‌های زیبایی است (محصول نمونه).',
    variants: [
      {
        id: 'micellar-400',
        label: 'بطری ۴۰۰ میلی‌لیتر · پوست حساس',
        colorName: 'صورتی ملایم',
        colorHex: '#e89ba9',
        optionGroupLabel: 'حجم',
        optionValue: '400ml · Sensitive Skin',
        price: 365000,
        originalPrice: 420000,
        stock: 22,
        image: micellarCleanserSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پاک‌کننده آرایش میسلار (نمونه نمایشی)' },
      { label: 'حجم', value: '۴۰۰ میلی‌لیتر' },
      { label: 'نوع پوست', value: 'مناسب پوست‌های نرمال و حساس' },
    ],
    faqs: [],
  },
  {
    id: 'mohsen-floral-bodymist',
    title: 'بادی‌اسپلش خوشبو و مرطوب‌کننده بدن حجم ۲۰۰ میلی‌لیتر',
    englishModel: 'Velvet Bloom Body Mist · 200ml',
    brandName: 'Care & Scent Demo',
    categoryId: 'personal-care',
    categoryLabel: 'مراقبت فردی',
    image: bodyMistSvg,
    gallery: [bodyMistSvg],
    hasVariants: true,
    shortDescription:
      'اسپری خوشبوکننده بدن با رایحه ملایم گلی و میوه‌ای، مناسب استفاده پس از استحمام و طول روز.',
    fullDescription:
      'بادی‌اسپلش ۲۰۰ میلی‌لیتری نماینده دسته مراقبت فردی در فروشگاه لوازم آرایشی و بهداشتی محسن است و در دو رایحه پرطرفدار گل رز و مشک سفید و شکوفه وانیل نمایش داده می‌شود.',
    variants: [
      {
        id: 'mist-rose-musk',
        label: 'رایحه گل رز و مشک · ۲۰۰ میلی‌لیتر',
        colorName: 'رز و مشک',
        colorHex: '#c96b84',
        optionGroupLabel: 'رایحه و حجم',
        optionValue: 'Rose & White Musk · 200ml',
        price: 395000,
        originalPrice: 450000,
        stock: 19,
        image: bodyMistSvg,
      },
      {
        id: 'mist-vanilla-bloom',
        label: 'رایحه وانیل و شکوفه · ۲۰۰ میلی‌لیتر',
        colorName: 'وانیل و شکوفه',
        colorHex: '#d5a86a',
        optionGroupLabel: 'رایحه و حجم',
        optionValue: 'Vanilla Blossom · 200ml',
        price: 395000,
        stock: 11,
        image: bodyMistSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'بادی‌اسپلش مراقبت فردی (نمونه نمایشی)' },
      { label: 'حجم', value: '۲۰۰ میلی‌لیتر' },
      { label: 'کاربرد', value: 'ایجاد حس طراوت و رایحه ملایم روی پوست' },
    ],
    faqs: [
      {
        question: 'بهترین زمان استفاده از بادی‌اسپلش چه موقع است؟',
        answer:
          'استفاده بلافاصله بعد از حمام روی پوست خشک یا کمی مرطوب باعث ماندگاری بیشتر رایحه می‌شود.',
      },
    ],
  },
  {
    id: 'mohsen-pro-brush-set',
    title: 'ست براش آرایشی ۶ تکه حرفه‌ای به همراه اسفنج بیوتی بلندر',
    englishModel: 'Pro Brush & Sponge Kit · 7 Pcs',
    brandName: 'Mohsen Tools (نمونه)',
    categoryId: 'beauty-tools',
    categoryLabel: 'ابزار و براش میکاپ',
    image: makeupBrushesSvg,
    gallery: [makeupBrushesSvg, hairElixirBrushImg],
    hasVariants: false,
    shortDescription:
      'مجموعه براش پودر، رژگونه، کانتور و سایه با الیاف نرم سنتتیک به همراه اسفنج اشکی میکاپ.',
    fullDescription:
      'این ست ابزار میکاپ برای میکاپ‌آرتیست‌ها و استفاده روزمره بانوان طراحی شده است و شامل براش‌های اصلی صورت و چشم به‌همراه بیوتی بلندر نرم است (نمونه نمایشی).',
    variants: [
      {
        id: 'brush-kit-7pcs',
        label: 'ست ۶ براش + ۱ بیوتی بلندر',
        colorName: 'مشکی و طلایی',
        colorHex: '#262426',
        optionGroupLabel: 'محتویات بسته',
        optionValue: '6 Brushes + 1 Blending Sponge',
        price: 780000,
        originalPrice: 890000,
        stock: 12,
        image: makeupBrushesSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ست ابزار و براش میکاپ (نمونه نمایشی)' },
      { label: 'تعداد اقلام', value: '۶ عدد براش صورت و چشم + ۱ عدد بیوتی بلندر' },
      { label: 'جنس الیاف', value: 'سنتتیک متراکم و قابل شست‌وشو' },
    ],
    faqs: [
      {
        question: 'هر چند وقت یک‌بار باید براش‌ها شسته شوند؟',
        answer:
          'براش‌های مواد کرمی هفته‌ای یک‌بار و براش‌های پودری هر دو هفته یک‌بار با شوینده ملایم شسته شوند.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
