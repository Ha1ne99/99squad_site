// База новостей 99 SQUAD (редактируется через editor.html)
window.NEWS_DB = [
  {
    id: 4,
    featured: true,
    showOnHome: true,
    status: "published", // "published" | "planned"
    category: "studio",  // "studio" | "launcher" | "games"
    date: "01.12.2026",
    title: {
      ru: "Глобальное обновление сайта: Новости, FAQ и технические улучшения",
      ua: "Глобальне оновлення сайту: Новини, FAQ та технічні покращення",
      en: "Global Website Update: News Hub, FAQ & Technical Improvements",
      pl: "Globalna aktualizacja strony: Nowości, FAQ i ulepszenia techniczne",
      de: "Globales Website-Update: News, FAQ & technische Verbesserungen",
      ja: "公式サイト大型アップデート：ニュース機能・FAQ・技術改善"
    },
    summary: {
      ru: "Очередной крупный апдейт сайта 99 SQUAD: добавили полноценную систему новостей, раздел FAQ с решением частых вопросов и прокачали техническое состояние.",
      ua: "Черговий великий апдейт сайту 99 SQUAD: додали повноцінну систему новин, розділ FAQ із вирішенням частих питань і покращили технічний стан.",
      en: "Another major 99 SQUAD website update: launched a full news system, added an FAQ troubleshooting section, and upgraded technical stability.",
      pl: "Kolejna duża aktualizacja strony 99 SQUAD: dodaliśmy system nowości, sekcję FAQ z rozwiązaniami problemów oraz poprawiliśmy stan techniczny.",
      de: "Ein weiteres großes Update der 99 SQUAD Website: Neues News-System, FAQ-Bereich zur Problemlösung und technische Optimierungen.",
      ja: "99 SQUAD公式サイトの大型アップデートを実施。ニュース機能やよくある質問（FAQ）の追加に加え、内部の技術面と安定性を大幅に改善しました。"
    },
    content: {
      ru: "Мы выпустили ещё один глобальный апдейт официального сайта 99SQ Studio!\n\nЧто изменилось:\n• Добавили новости — появилась единая база новостей с отдельным разделом, фильтрами по категориям и выводом свежих постов прямо на главной странице.\n• Добавили решение вопросов (FAQ) — собрали ответы на самые частые вопросы про 99SQ Launcher, предупреждение Windows SmartScreen, проекты и вступление в сообщество.\n• Улучшили техническое состояние — оптимизировали рендеринг, исправили баг с инверсией цветов в тёмных темах браузеров и повысили общую стабильность работы сайта.",
      ua: "Ми випустили ще один глобальний апдейт офіційного сайту 99SQ Studio!\n\nЩо змінилося:\n• Додали новини — з'явилася єдина база новин з окремим розділом, фільтрами та виведенням свіжих постів прямо на головній сторінці.\n• Додали вирішення питань (FAQ) — зібрали відповіді на найчастіші питання щодо 99SQ Launcher, Windows SmartScreen, проєктів та приєднання до спільноти.\n• Покращили технічний стан — оптимізували рендеринг, виправили баг із кольорами в темних темах браузерів та підвищили стабільність сайту.",
      en: "We just rolled out another global update for the official 99SQ Studio website!\n\nWhat's new:\n• News System — launched a unified news database with a dedicated News tab, category filters, and latest posts displayed right on the home page.\n• FAQ & Troubleshooting — added answers to the most common questions about 99SQ Launcher, Windows SmartScreen warnings, free projects, and joining the team.\n• Technical Improvements — optimized performance, fixed color inversion bugs in browser forced-dark modes, and improved overall stability.",
      pl: "Wydaliśmy kolejną globalną aktualizację oficjalnej strony 99SQ Studio!\n\nCo nowego:\n• System nowości — osobna zakładka z filtrami kategorii oraz podgląd najnowszych wpisów na stronie głównej.\n• Rozwiązywanie problemów (FAQ) — odpowiedzi na najczęstsze pytania o 99SQ Launcher, SmartScreen i nasze projekty.\n• Ulepszenia techniczne — lepsza wydajność, poprawka błędów kolorów w trybach ciemnych przeglądarek i wyższa stabilność.",
      de: "Wir haben ein weiteres globales Update für die offizielle Website von 99SQ Studio veröffentlicht!\n\nNeuheiten:\n• News-System — eigene News-Seite mit Filtern sowie die neuesten Beiträge direkt auf der Startseite.\n• FAQ & Problemlösung — Antworten auf häufige Fragen zu 99SQ Launcher, Windows SmartScreen und Projekten.\n• Technische Verbesserungen — bessere Performance, Behebung von Farbfehlern im Browser-Dark-Mode und höhere Stabilität.",
      ja: "99SQ Studio公式サイトの新たな大型アップデートを公開しました！\n\n主な変更点：\n• ニュース機能の追加 — カテゴリ絞り込み対応のニュースページと、トップページでの最新記事表示を実装しました。\n• FAQ（問題解決）の追加 — 99SQ LauncherやWindows SmartScreenの警告、プロジェクトに関するよくある質問をまとめました。\n• 技術面の改善 — 描画パフォーマンスの最適化と、ブラウザの強制ダークモードによる配色バグを修正しました。"
    },
    buttons: [
      {
        label: {
          ru: "Открыть FAQ",
          ua: "Відкрити FAQ",
          en: "Open FAQ",
          pl: "Otwórz FAQ",
          de: "FAQ öffnen",
          ja: "FAQを見る"
        },
        url: "index.html#faq",
        style: "primary",
        disabled: false
      },
      {
        label: {
          ru: "Обсудить в Telegram ↗",
          ua: "Обговорити в Telegram ↗",
          en: "Discuss on Telegram ↗",
          pl: "Porozmawiaj na Telegramie ↗",
          de: "Auf Telegram diskutieren ↗",
          ja: "Telegramで話す ↗"
        },
        url: "https://t.me/deveddevedsquad",
        style: "ghost",
        disabled: false
      }
    ]
  },
  {
    id: 1,
    featured: false,
    showOnHome: true,
    status: "published",
    category: "studio",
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
      ru: "Обновили дизайн к зимнему сезону и добавили переключатель атмосферы: Зима, Сакура и Классика.",
      ua: "Оновили дизайн до зимового сезону та додали перемикач атмосфери: Зима, Сакура і Класика.",
      en: "Refreshed the design for the winter season and added an atmosphere switcher: Winter, Sakura, and Classic."
    },
    content: {
      ru: "К зимнему сезону и наступающему 2027 году сайт 99SQ Studio получил праздничное оформление.\n\n• Переключатель атмосферы прямо в шапке — Зима со снегом и гирляндами, Сакура с лепестками или строгая Классика.\n• Поддержка 6 языков интерфейса.\n\nНад сайтом и технической частью работал Ha1ne, над приложениями и рядом технических решений — R3take.",
      ua: "До зимового сезону та прийдешнього 2027 року сайт 99SQ Studio отримав святкове оформлення.\n\n• Перемикач атмосфери прямо в шапці — Зима, Сакура або Класика.\n• Підтримка 6 мов інтерфейсу.",
      en: "Ahead of the winter season and upcoming 2027, the 99SQ Studio website received a festive redesign.\n\n• Atmosphere switcher right in the header: Winter, Sakura petals, or clean Classic mode.\n• Full support for 6 languages."
    },
    buttons: [
      {
        label: { ru: "Наш Telegram ↗", ua: "Наш Telegram ↗", en: "Our Telegram ↗" },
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
    showOnHome: false,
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
