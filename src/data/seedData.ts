import {
  AdminOrder,
  AdminProduct,
  AdminStoreSettings,
  Banner,
  Category,
  StorePolicies,
} from '../types';

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    slug: 'shalwar-kameez',
    name: 'Shalwar Kameez / Suits',
    nameUr: 'شلوار قمیض / سوٹس',
    image: '/src/assets/images/product_shalwar_kameez_charcoal_1796525871820.jpg',
    visualKey: 'shalwar-kameez',
    order: 1,
    active: true,
  },
  {
    id: 'cat-2',
    slug: 'kurta',
    name: 'Kurta',
    nameUr: 'کرتہ',
    image: '/src/assets/images/product_kurta_ivory_1796525872773.jpg',
    visualKey: 'kurta',
    order: 2,
    active: true,
  },
  {
    id: 'cat-3',
    slug: 'waistcoat',
    name: 'Waistcoat',
    nameUr: 'واسکٹ',
    image: '/src/assets/images/product_waistcoat_navy_1796525873833.jpg',
    visualKey: 'waistcoat',
    order: 3,
    active: true,
  },
  {
    id: 'cat-4',
    slug: 'shirts',
    name: 'Shirts',
    nameUr: 'شرٹس',
    image: '/src/assets/images/product_oxford_shirt_sky_1796525873241.jpg',
    visualKey: 'shirts',
    order: 4,
    active: true,
  },
  {
    id: 'cat-5',
    slug: 'tshirts-polos',
    name: 'T-Shirts & Polos',
    nameUr: 'ٹی شرٹس اور پولو',
    image: '',
    visualKey: 'polo',
    order: 5,
    active: true,
  },
  {
    id: 'cat-6',
    slug: 'jeans-trousers',
    name: 'Jeans & Trousers',
    nameUr: 'جینز اور ٹراؤزرز',
    image: '',
    visualKey: 'trousers',
    order: 6,
    active: true,
  },
  {
    id: 'cat-7',
    slug: 'shoes-sandals',
    name: 'Shoes & Sandals',
    nameUr: 'جوتے اور چپل',
    image: '',
    visualKey: 'shoes',
    order: 7,
    active: true,
  },
  {
    id: 'cat-8',
    slug: 'winter-wear',
    name: 'Winter Wear',
    nameUr: 'ونٹر ویئر',
    image: '/src/assets/images/promo_winter_menswear_1796525873940.jpg',
    visualKey: 'winter',
    order: 8,
    active: true,
  },
  {
    id: 'cat-9',
    slug: 'watches-accessories',
    name: 'Watches & Accessories',
    nameUr: 'گھڑیاں اور لوازمات',
    image: '',
    visualKey: 'watches',
    order: 9,
    active: true,
  },
];

export const SEED_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    heading: 'Dress with Distinction',
    headingUr: 'وقار اور نفاست کا انتخاب',
    subtext: 'Premium menswear. Cash on Delivery across Pakistan.',
    subtextUr: 'اعلیٰ معیار کے مردانہ ملبوسات۔ پورے پاکستان میں کیش آن ڈیلیوری کی سہولت۔',
    buttonText: 'Shop Now',
    buttonTextUr: 'خریداری کریں',
    buttonLink: '/shop',
    desktopImage: '/src/assets/images/hero_menswear_kurta_1796525872258.jpg',
    mobileImage: '/src/assets/images/hero_menswear_kurta_1796525872258.jpg',
    order: 1,
    active: true,
  },
  {
    id: 'banner-2',
    heading: 'Winter Collection Is Here',
    headingUr: 'سردیوں کی نئی کلیکشن',
    subtext: 'Structured overcoats, fine-knit sweaters, and tailored winter layers.',
    subtextUr: 'معیاری وول کوٹس، گرم سوئیٹرز اور ونٹر ویئر۔',
    buttonText: 'Explore Winter Wear',
    buttonTextUr: 'ونٹر ویئر دیکھیں',
    buttonLink: '/shop?category=winter-wear',
    desktopImage: '/src/assets/images/promo_winter_menswear_1796525873940.jpg',
    mobileImage: '/src/assets/images/promo_winter_menswear_1796525873940.jpg',
    order: 2,
    active: true,
  },
];

