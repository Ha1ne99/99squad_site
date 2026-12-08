(function () {
  const SITE_CONFIG = {
    images: {
      hero: "https://i.postimg.cc/C5BprwtB/Gemini-Generated-Image-3bs4bp3bs4bp3bs4.jpg",
      programmers: "https://t1.unipage.net/src/koc0kq.png",
      gamedevs: "https://gb.ru/blog/wp-content/uploads/2021/10/shutterstock_645324130.jpg.webp",
      sakura: "https://img.magnific.com/premium-photo/beautiful-cherry-blossom-branch_1244100-34153.jpg?semt=ais_hybrid&w=740&q=80"
    },
    links: {
      tokyoIncident: "https://ha1ne99sq.itch.io/tokyo-incident",
      tokyoPage: "tokyo-incident.html",
      chudoOs: "chudoos.html",
      launcherPage: "launcher.html",
      editorPage: "editor.html",
      launcher: "https://sites.google.com/view/99sq-www/скачать-лаунчер",
      telegram: "https://t.me/deveddevedsquad",
      discord: "https://discord.gg/wpga5X8v9",
      youtube: "https://www.youtube.com/@Ha1ne99",
      // Ссылка на Google Форму (вступление в команду / обратная связь)
      googleForm: "https://docs.google.com/forms/d/e/1FAIpQLSd1sCTYrIy8KXcevVIxrnuW0swCYLbA8YjnlGElph6iScilLg/viewform?usp=publish-editor"
    }
  };

  const SHARED_TRANSLATIONS = {
    ru: {
      code: "RU",
      navHome: "Главная",
      navNews: "Новости",
      navProjects: "Проекты",
      navTeam: "Команда",
      navRoadmap: "Дорожная карта",
      navDevs: "Направления",
      navFaq: "FAQ",
      navSocials: "Соцсети",
      mobHome: "Главная страница",
      mobDevs: "Направления студии",
      atmoWinter: "Зима",
      atmoSakura: "Сакура",
      atmoClassic: "Классика",
      btnLauncher: "Скачать лаунчер",
      btnNews: "Читать новости",
      catStudio: "Студия",
      catLauncher: "Лаунчер",
      catGames: "Игры",
      newsReadMore: "Читать полностью →",
      newsPlanned: "🕒 Запланировано",
      newsEmpty: "Новостей пока нет — проверьте файл news-db.js.",
      authorLabel: "Автор:",
      footerHoliday: "❄️ С наступающим 2027!",
      creditHaineRole: "Создатель сайта, разработчик и тех. администратор",
      creditR3takeRole: "Создатель некоторых приложений и других технических работ",
      footerLauncher: "Лаунчер",
      modalLauncherDesc: "Единый лаунчер для быстрого доступа к играм, программам и обновлениям от 99 SQUAD.",
      modalLauncherBtn: "Скачать для Windows (.exe)",
      modalSocialsTitle: "Соцсети 99 SQUAD",
      modalSocialsDesc: "Подписывайтесь, чтобы следить за разработкой проектов и обновлениями студии.",
      modalFormPendingTitle: "Google Форма скоро откроется",
      modalFormPendingDesc: "Ссылка на Google Форму для заявок и баг-репортов сейчас подключается. Пока вы можете написать нам напрямую в Telegram или Discord.",
      modalFormTelegram: "Написать в Telegram ↗",
      modalFormDiscord: "Зайти в Discord ↗",
      copyLink: "Скопировать ссылку",
      copiedLink: "✓ Скопировано"
    },
    ua: {
      code: "UA",
      navHome: "Головна",
      navNews: "Новини",
      navProjects: "Проєкти",
      navTeam: "Команда",
      navRoadmap: "Дорожня карта",
      navDevs: "Напрямки",
      navFaq: "FAQ",
      navSocials: "Соцмережі",
      mobHome: "Головна сторінка",
      mobDevs: "Напрямки студії",
      atmoWinter: "Зима",
      atmoSakura: "Сакура",
      atmoClassic: "Класика",
      btnLauncher: "Завантажити лаунчер",
      btnNews: "Читати новини",
      catStudio: "Студія",
      catLauncher: "Лаунчер",
      catGames: "Ігри",
      newsReadMore: "Читати повністю →",
      newsPlanned: "🕒 Заплановано",
      newsEmpty: "Новин поки немає — перевірте файл news-db.js.",
      authorLabel: "Автор:",
      footerHoliday: "❄️ З прийдешнім 2027!",
      creditHaineRole: "Творець сайту, розробник та тех. адміністратор",
      creditR3takeRole: "Творець деяких додатків та інших технічних робіт",
      footerLauncher: "Лаунчер",
      modalLauncherDesc: "Єдиний лаунчер для швидкого доступу до ігор, програм та оновлень від 99 SQUAD.",
      modalLauncherBtn: "Завантажити для Windows (.exe)",
      modalSocialsTitle: "Соцмережі 99 SQUAD",
      modalSocialsDesc: "Підписуйтесь, щоб стежити за розробкою проєктів та оновленнями студії.",
      modalFormPendingTitle: "Google Форма скоро відкриється",
      modalFormPendingDesc: "Посилання на Google Форму для заявок і баг-репортів зараз підключається. Поки ви можете написати нам у Telegram або Discord.",
      modalFormTelegram: "Написати в Telegram ↗",
      modalFormDiscord: "Зайти в Discord ↗",
      copyLink: "Скопіювати посилання",
      copiedLink: "✓ Скопійовано"
    },
    en: {
      code: "EN",
      navHome: "Home",
      navNews: "News",
      navProjects: "Projects",
      navTeam: "Team",
      navRoadmap: "Roadmap",
      navDevs: "Divisions",
      navFaq: "FAQ",
      navSocials: "Socials",
      mobHome: "Home Page",
      mobDevs: "Studio Divisions",
      atmoWinter: "Winter",
      atmoSakura: "Sakura",
      atmoClassic: "Classic",
      btnLauncher: "Download Launcher",
      btnNews: "Read News",
      catStudio: "Studio",
      catLauncher: "Launcher",
      catGames: "Games",
      newsReadMore: "Read more →",
      newsPlanned: "🕒 Planned",
      newsEmpty: "No news posts yet — check news-db.js.",
      authorLabel: "Author:",
      footerHoliday: "❄️ Happy Upcoming 2027!",
      creditHaineRole: "Website Creator, Developer & Tech Admin",
      creditR3takeRole: "Creator of Selected Apps & Other Technical Work",
      footerLauncher: "Launcher",
      modalLauncherDesc: "All-in-one launcher for quick access to games, software, and updates from 99 SQUAD.",
      modalLauncherBtn: "Download for Windows (.exe)",
      modalSocialsTitle: "99 SQUAD Socials",
      modalSocialsDesc: "Follow us to keep up with project development and studio updates.",
      modalFormPendingTitle: "Google Form Coming Soon",
      modalFormPendingDesc: "The Google Form link for applications and bug reports is being connected. Meanwhile, feel free to reach us via Telegram or Discord.",
      modalFormTelegram: "Message on Telegram ↗",
      modalFormDiscord: "Join Discord ↗",
      copyLink: "Copy link",
      copiedLink: "✓ Copied"
    },
    pl: {
      code: "PL",
      navHome: "Główna",
      navNews: "Nowości",
      navProjects: "Projekty",
      navTeam: "Zespół",
      navRoadmap: "Roadmapa",
      navDevs: "Sekcje",
      navFaq: "FAQ",
      navSocials: "Social Media",
      mobHome: "Strona główna",
      mobDevs: "Sekcje studia",
      atmoWinter: "Zima",
      atmoSakura: "Sakura",
      atmoClassic: "Klasyka",
      btnLauncher: "Pobierz launcher",
      btnNews: "Czytaj nowości",
      catStudio: "Studio",
      catLauncher: "Launcher",
      catGames: "Gry",
      newsReadMore: "Czytaj dalej →",
      newsPlanned: "🕒 Planowane",
      newsEmpty: "Brak wpisów w bazie news-db.js.",
      authorLabel: "Autor:",
      footerHoliday: "❄️ Szczęśliwego nadchodzącego 2027!",
      creditHaineRole: "Twórca strony, programista i administrator techniczny",
      creditR3takeRole: "Twórca wybranych aplikacji i innych prac technicznych",
      footerLauncher: "Launcher",
      modalLauncherDesc: "Jeden launcher do szybkiego dostępu do gier, programów i aktualizacji 99 SQUAD.",
      modalLauncherBtn: "Pobierz dla Windows (.exe)",
      modalSocialsTitle: "Social Media 99 SQUAD",
      modalSocialsDesc: "Obserwuj nas, aby śledzić rozwój projektów i aktualizacje studia.",
      modalFormPendingTitle: "Formularz Google wkrótce",
      modalFormPendingDesc: "Link do Formularza Google dla zgłoszeń i błędów jest w trakcie podpinania. Na razie napisz do nas na Telegramie lub Discordzie.",
      modalFormTelegram: "Napisz na Telegramie ↗",
      modalFormDiscord: "Dołącz do Discorda ↗",
      copyLink: "Kopiuj link",
      copiedLink: "✓ Skopiowano"
    },
    de: {
      code: "DE",
      navHome: "Startseite",
      navNews: "Neuigkeiten",
      navProjects: "Projekte",
      navTeam: "Team",
      navRoadmap: "Roadmap",
      navDevs: "Bereiche",
      navFaq: "FAQ",
      navSocials: "Netzwerke",
      mobHome: "Startseite",
      mobDevs: "Studio-Bereiche",
      atmoWinter: "Winter",
      atmoSakura: "Sakura",
      atmoClassic: "Klassik",
      btnLauncher: "Launcher laden",
      btnNews: "Neuigkeiten lesen",
      catStudio: "Studio",
      catLauncher: "Launcher",
      catGames: "Spiele",
      newsReadMore: "Weiterlesen →",
      newsPlanned: "🕒 Geplant",
      newsEmpty: "Keine Einträge in news-db.js gefunden.",
      authorLabel: "Autor:",
      footerHoliday: "❄️ Auf ein frohes Jahr 2027!",
      creditHaineRole: "Website-Ersteller, Entwickler & Tech-Admin",
      creditR3takeRole: "Ersteller ausgewählter Apps & weiterer technischer Arbeiten",
      footerLauncher: "Launcher",
      modalLauncherDesc: "Zentraler Launcher für schnellen Zugriff auf Spiele, Programme und Updates von 99 SQUAD.",
      modalLauncherBtn: "Für Windows laden (.exe)",
      modalSocialsTitle: "99 SQUAD Netzwerke",
      modalSocialsDesc: "Folge uns, um die Projektentwicklung und Studio-Updates zu verfolgen.",
      modalFormPendingTitle: "Google-Formular folgt in Kürze",
      modalFormPendingDesc: "Der Link zum Google-Formular für Bewerbungen und Bug-Reports wird gerade verknüpft. Schreibe uns bis dahin gerne auf Telegram oder Discord.",
      modalFormTelegram: "Auf Telegram schreiben ↗",
      modalFormDiscord: "Discord beitreten ↗",
      copyLink: "Link kopieren",
      copiedLink: "✓ Kopiert"
    },
    ja: {
      code: "JP",
      navHome: "ホーム",
      navNews: "ニュース",
      navProjects: "プロジェクト",
      navTeam: "チーム",
      navRoadmap: "ロードマップ",
      navDevs: "部門",
      navFaq: "FAQ",
      navSocials: "SNS",
      mobHome: "ホーム",
      mobDevs: "スタジオ部門",
      atmoWinter: "冬",
      atmoSakura: "桜",
      atmoClassic: "クラシック",
      btnLauncher: "ランチャー取得",
      btnNews: "ニュースを見る",
      catStudio: "スタジオ",
      catLauncher: "ランチャー",
      catGames: "ゲーム",
      newsReadMore: "続きを読む →",
      newsPlanned: "🕒 予定",
      newsEmpty: "news-db.js に記事がありません。",
      authorLabel: "投稿:",
      footerHoliday: "❄️ 良いお年を — 2027年へ！",
      creditHaineRole: "サイト制作・開発者・技術管理者",
      creditR3takeRole: "一部アプリ開発・技術担当",
      footerLauncher: "ランチャー",
      modalLauncherDesc: "99 SQUADのゲームやアプリ、アップデートに素早くアクセスできる統合ランチャー。",
      modalLauncherBtn: "Windows版をダウンロード (.exe)",
      modalSocialsTitle: "99 SQUAD 公式SNS",
      modalSocialsDesc: "プロジェクトの開発状況やスタジオの最新情報をフォローしよう。",
      modalFormPendingTitle: "Googleフォーム準備中",
      modalFormPendingDesc: "応募・バグ報告用のGoogleフォームのリンクは現在準備中です。お急ぎの場合はTelegramまたはDiscordからご連絡ください。",
      modalFormTelegram: "Telegramで連絡 ↗",
      modalFormDiscord: "Discordに参加 ↗",
      copyLink: "リンクをコピー",
      copiedLink: "✓ コピー済み"
    }
  };

  const ATMO_META = {
    winter: { icon: "❄️", key: "atmoWinter" },
    sakura: { icon: "🌸", key: "atmoSakura" },
    classic: { icon: "🌙", key: "atmoClassic" }
  };

  const CAT_KEY_MAP = {
    studio: "catStudio",
    site: "catStudio",
    launcher: "catLauncher",
    games: "catGames"
  };

  function injectSvgSprite() {
    if (document.getElementById("icon-santa-hat")) return;
    const div = document.createElement("div");
    div.innerHTML = `
      <svg width="0" height="0" style="position:absolute; visibility:hidden;" aria-hidden="true">
        <defs>
          <linearGradient id="santaRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f87171"/>
            <stop offset="50%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#991b1b"/>
          </linearGradient>
          <linearGradient id="snowBody" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#cfe8ff"/>
          </linearGradient>
          <linearGradient id="scarfRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="100%" stop-color="#b91c1c"/>
          </linearGradient>
          <linearGradient id="scarfBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#2563eb"/>
          </linearGradient>
          <symbol id="icon-santa-hat" viewBox="0 0 120 96">
            <path d="M18 68 C22 28, 56 8, 96 22 C82 28, 86 42, 102 48 C88 54, 80 62, 82 70 Z" fill="url(#santaRed)"/>
            <path d="M36 28 C52 16, 72 16, 86 24" stroke="rgba(255,255,255,0.28)" stroke-width="4" stroke-linecap="round" fill="none"/>
            <circle cx="104" cy="48" r="11" fill="#f8fafc"/>
            <circle cx="101" cy="45" r="3" fill="#ffffff"/>
            <rect x="8" y="64" width="84" height="20" rx="10" fill="#f8fafc"/>
            <path d="M16 74 Q32 70 48 74 T82 74" stroke="#cbd5e1" stroke-width="2" fill="none" opacity="0.6"/>
          </symbol>
          <symbol id="icon-snowman-red" viewBox="0 0 120 144">
            <ellipse cx="60" cy="136" rx="26" ry="5" fill="rgba(0,0,0,0.38)"/>
            <path d="M34 80 L10 66 M18 71 L14 60 M86 80 L110 66 M102 71 L106 60" stroke="#7c5032" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="60" cy="108" r="28" fill="url(#snowBody)"/>
            <circle cx="60" cy="74" r="21" fill="url(#snowBody)"/>
            <circle cx="60" cy="44" r="16" fill="url(#snowBody)"/>
            <circle cx="60" cy="70" r="2.6" fill="#0f172a"/>
            <circle cx="60" cy="80" r="2.6" fill="#0f172a"/>
            <circle cx="60" cy="100" r="2.8" fill="#0f172a"/>
            <rect x="42" y="55" width="36" height="8.5" rx="4" fill="url(#scarfRed)"/>
            <path d="M68 62 L75 82 L65 84 L61 62 Z" fill="url(#scarfRed)"/>
            <circle cx="54" cy="41" r="2.3" fill="#0f172a"/>
            <circle cx="66" cy="41" r="2.3" fill="#0f172a"/>
            <polygon points="60,44 74,47 60,50" fill="#fb923c"/>
            <path d="M54 50 Q60 54 66 50" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
            <path d="M44 33 C47 16, 65 8, 82 18 C75 22, 77 28, 84 31 C76 34, 73 36, 74 37 Z" fill="url(#santaRed)"/>
            <circle cx="85" cy="31" r="4.8" fill="#ffffff"/>
            <rect x="41" y="30" width="38" height="8" rx="4" fill="#ffffff"/>
          </symbol>
          <symbol id="icon-snowman-blue" viewBox="0 0 120 144">
            <ellipse cx="60" cy="136" rx="26" ry="5" fill="rgba(0,0,0,0.38)"/>
            <path d="M34 80 L12 72 M18 74 L12 65 M86 80 L108 62 M100 69 L106 58" stroke="#7c5032" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="60" cy="108" r="28" fill="url(#snowBody)"/>
            <circle cx="60" cy="74" r="21" fill="url(#snowBody)"/>
            <circle cx="60" cy="44" r="16" fill="url(#snowBody)"/>
            <circle cx="60" cy="72" r="2.6" fill="#0f172a"/>
            <circle cx="60" cy="82" r="2.6" fill="#0f172a"/>
            <circle cx="60" cy="102" r="2.8" fill="#0f172a"/>
            <rect x="42" y="55" width="36" height="8.5" rx="4" fill="url(#scarfBlue)"/>
            <path d="M48 62 L42 82 L51 84 L55 62 Z" fill="url(#scarfBlue)"/>
            <circle cx="54" cy="41" r="2.3" fill="#0f172a"/>
            <circle cx="66" cy="41" r="2.3" fill="#0f172a"/>
            <polygon points="60,44 46,47 60,50" fill="#fb923c"/>
            <path d="M54 50 Q60 54 66 50" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
            <rect x="38" y="27" width="44" height="6" rx="3" fill="#1e293b"/>
            <rect x="46" y="8" width="28" height="21" rx="4" fill="#1e293b"/>
            <rect x="46" y="22" width="28" height="5" fill="#38bdf8"/>
          </symbol>
        </defs>
      </svg>
    `;
    document.body.prepend(div.firstElementChild);
  }

  injectSvgSprite();

  let currentLang = localStorage.getItem("99sq_lang") || "ru";
  if (!SHARED_TRANSLATIONS[currentLang]) currentLang = "ru";

  let currentAtmo = localStorage.getItem("99sq_atmosphere") || "winter";
  if (!ATMO_META[currentAtmo]) currentAtmo = "winter";

  const langSwitcher = document.getElementById("langSwitcher");
  const atmoSwitcher = document.getElementById("atmoSwitcher");
  const currentLangLabel = document.getElementById("currentLangLabel");
  const currentAtmoIcon = document.getElementById("currentAtmoIcon");
  const currentAtmoLabel = document.getElementById("currentAtmoLabel");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function getMergedDict(lang) {
    const base = SHARED_TRANSLATIONS[lang] || SHARED_TRANSLATIONS.ru;
    const pageMap = window.PAGE_TRANSLATIONS || {};
    const extra = pageMap[lang] || pageMap.ru || {};
    return Object.assign({}, base, extra);
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function tNewsField(val) {
    if (!val) return "";
    if (typeof val === "string" || Array.isArray(val)) return val;
    return val[currentLang] || val.ru || val.en || Object.values(val).find(Boolean) || "";
  }

  function getNewsDatabase() {
    try {
      const draft = localStorage.getItem("99sq_news_preview");
      if (draft) return JSON.parse(draft);
    } catch (_) {}
    return Array.isArray(window.NEWS_DB) ? window.NEWS_DB : [];
  }

  function updateAtmoLabel() {
    if (!currentAtmoIcon || !currentAtmoLabel) return;
    const meta = ATMO_META[currentAtmo];
    const dict = getMergedDict(currentLang);
    currentAtmoIcon.textContent = meta.icon;
    currentAtmoLabel.dataset.i18n = meta.key;
    currentAtmoLabel.textContent = dict[meta.key] || "";
  }

  function applyLanguage(lang) {
    currentLang = SHARED_TRANSLATIONS[lang] ? lang : "ru";
    const dict = getMergedDict(currentLang);
    document.documentElement.lang = currentLang === "ua" ? "uk" : currentLang;
    if (dict.pageTitle) document.title = dict.pageTitle;
    if (currentLangLabel) currentLangLabel.textContent = dict.code;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.setLang === currentLang);
    });

    updateAtmoLabel();
    localStorage.setItem("99sq_lang", currentLang);

    if (typeof window.onSiteLanguageChange === "function") {
      window.onSiteLanguageChange(currentLang, dict);
    }
  }

  /* Гирлянды */
  const GARLAND_COLORS = ["#38bdf8", "#fbbf24", "#f87171", "#34d399", "#a78bfa"];

  function buildGarland(container, step, sag) {
    if (!container) return;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 40;
    const count = Math.max(6, Math.ceil(width / step));
    const segW = width / count;

    let wirePath = "M 0 2";
    let bulbsMarkup = "";

    for (let i = 0; i < count; i++) {
      const x0 = i * segW;
      const x1 = (i + 1) * segW;
      const cx = (x0 + x1) / 2;
      wirePath += ` Q ${cx.toFixed(1)} ${(sag * 1.45).toFixed(1)}, ${x1.toFixed(1)} 2`;

      const color = GARLAND_COLORS[i % GARLAND_COLORS.length];
      const bulbY = sag * 0.78 + 5;
      const delay = ((i * 0.37) % 2.4).toFixed(2);
      const dur = (2.1 + (i % 4) * 0.35).toFixed(2);

      bulbsMarkup += `
        <g transform="translate(${cx.toFixed(1)}, ${bulbY.toFixed(1)})">
          <rect x="-2.4" y="-5" width="4.8" height="4.2" rx="1" fill="#334155"/>
          <g class="bulb-unit" style="--delay:${delay}s; --dur:${dur}s;">
            <circle cx="0" cy="4.2" r="11" fill="${color}" opacity="0.22"/>
            <ellipse cx="0" cy="4.2" rx="4.2" ry="6.2" fill="${color}"/>
            <circle cx="-1.3" cy="2.2" r="1.2" fill="#ffffff" opacity="0.8"/>
          </g>
        </g>
      `;
    }

    container.innerHTML = `
      <svg class="garland-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
        <path d="${wirePath}" stroke="rgba(148, 163, 184, 0.42)" stroke-width="1.8" fill="none"/>
        ${bulbsMarkup}
      </svg>
    `;
  }

  function renderAllGarlands() {
    buildGarland(document.getElementById("topGarland"), 66, 18);
    buildGarland(document.getElementById("manifestoGarland"), 72, 15);
  }

  /* Частицы (Снег / Лепестки сакуры / Выкл) */
  const snowCanvas = document.getElementById("snowCanvas");
  const ctx = snowCanvas ? snowCanvas.getContext("2d") : null;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PARTICLE_LAYERS = [
    { winter: "rgba(224, 242, 254, 0.25)", sakura: "rgba(251, 207, 232, 0.35)", items: [] },
    { winter: "rgba(224, 242, 254, 0.45)", sakura: "rgba(249, 168, 212, 0.55)", items: [] },
    { winter: "rgba(224, 242, 254, 0.68)", sakura: "rgba(244, 114, 182, 0.72)", items: [] }
  ];
  let animId = null;

  function initParticles() {
    if (!snowCanvas) return;
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    PARTICLE_LAYERS.forEach((l) => { l.items = []; });

    const isSakura = currentAtmo === "sakura";
    const count = Math.min(isSakura ? 34 : 55, Math.floor(window.innerWidth / (isSakura ? 36 : 26)));

    for (let i = 0; i < count; i++) {
      const layer = PARTICLE_LAYERS[i % PARTICLE_LAYERS.length];
      layer.items.push({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: isSakura ? Math.random() * 3.2 + 2.4 : Math.random() * 1.9 + 0.8,
        speed: isSakura ? Math.random() * 0.7 + 0.45 : Math.random() * 0.75 + 0.35,
        drift: isSakura ? Math.random() * 0.5 + 0.15 : Math.random() * 0.4 - 0.2,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03
      });
    }
  }

  function drawParticles() {
    if (!snowCanvas || !ctx || document.hidden || prefersReducedMotion || currentAtmo === "classic") {
      animId = null;
      return;
    }

    const w = snowCanvas.width;
    const h = snowCanvas.height;
    const isSakura = currentAtmo === "sakura";
    ctx.clearRect(0, 0, w, h);

    for (const layer of PARTICLE_LAYERS) {
      ctx.fillStyle = isSakura ? layer.sakura : layer.winter;
      if (!isSakura) {
        ctx.beginPath();
        for (const f of layer.items) {
          f.y += f.speed;
          f.phase += 0.012;
          f.x += Math.sin(f.phase) * 0.3 + f.drift;
          if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
          if (f.x > w + 5) f.x = -5;
          if (f.x < -5) f.x = w + 5;
          ctx.moveTo(f.x + f.r, f.y);
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        }
        ctx.fill();
      } else {
        for (const p of layer.items) {
          p.y += p.speed;
          p.phase += 0.018;
          p.rot += p.rotSpeed;
          p.x += Math.sin(p.phase) * 0.55 + p.drift;
          if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
          if (p.x > w + 10) p.x = -10;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }
    animId = requestAnimationFrame(drawParticles);
  }

  function restartParticles() {
    if (!snowCanvas || !ctx) return;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    if (!prefersReducedMotion && currentAtmo !== "classic") {
      initParticles();
      drawParticles();
    }
  }

  function applyAtmosphere(atmo) {
    currentAtmo = ATMO_META[atmo] ? atmo : "winter";
    document.body.dataset.atmosphere = currentAtmo;

    document.querySelectorAll("[data-set-atmo]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.setAtmo === currentAtmo);
    });

    updateAtmoLabel();
    localStorage.setItem("99sq_atmosphere", currentAtmo);

    if (currentAtmo === "winter") renderAllGarlands();
    restartParticles();
  }

  /* Картинки и ссылки (внешние открываются в новой вкладке, локальные — в текущей) */
  function hydrateMediaAndLinks() {
    document.querySelectorAll("[data-img-slot]").forEach((slot) => {
      const key = slot.dataset.imgSlot;
      const url = SITE_CONFIG.images[key]?.trim();
      if (!url) return;

      const fallbackHTML = slot.innerHTML;
      const img = document.createElement("img");
      img.alt = key;
      img.referrerPolicy = "no-referrer";
      img.onerror = () => { slot.innerHTML = fallbackHTML; };
      img.src = url;

      slot.innerHTML = "";
      slot.appendChild(img);
    });

    document.querySelectorAll("[data-link]").forEach((el) => {
      const linkKey = el.dataset.link;
      const url = SITE_CONFIG.links[linkKey]?.trim();
      if (url) {
        el.href = url;
        if (/^https?:\/\//i.test(url)) {
          el.setAttribute("target", "_blank");
          el.setAttribute("rel", "noopener noreferrer");
        } else {
          el.removeAttribute("target");
          el.removeAttribute("rel");
        }
      } else if (linkKey === "googleForm") {
        el.href = "#";
        el.removeAttribute("target");
        el.addEventListener("click", (e) => {
          e.preventDefault();
          const pendingModal = document.getElementById("formPendingModal");
          if (pendingModal) pendingModal.classList.add("open");
        });
      }
    });
  }

  /* Инициализация переключателей, меню, модалок и скролл-эффектов */
  function initUI() {
    const langToggle = document.getElementById("langToggle");
    const atmoToggle = document.getElementById("atmoToggle");
    const menuToggle = document.getElementById("menuToggle");

    if (langToggle && langSwitcher) {
      langToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (atmoSwitcher) atmoSwitcher.classList.remove("open");
        langSwitcher.classList.toggle("open");
      });
    }

    if (atmoToggle && atmoSwitcher) {
      atmoToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (langSwitcher) langSwitcher.classList.remove("open");
        atmoSwitcher.classList.toggle("open");
      });
    }

    document.addEventListener("click", (e) => {
      if (langSwitcher && !langSwitcher.contains(e.target)) langSwitcher.classList.remove("open");
      if (atmoSwitcher && !atmoSwitcher.contains(e.target)) atmoSwitcher.classList.remove("open");
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.setLang);
        if (langSwitcher) langSwitcher.classList.remove("open");
        if (mobileDrawer) mobileDrawer.classList.remove("open");
      });
    });

    document.querySelectorAll("[data-set-atmo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyAtmosphere(btn.dataset.setAtmo);
        if (atmoSwitcher) atmoSwitcher.classList.remove("open");
        if (mobileDrawer) mobileDrawer.classList.remove("open");
      });
    });

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", () => mobileDrawer.classList.toggle("open"));
      mobileDrawer.querySelectorAll("a, button:not([data-set-lang]):not([data-set-atmo])").forEach((el) => {
        el.addEventListener("click", () => mobileDrawer.classList.remove("open"));
      });
    }

    document.querySelectorAll("[data-modal]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        const modal = document.getElementById(trigger.dataset.modal);
        if (modal) modal.classList.add("open");
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop || e.target.hasAttribute("data-close")) {
          backdrop.classList.remove("open");
        }
      });
    });

    document.querySelectorAll(".snowman-deco").forEach((snowman) => {
      snowman.addEventListener("click", () => {
        snowman.classList.remove("hop");
        void snowman.offsetWidth;
        snowman.classList.add("hop");
      });
    });

    const reveals = document.querySelectorAll(".reveal");
    if (reveals.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      reveals.forEach((el) => observer.observe(el));
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !animId && currentAtmo !== "classic" && !prefersReducedMotion) {
        drawParticles();
      }
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (currentAtmo === "winter") renderAllGarlands();
        if (!prefersReducedMotion && currentAtmo !== "classic") initParticles();
      }, 150);
    });

    /* Кнопка «Наверх» */
    const backTopBtn = document.createElement("button");
    backTopBtn.type = "button";
    backTopBtn.className = "back-to-top";
    backTopBtn.setAttribute("aria-label", "Наверх");
    backTopBtn.textContent = "↑";
    document.body.appendChild(backTopBtn);

    const toggleBackTop = () => {
      backTopBtn.classList.toggle("visible", window.scrollY > 360);
    };
    window.addEventListener("scroll", toggleBackTop, { passive: true });
    toggleBackTop();
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* Секретная мини-консоль 99SQ Terminal (5 кликов по логотипу 99SQ или клавиша ~) */
    const termWrap = document.createElement("div");
    termWrap.className = "sq-term-backdrop";
    termWrap.id = "sqTerminal";
    termWrap.innerHTML = `
      <div class="sq-term" role="dialog" aria-label="99SQ Terminal">
        <div class="sq-term-head">
          <span>99SQ TERMINAL v2.0 • type "help"</span>
          <button type="button" class="sq-term-close" id="sqTermClose">&times;</button>
        </div>
        <div class="sq-term-log" id="sqTermLog"></div>
        <form class="sq-term-input-row" id="sqTermForm">
          <span class="sq-term-prompt">99sq&gt;</span>
          <input type="text" class="sq-term-input" id="sqTermInput" autocomplete="off" placeholder="help | projects | team | roadmap | theme sakura | open news" />
        </form>
      </div>
    `;
    document.body.appendChild(termWrap);

    const termLog = document.getElementById("sqTermLog");
    const termInput = document.getElementById("sqTermInput");
    const termForm = document.getElementById("sqTermForm");
    const termClose = document.getElementById("sqTermClose");

    function appendTerm(html) {
      const line = document.createElement("div");
      line.innerHTML = html;
      termLog.appendChild(line);
      termLog.scrollTop = termLog.scrollHeight;
    }

    function openTerminal() {
      if (!termLog.childElementCount) {
        appendTerm('<span class="t-ok">Welcome to 99SQ Studio Terminal.</span>');
        appendTerm('Available commands: <span class="t-cmd">help, projects, team, roadmap, theme &lt;winter|sakura|classic&gt;, open &lt;home|news|chudoos|launcher|tokyo|editor&gt;, clear, exit</span>');
      }
      termWrap.classList.add("open");
      setTimeout(() => termInput.focus(), 40);
    }

    function closeTerminal() {
      termWrap.classList.remove("open");
    }

    function runTermCommand(rawCmd) {
      const cmd = rawCmd.trim();
      if (!cmd) return;
      appendTerm(`<span class="t-cmd">99sq&gt; ${escHtml(cmd)}</span>`);
      const parts = cmd.toLowerCase().split(/\s+/);
      const root = parts[0];
      const arg = parts[1] || "";

      if (root === "help") {
        appendTerm("Commands:\n  help        - show this list\n  projects    - studio projects & status\n  team        - team roster\n  roadmap     - 2026-2028 milestones\n  theme       - switch theme (winter | sakura | classic)\n  open        - open page (home | news | chudoos | launcher | tokyo | editor)\n  clear       - clear terminal\n  exit        - close terminal");
      } else if (root === "projects") {
        appendTerm('• <span class="t-ok">99SQ Launcher</span> — Online (launcher.html)\n• <span class="t-ok">ChudoOS</span> — 90% Ready (chudoos.html)\n• <span class="t-warn">Tokyo Incident</span> — In Development (tokyo-incident.html)\n• Squadovka — Temporarily Closed (security/privacy)');
      } else if (root === "team") {
        appendTerm('• <span class="t-ok">Ha1ne</span> — Developer & Tech Administrator\n• Recruitment open via Google Form!');
      } else if (root === "roadmap") {
        appendTerm('01 [Winter 2026-2027] ChudoOS to perfection\n02 [Summer 2027]      Squadovka relaunch\n03 [Winter 2027-2028] Tokyo Incident full release');
      } else if (root === "theme") {
        if (["winter", "sakura", "classic"].includes(arg)) {
          applyAtmosphere(arg);
          appendTerm(`<span class="t-ok">Atmosphere switched to: ${arg}</span>`);
        } else {
          appendTerm('<span class="t-warn">Usage: theme winter | sakura | classic</span>');
        }
      } else if (root === "open") {
        const routes = {
          home: "index.html",
          news: "news.html",
          chudoos: "chudoos.html",
          launcher: "launcher.html",
          tokyo: "tokyo-incident.html",
          editor: "editor.html"
        };
        if (routes[arg]) {
          window.location.href = routes[arg];
        } else {
          appendTerm('<span class="t-warn">Unknown target. Try: home, news, chudoos, launcher, tokyo, editor</span>');
        }
      } else if (root === "clear") {
        termLog.innerHTML = "";
      } else if (root === "exit" || root === "quit") {
        closeTerminal();
      } else {
        appendTerm(`<span class="t-warn">Unknown command "${escHtml(cmd)}". Type "help".</span>`);
      }
    }

    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTermCommand(termInput.value);
      termInput.value = "";
    });
    termClose.addEventListener("click", closeTerminal);
    termWrap.addEventListener("click", (e) => {
      if (e.target === termWrap) closeTerminal();
    });

    let logoTapCount = 0;
    let logoTapTimer = null;
    document.querySelectorAll(".logo-badge").forEach((badge) => {
      badge.addEventListener("click", (e) => {
        logoTapCount += 1;
        clearTimeout(logoTapTimer);
        logoTapTimer = setTimeout(() => { logoTapCount = 0; }, 1600);
        if (logoTapCount >= 5) {
          e.preventDefault();
          logoTapCount = 0;
          openTerminal();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (e.key === "Escape" && termWrap.classList.contains("open")) {
        closeTerminal();
        return;
      }
      if ((e.key === "`" || e.key === "~" || e.key === "ё" || e.key === "Ё") && !["input", "textarea", "select"].includes(tag)) {
        e.preventDefault();
        if (termWrap.classList.contains("open")) closeTerminal();
        else openTerminal();
      }
    });
  }

  window.SITE_CONFIG = SITE_CONFIG;
  window.CAT_KEY_MAP = CAT_KEY_MAP;
  window.getSiteLang = () => currentLang;
  window.getMergedDict = getMergedDict;
  window.getNewsDatabase = getNewsDatabase;
  window.tNewsField = tNewsField;
  window.escHtml = escHtml;

  window.initSharedSite = function () {
    hydrateMediaAndLinks();
    initUI();
    applyLanguage(currentLang);
    applyAtmosphere(currentAtmo);
  };
})();
