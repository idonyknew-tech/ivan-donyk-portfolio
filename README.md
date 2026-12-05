# Іван Доник — Портфоліо (Варшава, Польща)

Сайт-портфоліо фотографа, відеографа, ліцензованого оператора дрона (ULC A2) та FPV-пілота (**CopterGeek**).  
Стек: Next.js 16 (Static Export), React 19, Tailwind CSS 4, GSAP + Lenis.

## Локальний запуск

```bash
npm install
npm run dev
```

Відкрийте у браузері: `http://localhost:3000`.

## Збірка (Static Export)

```bash
npm run build
```

Готові статичні файли для хостингу згенеруються у папку `out/`.

## Заміна фотографій

У папці `public/images/` зараз розміщені тимчасові темні градієнтні плейсхолдери. Замініть їх власними фото з тими самими іменами (рекомендовано формат `16:9`, наприклад `1600×900`):

- `public/images/project-01.jpg` — Фоторепортажі подій
- `public/images/project-02.jpg` — Дрон-зйомка нерухомості
- `public/images/project-03.jpg` — FPV-зйомка
- `public/images/project-04.jpg` — Відеомонтаж
- `public/images/project-05.jpg` — Подкасти
- `public/images/project-06.jpg` — Прямі трансляції

Портретне фото для блоку «Про мене» також можна покласти в `public/images/` та підключити у `src/components/About.tsx`.

## Деплой на GitHub Pages

Проєкт налаштований на автоматичний деплой через `.github/workflows/deploy.yml`:

1. Створіть репозиторій на GitHub (наприклад, `ivan-donyk-portfolio`) і запуште код у гілку `main`.
2. У налаштуваннях репозиторію перейдіть у **Settings → Pages → Build and deployment → Source** та оберіть **GitHub Actions**.
3. Якщо сайт відкриватиметься без власного домену за адресою `https://<username>.github.io/ivan-donyk-portfolio/`, задайте `const BASE_PATH = "/ivan-donyk-portfolio";` на початку `next.config.ts`.
4. Після пушу в `main` GitHub Actions автоматично збере статичну версію (`out/`) і опублікує сайт.
