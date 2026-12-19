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
};
