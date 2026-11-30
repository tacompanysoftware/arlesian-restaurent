export type Language = 'fr' | 'ar';

export interface MenuCategoryCopy {
  id: 'entrees' | 'plats' | 'desserts' | 'boissons';
  title: string;
  subtitle: string;
  description: string;
  placeholderLines: string[];
}

export interface SiteCopy {
  metaTitle: string;
  nav: {
    home: string;
    univers: string;
    cuisine: string;
    gallery: string;
    contact: string;
    callCta: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    locationTag: string;
    headlineLine1: string;
    headlineLine2: string;
    tagline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
  };
  univers: {
    eyebrow: string;
    title: string;
    subtitle: string;
    body: string;
    pillars: { label: string; value: string }[];
    imageCaption: string;
  };
  cuisine: {
    eyebrow: string;
    title: string;
    subtitle: string;
    intro: string;
    cta: string;
    categories: {
      id: string;
      index: string;
      title: string;
      description: string;
    }[];
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    editableNotice: string;
    cta: string;
    modalTitle: string;
    modalLead: string;
    modalContactNote: string;
    callForMenu: string;
    closeLabel: string;
    categories: MenuCategoryCopy[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    blocks: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      ambiance: string;
      cuisine: string;
      table: string;
    };
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    directionsBtn: string;
    callBtn: string;
    emailBtn: string;
    socialTitle: string;
    socialDescription: string;
    instagramLabel: string;
    facebookLabel: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    socialTitle: string;
    copyright: string;
  };
}

