/* =========================================================
   Подробные страницы проектов (project.html?id=…).
   Все факты — из README и кода репозиториев.
   ========================================================= */

const L = (ru, uz, en) => ({ ru, uz, en });

const CASES = {
  /* ------------------------------------------------------- Codov */
  codov: {
    teaser: L(
      "Онлайн-школа программирования: уроки, редактор кода, автотесты и AI-проверка работ.",
      "Onlayn dasturlash maktabi: darslar, kod muharriri, avtotestlar va AI-tekshiruv.",
      "Online coding school: lessons, a code editor, autotests and AI-reviewed submissions."
    ),
    problem: L(
      "Научить программированию с нуля на родном языке так, чтобы ученик много практиковался, учитель быстро проверял работы, а родители видели прогресс.",
      "Dasturlashni noldan ona tilida oʻrgatish: oʻquvchi koʻp amaliyot qilsin, oʻqituvchi ishlarni tez tekshirsin, ota-onalar esa natijani koʻrsin.",
      "Teach programming from scratch in the students' native language: plenty of practice, fast reviews for the teacher and visible progress for parents."
    ),
    solution: L(
      "Платформа, где ученик пишет код прямо в браузере и сразу видит результат. Работу проверяют автотесты и AI, учитель видит все сдачи в своём кабинете, а родитель — прогресс ребёнка.",
      "Oʻquvchi kodni bevosita brauzerda yozib, natijani darhol koʻradigan platforma. Ishni avtotestlar va AI tekshiradi, oʻqituvchi barcha topshiriqlarni oʻz kabinetida koʻradi, ota-ona esa farzandining natijasini.",
      "A platform where students write code right in the browser and see the result instantly. Autotests and AI check the work, the teacher sees every submission in a dashboard, and parents follow their child's progress."
    ),
    features: [
      L("Уроки и задания с редактором из трёх файлов и живым превью", "Darslar va uch faylli muharrir hamda jonli preview bilan topshiriqlar", "Lessons and tasks with a three-file editor and live preview"),
      L("Автотесты для проверки кода учеников", "Oʻquvchilar kodini tekshiruvchi avtotestlar", "Autotests that check student code"),
      L("AI-ревью на Gemini: оценка, ошибки и отзыв на двух языках", "Gemini AI-review: baho, xatolar va ikki tilda fikr", "Gemini AI review: grade, errors and feedback in two languages"),
      L("Запись того, как писался код — видно честность работы", "Kod qanday yozilganini yozib olish — ish halolligi koʻrinadi", "A recording of how the code was written — shows the work is genuine"),
      L("Чат ученика и учителя", "Oʻquvchi va oʻqituvchi chati", "Student–teacher chat"),
      L("Кабинеты учителя, ученика и родителя", "Oʻqituvchi, oʻquvchi va ota-ona kabinetlari", "Teacher, student and parent dashboards"),
      L("Интерфейс на узбекском и русском", "Oʻzbek va rus tilidagi interfeys", "Uzbek and Russian interface"),
    ],
    layers: [
      { name: L("Интерфейс", "Interfeys", "Interface"), tech: "Next.js 16 · Server Components · Tailwind 4", note: L("лендинг и три кабинета", "lending va uchta kabinet", "landing page and three dashboards") },
      { name: "Proxy", tech: "src/proxy.ts", note: L("сессии и доступ по ролям", "sessiyalar va rollar boʻyicha kirish", "sessions and role-based access") },
      { name: L("Логика", "Mantiq", "Logic"), tech: "Server Actions · src/lib", note: L("обучение, автотесты, чат, AI", "taʼlim, avtotestlar, chat, AI", "learning, autotests, chat, AI") },
      { name: L("Данные", "Maʼlumotlar", "Data"), tech: "PostgreSQL · Prisma 7", note: L("миграции применяются при деплое", "migratsiyalar deploy paytida qoʻllanadi", "migrations run on deploy") },
    ],
    side: { name: "AI", tech: "Gemini API", note: L("проверка работ", "ishlarni tekshirish", "submission review") },
    infra: L(
      "Свой сервер: Docker, Caddy с автоматическим HTTPS, ночные бэкапы базы (хранятся 14 дней).",
      "Shaxsiy server: Docker, avtomatik HTTPS bilan Caddy, bazaning tungi zaxira nusxalari (14 kun saqlanadi).",
      "Own server: Docker, Caddy with automatic HTTPS, nightly database backups (kept for 14 days)."
    ),
    role: L(
      "Основатель и единственный разработчик: продукт, интерфейс, база данных, сервер, деплой — и маркетинг школы.",
      "Asoschi va yagona dasturchi: mahsulot, interfeys, maʼlumotlar bazasi, server, deploy — va maktab marketingi.",
      "Founder and sole developer: product, UI, database, server, deployment — and the school's marketing."
    ),
  },

  /* ------------------------------------------------------- Codov Edu */
  "codov-edu": {
    teaser: L(
      "IT-академия: устройство и ремонт техники, практика, экзамен и сертификат, AI-наставник.",
      "IT-akademiya: texnika tuzilishi va taʼmiri, amaliyot, imtihon va sertifikat, AI-mentor.",
      "IT academy: how hardware works and how to fix it, practice, an exam and certificate, an AI mentor."
    ),
    problem: L(
      "Научить устройству и ремонту компьютеров и смартфонов через практику, а не только теорию — и удержать ученика до конца курса.",
      "Kompyuter va smartfonlar tuzilishi va taʼmirini nazariya emas, amaliyot orqali oʻrgatish — va oʻquvchini kurs oxirigacha ushlab qolish.",
      "Teach how computers and smartphones work and how to repair them through practice, not just theory — and keep students engaged to the end."
    ),
    solution: L(
      "Курс устроен как игра: практика в каждом уроке, тесты, повторение своих ошибок, XP и рейтинг. В конце — экзамен и сертификат, а AI-наставник всегда рядом.",
      "Kurs oʻyin kabi tuzilgan: har darsda amaliyot, testlar, oʻz xatolarini takrorlash, XP va reyting. Oxirida — imtihon va sertifikat, AI-mentor esa doim yonida.",
      "The course works like a game: practice in every lesson, quizzes, reviewing your own mistakes, XP and a leaderboard. It ends with an exam and a certificate, with an AI mentor always at hand."
    ),
    features: [
      L("6 курсов и 37 уроков на трёх языках", "Uch tilda 6 kurs va 37 dars", "6 courses and 37 lessons in three languages"),
      L("149 практических заданий пяти типов", "Besh turdagi 149 amaliy topshiriq", "149 practice tasks of five types"),
      L("249 вопросов, проверка на сервере, разбор ошибок", "249 savol, serverda tekshiruv, xatolar tahlili", "249 questions, server-side checking, mistake review"),
      L("Повторение ошибок по системе Лейтнера", "Xatolarni Leytner tizimi boʻyicha takrorlash", "Leitner spaced repetition of mistakes"),
      L("Итоговый экзамен и сертификат с проверкой по QR-коду", "Yakuniy imtihon va QR-kod orqali tekshiriladigan sertifikat", "Final exam and a QR-verifiable certificate"),
      L("AI-наставник на Gemini, знает открытый урок", "Ochiq darsni biladigan Gemini AI-mentor", "Gemini AI mentor that knows the open lesson"),
      L("Симулятор сборки ПК и 6 мини-игр", "Kompyuter yigʻish simulyatori va 6 ta mini-oʻyin", "PC-building simulator and 6 mini-games"),
      L("XP, уровни, 18 значков, рейтинг, PWA", "XP, darajalar, 18 nishon, reyting, PWA", "XP, levels, 18 badges, leaderboard, PWA"),
    ],
    layers: [
      { name: L("Интерфейс", "Interfeys", "Interface"), tech: "Next.js 16 · React 19 · Tailwind 4", note: L("уроки, игры, симулятор, PWA", "darslar, oʻyinlar, simulyator, PWA", "lessons, games, simulator, PWA") },
      { name: L("Логика", "Mantiq", "Logic"), tech: "Server Actions", note: L("авторизация, прогресс, игры, симулятор", "avtorizatsiya, progress, oʻyinlar, simulyator", "auth, progress, games, simulator") },
      { name: L("Авторизация", "Avtorizatsiya", "Auth"), tech: "bcrypt · JWT (httpOnly cookie)", note: L("своя, без сторонних сервисов", "shaxsiy, tashqi servislarsiz", "custom, no third-party service") },
      { name: L("Данные", "Maʼlumotlar", "Data"), tech: "Drizzle ORM · libSQL", note: L("SQL-миграции", "SQL-migratsiyalar", "SQL migrations") },
    ],
    side: { name: "AI", tech: "/api/chat → Gemini", note: L("ответы стримингом", "striming javoblar", "streamed answers") },
    infra: L(
      "Vercel и Turso (SQLite в облаке). Без ключа Gemini работает всё, кроме AI-наставника.",
      "Vercel va Turso (bulutdagi SQLite). Gemini kalitisiz AI-mentordan boshqa hammasi ishlaydi.",
      "Vercel and Turso (cloud SQLite). Without a Gemini key everything works except the AI mentor."
    ),
    role: L(
      "Весь продукт — от архитектуры и базы данных до геймификации, симулятора сборки ПК и деплоя на Vercel.",
      "Butun mahsulot — arxitektura va maʼlumotlar bazasidan tortib geymifikatsiya, kompyuter yigʻish simulyatori va Vercel’ga deploygacha.",
      "The whole product — from architecture and database to gamification, a PC-building simulator and deployment on Vercel."
    ),
  },

  /* ------------------------------------------------------- SavdoCRM */
  savdocrm: {
    teaser: L(
      "SaaS CRM для Instagram- и Telegram-магазинов: заказы, склад, клиенты и бот.",
      "Instagram va Telegram doʻkonlari uchun SaaS CRM: buyurtmalar, ombor, mijozlar va bot.",
      "SaaS CRM for Instagram and Telegram shops: orders, inventory, customers and a bot."
    ),
    problem: L(
      "Небольшие Instagram- и Telegram-магазины ведут заказы в переписках и тетрадях. Им нужна простая CRM на узбекском и русском.",
      "Kichik Instagram va Telegram doʻkonlari buyurtmalarni yozishmalar va daftarlarda yuritadi. Ularga oʻzbek va rus tillarida oddiy CRM kerak.",
      "Small Instagram and Telegram shops track orders in chats and notebooks. They need a simple CRM in Uzbek and Russian."
    ),
    solution: L(
      "Всё в одном окне: заказы, товары, склад, клиенты, отчёты и команда с ролями. Клиент сам получает статус заказа в Telegram — продавцу не нужно писать вручную.",
      "Hammasi bitta oynada: buyurtmalar, tovarlar, ombor, mijozlar, hisobotlar va rollarga ega jamoa. Mijoz buyurtma holatini Telegramda oʻzi oladi — sotuvchi qoʻlda yozishi shart emas.",
      "Everything in one place: orders, products, inventory, customers, reports and a team with roles. Customers get order status updates in Telegram automatically — no manual messaging."
    ),
    features: [
      L("Регистрация магазина и вход по JWT", "Doʻkonni roʻyxatdan oʻtkazish va JWT orqali kirish", "Shop sign-up and JWT login"),
      L("Заказы со статусами: подтверждён, сборка, отправлен, доставлен", "Holatli buyurtmalar: tasdiqlandi, yigʻilmoqda, joʻnatildi, yetkazildi", "Orders with statuses: confirmed, packing, shipped, delivered"),
      L("Товары и складской учёт", "Tovarlar va ombor hisobi", "Products and inventory"),
      L("База клиентов и отчёты", "Mijozlar bazasi va hisobotlar", "Customer base and reports"),
      L("Команда и роли сотрудников", "Jamoa va xodimlar rollari", "Team and staff roles"),
      L("Telegram-бот: уведомления клиенту по ссылке-приглашению", "Telegram-bot: taklif havolasi orqali mijozga bildirishnomalar", "Telegram bot: customer notifications via an invite link"),
    ],
    layers: [
      { name: L("Веб", "Veb", "Web"), tech: "apps/web · Next.js 14 · shadcn/ui", note: L("интерфейс на ru / uz", "ru / uz interfeysi", "ru / uz interface") },
      { name: "API", tech: "apps/api · NestJS REST", note: L("клиенты, заказы, товары, склад, отчёты, команда", "mijozlar, buyurtmalar, tovarlar, ombor, hisobotlar, jamoa", "customers, orders, products, inventory, reports, team") },
      { name: L("Данные", "Maʼlumotlar", "Data"), tech: "packages/db · Prisma · PostgreSQL · Redis", note: L("мультитенантность через storeId", "storeId orqali multi-tenant", "multi-tenant via storeId") },
    ],
    side: { name: L("Бот", "Bot", "Bot"), tech: "Telegram Bot API", note: L("статусы заказов клиентам", "mijozlarga buyurtma holatlari", "order statuses to customers") },
    infra: L(
      "Vercel для веба, Railway для API, PostgreSQL и Redis. CI в GitHub Actions.",
      "Veb uchun Vercel, API, PostgreSQL va Redis uchun Railway. GitHub Actions’da CI.",
      "Vercel for the web app; Railway for the API, PostgreSQL and Redis. CI on GitHub Actions."
    ),
    role: L(
      "Спроектировал и разработал всё: схему базы, API, интерфейс, бота и CI.",
      "Hammasini loyihalab ishlab chiqdim: baza sxemasi, API, interfeys, bot va CI.",
      "Designed and built everything: database schema, API, UI, the bot and CI."
    ),
  },

  /* ------------------------------------------------------- EduTrack */
  edutrack: {
    teaser: L(
      "CRM учебного центра: посещаемость, оплаты, уведомления родителям и бот для учеников.",
      "Oʻquv markazi CRM’i: davomat, toʻlovlar, ota-onalarga bildirishnomalar va oʻquvchilar uchun bot.",
      "Learning-center CRM: attendance, payments, parent notifications and a student bot."
    ),
    problem: L(
      "Учебные центры ведут посещаемость и оплаты в тетрадях и Excel, а родители узнают о пропусках слишком поздно.",
      "Oʻquv markazlari davomat va toʻlovlarni daftar va Excel’da yuritadi, ota-onalar esa dars qoldirilganini juda kech bilib qoladi.",
      "Learning centers track attendance and payments in notebooks and Excel, and parents learn about missed classes too late."
    ),
    solution: L(
      "Одна панель для администратора: группы, расписание, посещаемость и оплаты. Родители получают уведомления, у учеников — свой Telegram-бот.",
      "Administrator uchun bitta panel: guruhlar, jadval, davomat va toʻlovlar. Ota-onalar bildirishnoma oladi, oʻquvchilarning esa oʻz Telegram-boti bor.",
      "One panel for the admin: groups, schedule, attendance and payments. Parents get notifications; students have their own Telegram bot."
    ),
    features: [
      L("Курсы, группы, преподаватели и расписание", "Kurslar, guruhlar, oʻqituvchilar va jadval", "Courses, groups, teachers and schedule"),
      L("Посещаемость по урокам", "Darslar boʻyicha davomat", "Per-lesson attendance"),
      L("Учёт оплат", "Toʻlovlar hisobi", "Payment tracking"),
      L("Результаты тестов", "Test natijalari", "Test results"),
      L("Объявления и уведомления родителям", "Eʼlonlar va ota-onalarga bildirishnomalar", "Announcements and parent notifications"),
      L("Telegram-бот для учеников", "Oʻquvchilar uchun Telegram-bot", "Telegram bot for students"),
    ],
    layers: [
      { name: L("Веб", "Veb", "Web"), tech: "apps/web · Next.js 14", note: L("панель учебного центра", "oʻquv markazi paneli", "learning-center panel") },
      { name: "API", tech: "apps/api · NestJS · @nestjs/schedule", note: L("логика и задачи по расписанию", "mantiq va jadval boʻyicha vazifalar", "business logic and scheduled jobs") },
      { name: L("Данные", "Maʼlumotlar", "Data"), tech: "Prisma · PostgreSQL", note: L("13 моделей: от групп до оплат", "13 model: guruhlardan toʻlovlargacha", "13 models, from groups to payments") },
    ],
    side: { name: L("Бот", "Bot", "Bot"), tech: "apps/bot · Telegraf", note: L("бот для учеников", "oʻquvchilar uchun bot", "student bot") },
    infra: L(
      "Монорепозиторий на npm workspaces с общим пакетом. PostgreSQL запускается в Docker Compose.",
      "Umumiy paketli npm workspaces monoreposi. PostgreSQL Docker Compose’da ishga tushadi.",
      "An npm-workspaces monorepo with a shared package. PostgreSQL runs in Docker Compose."
    ),
    role: L(
      "Весь продукт: API, панель администратора, бот для учеников и уведомления родителям.",
      "Butun mahsulot: API, administrator paneli, oʻquvchilar uchun bot va ota-onalarga bildirishnomalar.",
      "The whole product: API, admin panel, the student bot and parent notifications."
    ),
  },

  /* ------------------------------------------------------- Pizza Cubick */
  "pizza-cubick": {
    teaser: L(
      "Доставка пиццы внутри Telegram: Mini App для клиентов, бот и админ-панель.",
      "Telegram ichida pitsa yetkazish: mijozlar uchun Mini App, bot va admin-panel.",
      "Pizza delivery inside Telegram: a Mini App for customers, a bot and an admin panel."
    ),
    problem: L(
      "Пиццерии нужен заказ без отдельного приложения и сайта — там, где клиенты и так сидят, в Telegram.",
      "Pitsaxonaga alohida ilova va saytsiz buyurtma kerak — mijozlar allaqachon oʻtiradigan joyda, Telegramda.",
      "A pizzeria needs ordering without a separate app or website — right where customers already are, in Telegram."
    ),
    solution: L(
      "Клиент открывает Mini App из бота, собирает пиццу и следит за заказом. Бот присылает чек и каждый новый статус, а администратор управляет меню, заказами и акциями в панели.",
      "Mijoz botdan Mini App’ni ochadi, pitsani tanlaydi va buyurtmani kuzatadi. Bot chek va har bir yangi holatni yuboradi, administrator esa menyu, buyurtmalar va aksiyalarni panelda boshqaradi.",
      "Customers open the Mini App from the bot, build their pizza and track the order. The bot sends a receipt and every status change, while the admin manages menu, orders and promos in a panel."
    ),
    features: [
      L("Каталог с поиском, категориями и избранным", "Qidiruv, kategoriyalar va sevimlilar bilan katalog", "Catalog with search, categories and favorites"),
      L("Выбор размера (25/30/35 см) и добавки", "Oʻlcham tanlash (25/30/35 sm) va qoʻshimchalar", "Size choice (25/30/35 cm) and toppings"),
      L("Корзина с промокодами и минимальной суммой", "Promokod va minimal summa bilan savat", "Cart with promo codes and a minimum order"),
      L("Телефон из Telegram в одну кнопку", "Telefon raqamini Telegramdan bir tugma bilan olish", "Phone number from Telegram in one tap"),
      L("Отслеживание заказа в 4 шага", "Buyurtmani 4 bosqichda kuzatish", "Four-step order tracking"),
      L("Админка: заказы, меню, промокоды, клиенты, экспорт в Excel", "Admin: buyurtmalar, menyu, promokodlar, mijozlar, Excel eksport", "Admin: orders, menu, promo codes, customers, Excel export"),
      L("Рассылка рекламы всем клиентам через бота", "Bot orqali barcha mijozlarga reklama yuborish", "Promo broadcasts to all customers via the bot"),
      L("Рабочие часы и стоимость доставки в настройках", "Sozlamalarda ish vaqti va yetkazish narxi", "Working hours and delivery fees in settings"),
    ],
    layers: [
      { name: "Mini App", tech: "miniapp · React 18 · Vite", note: L("витрина для клиентов", "mijozlar uchun vitrina", "storefront for customers") },
      { name: L("Админка", "Admin", "Admin"), tech: "admin · React 18 · Vite", note: L("защищена паролем", "parol bilan himoyalangan", "password-protected") },
      { name: "API", tech: "backend · Express", note: L("заказы, меню, промокоды, настройки", "buyurtmalar, menyu, promokodlar, sozlamalar", "orders, menu, promo codes, settings") },
      { name: L("Данные", "Maʼlumotlar", "Data"), tech: "Prisma · Neon PostgreSQL", note: L("облачная база", "bulutli baza", "cloud database") },
    ],
    side: { name: L("Бот", "Bot", "Bot"), tech: "Telegraf", note: L("чеки и статусы клиентам, заказы админу", "mijozlarga chek va holatlar, adminga buyurtmalar", "receipts and statuses to customers, orders to admin") },
    infra: L(
      "Готов к Render.com: Mini App, админка и бот (через webhook) работают с одного адреса. Для локальной разработки — Cloudflare-туннель, который сам подключается к боту.",
      "Render.com’ga tayyor: Mini App, admin va bot (webhook orqali) bitta manzildan ishlaydi. Lokal ishlash uchun — botga oʻzi ulanadigan Cloudflare tunnel.",
      "Ready for Render.com: the Mini App, admin and bot (via webhook) run from one address. For local work, a Cloudflare tunnel connects to the bot automatically."
    ),
    role: L(
      "Весь продукт: бот, API, Mini App, админ-панель и схема базы.",
      "Butun mahsulot: bot, API, Mini App, admin-panel va baza sxemasi.",
      "The whole product: bot, API, Mini App, admin panel and database schema."
    ),
  },

  /* ------------------------------------------------------- SatPilot */
  satpilot: {
    teaser: L(
      "AI-тренер по SAT: диагностика, ежедневный план, репетитор и прогноз балла.",
      "SAT boʻyicha AI-murabbiy: diagnostika, kunlik reja, repetitor va ball prognozi.",
      "AI SAT coach: diagnostic, daily plan, tutor and score forecast."
    ),
    problem: L(
      "Готовиться к SAT самому сложно: непонятно, с чего начать, что подтянуть и как далеко до нужного балла.",
      "SAT’ga mustaqil tayyorlanish qiyin: qayerdan boshlash, nimani kuchaytirish va kerakli ballgacha qancha qolgani noaniq.",
      "Preparing for the SAT alone is hard: where to start, what to improve and how far you are from your target score."
    ),
    solution: L(
      "Диагностика находит слабые места, AI каждый день составляет план, а репетитор объясняет ошибки. Прогресс видно в аналитике, рангах и тепловой карте.",
      "Diagnostika zaif joylarni topadi, AI har kuni reja tuzadi, repetitor esa xatolarni tushuntiradi. Progress analitika, darajalar va faollik xaritasida koʻrinadi.",
      "A diagnostic finds weak spots, AI builds a daily plan and the tutor explains mistakes. Progress shows up in analytics, ranks and a heatmap."
    ),
    features: [
      L("Диагностика из 20 вопросов в 4 модулях", "4 moduldan iborat 20 savollik diagnostika", "20-question diagnostic across 4 modules"),
      L("Ежедневный AI-план с весами сложности", "Qiyinlik vaznlari bilan kunlik AI-reja", "Daily AI plan with weighted difficulty"),
      L("Режим фокуса: 8 типов тестов, таймер, адаптивная сложность", "Fokus rejimi: 8 turdagi test, taymer, moslashuvchan qiyinlik", "Focus mode: 8 test types, timer, adaptive difficulty"),
      L("AI-репетитор: объяснение и мини-тест", "AI-repetitor: tushuntirish va mini-test", "AI tutor: explanation and a mini-test"),
      L("Прогноз балла и «угасание» навыков без практики", "Ball prognozi va amaliyotsiz koʻnikmalarning «soʻnishi»", "Score forecast and skill decay without practice"),
      L("Разбор ошибок, аналитика, ранги, тепловая карта", "Xatolar tahlili, analitika, darajalar, faollik xaritasi", "Error review, analytics, ranks, heatmap"),
      L("Экспорт и импорт прогресса", "Progressni eksport va import qilish", "Progress export and import"),
    ],
    layers: [
      { name: L("Интерфейс", "Interfeys", "Interface"), tech: "React 18 · Vite", note: L("10 модулей: тест, фокус, AI, аналитика…", "10 ta modul: test, fokus, AI, analitika…", "10 feature modules: test, focus, AI, analytics…") },
      { name: L("Состояние", "Holat", "State"), tech: "Zustand · localStorage", note: L("прогресс хранится у пользователя", "progress foydalanuvchida saqlanadi", "progress stays on the user's device") },
      { name: L("AI-прокси", "AI-proksi", "AI proxy"), tech: "Vercel Edge Function", note: L("ключ API не попадает в браузер", "API kaliti brauzerga tushmaydi", "the API key never reaches the browser") },
    ],
    side: { name: "AI", tech: "Gemini API", note: L("отвечает только на темы SAT", "faqat SAT mavzularida javob beradi", "answers SAT topics only") },
    infra: L(
      "Vercel: статический фронтенд и edge-функция. Системный промпт ограничивает AI темой SAT и требует ответ в формате JSON.",
      "Vercel: statik frontend va edge-funksiya. Tizim prompti AI’ni SAT mavzusi bilan cheklaydi va JSON formatida javob talab qiladi.",
      "Vercel: a static front end plus an edge function. The system prompt restricts the AI to SAT topics and requires JSON answers."
    ),
    role: L(
      "Весь продукт: интерфейс, логика прогресса, промпты и AI-прокси.",
      "Butun mahsulot: interfeys, progress mantigʻi, promptlar va AI-proksi.",
      "The whole product: UI, progress logic, prompts and the AI proxy."
    ),
  },

  /* ------------------------------------------------------- Edunify */
  edunify: {
    teaser: L(
      "Фронтенд MVP платформы для учебных центров: AI-конструктор уроков и управление.",
      "Oʻquv markazlari platformasining MVP frontendi: AI-dars konstruktori va boshqaruv.",
      "Front-end MVP of a learning-center platform: AI lesson builder and management."
    ),
    problem: L(
      "Учебные центры склеивают работу из разных сервисов: уроки в одном месте, ученики в другом, оплаты и посещаемость в третьем.",
      "Oʻquv markazlari ishni turli servislardan yigʻadi: darslar bir joyda, oʻquvchilar boshqa joyda, toʻlov va davomat uchinchi joyda.",
      "Learning centers stitch their work together from separate tools: lessons in one place, students in another, payments and attendance in a third."
    ),
    solution: L(
      "Одна платформа: учитель собирает уроки с помощью AI, ученики проходят их в своих классах, а администратор ведёт филиалы, классы, посещаемость и оплаты. Родители видят данные детей.",
      "Bitta platforma: oʻqituvchi darslarni AI yordamida tuzadi, oʻquvchilar ularni oʻz sinflarida oʻtadi, administrator esa filiallar, sinflar, davomat va toʻlovlarni yuritadi. Ota-onalar farzandlari maʼlumotlarini koʻradi.",
      "One platform: teachers build lessons with AI, students take them in their classes, and admins run branches, classes, attendance and payments. Parents can view their children's data."
    ),
    features: [
      L("AI-конструктор уроков внутри модулей", "Modullar ichidagi AI-dars konstruktori", "AI lesson builder inside modules"),
      L("Уроки для учеников в их классах", "Oʻquvchilar uchun oʻz sinflaridagi darslar", "Lessons for students within their classes"),
      L("Филиалы, классы, сотрудники, посещаемость, оплаты", "Filiallar, sinflar, xodimlar, davomat, toʻlovlar", "Branches, classes, staff, attendance, payments"),
      L("Доступ родителей только на чтение", "Ota-onalar uchun faqat oʻqish huquqi", "Read-only parent access"),
      L("Логотип и цвета организации", "Tashkilot logotipi va ranglari", "Organization logo and colors"),
      L("Несколько организаций и три языка", "Bir nechta tashkilot va uch til", "Multiple organizations and three languages"),
    ],
    layers: [
      { name: L("Страницы", "Sahifalar", "Pages"), tech: "React 19 · React Router 7", note: L("свои разделы для каждой роли", "har bir rol uchun oʻz boʻlimlari", "separate sections per role") },
      { name: L("Хуки данных", "Maʼlumot hooklari", "Data hooks"), tech: "TanStack Query 5", note: L("кэш и мутации", "kesh va mutatsiyalar", "caching and mutations") },
      { name: L("Сервисы", "Servislar", "Services"), tech: "Axios · zod", note: L("каждый ответ API проверяется схемой", "har bir API javobi sxema bilan tekshiriladi", "every API response is schema-validated") },
      { name: L("Транспорт", "Transport", "Transport"), tech: "REST API / mock backend", note: L("пока бэкенд в работе — встроенный мок с фейковым JWT", "backend tayyor boʻlguncha — soxta JWT’li ichki mock", "until the back end is ready, a built-in mock with fake JWT") },
    ],
    side: { name: L("Состояние", "Holat", "State"), tech: "Zustand · persist", note: L("сессия и тема", "sessiya va mavzu", "session and theme") },
    infra: L(
      "Vite 8 и строгий TypeScript, Tailwind 4 с цветами организации через CSS-переменные, i18next на трёх языках. Хостинг — Vercel.",
      "Vite 8 va qatʼiy TypeScript, CSS-oʻzgaruvchilar orqali tashkilot ranglari bilan Tailwind 4, uch tilda i18next. Hosting — Vercel.",
      "Vite 8 and strict TypeScript, Tailwind 4 with organization colors via CSS variables, i18next in three languages. Hosted on Vercel."
    ),
    role: L(
      "Фронтенд MVP: архитектура слоёв, страницы для всех ролей, мок-бэкенд и документация.",
      "MVP frontendi: qatlamlar arxitekturasi, barcha rollar uchun sahifalar, mock-backend va hujjatlar.",
      "Front-end MVP: layered architecture, pages for every role, a mock back end and documentation."
    ),
  },

  /* ------------------------------------------------------- Royal Music School */
  "royal-music": {
    teaser: L(
      "Лендинг музыкальной школы под рекламу: оффер, заявка на пробный урок, аналитика.",
      "Reklama uchun musiqa maktabi lendingi: taklif, sinov darsiga ariza, analitika.",
      "Ad landing page for a music school: offer, trial-lesson sign-up, analytics."
    ),
    problem: L(
      "Школе нужно, чтобы реклама в Instagram превращалась в записи на пробный урок, а заявки не терялись.",
      "Maktabga Instagram reklamasi sinov darsiga yozilishga aylanishi va arizalar yoʻqolmasligi kerak.",
      "The school needs Instagram ads to turn into trial-lesson sign-ups, with no leads getting lost."
    ),
    solution: L(
      "Лендинг с сильным оффером, цифрами доверия и простой формой. Заявка сразу уходит в CRM школы, а пиксели показывают, какая реклама приводит учеников.",
      "Kuchli taklif, ishonch raqamlari va oddiy formali lending. Ariza darhol maktab CRM’iga ketadi, piksellar esa qaysi reklama oʻquvchi olib kelishini koʻrsatadi.",
      "A landing page with a strong offer, trust numbers and a simple form. Each lead goes straight into the school's CRM, and pixels show which ads bring students."
    ),
    features: [
      L("Оффер и запись на бесплатный пробный урок", "Taklif va bepul sinov darsiga yozilish", "Offer and free trial-lesson sign-up"),
      L("Узбекский и русский, тёмная и светлая тема", "Oʻzbek va rus tili, qorongʻi va yorugʻ mavzu", "Uzbek and Russian, dark and light themes"),
      L("Заявки в CRM школы через серверную функцию", "Server funksiyasi orqali maktab CRM’iga arizalar", "Leads into the school CRM via a server function"),
      L("Meta Pixel и Google Analytics для рекламы", "Reklama uchun Meta Pixel va Google Analytics", "Meta Pixel and Google Analytics for ads"),
      L("SEO: sitemap, robots, ключевые слова", "SEO: sitemap, robots, kalit soʻzlar", "SEO: sitemap, robots, keywords"),
    ],
    layers: [
      { name: L("Лендинг", "Lending", "Landing"), tech: "HTML · CSS · JavaScript", note: L("один лёгкий статический файл", "bitta yengil statik fayl", "a single lightweight static file") },
      { name: L("Форма", "Forma", "Form"), tech: "Vercel Serverless · api/lead.js", note: L("ключ CRM хранится на сервере, не в коде", "CRM kaliti kodda emas, serverda saqlanadi", "the CRM key lives on the server, not in the code") },
      { name: "CRM", tech: "edutizim.uz API", note: L("заявка попадает к менеджерам школы", "ariza maktab menejerlariga tushadi", "leads reach the school's managers") },
    ],
    side: { name: L("Аналитика", "Analitika", "Analytics"), tech: "Meta Pixel · Google tag", note: L("оценка рекламы", "reklamani baholash", "ad performance") },
    infra: L(
      "Vercel: статика и серверная функция для заявок. Секреты — в переменных окружения.",
      "Vercel: statika va arizalar uchun server funksiyasi. Maxfiy kalitlar — muhit oʻzgaruvchilarida.",
      "Vercel: static hosting plus a server function for leads. Secrets live in environment variables."
    ),
    role: L(
      "Сделал сайт и веду маркетинг школы. Над формой заявок работали вдвоём с коллегой.",
      "Saytni yaratdim va maktab marketingini yuritaman. Ariza formasi ustida hamkasbim bilan birga ishladik.",
      "Built the site and run the school's marketing. The lead form was a joint effort with a colleague."
    ),
  },

  /* ------------------------------------------------------- 3D invitation */
  "invitation-3d": {
    teaser: L(
      "Свадебное приглашение, которое раскрывается в 3D-диораму прямо в браузере.",
      "Brauzerning oʻzida 3D-dioramaga ochiladigan toʻy taklifnomasi.",
      "A wedding invitation that unfolds into a 3D diorama right in the browser."
    ),
    problem: L(
      "Обычное электронное приглашение — это картинка или PDF. Хотелось, чтобы гость почувствовал, что открывает настоящую открытку.",
      "Oddiy elektron taklifnoma — bu rasm yoki PDF. Mehmon haqiqiy otkritkani ochayotgandek his qilishini xohladik.",
      "A typical e-invitation is just an image or a PDF. The goal was for guests to feel they're opening a real card."
    ),
    solution: L(
      "Открытка с сургучной печатью и шёлковым бантом распахивается, а камера влетает в многослойную сцену с колоннами, фонтаном, голубями и лепестками роз.",
      "Surgʻuch muhrli va ipak lentali otkritka ochiladi, kamera esa ustunlar, favvora, kaptarlar va atirgul barglari bor koʻp qatlamli sahnaga kirib boradi.",
      "A card with a wax seal and silk ribbon opens up, and the camera flies into a layered scene with columns, a fountain, doves and rose petals."
    ),
    features: [
      L("3D-открытка с изгибом бумаги на шейдере", "Shader orqali qogʻoz egilishi bilan 3D-otkritka", "3D card with shader-based paper bending"),
      L("Сургуч и бант со своей анимацией снятия", "Oʻz olib tashlash animatsiyasiga ega surgʻuch va lenta", "Wax seal and ribbon with their own removal animation"),
      L("Лепестки роз с физикой ветра", "Shamol fizikasi bilan atirgul barglari", "Rose petals with wind physics"),
      L("Параллакс от мыши и гироскопа телефона", "Sichqoncha va telefon giroskopi parallaksi", "Mouse and phone-gyroscope parallax"),
      L("Процедурные PBR-текстуры: бумага, мрамор, лепестки", "Protsedurali PBR-teksturalar: qogʻoz, marmar, barglar", "Procedural PBR textures: paper, marble, petals"),
      L("Весь текст и тайминги — в одном конфиге", "Barcha matn va vaqtlar — bitta konfigda", "All text and timing in one config file"),
    ],
    layers: [
      { name: L("Страница", "Sahifa", "Page"), tech: "Next.js 15 · TypeScript", note: L("загрузка, оверлей, звук", "yuklash, overley, ovoz", "loading, overlay, sound") },
      { name: L("Сцена", "Sahna", "Scene"), tech: "React Three Fiber · drei", note: L("свет, тени, камера по слайдам", "yorugʻlik, soyalar, slaydlar boʻyicha kamera", "lights, shadows, per-slide camera") },
      { name: L("Рендер", "Render", "Rendering"), tech: "three.js · postprocessing", note: L("шейдеры и глубина резкости", "shaderlar va fokus chuqurligi", "shaders and depth of field") },
    ],
    side: { name: L("Анимация", "Animatsiya", "Animation"), tech: "GSAP · Zustand", note: L("тайминги и состояние сцены", "vaqtlar va sahna holati", "timing and scene state") },
    infra: L(
      "Vercel. Текстуры генерируются в коде на canvas, шрифты размещены на самом сайте.",
      "Vercel. Teksturalar kodda canvas’da yaratiladi, shriftlar saytning oʻzida joylashgan.",
      "Vercel. Textures are generated in code on a canvas, and fonts are self-hosted."
    ),
    role: L(
      "Весь проект: 3D-сцена, шейдеры, анимации и деплой.",
      "Butun loyiha: 3D-sahna, shaderlar, animatsiyalar va deploy.",
      "The whole project: 3D scene, shaders, animations and deployment."
    ),
  },
};
