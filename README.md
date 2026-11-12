# Эталонные концессии — сайт

Vite + React + TypeScript · GSAP/ScrollTrigger · Framer Motion · Lenis

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # сборка в dist/
npm run images -- "<папка с исходными фото>"   # сжать фото в public/images (webp, ≤2200px)
```

## Структура

```
src/
  data/         контент: projects.ts, team.ts, site.ts (контакты, цифры, услуги, этапы)
                russiaMap.ts — контур и точки карты (сгенерировано из Natural Earth, не править руками)
  components/   переиспользуемое: RevealText, RevealImage, Marquee, Magnetic, Counter,
                Header + Menu, Preloader, PageTransition, Footer, SectionRail
  components/svg/  рисунки: CampusDrawing (чертёж кампуса), RussiaMap, Lifecycle (схема BOT),
                LineIcon (линейные иконки), Logo
  sections/     блоки главной: Hero, About + Stats, Geography, Terms, Services, Stages,
                Gallery, TeamPreview, Partners
  pages/        Home, Projects (?type=campus|camp), ProjectDetail (/projects/:slug), Team, NotFound
  providers/    SmoothScroll (Lenis ↔ ScrollTrigger), AppReady (сигнал «прелоадер ушёл»)
public/images/  оптимизированные фото
```

Тексты и фото меняются в `src/data/*`, вёрстку трогать не нужно.
Новый проект — новый объект в `projects.ts` (с `city` — ключом точки на карте и `term` — сроком),
страница `/projects/<slug>` и метка на карте появятся сами.

## Дизайн

Палитра: бумага `#F3F4F1`, бетон `#D5D8D2`, ель `#14251F`, мох `#5E7A63`, охра `#C8962B` (линии и метки, не текст).
Шрифт — Geologica. Тона секций: классы `tone-paper`, `tone-concrete`, `tone-dark`; шапка подстраивается сама.

## Анимации

- GSAP + плагины DrawSVG, SplitText, MotionPath (бесплатны с GSAP 3.13)
- `<RevealText trigger="scroll" | "ready">` — строки выезжают из-под маски (SplitText)
- элементы с классом `draw` внутри SVG рисуются линией (DrawSVG)
- `prefers-reduced-motion` уважается: бесконечные анимации не запускаются, текст виден сразу