export const COPY: Record<Language, SiteCopy> = {
  fr: {
    metaTitle: 'Arlésien — Restaurant Gastronomique & Saveurs Raffinées à Jijel',
    nav: {
      home: 'Accueil',
      univers: 'Notre univers',
      cuisine: 'La cuisine',
      gallery: 'Galerie',
      contact: 'Contact',
      callCta: 'Appeler',
      openMenuAria: 'Ouvrir le menu de navigation',
      closeMenuAria: 'Fermer le menu de navigation',
    },
    hero: {
      locationTag: 'Jijel · 12 Boulevard du 1er Novembre 1954',
      headlineLine1: 'L’art de recevoir.',
      headlineLine2: 'Le plaisir de savourer.',
      tagline: 'Une expérience culinaire unique à Jijel.',
      description:
        'Découvrez un univers où les saveurs, l’élégance et l’art de la table se rencontrent.',
      primaryCta: 'Découvrir notre univers',
      secondaryCta: 'Nous contacter',
      scrollLabel: 'Défiler',
    },
    univers: {
      eyebrow: 'Notre univers',
      title: 'Bienvenue chez Arlésien',
      subtitle: 'Un lieu, une expérience, des moments à partager.',
      body: 'Arlésien vous invite à découvrir une expérience culinaire mêlant saveurs traditionnelles et cuisine raffinée, dans un cadre pensé pour savourer chaque instant.',
      pillars: [
        { label: 'Cuisine', value: 'Tradition & Raffinement' },
        { label: 'Cadre', value: 'Élégance & Sérénité' },
        { label: 'Adresse', value: 'Jijel, Algérie' },
      ],
      imageCaption: 'Art de la table · Arlésien Jijel',
    },
    cuisine: {
      eyebrow: 'L’art de la cuisine',
      title: 'Une cuisine qui éveille les sens',
      subtitle: 'Tradition, créativité et raffinement.',
      intro:
        'Chaque assiette reflète l’identité d’Arlésien : une rencontre harmonieuse entre la richesse des plats traditionnels et la délicatesse d’une cuisine soignée.',
      cta: 'Découvrir notre menu',
      categories: [
        {
          id: 'traditional',
          index: '01',
          title: 'Saveurs traditionnelles',
          description:
            'Des préparations généreuses ancrées dans le goût authentique, travaillées avec patience, justesse et respect des produits.',
        },
        {
          id: 'refined',
          index: '02',
          title: 'Cuisine raffinée',
          description:
            'Une approche contemporaine et équilibrée où chaque association de saveurs vise la finesse et l’harmonie en bouche.',
        },
        {
          id: 'presentation',
          index: '03',
          title: 'L’art de la présentation',
          description:
            'Un dressage soigné jusque dans le moindre détail, pensé pour éveiller le regard avant même la première dégustation.',
        },
      ],
    },
    menu: {
      eyebrow: 'La carte Arlésien',
      title: 'Aperçu du menu',
      subtitle:
        'Notre sélection évolue selon la saison et l’inspiration de la maison. La carte détaillée est présentée sur place lors de votre venue.',
      editableNotice:
        'Section prête à accueillir la carte officielle du restaurant (plats et tarifs confirmés sur place).',
      cta: 'Consulter notre menu',
      modalTitle: 'La Carte — Arlésien Jijel',
      modalLead:
        'Afin de préserver l’exactitude de nos propositions et la fraîcheur de nos préparations du jour, notre carte complète est à découvrir directement au restaurant ou sur demande par téléphone.',
      modalContactNote:
        'Souhaitez-vous connaître les suggestions du moment ou préparer un dîner sur mesure ?',
      callForMenu: 'Appeler le restaurant',
      closeLabel: 'Fermer',
      categories: [
        {
          id: 'entrees',
          title: 'Entrées',
          subtitle: 'Mises en bouche & fraîcheur de saison',
          description:
            'Préludes délicats conçus pour ouvrir l’appétit entre fraîcheur, textures croquantes et notes aromatiques.',
          placeholderLines: [
            'Sélection d’entrées froides et chaudes du jour',
            'Propositions inspirées du marché et de la table traditionnelle',
            'Carte détaillée disponible en salle',
          ],
        },
        {
          id: 'plats',
          title: 'Plats',
          subtitle: 'Entre héritage culinaire et gastronomie soignée',
          description:
            'Pièces cuisinées avec maîtrise, mêlant recettes traditionnelles revisitées et assiettes raffinées.',
          placeholderLines: [
            'Plats signature entre tradition et cuisine contemporaine',
            'Poissons, viandes et accompagnements préparés à la minute',
            'Suggestions du jour présentées par notre équipe',
          ],
        },
        {
          id: 'desserts',
          title: 'Desserts',
          subtitle: 'Douceurs finales & touches gourmandes',
          description:
            'Notes sucrées équilibrées pour conclure le repas tout en légèreté et en élégance.',
          placeholderLines: [
            'Sélection de douceurs maison et créations pâtissières',
            'Accompagnements idéaux pour prolonger la soirée',
            'Disponibilités du jour à découvrir en salle',
          ],
        },
        {
          id: 'boissons',
          title: 'Boissons',
          subtitle: 'Rafraîchissements artisanaux & infusions',
          description:
            'Boissons fraîches préparées avec soin, agrumes pressés, menthe fraîche et boissons chaudes.',
          placeholderLines: [
            'Créations fraîches aux agrumes, menthe et arômes botaniques',
            'Boissons chaudes, cafés et thés de fin de repas',
            'Carte complète servie à table',
          ],
        },
      ],
    },
    experience: {
      eyebrow: 'L’expérience Arlésien',
      title: 'Bien plus qu’un repas',
      intro:
        'Un cadre élégant, une atmosphère chaleureuse et une attention portée aux détails pour faire de chaque visite un moment mémorable.',
      blocks: [
        {
          index: '01',
          title: 'Une atmosphère unique',
          description:
            'Des banquettes en velours bordeaux, une lumière douce et des nuances carmin composent un décor intime et apaisant dès votre arrivée.',
        },
        {
          index: '02',
          title: 'L’art de recevoir',
          description:
            'Une attention discrète et bienveillante portée à l’accueil, au dressage de chaque table et au confort de vos instants parmi nous.',
        },
        {
          index: '03',
          title: 'Des moments à partager',
          description:
            'Un lieu pensé pour savourer un dîner à deux, retrouver vos proches ou célébrer vos occasions précieuses dans la sérénité.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Galerie photographique',
      title: 'Instants chez Arlésien',
      subtitle:
        'Regards authentiques sur notre salle, nos tables dressées et l’esprit culinaire de la maison à Jijel.',
      filters: {
        all: 'Tout voir',
        ambiance: 'Ambiance',
        cuisine: 'Cuisine',
        table: 'Art de la table',
      },
      lightboxClose: 'Fermer l’aperçu',
      lightboxPrev: 'Photo précédente',
      lightboxNext: 'Photo suivante',
    },
    contact: {
      eyebrow: 'Localisation & Contact',
      title: 'Retrouvez-nous à Jijel',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone',
      emailLabel: 'E-mail',
      directionsBtn: 'Itinéraire',
      callBtn: 'Appeler',
      emailBtn: 'Écrire un e-mail',
      socialTitle: 'Suivez l’univers Arlésien',
      socialDescription:
        'Découvrez nos dernières photographies, l’ambiance de la salle et les actualités du restaurant sur nos réseaux officiels.',
      instagramLabel: 'Instagram · @arlesien.jijel',
      facebookLabel: 'Facebook · Arlésien Jijel',
    },
    footer: {
      tagline: 'Une expérience culinaire raffinée à Jijel.',
      navTitle: 'Navigation',
      contactTitle: 'Coordonnées',
      socialTitle: 'Réseaux sociaux',
      copyright: '© 2026 Arlésien — Jijel, Algérie. Tous droits réservés.',
    },
  },
  ar: {
    metaTitle: 'أرليزيان — تجربة طهي راقية في جيجل',
    nav: {
      home: 'الرئيسية',
      univers: 'عالمنا',
      cuisine: 'المطبخ',
      gallery: 'المعرض',
      contact: 'التواصل',
      callCta: 'اتصل بنا',
      openMenuAria: 'فتح قائمة التنقل',
      closeMenuAria: 'إغلاق قائمة التنقل',
    },
    hero: {
      locationTag: 'جيجل · 12 شارع أول نوفمبر 1954',
      headlineLine1: 'فنّ الضيافة.',
      headlineLine2: 'متعة التذوّق.',
      tagline: 'تجربة طهي فريدة في قلب جيجل.',
      description: 'اكتشفوا عالماً تلتقي فيه النكهات الأصيلة بالأناقة وجمال تنسيق المائدة.',
      primaryCta: 'اكتشف عالمنا',
      secondaryCta: 'تواصل معنا',
      scrollLabel: 'تصفّح',
    },
    univers: {
      eyebrow: 'عالمنا',
      title: 'مرحباً بكم في أرليزيان',
      subtitle: 'مكانٌ أنيق، وتجربةٌ دافئة، ولحظاتٌ للمشاركة.',
      body: 'يدعوكم مطعم أرليزيان إلى خوض تجربة طهي تجمع بين عراقة الأطباق التقليدية ورقيّ المطبخ المعاصر، في أجواء صُمّمت بعناية للاستمتاع بكل لحظة.',
      pillars: [
        { label: 'المطبخ', value: 'أصالةٌ ورقِيّ' },
        { label: 'الأجواء', value: 'أناقةٌ وهدوء' },
        { label: 'الموقع', value: 'جيجل، الجزائر' },
      ],
      imageCaption: 'فنّ المائدة · أرليزيان جيجل',
    },
    cuisine: {
      eyebrow: 'فنّ الطهي',
      title: 'مطبخٌ يوقظ الحواس',
      subtitle: 'تقاليدٌ عريقة، إبداعٌ ولمسةٌ راقية.',
      intro:
        'يعكس كل طبق هوية أرليزيان: لقاءٌ متوازن بين غنى النكهات التقليدية ودقّة التقديم في مطبخٍ يعتني بأدق التفاصيل.',
      cta: 'اكتشف قائمتنا',
      categories: [
        {
          id: 'traditional',
          index: '01',
          title: 'نكهات تقليدية',
          description:
            'تحضيرات غنية متجذّرة في المذاق الأصيل، تُعدّ بصبرٍ وتوازنٍ واحترامٍ تام لجودة المكوّنات.',
        },
        {
          id: 'refined',
          index: '02',
          title: 'مطبخ راقٍ',
          description:
            'رؤية معاصرة ومتقنة تبحث في كل توليفة نكهات عن النعومة والانسجام في التذوّق.',
        },
        {
          id: 'presentation',
          index: '03',
          title: 'فنّ التقديم',
          description:
            'تنسيقٌ بصريّ متقن في كل تفصيل، يأسر النظر قبل أن تبدأ متعة التذوّق.',
        },
      ],
    },
    menu: {
      eyebrow: 'قائمة أرليزيان',
      title: 'نظرة على القائمة',
      subtitle:
        'تتجدّد اختياراتنا حسب الموسم وإلهام المطبخ، وتُقدّم القائمة الكاملة لضيوفنا مباشرة داخل المطعم.',
      editableNotice:
        'قسم مخصّص لاستقبال القائمة الرسمية للمطعم والأطباق المعتمدة فور نشرها.',
      cta: 'الاطلاع على القائمة',
      modalTitle: 'قائمة الطعام — أرليزيان جيجل',
      modalLead:
        'حرصاً على دقّة اختياراتنا وتقديم أطباق طازجة يومياً، يمكنكم الاطلاع على القائمة الكاملة مباشرة في المطعم أو الاستفسار عنها عبر الهاتف.',
      modalContactNote: 'هل ترغبون في معرفة اقتراحات اليوم أو التنسيق لعشاء خاص؟',
      callForMenu: 'الاتصال بالمطعم',
      closeLabel: 'إغلاق',
      categories: [
        {
          id: 'entrees',
          title: 'المقبّلات',
          subtitle: 'بدايات لطيفة ونضارة موسمية',
          description: 'مختارات خفيفة تفتح الشهية بتناغم النكهات الطازجة والأعشاب العطرية.',
          placeholderLines: [
            'تشكيلة مقبّلات باردة وساخنة حسب تحضير اليوم',
            'أطباق بداية مستوحاة من المطبخ التقليدي والراقي',
            'التفاصيل الكاملة متوفرة في القاعة',
          ],
        },
        {
          id: 'plats',
          title: 'الأطباق الرئيسية',
          subtitle: 'بين الإرث العريق وفنّ الطهي الراقي',
          description: 'أطباق رئيسية مُحضّرة بإتقان تجمع بين الوصفات الأصيلة واللمسة المعاصرة.',
          placeholderLines: [
            'أطباق مميّزة تجمع بين الأصالة والرقيّ',
            'لحوم وأسماك ومرافقات تُطهى طازجة عند الطلب',
            'اقتراحات اليوم يقدّمها فريق الاستقبال',
          ],
        },
        {
          id: 'desserts',
          title: 'الحلويات',
          subtitle: 'لمسة ختامية ناعمة',
          description: 'حلويات متوازنة الحلاوة لختام الوجبة بأناقة وخفّة.',
          placeholderLines: [
            'تشكيلة حلويات محضّرة بعناية',
            'مختارات مثالية لإطالة متعة الأمسية',
            'الخيارات المتاحة تُعرض مباشرة على المائدة',
          ],
        },
        {
          id: 'boissons',
          title: 'المشروبات',
          subtitle: 'انتعاش طبيعي ومشروبات ساخنة',
          description: 'مشروبات باردة بالحمضيات والنعناع الطازج إلى جانب القهوة والشاي.',
          placeholderLines: [
            'مشروبات منعشة بالحمضيات والنعناع الطبيعي',
            'قهوة مختارة وشاي لختام المائدة',
            'القائمة الكاملة متاحة عند الطلب',
          ],
        },
      ],
    },
    experience: {
      eyebrow: 'تجربة أرليزيان',
      title: 'أكثر بكثير من مجرّد وجبة',
      intro:
        'إطارٌ أنيق، وأجواءٌ دافئة، وعنايةٌ بأدق التفاصيل لتتحوّل كل زيارة إلى ذكرى جميلة لا تُنسى.',
      blocks: [
        {
          index: '01',
          title: 'أجواء استثنائية',
          description:
            'مقاعد مخملية عنابية، وإضاءة هادئة، وتفاصيل ديكور دافئة تمنحكم إحساساً بالخصوصية والراحة منذ اللحظة الأولى.',
        },
        {
          index: '02',
          title: 'فنّ الاستقبال',
          description:
            'حفاوةٌ راقية واهتمامٌ مستمر بترتيب كل مائدة وراحة ضيوفنا طوال فترة وجودهم معنا.',
        },
        {
          index: '03',
          title: 'لحظات للمشاركة',
          description:
            'فضاءٌ مثالي لعشاءٍ هادئ، أو لقاءٍ عائلي دافئ، أو احتفالٍ بمناسباتكم الخاصة في أجواء راقية.',
        },
      ],
    },
    gallery: {
      eyebrow: 'معرض الصور',
      title: 'لحظات في أرليزيان',
      subtitle: 'لقطات حقيقية من قاعتنا، وموائدنا المنسّقة، وأطباقنا في جيجل.',
      filters: {
        all: 'الكل',
        ambiance: 'الأجواء',
        cuisine: 'المطبخ',
        table: 'فنّ المائدة',
      },
      lightboxClose: 'إغلاق العرض',
      lightboxPrev: 'الصورة السابقة',
      lightboxNext: 'الصورة التالية',
    },
    contact: {
      eyebrow: 'الموقع والتواصل',
      title: 'زورونا في جيجل',
      addressLabel: 'العنوان',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد الإلكتروني',
      directionsBtn: 'الاتجاهات',
      callBtn: 'اتصال',
      emailBtn: 'إرسال بريد',
      socialTitle: 'تابعوا عالم أرليزيان',
      socialDescription:
        'اكتشفوا أحدث الصور وأجواء القاعة ومستجدات المطعم عبر صفحاتنا الرسمية.',
      instagramLabel: 'إنستغرام · @arlesien.jijel',
      facebookLabel: 'فيسبوك · أرليزيان جيجل',
    },
    footer: {
      tagline: 'تجربة طهي راقية في جيجل.',
      navTitle: 'التنقل',
      contactTitle: 'بيانات التواصل',
      socialTitle: 'تواصل اجتماعي',
      copyright: '© 2026 أرليزيان — جيجل، الجزائر. جميع الحقوق محفوظة.',
    },
  },
};
