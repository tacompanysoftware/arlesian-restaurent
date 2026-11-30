export const RESTAURANT_INFO = {
  brandName: 'Arlésien',
  city: 'Jijel',
  addressFr: '12 Boulevard du 1er Novembre 1954, Jijel 18000, Algérie',
  addressAr: '12 شارع أول نوفمبر 1954، جيجل 18000، الجزائر',
  phoneDisplay: '0552 15 63 13',
  phoneIntl: '+213 552 15 63 13',
  phoneHref: 'tel:+213552156313',
  email: 'arlesien18@gmail.com',
  emailHref: 'mailto:arlesien18@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/SVvBFrNKWgefWBjp8',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=12+Boulevard+du+1er+Novembre+1954,+Jijel+18000,+Algeria&output=embed',
  instagramUrl: 'https://www.instagram.com/arlesien.jijel/',
  facebookUrl: 'https://www.facebook.com/share/1CaPSWWR18/',
} as const;

export type GalleryCategory = 'all' | 'ambiance' | 'cuisine' | 'table';

export interface GalleryPhoto {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  span: 'large' | 'tall' | 'wide' | 'standard';
  altFr: string;
  altAr: string;
  captionFr: string;
  captionAr: string;
}

export const HERO_IMAGE =
  '/assets/aistudio/Screenshot_20261130-113341__1__63ceefe4.png';

export const UNIVERS_IMAGE =
  '/assets/aistudio/Screenshot_20261130-113445__1__47c8e15a.png';

export const CUISINE_IMAGES = {
  traditional: '/assets/aistudio/Screenshot_20261130-113356__1__6dd81d54.png',
  refined: '/assets/aistudio/Screenshot_20261130-113348__1__107fc5b3.png',
  presentation: '/assets/aistudio/Screenshot_20261130-113422__1__c1c2d6b5.png',
} as const;

export const EXPERIENCE_IMAGES = {
  atmosphere: '/assets/aistudio/Screenshot_20261130-113345__1__66ae6878.png',
  hospitality: '/assets/aistudio/Screenshot_20261130-113405__1__dfd47c80.png',
  moments: '/assets/aistudio/Screenshot_20261130-113435__1__2102878f.png',
} as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'table-velours',
    src: '/assets/aistudio/Screenshot_20261130-113341__1__63ceefe4.png',
    category: 'ambiance',
    span: 'large',
    altFr: 'Salle du restaurant Arlésien avec banquettes en velours bordeaux et table dressée',
    altAr: 'قاعة مطعم أرليزيان بمقاعد مخملية عنابية ومائدة منسّقة',
    captionFr: 'L’intimité du velours bordeaux et des lumières tamisées',
    captionAr: 'دفء المخمل العنابي والإضاءة الهادئة',
  },
  {
    id: 'verres-roses',
    src: '/assets/aistudio/Screenshot_20261130-113445__1__47c8e15a.png',
    category: 'table',
    span: 'tall',
    altFr: 'Verres à pied cristallins et pétales de roses rouges sur nappe blanche chez Arlésien',
    altAr: 'كؤوس زجاجية أنيقة وبتلات الورد الأحمر على مفرش أبيض لدى أرليزيان',
    captionFr: 'Éclat du cristal et délicatesse florale',
    captionAr: 'صفاء الكريستال ولمسة الورد',
  },
  {
    id: 'poisson-grille',
    src: '/assets/aistudio/Screenshot_20261130-113356__1__6dd81d54.png',
    category: 'cuisine',
    span: 'standard',
    altFr: 'Assiette dressée avec poisson saisi, légumes rôtis, basilic et citron chez Arlésien',
    altAr: 'طبق مُقدّم بعناية مع سمك مشوي وخضار محمّصة وليمون لدى أرليزيان',
    captionFr: 'Cuisson précise et harmonie des textures',
    captionAr: 'إتقان الطهي وتناغم النكهات',
  },
  {
    id: 'signature-arlesien',
    src: '/assets/aistudio/Screenshot_20261130-113441__1__526c631f.png',
    category: 'table',
    span: 'standard',
    altFr: 'Dressage Arlésien avec couverts argentés, cartes de menu et roses carmin',
    altAr: 'تنسيق مائدة أرليزيان بأدوات فضية وبطاقات القائمة وورود قرمزية',
    captionFr: 'L’art de la table signé Arlésien',
    captionAr: 'فنّ تنسيق المائدة بتوقيع أرليزيان',
  },
  {
    id: 'maki-ardoise',
    src: '/assets/aistudio/Screenshot_20261130-113348__1__107fc5b3.png',
    category: 'cuisine',
    span: 'wide',
    altFr: 'Création croustillante servie sur ardoise noire avec feuille de bambou',
    altAr: 'تقديم راقٍ على لوح أردواز أسود مع ورقة الخيزران',
    captionFr: 'Finesse du dressage sur ardoise',
    captionAr: 'دقّة التقديم على الأردواز',
  },
  {
    id: 'boisson-azur',
    src: '/assets/aistudio/Screenshot_20261130-113422__1__c1c2d6b5.png',
    category: 'cuisine',
    span: 'standard',
    altFr: 'Boisson fraîche azur aux agrumes et feuilles de menthe fraîche sur table blanche',
    altAr: 'مشروب منعش بالحمضيات والنعناع الطازج على مائدة بيضاء',
    captionFr: 'Fraîcheur d’agrumes et menthe ciselée',
    captionAr: 'انتعاش الحمضيات والنعناع الطازج',
  },
  {
    id: 'salon-fenetre',
    src: '/assets/aistudio/Screenshot_20261130-113405__1__dfd47c80.png',
    category: 'ambiance',
    span: 'standard',
    altFr: 'Espace lumineux avec fauteuils en velours bordeaux et grandes baies vitrées',
    altAr: 'ركن مضيء بمقاعد مخملية عنابية ونوافذ واسعة مطلّة على الخضرة',
    captionFr: 'Lumière naturelle et assises feutrées',
    captionAr: 'إضاءة طبيعية وجلسات وادعة',
  },
  {
    id: 'details-muraux',
    src: '/assets/aistudio/Screenshot_20261130-113345__1__66ae6878.png',
    category: 'ambiance',
    span: 'standard',
    altFr: 'Rosaces décoratives rouge carmin, appliques dorées et amphores en céramique',
    altAr: 'زخارف حمراء معلّقة وإضاءة جدارية ذهبية وجرار خزفية',
    captionFr: 'Détails architecturaux et nuances carmin',
    captionAr: 'تفاصيل الديكور ولمسات الأحمر القرمزي',
  },
  {
    id: 'reception-arches',
    src: '/assets/aistudio/Screenshot_20261130-113435__1__2102878f.png',
    category: 'ambiance',
    span: 'wide',
    altFr: 'Grande salle préparée pour une réception avec arches blanches et compositions florales',
    altAr: 'قاعة استقبال مهيّأة للمناسبات بأقواس بيضاء وتنسيقات زهرية',
    captionFr: 'Des instants d’exception célébrés ensemble',
    captionAr: 'لحظات استثنائية تُعاش معاً',
  },
  {
    id: 'table-evenement',
    src: '/assets/aistudio/Screenshot_20261130-113417__1__8d259fd1.png',
    category: 'table',
    span: 'standard',
    altFr: 'Détail d’une table de célébration avec assiette bordée d’or et couverts polis',
    altAr: 'تفاصيل مائدة احتفالية بطبق مذهّب الحواف وأدوات مصقولة',
    captionFr: 'Chaque convive accueilli avec attention',
    captionAr: 'عناية دقيقة بكل تفصيل لاستقبال ضيوفنا',
  },
];
