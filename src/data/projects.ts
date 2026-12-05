import type { GalleryImage, Localized, Project, ProjectCategory } from '@/types';

/* ------------------------------------------------------------------
   Project content.

   Rules (see PLAN.md §2):
   - Only verified facts. No invented clients, numbers or results.
   - The only stated result is H.M Accounting ("errors below 1%"), quoted from Tarek.
   - `year` stays undefined until confirmed.
   - To add a project: copy an entry, give it a new id/slug, drop WebP files into
     /public/images/projects/<slug>/ and reference them below.
------------------------------------------------------------------- */

const D = { width: 1440, height: 900 } as const; // desktop capture size
const M = { width: 780, height: 1688 } as const; // mobile capture size (390 @2x)

function desktop(src: string, alt: Localized): GalleryImage {
  return { src, alt, device: 'desktop', ...D };
}
function mobile(src: string, alt: Localized, size: { width: number; height: number } = M): GalleryImage {
  return { src, alt, device: 'mobile', ...size };
}

const P = '/images/projects';

export const projects: Project[] = [
  /* 1 ---------------------------------------------------------------- */
  {
    id: 1,
    slug: 'hm-mall-website',
    title: { en: 'H.M Mall Website', ar: 'موقع إتش إم مول' },
    description: {
      en: 'A multi-page website for a shopping mall: fashion district, searchable product catalog, offers and an admin control panel.',
      ar: 'موقع متعدد الصفحات لمركز تسوّق، يضم قسم الأزياء وكتالوج منتجات قابلاً للبحث وصفحة العروض ولوحة تحكم إدارية.',
    },
    category: 'web',
    extraCategories: ['ecommerce'],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    visibility: 'public',
    status: 'live',
    coverType: 'screenshot',
    coverImage: { ...desktop(`${P}/hm-mall/hero-a.webp`, {
      en: 'H.M Mall website hero with the real mall street at night',
      ar: 'واجهة موقع إتش إم مول مع شارع المول الحقيقي ليلاً',
    }), width: 1600, height: 721 },
    gallery: [
      { ...desktop(`${P}/hm-mall/hero-a.webp`, { en: 'Home page hero: the mall at night', ar: 'واجهة الصفحة الرئيسية: المول ليلاً' }), width: 1600, height: 721 },
      desktop(`${P}/hm-mall/02-fashion.webp`, { en: 'Fashion district page', ar: 'صفحة قسم الأزياء' }),
      desktop(`${P}/hm-mall/03-catalog.webp`, { en: 'Product catalog with shop filter and search', ar: 'كتالوج المنتجات مع التصفية حسب المحل والبحث' }),
      desktop(`${P}/hm-mall/04-offers.webp`, { en: 'Offers page', ar: 'صفحة العروض والتخفيضات' }),
      mobile(`${P}/hm-mall/05-mobile.webp`, { en: 'Home page on mobile', ar: 'الصفحة الرئيسية على الجوال' }),
      desktop(`${P}/hm-mall/06-admin-login.webp`, { en: 'Admin control panel login', ar: 'تسجيل الدخول إلى لوحة التحكم' }),
      { ...desktop(`${P}/hm-mall/hero-b.webp`, { en: 'Home page hero, another view of the mall entrance', ar: 'واجهة الصفحة الرئيسية من زاوية أخرى لمدخل المول' }), width: 1339, height: 806 },
    ],
    liveUrl: 'https://h-m-mall-website.vercel.app/youth-fashion-v2.html',
    caseStudy: {
      en: {
        introduction:
          'The public face of H.M Mall: a website that presents the mall, its shops and its current offers in one place.',
        overview:
          'A multi-page site covering the home page, the fashion district, a product catalog, offers, a gallery and an about page, plus a login to an admin control panel for the mall team.',
        problem:
          'Visitors had no single place to see what the mall offers, which shops carry which products, and which promotions are running.',
        solution:
          'A fast, static multi-page website with a catalog that can be filtered by shop and searched, dedicated pages for each area of the mall, and a protected entry point for administration.',
        features: [
          'Home page presenting the mall and its main areas',
          'Fashion district page',
          'Product catalog with shop filter and search',
          'Offers and discounts page',
          'Gallery and about pages',
          'Admin control panel login',
          'Responsive layout for mobile visitors',
        ],
        architecture:
          'Built with plain HTML, CSS and JavaScript: no framework overhead, quick to load on mobile networks, and deployed on Vercel.',
      },
      ar: {
        introduction: 'الواجهة الرقمية لإتش إم مول: موقع يعرّف بالمول ومحلاته وعروضه الحالية في مكان واحد.',
        overview:
          'موقع متعدد الصفحات يشمل الصفحة الرئيسية وقسم الأزياء وكتالوج المنتجات والعروض ومعرض الصور وصفحة «من نحن»، إضافة إلى بوابة دخول للوحة تحكم خاصة بإدارة المول.',
        problem: 'لم يكن لدى الزوار مكان واحد يعرفون منه ما يقدّمه المول، وأي المحلات تتوفر فيها المنتجات، وما العروض الجارية.',
        solution:
          'موقع سريع متعدد الصفحات، فيه كتالوج يمكن تصفيته حسب المحل والبحث فيه، وصفحة مخصّصة لكل قسم من أقسام المول، ومدخل محمي للإدارة.',
        features: [
          'صفحة رئيسية تعرّف بالمول وأقسامه',
          'صفحة قسم الأزياء',
          'كتالوج منتجات مع تصفية حسب المحل وبحث',
          'صفحة العروض والتخفيضات',
          'معرض الصور وصفحة «من نحن»',
          'تسجيل الدخول إلى لوحة التحكم',
          'تصميم متجاوب لزوار الجوال',
        ],
        architecture:
          'مبني بـ HTML وCSS وJavaScript دون أطر عمل إضافية، ليبقى خفيفاً وسريع التحميل على شبكات الجوال، ومنشور على Vercel.',
      },
    },
  },

  /* 2 ---------------------------------------------------------------- */
  {
    id: 2,
    slug: 'hm-mall-accounting',
    title: { en: 'H.M Mall Accounting PWA', ar: 'برنامج محاسبي لإتش إم مول' },
    description: {
      en: 'An installable accounting app for tracking the mall’s revenue and expenses, built on Supabase.',
      ar: 'تطبيق محاسبي قابل للتثبيت لمتابعة إيرادات المول ومصروفاته، مبني على Supabase.',
    },
    category: 'erp',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase (PostgreSQL)', 'PWA'],
    featured: true,
    visibility: 'private',
    status: 'completed',
    coverType: 'typographic',
    coverModules: {
      en: ['Revenue', 'Expenses', 'Installable PWA'],
      ar: ['الإيرادات', 'المصروفات', 'تطبيق PWA قابل للتثبيت'],
    },
    gallery: [],
    caseStudy: {
      en: {
        introduction: 'A private accounting tool built for H.M Mall’s day-to-day bookkeeping.',
        overview:
          'A progressive web app for recording and tracking revenue and expenses. It installs on a phone or desktop like a native app, with data stored in Supabase (PostgreSQL).',
        solution: 'A focused accounting PWA with structured entry for revenue and expenses, backed by a real database instead of loose records.',
        features: ['Revenue tracking', 'Expense tracking', 'Installable as a PWA', 'Supabase (PostgreSQL) backend'],
        outcome: 'Reduced accounting errors to below 1%.',
      },
      ar: {
        introduction: 'أداة محاسبية خاصة بُنيت لتنظيم الحسابات اليومية لإتش إم مول.',
        overview:
          'تطبيق ويب تقدّمي (PWA) لتسجيل الإيرادات والمصروفات ومتابعتها، يُثبَّت على الجوال أو الحاسوب كتطبيق مستقل، وبياناته محفوظة في Supabase (PostgreSQL).',
        solution: 'تطبيق محاسبي مركّز بإدخال منظّم للإيرادات والمصروفات، تدعمه قاعدة بيانات حقيقية بدلاً من السجلات المتفرقة.',
        features: ['متابعة الإيرادات', 'متابعة المصروفات', 'قابل للتثبيت كتطبيق PWA', 'قاعدة بيانات Supabase (PostgreSQL)'],
        outcome: 'خفّض الأخطاء المحاسبية إلى أقل من 1%.',
      },
    },
  },

  /* 3 ---------------------------------------------------------------- */
  {
    id: 3,
    slug: 'government-admin-system',
    title: { en: 'Government Administrative System', ar: 'منظومة إدارية لجهة حكومية' },
    description: {
      en: 'An administrative system designed and built end to end for the Development and Operations Office of a government entity.',
      ar: 'منظومة إدارية صُمّمت وبُنيت بالكامل لصالح مكتب التطوير والتشغيل في إحدى الجهات الحكومية.',
    },
    category: 'erp',
    technologies: ['Python', 'Node.js', 'Express', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    featured: true,
    visibility: 'private',
    status: 'completed',
    coverType: 'typographic',
    coverModules: {
      en: ['Frontend', 'Backend', 'Database'],
      ar: ['الواجهة', 'الخادم', 'قاعدة البيانات'],
    },
    gallery: [],
    caseStudy: {
      en: {
        introduction:
          'An internal system for the Development and Operations Office of a government entity. Names and screenshots are withheld for confidentiality.',
        overview: 'Tarek designed and built the whole system: the frontend, the backend and the database.',
        architecture:
          'A Node.js and Express backend with Python, an SQLite database, and an HTML, CSS and JavaScript frontend. Tarek’s background in law and in SQL database administration helped translate administrative procedures into the data model.',
      },
      ar: {
        introduction: 'منظومة داخلية لمكتب التطوير والتشغيل في إحدى الجهات الحكومية. لا تُنشر الأسماء ولا لقطات الشاشة حفاظاً على السرية.',
        overview: 'تولّى طارق تصميم المنظومة وبناءها بالكامل: الواجهة الأمامية والخادم وقاعدة البيانات.',
        architecture:
          'خادم مبني بـ Node.js وExpress مع Python، وقاعدة بيانات SQLite، وواجهة بـ HTML وCSS وJavaScript. وقد ساعدت خلفية طارق القانونية وخبرته في إدارة قواعد بيانات SQL على تحويل الإجراءات الإدارية إلى نموذج بيانات دقيق.',
      },
    },
  },

  /* 4 ---------------------------------------------------------------- */
  {
    id: 4,
    slug: 'optical-store-erp',
    title: { en: 'Optical Store: Multi-branch ERP & POS', ar: 'نظام إدارة فروع محلات النظارات' },
    description: {
      en: 'A multi-branch ERP and point of sale for optical stores: stock per branch, prescriptions, purchasing, transfers and checkout.',
      ar: 'نظام ERP ونقاط بيع لمحلات النظارات متعددة الفروع: مخزون لكل فرع، ووصفات طبية، ومشتريات، وتحويلات، ونقطة بيع.',
    },
    category: 'pos',
    extraCategories: ['erp'],
    technologies: ['Django', 'DRF', 'JWT', 'SQLite → PostgreSQL', 'pytest', 'GitHub Actions'],
    featured: true,
    visibility: 'private',
    status: 'in-progress',
    coverType: 'typographic',
    coverModules: {
      en: ['Branches & roles', 'Barcodes & labels', 'Stock movements', 'Prescriptions', 'Purchasing', 'POS & refunds', 'Transfers'],
      ar: ['الفروع والصلاحيات', 'الباركود والملصقات', 'حركات المخزون', 'الوصفات الطبية', 'المشتريات', 'نقطة البيع والمرتجعات', 'التحويلات'],
    },
    gallery: [],
    caseStudy: {
      en: {
        introduction: 'The backend of a complete operating system for an optical store chain, built test-first.',
        overview:
          'A Django REST Framework API that runs branches, users, products, stock, customers and sales. The React frontend is the next phase.',
        problem:
          'An optical business with several branches needs stock that stays correct per branch, prescriptions tied to customers, purchasing from suppliers and a checkout that never sells what is not there.',
        solution:
          'A single backend with role-based access and atomic stock movements, so every sale, purchase, refund and transfer is recorded consistently across branches.',
        features: [
          'Branches, users and role permissions (admin, manager, cashier, stock) with JWT',
          'Products with auto-generated EAN-13 barcodes and QR codes, plus label printing',
          'Per-branch stock with atomic movements that never allow a negative balance',
          'Customers and eye prescriptions',
          'Suppliers and purchase orders',
          'POS checkout, invoices and refunds',
          'Inter-branch transfers with in-transit tracking',
        ],
        architecture:
          'Django + DRF with JWT authentication. SQLite in development with a planned move to PostgreSQL. Developed test-first with pytest and continuous integration on GitHub Actions.',
        challenges:
          'Keeping stock consistent: every movement is atomic and validated so a branch balance can never go below zero, even when sales, transfers and refunds happen at the same time.',
      },
      ar: {
        introduction: 'الخادم الخلفي لنظام تشغيل متكامل لسلسلة محلات نظارات، مبني بأسلوب الاختبار أولاً.',
        overview: 'واجهة برمجية مبنية بـ Django REST Framework تدير الفروع والمستخدمين والمنتجات والمخزون والعملاء والمبيعات. الواجهة الأمامية بـ React هي المرحلة التالية.',
        problem:
          'محلات النظارات متعددة الفروع تحتاج إلى مخزون دقيق لكل فرع، ووصفات طبية مرتبطة بالعملاء، ومشتريات من الموردين، ونقطة بيع لا تبيع ما ليس متوفراً.',
        solution: 'خادم واحد بصلاحيات حسب الدور وحركات مخزون ذرّية، بحيث تُسجَّل كل عملية بيع وشراء وإرجاع وتحويل بشكل متّسق بين الفروع.',
        features: [
          'الفروع والمستخدمون والصلاحيات (مدير عام، مدير فرع، كاشير، أمين مخزن) عبر JWT',
          'منتجات بباركود EAN-13 ورمز QR يُولَّدان تلقائياً، مع طباعة الملصقات',
          'مخزون لكل فرع بحركات ذرّية لا تسمح برصيد سالب',
          'العملاء والوصفات الطبية للنظارات',
          'الموردون وأوامر الشراء',
          'نقطة البيع والفواتير والمرتجعات',
          'التحويل بين الفروع مع تتبّع البضاعة أثناء النقل',
        ],
        architecture:
          'Django + DRF مع مصادقة JWT. يعمل على SQLite أثناء التطوير مع انتقال مخطّط إلى PostgreSQL. التطوير بأسلوب الاختبار أولاً باستخدام pytest، مع تكامل مستمر على GitHub Actions.',
        challenges: 'الحفاظ على دقة المخزون: كل حركة ذرّية ومُتحقَّق منها، فلا ينزل رصيد أي فرع تحت الصفر حتى مع تزامن عمليات البيع والتحويل والإرجاع.',
      },
    },
  },

  /* 5 ---------------------------------------------------------------- */
  {
    id: 5,
    slug: 'tawsil',
    title: { en: 'Tawsil: Delivery App', ar: 'توصيل: تطبيق طلبات وتوصيل' },
    description: {
      en: 'An Arabic-first customer app for ordering from restaurants and stores in Tripoli, with live order status.',
      ar: 'تطبيق للعملاء بواجهة عربية أولاً، للطلب من مطاعم ومتاجر طرابلس ومتابعة حالة الطلب لحظة بلحظة.',
    },
    category: 'mobile',
    technologies: ['React Native (Expo)', 'TypeScript', 'Supabase', 'i18next'],
    featured: true,
    visibility: 'public',
    status: 'in-progress',
    coverType: 'screenshot',
    coverImage: mobile(`${P}/tawsil/home.webp`, { en: 'Tawsil home screen listing stores', ar: 'الشاشة الرئيسية لتطبيق توصيل وقائمة المتاجر' }),
    gallery: [
      mobile(`${P}/tawsil/home.webp`, { en: 'Home: stores near the customer', ar: 'الرئيسية: المتاجر القريبة' }),
      mobile(`${P}/tawsil/store.webp`, { en: 'Store menu', ar: 'قائمة المتجر' }),
      mobile(`${P}/tawsil/cart.webp`, { en: 'Cart and checkout', ar: 'السلة وإتمام الطلب' }),
      mobile(`${P}/tawsil/tracking.webp`, { en: 'Live order status', ar: 'متابعة حالة الطلب' }),
      mobile(`${P}/tawsil/login.webp`, { en: 'Sign in', ar: 'تسجيل الدخول' }),
    ],
    githubUrl: 'https://github.com/TristanAlkomse-maker/tawsil',
    caseStudy: {
      en: {
        introduction: 'A delivery app designed for Tripoli, written Arabic-first from the start rather than translated later.',
        overview:
          'The customer app lets people browse local restaurants and stores, open a menu, build a cart, check out with an address picked on a map, and follow the order step by step.',
        features: [
          'Browse stores and their menus',
          'Cart and checkout',
          'Address and map picker',
          'Live order status steps',
          'Arabic-first RTL interface set in IBM Plex Sans Arabic',
        ],
        architecture:
          'React Native with Expo and TypeScript in strict mode, Supabase as the backend, and i18next for localisation. 43 unit tests currently pass.',
      },
      ar: {
        introduction: 'تطبيق توصيل مصمّم لطرابلس، كُتب بالعربية أولاً منذ البداية لا مترجماً في مرحلة لاحقة.',
        overview: 'يتيح تطبيق العملاء تصفّح المطاعم والمتاجر المحلية، وفتح قوائمها، وتعبئة السلة، وإتمام الطلب بعنوان يُحدَّد على الخريطة، ثم متابعة الطلب خطوة بخطوة.',
        features: [
          'تصفّح المتاجر وقوائمها',
          'السلة وإتمام الطلب',
          'اختيار العنوان من الخريطة',
          'مراحل حالة الطلب المباشرة',
          'واجهة عربية أولاً من اليمين إلى اليسار بخط IBM Plex Sans Arabic',
        ],
        architecture: 'React Native مع Expo وTypeScript بالوضع الصارم (strict)، وSupabase للخادم، وi18next لتعدد اللغات. يجتاز حالياً 43 اختبار وحدة.',
      },
    },
  },

  /* 6 ---------------------------------------------------------------- */
  {
    id: 6,
    slug: 'barber-co-app',
    // \u200E (LRM) keeps the brand's final period next to "Co" inside Arabic text.
    title: { en: 'Barber & Co. Store App', ar: 'تطبيق متجر Barber & Co.\u200E' },
    description: {
      en: 'A men’s grooming store app for iOS and Android: catalog, favorites, cart and delivery in Minsk.',
      ar: 'تطبيق متجر لمنتجات العناية بالرجل على iOS وAndroid: كتالوج ومفضلة وسلة وتوصيل داخل مينسك.',
    },
    category: 'mobile',
    extraCategories: ['ecommerce'],
    technologies: ['React Native (Expo)', 'TypeScript', 'Supabase'],
    featured: false,
    visibility: 'private',
    status: 'completed',
    coverType: 'screenshot',
    coverImage: mobile(`${P}/barber-co-app/01-home-mobile.webp`, { en: 'Barber & Co. home screen', ar: 'الشاشة الرئيسية لتطبيق Barber & Co.\u200E' }, { width: 386, height: 867 }),
    gallery: [
      mobile(`${P}/barber-co-app/01-home-mobile.webp`, { en: 'Home: For him / For her, search, promo and categories', ar: 'الرئيسية: «له / لها»، والبحث، والعرض الترويجي، والأقسام' }, { width: 386, height: 867 }),
    ],
    caseStudy: {
      en: {
        introduction: 'A private client project: an e-commerce app for men’s grooming products, built once for both iOS and Android.',
        overview:
          'Customers switch between “For him” and “For her”, search the catalog, browse categories such as hair styling, shampoo and beard care, save favorites and order to their door, with delivery in Minsk.',
        features: [
          'For him / For her switch',
          'Product search',
          'Promotional banner',
          'Categories and product catalog',
          'Favorites',
          'Cart',
          'User profile',
          'Delivery in Minsk',
        ],
        architecture: 'React Native (Expo) with TypeScript and a Supabase backend: one codebase for iOS and Android.',
      },
      ar: {
        introduction: 'مشروع خاص لأحد العملاء: تطبيق تجارة إلكترونية لمنتجات العناية بالرجل، بُني مرة واحدة لنظامي iOS وAndroid.',
        overview:
          'يتنقّل العميل بين قسمي «له» و«لها»، ويبحث في الكتالوج، ويتصفح أقساماً مثل تصفيف الشعر والشامبو والعناية باللحية، ويحفظ المفضلة ويطلب حتى باب بيته، مع التوصيل داخل مينسك.',
        features: ['التبديل بين «له» و«لها»', 'البحث في المنتجات', 'شريط العروض الترويجية', 'الأقسام وكتالوج المنتجات', 'المفضلة', 'السلة', 'الملف الشخصي', 'التوصيل داخل مينسك'],
        architecture: 'React Native (Expo) مع TypeScript وخادم Supabase: قاعدة كود واحدة لنظامي iOS وAndroid.',
      },
    },
  },
  /* 7 ---------------------------------------------------------------- */
  {
    id: 7,
    slug: 'mazad-car-market',
    title: { en: 'Mazad: Car Marketplace', ar: 'مزاد: سوق بيع وشراء السيارات' },
    description: {
      en: 'A bilingual Arabic/English marketplace for buying and selling cars, with filters, listings and user dashboards.',
      ar: 'سوق ثنائي اللغة (عربي/إنجليزي) لبيع السيارات وشرائها، مع تصفية متقدمة وإضافة إعلانات ولوحة للمستخدم.',
    },
    category: 'ecommerce',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase (Auth + Postgres)', 'AR/EN'],
    featured: false,
    visibility: 'private',
    status: 'completed',
    coverType: 'screenshot',
    coverImage: desktop(`${P}/mazad/01-home.webp`, { en: 'Mazad home page', ar: 'الصفحة الرئيسية لمنصة مزاد' }),
    gallery: [
      desktop(`${P}/mazad/01-home.webp`, { en: 'Home page', ar: 'الصفحة الرئيسية' }),
      desktop(`${P}/mazad/02-browse-filters.webp`, { en: 'Browse cars with filters', ar: 'تصفّح السيارات مع خيارات التصفية' }),
      mobile(`${P}/mazad/03-mobile.webp`, { en: 'Home page on mobile', ar: 'الصفحة الرئيسية على الجوال' }),
    ],
    caseStudy: {
      en: {
        overview:
          'A car marketplace that works fully in Arabic and English. Buyers browse and filter; sellers add listings and manage them from their own dashboard.',
        features: [
          'Browse with filters: type, price, year and colour',
          'Add a listing',
          'User dashboard',
          'Sign up, sign in and password reset',
          'Full Arabic and English interface',
        ],
        architecture: 'HTML, CSS and JavaScript on the frontend; Supabase Auth and Postgres on the backend, with row-level security (RLS) policies on the schema.',
      },
      ar: {
        overview: 'سوق للسيارات يعمل بالكامل بالعربية والإنجليزية. يتصفّح المشتري ويصفّي النتائج، ويضيف البائع إعلاناته ويديرها من لوحته الخاصة.',
        features: [
          'التصفّح مع التصفية حسب النوع والسعر وسنة الصنع واللون',
          'إضافة إعلان',
          'لوحة تحكم للمستخدم',
          'إنشاء حساب وتسجيل الدخول واستعادة كلمة المرور',
          'واجهة كاملة بالعربية والإنجليزية',
        ],
        architecture: 'HTML وCSS وJavaScript للواجهة، وSupabase Auth وPostgres للخادم، مع سياسات أمان على مستوى الصفوف (RLS) في المخطط.',
      },
    },
  },

  /* 8 ---------------------------------------------------------------- */
  {
    id: 8,
    slug: 'amar-cars',
    title: { en: 'Amar Cars Showroom', ar: 'معرض عمار للسيارات' },
    description: {
      en: 'A car showroom website: inventory with filters, detailed car pages with photos and video, and an admin mode for listings.',
      ar: 'موقع لمعرض سيارات: معروض قابل للتصفية، وصفحة تفاصيل لكل سيارة بالصور والفيديو، ووضع إدارة لإضافة الإعلانات وتعديلها.',
    },
    category: 'web',
    extraCategories: ['ecommerce'],
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
    featured: false,
    visibility: 'public',
    status: 'live',
    coverType: 'screenshot',
    coverImage: { ...desktop(`${P}/amar-cars/01-home.webp`, { en: 'Amar Cars showroom home page', ar: 'الصفحة الرئيسية لموقع معرض عمار للسيارات' }), width: 1600, height: 715 },
    gallery: [
      { ...desktop(`${P}/amar-cars/01-home.webp`, { en: 'Home page with inventory search', ar: 'الصفحة الرئيسية مع البحث في المعروض' }), width: 1600, height: 715 },
      { ...desktop(`${P}/amar-cars/02-inventory.webp`, { en: 'Inventory: car cards with key specs', ar: 'المعروض: بطاقات السيارات وأهم المواصفات' }), width: 773, height: 847 },
      { ...desktop(`${P}/amar-cars/03-car-details.webp`, { en: 'Car details: photo gallery, video and full specs', ar: 'تفاصيل السيارة: معرض صور وفيديو ومواصفات كاملة' }), width: 637, height: 845 },
      mobile(`${P}/amar-cars/04-mobile.webp`, { en: 'Home page on mobile', ar: 'الصفحة الرئيسية على الجوال' }, { width: 510, height: 869 }),
    ],
    liveUrl: 'https://amar-cars.netlify.app/',
    githubUrl: 'https://github.com/TristanAlkomse-maker/amar.cars',
    caseStudy: {
      en: {
        overview:
          'A website for a car showroom. Customers filter the inventory and open any car for its full details; the showroom manages its listings from an admin mode.',
        features: [
          'Inventory filters: brand, model, year and price',
          'Car cards with key specs',
          'Detail view with photo gallery, video and full specifications',
          'Admin mode for adding and editing listings',
        ],
        architecture: 'React 19 with TypeScript, built with Vite and styled with Tailwind CSS, with Supabase as the backend. Deployed on Netlify.',
      },
      ar: {
        overview: 'موقع لمعرض سيارات: يصفّي العملاء المعروض ويفتحون أي سيارة لرؤية تفاصيلها كاملة، بينما يدير المعرض إعلاناته من وضع الإدارة.',
        features: [
          'تصفية المعروض حسب الماركة والموديل وسنة الصنع والسعر',
          'بطاقات سيارات بأهم المواصفات',
          'صفحة تفاصيل بمعرض صور وفيديو ومواصفات كاملة',
          'وضع إدارة لإضافة الإعلانات وتعديلها',
        ],
        architecture: 'React 19 مع TypeScript، مبني بـ Vite ومنسّق بـ Tailwind CSS، وSupabase للخادم. منشور على Netlify.',
      },
    },
  },
  /* 9 ---------------------------------------------------------------- */
  {
    id: 9,
    slug: 'dawaee',
    title: { en: 'Dawaee: Remote Pharmaceutical Care', ar: 'دوائي: تطبيق الرعاية الدوائية عن بُعد' },
    description: {
      en: 'A concept app for medication reminders, drug-interaction alerts and private chat with a pharmacist.',
      ar: 'تطبيق قيد التصميم لتذكير المرضى بمواعيد الأدوية، وتنبيههم إلى التداخلات الدوائية، والتواصل مع الصيدلي.',
    },
    category: 'mobile',
    technologies: ['Mobile UI/UX', 'Product requirements'],
    featured: false,
    visibility: 'concept',
    status: 'in-progress',
    statusNote: { en: 'UI design phase', ar: 'مرحلة تصميم الواجهات' },
    coverType: 'screenshot',
    coverImage: mobile(`${P}/dawaee/home.webp`, { en: 'Dawaee home screen with today’s doses', ar: 'الشاشة الرئيسية لتطبيق دوائي وجرعات اليوم' }),
    gallery: [
      mobile(`${P}/dawaee/home.webp`, { en: 'Today’s doses and interaction alert', ar: 'جرعات اليوم وتنبيه التداخل الدوائي' }),
      mobile(`${P}/dawaee/reminder.webp`, { en: 'Medication reminder', ar: 'تذكير بموعد الدواء' }),
      mobile(`${P}/dawaee/chat.webp`, { en: 'Chat with a pharmacist and file-access request', ar: 'المحادثة مع الصيدلي وطلب الاطلاع على الملف الطبي' }),
    ],
    caseStudy: {
      en: {
        introduction: 'A concept for remote pharmaceutical care. It is in the design phase: nothing here is presented as a shipped product.',
        overview:
          'Patients receive medication reminders and drug-interaction alerts, and can chat with a pharmacist. The pharmacist can request read-only access to the patient’s medical file, and the patient can revoke it at any time.',
        features: ['Medication reminders', 'Drug-interaction alerts', 'Chat with a pharmacist', 'Read-only, revocable access to the medical file'],
        outcome: 'Completed so far: the requirements document, the visual identity and the core screens.',
      },
      ar: {
        introduction: 'فكرة لتطبيق رعاية دوائية عن بُعد، ما زالت في مرحلة التصميم، ولا يُقدَّم هنا كمنتج منشور.',
        overview:
          'يتلقى المريض تذكيرات بمواعيد أدويته وتنبيهات بالتداخلات الدوائية، ويتواصل مع صيدلي عبر المحادثة. ويمكن للصيدلي طلب صلاحية اطلاع على الملف الطبي للقراءة فقط، ويحق للمريض إلغاؤها متى شاء.',
        features: ['تذكير بمواعيد الأدوية', 'تنبيهات التداخلات الدوائية', 'محادثة مع الصيدلي', 'اطلاع على الملف الطبي للقراءة فقط وقابل للإلغاء'],
        outcome: 'أُنجز حتى الآن: وثيقة المتطلبات، والهوية البصرية، والشاشات الأساسية.',
      },
    },
  },

  /* 10 --------------------------------------------------------------- */
  {
    id: 10,
    slug: 'salahiyati',
    title: { en: 'Salahiyati: Expiry Tracker', ar: 'صلاحيتي: تتبّع تواريخ الصلاحية' },
    description: {
      en: 'A small Arabic app that tracks product expiry dates, sorts them by urgency and alerts before they expire.',
      ar: 'تطبيق عربي خفيف يتتبّع تواريخ صلاحية المنتجات، ويرتّبها حسب الأولوية، وينبّه قبل انتهائها.',
    },
    category: 'other',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    visibility: 'public',
    status: 'completed',
    coverType: 'screenshot',
    coverImage: mobile(`${P}/salahiyati/01-mobile.webp`, { en: 'Salahiyati main screen', ar: 'الشاشة الرئيسية لتطبيق صلاحيتي' }, { width: 446, height: 950 }),
    gallery: [mobile(`${P}/salahiyati/01-mobile.webp`, { en: 'Scan, inventory and expiry alert', ar: 'المسح والمخزون وتنبيه قرب الانتهاء' }, { width: 446, height: 950 })],
    githubUrl: 'https://github.com/TristanAlkomse-maker/salahiyati-expiry-app',
    caseStudy: {
      en: {
        overview: 'Salahiyati keeps track of product expiry dates. Items are sorted by how soon they expire, and the app raises an alert before it is too late.',
        features: ['Track product expiry dates', 'Sorted by urgency', 'Expiry alerts', 'Arabic interface'],
        architecture: 'Plain HTML, CSS and JavaScript.',
      },
      ar: {
        overview: 'يتابع «صلاحيتي» تواريخ انتهاء صلاحية المنتجات، ويرتّبها حسب قرب انتهائها، وينبّه المستخدم قبل فوات الأوان.',
        features: ['تتبّع تواريخ الصلاحية', 'ترتيب حسب الأولوية', 'تنبيهات قبل الانتهاء', 'واجهة عربية'],
        architecture: 'HTML وCSS وJavaScript.',
      },
    },
  },

  /* 11 --------------------------------------------------------------- */
  {
    id: 11,
    slug: 'packagetrack',
    title: { en: 'PackageTrack: Shipment Tracking Demo', ar: 'باكدج تراك: تتبّع الشحنات' },
    description: {
      en: 'A demo interface for tracking shipments by number, with status counters and a recent shipments table.',
      ar: 'واجهة تجريبية لتتبّع الشحنات برقم الشحنة، مع عدّادات للحالات وجدول بأحدث الشحنات.',
    },
    category: 'other',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    visibility: 'concept',
    status: 'completed',
    statusNote: { en: 'Demo', ar: 'نسخة تجريبية' },
    coverType: 'screenshot',
    coverImage: desktop(`${P}/packagetrack/01-dashboard.webp`, { en: 'PackageTrack dashboard', ar: 'لوحة باكدج تراك' }),
    gallery: [
      desktop(`${P}/packagetrack/01-dashboard.webp`, { en: 'Tracking dashboard', ar: 'لوحة التتبّع' }),
      mobile(`${P}/packagetrack/02-mobile.webp`, { en: 'Dashboard on mobile', ar: 'اللوحة على الجوال' }),
    ],
    githubUrl: 'https://github.com/TristanAlkomse-maker/packagetrack-demo',
    caseStudy: {
      en: {
        overview: 'A demo of a shipment-tracking front end: look up a shipment by its number, see counters for each status and scan the most recent shipments.',
        features: ['Track by shipment number', 'Status counters', 'Recent shipments table'],
        architecture: 'Plain HTML, CSS and JavaScript.',
      },
      ar: {
        overview: 'نموذج تجريبي لواجهة تتبّع الشحنات: البحث عن الشحنة برقمها، وعدّادات لكل حالة، وجدول بأحدث الشحنات.',
        features: ['التتبّع برقم الشحنة', 'عدّادات الحالات', 'جدول أحدث الشحنات'],
        architecture: 'HTML وCSS وJavaScript.',
      },
    },
  },

  /* 12 --------------------------------------------------------------- */
  {
    id: 12,
    slug: 'natura-tourism',
    title: { en: 'Natura Tourism', ar: 'ناتورا للسياحة' },
    description: {
      en: 'A bilingual Arabic/English website for a licensed tour operator in Belarus: trip packages, day tours, hotels and visas.',
      ar: 'موقع ثنائي اللغة (عربي/إنجليزي) لمشغّل سياحي مرخّص في بيلاروسيا: باقات رحلات وجولات يومية وفنادق وتأشيرات.',
    },
    category: 'web',
    technologies: [],
    featured: true,
    visibility: 'public',
    status: 'live',
    coverType: 'screenshot',
    coverFocus: '88% top',
    coverImage: { ...desktop(`${P}/natura-tourism/01-home.webp`, { en: 'Natura Tourism home page: Belarus landscape and destinations', ar: 'الصفحة الرئيسية لناتورا للسياحة: طبيعة بيلاروسيا والوجهات' }), width: 1600, height: 736 },
    gallery: [
      { ...desktop(`${P}/natura-tourism/01-home.webp`, { en: 'Home page', ar: 'الصفحة الرئيسية' }), width: 1600, height: 736 },
      { ...desktop(`${P}/natura-tourism/02-packages.webp`, { en: 'Trip packages with per-person pricing', ar: 'الباقات السياحية بالسعر للشخص الواحد' }), width: 1600, height: 742 },
      { ...desktop(`${P}/natura-tourism/03-day-tours.webp`, { en: 'Day tours catalog', ar: 'كتالوج الجولات اليومية' }), width: 768, height: 863 },
      mobile(`${P}/natura-tourism/04-mobile.webp`, { en: 'Home page on mobile', ar: 'الصفحة الرئيسية على الجوال' }, { width: 386, height: 795 }),
    ],
    liveUrl: 'https://natura-tourism.netlify.app/',
    caseStudy: {
      en: {
        introduction: 'The website of a licensed tour operator in Belarus, written for Arabic- and English-speaking travellers.',
        overview:
          'Visitors explore Belarus trip packages priced per person, including the hotel, transfers, guided tours and an Arabic-speaking guide, then browse day tours, hotels and the visa section before booking.',
        features: [
          'Full Arabic and English versions',
          'Trip packages with per-person pricing: hotel, transfers, guided tours, Arabic-speaking guide',
          'Day tours catalog: Minsk, Mir and Nesvizh castles, Grodno, Dudutki and more',
          'Hotels section',
          'Visa section',
          'Booking call to action throughout the site',
        ],
      },
      ar: {
        introduction: 'موقع مشغّل سياحي مرخّص في بيلاروسيا، مكتوب للمسافرين الناطقين بالعربية والإنجليزية.',
        overview:
          'يستعرض الزائر باقات رحلات بيلاروسيا بسعر للشخص الواحد يشمل الفندق والتنقلات والجولات المصحوبة بمرشد ناطق بالعربية، ثم يتصفح الجولات اليومية والفنادق وقسم التأشيرات قبل الحجز.',
        features: [
          'نسختان كاملتان بالعربية والإنجليزية',
          'باقات رحلات بسعر للشخص: فندق وتنقلات وجولات ومرشد ناطق بالعربية',
          'كتالوج جولات يومية: مينسك، وقلعتا مير ونيسفيج، وغرودنو، ودودوتكي وغيرها',
          'قسم الفنادق',
          'قسم التأشيرات',
          'دعوة للحجز في أنحاء الموقع',
        ],
      },
    },
  },
  /* 13 --------------------------------------------------------------- */
  {
    id: 13,
    slug: 'reka-market',
    title: { en: 'Reqa: Perfume Decant Store', ar: 'رقه لتقسيم العطور' },
    description: {
      en: 'An Arabic-first online store that splits original perfume bottles into small sizes, so customers can try global brands affordably.',
      ar: 'متجر إلكتروني بالعربية أولاً يقسّم زجاجات العطور الأصلية إلى أحجام صغيرة، ليجرّب العميل الماركات العالمية بسعر يناسبه.',
    },
    category: 'ecommerce',
    technologies: [],
    featured: false,
    visibility: 'public',
    status: 'live',
    coverType: 'screenshot',
    coverFocus: '80% top',
    coverImage: { ...desktop(`${P}/reka-market/01-home.webp`, { en: 'Reqa home page', ar: 'الصفحة الرئيسية لمتجر رقه' }), width: 1600, height: 804 },
    gallery: [
      { ...desktop(`${P}/reka-market/01-home.webp`, { en: 'Home page', ar: 'الصفحة الرئيسية' }), width: 1600, height: 804 },
      mobile(`${P}/reka-market/02-mobile.webp`, { en: 'Home page on mobile', ar: 'الصفحة الرئيسية على الجوال' }, { width: 357, height: 725 }),
    ],
    liveUrl: 'https://reka-market.netlify.app/',
    caseStudy: {
      en: {
        introduction: 'Reqa splits original perfume bottles into small decants of 2, 3, 5 and 10 ml.',
        overview:
          'Global perfume brands are expensive to buy blind. Reqa lets customers try them in small sizes at an affordable price, browse the catalog with prices per size and place an order.',
        features: ['Decants of original perfumes in 2, 3, 5 and 10 ml', 'Catalog with prices', 'Ordering', 'Arabic-first interface'],
      },
      ar: {
        introduction: 'يقسّم «رقه» زجاجات العطور الأصلية إلى أحجام صغيرة: 2 و3 و5 و10 مل.',
        overview:
          'شراء عطر عالمي دون تجربته مكلف. يتيح «رقه» للعميل تجربة الماركات العالمية بأحجام صغيرة وبسعر يناسبه، وتصفّح الكتالوج بأسعار كل حجم، ثم الطلب.',
        features: ['تقسيم عطور أصلية بأحجام 2 و3 و5 و10 مل', 'كتالوج بالأسعار', 'الطلب', 'واجهة عربية أولاً'],
      },
    },
  },
  /* 14 --------------------------------------------------------------- */
  {
    id: 14,
    slug: 'login-ui',
    compact: true,
    title: { en: 'Login & Register UI', ar: 'واجهة تسجيل الدخول والتسجيل' },
    description: {
      en: 'A practice project: a simple, responsive sign-in and register page.',
      ar: 'مشروع تدريبي: صفحة بسيطة ومتجاوبة لتسجيل الدخول وإنشاء حساب.',
    },
    category: 'other',
    technologies: [],
    featured: false,
    visibility: 'concept',
    status: 'completed',
    statusNote: { en: 'Practice project', ar: 'مشروع تدريبي' },
    coverType: 'screenshot',
    coverImage: { ...desktop(`${P}/login-ui/01-desktop.webp`, { en: 'Sign-in form on desktop', ar: 'نموذج تسجيل الدخول على الحاسوب' }), width: 1600, height: 826 },
    gallery: [
      { ...desktop(`${P}/login-ui/01-desktop.webp`, { en: 'Sign-in form on desktop', ar: 'نموذج تسجيل الدخول على الحاسوب' }), width: 1600, height: 826 },
      { ...mobile(`${P}/login-ui/02-mobile.webp`, { en: 'Sign-in form on mobile', ar: 'نموذج تسجيل الدخول على الجوال' }, { width: 335, height: 691 }), framed: true },
    ],
    caseStudy: {
      en: {
        overview: 'A practice project focused on a clean, responsive authentication screen.',
        features: [
          'Sign In / Register toggle',
          'Email and password fields with icons',
          'Show / hide password',
          '“Remember me” option',
          '“Forgot password?” link',
          'Responsive on desktop and mobile',
        ],
      },
      ar: {
        overview: 'مشروع تدريبي يركّز على شاشة دخول واضحة ومتجاوبة.',
        features: [
          'التبديل بين تسجيل الدخول وإنشاء حساب',
          'حقلا البريد وكلمة المرور مع أيقونات',
          'إظهار كلمة المرور وإخفاؤها',
          'خيار «تذكّرني»',
          'رابط «نسيت كلمة المرور؟»',
          'تصميم متجاوب على الحاسوب والجوال',
        ],
      },
    },
  },
];

export const projectCategories: ProjectCategory[] = ['web', 'erp', 'pos', 'ecommerce', 'mobile', 'automation', 'other'];

export function projectInCategory(p: Project, c: ProjectCategory) {
  return p.category === c || (p.extraCategories?.includes(c) ?? false);
}

/** Featured first, then by id (data order). */
export function sortProjects(list: Project[]) {
  return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((p) => p.featured);

/**
 * Home page "Selected Work" composition: six projects on an asymmetric 12-column grid.
 * Featured projects first, plus Mazad to balance screenshots against typographic covers.
 * span: columns on desktop; size: cover proportion.
 */
export const homeShowcase: { slug: string; span: 4 | 6 | 8; size: 'lg' | 'md' | 'sm' }[] = [
  // Strong screenshot covers alternate with typographic private projects.
  { slug: 'hm-mall-website', span: 8, size: 'lg' },
  { slug: 'optical-store-erp', span: 4, size: 'sm' },
  { slug: 'natura-tourism', span: 6, size: 'md' },
  { slug: 'amar-cars', span: 6, size: 'md' },
  { slug: 'government-admin-system', span: 4, size: 'sm' },
  { slug: 'reka-market', span: 8, size: 'lg' },
];
