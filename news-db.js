// База новостей 99 SQUAD (редактируется через editor.html)
window.NEWS_DB = [
  {
    id: 1,
    featured: true,
    showOnHome: true,
    status: "published", // "published" | "planned"
    category: "studio",  // "studio" | "launcher" | "games"
    date: "01.12.2026",
    title: {
      ru: "Большое зимнее обновление сайта 99 SQUAD",
      ua: "Велике зимове оновлення сайту 99 SQUAD",
      en: "Major Winter Redesign of the 99 SQUAD Website",
      pl: "Wielka zimowa aktualizacja strony 99 SQUAD",
      de: "Großes Winter-Update der 99 SQUAD Website",
      ja: "99 SQUAD 公式サイト 大型ウィンターアップデート"
    },
    summary: {
      ru: "Добавили переключатель атмосферы (Зима, Сакура и Классика), раздел FAQ, базу новостей и отдельную вкладку девлогов.",
      ua: "Додали перемикач атмосфери (Зима, Сакура та Класика), розділ FAQ, базу новин і окрему вкладку девлогів.",
      en: "Added an atmosphere switcher (Winter, Sakura, Classic), FAQ section, news database, and a dedicated devlog tab."
    },
    content: {
      ru: "К зимнему сезону и наступающему 2027 году сайт 99SQ Studio получил масштабное обновление.\n\nЧто нового:\n• Переключатель атмосферы прямо в шапке — Зима, Сакура с лепестками или Классика без анимаций.\n• Отдельная база новостей и редактор постов с мультиязычностью.\n• Оптимизирована плавность работы и добавлен блок FAQ.",
      ua: "До зимового сезону та прийдешнього 2027 року сайт 99SQ Studio отримав масштабне оновлення.\n\nЩо нового:\n• Перемикач атмосфери прямо в шапці — Зима, Сакура або Класика.\n• Окрема база новин та редактор постів.\n• Оптимізовано плавність роботи й додано блок FAQ.",
      en: "Ahead of the winter season and upcoming 2027, the 99SQ Studio website received a major overhaul.\n\nHighlights:\n• Atmosphere switcher right in the header: Winter, Sakura petals, or clean Classic mode.\n• Dedicated news database with multilingual posts.\n• Better performance and a new FAQ section."
    },
    buttons: [
      {
        label: { ru: "Обсудить в Telegram ↗", ua: "Обговорити в Telegram ↗", en: "Discuss on Telegram ↗" },
        url: "https://t.me/deveddevedsquad",
        style: "primary",
        disabled: false
      }
    ]
  },
  {
    id: 2,
    featured: false,
    showOnHome: true,
    status: "published",
    category: "launcher",
    date: "30.11.2026",
    title: {
      ru: "99SQ Launcher — единый доступ к проектам студии",
      ua: "99SQ Launcher — єдиний доступ до проєктів студії",
      en: "99SQ Launcher — All Studio Projects in One Client"
    },
    summary: {
      ru: "Официальный лаунчер для Windows упрощает скачивание и запуск наших игр и программ без лишних шагов.",
      ua: "Офіційний лаунчер для Windows спрощує завантаження та запуск наших ігор і програм без зайвих кроків.",
      en: "Our official Windows launcher simplifies downloading and running 99 SQUAD games and tools."
    },
    content: {
      ru: "99SQ Launcher объединяет актуальные релизы сообщества в одном окне.\n\nСкачать актуальную версию для Windows (.exe) можно по кнопке ниже или в верхнем меню сайта.",
      ua: "99SQ Launcher об'єднує актуальні релізи спільноти в одному вікні.\n\nЗавантажити свіжу версію для Windows (.exe) можна за кнопкою нижче.",
      en: "99SQ Launcher brings our community releases together in one lightweight Windows desktop app."
    },
    buttons: [
      {
        label: { ru: "Скачать лаунчер ↗", ua: "Завантажити лаунчер ↗", en: "Download Launcher ↗" },
        url: "https://sites.google.com/view/99sq-www/скачать-лаунчер",
        style: "primary",
        disabled: false
      }
    ]
  },
  {
    id: 3,
    featured: false,
    showOnHome: true,
    status: "planned",
    category: "games",
    date: "Скоро • 2027",
    title: {
      ru: "Крупное обновление Tokyo Incident",
      ua: "Велике оновлення Tokyo Incident",
      en: "Major Tokyo Incident Update"
    },
    summary: {
      ru: "Готовим новый билд и материалы по Tokyo Incident. Следите за статусом разработки в соцсетях и лаунчере.",
      ua: "Готуємо новий білд та матеріали по Tokyo Incident. Слідкуйте за статусом розробки у соцмережах і лаунчері.",
      en: "Preparing a new build and content update for Tokyo Incident. Follow progress on our socials and launcher."
    },
    content: {
      ru: "Новость запланирована к выходу вместе со следующим патчем Tokyo Incident.\n\nКак только сборка будет готова, кнопка скачивания станет активной прямо в этой карточке и внутри 99SQ Launcher.",
      ua: "Новина запланована до виходу разом із наступним патчем Tokyo Incident.\n\nЩойно збірка буде готова, кнопка завантаження стане активною.",
      en: "This release is planned for the upcoming Tokyo Incident patch. Once ready, the download button below will unlock."
    },
    buttons: [
      {
        label: { ru: "Страница на itch.io ↗", ua: "Сторінка на itch.io ↗", en: "View on itch.io ↗" },
        url: "https://ha1ne99sq.itch.io/tokyo-incident",
        style: "ghost",
        disabled: false
      },
      {
        label: { ru: "Скачать обновление (Скоро)", ua: "Завантажити оновлення (Скоро)", en: "Download Update (Soon)" },
        url: "",
        style: "primary",
        disabled: true
      }
    ]
  }
];