export const SEED_PRODUCTS: AdminProduct[] = [
  {
    id: 'prod-1',
    slug: 'premium-cotton-shalwar-kameez-charcoal',
    name: 'Premium Cotton Shalwar Kameez – Charcoal',
    nameUr: 'پریمیم کاٹن شلوار قمیض – چارکول',
    categoryId: 'cat-1',
    categoryName: 'Shalwar Kameez / Suits',
    categoryNameUr: 'شلوار قمیض / سوٹس',
    description:
      'Cut from breathable long-staple Egyptian cotton with a structured mandarin collar, tonal concealed placket stitching, and tailored straight shalwar.',
    descriptionUr:
      'اعلیٰ معیار کے مصری کاٹن سے تیار کردہ نفیس شلوار قمیض، مضبوط کالر اور خوبصورت سلائی کے ساتھ۔',
    fabricCare: '100% Egyptian Combed Cotton · Cold gentle machine wash · Steam press medium.',
    fabricCareUr: '100% مصری کاٹن · ٹھنڈے پانی سے دھوئیں · درمیانی آنچ پر استری کریں۔',
    images: [
      '/src/assets/images/product_shalwar_kameez_charcoal_1796525871820.jpg',
      '/src/assets/images/hero_menswear_kurta_1796525872258.jpg',
    ],
    visualKey: 'shalwar-kameez',
    markazPrice: 3199,
    markup: 300,
    sellingPrice: 3499,
    markazUrl: 'https://markaz.app/products/charcoal-cotton-suit',
    markazNote: 'Supplier: Faisalabad Fine Looms · True to Pakistani standard sizing',
    colors: [
      { name: 'Charcoal', nameUr: 'چارکول', hex: '#374151' },
      { name: 'Midnight Navy', nameUr: 'نیوی', hex: '#0F1B2D' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Charcoal', stock: 6 },
      { size: 'M', color: 'Charcoal', stock: 12 },
      { size: 'L', color: 'Charcoal', stock: 9 },
      { size: 'XL', color: 'Charcoal', stock: 4 },
      { size: 'XXL', color: 'Charcoal', stock: 0 },
      { size: 'M', color: 'Midnight Navy', stock: 5 },
      { size: 'L', color: 'Midnight Navy', stock: 7 },
    ],
    totalStock: 43,
    featured: true,
    newArrival: true,
    bestSeller: true,
    active: true,
    createdAt: '2026-11-28T10:00:00.000Z',
  },
  {
    id: 'prod-2',
    slug: 'classic-embroidered-kurta-ivory',
    name: 'Classic Embroidered Kurta – Ivory',
    nameUr: 'کلاسک کڑھائی والا کرتہ – آئیوری',
    categoryId: 'cat-2',
    categoryName: 'Kurta',
    categoryNameUr: 'کرتہ',
    description:
      'Refined ivory cotton kurta finished with subtle antique-gold geometric threadwork along the neckline and button placket. Ideal for Jummah and festive gatherings.',
    descriptionUr:
      'نفیس آئیوری کاٹن کرتہ، گلے اور پٹی پر سنہری دھاگے کی خوبصورت کڑھائی کے ساتھ۔',
    fabricCare: '100% Mercerized Cotton · Hand wash or gentle cycle · Iron inside out.',
    fabricCareUr: '100% مرسرائزڈ کاٹن · ہلکے ہاتھ سے دھوئیں · الٹا کر کے استری کریں۔',
    images: ['/src/assets/images/product_kurta_ivory_1796525872773.jpg'],
    visualKey: 'kurta',
    markazPrice: 2499,
    markup: 300,
    sellingPrice: 2799,
    markazUrl: 'https://markaz.app/products/ivory-embroidered-kurta',
    markazNote: 'Supplier: Lahore Heritage Craft · Fast dispatch',
    colors: [
      { name: 'Ivory Cream', nameUr: 'آئیوری', hex: '#F3EFE0' },
      { name: 'Sandstone', nameUr: 'ریت رنگ', hex: '#D6C7AE' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Ivory Cream', stock: 5 },
      { size: 'M', color: 'Ivory Cream', stock: 10 },
      { size: 'L', color: 'Ivory Cream', stock: 8 },
      { size: 'XL', color: 'Ivory Cream', stock: 6 },
      { size: 'XXL', color: 'Ivory Cream', stock: 3 },
      { size: 'S', color: 'Sandstone', stock: 2 },
      { size: 'M', color: 'Sandstone', stock: 4 },
      { size: 'L', color: 'Sandstone', stock: 5 },
      { size: 'XL', color: 'Sandstone', stock: 0 },
      { size: 'XXL', color: 'Sandstone', stock: 1 },
    ],
    totalStock: 44,
    featured: true,
    newArrival: true,
    bestSeller: true,
    active: true,
    createdAt: '2026-11-27T10:00:00.000Z',
  },
  {
    id: 'prod-3',
    slug: 'formal-waistcoat-navy',
    name: 'Formal Waistcoat – Navy',
    nameUr: 'فارمل واسکٹ – نیوی بلیو',
    categoryId: 'cat-3',
    categoryName: 'Waistcoat',
    categoryNameUr: 'واسکٹ',
    description:
      'Structured tropical-wool blend waistcoat tailored for sharp layering over kurtas and dress shirts, complete with antique brass buttons and satin lining.',
    descriptionUr:
      'کرتے اور شرٹ پر پہننے کے لیے موزوں، عمدہ سلائی اور پیتل کے بٹنوں والی فارمل واسکٹ۔',
    fabricCare: 'Poly-Wool Suiting Blend · Dry clean recommended.',
    fabricCareUr: 'پولی وول سوٹنگ · ڈرائی کلین تجویز کردہ ہے۔',
    images: ['/src/assets/images/product_waistcoat_navy_1796525873833.jpg'],
    visualKey: 'waistcoat',
    markazPrice: 3999,
    markup: 300,
    sellingPrice: 4299,
    oldPrice: 4799,
    markazUrl: 'https://markaz.app/products/navy-formal-waistcoat',
    markazNote: 'Includes matching pocket square inside chest pocket',
    colors: [
      { name: 'Deep Navy', nameUr: 'گہرا نیوی', hex: '#0F1B2D' },
      { name: 'Charcoal', nameUr: 'چارکول', hex: '#2D3748' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Deep Navy', stock: 4 },
      { size: 'M', color: 'Deep Navy', stock: 7 },
      { size: 'L', color: 'Deep Navy', stock: 6 },
      { size: 'XL', color: 'Deep Navy', stock: 4 },
      { size: 'XXL', color: 'Deep Navy', stock: 2 },
      { size: 'S', color: 'Charcoal', stock: 0 },
      { size: 'M', color: 'Charcoal', stock: 3 },
      { size: 'L', color: 'Charcoal', stock: 4 },
      { size: 'XL', color: 'Charcoal', stock: 2 },
      { size: 'XXL', color: 'Charcoal', stock: 0 },
    ],
    totalStock: 32,
    featured: true,
    newArrival: false,
    bestSeller: true,
    active: true,
    createdAt: '2026-11-25T10:00:00.000Z',
  },
  {
    id: 'prod-4',
    slug: 'slim-fit-oxford-shirt-sky-blue',
    name: 'Slim Fit Oxford Shirt – Sky Blue',
    nameUr: 'سلم فٹ آکسفورڈ شرٹ – آسمانی',
    categoryId: 'cat-4',
    categoryName: 'Shirts',
    categoryNameUr: 'شرٹس',
    description:
      'Crisp basketweave Oxford cotton button-down with mother-of-pearl buttons, single chest pocket, and versatile office-to-weekend tailored cut.',
    descriptionUr:
      'آفس اور روزمرہ استعمال کے لیے بہترین، خالص آکسفورڈ کاٹن سلم فٹ شرٹ۔',
    fabricCare: '100% Oxford Cotton · Machine wash warm · Tumble dry low.',
    fabricCareUr: '100% آکسفورڈ کاٹن · مشین واش · ہلکی استری۔',
    images: ['/src/assets/images/product_oxford_shirt_sky_1796525873241.jpg'],
    visualKey: 'shirts',
    markazPrice: 2199,
    markup: 300,
    sellingPrice: 2499,
    markazUrl: 'https://markaz.app/products/oxford-shirt-sky',
    markazNote: 'Consistent seller, Sialkot export surplus mill',
    colors: [
      { name: 'Sky Blue', nameUr: 'آسمانی', hex: '#7BA7D9' },
      { name: 'Crisp White', nameUr: 'سفید', hex: '#F9FAFB' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Sky Blue', stock: 8 },
      { size: 'M', color: 'Sky Blue', stock: 14 },
      { size: 'L', color: 'Sky Blue', stock: 11 },
      { size: 'XL', color: 'Sky Blue', stock: 5 },
      { size: 'XXL', color: 'Sky Blue', stock: 0 },
      { size: 'S', color: 'Crisp White', stock: 6 },
      { size: 'M', color: 'Crisp White', stock: 9 },
      { size: 'L', color: 'Crisp White', stock: 7 },
      { size: 'XL', color: 'Crisp White', stock: 3 },
      { size: 'XXL', color: 'Crisp White', stock: 2 },
    ],
    totalStock: 65,
    featured: true,
    newArrival: true,
    bestSeller: true,
    active: true,
    createdAt: '2026-11-26T10:00:00.000Z',
  },
  {
    id: 'prod-5',
    slug: 'camel-wool-tailored-overcoat',
    name: 'Camel Wool Tailored Overcoat',
    nameUr: 'اونٹ رنگ وول اوورکوٹ',
    categoryId: 'cat-8',
    categoryName: 'Winter Wear',
    categoryNameUr: 'ونٹر ویئر',
    description:
      'Double-faced wool-blend overcoat with notched lapels, horn-style buttons, and full satin lining built for northern winters.',
    descriptionUr:
      'سرد موسم کے لیے گرم اور شاندار وول مکس اوورکوٹ، نفیس لائننگ اور مضبوط سلائی کے ساتھ۔',
    fabricCare: '70% Wool, 30% Polyester · Dry clean only.',
    fabricCareUr: '70% وول، 30% پولی ایسٹر · صرف ڈرائی کلین۔',
    images: ['/src/assets/images/promo_winter_menswear_1796525873940.jpg'],
    visualKey: 'winter',
    markazPrice: 7499,
    markup: 500,
    sellingPrice: 7999,
    oldPrice: 8999,
    markazUrl: 'https://markaz.app/products/camel-overcoat',
    markazNote: 'Heavy parcel — confirm winter stock with supplier before dispatch',
    colors: [
      { name: 'Camel', nameUr: 'کیمل', hex: '#B58958' },
      { name: 'Charcoal', nameUr: 'چارکول', hex: '#2B303A' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'M', color: 'Camel', stock: 3 },
      { size: 'L', color: 'Camel', stock: 4 },
      { size: 'XL', color: 'Camel', stock: 2 },
      { size: 'XXL', color: 'Camel', stock: 1 },
      { size: 'M', color: 'Charcoal', stock: 2 },
      { size: 'L', color: 'Charcoal', stock: 3 },
      { size: 'XL', color: 'Charcoal', stock: 0 },
      { size: 'XXL', color: 'Charcoal', stock: 1 },
    ],
    totalStock: 16,
    featured: true,
    newArrival: true,
    bestSeller: false,
    active: true,
    createdAt: '2026-11-29T10:00:00.000Z',
  },
  {
    id: 'prod-6',
    slug: 'royal-boski-wash-wear-suit-navy',
    name: 'Royal Wash & Wear Shalwar Kameez – Navy',
    nameUr: 'رائل واش اینڈ ویئر سوٹ – نیوی',
    categoryId: 'cat-1',
    categoryName: 'Shalwar Kameez / Suits',
    categoryNameUr: 'شلوار قمیض / سوٹس',
    description:
      'Wrinkle-resistant drape-finish wash & wear suiting with clean hidden placket and cuffs. Effortless elegance all day.',
    descriptionUr:
      'سلوٹوں سے پاک واش اینڈ ویئر فیبرک میں تیار کردہ نفیس نیوی سوٹ۔',
    fabricCare: 'Micro-Polyester & Viscose Blend · Easy machine wash · Low iron.',
    fabricCareUr: 'مائیکرو پولی ایسٹر · آسان دھلائی · ہلکی استری۔',
    images: ['/src/assets/images/hero_menswear_kurta_1796525872258.jpg'],
    visualKey: 'shalwar-kameez',
    markazPrice: 2999,
    markup: 300,
    sellingPrice: 3299,
    markazUrl: 'https://markaz.app/products/royal-navy-suit',
    markazNote: 'Best value suit for corporate and formal wear',
    colors: [
      { name: 'Deep Navy', nameUr: 'گہرا نیوی', hex: '#0F1B2D' },
      { name: 'Slate Grey', nameUr: 'سلیٹی', hex: '#4B5563' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Deep Navy', stock: 4 },
      { size: 'M', color: 'Deep Navy', stock: 8 },
      { size: 'L', color: 'Deep Navy', stock: 8 },
      { size: 'XL', color: 'Deep Navy', stock: 5 },
      { size: 'XXL', color: 'Deep Navy', stock: 2 },
      { size: 'S', color: 'Slate Grey', stock: 3 },
      { size: 'M', color: 'Slate Grey', stock: 5 },
      { size: 'L', color: 'Slate Grey', stock: 4 },
      { size: 'XL', color: 'Slate Grey', stock: 0 },
      { size: 'XXL', color: 'Slate Grey', stock: 1 },
    ],
    totalStock: 40,
    featured: false,
    newArrival: false,
    bestSeller: true,
    active: true,
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: 'prod-7',
    slug: 'mercerized-pique-polo-navy',
    name: 'Mercerized Piqué Polo – Deep Navy',
    nameUr: 'مرسرائزڈ پولو شرٹ – نیوی',
    categoryId: 'cat-5',
    categoryName: 'T-Shirts & Polos',
    categoryNameUr: 'ٹی شرٹس اور پولو',
    description:
      'Breathable honeycomb piqué knit polo with ribbed collar, gold-tipped trim, and two-button placket.',
    descriptionUr:
      'ہوادار پیکی کاٹن پولو شرٹ، نفیس کالر اور پائیدار رنگ کے ساتھ۔',
    fabricCare: '100% Combed Piqué Cotton · Machine wash cold.',
    fabricCareUr: '100% کاٹن · ٹھنڈے پانی سے دھوئیں۔',
    images: [],
    visualKey: 'polo',
    markazPrice: 1499,
    markup: 300,
    sellingPrice: 1799,
    markazUrl: 'https://markaz.app/products/pique-polo-navy',
    markazNote: 'Faisalabad knitwear supplier',
    colors: [
      { name: 'Navy', nameUr: 'نیوی', hex: '#0F1B2D' },
      { name: 'Forest Green', nameUr: 'سبز', hex: '#1E4635' },
      { name: 'Off White', nameUr: 'سفید', hex: '#F5F2EB' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Navy', stock: 5 },
      { size: 'M', color: 'Navy', stock: 9 },
      { size: 'L', color: 'Navy', stock: 10 },
      { size: 'XL', color: 'Navy', stock: 6 },
      { size: 'XXL', color: 'Navy', stock: 3 },
      { size: 'S', color: 'Forest Green', stock: 4 },
      { size: 'M', color: 'Forest Green', stock: 6 },
      { size: 'L', color: 'Forest Green', stock: 5 },
      { size: 'XL', color: 'Forest Green', stock: 2 },
      { size: 'XXL', color: 'Forest Green', stock: 0 },
      { size: 'S', color: 'Off White', stock: 3 },
      { size: 'M', color: 'Off White', stock: 7 },
      { size: 'L', color: 'Off White', stock: 4 },
      { size: 'XL', color: 'Off White', stock: 3 },
      { size: 'XXL', color: 'Off White', stock: 1 },
    ],
    totalStock: 68,
    featured: false,
    newArrival: true,
    bestSeller: false,
    active: true,
    createdAt: '2026-11-22T10:00:00.000Z',
  },
  {
    id: 'prod-8',
    slug: 'stretch-chino-trousers-stone',
    name: 'Tailored Stretch Chinos – Warm Stone',
    nameUr: 'اسٹریچ چینو ٹراؤزر – اسٹون',
    categoryId: 'cat-6',
    categoryName: 'Jeans & Trousers',
    categoryNameUr: 'جینز اور ٹراؤزرز',
    description:
      'Tapered slim-straight cotton twill chinos with 2% elastane for all-day movement from desk to dinner.',
    descriptionUr:
      'آرام دہ کاٹن ٹوئل چینو پینٹ، اسمارٹ کیژول اور آفس کے لیے موزوں۔',
    fabricCare: '98% Cotton, 2% Elastane · Wash separately.',
    fabricCareUr: '98% کاٹن · الگ دھوئیں۔',
    images: [],
    visualKey: 'trousers',
    markazPrice: 1999,
    markup: 300,
    sellingPrice: 2299,
    oldPrice: 2599,
    markazUrl: 'https://markaz.app/products/stretch-chinos-stone',
    markazNote: 'Check waist size map: M=30-31, L=32-33, XL=34-35, XXL=36-38',
    colors: [
      { name: 'Warm Stone', nameUr: 'اسٹون', hex: '#C8BFA8' },
      { name: 'Charcoal', nameUr: 'چارکول', hex: '#374151' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Warm Stone', stock: 3 },
      { size: 'M', color: 'Warm Stone', stock: 8 },
      { size: 'L', color: 'Warm Stone', stock: 9 },
      { size: 'XL', color: 'Warm Stone', stock: 4 },
      { size: 'XXL', color: 'Warm Stone', stock: 2 },
      { size: 'S', color: 'Charcoal', stock: 2 },
      { size: 'M', color: 'Charcoal', stock: 5 },
      { size: 'L', color: 'Charcoal', stock: 6 },
      { size: 'XL', color: 'Charcoal', stock: 3 },
      { size: 'XXL', color: 'Charcoal', stock: 0 },
    ],
    totalStock: 42,
    featured: false,
    newArrival: false,
    bestSeller: true,
    active: true,
    createdAt: '2026-11-18T10:00:00.000Z',
  },
  {
    id: 'prod-9',
    slug: 'handcrafted-peshawari-chappal-walnut',
    name: 'Handcrafted Leather Peshawari Chappal – Walnut',
    nameUr: 'خالص چمڑے کی پشاوری چپل – اخروٹ رنگ',
    categoryId: 'cat-7',
    categoryName: 'Shoes & Sandals',
    categoryNameUr: 'جوتے اور چپل',
    description:
      'Genuine full-grain cowhide leather upper with cushioned footbed and durable non-slip sole. Pairs naturally with Shalwar Kameez.',
    descriptionUr:
      'خالص چمڑے سے بنی پائیدار اور آرام دہ پشاوری چپل، شلوار قمیض کے ساتھ بہترین جوڑ۔',
    fabricCare: 'Full-Grain Leather · Wipe with damp cloth and condition monthly.',
    fabricCareUr: 'خالص چمڑا · نرم کپڑے سے صاف کریں۔',
    images: [],
    visualKey: 'shoes',
    markazPrice: 2699,
    markup: 300,
    sellingPrice: 2999,
    markazUrl: 'https://markaz.app/products/peshawari-chappal-walnut',
    markazNote: 'Sizes S=40, M=41, L=42, XL=43, XXL=44',
    colors: [
      { name: 'Walnut Brown', nameUr: 'اخروٹ', hex: '#5C3A21' },
      { name: 'Jet Black', nameUr: 'سیاہ', hex: '#18181B' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { size: 'S', color: 'Walnut Brown', stock: 3 },
      { size: 'M', color: 'Walnut Brown', stock: 5 },
      { size: 'L', color: 'Walnut Brown', stock: 6 },
      { size: 'XL', color: 'Walnut Brown', stock: 4 },
      { size: 'XXL', color: 'Walnut Brown', stock: 2 },
      { size: 'S', color: 'Jet Black', stock: 4 },
      { size: 'M', color: 'Jet Black', stock: 6 },
      { size: 'L', color: 'Jet Black', stock: 5 },
      { size: 'XL', color: 'Jet Black', stock: 0 },
      { size: 'XXL', color: 'Jet Black', stock: 1 },
    ],
    totalStock: 36,
    featured: false,
    newArrival: true,
    bestSeller: false,
    active: true,
    createdAt: '2026-11-24T10:00:00.000Z',
  },
  {
    id: 'prod-10',
    slug: 'heritage-chronograph-leather-watch',
    name: 'Heritage Chronograph Leather Watch – Gold & Navy',
    nameUr: 'ہیریٹیج لیدر گھڑی – سنہری اور نیوی',
    categoryId: 'cat-9',
    categoryName: 'Watches & Accessories',
    categoryNameUr: 'گھڑیاں اور لوازمات',
    description:
      '40mm brushed gold-tone stainless steel case, deep navy dial with subtle baton markers, and stitched Italian-grain leather strap.',
    descriptionUr:
      '40 ملی میٹر گولڈ ٹون اسٹینلیس اسٹیل کیس اور نیوی ڈائل کے ساتھ نفیس کلائی گھڑی۔',
    fabricCare: 'Water resistant 3 ATM · Presented in rigid gift box.',
    fabricCareUr: 'واٹر ریزسٹنٹ 3 ATM · خوبصورت گفٹ باکس میں دستیاب۔',
    images: [],
    visualKey: 'watches',
    markazPrice: 2899,
    markup: 300,
    sellingPrice: 3199,
    oldPrice: 3699,
    markazUrl: 'https://markaz.app/products/heritage-watch-navy',
    markazNote: 'Check battery seal before courier handover',
    colors: [
      { name: 'Navy & Gold', nameUr: 'نیوی اور سنہری', hex: '#B8924A' },
    ],
    sizes: ['One Size'],
    variants: [{ size: 'One Size', color: 'Navy & Gold', stock: 12 }],
    totalStock: 12,
    featured: true,
    newArrival: false,
    bestSeller: false,
    active: true,
    createdAt: '2026-11-15T10:00:00.000Z',
  },
  {
    id: 'prod-11',
    slug: 'cable-knit-merino-sweater-charcoal',
    name: 'Fine-Knit Crewneck Sweater – Charcoal',
    nameUr: 'فائن نٹ سوئیٹر – چارکول',
    categoryId: 'cat-8',
    categoryName: 'Winter Wear',
    categoryNameUr: 'ونٹر ویئر',
    description:
      'Mid-weight combed knit sweater designed to layer effortlessly over Oxford shirts or under coats without bulk.',
    descriptionUr:
      'شرٹ یا کوٹ کے نیچے پہننے کے لیے ہلکا اور گرم نٹ سوئیٹر۔',
    fabricCare: '80% Cotton, 20% Merino Blend · Dry flat.',
    fabricCareUr: '80% کاٹن، 20% وول · ہموار سطح پر خشک کریں۔',
    images: [],
    visualKey: 'winter',
    markazPrice: 2399,
    markup: 300,
    sellingPrice: 2699,
    markazUrl: 'https://markaz.app/products/knit-sweater-charcoal',
    markazNote: 'Low stock alert item for testing',
    colors: [
      { name: 'Charcoal', nameUr: 'چارکول', hex: '#374151' },
      { name: 'Navy', nameUr: 'نیوی', hex: '#0F1B2D' },
    ],
    sizes: ['M', 'L', 'XL'],
    variants: [
      { size: 'M', color: 'Charcoal', stock: 2 },
      { size: 'L', color: 'Charcoal', stock: 1 },
      { size: 'XL', color: 'Charcoal', stock: 1 },
      { size: 'M', color: 'Navy', stock: 0 },
      { size: 'L', color: 'Navy', stock: 1 },
      { size: 'XL', color: 'Navy', stock: 0 },
    ],
    totalStock: 5,
    featured: false,
    newArrival: false,
    bestSeller: false,
    active: true,
    createdAt: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'prod-12',
    slug: 'textured-jamawar-waistcoat-olive',
    name: 'Textured Jamawar Waistcoat – Olive Stone',
    nameUr: 'جامہ وار واسکٹ – زیتونی',
    categoryId: 'cat-3',
    categoryName: 'Waistcoat',
    categoryNameUr: 'واسکٹ',
    description:
      'Subtle self-woven ceremonial waistcoat crafted for Nikah, Eid, and formal receptions.',
    descriptionUr:
      'نکاح، عید اور تقریبات کے لیے نفیس سیلف پرنٹ جامہ وار واسکٹ۔',
    fabricCare: 'Jacquard Suiting · Dry clean only.',
    fabricCareUr: 'جیکارڈ سوٹنگ · صرف ڈرائی کلین۔',
    images: ['/src/assets/images/product_waistcoat_navy_1796525873833.jpg'],
    visualKey: 'waistcoat',
    markazPrice: 4199,
    markup: 300,
    sellingPrice: 4499,
    markazUrl: 'https://markaz.app/products/jamawar-waistcoat-olive',
    markazNote: 'Popular wedding season piece',
    colors: [
      { name: 'Olive Stone', nameUr: 'زیتونی', hex: '#556046' },
      { name: 'Deep Navy', nameUr: 'نیوی', hex: '#0F1B2D' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    variants: [
      { size: 'S', color: 'Olive Stone', stock: 2 },
      { size: 'M', color: 'Olive Stone', stock: 4 },
      { size: 'L', color: 'Olive Stone', stock: 5 },
      { size: 'XL', color: 'Olive Stone', stock: 3 },
      { size: 'S', color: 'Deep Navy', stock: 1 },
      { size: 'M', color: 'Deep Navy', stock: 3 },
      { size: 'L', color: 'Deep Navy', stock: 2 },
      { size: 'XL', color: 'Deep Navy', stock: 0 },
    ],
    totalStock: 20,
    featured: false,
    newArrival: true,
    bestSeller: false,
    active: true,
    createdAt: '2026-11-21T10:00:00.000Z',
  },
];

export const DEFAULT_POLICIES: StorePolicies = {
  privacy: {
    title: 'Privacy Policy',
    titleUr: 'پرائیویسی پالیسی',
    content: `At NAYAB COLLECTION, we respect your privacy and protect every personal detail you share with us.

Information We Collect
When you place an order or contact us, we collect your full name, Pakistani mobile number, delivery city, complete street address, optional email address, and payment verification details (such as Easypaisa Transaction ID and optional payment screenshot).

How We Use Your Information
Your details are used strictly to confirm your order, coordinate courier delivery across Pakistan, verify manual Easypaisa payments, and assist you with exchanges or customer support.

Data Protection & Sharing
We never sell or rent your personal information to third parties. Only the minimum delivery details required (name, phone number, city, and address) are shared with our courier and fulfilment partners to deliver your parcel.

Payment Security
We do not store credit card numbers or banking PINs on our website. Cash on Delivery is paid directly to the courier rider, and Easypaisa transfers are verified manually by our team.

Contact Us About Privacy
If you would like to update or remove your contact details after an order is completed, email us at collectionnayab46@gmail.com or message us on WhatsApp at 0323 3097016.`,
    contentUr: `نایاب کلیکشن میں ہم آپ کی رازداری کا مکمل احترام کرتے ہیں اور آپ کی فراہم کردہ ہر ذاتی معلومات کی حفاظت کرتے ہیں۔

ہم کون سی معلومات حاصل کرتے ہیں
جب آپ آرڈر دیتے ہیں یا ہم سے رابطہ کرتے ہیں تو ہم آپ کا مکمل نام، پاکستانی موبائل نمبر، شہر، مکمل پتہ، اختیاری ای میل اور ادائیگی کی تصدیق کی تفصیلات (مثلاً ایزی پیسہ ٹرانزیکشن آئی ڈی اور اسکرین شاٹ) حاصل کرتے ہیں۔

معلومات کا استعمال
آپ کی معلومات صرف آرڈر کی تصدیق، پورے پاکستان میں کوریئر ڈیلیوری، ایزی پیسہ ادائیگی کی تصدیق اور کسٹمر سپورٹ کے لیے استعمال کی جاتی ہیں۔

ڈیٹا کی حفاظت
ہم آپ کی ذاتی معلومات کبھی بھی کسی تیسرے فریق کو فروخت یا کرائے پر نہیں دیتے۔ پارسل پہنچانے کے لیے صرف ضروری معلومات (نام، فون نمبر، شہر اور پتہ) کوریئر پارٹنر کے ساتھ شیئر کی جاتی ہیں۔

ادائیگی کی سیکیورٹی
ہم اپنی ویب سائٹ پر بینک پن یا کارڈ کی تفصیلات محفوظ نہیں کرتے۔ کیش آن ڈیلیوری کی رقم رائیڈر کو ادا کی جاتی ہے اور ایزی پیسہ ادائیگی ہماری ٹیم دستی طور پر تصدیق کرتی ہے۔

رابطہ
پرائیویسی سے متعلق کسی بھی درخواست کے لیے collectionnayab46@gmail.com پر ای میل کریں یا واٹس ایپ 0323 3097016 پر رابطہ کریں۔`,
    updatedAt: '2026-12-31',
  },
  returns: {
    title: 'Return & Exchange Policy',
    titleUr: 'واپسی اور تبدیلی کی پالیسی',
    content: `Customer satisfaction matters to us. If there is an issue with your order, we offer a straightforward 7-day exchange and return process.

7-Day Exchange Window
You may request a size exchange or report a manufacturing defect / wrong item within 7 days of receiving your parcel.

Item Condition Requirements
To qualify for an exchange or return, items must be unworn, unwashed, free from stains or perfume, and returned with original tags and packaging intact.

How to Request an Exchange or Return
Send a WhatsApp message to 0323 3097016 (or use our Contact page) with your Order Number (e.g., NC-10024) and a clear photo of the item. Our team responds within 24 hours with return instructions.

Damaged or Incorrect Orders
If you received a defective or incorrect item from our side, we cover the return and replacement delivery charges.

Size Exchange Delivery Charges
For voluntary size changes, the customer covers standard return and re-dispatch courier charges.

Refunds (Where Applicable)
Approved refunds for defective/unavailable replacements are sent back via Easypaisa or bank transfer within 3–5 working days after the returned parcel passes inspection.`,
    contentUr: `ہمارے لیے صارفین کا اطمینان سب سے اہم ہے۔ اگر آپ کے آرڈر میں کوئی مسئلہ ہو تو ہم 7 دن کی آسان واپسی اور تبدیلی کی سہولت دیتے ہیں۔

7 دن کی مہلت
پارسل موصول ہونے کے 7 دن کے اندر آپ سائز کی تبدیلی، غلط آئٹم یا کسی مینوفیکچرنگ خرابی کی شکایت درج کروا سکتے ہیں۔

اشیاء کی حالت
تبدیلی یا واپسی کے لیے کپڑے کا غیر استعمال شدہ، بغیر دھلا، اور اصل ٹیگ اور پیکنگ کے ساتھ ہونا ضروری ہے۔

درخواست کا طریقہ
اپنے آرڈر نمبر (مثلاً NC-10024) اور واضح تصویر کے ساتھ واٹس ایپ 0323 3097016 پر پیغام بھیجیں۔ ہماری ٹیم 24 گھنٹوں کے اندر رہنمائی کرے گی۔

خراب یا غلط آرڈر
اگر ہماری طرف سے خراب یا غلط پروڈکٹ موصول ہوئی ہو تو واپسی اور نئے پارسل کے ڈیلیوری چارجز نایاب کلیکشن برداشت کرے گا۔

سائز کی تبدیلی
اگر آپ اپنی مرضی سے سائز تبدیل کروانا چاہتے ہیں تو واپسی اور دوبارہ بھیجنے کے معیاری کوریئر چارجز صارف ادا کرے گا۔

رقم کی واپسی
اگر متبادل اسٹاک دستیاب نہ ہو تو منظور شدہ ریفنڈ پارسل کی جانچ کے بعد 3 سے 5 کاروباری دنوں میں ایزی پیسہ یا بینک ٹرانسفر کے ذریعے ادا کر دیا جاتا ہے۔`,
    updatedAt: '2026-12-31',
  },
  delivery: {
    title: 'Delivery Information',
    titleUr: 'ڈیلیوری کی معلومات',
    content: `NAYAB COLLECTION delivers menswear nationwide across Pakistan through trusted courier partners.

Estimated Delivery Times
Major cities (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad): 3–4 working days.
Other cities and towns across Pakistan: 4–7 working days.

Delivery Charges & Free Shipping
Standard flat-rate delivery applies per order (visible automatically at Cart and Checkout). Orders meeting our free delivery threshold qualify for Free Delivery nationwide.

Order Confirmation
After placing a Cash on Delivery order, our team may call or WhatsApp you to confirm your address and size before dispatch.

Easypaisa Verification
Orders paid via Easypaisa are verified manually using your Transaction ID and optional payment screenshot within a few working hours before dispatch.

Order Tracking
Once dispatched, you can track your parcel status and view your courier tracking number anytime on our Track Order page using your Order Number and mobile number.

Delivery Support
For urgent dispatch queries, contact us on WhatsApp at 0323 3097016 or email collectionnayab46@gmail.com.`,
    contentUr: `نایاب کلیکشن قابل اعتماد کوریئر پارٹنرز کے ذریعے پورے پاکستان میں مردانہ ملبوسات کی ڈیلیوری کرتا ہے۔

ڈیلیوری کا متوقع وقت
بڑے شہر (لاہور، کراچی، اسلام آباد، راولپنڈی، فیصل آباد): 3 سے 4 کاروباری دن۔
دیگر شہر اور قصبے: 4 سے 7 کاروباری دن۔

ڈیلیوری چارجز اور مفت شپنگ
معیاری ڈیلیوری چارجز کارٹ اور چیک آؤٹ پر خودکار طور پر دکھائے جاتے ہیں۔ مقررہ کم از کم رقم یا اس سے زائد کے آرڈر پر ڈیلیوری بالکل مفت ہوتی ہے۔

آرڈر کی تصدیق
کیش آن ڈیلیوری آرڈر کے بعد ہماری ٹیم بھیجنے سے پہلے پتہ اور سائز کی تصدیق کے لیے کال یا واٹس ایپ کر سکتی ہے۔

ایزی پیسہ کی تصدیق
ایزی پیسہ کے ذریعے ادا کیے گئے آرڈرز کی تصدیق آپ کی ٹرانزیکشن آئی ڈی اور اسکرین شاٹ کی بنیاد پر چند کاروباری گھنٹوں میں کر دی جاتی ہے۔

آرڈر ٹریکنگ
پارسل روانہ ہونے کے بعد آپ ٹریک آرڈر پیج پر اپنا آرڈر نمبر اور موبائل نمبر درج کر کے اسٹیٹس اور کوریئر ٹریکنگ نمبر دیکھ سکتے ہیں۔

ڈیلیوری سے متعلق مدد
فوری رہنمائی کے لیے واٹس ایپ 0323 3097016 یا collectionnayab46@gmail.com پر رابطہ کریں۔`,
    updatedAt: '2026-12-31',
  },
};

export const SEED_SETTINGS: AdminStoreSettings = {
  storeName: 'NAYAB COLLECTION',
  tagline: 'Premium Menswear, Delivered to Your Door',
  taglineUr: 'معیاری مردانہ ملبوسات، آپ کے دروازے تک',
  defaultMarkup: 300,
  deliveryCharges: 200,
  freeDeliveryMinimum: 5000,
  codEnabled: true,
  easypaisaEnabled: true,
  easypaisaTitle: 'Nayab Collection',
  easypaisaNumber: '0300-1234567',
  easypaisaInstructions:
    'Send the total order amount to the Easypaisa account above, then enter your Transaction ID and upload a screenshot.',
  easypaisaInstructionsUr:
    'اوپر دیے گئے ایزی پیسہ اکاؤنٹ پر کل رقم بھیجیں، پھر ٹرانزیکشن آئی ڈی درج کریں اور اسکرین شاٹ اپلوڈ کریں۔',
  phone: '0323 3097016',
  whatsapp: '923233097016',
  email: 'collectionnayab46@gmail.com',
  address: 'Gulberg III, Lahore, Pakistan',
  addressUr: 'گلبرگ سوم، لاہور، پاکستان',
  workingHours: 'Mon – Sat, 10:00 AM – 8:00 PM',
  workingHoursUr: 'پیر تا ہفتہ، صبح 10 بجے تا رات 8 بجے',
  socialInstagram: 'https://instagram.com/nayabcollection.pk',
  socialFacebook: 'https://facebook.com/nayabcollection.pk',
  policies: DEFAULT_POLICIES,
};

export const SEED_ORDERS: AdminOrder[] = [
  {
    id: 'ord-10024',
    orderNumber: 'NC-10024',
    customerName: 'Hamza Tariq',
    phone: '0300-1234567',
    email: 'hamza.tariq@example.pk',
    city: 'Lahore',
    address: 'House 14-B, Street 6, DHA Phase 5, Lahore',
    notes: 'Please call 30 minutes before delivery.',
    paymentMethod: 'COD',
    paymentStatus: 'Unpaid',
    status: 'Shipped',
    courierTrackingNumber: 'LEP-884120',
    courierNote: 'Leopards Courier #LEP-884120 — In transit to Lahore hub',
    items: [
      {
        productId: 'prod-1',
        name: 'Premium Cotton Shalwar Kameez – Charcoal',
        nameUr: 'پریمیم کاٹن شلوار قمیض – چارکول',
        image: '/src/assets/images/product_shalwar_kameez_charcoal_1796525871820.jpg',
        visualKey: 'shalwar-kameez',
        size: 'L',
        color: 'Charcoal',
        quantity: 1,
        sellingPrice: 3499,
        markazPrice: 3199,
      },
      {
        productId: 'prod-3',
        name: 'Formal Waistcoat – Navy',
        nameUr: 'فارمل واسکٹ – نیوی بلیو',
        image: '/src/assets/images/product_waistcoat_navy_1796525873833.jpg',
        visualKey: 'waistcoat',
        size: 'L',
        color: 'Deep Navy',
        quantity: 1,
        sellingPrice: 4299,
        markazPrice: 3999,
      },
    ],
    subtotal: 7798,
    deliveryCharges: 0,
    total: 7798,
    estimatedProfit: 600,
    markazPlaced: true,
    markazOrderNumber: 'MKZ-559102',
    internalNotes: 'Confirmed with customer on call.',
    timeline: [
      { status: 'Pending', timestamp: '2026-12-03T11:15:00.000Z', note: 'Order placed via COD' },
      { status: 'Confirmed', timestamp: '2026-12-03T13:40:00.000Z', note: 'Verified via phone call' },
      { status: 'Ordered on Markaz', timestamp: '2026-12-03T15:05:00.000Z', note: 'Submitted to Markaz supplier' },
      { status: 'Shipped', timestamp: '2026-12-04T18:20:00.000Z', note: 'Dispatched via Leopards Courier' },
    ],
    createdAt: '2026-12-03T11:15:00.000Z',
  },
  {
    id: 'ord-10023',
    orderNumber: 'NC-10023',
    customerName: 'Bilal Ahmed',
    phone: '0321-9876543',
    city: 'Karachi',
    address: 'Flat 302, Clifton Block 4, Karachi',
    paymentMethod: 'Easypaisa',
    paymentStatus: 'Verifying',
    status: 'Pending',
    easypaisaTxnId: 'EP-99402187',
    items: [
      {
        productId: 'prod-2',
        name: 'Classic Embroidered Kurta – Ivory',
        nameUr: 'کلاسک کڑھائی والا کرتہ – آئیوری',
        image: '/src/assets/images/product_kurta_ivory_1796525872773.jpg',
        visualKey: 'kurta',
        size: 'M',
        color: 'Ivory Cream',
        quantity: 1,
        sellingPrice: 2799,
        markazPrice: 2499,
      },
    ],
    subtotal: 2799,
    deliveryCharges: 200,
    total: 2999,
    estimatedProfit: 300,
    markazPlaced: false,
    internalNotes: 'Verify Easypaisa TID before ordering on Markaz.',
    timeline: [
      { status: 'Pending', timestamp: '2026-12-05T09:10:00.000Z', note: 'Order placed with Easypaisa' },
    ],
    createdAt: '2026-12-05T09:10:00.000Z',
  },
  {
    id: 'ord-10022',
    orderNumber: 'NC-10022',
    customerName: 'Usman Farooq',
    phone: '0333-4455667',
    city: 'Islamabad',
    address: 'House 9, Street 22, Sector F-10/2, Islamabad',
    paymentMethod: 'COD',
    paymentStatus: 'Paid',
    status: 'Delivered',
    courierNote: 'Delivered & signed by recipient',
    items: [
      {
        productId: 'prod-5',
        name: 'Camel Wool Tailored Overcoat',
        nameUr: 'اونٹ رنگ وول اوورکوٹ',
        image: '/src/assets/images/promo_winter_menswear_1796525873940.jpg',
        visualKey: 'winter',
        size: 'L',
        color: 'Camel',
        quantity: 1,
        sellingPrice: 7999,
        markazPrice: 7499,
      },
    ],
    subtotal: 7999,
    deliveryCharges: 0,
    total: 7999,
    estimatedProfit: 500,
    markazPlaced: true,
    markazOrderNumber: 'MKZ-557800',
    timeline: [
      { status: 'Pending', timestamp: '2026-11-28T10:00:00.000Z' },
      { status: 'Confirmed', timestamp: '2026-11-28T12:00:00.000Z' },
      { status: 'Ordered on Markaz', timestamp: '2026-11-28T14:00:00.000Z' },
      { status: 'Shipped', timestamp: '2026-11-29T16:00:00.000Z' },
      { status: 'Delivered', timestamp: '2026-12-01T15:30:00.000Z' },
    ],
    createdAt: '2026-11-28T10:00:00.000Z',
  },
  {
    id: 'ord-10021',
    orderNumber: 'NC-10021',
    customerName: 'Saad Mahmood',
    phone: '0345-1122334',
    city: 'Rawalpindi',
    address: 'Chaklala Scheme 3, Street 11, Rawalpindi',
    paymentMethod: 'Easypaisa',
    paymentStatus: 'Paid',
    status: 'Confirmed',
    items: [
      {
        productId: 'prod-4',
        name: 'Slim Fit Oxford Shirt – Sky Blue',
        nameUr: 'سلم فٹ آکسفورڈ شرٹ – آسمانی',
        image: '/src/assets/images/product_oxford_shirt_sky_1796525873241.jpg',
        visualKey: 'shirts',
        size: 'M',
        color: 'Sky Blue',
        quantity: 2,
        sellingPrice: 2499,
        markazPrice: 2199,
      },
    ],
    subtotal: 4998,
    deliveryCharges: 200,
    total: 5198,
    estimatedProfit: 600,
    markazPlaced: false,
    easypaisaTxnId: 'EP-88301122',
    timeline: [
      { status: 'Pending', timestamp: '2026-12-04T16:20:00.000Z' },
      { status: 'Confirmed', timestamp: '2026-12-04T17:45:00.000Z' },
    ],
    createdAt: '2026-12-04T16:20:00.000Z',
  },
];
