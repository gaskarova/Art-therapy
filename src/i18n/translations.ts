import type {Language, ProgramCategory, StudioProgram} from '../types';

export const STUDIO_PROGRAMS: StudioProgram[] = [
  {
    id: 'individual-expressive',
    number: '01.',
    category: 'individual',
    durationMinutes: 75,
    priceKgs: 1800,
    image: '/src/assets/images/session_watercolor_clay_1796223742377.jpg',
    titles: {
      ky: 'Жеке арт-терапия сессиясы',
      ru: 'Индивидуальная арт-терапия',
      en: 'Individual Art Therapy',
    },
    materials: {
      ky: 'Минералдык акварель, гуашь, графит, тыгыз кагаз',
      ru: 'Минеральная акварель, гуашь, графит, плотная бумага',
      en: 'Mineral watercolor, gouache, graphite, cotton paper',
    },
    descriptions: {
      ky: 'Стресс, тынчсыздануу же ички чарчоо учурунда сүрөт жана түс аркылуу эмоционалдык тең салмактуулукту калыбына келтирүүчү жеке жолугушуу.',
      ru: 'Бережная индивидуальная встреча для снятия напряжения, эмоциональной разгрузки и восстановления внутреннего равновесия через цвет и образ.',
      en: 'A quiet one-on-one session designed to release tension, process emotion, and restore inner steadiness through guided visual expression.',
    },
    outcomes: {
      ky: 'Алдын ала сүрөт тартуу тажрыйбасы талап кылынбайт. Бардык материалдар баасына кирет.',
      ru: 'Художественный опыт не требуется. Все материалы включены в стоимость.',
      en: 'No prior drawing experience needed. All studio materials are included.',
    },
  },
  {
    id: 'clay-grounding',
    number: '02.',
    category: 'individual',
    durationMinutes: 90,
    priceKgs: 1500,
    image: '/src/assets/images/session_watercolor_clay_1796223742377.jpg',
    titles: {
      ky: 'Чопо жана тактилдик калыптоо',
      ru: 'Глинотерапия и тактильная лепка',
      en: 'Clay & Tactile Grounding',
    },
    materials: {
      ky: 'Табигый кызыл жана боз чопо, жыгач стекалар',
      ru: 'Природная красная и серая глина, деревянные стеки',
      en: 'Raw stoneware clay, slip, wooden carving tools',
    },
    descriptions: {
      ky: 'Колдун кыймылы жана табигый чопонун текстурасы аркылуу нерв системасын тынчтандырып, азыркы учурга кайтуучу сенсордук практика.',
      ru: 'Сенсорная практика с природной глиной для заземления, снижения тревожности и восстановления контакта с телом через тактильную работу.',
      en: 'Hands-on sensory work with raw natural clay that calms the nervous system and anchors attention in steady physical rhythm.',
    },
    outcomes: {
      ky: 'Чоподон жасалган буюмуңузду кургатып алып кетсеңиз болот.',
      ru: 'Готовое изделие можно высушить в студии и забрать с собой.',
      en: 'Your finished vessel air-dries at the studio for you to take home.',
    },
  },
  {
    id: 'wool-felt-therapy',
    number: '03.',
    category: 'group',
    durationMinutes: 120,
    priceKgs: 2200,
    image: '/src/assets/images/session_felt_textile_1796223742581.jpg',
    titles: {
      ky: 'Кийиз жана жүн терапиясы (Чакан топ)',
      ru: 'Войлочная арт-терапия (Мини-группа)',
      en: 'Wool & Felt Studio (Small Group)',
    },
    materials: {
      ky: 'Алай меринос жүнү, табигый индиго, зыгыр кездеме',
      ru: 'Алайская шерсть мериноса, природное индиго, лён',
      en: 'Alay merino wool, natural indigo, woven linen',
    },
    descriptions: {
      ky: 'Кыргыздын салттуу кийиз басуу ыкмасына негизделген медитативдик топтук сессия. 4–6 адамдан турган тынч чөйрөдө өтөт.',
      ru: 'Медитативная групповая практика на основе традиционного кыргызского валяния шерсти. Проходит в камерной группе до 6 человек.',
      en: 'Meditative small-group session rooted in southern Kyrgyz wool-felting traditions. Limited to 4–6 participants per table.',
    },
    outcomes: {
      ky: 'Ысык чөп чайы жана бардык жүн материалдары камтылган.',
      ru: 'Включены травяной чай из горных трав и полный набор шерсти.',
      en: 'Includes mountain herbal tea and all organic wool fibers.',
    },
  },
  {
    id: 'family-studio',
    number: '04.',
    category: 'group',
    durationMinutes: 90,
    priceKgs: 3200,
    titles: {
      ky: 'Үй-бүлөлүк жана өспүрүмдөр сессиясы',
      ru: 'Семейная и подростковая сессия',
      en: 'Family & Youth Studio',
    },
    materials: {
      ky: 'Коллаж, пастель, чоң форматтагы боёктор',
      ru: 'Коллаж, мягкая пастель, краски большого формата',
      en: 'Mixed-media collage, soft pastels, large-format tempera',
    },
    descriptions: {
      ky: 'Ата-эне менен баланын же өспүрүмдүн ортосундагы диалогду биргелешкен чыгармачылык аркылуу жумшак чыңдоо.',
      ru: 'Мягкое укрепление диалога между родителями, детьми и подростками через совместное творчество без оценок и критики.',
      en: 'Shared studio time helping parents, children, and teens communicate warmly through collaborative non-verbal art making.',
    },
    outcomes: {
      ky: '3 адамга чейинки үй-бүлө мүчөлөрү үчүн бирдиктүү баа.',
      ru: 'Единая стоимость для семьи до 3 участников.',
      en: 'Flat studio fee covering up to 3 family members.',
    },
  },
  {
    id: 'monthly-pass',
    number: '05.',
    category: 'pass',
    durationMinutes: 75,
    priceKgs: 6200,
    titles: {
      ky: 'Айлык абонемент · 4 сессия',
      ru: 'Месячный абонемент · 4 сессии',
      en: 'Monthly Pass · 4 Sessions',
    },
    materials: {
      ky: 'Акварель, чопо же жүн — ар жолкусунда тандоо боюнча',
      ru: 'Акварель, глина или шерсть — по выбору на каждой встрече',
      en: 'Watercolor, clay, or wool — tailored per session',
    },
    descriptions: {
      ky: 'Туруктуу колдоо үчүн ай сайын 4 жеке жолугушуу. Бир сессиянын баасы 1 550 сомго туура келет.',
      ru: 'Системная поддержка из 4 индивидуальных встреч в месяц. Выгода 1 000 сом по сравнению с разовыми визитами.',
      en: 'Consistent monthly rhythm of 4 individual sessions, saving 1,000 KGS compared to single-visit bookings.',
    },
    outcomes: {
      ky: 'Ош убактысы (UTC+6) боюнча туруктуу убакытты алдын ала бекитип алуу.',
      ru: 'Приоритетное закрепление удобного слота по времени Оша (UTC+6).',
      en: 'Priority weekly time slot reservation in Osh local time (UTC+6).',
    },
  },
];

