import type { LeafPattern, LightLevel } from '../data/plants';

export type Locale = 'en' | 'fa';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

export function toPersianDigits(value: string): string {
  return value.replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatLocaleText(value: string, locale: Locale): string {
  return locale === 'fa' ? toPersianDigits(value) : value;
}

export function resolveInitialLocale(
  search: string,
  stored: string | null
): Locale {
  const params = new URLSearchParams(search);
  const queryLang = params.get('lang');
  if (queryLang === 'fa' || queryLang === 'en') {
    return queryLang;
  }
  if (stored === 'fa' || stored === 'en') {
    return stored;
  }
  return 'en';
}

export interface PlantTranslation {
  name: string;
  subtitle: string;
  soilMoistureRange: string;
  wateringSchedule: string;
  temperature: string;
  workspaceFit: string;
  description: string;
}

export interface GardenIdeaTranslation {
  title: string;
  space: string;
  plants: string[];
  summary: string;
}

export interface TutorialChapterTranslation {
  step: string;
  title: string;
  duration: string;
  notes: string;
}

export interface Dictionary {
  metaTitle: string;
  brand: string;
  langSwitchLabel: string;
  langSwitchAria: string;
  nav: {
    plants: string;
    products: string;
    community: string;
    company: string;
    aboutUs: string;
    contactUs: string;
    ariaLabel: string;
  };
  badge: {
    ringText: string;
    ariaLabel: string;
  };
  hero: {
    headlineLines: [string, string];
    browseLines: [string, string, string];
    soil: string;
    moisture: string;
    moistureRange: string;
    watchTutorial: string;
    workspaceLines: [string, string];
    merchantPartner: string;
    worldwideClients: string;
    clientsSuffix: string;
    exploreHighlightsAria: string;
    explorePlantsAria: string;
    scrollDownAria: string;
  };
  features: {
    headlineLines: [string, string];
    card1TitleLines: [string, string];
    card1Body: string;
    card1Aria: string;
    card2TitleLines: [string, string];
    card2Body: string;
    card2HighlightAria: string;
    card2IdeasAria: string;
    card3TitleLines: [string, string, string];
    learnMore: string;
  };
  snap: {
    headlineLines: [string, string];
    body: string;
    happyCustomers: string;
    rating: string;
    reviews: string;
    openSnapAria: string;
    launchFinderAria: string;
  };
  newPlants: {
    headlineLines: [string];
    inspectCarePrefix: string;
    saveFavPrefix: string;
    removeFavPrefix: string;
    favSuffix: string;
  };
  community: {
    headlineLines: [string, string];
    description: string;
    emailPlaceholder: string;
    emailLabel: string;
    submitAria: string;
    emptyEmailError: string;
    invalidEmailError: string;
    subscribedPrefix: string;
    subscribedSuffix: string;
  };
  footer: {
    tagline: string;
    menuHeading: string;
    resourceHeading: string;
    companyHeading: string;
    plants: string;
    products: string;
    collections: string;
    aboutUs: string;
    helpCenter: string;
    blog: string;
    docs: string;
    newsletter: string;
    contactUs: string;
    support: string;
  };
  modals: {
    closePrefix: string;
    done: string;
    cancel: string;
    lightLabel: string;
    wateringLabel: string;
    temperatureLabel: string;
    workspaceFitLabel: string;
    petFriendlyYes: string;
    petFriendlyNo: string;
    moistureCheckTitle: string;
    moistureStatus: Record<'Optimal' | 'Low' | 'High', string>;
    moistureAdvice: Record<'Optimal' | 'Low' | 'High', string>;
    savedCollection: string;
    saveCollection: string;
    studioTitle: string;
    studioSubtitle: string;
    studioTabsAria: string;
    tabFinder: string;
    tabSnap: string;
    tabIdeas: string;
    searchPlaceholder: string;
    searchAria: string;
    petFriendlyOnly: string;
    lightFilterLabel: string;
    allLight: string;
    lightLevels: Record<LightLevel, string>;
    noPlantsMatch: string;
    resetFilters: string;
    snapStep1: string;
    chooseLeafPhoto: string;
    replaceLeafPhoto: string;
    snapStep2: string;
    leafPatterns: Record<LeafPattern, string>;
    snapStep3: string;
    snapMatchLabel: string;
    openFullCareGuide: string;
    recommendedLabel: string;
    matchPlants: string;
    tutorialTitle: string;
    tutorialSubtitle: string;
    chapterLabel: string;
    contactTitle: string;
    contactSubtitle: string;
    contactSuccessTitle: string;
    contactSuccessBody: (name: string, email: string) => string;
    backToGardenia: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailAddressLabel: string;
    emailAddressPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendMessage: string;
    contactErrors: {
      name: string;
      emailEmpty: string;
      emailInvalid: string;
      message: string;
    };
  };
  plants: Record<string, PlantTranslation>;
  ideas: Record<string, GardenIdeaTranslation>;
  tutorialChapters: TutorialChapterTranslation[];
}

export const TRANSLATIONS: Record<Locale, Dictionary> = {
  en: {
    metaTitle: "Gardenia. — Create the garden you've always wanted",
    brand: 'Gardenia.',
    langSwitchLabel: 'فارسی',
    langSwitchAria: 'Switch language to Persian',
    nav: {
      plants: 'Plants',
      products: 'Products',
      community: 'Community',
      company: 'Company',
      aboutUs: 'About Us',
      contactUs: 'Contact us',
      ariaLabel: 'Primary navigation',
    },
    badge: {
      ringText: 'GET IN TOUCH • GET IN TOUCH • GET IN TOUCH •',
      ariaLabel: 'Get in touch with Gardenia',
    },
    hero: {
      headlineLines: ['Create the garden', 'you’ve always wanted'],
      browseLines: ['Browse our', 'collection of garden', 'ideas!'],
      soil: 'Soil',
      moisture: 'Moisture',
      moistureRange: 'R:25-60%',
      watchTutorial: 'Watch Tutorial',
      workspaceLines: ['plants for positive', 'workspaces'],
      merchantPartner: 'Merchant Partner',
      worldwideClients: 'Worldwide Clients',
      clientsSuffix: 'k+',
      exploreHighlightsAria: 'Explore botanical highlights',
      explorePlantsAria: 'Explore garden plants and flowers',
      scrollDownAria: 'Scroll to Garden Plants and Flowers',
    },
    features: {
      headlineLines: ['Garden Plants and', 'Flowers'],
      card1TitleLines: ['Design your', 'garden'],
      card1Body: 'Use our interactive tools to design your dream garden',
      card1Aria: 'Open interactive garden designer',
      card2TitleLines: ['Get garden', 'design ideas'],
      card2Body: 'Use our interactive tools to design your dream garden',
      card2HighlightAria: 'Browse curated garden design highlights',
      card2IdeasAria: 'Open garden design ideas',
      card3TitleLines: ['Find the plants', 'that work for', 'you'],
      learnMore: 'Learn More',
    },
    snap: {
      headlineLines: ['Identify Plants', 'With Snap'],
      body: 'Find the perfect plants for your garden, patio or containers. Use our Plant Finder to find the right perennials, roses, shrubs, trees and many more for your needs.',
      happyCustomers: 'Our Happy Customers',
      rating: '5.0',
      reviews: '(1.5k Reviews)',
      openSnapAria: 'Open Snap plant identifier',
      launchFinderAria: 'Launch Plant Finder',
    },
    newPlants: {
      headlineLines: ['Our New Plants'],
      inspectCarePrefix: 'Inspect care guide for',
      saveFavPrefix: 'Save',
      removeFavPrefix: 'Remove',
      favSuffix: 'favorites',
    },
    community: {
      headlineLines: ['Join the', 'community!'],
      description:
        'Subscribe to The Forager to receive monthly plant tips, store updates, promotions & more',
      emailPlaceholder: 'Your E-mail',
      emailLabel: 'Your E-mail',
      submitAria: 'Subscribe to newsletter',
      emptyEmailError: 'Please enter your email address.',
      invalidEmailError: 'Please enter a valid email address.',
      subscribedPrefix: 'Subscribed',
      subscribedSuffix: 'to The Forager newsletter.',
    },
    footer: {
      tagline:
        "Since 2013, we've guided millions of global users on their botanical garden journey.",
      menuHeading: 'Menu',
      resourceHeading: 'Resource',
      companyHeading: 'Company',
      plants: 'Plants',
      products: 'Products',
      collections: 'Collections',
      aboutUs: 'About us',
      helpCenter: 'Help center',
      blog: 'Blog',
      docs: 'Docs',
      newsletter: 'Newsletter',
      contactUs: 'Contact us',
      support: 'Support',
    },
    modals: {
      closePrefix: 'Close',
      done: 'Done',
      cancel: 'Cancel',
      lightLabel: 'Light',
      wateringLabel: 'Watering',
      temperatureLabel: 'Temperature',
      workspaceFitLabel: 'Workspace Fit',
      petFriendlyYes: 'Pet friendly',
      petFriendlyNo: 'Keep elevated',
      moistureCheckTitle: 'Soil Moisture Check',
      moistureStatus: {
        Optimal: 'Optimal',
        Low: 'Low',
        High: 'High',
      },
      moistureAdvice: {
        Optimal:
          'Soil moisture is in the healthy target zone for strong root aeration.',
        Low: 'Soil is drying out — water thoroughly until excess drains freely.',
        High: 'Soil is saturated — pause watering and allow top 2 inches to dry.',
      },
      savedCollection: 'Saved to Collection',
      saveCollection: 'Save to Collection',
      studioTitle: 'Gardenia Studio',
      studioSubtitle:
        'Interactive Plant Finder, Snap Identifier, and curated garden design plans',
      studioTabsAria: 'Gardenia interactive tools',
      tabFinder: 'Plant Finder',
      tabSnap: 'Snap Identifier',
      tabIdeas: 'Garden Ideas',
      searchPlaceholder: 'Search by plant name or soil type...',
      searchAria: 'Search plants',
      petFriendlyOnly: 'Pet-friendly only',
      lightFilterLabel: 'Light:',
      allLight: 'All',
      lightLevels: {
        Low: 'Low',
        Medium: 'Medium',
        'Bright Indirect': 'Bright Indirect',
      },
      noPlantsMatch: 'No plants match those exact filters.',
      resetFilters: 'Reset filters',
      snapStep1: '1. Upload a leaf snapshot (optional)',
      chooseLeafPhoto: 'Choose leaf photo',
      replaceLeafPhoto: 'Replace leaf photo',
      snapStep2: '2. Select observed leaf pattern',
      leafPatterns: {
        Variegated: 'Variegated',
        'Glossy Dewy': 'Glossy Dewy',
        'Striped Emerald': 'Striped Emerald',
        'Ribbed Velvet': 'Ribbed Velvet',
      },
      snapStep3: '3. Room sunlight exposure',
      snapMatchLabel: 'Snap Botanical Match',
      openFullCareGuide: 'Open Full Care Guide',
      recommendedLabel: 'Recommended:',
      matchPlants: 'Match Plants',
      tutorialTitle: 'Workspace Garden Tutorial',
      tutorialSubtitle: '3-part botanical styling walkthrough by Gardenia Studio',
      chapterLabel: 'Chapter',
      contactTitle: 'Get in touch',
      contactSubtitle:
        'Ask our botanists about workspace greenery, custom planters, or partner nurseries.',
      contactSuccessTitle: 'Message received',
      contactSuccessBody: (name, email) =>
        `Thank you, ${name}. Our Gardenia specialists will reply to ${email} within one business day.`,
      backToGardenia: 'Back to Gardenia',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Clara Lindholm',
      emailAddressLabel: 'Email address',
      emailAddressPlaceholder: 'clara@studio.com',
      messageLabel: 'Tell us about your space',
      messagePlaceholder:
        'Looking for low-maintenance foliage for a north-facing studio...',
      sendMessage: 'Send Message',
      contactErrors: {
        name: 'Please enter your name (at least 2 characters).',
        emailEmpty: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        message:
          'Please share a brief message about your garden (at least 8 characters).',
      },
    },
    plants: {
      'peperomia-variegata': {
        name: 'Peperomia Plants',
        subtitle: 'Moist but well-drained',
        soilMoistureRange: 'R:30-55%',
        wateringSchedule: 'Every 7-10 days',
        temperature: '18°C – 26°C',
        workspaceFit: 'Compact desk & shelf foliage',
        description:
          'Lush mottled foliage with warm golden-olive and plum undertones. Compact, air-purifying, and resilient for bright indoor corners and calm workspaces.',
      },
      'fiddle-leaf-fig': {
        name: 'Fiddle-Leaf Fig',
        subtitle: 'medium moisture, well-draining',
        soilMoistureRange: 'R:25-60%',
        wateringSchedule: 'Every 7-9 days',
        temperature: '18°C – 24°C',
        workspaceFit: 'Statement architectural corner plant',
        description:
          'Sculptural deep-green violin-shaped leaves that anchor sunlit living rooms and studio spaces with bold botanical presence.',
      },
      'calathea-orbifolia': {
        name: 'Calathea Orbifolia',
        subtitle: 'Moist but well-drained',
        soilMoistureRange: 'R:45-70%',
        wateringSchedule: 'Every 5-7 days',
        temperature: '18°C – 25°C',
        workspaceFit: 'Shaded lounge & studio greenery',
        description:
          'Broad, richly veined emerald leaves that gently fold upward at dusk. Thrives in filtered shade with consistent humidity and evenly moist soil.',
      },
      'peperomia-emerald': {
        name: 'Peperomia Plants',
        subtitle: 'Moist but well-drained',
        soilMoistureRange: 'R:30-55%',
        wateringSchedule: 'Every 7-10 days',
        temperature: '18°C – 24°C',
        workspaceFit: 'Tabletop & positive workspace accent',
        description:
          'Deeply corrugated velvet-green leaves with luminous chartreuse edges. Effortlessly adds rich botanical texture to tabletops and minimalist planters.',
      },
    },
    ideas: {
      'calm-workspace': {
        title: 'Positive Workspace Sanctuary',
        space: 'Indoor Workspace',
        plants: ['Peperomia Plants', 'Calathea Orbifolia'],
        summary:
          'Pair low-glare emerald foliage near desks with breathable ceramic planters and a 25–60% soil moisture rhythm for calm visual focus.',
      },
      'sunlit-terrace': {
        title: 'Warm Terracotta Patio',
        space: 'Patio & Balcony',
        plants: ['Fiddle-Leaf Fig', 'Peach Garden Roses'],
        summary:
          'Contrast warm peach and apricot blooms against deep waxy green stems in staggered travertine and matte clay containers.',
      },
      'shaded-courtyard': {
        title: 'Layered Shade Container Corner',
        space: 'Container Garden',
        plants: ['Calathea Orbifolia', 'Peperomia Caperata'],
        summary:
          'Combine ribbed velvet leaves with broad striped fronds at three heights for an effortless, lush botanical vignette.',
      },
    },
    tutorialChapters: [
      {
        step: '01',
        title: 'Balance Light & Foliage Layers',
        duration: '01:45',
        notes:
          'Anchor bright indirect corners with sculptural Fiddle-Leaf Figs and layer medium-light Peperomia foliage along workspace shelves to soften glare.',
      },
      {
        step: '02',
        title: 'Keep Soil Moisture in the 25–60% Sweet Spot',
        duration: '02:10',
        notes:
          'Use well-draining potting mixes and check root-zone moisture weekly. Most indoor tropicals thrive between 25% and 60% moisture without standing water.',
      },
      {
        step: '03',
        title: 'Pair Cut Blooms With Matte Clay Vessels',
        duration: '01:55',
        notes:
          'Trim peach garden rose stems at a 45° angle every three days and place away from direct radiator heat to preserve velvety petals.',
      },
    ],
  },

  fa: {
    metaTitle: 'گاردنیا. — باغی را بسازید که همیشه آرزویش را داشتید',
    brand: 'گاردنیا.',
    langSwitchLabel: 'EN',
    langSwitchAria: 'تغییر زبان به انگلیسی',
    nav: {
      plants: 'گیاهان',
      products: 'محصولات',
      community: 'انجمن',
      company: 'شرکت',
      aboutUs: 'درباره ما',
      contactUs: 'تماس با ما',
      ariaLabel: 'منوی اصلی',
    },
    badge: {
      ringText: 'GARDENIA • GET IN TOUCH • GARDENIA •',
      ariaLabel: 'در تماس با گاردنیا',
    },
    hero: {
      headlineLines: ['باغی را بسازید', 'که همیشه آرزویش را داشتید'],
      browseLines: ['مجموعه ایده‌های', 'باغداری ما را', 'مرور کنید!'],
      soil: 'رطوبت',
      moisture: 'خاک',
      moistureRange: 'بازه ۲۵ تا ۶۰٪',
      watchTutorial: 'تماشای آموزش',
      workspaceLines: ['گیاهان برای فضاهای', 'کاری پرانرژی'],
      merchantPartner: 'شریک تجاری',
      worldwideClients: 'مشتری در سراسر جهان',
      clientsSuffix: 'k+',
      exploreHighlightsAria: 'مشاهده پیشنهادهای گیاه‌شناسی',
      explorePlantsAria: 'مشاهده گیاهان و گل‌های باغچه',
      scrollDownAria: 'اسکرول به بخش گیاهان و گل‌های باغچه',
    },
    features: {
      headlineLines: ['گیاهان و گل‌های', 'باغچه'],
      card1TitleLines: ['باغ خود را', 'طراحی کنید'],
      card1Body: 'از ابزارهای تعاملی ما برای طراحی باغ رویایی خود استفاده کنید',
      card1Aria: 'باز کردن ابزار طراحی باغ',
      card2TitleLines: ['ایده‌های طراحی', 'باغ بگیرید'],
      card2Body: 'از ابزارهای تعاملی ما برای طراحی باغ رویایی خود استفاده کنید',
      card2HighlightAria: 'مرور ایده‌های برگزیده طراحی باغ',
      card2IdeasAria: 'مشاهده ایده‌های طراحی باغ',
      card3TitleLines: ['گیاهان مناسب', 'فضای خود را', 'پیدا کنید'],
      learnMore: 'بیشتر بدانید',
    },
    snap: {
      headlineLines: ['شناسایی گیاهان', 'با اسنپ'],
      body: 'بهترین گیاهان را برای باغچه، تراس یا گلدان‌های خود پیدا کنید. با گیاه‌یاب ما، گیاهان چندساله، رزها، درختچه‌ها، درختان و بسیاری گزینه‌های دیگر را متناسب با نیازتان بیابید.',
      happyCustomers: 'مشتریان راضی ما',
      rating: '۵.۰',
      reviews: '(۱.۵ هزار دیدگاه)',
      openSnapAria: 'باز کردن ابزار شناسایی گیاه اسنپ',
      launchFinderAria: 'باز کردن گیاه‌یاب',
    },
    newPlants: {
      headlineLines: ['گیاهان جدید ما'],
      inspectCarePrefix: 'مشاهده راهنمای نگهداری',
      saveFavPrefix: 'افزودن به علاقه‌مندی‌ها:',
      removeFavPrefix: 'حذف از علاقه‌مندی‌ها:',
      favSuffix: '',
    },
    community: {
      headlineLines: ['به انجمن ما', 'بپیوندید!'],
      description:
        'در خبرنامه ما عضو شوید تا نکات ماهانه نگهداری گیاهان، اخبار فروشگاه، تخفیف‌ها و مطالب بیشتر را دریافت کنید',
      emailPlaceholder: 'ایمیل شما',
      emailLabel: 'ایمیل شما',
      submitAria: 'عضویت در خبرنامه',
      emptyEmailError: 'لطفاً نشانی ایمیل خود را وارد کنید.',
      invalidEmailError: 'لطفاً یک نشانی ایمیل معتبر وارد کنید.',
      subscribedPrefix: 'ایمیل',
      subscribedSuffix: 'در خبرنامه گاردنیا ثبت شد.',
    },
    footer: {
      tagline:
        'از سال ۲۰۱۳، میلیون‌ها علاقه‌مند به طبیعت در سراسر جهان را در مسیر ساخت باغچه‌های رویایی همراهی کرده‌ایم.',
      menuHeading: 'منو',
      resourceHeading: 'منابع',
      companyHeading: 'شرکت',
      plants: 'گیاهان',
      products: 'محصولات',
      collections: 'مجموعه‌ها',
      aboutUs: 'درباره ما',
      helpCenter: 'مرکز راهنما',
      blog: 'وبلاگ',
      docs: 'مستندات',
      newsletter: 'خبرنامه',
      contactUs: 'تماس با ما',
      support: 'پشتیبانی',
    },
    modals: {
      closePrefix: 'بستن',
      done: 'تأیید',
      cancel: 'انصراف',
      lightLabel: 'نور مورد نیاز',
      wateringLabel: 'آبیاری',
      temperatureLabel: 'دمای مناسب',
      workspaceFitLabel: 'سازگاری با حیوانات',
      petFriendlyYes: 'دوستدار حیوانات خانگی',
      petFriendlyNo: 'دور از دسترس حیوانات',
      moistureCheckTitle: 'بررسی رطوبت خاک',
      moistureStatus: {
        Optimal: 'مطلوب',
        Low: 'کم',
        High: 'زیاد',
      },
      moistureAdvice: {
        Optimal: 'رطوبت خاک در بازه سالم و ایده‌آل برای تنفس ریشه‌ها قرار دارد.',
        Low: 'خاک در حال خشک شدن است — به‌طور کامل آبیاری کنید تا آب اضافه خارج شود.',
        High: 'خاک بیش از حد خیس است — آبیاری را متوقف کنید تا سطح خاک کمی خشک شود.',
      },
      savedCollection: 'ذخیره‌شده در کلکسیون',
      saveCollection: 'ذخیره در کلکسیون',
      studioTitle: 'استودیو گاردنیا',
      studioSubtitle:
        'گیاه‌یاب تعاملی، شناسایی برگ با اسنپ و ایده‌های منتخب طراحی باغ',
      studioTabsAria: 'ابزارهای تعاملی گاردنیا',
      tabFinder: 'گیاه‌یاب',
      tabSnap: 'شناسایی با اسنپ',
      tabIdeas: 'ایده‌های طراحی',
      searchPlaceholder: 'جستجو بر اساس نام گیاه یا نوع خاک...',
      searchAria: 'جستجوی گیاهان',
      petFriendlyOnly: 'فقط سازگار با حیوانات',
      lightFilterLabel: 'نور:',
      allLight: 'همه',
      lightLevels: {
        Low: 'کم‌نور',
        Medium: 'نور متوسط',
        'Bright Indirect': 'نور زیاد غیرمستقیم',
      },
      noPlantsMatch: 'گیاهی با این فیلترها پیدا نشد.',
      resetFilters: 'بازنشانی فیلترها',
      snapStep1: '۱. بارگذاری تصویر برگ (اختیاری)',
      chooseLeafPhoto: 'انتخاب تصویر برگ',
      replaceLeafPhoto: 'تغییر تصویر برگ',
      snapStep2: '۲. الگوی برگ را انتخاب کنید',
      leafPatterns: {
        Variegated: 'ابلق و رنگارنگ',
        'Glossy Dewy': 'سبز براق و شبنم‌دار',
        'Striped Emerald': 'زمردی راه‌راه',
        'Ribbed Velvet': 'مخملی شیاردار',
      },
      snapStep3: '۳. میزان نور محیط',
      snapMatchLabel: 'نتیجه شناسایی اسنپ',
      openFullCareGuide: 'مشاهده راهنمای کامل نگهداری',
      recommendedLabel: 'گیاهان پیشنهادی:',
      matchPlants: 'مشاهده گیاهان',
      tutorialTitle: 'آموزش چیدمان گیاهان در فضای کار',
      tutorialSubtitle: 'راهنمای ۳ مرحله‌ای استودیو گاردنیا برای فضای سبز کاری',
      chapterLabel: 'فصل',
      contactTitle: 'تماس با ما',
      contactSubtitle:
        'درباره فضای سبز محیط کار، گلدان‌های سفارشی یا همکاری با گلخانه‌ها از متخصصان ما بپرسید.',
      contactSuccessTitle: 'پیام شما دریافت شد',
      contactSuccessBody: (name, email) =>
        `سپاس از شما ${name} عزیز. کارشناسان گاردنیا ظرف یک روز کاری به نشانی ${email} پاسخ خواهند داد.`,
      backToGardenia: 'بازگشت به گاردنیا',
      fullNameLabel: 'نام و نام خانوادگی',
      fullNamePlaceholder: 'سارا محمدی',
      emailAddressLabel: 'نشانی ایمیل',
      emailAddressPlaceholder: 'sara@studio.ir',
      messageLabel: 'درباره فضای خود برایمان بنویسید',
      messagePlaceholder:
        'به دنبال گیاهان کم‌دردسر برای یک استودیوی نورگیر هستم...',
      sendMessage: 'ارسال پیام',
      contactErrors: {
        name: 'لطفاً نام خود را وارد کنید (حداقل ۲ کاراکتر).',
        emailEmpty: 'لطفاً نشانی ایمیل خود را وارد کنید.',
        emailInvalid: 'لطفاً یک نشانی ایمیل معتبر وارد کنید.',
        message: 'لطفاً پیام کوتاهی درباره فضای خود بنویسید (حداقل ۸ کاراکتر).',
      },
    },
    plants: {
      'peperomia-variegata': {
        name: 'پپرومیا ابلق',
        subtitle: 'خاک مرطوب با زهکشی مناسب',
        soilMoistureRange: 'بازه ۳۰ تا ۵۵٪',
        wateringSchedule: 'هر ۷ تا ۱۰ روز',
        temperature: '۱۸ تا ۲۶ درجه سانتی‌گراد',
        workspaceFit: 'گیاه جمع‌وجور میز و قفسه',
        description:
          'برگ‌های متراکم و نقش‌دار با طیف‌های گرم زیتونی، طلایی و ارغوانی. جمع‌وجور، تصفیه‌کننده هوا و مقاوم برای گوشه‌های روشن خانه و میز کار.',
      },
      'fiddle-leaf-fig': {
        name: 'فیکوس لیراتا',
        subtitle: 'رطوبت متوسط، با زهکشی خوب',
        soilMoistureRange: 'بازه ۲۵ تا ۶۰٪',
        wateringSchedule: 'هر ۷ تا ۹ روز',
        temperature: '۱۸ تا ۲۴ درجه سانتی‌گراد',
        workspaceFit: 'گیاه شاخص گوشه‌های نورگیر',
        description:
          'برگ‌های مجسمه‌ای و سبز تیره شبیه ویولن که به اتاق‌های نشیمن پرنور و استودیوهای مدرن جلوه‌ای چشمگیر و طبیعی می‌بخشد.',
      },
      'calathea-orbifolia': {
        name: 'کالاتیا اوربیفولیا',
        subtitle: 'خاک مرطوب با زهکشی مناسب',
        soilMoistureRange: 'بازه ۴۵ تا ۷۰٪',
        wateringSchedule: 'هر ۵ تا ۷ روز',
        temperature: '۱۸ تا ۲۵ درجه سانتی‌گراد',
        workspaceFit: 'گیاه سرسبز فضاهای نیم‌سایه',
        description:
          'برگ‌های پهن و رگبرگ‌دار زمردی که هنگام غروب به آرامی به سمت بالا جمع می‌شوند. عاشق نور فیلترشده، رطوبت پایدار و خاک مرطوب است.',
      },
      'peperomia-emerald': {
        name: 'پپرومیا مخملی',
        subtitle: 'خاک مرطوب با زهکشی مناسب',
        soilMoistureRange: 'بازه ۳۰ تا ۵۵٪',
        wateringSchedule: 'هر ۷ تا ۱۰ روز',
        temperature: '۱۸ تا ۲۴ درجه سانتی‌گراد',
        workspaceFit: 'زینت‌بخش میز و فضای کاری آرام',
        description:
          'برگ‌های سبز مخملی و شیاردار با حاشیه‌های روشن لیمویی. به‌سادگی بافتی غنی و زنده به میز کار و گلدان‌های مینیمال می‌بخشد.',
      },
    },
    ideas: {
      'calm-workspace': {
        title: 'پناهگاه آرامش فضای کار',
        space: 'فضای کار داخلی',
        plants: ['پپرومیا ابلق', 'کالاتیا اوربیفولیا'],
        summary:
          'برگ‌های زمردی بدون بازتاب را کنار میز کار با گلدان‌های سرامیکی تنفس‌پذیر و رطوبت خاک ۲۵ تا ۶۰ درصد ترکیب کنید تا تمرکز بصری افزایش یابد.',
      },
      'sunlit-terrace': {
        title: 'تراس گرم سفالی',
        space: 'تراس و بالکن',
        plants: ['فیکوس لیراتا', 'رزهای هلویی باغچه‌ای'],
        summary:
          'تضاد شکوفه‌های گرم هلویی و زردآلویی در کنار ساقه‌های سبز براق در گلدان‌های سفالی مات و تراورتن، گرمای دلپذیری به تراس می‌دهد.',
      },
      'shaded-courtyard': {
        title: 'گوشه گلدانی سایه‌دوست',
        space: 'باغچه گلدانی',
        plants: ['کالاتیا اوربیفولیا', 'پپرومیا مخملی'],
        summary:
          'برگ‌های مخملی شیاردار را همراه با برگ‌های پهن راه‌راه در سه ارتفاع مختلف بچینید تا ترکیبی سرسبز و کم‌زحمت بسازید.',
      },
    },
    tutorialChapters: [
      {
        step: '۰۱',
        title: 'تعادل نور و لایه‌بندی برگ‌ها',
        duration: '۰۱:۴۵',
        notes:
          'گوشه‌های با نور غیرمستقیم زیاد را با فیکوس لیراتا شاخص کنید و گیاهان پپرومیا را در قفسه‌های محیط کار بچینید تا نور محیط نرم‌تر شود.',
      },
      {
        step: '۰۲',
        title: 'نگه داشتن رطوبت خاک در بازه ۲۵ تا ۶۰ درصد',
        duration: '۰۲:۱۰',
        notes:
          'از ترکیب خاک با زهکشی بالا استفاده کنید و رطوبت ریشه را هفتگی بسنجید. بیشتر گیاهان آپارتمانی در رطوبت ۲۵ تا ۶۰ درصد بهترین رشد را دارند.',
      },
      {
        step: '۰۳',
        title: 'ترکیب گل‌های شاخه‌بریده با گلدان‌های سفالی مات',
        duration: '۰۱:۵۵',
        notes:
          'ساقه رزهای هلویی را هر سه روز یک‌بار با زاویه ۴۵ درجه کوتاه کنید و دور از حرارت مستقیم قرار دهید تا طراوت گلبرگ‌ها حفظ شود.',
      },
    ],
  },
};
