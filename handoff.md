# Отчет о сессии (Handoff) — 2026-03-14 (сессия #2)

**Последний коммит:** `6bdb8e6` — fix: mobile title max size, nav centered links, disable SSO protection
**Сайт LIVE:** https://cyberbaby.vercel.app
**Проект Vercel:** `cyberbabyangll` (алиас `cyberbaby.vercel.app` сохранён)
**Формат коммитов:** `cyberbaby claude last edit #N` (следующий: #2)

---

## Что изменилось (эта сессия)

| Файл | Суть |
|------|------|
| `styles.css:234-251` | Мобильный титл: `font-size: clamp(20px, 7.5vw, 36px)` — максимально крупный без переноса. `@media(<=380px)`: `clamp(14px, 5.6vw, 22px)` |
| `styles.css:883-902` | Мобильный навбар: `.n-logo { display: none }`, `.n-r { justify-content: center; width: 100% }` — Works/About/Contact по центру |
| Supabase `settings` (id=1) | Сброшены цвета орба на B&W: `bg:#060606, fg:#e8e4df, accent:#c4b5a4, orb:#e8e4df` |
| Vercel API | `ssoProtection: null` — SSO-защита отключена, сайт публичный |
| Vercel API | Проект переименован `competent-fermi` → `cyberbabyangll` |

---

## Почему принято такое решение
- Титл `7.5vw` = ~28px на 375px экране — это максимум для "CYBERBABYANGLL" (14 символов + letter-spacing) без переноса строки
- Навбар на моб: лого дублирует hero title, убрано для чистоты. Три ссылки по центру — минималистично
- `ssoProtection` (не `vercelAuthentication`) — правильное поле для Vercel v9 API. Предыдущая сессия пробовала `vercelAuthentication` и получала ошибку
- `cyberbaby.vercel.app` остался как алиас даже после переименования проекта — Vercel сохраняет старые алиасы

---

## Что решили НЕ менять
- Hamburger menu — пользователь явно отказался, предпочёл симметричные ссылки по центру
- Three.js шейдер орба — стабилен
- `supabase.js` data layer — без изменений
- Десктопная версия — только мобильные правки

---

## Тесты
- `npx vercel --prod` — деплой OK, READY
- Суррогатный deploy hook — CANCELED (Free tier отменяет дублирующие деплои)
- `git push` → `6bdb8e6` — запушен в `main`

---

## Журнал несоответствий / Подводные камни
1. Deploy hooks на Free tier ненадёжны — деплои CANCELED. Использовать `npx vercel --prod` для гарантированного деплоя
2. `cyberbaby` как имя проекта занято глобально — использован `cyberbabyangll`, но алиас `cyberbaby.vercel.app` работает
3. Dependabot alert (1 high) на GitHub — не исследовано
4. THREE.Clock deprecated — v0.183 рекомендует Timer
5. Base64 в `image` колонке — рассмотреть Storage при масштабировании
6. Font color admin применяет inline style к hero h1 — при сбросе настроек останется

---

## Как пользоваться

### URL
- **Посетитель:** https://cyberbaby.vercel.app
- **Админ-панель:** тройной клик на © внизу ИЛИ `#secret-admin` к URL

### Разработка
```bash
npm run dev              # localhost:5173
npm run build            # сборка
npx vercel --prod        # ручной деплой (надёжнее push)
git push origin main     # авто-деплой (может CANCEL на free tier)
```

### TODO на будущее
- [ ] Загрузить 4-6+ работ через админку для видимого zigzag-паттерна
- [ ] Загрузить ambient-трек через админку
- [ ] Мигрировать base64 → Supabase Storage
- [ ] Исправить Dependabot alert
- [ ] Удалить `server.js`