export const CATEGORY_LABELS: Record<Language, Record<ProgramCategory, string>> = {
  ky: {
    all: 'Бардык багыттар',
    individual: 'Жеке сессиялар',
    group: 'Топтук жана үй-бүлөлүк',
    pass: 'Абонемент',
  },
  ru: {
    all: 'Все программы',
    individual: 'Индивидуальные',
    group: 'Групповые и семейные',
    pass: 'Абонемент',
  },
  en: {
    all: 'All Programs',
    individual: 'Individual',
    group: 'Group & Family',
    pass: 'Monthly Pass',
  },
};

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    nav: {
      studio: string;
      programs: string;
      instagram: string;
      booking: string;
      contact: string;
      cta: string;
    };
    hero: {
      locationLine: string;
      headline: string;
      subcopy: string;
      primaryCta: string;
      secondaryCta: string;
      imageAlt: string;
      imageCaption: string;
    };
    strip: {
      timeLabel: string;
      timeValuePrefix: string;
      priceLabel: string;
      priceValue: string;
      addressLabel: string;
      addressValue: string;
      langLabel: string;
      langValue: string;
    };
    programsSection: {
      kicker: string;
      title: string;
      subtitle: string;
      minutesSuffix: string;
      selectBtn: string;
      selectedBtn: string;
    };
    therapistSection: {
      kicker: string;
      title: string;
      name: string;
      role: string;
      bio: string;
      credentials: string[];
      portraitAlt: string;
      evidenceTitle: string;
      metrics: {value: string; label: string}[];
      testimonials: {quote: string; author: string; context: string}[];
    };
    bookingSection: {
      kicker: string;
      title: string;
      subtitle: string;
      liveClockLabel: string;
      stepProgram: string;
      stepDay: string;
      stepTime: string;
      closedLabel: string;
      utcSuffix: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      totalLabel: string;
      submitBtn: string;
      whatsappBookBtn: string;
      validationName: string;
      validationPhone: string;
      confirmedTitle: string;
      confirmedDesc: string;
      bookAnother: string;
    };
    locationSection: {
      kicker: string;
      title: string;
      subtitle: string;
      addressTitle: string;
      addressText: string;
      hoursTitle: string;
      hoursText: string;
      phoneTitle: string;
      editPhoneBtn: string;
      savePhoneBtn: string;
      cancelBtn: string;
      resetPhoneBtn: string;
      phoneError: string;
      phoneSavedHint: string;
      whatsappBtn: string;
      whatsappSub: string;
      landmarksLabel: string;
      centerStudioBtn: string;
      placesLoading: string;
      placesError: string;
      mapFallbackTitle: string;
      mapFallbackDesc: string;
      studioMarkerTitle: string;
      studioMarkerSubtitle: string;
    };
    footer: {
      studioLine: string;
      mapsTerms: string;
      rights: string;
    };
    instagramSection: {
      kicker: string;
      title: string;
      subtitle: string;
      profileName: string;
      handle: string;
      profileMeta: string;
      followBtn: string;
      messageBtn: string;
      embedTitle: string;
      embedFallbackNote: string;
      openProfileLink: string;
    };
    months: string[];
    weekdaysShort: string[];
  }
