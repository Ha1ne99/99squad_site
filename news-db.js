// Единая база новостей 99 SQUAD (используется на index.html и news.html)
window.NEWS_DB = [
  {
    id: 9,
    featured: true,
    showOnHome: true,
    status: "published", // "published" | "planned"
    category: "studio", // "studio" | "launcher" | "games"
    date: "08.12.2026",
    author: "Ha1ne",
    title: {
      ru: "Масштабный апдейт 99 SQUAD: страницы Tokyo Incident и Launcher, поиск по новостям, статус-бар и секретный терминал",
      ua: "Масштабний апдейт 99 SQUAD: сторінки Tokyo Incident і Launcher, пошук по новинах, статус-бар і секретний термінал",
      en: "Massive 99 SQUAD Update: Tokyo Incident & Launcher Pages, News Search, Status Bar & Secret Terminal",
      pl: "Wielka aktualizacja 99 SQUAD: strony Tokyo Incident i Launcher, wyszukiwarka, pasek statusu i terminal",
      de: "Großes 99 SQUAD Update: Tokyo Incident & Launcher-Seiten, News-Suche, Statusleiste & Terminal",
      ja: "99 SQUAD 大規模アップデート：Tokyo Incident＆ランチャーページ、検索、ステータスバー、隠しターミナル実装"
    },
    summary: {
      ru: "Огромное обновление функционала: отдельные страницы для Tokyo Incident и 99SQ Launcher, редактор новостей, поиск и прямые ссылки, живой статус проектов, YouTube/Discord блок, кнопка «Наверх» и секретная консоль 99SQ Terminal.",
      ua: "Величезне оновлення функціоналу: окремі сторінки для Tokyo Incident і 99SQ Launcher, редактор новин, пошук і прямі посилання, живий статус проєктів, блок YouTube/Discord, кнопка «Вгору» та секретна консоль 99SQ Terminal.",
      en: "Huge feature drop: dedicated pages for Tokyo Incident & 99SQ Launcher, visual news editor, live news search & deep links, project status bar, YouTube/Discord community section, back-to-top button, and the hidden 99SQ Terminal.",
      pl: "Ogromna aktualizacja: osobne strony dla Tokyo Incident i 99SQ Launcher, edytor nowości, wyszukiwarka i bezpośrednie linki, pasek statusu, sekcja YouTube/Discord oraz ukryty terminal 99SQ.",
      de: "Großes Feature-Update: eigene Seiten für Tokyo Incident & 99SQ Launcher, News-Editor, Live-Suche & Direktlinks, Statusleiste, YouTube/Discord-Bereich und das geheime 99SQ Terminal.",
      ja: "大幅機能追加：Tokyo Incident＆99SQ Launcher専用ページ、ニュースエディタ、検索＆直リンク、ステータスバー、YouTube/Discord欄、トップへ戻るボタン、隠し99SQターミナルを実装しました。"
    },
    content: {
      ru: "Мы выпустили большое функциональное обновление сайта 99 SQUAD — вот подробный список всех нововведений:\n\n1. Новые страницы проектов\n• Tokyo Incident (tokyo-incident.html) — отдельная страница игры в тёмно-неоновом стиле с описанием сюжета, планом разработки до полного релиза (зима 2027–2028) и ссылками на itch.io, лаунчер и YouTube.\n• 99SQ Launcher (launcher.html) — страница клиента для Windows со списком включённых проектов, системными требованиями, историей обновлений (Changelog) и блоком проверки SHA-256 с кнопкой копирования.\n\n2. Удобный поиск и управление новостями\n• Поиск и прямые ссылки (news.html) — добавлена строка поиска по заголовкам, тексту, автору и дате, а также прямые ссылки вида news.html#post-9 и кнопка «Скопировать ссылку» прямо внутри модального окна статьи.\n• Визуальный редактор (editor.html) — отдельная страница для удобного создания новостей на всех 6 языках с живым предпросмотром на сайте и генерацией готового кода для news-db.js.\n\n3. Главная страница и комьюнити\n• Живой статус проектов — сразу под главным экраном появилась полоска с актуальными статусами (99SQ Launcher: Доступен, ChudoOS: 90%, Tokyo Incident: В разработке, Squadovka: Закрыто до лета 2027).\n• Обновлённая «Команда» — добавлены теги стека (Web, Android, GameDev, UI/UX, SysAdmin) на карточке Ha1ne и новая карточка-приглашение «Ищем участников» с переходом к заявке через Google Форму.\n• Блок «Сообщество» — отдельные карточки для YouTube-канала @Ha1ne99 и Discord/Telegram сообщества.\n\n4. Мобильный комфорт и пасхалка\n• Мобильная адаптация — улучшена вёрстка для телефонов (включая свайпаемую карусель скриншотов на странице ChudoOS) без изменения ПК-версии.\n• Кнопка «Наверх» (↑) — появляется при прокрутке на длинных страницах.\n• Секретный 99SQ Terminal — нажмите 5 раз на логотип «99SQ» в шапке или клавишу ~ / `, чтобы открыть встроенную консоль с командами (help, projects, team, roadmap, theme, open).",
      ua: "Ми випустили велике функціональне оновлення сайту 99 SQUAD — ось детальний список усіх нововведень:\n\n1. Нові сторінки проєктів\n• Tokyo Incident (tokyo-incident.html) — окрема сторінка гри в темно-неоновому стилі з описом сюжету, планом до повного релізу (зима 2027–2028) та посиланнями на itch.io, лаунчер і YouTube.\n• 99SQ Launcher (launcher.html) — сторінка клієнта для Windows зі списком проєктів, системними вимогами, історією оновлень (Changelog) і блоком перевірки SHA-256 з кнопкою копіювання.\n\n2. Пошук і робота з новинами\n• Пошук і прямі посилання (news.html) — додано рядок пошуку за заголовками, текстом, автором і датою, а також прямі посилання формату news.html#post-9 і кнопку «Скопіювати посилання» всередині статті.\n• Візуальний редактор (editor.html) — сторінка для зручного створення новин на 6 мовах із живим попереднім переглядом і генерацією коду для news-db.js.\n\n3. Головна сторінка та спільнота\n• Живий статус проєктів — смужка під Hero з актуальним станом усіх напрямків (99SQ Launcher, ChudoOS, Tokyo Incident, Squadovka).\n• Оновлена «Команда» — теги навичок у Ha1ne та картка «Шукаємо учасників» із кнопкою подачі заявки через Google Форму.\n• Блок «Спільнота» — картки YouTube-каналу @Ha1ne99 та Discord/Telegram спільноти.\n\n4. Зручність і великодка\n• Поліпшена мобільна версія (зокрема свайп-карусель скріншотів ChudoOS), кнопка «Вгору» (↑) та секретний 99SQ Terminal по 5 кліках на логотип «99SQ» або клавіші ~ / `.",
      en: "We just rolled out a major feature update across the 99 SQUAD website—here is the full breakdown of everything new:\n\n1. New Dedicated Project Pages\n• Tokyo Incident (tokyo-incident.html) — atmospheric dark-neon game page with story overview, full-release plan (Winter 2027–2028), and links to itch.io, 99SQ Launcher, and YouTube.\n• 99SQ Launcher (launcher.html) — Windows client hub featuring included projects, system requirements, release Changelog, and a SHA-256 verification card with one-click copy.\n\n2. News Search, Deep Links & Editor\n• Live Search & Deep Links (news.html) — instant search by title, body, author, or date, plus direct URLs like news.html#post-9 and a 'Copy link' button inside every article modal.\n• Visual News Editor (editor.html) — built-in multi-language post builder with live card preview and one-click JSON/JS export for news-db.js.\n\n3. Home Page & Community Upgrades\n• Project Status Strip — quick status pills right below Hero (99SQ Launcher: Online, ChudoOS: 90%, Tokyo Incident: In Development, Squadovka: Closed until Summer 2027).\n• Expanded Team Section — added Ha1ne's tech stack tags (Web, Android, GameDev, UI/UX, SysAdmin) alongside a new 'Open Positions' recruitment card linked to Google Forms.\n• Community Hub — dedicated cards for the @Ha1ne99 YouTube channel and our Discord/Telegram community.\n\n4. Mobile Polish, Back-to-Top & Easter Egg\n• Enhanced mobile layouts (including a swipeable screenshot carousel on ChudoOS) while keeping the desktop layout untouched.\n• Floating Back-to-Top button (↑) on scroll.\n• Secret 99SQ Terminal — click the '99SQ' logo 5 times or press ~ / ` to open the interactive terminal (help, projects, team, roadmap, theme, open).",
      pl: "Wydaliśmy dużą aktualizację strony 99 SQUAD:\n\n• Nowe podstrony projektów: tokyo-incident.html (z opisem i planem na zimę 2027–2028) oraz launcher.html (wymagania, changelog, SHA-256).\n• Wyszukiwarka na news.html, bezpośrednie linki (#post-9), przycisk kopiowania linku oraz wizualny edytor editor.html.\n• Pasek statusu projektów na stronie głównej, tagi technologii u Ha1ne, karta rekrutacji i sekcja YouTube / Discord.\n• Ulepszona wersja mobilna, przycisk powrotu na górę (↑) oraz ukryty 99SQ Terminal (5 kliknięć w logo 99SQ lub klawisz ~).",
      de: "Großes Funktions-Update für die 99 SQUAD Website:\n\n• Neue Projektseiten: tokyo-incident.html (Story, Release-Plan Winter 2027–2028) und launcher.html (Systemanforderungen, Changelog, SHA-256).\n• News-Suche, Direktlinks (#post-9), Kopier-Button sowie der visuelle Editor editor.html.\n• Projekt-Statusleiste auf der Startseite, Tech-Tags bei Ha1ne, Recruiting-Karte und YouTube/Discord-Sektion.\n• Verbessertes Mobile-Layout, Nach-oben-Button (↑) und das versteckte 99SQ Terminal (5x auf das 99SQ-Logo klicken oder ~ drücken).",
      ja: "99 SQUAD公式サイトの大型機能アップデートを公開しました：\n\n• 専用ページ追加：tokyo-incident.html（ゲーム紹介・開発計画）と launcher.html（動作要件・更新履歴・SHA-256確認）。\n• ニュース機能強化：リアルタイム検索、直リンク（#post-9）、リンクコピーボタン、および6言語対応ニュースエディタ（editor.html）を追加。\n• トップページ拡充：プロジェクトステータスバー、Ha1neの技術タグ、メンバー募集カード、YouTube/Discordセクションを導入。\n• モバイル最適化、トップへ戻るボタン（↑）、隠し機能「99SQ Terminal」（ロゴ5回クリックまたは ` / ~ キー）を実装。"
    },
    highlights: {
      ru: [
        "Новые страницы tokyo-incident.html, launcher.html (с SHA-256 и чейнджлогом) и editor.html",
        "Поиск по новостям, прямые ссылки (#post-9) и кнопка «Скопировать ссылку»",
        "Живой статус проектов, набор в команду, блок YouTube/Discord, кнопка «Наверх» и 99SQ Terminal"
      ],
      ua: [
        "Нові сторінки tokyo-incident.html, launcher.html (із SHA-256 та чейнджлогом) і editor.html",
        "Пошук по новинах, прямі посилання (#post-9) і кнопка «Скопіювати посилання»",
        "Живий статус проєктів, набір у команду, блок YouTube/Discord, кнопка «Вгору» та 99SQ Terminal"
      ],
      en: [
        "New pages: tokyo-incident.html, launcher.html (with SHA-256 & changelog) & editor.html",
        "Live news search, deep links (#post-9) & article link copy button",
        "Project status strip, Team recruitment card, YouTube/Discord hub, back-to-top & 99SQ Terminal"
      ],
      pl: [
        "Nowe strony: tokyo-incident.html, launcher.html (SHA-256, changelog) i editor.html",
        "Wyszukiwarka nowości, linki (#post-9) i przycisk kopiowania",
        "Pasek statusu, rekrutacja do zespołu, sekcja YouTube/Discord, przycisk w górę i 99SQ Terminal"
      ],
      de: [
        "Neue Seiten: tokyo-incident.html, launcher.html (SHA-256 & Changelog) und editor.html",
        "Live-News-Suche, Direktlinks (#post-9) und Link-Kopieren-Button",
        "Statusleiste, Recruiting-Karte, YouTube/Discord-Bereich, Nach-oben-Button & 99SQ Terminal"
      ],
      ja: [
        "tokyo-incident.html・launcher.html（SHA-256＆更新履歴）・editor.html を追加",
        "ニュース検索、直リンク（#post-9）、リンクコピー機能を搭載",
        "ステータスバー、メンバー募集、YouTube/Discord枠、トップへ戻るボタン＆99SQ Terminal"
      ]
    },
    buttons: [
      {
        label: {
          ru: "99SQ Launcher →",
          ua: "99SQ Launcher →",
          en: "99SQ Launcher →",
          pl: "99SQ Launcher →",
          de: "99SQ Launcher →",
          ja: "99SQ Launcher →"
        },
        url: "launcher.html",
        style: "primary",
        disabled: false
      },
      {
        label: {
          ru: "Tokyo Incident →",
          ua: "Tokyo Incident →",
          en: "Tokyo Incident →",
          pl: "Tokyo Incident →",
          de: "Tokyo Incident →",
          ja: "Tokyo Incident →"
        },
        url: "tokyo-incident.html",
        style: "ghost",
        disabled: false
      }
    ]
  },
  {
    id: 8,
    featured: false,
    showOnHome: true,
    status: "published", // "published" | "planned"
    category: "studio", // "studio" | "launcher" | "games"
    date: "08.12.2026",
    author: "Ha1ne",
    title: {
      ru: "Свежее обновление: новая витрина ChudoOS с 3 темами, горизонтальный Roadmap и автодеплой",
      ua: "Свіже оновлення: нова вітрина ChudoOS із 3 темами, горизонтальний Roadmap та автодеплой",
      en: "Latest Update: New ChudoOS Showcase with 3 Themes, Horizontal Roadmap & CI Deploy",
      pl: "Najnowsza aktualizacja: nowa strona ChudoOS z 3 motywami, pozioma Roadmapa i CI",
      de: "Neuestes Update: Neue ChudoOS-Showcase-Seite mit 3 Themes, horizontaler Roadmap & CI",
      ja: "最新アップデート：3テーマ対応ChudoOSショーケース、横型ロードマップ＆自動デプロイ"
    },
    summary: {
      ru: "Обновили страницу ChudoOS (Белая, Чёрная и серая Стеклянная темы со сменой скриншотов), перерисовали Roadmap в горизонтальную шкалу и настроили деплой на GitHub Pages.",
      ua: "Оновили сторінку ChudoOS (Біла, Чорна та сіра Скляна теми зі зміною скріншотів), перемалювали Roadmap у горизонтальну шкалу й налаштували деплой на GitHub Pages.",
      en: "Redesigned the ChudoOS page (Light, Dark & gray Glass themes with dynamic screenshots), rebuilt the Roadmap into a horizontal timeline, and configured GitHub Pages Actions deploy.",
      pl: "Odświeżyliśmy stronę ChudoOS (motywy Jasny, Ciemny i szare Szkło ze zrzutami), przebudowaliśmy Roadmapę w oś czasu oraz włączyliśmy deploy przez GitHub Actions.",
      de: "Wir haben die ChudoOS-Seite neu gestaltet (Hell, Dunkel & graues Glas mit passenden Screenshots), die Roadmap als horizontale Timeline gebaut und GitHub Actions Deploy eingerichtet.",
      ja: "ChudoOSページ（ライト・ダーク・グレーガラスの3テーマ＆スクリーンショット切替）、横型タイムラインのロードマップ、GitHub Actions自動デプロイを導入しました。"
    },
    content: {
      ru: "Выкатили очередную порцию свежих улучшений для сайта 99 SQUAD!\n\nЧто нового:\n• Новая страница ChudoOS — полностью переработанный современный стиль, переключение 6 языков и 3 темы оформления (Белая, Чёрная и серая Стеклянная). При смене темы меняется не только дизайн страницы, но и скриншоты в галерее из папки chudoos/.\n• Современный Roadmap — дорожная карта на главной теперь выполнена в виде горизонтальной шкалы времени с узлами вверх и вниз для каждого сезона (Зима 2026–2027, Лето 2027, Зима 2027–2028) и адаптацией под смартфоны.\n• Стабильная публикация — настроили раздельный пайплайн сборки и деплоя через GitHub Actions для быстрого обновления сайта.",
      ua: "Випустили чергову порцію свіжих покращень для сайту 99 SQUAD!\n\nЩо нового:\n• Нова сторінка ChudoOS — повністю оновлений сучасний стиль, перемикання 6 мов і 3 теми оформлення (Біла, Чорна та сіра Скляна). При зміні теми змінюється не лише дизайн сторінки, а й скріншоти в галереї з папки chudoos/.\n• Сучасний Roadmap — дорожня карта на головній тепер виконана у вигляді горизонтальної шкали часу з вузлами вгору та вниз для кожного сезону (Зима 2026–2027, Літо 2027, Зима 2027–2028) і адаптацією під смартфони.\n• Стабільна публікація — налаштували роздільний пайплайн збірки та деплою через GitHub Actions для швидкого оновлення сайту.",
      en: "We just shipped another batch of fresh improvements for the 99 SQUAD website!\n\nWhat's new:\n• Redesigned ChudoOS Page — brand-new modern layout, 6-language switcher, and 3 appearance modes (Light, Dark, and neutral gray Glass). Switching the theme updates both the page UI and the screenshot gallery from the chudoos/ folder.\n• Modern Horizontal Roadmap — rebuilt the Roadmap section as an alternating horizontal timeline with connected nodes above and below the bar for each milestone (Winter 2026–2027, Summer 2027, Winter 2027–2028), plus responsive mobile view.\n• Reliable Deployment — configured a split build-and-deploy GitHub Actions workflow for fast GitHub Pages updates.",
      pl: "Wydaliśmy kolejną porcję nowości na stronie 99 SQUAD!\n\nCo nowego:\n• Nowa strona ChudoOS — nowoczesny styl, 6 języków oraz 3 motywy (Jasny, Ciemny i szare Szkło) ze dynamicznymi zrzutami ekranu z folderu chudoos/.\n• Nowoczesna Roadmapa — pozioma oś czasu z naprzemiennymi punktami dla sezonów 2026–2028.\n• Stabilny deploy przez GitHub Actions.",
      de: "Wir haben weitere Updates für die 99 SQUAD Website veröffentlicht!\n\nNeuheiten:\n• Neue ChudoOS-Seite — modernes Design, 6 Sprachen und 3 Themes (Hell, Dunkel und graues Glas) inklusive passender Screenshots aus chudoos/.\n• Moderne Roadmap — horizontale Timeline mit wechselnden Knotenpunkten für 2026–2028.\n• Zuverlässiges Deployment über GitHub Actions.",
      ja: "99 SQUAD 公式サイトの最新アップデートを公開しました！\n\n主な変更点：\n• ChudoOSページ刷新 — 6言語対応と3つのテーマ（ライト・ダーク・グレーガラス）を搭載し、テーマに応じて chudoos/ 内のスクリーンショットも切り替わります。\n• 横型ロードマップ — 2026〜2028年の各マイルストーンを上下交互のタイムライン形式でデザインしました。\n• GitHub Actions による安定した自動デプロイを構築。"
    },
    highlights: {
      ru: [
        "Витрина ChudoOS: Белая, Чёрная и серая Стеклянная темы со сменой скриншотов",
        "Современный горизонтальный Roadmap с узлами вверх/вниз",
        "Настроенный автодеплой сайта через GitHub Actions"
      ],
      ua: [
        "Вітрина ChudoOS: Біла, Чорна та сіра Скляна теми зі зміною скріншотів",
        "Сучасний горизонтальний Roadmap із вузлами вгору/вниз",
        "Налаштований автодеплой сайту через GitHub Actions"
      ],
      en: [
        "ChudoOS showcase: Light, Dark & gray Glass themes with dynamic screenshots",
        "Modern alternating horizontal Roadmap timeline",
        "Configured GitHub Actions build & deploy pipeline"
      ],
      pl: [
        "Wizytówka ChudoOS: motywy Jasny, Ciemny i szare Szkło ze zrzutami ekranu",
        "Nowoczesna pozioma Roadmapa z naprzemiennymi punktami",
        "Skonfigurowany pipeline wdrożeń GitHub Actions"
      ],
      de: [
        "ChudoOS-Showcase: Hell, Dunkel & graues Glas mit dynamischen Screenshots",
        "Moderne horizontale Roadmap-Timeline",
        "Eingerichtete GitHub-Actions-Pipeline für Pages"
      ],
      ja: [
        "ChudoOSショーケース：ライト・ダーク・グレーガラスの3テーマ＆スクリーンショット切替",
        "上下交互ノードのモダンな横型ロードマップ",
        "GitHub Actions によるビルド＆デプロイ構成"
      ]
    },
    buttons: [
      {
        label: {
          ru: "Открыть ChudoOS →",
          ua: "Відкрити ChudoOS →",
          en: "Open ChudoOS →",
          pl: "Otwórz ChudoOS →",
          de: "ChudoOS öffnen →",
          ja: "ChudoOSを見る →"
        },
        url: "chudoos.html",
        style: "primary",
        disabled: false
      },
      {
        label: {
          ru: "Смотреть Roadmap",
          ua: "Дивитись Roadmap",
          en: "View Roadmap",
          pl: "Zobacz Roadmapę",
          de: "Roadmap ansehen",
          ja: "ロードマップを見る"
        },
        url: "index.html#roadmap",
        style: "ghost",
        disabled: false
      }
    ]
  },
  {
    id: 7,
    featured: false,
    showOnHome: true,
    status: "published", // "published" | "planned"
    category: "studio", // "studio" | "launcher" | "games"
    date: "07.12.2026",
    author: "Ha1ne",
    title: {
      ru: "Обновление сайта 99 SQUAD: Команда, Дорожная карта, страница ChudoOS и единые темы",
      ua: "Оновлення сайту 99 SQUAD: Команда, Дорожня карта, сторінка ChudoOS та єдині теми",
      en: "99 SQUAD Website Update: Team, Roadmap, ChudoOS Page & Unified Themes",
      pl: "Aktualizacja strony 99 SQUAD: Zespół, Roadmapa, strona ChudoOS i spójne motywy",
      de: "99 SQUAD Website-Update: Team, Roadmap, ChudoOS-Seite & einheitliche Themes",
      ja: "99 SQUAD 公式サイト更新：チーム・ロードマップ・ChudoOS専用ページ・統一テーマ"
    },
    summary: {
      ru: "Крупный апдейт сайта: добавили разделы «Команда» и «Дорожная карта», страницу ChudoOS, единую базу новостей и тем на всех страницах, а также блок под Google Формы.",
      ua: "Великий апдейт сайту: додали розділи «Команда» і «Дорожня карта», сторінку ChudoOS, єдину базу новин та тем на всіх сторінках, а також блок під Google Форми.",
      en: "Major site update: added Team & Roadmap sections, a dedicated ChudoOS page, synced news & 3 themes across every page, plus a Google Forms feedback block.",
      pl: "Duża aktualizacja strony: dodaliśmy sekcje Zespół i Roadmapa, stronę ChudoOS, wspólną bazę nowości i motywów oraz blok pod Formularze Google.",
      de: "Großes Website-Update: Team- & Roadmap-Bereiche, eigene ChudoOS-Seite, einheitliche News & 3 Themes auf allen Seiten sowie ein Google-Forms-Bereich.",
      ja: "サイト大型更新：チーム・ロードマップ欄、ChudoOSページ、全ページ統一のニュースDB＆テーマ、Googleフォーム連携枠を追加しました。"
    },
    content: {
      ru: "Мы выпустили новое обновление официального сайта 99 SQUAD!\n\nЧто изменилось:\n• Проекты и отдельная страница ChudoOS — проекты теперь могут открываться как на внешних сайтах (например, Tokyo Incident на itch.io), так и на внутренних страницах репозитория (ChudoOS).\n• Статус Squadovka — в разделе проектов указано, что Сквадовка временно закрыта из-за проблем в защите и конфиденциальности мессенджера.\n• Раздел «Команда» — добавлен профиль участника Ha1ne (разработчик и тех. администратор).\n• Дорожная карта (Roadmap) — планы на эту зиму (ChudoOS до идеала), лето 2027 (возвращение Squadovka) и следующую зиму (полноценный релиз Tokyo Incident).\n• Единая база новостей и тем — главная, новости и страница ChudoOS теперь используют общую базу news-db.js и 3 атмосферы (Зима, Сакура, Классика).\n• Технические улучшения — добавлены иконка сайта (Favicon), OpenGraph-теги для красивых превью в соцсетях и секция обратной связи под Google Форму.",
      ua: "Ми випустили нове оновлення офіційного сайту 99 SQUAD!\n\nЩо змінилося:\n• Проєкти та окрема сторінка ChudoOS — проєкти тепер відкриваються як на зовнішніх сайтах (Tokyo Incident на itch.io), так і на внутрішніх сторінках репозиторію (ChudoOS).\n• Статус Squadovka — у розділі проєктів зазначено, що Сквадовка тимчасово закрита через проблеми із захистом і конфіденційністю месенджера.\n• Розділ «Команда» — додано профіль Ha1ne (розробник і тех. адміністратор).\n• Дорожня карта — плани на цю зиму (ChudoOS до ідеалу), літо 2027 (повернення Squadovka) та наступну зиму (повний реліз Tokyo Incident).\n• Єдина база новин і тем — усі сторінки тепер використовують спільну базу news-db.js та 3 атмосфери (Зима, Сакура, Класика).\n• Технічні покращення — додали Favicon, OpenGraph-теги для прев'ю в соцмережах і блок зворотного зв'язку для Google Форми.",
      en: "We just shipped a new update for the official 99 SQUAD website!\n\nWhat's new:\n• Projects & ChudoOS Page — project cards now link either to external websites (Tokyo Incident on itch.io) or to dedicated local pages in the repository (ChudoOS).\n• Squadovka Status — updated the projects section to explain that Squadovka is temporarily closed due to messenger security and privacy issues.\n• Team Section — added the studio roster starting with Ha1ne (Developer & Tech Administrator).\n• Roadmap — added seasonal milestones: perfecting ChudoOS this winter, Squadovka relaunch in Summer 2027, and full Tokyo Incident release next winter.\n• Unified News & Themes — all pages now share news-db.js and the 3 atmospheres (Winter, Sakura, Classic).\n• Polish — added a 99SQ Favicon, OpenGraph social previews, and a Google Forms feedback section.",
      pl: "Wydaliśmy nową aktualizację strony 99 SQUAD!\n\nCo nowego:\n• Projekty i strona ChudoOS — karty projektów otwierają teraz strony zewnętrzne lub lokalne podstrony w repozytorium.\n• Status Squadovka — informacja o tymczasowym zamknięciu z powodu problemów z bezpieczeństwem i prywatnością.\n• Sekcja Zespół (Ha1ne) oraz Roadmapa na lata 2026–2028.\n• Wspólna baza nowości news-db.js, 3 motywy na wszystkich stronach, Favicon, OpenGraph i sekcja pod Formularze Google.",
      de: "Wir haben ein neues Update für die 99 SQUAD Website veröffentlicht!\n\nNeuheiten:\n• Projekte & ChudoOS-Seite — Projekte verlinken jetzt auf externe Seiten oder eigene Repository-Seiten.\n• Squadovka-Status — Hinweis auf die vorübergehende Schließung aus Sicherheits- und Datenschutzgründen.\n• Team-Bereich (Ha1ne) & Roadmap für 2026–2028.\n• Einheitliche News-Datenbank news-db.js, 3 Themes auf allen Seiten, Favicon, OpenGraph und Google-Forms-Bereich.",
      ja: "99 SQUAD 公式サイトの最新アップデートを公開しました！\n\n主な変更点：\n• プロジェクト欄＆ChudoOSページ — 外部サイトだけでなくリポジトリ内の専用ページへも移動できるようになりました。\n• Squadovkaの案内 — セキュリティとプライバシー上の問題により一時閉鎖中である旨を明記しました。\n• チーム欄（Ha1ne）＆2026〜2028年のロードマップを追加。\n• 全ページでニュースDBと3つのテーマを統一し、Favicon・OpenGraph・Googleフォーム連携枠を追加しました。"
    },
    highlights: {
      ru: [
        "Разделы «Команда» (Ha1ne) и «Дорожная карта» на 2026–2028 гг.",
        "Отдельная страница ChudoOS и переходы на внешние/локальные проекты",
        "Единая база новостей, 3 темы на всех страницах, Favicon, OpenGraph и блок под Google Формы"
      ],
      ua: [
        "Розділи «Команда» (Ha1ne) та «Дорожня карта» на 2026–2028 рр.",
        "Окрема сторінка ChudoOS і переходи на зовнішні/локальні проєкти",
        "Єдина база новин, 3 теми на всіх сторінках, Favicon, OpenGraph та блок під Google Форми"
      ],
      en: [
        "New Team (Ha1ne) and 2026–2028 Roadmap sections",
        "Dedicated ChudoOS page with external & local project routing",
        "Unified news DB & 3 themes across all pages, Favicon, OpenGraph & Google Forms block"
      ],
      pl: [
        "Nowe sekcje Zespół (Ha1ne) i Roadmapa 2026–2028",
        "Osobna strona ChudoOS oraz linki zewnętrzne i lokalne",
        "Wspólna baza nowości, 3 motywy, Favicon, OpenGraph i blok Formularzy Google"
      ],
      de: [
        "Neue Bereiche Team (Ha1ne) und Roadmap 2026–2028",
        "Eigene ChudoOS-Seite mit externen & lokalen Projektlinks",
        "Einheitliche News-DB, 3 Themes, Favicon, OpenGraph & Google-Forms-Bereich"
      ],
      ja: [
        "チーム（Ha1ne）と2026〜2028年ロードマップを追加",
        "ChudoOS専用ページおよび外部・内部ページリンク対応",
        "統一ニュースDB、3テーマ、Favicon、OpenGraph、Googleフォーム連携枠"
      ]
    },
    buttons: [
      {
        label: {
          ru: "Смотреть Roadmap",
          ua: "Дивитись Roadmap",
          en: "View Roadmap",
          pl: "Zobacz Roadmapę",
          de: "Roadmap ansehen",
          ja: "ロードマップを見る"
        },
        url: "index.html#roadmap",
        style: "primary",
        disabled: false
      },
      {
        label: {
          ru: "Страница ChudoOS →",
          ua: "Сторінка ChudoOS →",
          en: "Open ChudoOS →",
          pl: "Strona ChudoOS →",
          de: "ChudoOS öffnen →",
          ja: "ChudoOSを見る →"
        },
        url: "chudoos.html",
        style: "ghost",
        disabled: false
      }
    ]
  },
  {
    id: 5,
    featured: false,
    showOnHome: true,
    status: "published", // "published" | "planned"
    category: "launcher", // "studio" | "launcher" | "games"
    date: "06.12.2026",
    author: "Ha1ne",
    title: {
      ru: "В разработке: ChudoOS — лаунчер интерфейса и функций iOS для Android",
      ua: "У розробці: ChudoOS — лаунчер інтерфейсу та функцій iOS для Android",
      en: "In Development: ChudoOS — iOS Interface & Features Launcher for Android",
      pl: "W trakcie prac: ChudoOS — launcher interfejsu i funkcji iOS dla Androida",
      de: "In Entwicklung: ChudoOS — iOS-Oberflächen- & Funktions-Launcher für Android",
      ja: "開発中：ChudoOS — Android向けiOSインターフェース＆機能ランチャー"
    },
    summary: {
      ru: "Мы активно разрабатываем новый проект ChudoOS — лаунчер для Android, переносящий интерфейс и отдельные функции iOS. Готовность уже 90%.",
      ua: "Ми активно розробляємо новий проєкт ChudoOS — лаунчер для Android, який переносить інтерфейс і окремі функції iOS. Готовність уже 90%.",
      en: "We are actively developing ChudoOS — an Android launcher bringing the iOS interface and selected iOS features to Android. Already 90% complete.",
      pl: "Aktywnie rozwijamy ChudoOS — launcher na Androida przenoszący interfejs i wybrane funkcje iOS. Gotowość wynosi już 90%.",
      de: "Wir entwickeln aktiv ChudoOS — einen Android-Launcher im iOS-Design mit ausgewählten Funktionen. Bereits zu 90 % fertig.",
      ja: "iOSのインターフェースと機能をAndroidで再現する新プロジェクト「ChudoOS」を開発中。完成度は90%に到達しています。"
    },
    content: {
      ru: "Мы активно разрабатываем новый проект ChudoOS — лаунчер для Android, переносящий интерфейс и отдельные функции iOS. Работа уже на финальном этапе: интерфейс и часть запланированных функций реализованы на 90%, а этой зимой мы доведём проект до идеала.",
      ua: "Ми активно розробляємо новий проєкт ChudoOS — лаунчер для Android, який переносить інтерфейс і окремі функції iOS. Робота вже на фінальному етапі: інтерфейс та частина запланованих функцій реалізовані на 90%, а цієї зими ми доведемо проєкт до ідеалу.",
      en: "We are actively developing ChudoOS — a launcher for Android that brings the iOS interface and selected features to Android devices. Development is in its final stretch at 90%, and we plan to polish it to perfection this winter.",
      pl: "Aktywnie rozwijamy ChudoOS — launcher na Androida przenoszący styl oraz wybrane funkcje iOS. Prace są już w 90% ukończone, a tej zimy dopracujemy projekt do perfekcji.",
      de: "Wir arbeiten aktiv an ChudoOS — einem Launcher für Android mit iOS-Oberfläche und ausgewählten Funktionen. 90 % sind bereits fertiggestellt und werden diesen Winter perfektioniert.",
      ja: "Android向けのiOS風ランチャー「ChudoOS」を開発中です。現在90%が完成しており、今冬中に完成度を高める予定です。"
    },
    highlights: {
      ru: [
        "Интерфейс и ряд ключевых функций уже готовы на 90%",
        "Перенос стиля и некоторых возможностей iOS на Android",
        "Доведение до идеала запланировано на эту зиму"
      ],
      ua: [
        "Інтерфейс та низка функцій уже готові на 90%",
        "Перенесення стилю й окремих можливостей iOS на Android",
        "Доведення до ідеалу заплановано на цю зиму"
      ],
      en: [
        "Interface and selected features are already 90% complete",
        "Brings the iOS interface and selected features to Android",
        "Final polish scheduled for this winter"
      ],
      pl: [
        "Interfejs i wybrane funkcje są już gotowe w 90%",
        "Styl oraz wybrane możliwości iOS na Androidzie",
        "Finalne dopracowanie zaplanowano na tę zimę"
      ],
      de: [
        "Oberfläche und ausgewählte Funktionen sind bereits zu 90 % fertig",
        "iOS-Look und ausgewählte Funktionen für Android",
        "Feinschliff bis zur Perfektion für diesen Winter geplant"
      ],
      ja: [
        "インターフェースと一部機能はすでに90%完成",
        "iOSの見た目と一部機能をAndroidへ実装",
        "今冬中の完成・ブラッシュアップを予定"
      ]
    },
    buttons: [
      {
        label: {
          ru: "Страница ChudoOS →",
          ua: "Сторінка ChudoOS →",
          en: "Open ChudoOS Page →",
          pl: "Strona ChudoOS →",
          de: "ChudoOS-Seite öffnen →",
          ja: "ChudoOSページへ →"
        },
        url: "chudoos.html",
        style: "primary",
        disabled: false
      },
      {
        label: {
          ru: "Следить в Telegram ↗",
          ua: "Стежити в Telegram ↗",
          en: "Follow on Telegram ↗",
          pl: "Śledź na Telegramie ↗",
          de: "Auf Telegram folgen ↗",
          ja: "Telegramでフォロー ↗"
        },
        url: "https://t.me/deveddevedsquad",
        style: "ghost",
        disabled: false
      }
    ]
  },
  {
    id: 4,
    featured: false,
    showOnHome: true,
    status: "published",
    category: "studio",
    date: "01.12.2026",
    author: "Ha1ne",
    title: {
      ru: "Глобальное обновление сайта: Новости, FAQ и технические улучшения",
      ua: "Глобальне оновлення сайту: Новини, FAQ та технічні покращення",
      en: "Global Website Update: News Hub, FAQ & Technical Improvements",
      pl: "Globalna aktualizacja strony: Nowości, FAQ i ulepszenia techniczne",
      de: "Globales Website-Update: News, FAQ & technische Verbesserungen",
      ja: "公式サイト大型アップデート：ニュース機能・FAQ・技術改善"
    },
    summary: {
      ru: "Крупный апдейт сайта 99 SQUAD: добавили полноценную систему новостей, раздел FAQ, команду, дорожную карту и прокачали техническое состояние.",
      ua: "Великий апдейт сайту 99 SQUAD: додали повноцінну систему новин, розділ FAQ, команду, дорожню карту та покращили технічний стан.",
      en: "Major 99 SQUAD website update: launched a unified news system, added FAQ, team & roadmap sections, and upgraded technical stability.",
      pl: "Duża aktualizacja strony 99 SQUAD: system nowości, sekcja FAQ, zespół, roadmapa oraz poprawa stabilności technicznej.",
      de: "Großes Update der 99 SQUAD Website: Einheitliches News-System, FAQ, Team, Roadmap und technische Optimierungen.",
      ja: "99 SQUAD公式サイトの大型アップデートを実施。統一ニュース機能、FAQ、チーム・ロードマップを追加しました。"
    },
    content: {
      ru: "Мы выпустили глобальный апдейт официального сайта 99SQ Studio!\n\nЧто изменилось:\n• Единая база новостей — главная страница и вкладка новостей теперь синхронизированы, поддерживают фильтры и три темы оформления.\n• FAQ и проекты — собрали ответы на частые вопросы и добавили прямые переходы к проектам.\n• Команда и Roadmap — на сайте появились состав студии и планы развития на ближайшие сезоны.",
      ua: "Ми випустили глобальний апдейт офіційного сайту 99SQ Studio!\n\nЩо змінилося:\n• Єдина база новин — головна сторінка та вкладка новин тепер синхронізовані, підтримують фільтри й три теми оформлення.\n• FAQ і проєкти — зібрали відповіді на часті питання та додали прямі переходи до проєктів.\n• Команда та Roadmap — на сайті з'явилися склад студії й плани розвитку на найближчі сезони.",
      en: "We rolled out a global update for the official 99SQ Studio website!\n\nWhat's new:\n• Unified News Database — home page and News tab are now fully synced with filters and 3 visual atmospheres.\n• FAQ & Projects — added troubleshooting answers and direct links to external & local project pages.\n• Team & Roadmap — added studio roster and upcoming seasonal plans.",
      pl: "Wydaliśmy globalną aktualizację strony 99SQ Studio!\n\nCo nowego:\n• Jedna baza nowości i motywów na stronie głównej i w aktualnościach.\n• FAQ i projekty z bezpośrednim dostępem.\n• Sekcja Zespół i Roadmapa.",
      de: "Wir haben ein globales Update für die Website von 99SQ Studio veröffentlicht!\n\nNeuheiten:\n• Einheitliche News-Datenbank und 3 Themes auf allen Seiten.\n• FAQ & direkte Projektseiten.\n• Team-Bereich & Roadmap.",
      ja: "99SQ Studio公式サイトのグローバルアップデートを公開しました！\n\n主な変更点：\n• ニュースDBと3つのテーマをトップページとニュースページで統一。\n• FAQと各プロジェクトページへのリンクを追加。\n• チーム紹介とロードマップを公開。"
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
    author: "Ha1ne",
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
      en: "Refreshed the design for the winter season and added an atmosphere switcher: Winter, Sakura, and Classic.",
      pl: "Odświeżyliśmy wygląd na zimę i dodaliśmy przełącznik atmosfery: Zima, Sakura i Klasyka.",
      de: "Winter-Redesign inklusive Atmosphären-Schalter: Winter, Sakura und Klassik.",
      ja: "冬シーズン向けにデザインを刷新し、冬・桜・クラシックの雰囲気切替を追加しました。"
    },
    content: {
      ru: "К зимнему сезону и наступающему 2027 году сайт 99SQ Studio получил праздничное оформление.\n\n• Переключатель атмосферы прямо в шапке — Зима со снегом и гирляндами, Сакура с лепестками или строгая Классика.\n• Поддержка 6 языков интерфейса.",
      ua: "До зимового сезону та прийдешнього 2027 року сайт 99SQ Studio отримав святкове оформлення.\n\n• Перемикач атмосфери прямо в шапці — Зима, Сакура або Класика.\n• Підтримка 6 мов інтерфейсу.",
      en: "Ahead of the winter season and upcoming 2027, the 99SQ Studio website received a festive redesign.\n\n• Atmosphere switcher right in the header: Winter, Sakura petals, or clean Classic mode.\n• Full support for 6 languages.",
      pl: "Strona 99SQ Studio zyskała świąteczny wygląd, 3 tryby atmosfery oraz obsługę 6 języków.",
      de: "Die Website von 99SQ Studio bietet nun ein festliches Design, 3 Atmosphären und 6 Sprachen.",
      ja: "冬デザインと3種類の雰囲気モード、6言語切替に対応しました。"
    },
    highlights: {
      ru: [
        "Поддержка 6 языков (UA, RU, EN, PL, DE, JP) с сохранением выбора",
        "Переключатель атмосферы (Зима, Сакура, Классика) на всех страницах",
        "Прямое скачивание 99SQ Launcher в один клик"
      ],
      ua: [
        "Підтримка 6 мов (UA, RU, EN, PL, DE, JP) зі збереженням вибору",
        "Перемикач атмосфери (Зима, Сакура, Класика) на всіх сторінках",
        "Пряме завантаження 99SQ Launcher в один клік"
      ],
      en: [
        "6 languages supported (UA, RU, EN, PL, DE, JP) with saved preference",
        "Atmosphere switcher (Winter, Sakura, Classic) across all pages",
        "One-click direct download for 99SQ Launcher"
      ]
    },
    buttons: [
      {
        label: {
          ru: "Наш Telegram ↗",
          ua: "Наш Telegram ↗",
          en: "Our Telegram ↗",
          pl: "Nasz Telegram ↗",
          de: "Unser Telegram ↗",
          ja: "公式Telegram ↗"
        },
        url: "https://t.me/deveddevedsquad",
        style: "primary",
        disabled: false
      }
    ]
  },
  {
    id: 2,
    featured: false,
    showOnHome: false,
    status: "published",
    category: "launcher",
    date: "30.11.2026",
    author: "Ha1ne & R3take",
    title: {
      ru: "99SQ Launcher — единый доступ к проектам студии",
      ua: "99SQ Launcher — єдиний доступ до проєктів студії",
      en: "99SQ Launcher — All Studio Projects in One Client",
      pl: "99SQ Launcher — wszystkie projekty studia w jednym miejscu",
      de: "99SQ Launcher — Alle Studio-Projekte in einem Client",
      ja: "99SQ Launcher — スタジオ作品へ一括アクセス"
    },
    summary: {
      ru: "Официальный лаунчер для Windows упрощает скачивание и запуск наших игр и программ без лишних шагов.",
      ua: "Офіційний лаунчер для Windows спрощує завантаження та запуск наших ігор і програм без зайвих кроків.",
      en: "Our official Windows launcher simplifies downloading and running 99 SQUAD games and tools.",
      pl: "Oficjalny launcher dla Windows ułatwia pobieranie i uruchamianie naszych gier oraz programów.",
      de: "Unser offizieller Windows-Launcher vereinfacht den Download und Start unserer Spiele und Tools.",
      ja: "99 SQUADのゲームやアプリを簡単にダウンロード・起動できるWindows向け公式ランチャーです。"
    },
    content: {
      ru: "99SQ Launcher объединяет актуальные релизы сообщества в одном окне с обновлённым интерфейсом и плавными анимациями.\n\nСкачать актуальную версию для Windows (.exe) можно по кнопке ниже или в верхнем меню сайта.",
      ua: "99SQ Launcher об'єднує актуальні релізи спільноти в одному вікні з оновленим інтерфейсом та плавними анімаціями.\n\nЗавантажити свіжу версію для Windows (.exe) можна за кнопкою нижче.",
      en: "99SQ Launcher brings our community releases together in one lightweight Windows desktop app with a rebuilt UI.\n\nDownload the latest .exe build below or from the top bar.",
      pl: "99SQ Launcher łączy wydania społeczności w jednym oknie z nowym interfejsem i bezpośrednim pobieraniem .exe.",
      de: "Der 99SQ Launcher vereint alle Community-Releases in einer modernen Windows-App.",
      ja: "コミュニティのリリースを1つの軽量Windowsアプリに集約しました。"
    },
    buttons: [
      {
        label: {
          ru: "Скачать лаунчер ↗",
          ua: "Завантажити лаунчер ↗",
          en: "Download Launcher ↗",
          pl: "Pobierz launcher ↗",
          de: "Launcher laden ↗",
          ja: "ランチャーを取得 ↗"
        },
        url: "https://sites.google.com/view/99sq-www/скачать-лаунчер",
        style: "primary",
        disabled: false
      }
    ]
  },
  {
    id: 6,
    featured: false,
    showOnHome: false,
    status: "published",
    category: "games",
    date: "25.11.2026",
    author: "Ha1ne",
    title: {
      ru: "Tokyo Incident — страница проекта на itch.io",
      ua: "Tokyo Incident — сторінка проєкту на itch.io",
      en: "Tokyo Incident — Project Page on itch.io",
      pl: "Tokyo Incident — strona projektu na itch.io",
      de: "Tokyo Incident — Projektseite auf itch.io",
      ja: "Tokyo Incident — itch.io 公式ページ公開"
    },
    summary: {
      ru: "Следить за обновлениями, материалами и релизами игрового проекта Tokyo Incident теперь можно напрямую на itch.io.",
      ua: "Стежити за оновленнями, матеріалами та релізами ігрового проєкту Tokyo Incident тепер можна напряму на itch.io.",
      en: "Follow dev updates, builds, and releases for Tokyo Incident directly on its official itch.io page.",
      pl: "Aktualizacje, materiały i wydania projektu Tokyo Incident można teraz śledzić bezpośrednio na itch.io.",
      de: "Updates, Materialien und Releases zu Tokyo Incident findest du jetzt direkt auf der offiziellen itch.io-Seite.",
      ja: "Tokyo Incident の開発状況やビルド公開は、公式 itch.io ページから直接チェックできます。"
    },
    content: {
      ru: "Следить за обновлениями, материалами и релизами игрового проекта Tokyo Incident теперь можно напрямую через официальную страницу на itch.io.",
      ua: "Стежити за оновленнями, матеріалами та релізами ігрового проєкту Tokyo Incident тепер можна напряму через офіційну сторінку на itch.io.",
      en: "Follow dev updates, builds, and releases for Tokyo Incident directly on its official itch.io page.",
      pl: "Aktualizacje, materiały i wydania projektu Tokyo Incident można teraz śledzić bezpośrednio na oficjalnej stronie itch.io.",
      de: "Updates, Materialien und Releases zu Tokyo Incident findest du jetzt direkt auf der offiziellen itch.io-Seite.",
      ja: "Tokyo Incident の開発状況やビルド公開は、公式 itch.io ページから直接チェックできます。"
    },
    buttons: [
      {
        label: {
          ru: "Открыть на itch.io ↗",
          ua: "Відкрити на itch.io ↗",
          en: "Open on itch.io ↗",
          pl: "Otwórz na itch.io ↗",
          de: "Auf itch.io öffnen ↗",
          ja: "itch.ioで開く ↗"
        },
        url: "https://ha1ne99sq.itch.io/tokyo-incident",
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
    date: "Зима 2027–2028",
    author: "Ha1ne",
    title: {
      ru: "Полноценный релиз Tokyo Incident",
      ua: "Повноцінний реліз Tokyo Incident",
      en: "Full Release of Tokyo Incident",
      pl: "Pełna premiera Tokyo Incident",
      de: "Vollständiger Release von Tokyo Incident",
      ja: "Tokyo Incident 完全版リリース計画"
    },
    summary: {
      ru: "В планах на следующую зиму — довести Tokyo Incident до полностью готовой игры. Следите за прогрессом на itch.io и в дорожной карте.",
      ua: "У планах на наступну зиму — довести Tokyo Incident до повністю готової гри. Стежте за прогресом на itch.io та в дорожній карті.",
      en: "Planned for next winter: completing Tokyo Incident in full. Follow progress on itch.io and in our roadmap.",
      pl: "Plan na następną zimę: pełne ukończenie Tokyo Incident. Śledź postępy na itch.io i w roadmapie.",
      de: "Für den nächsten Winter geplant: die vollständige Fertigstellung von Tokyo Incident.",
      ja: "来冬に向けて Tokyo Incident の完全版制作を計画中。進捗は itch.io とロードマップで確認できます。"
    },
    content: {
      ru: "Полноценное завершение разработки Tokyo Incident запланировано на следующую зиму (2027–2028).\n\nКак только финальная сборка будет готова, кнопка скачивания станет активной прямо здесь и внутри 99SQ Launcher.",
      ua: "Повноцінне завершення розробки Tokyo Incident заплановане на наступну зиму (2027–2028).\n\nЩойно фінальна збірка буде готова, кнопка завантаження стане активною прямо тут і в 99SQ Launcher.",
      en: "Full completion of Tokyo Incident is scheduled for next winter (2027–2028). Once the final build is ready, the download button below will unlock.",
      pl: "Pełne ukończenie Tokyo Incident zaplanowano na kolejną zimę (2027–2028).",
      de: "Die vollständige Fertigstellung von Tokyo Incident ist für den nächsten Winter (2027–2028) geplant.",
      ja: "Tokyo Incident の完全版リリースは来冬（2027〜2028年）を予定しています。"
    },
    buttons: [
      {
        label: {
          ru: "Страница на itch.io ↗",
          ua: "Сторінка на itch.io ↗",
          en: "View on itch.io ↗",
          pl: "Strona na itch.io ↗",
          de: "Auf itch.io ansehen ↗",
          ja: "itch.ioで見る ↗"
        },
        url: "https://ha1ne99sq.itch.io/tokyo-incident",
        style: "ghost",
        disabled: false
      },
      {
        label: {
          ru: "Скачать релиз (Скоро)",
          ua: "Завантажити реліз (Скоро)",
          en: "Download Release (Soon)",
          pl: "Pobierz wydanie (Wkrótce)",
          de: "Release laden (Bald)",
          ja: "ダウンロード (近日公開)"
        },
        url: "",
        style: "primary",
        disabled: true
      }
    ]
  }
];
