# CYBERBABYANGLL — Gallery Site

## Tech Stack
| Layer | Tool |
|-------|------|
| Bundler | Vite |
| Animation | GSAP + ScrollTrigger |
| 3D/Graphics | Three.js (simplex noise orb shader) |
| Backend/DB | Supabase (PostgreSQL) |
| Styling | Plain CSS (CSS variables) |
| Deploy | Vercel (`cyberbaby.vercel.app`) |

## Commands
```bash
npm run dev          # Vite dev server (localhost:5173)
npm run build        # Production build
npx vercel --prod    # Manual deploy (reliable on free tier)
git push origin main # Auto-deploy (may CANCEL on free tier)
```

## Environment Variables (.env)
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anonymous key

## Architecture
```
index.html       # Single page (hero → series bar → gallery → about → contact → footer)
main.js          # All client logic (~800 lines): gallery render, viewer, admin, scroll, shader
styles.css       # All styles (~900 lines): responsive, animations, admin panel
supabase.js      # Data layer: fetchWorks, insertWork, updateWork, deleteWork, fetchSettings, saveSettings
vite.config.js   # Vite config
```

### Key Functions (main.js)
- `loadWorks()` → `fetchWorks()` → `renderAll()` — load gallery from Supabase
- `renderAll()` → `initDiagonalScroll()` — render items + setup scroll physics
- `openV()` / `navV()` / `closeV()` — image viewer with GSAP 3D transitions
- `addW()` → `compressImage()` → `insertWork()` — admin: add artwork (WebP compressed)
- `applySettings()` — applies colors to CSS vars + Three.js shader uniforms
- `randomColors()` — generates complementary palette, applies via `applySettings`

### Admin Panel
- Entry: `#secret-admin` in URL OR triple-click on footer ©
- Password: stored in `ADM_PASS` constant
- Features: CRUD works, color pickers, noise slider, font selectors, B&W reset, random palette

## Принципы разработки (12-Factor App & Agent)
1. **Конфигурация:** Все настройки читаются ИСКЛЮЧИТЕЛЬНО из ENV.
2. **Stateless Reducer:** Каждая итерация = чистая функция. Вход: код + задача. Выход: исправленный код.
3. **Compact Errors:** Не выводи весь лог. Читай последние 50 строк, анализируй, исправляй.
4. **Delete more than you add:** Выводи только diff, не полные файлы.

## Ralph Loop (Автономный цикл)
1. Читай задачу. Если велика — декомпозируй.
2. Внеси изменения → запусти билд/линтер → если упало — исправь.
3. COMPLETE + атомарный коммит (`scope: english description`) только при зеленом статусе.
4. Обнови Context Memory.

## Anti-Patterns
- Хардкод секретов в коде
- Модификация Three.js шейдера без прямого приказа
- Полные листинги файлов в чат (только diff)

## Known Issues / Gotchas
- `THREE.Clock` deprecated в v0.183 — рекомендуется Timer
- Base64 в `image` колонке Supabase — при масштабировании мигрировать на Storage
- Deploy hooks на Free tier Vercel ненадёжны — использовать `npx vercel --prod`
- Font color admin применяет inline style к hero h1 — при сбросе настроек останется
- ScrollTrigger `toggleActions: 'play none none none'` не срабатывает для элементов уже в viewport — нужен fallback (исправлено в Block 1)

---
# Context Memory
**Текущая фаза:** Блок 2 — Физика скролла и анимации
**Ключевые решения:**
- 2026-03-14: Block 1 fixed — `initDiagonalScroll` viewport fallback + `randomColors` immediate `applySettings`
- 2026-03-14: Supabase вместо Express (миграция завершена в предыдущих сессиях)
- 2026-03-14: GSAP ScrollTrigger для диагонального скролла (не CSS scroll-snap)