> = {
  ky: {
    brand: 'Боёк',
    nav: {
      studio: 'Студия',
      programs: 'Багыттар',
      instagram: 'Instagram',
      booking: 'Жазылуу',
      contact: 'Байланыш',
      cta: 'Сессияга жазылуу',
    },
    hero: {
      locationLine: 'Ош ш., Кыргызстан · Сулайман-Тоо жана Ак-Буура жээги',
      headline: 'Түс, чопо жана тынчтык аркылуу ички тең салмактуулук',
      subcopy:
        'Ош шаарынын борборундагы кесипкөй арт-терапия студиясы. Стресстен арылуу, эмоционалдык калыбына келүү жана жеке чыгармачыл диалог үчүн коопсуз мейкиндик — кыргыз, орус жана англис тилдеринде.',
      primaryCta: 'Ош убактысы (UTC+6) боюнча жазылуу',
      secondaryCta: 'Багыттар жана KGS баалар',
      imageAlt: 'Ош шаарындагы Боёк арт-терапия студиясынын күн тийген ички көрүнүшү',
      imageCaption: 'Курманжан Датка көчөсүндөгү студия · Табигый жарык жана тынч иш үстөлдөрү',
    },
    strip: {
      timeLabel: 'Ош убактысы',
      timeValuePrefix: 'UTC+6',
      priceLabel: 'Баалар (KGS)',
      priceValue: '1 500 – 6 200 сом',
      addressLabel: 'Дарек',
      addressValue: 'Ош ш., Курманжан Датка көч., 148',
      langLabel: 'Сессия тилдери',
      langValue: 'Кыргызча · Русский · English',
    },
    programsSection: {
      kicker: 'Багыттар жана баалар (KGS)',
      title: 'Чоңдор, өспүрүмдөр жана үй-бүлөлөр үчүн терапия форматтары',
      subtitle:
        'Ар бир сессия Ош шаарындагы студияда өтөт. Бардык боёктор, Алай жүнү жана табигый чопо материалдары баасына кошулган.',
      minutesSuffix: 'мүн',
      selectBtn: 'Жазылуу үчүн тандоо',
      selectedBtn: 'Тандалды',
    },
    therapistSection: {
      kicker: 'Студия жетекчиси',
      title: 'Үй-бүлөлүк психология жана Түштүк Кыргызстандын кол өнөрчүлүк салттарынын айкалышы',
      name: 'Гулнура Асранбек кызы',
      role: 'Үй-бүлөлүк психолог, сертификатталган арт-терапевт (Ош)',
      bio: 'Ала-Тоо университетинин бүтүрүүчүсү. Ош шаарында үй-бүлөлөр, балдар, өспүрүмдөр жана чоңдор менен экспрессивдүү арт-терапия, акварель, чопо жана салттуу кийиз басуу ыкмаларын айкалыштырып иштейт.',
      credentials: [
        'Үй-бүлөлүк психология жана арт-терапия практикасы · Ош ш.',
        'Акварель, чопо жана салттуу кийиз терапиясынын интеграциясы',
        'Конфиденциалдуулук жана баалоосуз колдоочу чөйрө',
      ],
      portraitAlt: 'Студия жетекчиси Гулнура Асранбек кызы Ош шаарындагы студияда',
      evidenceTitle: 'Студияга кайрылгандардын пикирлери',
      metrics: [
        {value: '1 100+', label: 'Ош шаарында өткөрүлгөн сессия'},
        {value: '4–6', label: 'Топтук столдогу максималдуу катышуучу'},
        {value: '75–120 мүн', label: 'Бир сессиянын узактыгы'},
      ],
      testimonials: [
        {
          quote:
            'Мектептеги окуу жылынын аягында катуу чарчап калгам. Төрт чопо жана акварель сессиясынан кийин уйкум калыбына келип, жумушка тынч абалда кайттым.',
          author: 'Гүлмира Эргешова',
          context: 'Башталгыч класс мугалими, Ош ш. (Түштүк-Чыгыш кичи району)',
        },
        {
          quote:
            'Өспүрүм уулум экөөбүз үй-бүлөлүк сессияга келдик. Сөзсүз эле түшүнүшүү мүмкүн экенин коллаж жасап жатып сездик.',
          author: 'Нурбек Абдуллаев',
          context: 'Инженер-долбоорлоочу, Ош ш. (Ак-Тилек конушу)',
        },
      ],
    },
    bookingSection: {
      kicker: 'Онлайн жазылуу · Ош убактысы (UTC+6)',
      title: 'Ыңгайлуу күн жана убакытты тандаңыз',
      subtitle:
        'Бардык убакыттар Ош шаарынын жергиликтүү убактысы (UTC+6) менен көрсөтүлгөн. Дүйшөмбү — студияда материал даярдоо күнү.',
      liveClockLabel: 'Азыр Ошто (UTC+6):',
      stepProgram: '01. Багытты тандаңыз',
      stepDay: '02. Күндү тандаңыз',
      stepTime: '03. Убакыт (UTC+6)',
      closedLabel: 'Дем алыш',
      utcSuffix: 'UTC+6',
      nameLabel: 'Аты-жөнүңүз',
      namePlaceholder: 'Мисалы: Айзада Кадырова',
      phoneLabel: 'Байланыш номериңиз (+996)',
      phonePlaceholder: '+996 555 12 34 56',
      notesLabel: 'Кошумча каалоолор (милдеттүү эмес)',
      notesPlaceholder: 'Кайсы тилде ыңгайлуу (KY/RU/EN) же сурооңуз...',
      totalLabel: 'Жалпы баасы',
      submitBtn: 'Өтүнмөнү бекитүү',
      whatsappBookBtn: 'WhatsApp (+996) аркылуу ырастоо',
      validationName: 'Аты-жөнүңүздү киргизиңиз (кеминде 2 тамга).',
      validationPhone: 'Кыргызстандын туура телефон номерин киргизиңиз (+996 XXX XX XX XX).',
      confirmedTitle: 'Жазылууңуз кабыл алынды',
      confirmedDesc:
        'Ош убактысы (UTC+6) боюнча тандалган убакыт сакталды. Кааласаңыз, дароо WhatsApp аркылуу студия администраторуна жөнөтүңүз.',
      bookAnother: 'Башка убакытка жазылуу',
    },
    locationSection: {
      kicker: 'Ош шаарындагы дарек жана байланыш',
      title: 'Сулайман-Тоодон 5 мүнөттүк аралыкта',
      subtitle:
        'Студия Курманжан Датка көчөсүндө, Ак-Буура дарыясынын жээгине жана Алишер Навои эс алуу багына жакын жайгашкан.',
      addressTitle: 'Студиянын дареги',
      addressText: 'Ош шаары, Курманжан Датка көч., 148 (2-кабат), Кыргызстан',
      hoursTitle: 'Иштөө тартиби (UTC+6)',
      hoursText: 'Шейшемби – Жекшемби: 09:30 – 20:00 (Ош убактысы, UTC+6)',
      phoneTitle: 'Студиянын телефону (Кыргызстан)',
      editPhoneBtn: 'Өзгөртүү',
      savePhoneBtn: 'Сактоо',
      cancelBtn: 'Жокко чыгаруу',
      resetPhoneBtn: 'Баштапкы номер',
      phoneError: 'Туура +996 номерин жазыңыз (мисалы: +996 555 24 08 90).',
      phoneSavedHint: 'Номер жаңыртылды — WhatsApp жана байланыш шилтемелери автоматтык түрдө жаңыланды.',
      whatsappBtn: 'WhatsApp аркылуу жазуу',
      whatsappSub: 'Оштогу администратор менен түз байланыш',
      landmarksLabel: 'Жакын жайгашкан Ош багыттары:',
      centerStudioBtn: '«Боёк» студиясы',
      placesLoading: 'Ош картасындагы багыттар жүктөлүүдө...',
      placesError: 'Картадагы кошумча маалымат убактылуу жеткиликтүү эмес.',
      mapFallbackTitle: 'Ош шаарынын картасы',
      mapFallbackDesc: 'Дарек: Ош ш., Курманжан Датка көч., 148 · Ак-Буура жээги.',
      studioMarkerTitle: '«Боёк» Арт-терапия студиясы',
      studioMarkerSubtitle: 'Ош ш., Курманжан Датка көч., 148 · 09:30–20:00 UTC+6',
    },
    footer: {
      studioLine: '«Боёк» Арт-терапия студиясы · Ош ш., Кыргызстан',
      mapsTerms: 'Карта кызматы Google Maps платформасынын шарттарына ылайык иштейт.',
      rights: '© 2026 Боёк Студия Ош. Бардык баалар KGS (сом) менен көрсөтүлгөн.',
    },
    instagramSection: {
      kicker: 'Расмий Instagram баракчасы',
      title: 'Ош студиясындагы чыгармачыл жашоо жана жарыялар',
      subtitle:
        'Чопо, акварель жана кийиз боюнча жумалык мастер-класстардын сүрөттөрүн, бош убакыттарды жана студия жаңылыктарын расмий баракчабыздан көрүңүз.',
      profileName: 'АРТ ТЕРАПИЯ ОШ',
      handle: '@art.therapy.osh',
      profileMeta: 'Ош ш., Кыргызстан · Арт-терапия студиясы',
      followBtn: 'Follow on Instagram',
      messageBtn: 'Send Message',
      embedTitle: 'АРТ ТЕРАПИЯ ОШ — Instagram расмий түрмөгү',
      embedFallbackNote:
        'Эгер браузериңиз тышкы Instagram терезесин бөгөттөсө, расмий баракчаны түз ачып көрүңүз:',
      openProfileLink: 'Instagram\'да @art.therapy.osh баракчасын ачуу',
    },
    months: [
      'январь',
      'февраль',
      'март',
      'апрель',
      'май',
      'июнь',
      'июль',
      'август',
      'сентябрь',
      'октябрь',
      'ноябрь',
      'декабрь',
    ],
    weekdaysShort: ['Жек', 'Дүй', 'Шей', 'Шар', 'Бей', 'Жум', 'Ише'],
  },
  ru: {
    brand: 'Боёк',
    nav: {
      studio: 'Студия',
      programs: 'Программы',
      instagram: 'Instagram',
      booking: 'Запись',
      contact: 'Контакты',
      cta: 'Записаться',
    },
    hero: {
      locationLine: 'г. Ош, Кыргызстан · ул. Курманжан Датка и набережная Ак-Бууры',
      headline: 'Внутренняя опора через цвет, природную глину и тишину',
      subcopy:
        'Профессиональная студия арт-терапии в центре Оша. Бережное пространство для снижения стресса, эмоционального восстановления и семейного диалога — на кыргызском, русском и английском языках.',
      primaryCta: 'Записаться по времени Оша (UTC+6)',
      secondaryCta: 'Программы и цены в KGS',
      imageAlt: 'Светлый интерьер арт-терапевтической студии Боёк в городе Ош',
      imageCaption: 'Студия на Курманжан Датка · Естественный горный свет и дубовые столы',
    },
    strip: {
      timeLabel: 'Время в Оше',
      timeValuePrefix: 'UTC+6',
      priceLabel: 'Стоимость (KGS)',
      priceValue: '1 500 – 6 200 сом',
      addressLabel: 'Локация',
      addressValue: 'г. Ош, ул. Курманжан Датка, 148',
      langLabel: 'Языки сессий',
      langValue: 'Кыргызча · Русский · English',
    },
    programsSection: {
      kicker: 'Направления и цены (KGS)',
      title: 'Форматы арт-терапии для взрослых, подростков и семей в Оше',
      subtitle:
        'Каждая встреча проходит очно в нашей студии в Оше. Все художественные материалы, алайская шерсть и глина включены в стоимость.',
      minutesSuffix: 'мин',
      selectBtn: 'Выбрать для записи',
      selectedBtn: 'Выбрано',
    },
    therapistSection: {
      kicker: 'Руководитель студии',
      title: 'Семейная психология в диалоге с ремесленной традицией юга Кыргызстана',
      name: 'Гулнура Асранбек кызы',
      role: 'Семейный психолог, сертифицированный арт-терапевт (г. Ош)',
      bio: 'Выпускница университета «Ала-Тоо». Ведёт практику в Оше, помогая семьям, подросткам и взрослым через экспрессивную арт-терапию, работу с природной глиной, акварелью и медитативным войлоковалянием.',
      credentials: [
        'Практика семейной психологии и арт-терапии в г. Ош',
        'Интеграция акварели, керамической глины и войлочной техники',
        'Строгая конфиденциальность и безоценочная атмосфера',
      ],
      portraitAlt: 'Руководитель студии Гулнура Асранбек кызы в студии в Оше',
      evidenceTitle: 'Отзывы жителей Оша',
      metrics: [
        {value: '1 100+', label: 'проведённых сессий в Оше'},
        {value: '4–6', label: 'человек максимум в мини-группе'},
        {value: '75–120 мин', label: 'продолжительность встречи'},
      ],
      testimonials: [
        {
          quote:
            'К концу учебного года в школе накопилось сильное выгорание. После четырёх встреч с глиной и акварелью наладился сон и вернулось спокойствие.',
          author: 'Гульмира Эргешова',
          context: 'Учитель начальных классов, г. Ош (мкр. Юго-Восток)',
        },
        {
          quote:
            'Приходили на семейную сессию с сыном-подростком. Через совместный коллаж удалось спокойно обсудить то, о чём дома не получалось договориться.',
          author: 'Нурбек Абдуллаев',
          context: 'Инженер-проектировщик, г. Ош (жилмассив Ак-Тилек)',
        },
      ],
    },
    bookingSection: {
      kicker: 'Расписание · Время г. Ош (UTC+6)',
      title: 'Выберите удобный день и время',
      subtitle:
        'Все слоты указаны по местному времени города Ош (UTC+6). Понедельник — санитарный день и подготовка материалов.',
      liveClockLabel: 'Сейчас в Оше (UTC+6):',
      stepProgram: '01. Программа',
      stepDay: '02. Дата визита',
      stepTime: '03. Время (UTC+6)',
      closedLabel: 'Выходной',
      utcSuffix: 'UTC+6',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Айзада Кадырова',
      phoneLabel: 'Ваш телефон (+996)',
      phonePlaceholder: '+996 555 12 34 56',
      notesLabel: 'Пожелания (необязательно)',
      notesPlaceholder: 'Предпочитаемый язык (KY/RU/EN) или комментарий...',
      totalLabel: 'Итого к оплате',
      submitBtn: 'Подтвердить заявку',
      whatsappBookBtn: 'Подтвердить через WhatsApp (+996)',
      validationName: 'Пожалуйста, введите имя (минимум 2 символа).',
      validationPhone: 'Укажите корректный номер Кыргызстана (+996 XXX XX XX XX).',
      confirmedTitle: 'Заявка оформлена',
      confirmedDesc:
        'Слот по времени Оша (UTC+6) зарезервирован. Вы можете сразу отправить детали записи администратору в WhatsApp.',
      bookAnother: 'Оформить ещё одну запись',
    },
    locationSection: {
      kicker: 'Адрес в Оше и контакты',
      title: 'В 5 минутах ходьбы от подножия Сулайман-Тоо',
      subtitle:
        'Студия расположена на улице Курманжан Датка, рядом с набережной реки Ак-Буура и парком имени Алишера Навои.',
      addressTitle: 'Адрес студии',
      addressText: 'г. Ош, ул. Курманжан Датка, 148 (2 этаж), Кыргызстан',
      hoursTitle: 'Режим работы (UTC+6)',
      hoursText: 'Вторник – Воскресенье: 09:30 – 20:00 (время Оша, UTC+6)',
      phoneTitle: 'Телефон студии (Кыргызстан)',
      editPhoneBtn: 'Изменить',
      savePhoneBtn: 'Сохранить',
      cancelBtn: 'Отмена',
      resetPhoneBtn: 'Сбросить',
      phoneError: 'Введите корректный номер +996 (например: +996 555 24 08 90).',
      phoneSavedHint: 'Номер обновлён — кнопки звонка и WhatsApp (+996) синхронизированы.',
      whatsappBtn: 'Написать в WhatsApp',
      whatsappSub: 'Прямой чат с администратором в Оше',
      landmarksLabel: 'Ориентиры в Оше на карте:',
      centerStudioBtn: 'Студия «Боёк»',
      placesLoading: 'Загрузка ориентиров Оша...',
      placesError: 'Дополнительные метки мест временно недоступны.',
      mapFallbackTitle: 'Карта города Ош',
      mapFallbackDesc: 'г. Ош, ул. Курманжан Датка, 148 · ориентир — набережная Ак-Бууры.',
      studioMarkerTitle: 'Арт-студия «Боёк»',
      studioMarkerSubtitle: 'г. Ош, ул. Курманжан Датка, 148 · 09:30–20:00 UTC+6',
    },
    footer: {
      studioLine: 'Арт-терапевтическая студия «Боёк» · г. Ош, Кыргызстан',
      mapsTerms: 'Интерактивная карта работает на базе сервисов Google Maps Platform.',
      rights: '© 2026 Студия Боёк Ош. Все цены указаны в кыргызских сомах (KGS).',
    },
    instagramSection: {
      kicker: 'Официальный Instagram студии',
      title: 'Будни студии в Оше, анонсы встреч и атмосфера',
      subtitle:
        'Следите за живыми публикациями из нашей студии: актуальные расписания мини-групп по войлоку и глине, работы участников и объявления.',
      profileName: 'АРТ ТЕРАПИЯ ОШ',
      handle: '@art.therapy.osh',
      profileMeta: 'г. Ош, Кыргызстан · Студия арт-терапии',
      followBtn: 'Follow on Instagram',
      messageBtn: 'Send Message',
      embedTitle: 'АРТ ТЕРАПИЯ ОШ — официальная лента Instagram',
      embedFallbackNote:
        'Если в вашем браузере включена блокировка сторонних виджетов, откройте профиль напрямую:',
      openProfileLink: 'Открыть @art.therapy.osh в Instagram',
    },
    months: [
      'января',
      'февраля',
      'марта',
      'апреля',
      'мая',
      'июня',
      'июля',
      'августа',
      'сентября',
      'октября',
      'ноября',
      'декабря',
    ],
    weekdaysShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  },
  en: {
    brand: 'Boyok',
    nav: {
      studio: 'Studio',
      programs: 'Programs',
      instagram: 'Instagram',
      booking: 'Schedule',
      contact: 'Contact',
      cta: 'Book Session',
    },
    hero: {
      locationLine: 'Osh, Kyrgyzstan · Kurmanjan Datka St & Ak-Buura Riverside',
      headline: 'Steadiness and emotional clarity through color, clay, and quiet making',
      subcopy:
        'A dedicated art therapy studio in central Osh. Evidence-informed expressive sessions for stress recovery, tactile grounding, and family dialogue — offered in Kyrgyz, Russian, and English.',
      primaryCta: 'Schedule in Osh Time (UTC+6)',
      secondaryCta: 'Explore KGS Programs',
      imageAlt: 'Sunlit interior of Boyok art therapy studio in Osh, Kyrgyzstan',
      imageCaption: 'Kurmanjan Datka Street studio · Natural mountain daylight and oak worktables',
    },
    strip: {
      timeLabel: 'Osh Local Time',
      timeValuePrefix: 'UTC+6',
      priceLabel: 'Session Fees (KGS)',
      priceValue: '1,500 – 6,200 KGS',
      addressLabel: 'Studio Address',
      addressValue: '148 Kurmanjan Datka St, Osh',
      langLabel: 'Session Languages',
      langValue: 'Kyrgyz · Russian · English',
    },
    programsSection: {
      kicker: 'Programs & KGS Pricing',
      title: 'Therapeutic studio formats in Osh for adults, youth, and families',
      subtitle:
        'All sessions take place in person at our Osh studio. Mineral watercolors, raw stoneware clay, and southern Kyrgyz wool are included.',
      minutesSuffix: 'min',
      selectBtn: 'Select for Booking',
      selectedBtn: 'Selected',
    },
    therapistSection: {
      kicker: 'Studio Director',
      title: 'Family psychology grounded in southern Kyrgyzstan’s tactile craft heritage',
      name: 'Gulnura Asranbek kyzy',
      role: 'Family Psychologist & Certified Art Therapist (Osh)',
      bio: 'A graduate of Ala-Too University, Gulnura practices in Osh supporting families, youth, and adults through expressive watercolor, raw stoneware clay, and traditional merino felting.',
      credentials: [
        'Family psychology & certified art therapy practice in Osh',
        'Integrates mineral painting, clay grounding, and Kyrgyz wool craft',
        'Confidential, non-judgmental studio setting',
      ],
      portraitAlt: 'Studio Director Gulnura Asranbek kyzy inside the Osh studio',
      evidenceTitle: 'Voices from Osh Clients',
      metrics: [
        {value: '1,100+', label: 'guided sessions held in Osh'},
        {value: '4–6', label: 'max guests per small-group table'},
        {value: '75–120 min', label: 'unhurried session length'},
      ],
      testimonials: [
        {
          quote:
            'By the end of the school term I was completely depleted. Four sessions working with clay and mineral watercolor restored my sleep and calm focus.',
          author: 'Gulmira Ergeshova',
          context: 'Primary School Teacher, Osh (South-East District)',
        },
        {
          quote:
            'My teenage son and I booked a family studio session. Building a shared collage helped us communicate without pressure or lectures.',
          author: 'Nurbek Abdullaev',
          context: 'Structural Engineer, Osh (Ak-Tilek Neighborhood)',
        },
      ],
    },
    bookingSection: {
      kicker: 'Appointment Schedule · Osh Time (UTC+6)',
      title: 'Reserve a studio slot in Osh local time',
      subtitle:
        'All appointment windows operate strictly on Osh local time (UTC+6). Mondays are reserved for clay firing and wool preparation.',
      liveClockLabel: 'Current Osh Time (UTC+6):',
      stepProgram: '01. Select Program',
      stepDay: '02. Choose Date',
      stepTime: '03. Time Slot (UTC+6)',
      closedLabel: 'Closed',
      utcSuffix: 'UTC+6',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Aizada Kadyrova',
      phoneLabel: 'Phone Number (+996)',
      phonePlaceholder: '+996 555 12 34 56',
      notesLabel: 'Notes (Optional)',
      notesPlaceholder: 'Preferred language (KY/RU/EN) or accessibility notes...',
      totalLabel: 'Session Fee',
      submitBtn: 'Confirm Appointment',
      whatsappBookBtn: 'Send via WhatsApp (+996)',
      validationName: 'Please enter your name (at least 2 characters).',
      validationPhone: 'Please enter a valid Kyrgyzstan number (+996 XXX XX XX XX).',
      confirmedTitle: 'Appointment Request Confirmed',
      confirmedDesc:
        'Your Osh local time (UTC+6) slot is held. You can also send your booking summary directly to our Osh studio WhatsApp.',
      bookAnother: 'Book Another Session',
    },
    locationSection: {
      kicker: 'Osh Location & Editable Contact',
      title: 'Five minutes from Sulaiman-Too Sacred Mountain',
      subtitle:
        'Located on Kurmanjan Datka Street in central Osh, steps away from the Ak-Buura river embankment and Alisher Navoi Park.',
      addressTitle: 'Studio Address',
      addressText: '148 Kurmanjan Datka St (2nd Floor), Osh, Kyrgyzstan',
      hoursTitle: 'Studio Hours (UTC+6)',
      hoursText: 'Tuesday – Sunday: 09:30 – 20:00 (Osh Time, UTC+6)',
      phoneTitle: 'Kyrgyzstan Studio Phone',
      editPhoneBtn: 'Edit',
      savePhoneBtn: 'Save',
      cancelBtn: 'Cancel',
      resetPhoneBtn: 'Reset',
      phoneError: 'Enter a valid +996 Kyrgyzstan phone (e.g., +996 555 24 08 90).',
      phoneSavedHint: 'Phone updated — call and WhatsApp (+996) links synced.',
      whatsappBtn: 'Message on WhatsApp',
      whatsappSub: 'Direct chat with our Osh coordinator',
      landmarksLabel: 'Nearby Osh landmarks on map:',
      centerStudioBtn: 'Boyok Studio',
      placesLoading: 'Loading Osh landmarks...',
      placesError: 'Additional place pins are currently unavailable.',
      mapFallbackTitle: 'Osh City Map',
      mapFallbackDesc: '148 Kurmanjan Datka St, Osh · near Ak-Buura Riverside.',
      studioMarkerTitle: 'Boyok Art Therapy Studio',
      studioMarkerSubtitle: '148 Kurmanjan Datka St, Osh · 09:30–20:00 UTC+6',
    },
    footer: {
      studioLine: 'Boyok Art Therapy Studio · Osh, Kyrgyzstan',
      mapsTerms: 'Location map powered by Google Maps Platform.',
      rights: '© 2026 Boyok Studio Osh. All prices listed in Kyrgyz Som (KGS).',
    },
    instagramSection: {
      kicker: 'Official Studio Instagram',
      title: 'Studio life in Osh, weekly workshops, and announcements',
      subtitle:
        'Browse real updates straight from our Osh studio—including clay and felt table announcements, natural materials, and open UTC+6 slots.',
      profileName: 'АРТ ТЕРАПИЯ ОШ',
      handle: '@art.therapy.osh',
      profileMeta: 'Osh, Kyrgyzstan · Art Therapy Studio',
      followBtn: 'Follow on Instagram',
      messageBtn: 'Send Message',
      embedTitle: 'АРТ ТЕРАПИЯ ОШ — Official Instagram Feed',
      embedFallbackNote:
        'If your browser privacy settings restrict third-party embeds, open our profile directly:',
      openProfileLink: 'Open @art.therapy.osh on Instagram',
    },
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
};
