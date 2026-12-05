"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";

export type Language = "uk" | "pl" | "en" | "ru";

export const LANGUAGES: { code: Language; label: string; name: string }[] = [
  { code: "uk", label: "UA", name: "Українська" },
  { code: "pl", label: "PL", name: "Polski" },
  { code: "en", label: "EN", name: "English" },
  { code: "ru", label: "RU", name: "Русский" },
];

export type CategoryKey =
  | "all"
  | "photo"
  | "drone"
  | "fpv"
  | "video"
  | "podcasts"
  | "streams";

type TranslationDict = {
  brand: {
    firstName: string;
    lastName: string;
    fullName: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    services: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
  };
  hero: {
    badge: string;
    greeting: string;
    name: string;
    role1: string;
    role2: string;
    role3: string;
    pill1: string;
    pill2: string;
    pill3: string;
    cta: string;
    scrollDown: string;
    scrollAria: string;
  };
  about: {
    titleStart: string;
    titleAccent: string;
    p1: string;
    p2: string;
    facts: { value: string; label: string }[];
    photoTitle: string;
    photoHint: string;
  };
  portfolio: {
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    badgeCase: string;
    closeModal: string;
    categories: Record<CategoryKey, string>;
    projects: {
      id: number;
      categoryKey: Exclude<CategoryKey, "all">;
      title: string;
      description: string;
    }[];
  };
  skills: {
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    eqTitleStart: string;
    eqTitleAccent: string;
    eqSubtitle: string;
    items: { title: string; subtitle: string }[];
    equipment: { title: string; subtitle: string }[];
  };
  services: {
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    items: { title: string; desc: string; price: string }[];
    note: string;
    cta: string;
  };
  process: {
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    steps: { title: string; desc: string }[];
  };
  contact: {
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    infoTitle: string;
    locationLabel: string;
    socialTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    mailtoSubjectPrefix: string;
    mailtoOpenedMsg: string;
  };
  footer: {
    rights: string;
  };
};

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  uk: {
    brand: {
      firstName: "Іван",
      lastName: "Доник",
      fullName: "Іван Доник",
    },
    nav: {
      home: "Головна",
      about: "Про мене",
      projects: "Проєкти",
      skills: "Навички",
      services: "Послуги",
      contact: "Контакти",
      cta: "Написати мені",
      openMenu: "Відкрити меню",
      closeMenu: "Закрити меню",
      mainNavLabel: "Основна навігація",
    },
    hero: {
      badge: "Відкритий до нових проєктів",
      greeting: "Привіт, я",
      name: "Іван Доник",
      role1: "Фотограф",
      role2: "Відеограф",
      role3: "Оператор дрона",
      pill1: "Фотографія",
      pill2: "Відео та монтаж",
      pill3: "Дрон & FPV (CopterGeek)",
      cta: "Переглянути проєкти",
      scrollDown: "Гортайте вниз",
      scrollAria: "Прокрутити до розділу Про мене",
    },
    about: {
      titleStart: "Про",
      titleAccent: "мене",
      p1: "Медіаспеціаліст у Варшаві, живу та працюю в Польщі з 2017 року. Спеціалізуюся на фоторепортажах і фотосесіях, відеозйомці та монтажі, а також на аеро- і FPV-зйомці.",
      p2: "Маю ліцензію оператора дрона A2 (ULC) та розвиваю дрон-напрям під брендом CopterGeek. Працюю з нерухомістю, архітектурою, подіями, сімейними сесіями, подкастами та прямими трансляціями до 4 камер.",
      facts: [
        { value: "Варшава", label: "Польща, з 2017 року" },
        { value: "ULC A2", label: "Ліцензія дрона" },
        { value: "CopterGeek", label: "Дрон і FPV-напрям" },
      ],
      photoTitle: "Іван Доник",
      photoHint: "Додайте портретне фото у public/images/ та підключіть у About.tsx",
    },
    portfolio: {
      titleStart: "Напрями",
      titleAccent: "робіт",
      subtitle: "Ключові формати зйомок — натисніть на картку, щоб дізнатися більше",
      badgeCase: "Напрям",
      closeModal: "Закрити",
      categories: {
        all: "Всі",
        photo: "Фото",
        drone: "Дрон",
        fpv: "FPV",
        video: "Відео",
        podcasts: "Подкасти",
        streams: "Трансляції",
      },
      projects: [
        {
          id: 1,
          categoryKey: "photo",
          title: "Фоторепортажі подій",
          description:
            "Репортажна зйомка подій, портретні та сімейні сесії у Варшаві з ретушшю та кольорокорекцією.",
        },
        {
          id: 2,
          categoryKey: "drone",
          title: "Дрон-зйомка нерухомості",
          description:
            "Аерозйомка нерухомості, архітектури та подій із дотриманням вимог ліцензії ULC A2 (бренд CopterGeek).",
        },
        {
          id: 3,
          categoryKey: "fpv",
          title: "FPV-зйомка",
          description:
            "Динамічні FPV-прольоти для об'єктів нерухомості, архітектури та подій на DJI Avata 2, Avata 360 і GEPRC Vapor D6.",
        },
        {
          id: 4,
          categoryKey: "video",
          title: "Відеомонтаж",
          description:
            "Відеозйомка на Panasonic Lumix S5IIX та монтаж і кольорокорекція в DaVinci Resolve.",
        },
        {
          id: 5,
          categoryKey: "podcasts",
          title: "Подкасти",
          description:
            "Зйомка, запис, постановка світла та монтаж відеоподкастів.",
        },
        {
          id: 6,
          categoryKey: "streams",
          title: "Прямі трансляції",
          description:
            "Організація багатокамерних стрімів (до 4 камер) і гібридних подій.",
        },
      ],
    },
    skills: {
      titleStart: "Мої",
      titleAccent: "Навички",
      subtitle: "Основні напрями та робочі інструменти",
      eqTitleStart: "Моя",
      eqTitleAccent: "Техніка",
      eqSubtitle: "Обладнання, з яким я працюю на зйомках",
      items: [
        { title: "Фотографія", subtitle: "Репортаж, портрети, сімейні сесії, ретуш і колір" },
        { title: "Відеомонтаж", subtitle: "DaVinci Resolve, кольорокорекція" },
        { title: "Дрон-зйомка", subtitle: "Ліцензія A2 (ULC), CopterGeek, FPV" },
        { title: "Подкасти", subtitle: "Запис та монтаж відеоподкастів" },
        { title: "Стріми і гібридні трансляції", subtitle: "Прямі трансляції до 4 камер" },
        { title: "Постановка світла", subtitle: "Студійні та виїзні схеми освітлення" },
      ],
      equipment: [
        { title: "Panasonic Lumix S5IIX", subtitle: "Повнокадрова фото- та відеокамера" },
        { title: "DJI Action 5 Pro", subtitle: "Екшн-камера для POV і динамічних кадрів" },
        { title: "DJI Air 3", subtitle: "Аерозйомка нерухомості та подій" },
        { title: "DJI Avata 2", subtitle: "Cinewhoop FPV-дрон" },
        { title: "DJI Avata 360", subtitle: "FPV-зйомка 360°" },
        { title: "GEPRC Vapor D6 (FPV)", subtitle: "Кастомний FPV-дрон для динамічних кадрів" },
      ],
    },
    services: {
      titleStart: "Мої",
      titleAccent: "Послуги",
      subtitle: "Зйомка і монтаж під ключ — Варшава і вся Польща. Ціни стартові, точну вартість рахую під задачу.",
      items: [
        { title: "Нерухомість з дрона", desc: "Фото і відео будинків, квартир і ділянок з повітря. Ліцензований пілот A2.", price: "від 500 zł" },
        { title: "Події", desc: "Фоторепортаж і відео з конференцій, церемоній та фірмових подій.", price: "від 800 zł" },
        { title: "FPV / динаміка", desc: "Динамічні FPV-прольоти для бізнесу, спорту й реклами. One-take всередині приміщень.", price: "від 800 zł" },
        { title: "Фотосесії", desc: "Портрети, сімейні та бізнес-сесії. Студійне світло і локації.", price: "від 500 zł" },
        { title: "Монтаж відео", desc: "Рілси з субтитрами, YouTube, корпоративні фільми. DaVinci Resolve.", price: "від 100 zł" },
      ],
      note: "Потрібна інша задача? Напишіть — порахую індивідуально.",
      cta: "Запитати ціну",
    },
    process: {
      titleStart: "Як це",
      titleAccent: "працює",
      subtitle: "Прозорий процес без сюрпризів у ціні.",
      steps: [
        { title: "Запит і оцінка", desc: "Опишіть задачу — за 24 години повернуся з точною ціною. Оцінка безкоштовна і ні до чого не зобов'язує." },
        { title: "Бронювання дати", desc: "Завдаток 30–50% фіксує дату і ціну. Решта — тільки після здачі готового матеріалу." },
        { title: "Зйомка", desc: "Приїжджаю з усією технікою і працюємо за планом. Для дрона сам стежу за погодою — у разі нельотної переносимо безкоштовно." },
        { title: "Здача", desc: "Готові фото і відео у погоджений термін. У ціні 1–2 раунди правок і фактура." },
      ],
    },
    contact: {
      titleStart: "Зв'яжіться зі",
      titleAccent: "мною",
      subtitle: "Варшава, Польща — напишіть мені, щоб обговорити вашу зйомку чи проєкт.",
      infoTitle: "Контактні дані",
      locationLabel: "Варшава, Польща",
      socialTitle: "Соціальні мережі",
      nameLabel: "Ваше ім'я",
      namePlaceholder: "Ваше ім'я",
      emailLabel: "Ваш Email",
      emailPlaceholder: "name@email.com",
      messageLabel: "Повідомлення",
      messagePlaceholder: "Опишіть ваш проєкт, дату або формат зйомки...",
      submit: "Написати на пошту",
      mailtoSubjectPrefix: "Запит із портфоліо від",
      mailtoOpenedMsg:
        "Відкрито ваш поштовий клієнт із заповненим листом на i.donyk98@gmail.com. Якщо клієнт не відкрився, напишіть напряму на i.donyk98@gmail.com.",
    },
    footer: {
      rights: "Іван Доник. Варшава, Польща.",
    },
  },

  pl: {
    brand: {
      firstName: "Ivan",
      lastName: "Donyk",
      fullName: "Ivan Donyk",
    },
    nav: {
      home: "Start",
      about: "O mnie",
      projects: "Projekty",
      skills: "Umiejętności",
      services: "Usługi",
      contact: "Kontakt",
      cta: "Napisz do mnie",
      openMenu: "Otwórz menu",
      closeMenu: "Zamknij menu",
      mainNavLabel: "Główna nawigacja",
    },
    hero: {
      badge: "Otwarty na nowe projekty",
      greeting: "Cześć, jestem",
      name: "Ivan Donyk",
      role1: "Fotograf",
      role2: "Filmowiec",
      role3: "Operator drona",
      pill1: "Fotografia",
      pill2: "Wideo i montaż",
      pill3: "Dron & FPV (CopterGeek)",
      cta: "Zobacz projekty",
      scrollDown: "Przewiń w dół",
      scrollAria: "Przewiń do sekcji O mnie",
    },
    about: {
      titleStart: "O",
      titleAccent: "mnie",
      p1: "Specjalista ds. mediów w Warszawie, mieszkam i pracuję w Polsce od 2017 roku. Specjalizuję się w fotoreportażach i sesjach zdjęciowych, filmowaniu i montażu oraz ujęciach z drona i FPV.",
      p2: "Posiadam licencję operatora drona A2 (ULC) i rozwijam projekt dronowy CopterGeek. Pracuję przy nieruchomościach, architekturze, wydarzeniach, sesjach rodzinnych, podcastach oraz transmisjach na żywo do 4 kamer.",
      facts: [
        { value: "Warszawa", label: "Polska, od 2017 roku" },
        { value: "ULC A2", label: "Licencja drona" },
        { value: "CopterGeek", label: "Drony i FPV" },
      ],
      photoTitle: "Ivan Donyk",
      photoHint: "Dodaj zdjęcie portretowe do public/images/ i podłącz w About.tsx",
    },
    portfolio: {
      titleStart: "Obszary",
      titleAccent: "realizacji",
      subtitle: "Główne formaty pracy — kliknij kartę, aby zobaczyć szczegóły",
      badgeCase: "Kierunek",
      closeModal: "Zamknij",
      categories: {
        all: "Wszystkie",
        photo: "Foto",
        drone: "Dron",
        fpv: "FPV",
        video: "Wideo",
        podcasts: "Podcasty",
        streams: "Transmisje",
      },
      projects: [
        {
          id: 1,
          categoryKey: "photo",
          title: "Fotoreportaże z wydarzeń",
          description:
            "Reportaże eventowe, sesje portretowe i rodzinne w Warszawie z retuszem oraz koloryzacją.",
        },
        {
          id: 2,
          categoryKey: "drone",
          title: "Ujęcia nieruchomości z drona",
          description:
            "Zdjęcia i filmy lotnicze nieruchomości, architektury oraz wydarzeń z licencją ULC A2 (CopterGeek).",
        },
        {
          id: 3,
          categoryKey: "fpv",
          title: "Ujęcia FPV",
          description:
            "Dynamiczne przeloty FPV dla nieruchomości, architektury i wydarzeń na DJI Avata 2, Avata 360 oraz GEPRC Vapor D6.",
        },
        {
          id: 4,
          categoryKey: "video",
          title: "Montaż wideo",
          description:
            "Filmowanie kamerą Panasonic Lumix S5IIX oraz montaż i koloryzacja w DaVinci Resolve.",
        },
        {
          id: 5,
          categoryKey: "podcasts",
          title: "Podcasty",
          description:
            "Nagrywanie wideo i audio, ustawienie oświetlenia oraz montaż podcastów.",
        },
        {
          id: 6,
          categoryKey: "streams",
          title: "Transmisje na żywo",
          description:
            "Realizacja wielokamerowych streamów (do 4 kamer) i wydarzeń hybrydowych.",
        },
      ],
    },
    skills: {
      titleStart: "Moje",
      titleAccent: "Umiejętności",
      subtitle: "Główne specjalizacje i narzędzia pracy",
      eqTitleStart: "Mój",
      eqTitleAccent: "Sprzęt",
      eqSubtitle: "Sprzęt, na którym pracuję podczas realizacji",
      items: [
        { title: "Fotografia", subtitle: "Reportaż, portrety, sesje rodzinne, retusz i kolor" },
        { title: "Montaż wideo", subtitle: "DaVinci Resolve, koloryzacja" },
        { title: "Filmowanie dronem", subtitle: "Licencja A2 (ULC), CopterGeek, FPV" },
        { title: "Podcasty", subtitle: "Nagrywanie i montaż podcastów wideo" },
        { title: "Streamy i transmisje hybrydowe", subtitle: "Transmisje na żywo do 4 kamer" },
        { title: "Oświetlenie planu", subtitle: "Zestawy studyjne i plenerowe" },
      ],
      equipment: [
        { title: "Panasonic Lumix S5IIX", subtitle: "Pełnoklatkowy aparat foto i wideo" },
        { title: "DJI Action 5 Pro", subtitle: "Kamera sportowa do ujęć POV i dynamiki" },
        { title: "DJI Air 3", subtitle: "Ujęcia lotnicze nieruchomości i wydarzeń" },
        { title: "DJI Avata 2", subtitle: "Dron FPV typu cinewhoop" },
        { title: "DJI Avata 360", subtitle: "Filmowanie FPV 360°" },
        { title: "GEPRC Vapor D6 (FPV)", subtitle: "Dron FPV do dynamicznych ujęć" },
      ],
    },
    services: {
      titleStart: "Moje",
      titleAccent: "Usługi",
      subtitle: "Zdjęcia, film i montaż pod klucz — Warszawa i cała Polska. Ceny startowe, dokładną wycenę przygotuję pod konkretne zadanie.",
      items: [
        { title: "Nieruchomości z drona", desc: "Zdjęcia i filmy domów, mieszkań i działek z powietrza. Licencjonowany pilot A2.", price: "od 500 zł" },
        { title: "Wydarzenia", desc: "Reportaż zdjęciowy i film z konferencji, ceremonii i eventów firmowych.", price: "od 800 zł" },
        { title: "FPV / dynamika", desc: "Dynamiczne przeloty FPV dla biznesu, sportu i reklamy. One-take we wnętrzach.", price: "od 800 zł" },
        { title: "Sesje zdjęciowe", desc: "Portrety, sesje rodzinne i biznesowe. Światło studyjne i plenery.", price: "od 500 zł" },
        { title: "Montaż wideo", desc: "Rolki z napisami, YouTube, filmy firmowe. DaVinci Resolve.", price: "od 100 zł" },
      ],
      note: "Inne zadanie? Napisz — wycenię indywidualnie.",
      cta: "Zapytaj o cenę",
    },
    process: {
      titleStart: "Jak to",
      titleAccent: "działa",
      subtitle: "Przejrzysty proces, bez niespodzianek w cenie.",
      steps: [
        { title: "Zapytanie i wycena", desc: "Opisz zadanie — w 24 godziny wrócę z dokładną ceną. Wycena jest bezpłatna i do niczego nie zobowiązuje." },
        { title: "Rezerwacja terminu", desc: "Zaliczka 30–50% rezerwuje termin i cenę. Reszta dopiero po oddaniu gotowego materiału." },
        { title: "Sesja / nagrania", desc: "Przyjeżdżam z całym sprzętem i pracujemy według planu. Przy dronie sam pilnuję pogody — przy nielotnej przenosimy bezpłatnie." },
        { title: "Oddanie materiału", desc: "Gotowe zdjęcia i filmy w ustalonym terminie. W cenie 1–2 rundy poprawek i faktura." },
      ],
    },
    contact: {
      titleStart: "Skontaktuj się ze",
      titleAccent: "mną",
      subtitle: "Warszawa, Polska — napisz, aby omówić Twój projekt lub termin realizacji.",
      infoTitle: "Dane kontaktowe",
      locationLabel: "Warszawa, Polska",
      socialTitle: "Media społecznościowe",
      nameLabel: "Twoje imię",
      namePlaceholder: "Twoje imię",
      emailLabel: "Twój Email",
      emailPlaceholder: "name@email.com",
      messageLabel: "Wiadomość",
      messagePlaceholder: "Opisz swój projekt, termin lub format realizacji...",
      submit: "Napisz e-mail",
      mailtoSubjectPrefix: "Zapytanie z portfolio od",
      mailtoOpenedMsg:
        "Otwarto program pocztowy z przygotowaną wiadomością do i.donyk98@gmail.com. Jeśli okno się nie pojawiło, napisz bezpośrednio na i.donyk98@gmail.com.",
    },
    footer: {
      rights: "Ivan Donyk. Warszawa, Polska.",
    },
  },

  en: {
    brand: {
      firstName: "Ivan",
      lastName: "Donyk",
      fullName: "Ivan Donyk",
    },
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      services: "Services",
      contact: "Contact",
      cta: "Get in touch",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mainNavLabel: "Main navigation",
    },
    hero: {
      badge: "Available for new projects",
      greeting: "Hi, I'm",
      name: "Ivan Donyk",
      role1: "Photographer",
      role2: "Videographer",
      role3: "Drone Operator",
      pill1: "Photography",
      pill2: "Video & Editing",
      pill3: "Drone & FPV (CopterGeek)",
      cta: "View Projects",
      scrollDown: "Scroll down",
      scrollAria: "Scroll to About section",
    },
    about: {
      titleStart: "About",
      titleAccent: "me",
      p1: "Media specialist based in Warsaw, living and working in Poland since 2017. I specialize in event photography and photo sessions, video production and editing, as well as aerial drone and FPV filming.",
      p2: "Licensed drone operator (ULC A2) running the drone direction under the CopterGeek brand. I work across real estate, architecture, events, family sessions, podcasts, and live streaming up to 4 cameras.",
      facts: [
        { value: "Warsaw", label: "Poland, since 2017" },
        { value: "ULC A2", label: "Drone license" },
        { value: "CopterGeek", label: "Drone & FPV brand" },
      ],
      photoTitle: "Ivan Donyk",
      photoHint: "Add your portrait image to public/images/ and update About.tsx",
    },
    portfolio: {
      titleStart: "Work",
      titleAccent: "Directions",
      subtitle: "Core production formats — click any card to learn more",
      badgeCase: "Service",
      closeModal: "Close",
      categories: {
        all: "All",
        photo: "Photo",
        drone: "Drone",
        fpv: "FPV",
        video: "Video",
        podcasts: "Podcasts",
        streams: "Live Streams",
      },
      projects: [
        {
          id: 1,
          categoryKey: "photo",
          title: "Event Photojournalism",
          description:
            "Event coverage, portrait, and family photo sessions in Warsaw with retouching and color grading.",
        },
        {
          id: 2,
          categoryKey: "drone",
          title: "Real Estate Drone Filming",
          description:
            "Aerial photography and video for real estate, architecture, and events under ULC A2 license (CopterGeek).",
        },
        {
          id: 3,
          categoryKey: "fpv",
          title: "FPV Filming",
          description:
            "Dynamic FPV flythroughs for real estate, architecture, and events using DJI Avata 2, Avata 360, and GEPRC Vapor D6.",
        },
        {
          id: 4,
          categoryKey: "video",
          title: "Video Editing",
          description:
            "Filming on Panasonic Lumix S5IIX with editing and color grading in DaVinci Resolve.",
        },
        {
          id: 5,
          categoryKey: "podcasts",
          title: "Podcasts",
          description:
            "Video & audio podcast recording, lighting setup, and post-production.",
        },
        {
          id: 6,
          categoryKey: "streams",
          title: "Live Streaming",
          description:
            "Multi-camera live broadcasts (up to 4 cameras) and hybrid event streaming.",
        },
      ],
    },
    skills: {
      titleStart: "My",
      titleAccent: "Skills",
      subtitle: "Core production skills and workflows",
      eqTitleStart: "My",
      eqTitleAccent: "Gear",
      eqSubtitle: "Equipment I use on set and in the air",
      items: [
        { title: "Photography", subtitle: "Reportage, portraits, family sessions, retouching & color" },
        { title: "Video Editing", subtitle: "DaVinci Resolve, color grading" },
        { title: "Drone Filming", subtitle: "A2 license (ULC), CopterGeek, FPV" },
        { title: "Podcasts", subtitle: "Video podcast recording and editing" },
        { title: "Live & Hybrid Streaming", subtitle: "Multi-camera streams up to 4 cameras" },
        { title: "Lighting Setup", subtitle: "Studio and on-location lighting" },
      ],
      equipment: [
        { title: "Panasonic Lumix S5IIX", subtitle: "Full-frame photo & video camera" },
        { title: "DJI Action 5 Pro", subtitle: "Action camera for POV and dynamic shots" },
        { title: "DJI Air 3", subtitle: "Real estate & event aerial drone" },
        { title: "DJI Avata 2", subtitle: "Cinewhoop FPV drone" },
        { title: "DJI Avata 360", subtitle: "360° FPV aerial filming" },
        { title: "GEPRC Vapor D6 (FPV)", subtitle: "Custom FPV drone for dynamic shots" },
      ],
    },
    services: {
      titleStart: "My",
      titleAccent: "Services",
      subtitle: "Photo, video and editing, end to end — Warsaw and across Poland. Starting prices; the exact quote depends on the task.",
      items: [
        { title: "Real estate drone", desc: "Aerial photo and video of houses, apartments and plots. Licensed A2 pilot.", price: "from 500 zł" },
        { title: "Events", desc: "Photo reportage and video of conferences, ceremonies and corporate events.", price: "from 800 zł" },
        { title: "FPV / dynamic", desc: "Dynamic FPV fly-throughs for business, sport and advertising. Indoor one-takes.", price: "from 800 zł" },
        { title: "Photo sessions", desc: "Portraits, family and business sessions. Studio lighting and locations.", price: "from 500 zł" },
        { title: "Video editing", desc: "Reels with captions, YouTube, corporate films. DaVinci Resolve.", price: "from 100 zł" },
      ],
      note: "Something else in mind? Message me for a custom quote.",
      cta: "Ask for a quote",
    },
    process: {
      titleStart: "How it",
      titleAccent: "works",
      subtitle: "A transparent process with no price surprises.",
      steps: [
        { title: "Request & quote", desc: "Describe your task — within 24 hours I'll come back with an exact price. The quote is free and non-binding." },
        { title: "Booking the date", desc: "A 30–50% deposit locks in the date and the price. The rest is due only after delivery." },
        { title: "The shoot", desc: "I arrive with all the gear and we follow the plan. For drone work I watch the weather myself — if it's not flyable, we reschedule for free." },
        { title: "Delivery", desc: "Finished photos and video by the agreed deadline. 1–2 revision rounds and an invoice included." },
      ],
    },
    contact: {
      titleStart: "Get in",
      titleAccent: "touch",
      subtitle: "Warsaw, Poland — reach out to discuss your shoot or project.",
      infoTitle: "Contact details",
      locationLabel: "Warsaw, Poland",
      socialTitle: "Social media",
      nameLabel: "Your name",
      namePlaceholder: "Your name",
      emailLabel: "Your Email",
      emailPlaceholder: "name@email.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project, date, or shoot format...",
      submit: "Send via Email",
      mailtoSubjectPrefix: "Portfolio inquiry from",
      mailtoOpenedMsg:
        "Your email app has been opened with a draft to i.donyk98@gmail.com. If it didn't open, email i.donyk98@gmail.com directly.",
    },
    footer: {
      rights: "Ivan Donyk. Warsaw, Poland.",
    },
  },

  ru: {
    brand: {
      firstName: "Иван",
      lastName: "Доник",
      fullName: "Иван Доник",
    },
    nav: {
      home: "Главная",
      about: "Обо мне",
      projects: "Проекты",
      skills: "Навыки",
      services: "Услуги",
      contact: "Контакты",
      cta: "Написать мне",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      mainNavLabel: "Основная навигация",
    },
    hero: {
      badge: "Открыт к новым проектам",
      greeting: "Привет, я",
      name: "Иван Доник",
      role1: "Фотограф",
      role2: "Видеограф",
      role3: "Оператор дрона",
      pill1: "Фотография",
      pill2: "Видео и монтаж",
      pill3: "Дрон & FPV (CopterGeek)",
      cta: "Смотреть проекты",
      scrollDown: "Листайте вниз",
      scrollAria: "Прокрутить к разделу Обо мне",
    },
    about: {
      titleStart: "Обо",
      titleAccent: "мне",
      p1: "Медиаспециалист в Варшаве, живу и работаю в Польше с 2017 года. Специализируюсь на фоторепортажах и фотосессиях, видеосъёмке и монтаже, а также на аэро- и FPV-съёмке.",
      p2: "Имею лицензию оператора дрона A2 (ULC) и развиваю дрон-направление под брендом CopterGeek. Работаю с недвижимостью, архитектурой, событиями, семейными сессиями, подкастами и прямыми трансляциями до 4 камер.",
      facts: [
        { value: "Варшава", label: "Польша, с 2017 года" },
        { value: "ULC A2", label: "Лицензия дрона" },
        { value: "CopterGeek", label: "Дрон и FPV-направление" },
      ],
      photoTitle: "Иван Доник",
      photoHint: "Добавьте портретное фото в public/images/ и укажите в About.tsx",
    },
    portfolio: {
      titleStart: "Направления",
      titleAccent: "работ",
      subtitle: "Основные форматы съёмок — нажмите на карточку, чтобы узнать подробнее",
      badgeCase: "Направление",
      closeModal: "Закрыть",
      categories: {
        all: "Все",
        photo: "Фото",
        drone: "Дрон",
        fpv: "FPV",
        video: "Видео",
        podcasts: "Подкасты",
        streams: "Трансляции",
      },
      projects: [
        {
          id: 1,
          categoryKey: "photo",
          title: "Фоторепортажи событий",
          description:
            "Репортажная съёмка событий, портретные и семейные сессии в Варшаве с ретушью и цветокоррекцией.",
        },
        {
          id: 2,
          categoryKey: "drone",
          title: "Дрон-съёмка недвижимости",
          description:
            "Аэросъёмка недвижимости, архитектуры и событий с лицензией ULC A2 (бренд CopterGeek).",
        },
        {
          id: 3,
          categoryKey: "fpv",
          title: "FPV-съёмка",
          description:
            "Динамичные FPV-пролёты для недвижимости, архитектуры и событий на DJI Avata 2, Avata 360 и GEPRC Vapor D6.",
        },
        {
          id: 4,
          categoryKey: "video",
          title: "Видеомонтаж",
          description:
            "Видеосъёмка на Panasonic Lumix S5IIX, монтаж и цветокоррекция в DaVinci Resolve.",
        },
        {
          id: 5,
          categoryKey: "podcasts",
          title: "Подкасты",
          description:
            "Съёмка, запись, постановка света и монтаж видеоподкастов.",
        },
        {
          id: 6,
          categoryKey: "streams",
          title: "Прямые трансляции",
          description:
            "Организация многокамерных стримов (до 4 камер) и гибридных событий.",
        },
      ],
    },
    skills: {
      titleStart: "Мои",
      titleAccent: "Навыки",
      subtitle: "Основные направления и рабочие инструменты",
      eqTitleStart: "Моя",
      eqTitleAccent: "Техника",
      eqSubtitle: "Оборудование, с которым я работаю на съёмках",
      items: [
        { title: "Фотография", subtitle: "Репортаж, портреты, семейные сессии, ретушь и цвет" },
        { title: "Видеомонтаж", subtitle: "DaVinci Resolve, цветокоррекция" },
        { title: "Дрон-съёмка", subtitle: "Лицензия A2 (ULC), CopterGeek, FPV" },
        { title: "Подкасты", subtitle: "Запись и монтаж видеоподкастов" },
        { title: "Стримы и гибридные трансляции", subtitle: "Прямые трансляции до 4 камер" },
        { title: "Постановка света", subtitle: "Студийные и выездные схемы освещения" },
      ],
      equipment: [
        { title: "Panasonic Lumix S5IIX", subtitle: "Полнокадровая фото- и видеокамера" },
        { title: "DJI Action 5 Pro", subtitle: "Экшн-камера для POV и динамичных кадров" },
        { title: "DJI Air 3", subtitle: "Аэросъёмка недвижимости и событий" },
        { title: "DJI Avata 2", subtitle: "Cinewhoop FPV-дрон" },
        { title: "DJI Avata 360", subtitle: "FPV-съёмка 360°" },
        { title: "GEPRC Vapor D6 (FPV)", subtitle: "Кастомный FPV-дрон для динамичных кадров" },
      ],
    },
    services: {
      titleStart: "Мои",
      titleAccent: "Услуги",
      subtitle: "Съёмка и монтаж под ключ — Варшава и вся Польша. Цены стартовые, точную стоимость считаю под задачу.",
      items: [
        { title: "Недвижимость с дрона", desc: "Фото и видео домов, квартир и участков с воздуха. Лицензированный пилот A2.", price: "от 500 zł" },
        { title: "Мероприятия", desc: "Фоторепортаж и видео с конференций, церемоний и корпоративных событий.", price: "от 800 zł" },
        { title: "FPV / динамика", desc: "Динамичные FPV-пролёты для бизнеса, спорта и рекламы. One-take в помещениях.", price: "от 800 zł" },
        { title: "Фотосессии", desc: "Портреты, семейные и бизнес-сессии. Студийный свет и локации.", price: "от 500 zł" },
        { title: "Монтаж видео", desc: "Рилсы с субтитрами, YouTube, корпоративные фильмы. DaVinci Resolve.", price: "от 100 zł" },
      ],
      note: "Нужна другая задача? Напишите — посчитаю индивидуально.",
      cta: "Спросить цену",
    },
    process: {
      titleStart: "Как это",
      titleAccent: "работает",
      subtitle: "Прозрачный процесс без сюрпризов в цене.",
      steps: [
        { title: "Запрос и оценка", desc: "Опишите задачу — за 24 часа вернусь с точной ценой. Оценка бесплатная и ни к чему не обязывает." },
        { title: "Бронирование даты", desc: "Задаток 30–50% фиксирует дату и цену. Остаток — только после сдачи готового материала." },
        { title: "Съёмка", desc: "Приезжаю со всей техникой и работаем по плану. Для дрона сам слежу за погодой — при нелётной переносим бесплатно." },
        { title: "Сдача", desc: "Готовые фото и видео в согласованный срок. В цене 1–2 раунда правок и фактура." },
      ],
    },
    contact: {
      titleStart: "Свяжитесь со",
      titleAccent: "мной",
      subtitle: "Варшава, Польша — напишите мне, чтобы обсудить вашу съёмку или проект.",
      infoTitle: "Контактные данные",
      locationLabel: "Варшава, Польша",
      socialTitle: "Социальные сети",
      nameLabel: "Ваше имя",
      namePlaceholder: "Ваше имя",
      emailLabel: "Ваш Email",
      emailPlaceholder: "name@email.com",
      messageLabel: "Сообщение",
      messagePlaceholder: "Расскажите о вашем проекте, дате или формате съёмки...",
      submit: "Написать на почту",
      mailtoSubjectPrefix: "Запрос с портфолио от",
      mailtoOpenedMsg:
        "Открыт ваш почтовый клиент с заполненным письмом на i.donyk98@gmail.com. Если клиент не открылся, напишите напрямую на i.donyk98@gmail.com.",
    },
    footer: {
      rights: "Иван Доник. Варшава, Польша.",
    },
  },
};

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDict;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "uk",
  setLang: () => {},
  t: TRANSLATIONS.uk,
});

const LANG_STORAGE_KEY = "portfolio_lang";
const LANG_EVENT = "portfolio-lang-change";

function subscribeToLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLangSnapshot(): Language {
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
  return saved && saved in TRANSLATIONS ? saved : "uk";
}

function getServerLangSnapshot(): Language {
  return "uk";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeToLang,
    getLangSnapshot,
    getServerLangSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Language) => {
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
    window.dispatchEvent(new Event(LANG_EVENT));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
