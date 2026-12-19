/* =========================================================
   Портфолио Озодбека Сохибжонова
   — 2 профиля: dev / mkt          (?role=dev | ?role=mkt)
   — 3 языка:   ru / uz / en       (?lang=ru | uz | en)
   — 2 темы:    light / dark       (кнопка в шапке, запоминается)

   Любой текст можно задать одной строкой (одинаково для всех языков)
   или объектом { ru: "...", uz: "...", en: "..." }.
   ========================================================= */

const GH = "https://github.com/Sokhibjonow/";
const LANGS = ["ru", "uz", "en"];

/* ---------------------------------------------------------- UI strings */
const UI = {
  "meta.title": { ru: "Озодбек Сохибжонов — разработчик и маркетолог", uz: "Ozodbek Soxibjonov — dasturchi va marketolog", en: "Ozodbek Sokhibjonov — developer & marketer" },
  "name.first": { ru: "Озодбек", uz: "Ozodbek", en: "Ozodbek" },
  "name.last": { ru: "Сохибжонов", uz: "Soxibjonov", en: "Sokhibjonov" },
  "name.full": { ru: "Озодбек Сохибжонов", uz: "Ozodbek Soxibjonov", en: "Ozodbek Sokhibjonov" },
  "nav.work": { ru: "Проекты", uz: "Loyihalar", en: "Work" },
  "nav.work.mkt": { ru: "Кейсы", uz: "Keyslar", en: "Cases" },
  "nav.exp": { ru: "Опыт", uz: "Tajriba", en: "Experience" },
  "nav.skills": { ru: "Навыки", uz: "Koʻnikmalar", en: "Skills" },
  "nav.contact": { ru: "Контакты", uz: "Aloqa", en: "Contact" },
  "chip.open": { ru: "Открыт к работе и проектам", uz: "Ish va loyihalarga ochiqman", en: "Open to work & projects" },
  "nav.cta": { ru: "Связаться", uz: "Bogʻlanish", en: "Contact me" },
  "nav.teach": { ru: "Преподавание", uz: "Oʻqituvchilik", en: "Teaching" },
  "case.problem": { ru: "Задача", uz: "Muammo", en: "Problem" },
  "case.solution": { ru: "Решение", uz: "Yechim", en: "Solution" },
  "case.features": { ru: "Возможности", uz: "Imkoniyatlar", en: "Features" },
  "case.arch": { ru: "Архитектура", uz: "Arxitektura", en: "Architecture" },
  "case.infra": { ru: "Инфраструктура", uz: "Infratuzilma", en: "Infrastructure" },
  "case.stack": { ru: "Стек", uz: "Stek", en: "Stack" },
  "more.btn": { ru: "Подробнее", uz: "Batafsil", en: "Details" },
  back: { ru: "Все проекты", uz: "Barcha loyihalar", en: "All projects" },
  next: { ru: "Следующий проект", uz: "Keyingi loyiha", en: "Next project" },
  "proj.cta.title": { ru: "Нужен похожий продукт?", uz: "Shunga oʻxshash mahsulot kerakmi?", en: "Need a similar product?" },
  "proj.cta.text": {
    ru: "Сделаю от идеи до запуска: интерфейс, API, база данных, сервер и домен.",
    uz: "Goʻyadan ishga tushirishgacha qilaman: interfeys, API, maʼlumotlar bazasi, server va domen.",
    en: "I'll take it from idea to launch: UI, API, database, server and domain.",
  },
  "case.how": { ru: "Как устроено", uz: "Qanday tuzilgan", en: "How it works" },
  "case.role": { ru: "Моя роль", uz: "Mening rolim", en: "My role" },
  "teach.title": { ru: "Преподавание", uz: "Oʻqituvchilik", en: "Teaching" },
  "teach.sub": {
    ru: "Учу людей IT и программированию. Умение объяснять сложное просто помогает и в работе: с заказчиками, командой и документацией.",
    uz: "Odamlarga IT va dasturlashni oʻrgataman. Murakkabni sodda tushuntira olish ishda ham yordam beradi: buyurtmachilar, jamoa va hujjatlar bilan.",
    en: "I teach IT and programming. Explaining complex things simply helps at work too — with clients, teammates and documentation.",
  },
  "teach.num": { ru: "учеников обучил", uz: "oʻquvchini oʻqitganman", en: "students taught" },
  "chip.founder": { ru: "Основатель <b>codov.uz</b>", uz: "<b>codov.uz</b> asoschisi", en: "Founder of <b>codov.uz</b>" },
  "chip.loc": { ru: "Андижан, Узбекистан", uz: "Andijon, Oʻzbekiston", en: "Andijan, Uzbekistan" },
  "cta.tg": { ru: "Написать в Telegram", uz: "Telegramda yozish", en: "Message on Telegram" },
  "cta.cv": { ru: "Скачать CV", uz: "CV yuklab olish (rus.)", en: "Download CV (in Russian)" },
  sticker: { ru: "ОТКРЫТ К РАБОТЕ • НАПИШИТЕ МНЕ • ", uz: "ISHGA OCHIQMAN • MENGA YOZING • ", en: "OPEN TO WORK • LET'S TALK • OPEN TO WORK • " },
  "hero.pick": { ru: "Профиль", uz: "Profil", en: "Profile" },
  "hero.now": { ru: "Сейчас", uz: "Hozir", en: "Now" },
  "role.dev": { ru: "Разработчик", uz: "Dasturchi", en: "Developer" },
  "role.mkt": { ru: "Маркетолог", uz: "Marketolog", en: "Marketer" },
  "exp.title": { ru: "Опыт работы", uz: "Ish tajribasi", en: "Experience" },
  "exp.sub": {
    ru: "Совмещаю разработку, маркетинг и преподавание — поэтому вижу продукт целиком.",
    uz: "Dasturlash, marketing va oʻqituvchilikni birga olib boraman — shuning uchun mahsulotni yaxlit koʻraman.",
    en: "I combine development, marketing and teaching — so I see the product as a whole.",
  },
  "skills.title": { ru: "Навыки и инструменты", uz: "Koʻnikmalar va vositalar", en: "Skills & tools" },
  "langs.title": { ru: "Языки", uz: "Tillar", en: "Languages" },
  "langs.uz": { ru: "Узбекский", uz: "Oʻzbek tili", en: "Uzbek" },
  "langs.ru": { ru: "Русский", uz: "Rus tili", en: "Russian" },
  "langs.en": { ru: "Английский", uz: "Ingliz tili", en: "English" },
  "langs.native": { ru: "Родной", uz: "Ona tili", en: "Native" },
  "edu.title": { ru: "Образование", uz: "Taʼlim", en: "Education" },
  "edu.y1": { ru: "2025 — н. в.", uz: "2025 — hozir", en: "2025 — now" },
  "edu.p1": { ru: "Ферганский технический университет", uz: "Fargʻona texnika universiteti", en: "Fergana Technical University" },
  "edu.d1": { ru: "Программная инженерия, 2-й курс", uz: "Dasturiy injiniring, 2-kurs", en: "Software Engineering, 2nd year" },
  "edu.p2": { ru: "Технический лицей, г. Андижан", uz: "Texnik litsey, Andijon", en: "Technical Lyceum, Andijan" },
  "edu.d2": { ru: "Среднее специальное образование", uz: "Oʻrta maxsus taʼlim", en: "Secondary vocational education" },
  "edu.y3": { ru: "до 2023", uz: "2023-yilgacha", en: "until 2023" },
  "edu.p3": { ru: "Школа № 1, г. Андижан", uz: "1-maktab, Andijon", en: "School No. 1, Andijan" },
  "edu.d3": { ru: "1–9 классы", uz: "1–9-sinflar", en: "Grades 1–9" },
  "how.title": { ru: "Как я работаю", uz: "Qanday ishlayman", en: "How I work" },
  "how.q1": { ru: "Довожу проекты до запуска", uz: "Loyihani ishga tushirishgacha yetkazaman", en: "I ship projects all the way to launch" },
  "how.q2": { ru: "Быстро осваиваю новое", uz: "Yangi narsalarni tez oʻrganaman", en: "I pick up new things fast" },
  "how.q3": { ru: "Умею понятно объяснять", uz: "Murakkabni sodda tushuntira olaman", en: "I explain things clearly" },
  "how.q4": { ru: "Ответственность и самоорганизация", uz: "Masʼuliyat va oʻzini tashkil qilish", en: "Responsible and self-organized" },
  "contact.eyebrow": { ru: "Контакты", uz: "Aloqa", en: "Contact" },
  "contact.tg": { ru: "Telegram · быстрее всего", uz: "Telegram · eng tezkor", en: "Telegram · fastest" },
  "contact.email": { ru: "Email · нажмите, чтобы скопировать", uz: "Email · nusxalash uchun bosing", en: "Email · click to copy" },
  "contact.phone": { ru: "Телефон", uz: "Telefon", en: "Phone" },
  "contact.note": { ru: "Отвечаю на узбекском, русском и английском.", uz: "Oʻzbek, rus va ingliz tillarida javob beraman.", en: "I reply in Uzbek, Russian and English." },
  "footer.cv": { ru: "Резюме PDF:", uz: "Rezyume PDF (rus tilida):", en: "CV PDF (in Russian):" },
  "footer.dev": { ru: "Разработчик", uz: "Dasturchi", en: "Developer" },
  "footer.mkt": { ru: "Маркетинг и контент", uz: "Marketing va kontent", en: "Marketing & content" },
  toast: { ru: "Email скопирован", uz: "Email nusxalandi", en: "Email copied" },
  more: { ru: "Ещё проекты", uz: "Boshqa loyihalar", en: "More projects" },
  "more.sub": { ru: "небольшие и ранние работы", uz: "kichik va oldingi ishlar", en: "smaller and earlier work" },
  "cases.sub": { ru: "открываются онлайн", uz: "onlayn ochiladi", en: "live online" },
  site: { ru: "Сайт", uz: "Sayt", en: "Live site" },
  code: { ru: "Код", uz: "Kod", en: "Code" },
  brand: { ru: "Мой бренд", uz: "Shaxsiy brendim", en: "My brand" },
  parallel: { ru: "параллельно", uz: "parallel", en: "alongside" },
  "order": { ru: "Оформить заказ", uz: "Buyurtma berish", en: "Place order" },
  "theme.dark": { ru: "Тёмная тема", uz: "Qorongʻi mavzu", en: "Dark theme" },
  "theme.light": { ru: "Светлая тема", uz: "Yorugʻ mavzu", en: "Light theme" },
};

/* блок «Сейчас» в первом экране — общий для обоих профилей */
const NOW = [
  { org: "Codov", text: { ru: "Основатель — мой бренд", uz: "Asoschi — shaxsiy brendim", en: "Founder — my own brand" }, meta: "codov.uz" },
  { org: "Royal", text: { ru: "Software Engineer и маркетолог", uz: "Software Engineer va marketolog", en: "Software Engineer & marketer" }, meta: { ru: "с фев 2026", uz: "2026-yil fevraldan", en: "since Feb 2026" } },
  { org: { ru: "Университет", uz: "Universitet", en: "University" }, text: { ru: "Программная инженерия, 2 курс", uz: "Dasturiy injiniring, 2-kurs", en: "Software Engineering, year 2" }, meta: { ru: "Фергана", uz: "Fargʻona", en: "Fergana" } },
];

/* блок «Преподавание» — общий для обоих профилей */
const TEACH = [
  {
    org: "Andijan Development Center",
    date: { ru: "с мая 2024", uz: "2024-yil maydan", en: "since May 2024" },
    text: { ru: "Преподаю IT и математику в учебном центре.", uz: "Oʻquv markazida IT va matematikadan dars beraman.", en: "I teach IT and math at a learning center." },
  },
  {
    org: "Codov",
    date: { ru: "моя школа", uz: "oʻz maktabim", en: "my own school" },
    text: { ru: "Веду групповые онлайн-курсы по HTML, CSS и JavaScript.", uz: "HTML, CSS va JavaScript boʻyicha guruhli onlayn kurslar olib boraman.", en: "I run group online courses in HTML, CSS and JavaScript." },
  },
  {
    org: { ru: "Свои платформы", uz: "Oʻz platformalarim", en: "My own platforms" },
    date: "Codov · Codov Edu",
    text: { ru: "Сам делаю инструменты, на которых учатся мои ученики: автотесты, кабинеты, сертификаты.", uz: "Oʻquvchilarim oʻqiydigan vositalarni oʻzim yarataman: avtotestlar, kabinetlar, sertifikatlar.", en: "I build the tools my students learn on: autotests, dashboards, certificates." },
  },
];

/* общие переводы для повторяющихся слов */
const W = {
  deploy: { ru: "Деплой", uz: "Deploy", en: "Deployment" },
  domains: { ru: "Домены и хостинг", uz: "Domen va hosting", en: "Domains & hosting" },
  aiInt: { ru: "AI-интеграции", uz: "AI integratsiyalar", en: "AI integrations" },
  bots: { ru: "Telegram-боты", uz: "Telegram-botlar", en: "Telegram bots" },
  net: { ru: "Сети и Wi-Fi", uz: "Tarmoq va Wi-Fi", en: "Networking & Wi-Fi" },
  targeting: { ru: "Таргетинг", uz: "Targeting", en: "Targeting" },
  leadgen: { ru: "Лидогенерация", uz: "Lidogeneratsiya", en: "Lead generation" },
  landings: { ru: "Лендинги", uz: "Lendinglar", en: "Landing pages" },
  aiTools: { ru: "AI-инструменты", uz: "AI vositalari", en: "AI tools" },
  editing: { ru: "Монтаж", uz: "Montaj", en: "Video editing" },
  posts: { ru: "Посты", uz: "Postlar", en: "Posts" },
  sites: { ru: "Сайты", uz: "Saytlar", en: "Websites" },
  ownBiz: { ru: "свой бизнес", uz: "shaxsiy biznes", en: "own business" },
};

/* ---------------------------------------------------------- content */
const DATA = {
  /* ======================================================= DEV */
  dev: {
    kineticPre: { ru: "Создаю", uz: "", en: "I build" },
    kineticPost: { ru: "", uz: "yarataman", en: "" },
    rotator: {
      ru: ["веб-платформы", "CRM-системы", "Telegram-ботов", "Mini Apps", "AI-интеграции"],
      uz: ["veb-platformalar", "CRM tizimlari", "Telegram-botlar", "Mini Apps", "AI integratsiyalar"],
      en: ["web platforms", "CRM systems", "Telegram bots", "Mini Apps", "AI integrations"],
    },
    summary: {
      ru: "Full-stack разработчик, DevOps и основатель онлайн-школы Codov. Делаю продукт целиком — от интерфейса и API до сервера, домена и HTTPS. Более 100 проектов на заказ и 10+ приложений с интеграцией ИИ. Как преподаватель обучил 300+ учеников. С февраля 2026 — Software Engineer в Royal.",
      uz: "Full-stack dasturchi, DevOps va Codov onlayn maktabi asoschisi. Mahsulotni boshidan oxirigacha yarataman — interfeys va API’dan tortib server, domen va HTTPS’gacha. 100 dan ortiq buyurtma loyiha va sunʼiy intellekt integratsiyali 10+ ilova. Oʻqituvchi sifatida 300 dan ortiq oʻquvchini oʻqitganman. 2026-yil fevralidan — Royal’da Software Engineer.",
      en: "Full-stack developer, DevOps engineer and founder of the Codov online school. I build products end to end — from UI and API to server, domain and HTTPS. 100+ client projects and 10+ apps with AI integration. As a teacher, I've taught 300+ students. Software Engineer at Royal since February 2026.",
    },
    cv: "cv/Ozodbek_Sokhibjonov_Developer.pdf",
    stats: [
      { num: "100+", text: { ru: "проектов на заказ", uz: "buyurtma asosida loyiha", en: "client projects delivered" } },
      { num: "10+", text: { ru: "приложений с интеграцией AI", uz: "AI integratsiyali ilova", en: "apps with AI integration" } },
      { num: "300+", text: { ru: "учеников обучил как преподаватель", uz: "oʻquvchini oʻqitganman", en: "students taught" } },
      { num: "2023", text: { ru: "с этого года делаю проекты", uz: "shu yildan beri loyihalar qilaman", en: "building projects since" } },
    ],
    marquee: ["Next.js", "TypeScript", "React", "NestJS", "PostgreSQL", "Prisma", "Docker", "Linux", "GitHub Actions", "three.js", "Anthropic API", "Gemini API", "Telegram Bots", "Mini Apps", "Tailwind CSS"],
    workTitle: { ru: "Избранные проекты", uz: "Tanlangan loyihalar", en: "Selected work" },
    workSub: {
      ru: "Продукты, которые я спроектировал, написал и запустил. У каждого — код на GitHub, у многих — живое демо.",
      uz: "Oʻzim loyihalagan, yozgan va ishga tushirgan mahsulotlar. Har birining kodi GitHub’da, koʻpchiligining jonli demosi bor.",
      en: "Products I designed, built and shipped. Each has code on GitHub; many have a live demo.",
    },
    featured: [
      {
        name: "Codov",
        brand: true,
        kind: { ru: "Онлайн-школа программирования", uz: "Onlayn dasturlash maktabi", en: "Online coding school" },
        desc: {
          ru: "Мой собственный бренд: я основатель, разработчик и маркетолог. Платформа для обучения HTML, CSS и JavaScript: уроки, задания с редактором кода, автотесты и проверка работ, чат, кабинеты ученика, учителя и родителя. Узбекский и русский.",
          uz: "Shaxsiy brendim: asoschisi, dasturchisi va marketologi — oʻzim. HTML, CSS va JavaScript oʻrgatadigan platforma: darslar, kod muharririli topshiriqlar, avtotestlar va ishlarni tekshirish, chat, oʻquvchi, oʻqituvchi va ota-ona kabinetlari. Oʻzbek va rus tillarida.",
          en: "My own brand — I'm the founder, developer and marketer. A platform for learning HTML, CSS and JavaScript: lessons, coding tasks with an in-browser editor, autotests and reviews, chat, and dashboards for students, teachers and parents. Uzbek and Russian.",
        },
        stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
        img: "img/projects/codov.jpg",
        live: "https://www.codov.uz",
        liveLabel: "codov.uz",
        repo: GH + "codov",
        slug: "codov",
      },
      {
        name: "Codov Edu",
        brand: true,
        kind: { ru: "IT-академия с AI-ментором", uz: "AI-mentorli IT-akademiya", en: "IT academy with an AI mentor" },
        desc: {
          ru: "Вторая платформа бренда Codov: как устроены и чинятся ПК, ноутбуки и смартфоны. 6 курсов, 37 уроков, 149 практических заданий, 249 тестовых вопросов, интервальное повторение ошибок, итоговый экзамен и сертификат с QR-кодом. Три языка.",
          uz: "Codov brendining ikkinchi platformasi: kompyuter, noutbuk va smartfonlar qanday ishlashi va taʼmirlanishi. 6 kurs, 37 dars, 149 amaliy topshiriq, 249 test savoli, xatolarni intervalli takrorlash, yakuniy imtihon va QR-kodli sertifikat. Uch tilda.",
          en: "The second platform of the Codov brand: how PCs, laptops and smartphones work and how to repair them. 6 courses, 37 lessons, 149 practice tasks, 249 quiz questions, spaced repetition of mistakes, a final exam and a QR-verified certificate. Three languages.",
        },
        stack: ["Next.js", "TypeScript", "Drizzle ORM", "libSQL", "AI mentor"],
        cover: {
          label: { ru: "Codov Edu — IT-академия", uz: "Codov Edu — IT-akademiya", en: "Codov Edu — IT academy" },
          nav: { ru: ["Курсы", "Уроки", "Практика", "Тесты", "Сертификат"], uz: ["Kurslar", "Darslar", "Amaliyot", "Testlar", "Sertifikat"], en: ["Courses", "Lessons", "Practice", "Tests", "Certificate"] },
          metrics: [
            ["6", { ru: "курсов", uz: "kurs", en: "courses" }],
            ["37", { ru: "уроков", uz: "dars", en: "lessons" }],
            ["149", { ru: "заданий", uz: "topshiriq", en: "tasks" }],
            ["249", { ru: "вопросов", uz: "savol", en: "questions" }],
          ],
        },
        live: "https://kuaf-ai.vercel.app",
        repo: GH + "kuaf-ai",
        slug: "codov-edu",
      },
      {
        name: "SavdoCRM",
        kind: { ru: "SaaS CRM для магазинов", uz: "Doʻkonlar uchun SaaS CRM", en: "SaaS CRM for shops" },
        desc: {
          ru: "CRM для Instagram- и Telegram-магазинов Узбекистана: заказы, склад, клиенты, отчёты, роли сотрудников и Telegram-бот. Мультитенантность, монорепозиторий, CI в GitHub Actions.",
          uz: "Oʻzbekistondagi Instagram va Telegram doʻkonlari uchun CRM: buyurtmalar, ombor, mijozlar, hisobotlar, xodimlar rollari va Telegram-bot. Multi-tenant arxitektura, monorepo, GitHub Actions’da CI.",
          en: "A CRM for Instagram and Telegram shops in Uzbekistan: orders, inventory, customers, reports, staff roles and a Telegram bot. Multi-tenant, monorepo, CI on GitHub Actions.",
        },
        stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Redis"],
        cover: {
          label: { ru: "SavdoCRM — панель магазина", uz: "SavdoCRM — doʻkon paneli", en: "SavdoCRM — shop dashboard" },
          nav: { ru: ["Заказы", "Склад", "Клиенты", "Отчёты", "Команда"], uz: ["Buyurtmalar", "Ombor", "Mijozlar", "Hisobotlar", "Jamoa"], en: ["Orders", "Inventory", "Customers", "Reports", "Team"] },
        },
        repo: GH + "crm",
        slug: "savdocrm",
      },
      {
        name: "EduTrack",
        kind: { ru: "CRM учебного центра", uz: "Oʻquv markazi uchun CRM", en: "CRM for a learning center" },
        desc: {
          ru: "Посещаемость, оплаты, уведомления родителям и Telegram-бот для учеников. Учебному центру больше не нужно вести учёт в тетрадях и Excel.",
          uz: "Davomat, toʻlovlar, ota-onalarga bildirishnomalar va oʻquvchilar uchun Telegram-bot. Oʻquv markazi endi hisobni daftar va Excel’da yuritmaydi.",
          en: "Attendance, payments, parent notifications and a Telegram bot for students — no more tracking in notebooks and Excel.",
        },
        stack: ["NestJS", "Next.js", "Docker", "Telegram Bot"],
        cover: {
          label: { ru: "EduTrack — учебный центр", uz: "EduTrack — oʻquv markazi", en: "EduTrack — learning center" },
          nav: { ru: ["Посещаемость", "Оплаты", "Ученики", "Группы", "Уведомления"], uz: ["Davomat", "Toʻlovlar", "Oʻquvchilar", "Guruhlar", "Xabarlar"], en: ["Attendance", "Payments", "Students", "Groups", "Alerts"] },
          table: true,
        },
        repo: GH + "study_crm",
        slug: "edutrack",
      },
    ],
    more: [
      {
        name: "Pizza Cubick",
        slug: "pizza-cubick",
        kind: "Telegram Mini App",
        desc: {
          ru: "Заказ пиццы прямо в Telegram: бот, API, мини-приложение для клиентов и админ-панель для заказов. База — PostgreSQL через Prisma.",
          uz: "Telegram ichida pitsa buyurtma qilish: bot, API, mijozlar uchun mini-ilova va buyurtmalar uchun admin-panel. Maʼlumotlar bazasi — Prisma orqali PostgreSQL.",
          en: "Order pizza right inside Telegram: a bot, an API, a mini app for customers and an admin panel for orders. PostgreSQL via Prisma.",
        },
        stack: ["Node.js", "Prisma", "PostgreSQL", "Mini App"],
        cover: {
          label: "Pizza Cubick — Mini App",
          nav: { ru: ["Меню", "Корзина", "Заказ", "Доставка"], uz: ["Menyu", "Savat", "Buyurtma", "Yetkazish"], en: ["Menu", "Cart", "Order", "Delivery"] },
          phone: true,
        },
        repo: GH + "delivery",
      },
      {
        name: "SatPilot",
        slug: "satpilot",
        kind: { ru: "AI-тренер по SAT", uz: "SAT boʻyicha AI-murabbiy", en: "AI coach for the SAT" },
        desc: {
          ru: "Диагностика из 20 вопросов, ежедневный AI-план подготовки, AI-репетитор, режим фокуса с адаптивной сложностью, прогноз балла и тепловая карта активности.",
          uz: "20 savollik diagnostika, har kunlik AI-reja, AI-repetitor, moslashuvchan qiyinlikdagi fokus rejimi, ball prognozi va faollik xaritasi.",
          en: "A 20-question diagnostic, a daily AI study plan, an AI tutor, focus mode with adaptive difficulty, score forecasting and an activity heatmap.",
        },
        stack: ["React", "Zustand", "Gemini API", "Vercel Edge"],
        img: "img/projects/satpilot.jpg",
        live: "https://satpilot.vercel.app",
        liveLabel: "satpilot.vercel.app",
        repo: GH + "satpilot",
      },
      {
        name: "Edunify",
        slug: "edunify",
        kind: { ru: "AI-платформа для образования", uz: "Taʼlim uchun AI-platforma", en: "AI platform for education" },
        desc: {
          ru: "Фронтенд MVP с поддержкой нескольких организаций и трёх языков интерфейса.",
          uz: "Bir nechta tashkilot va uch tilli interfeysni qoʻllab-quvvatlovchi MVP frontendi.",
          en: "MVP front end with multi-organization support and a three-language UI.",
        },
        stack: ["React", "TypeScript", "React Query", "Zustand", "zod", "i18next", "Tailwind CSS"],
        cover: {
          label: { ru: "Edunify — кабинет учителя", uz: "Edunify — oʻqituvchi kabineti", en: "Edunify — teacher dashboard" },
          nav: { ru: ["Модули", "Уроки", "Классы", "Посещаемость", "Оплаты"], uz: ["Modullar", "Darslar", "Sinflar", "Davomat", "Toʻlovlar"], en: ["Modules", "Lessons", "Classes", "Attendance", "Payments"] },
        },
        repo: GH + "edunify",
      },
      {
        name: "Royal Music School",
        slug: "royal-music",
        kind: { ru: "Лендинг музыкальной школы", uz: "Musiqa maktabi lendingi", en: "Music school landing page" },
        desc: {
          ru: "Сайт школы, где я работаю: курсы, запись на бесплатный пробный урок, два языка, тёмная и светлая тема.",
          uz: "Men ishlayotgan maktab sayti: kurslar, bepul sinov darsiga yozilish, ikki til, qorongʻi va yorugʻ mavzu.",
          en: "Website for the school I work at: courses, free trial lesson sign-up, two languages, dark and light themes.",
        },
        stack: ["HTML", "CSS", "JavaScript", "Vercel Serverless", "Meta Pixel"],
        img: "img/projects/royalg.jpg",
        liveLabel: "royalg-liart.vercel.app",
        live: "https://royalg-liart.vercel.app",
        repo: GH + "royalg",
      },
      {
        name: { ru: "3D-приглашение", uz: "3D-taklifnoma", en: "3D invitation" },
        slug: "invitation-3d",
        kind: { ru: "Интерактивный WebGL-сайт", uz: "Interaktiv WebGL-sayt", en: "Interactive WebGL site" },
        desc: {
          ru: "Свадебная открытка, которая раскрывается в объёмную 3D-диораму. Параллакс от мыши и гироскопа.",
          uz: "Hajmli 3D-dioramaga ochiladigan toʻy taklifnomasi. Sichqoncha va giroskop parallaksi.",
          en: "A wedding invitation that unfolds into a 3D diorama. Mouse and gyroscope parallax.",
        },
        stack: ["Next.js", "TypeScript", "three.js", "React Three Fiber", "GSAP"],
        img: "img/projects/royaldance.jpg",
        liveLabel: "royaldance.vercel.app",
        live: "https://royaldance.vercel.app",
        repo: GH + "royaldance",
      },
    ],
    approach: {
      title: { ru: "Как я пишу код", uz: "Kodni qanday yozaman", en: "How I write code" },
      sub: {
        ru: "ИИ ускоряет работу, но решения и ответственность — мои.",
        uz: "AI ishni tezlashtiradi, lekin qarorlar va masʼuliyat — meniki.",
        en: "AI speeds me up, but the decisions and the responsibility are mine.",
      },
      items: [
        {
          title: { ru: "Код пишу сам", uz: "Kodni oʻzim yozaman", en: "I write the code" },
          text: {
            ru: "Продумываю архитектуру и структуру проекта, типизирую на TypeScript, держу код чистым и читаемым.",
            uz: "Loyiha arxitekturasi va tuzilmasini oʻylab chiqaman, TypeScript’da tiplayman, kodni toza va oʻqiladigan holda saqlayman.",
            en: "I design the architecture and project structure, type everything in TypeScript and keep the code clean and readable.",
          },
        },
        {
          title: { ru: "ИИ — инструмент, а не автор", uz: "AI — vosita, muallif emas", en: "AI is a tool, not the author" },
          text: {
            ru: "Использую Claude для рутины, ревью и ускорения. Каждую строчку понимаю и могу объяснить на собеседовании.",
            uz: "Claude’dan rutina, review va tezlashtirish uchun foydalanaman. Har bir qatorni tushunaman va suhbatda tushuntirib bera olaman.",
            en: "I use Claude for routine work, reviews and speed. I understand every line and can explain it in an interview.",
          },
        },
        {
          title: { ru: "Довожу до продакшена", uz: "Production’gacha yetkazaman", en: "I ship to production" },
          text: {
            ru: "Сервер, Docker, домен, HTTPS и поддержка после запуска — тоже на мне.",
            uz: "Server, Docker, domen, HTTPS va ishga tushirilgandan keyingi qoʻllab-quvvatlash — ham mening zimmamda.",
            en: "Server, Docker, domain, HTTPS and support after launch are on me too.",
          },
        },
      ],
    },
    crosslink: {
      title: { ru: "Понимаю не только код, но и бизнес", uz: "Nafaqat kodni, balki biznesni ham tushunaman", en: "I understand business, not just code" },
      text: {
        ru: "Я основатель Codov и веду рекламу в Royal. Поэтому делаю продукты, которые помогают продавать: CRM, боты для заявок, лендинги под рекламу.",
        uz: "Men Codov asoschisiman va Royal’da reklamani yuritaman. Shuning uchun sotuvga yordam beradigan mahsulotlar yarataman: CRM, arizalar uchun botlar, reklama lendinglari.",
        en: "I founded Codov and run ads at Royal, so I build products that help sell: CRMs, lead bots and landing pages for ad campaigns.",
      },
      label: { ru: "Профиль маркетолога", uz: "Marketolog profili", en: "Marketing profile" },
      to: "mkt",
    },
    experience: [
      {
        title: { ru: "Основатель · разработчик · маркетолог", uz: "Asoschi · dasturchi · marketolog", en: "Founder · developer · marketer" },
        org: { ru: "Codov — мой бренд", uz: "Codov — shaxsiy brendim", en: "Codov — my own brand" },
        date: W.ownBiz,
        brand: true,
        points: {
          ru: ["Основал и развиваю онлайн-школу программирования codov.uz.", "Сам разработал платформу Codov и IT-академию Codov Edu.", "Сам веду маркетинг: сайт, аналитика, реклама и набор учеников."],
          uz: ["codov.uz onlayn dasturlash maktabiga asos solganman va uni rivojlantiryapman.", "Codov platformasi va Codov Edu IT-akademiyasini oʻzim ishlab chiqdim.", "Marketingni oʻzim yuritaman: sayt, analitika, reklama va oʻquvchilar qabuli."],
          en: ["Founded and growing the codov.uz online coding school.", "Built the Codov platform and the Codov Edu IT academy myself.", "Run the marketing myself: website, analytics, ads and student enrollment."],
        },
      },
      {
        title: { ru: "Software Engineer и маркетолог", uz: "Software Engineer va marketolog", en: "Software Engineer & marketer" },
        org: "Royal",
        date: { ru: "фев 2026 — н. в.", uz: "2026-yil fevral — hozir", en: "Feb 2026 — present" },
        points: {
          ru: ["Разрабатываю веб-сайты и платформы компании.", "Создал CRM для компании.", "Отвечаю за всю IT-инфраструктуру и технологии.", "Дополнительно веду рекламу и маркетинг, поэтому понимаю задачи бизнеса."],
          uz: ["Kompaniya veb-saytlari va platformalarini ishlab chiqaman.", "Kompaniya uchun CRM yaratdim.", "Butun IT-infratuzilma va texnologiyalar uchun javobgarman.", "Qoʻshimcha ravishda reklama va marketingni yuritaman, shuning uchun biznes vazifalarini tushunaman."],
          en: ["Build the company's websites and platforms.", "Created the company CRM.", "Own the entire IT infrastructure and tech stack.", "Also run advertising and marketing, so I understand the business side."],
        },
      },
      {
        title: { ru: "Разработчик · DevOps", uz: "Dasturchi · DevOps", en: "Developer · DevOps" },
        org: { ru: "Собственные проекты", uz: "Shaxsiy loyihalar", en: "Own projects" },
        date: { ru: "2023 — н. в.", uz: "2023 — hozir", en: "2023 — present" },
        points: {
          ru: ["Создаю обучающие платформы, CRM, AI-сервисы, Telegram-боты и Mini Apps.", "Встраиваю ИИ-ассистентов, ограниченных темой продукта: на посторонние вопросы они не отвечают.", "Деплою на Linux-серверы, настраиваю домены, DNS и хостинг."],
          uz: ["Taʼlim platformalari, CRM, AI-servislar, Telegram-botlar va Mini Apps yarataman.", "Mahsulot mavzusi bilan cheklangan AI-assistentlarni joriy qilaman: begona savollarga ular javob bermaydi.", "Linux serverlarga deploy qilaman, domen, DNS va hostingni sozlayman."],
          en: ["Build learning platforms, CRMs, AI services, Telegram bots and Mini Apps.", "Embed AI assistants scoped to the product's topic — they don't answer off-topic questions.", "Deploy to Linux servers; set up domains, DNS and hosting."],
        },
      },
      {
        title: { ru: "Преподаватель IT и математики, системный администратор", uz: "IT va matematika oʻqituvchisi, tizim administratori", en: "IT & math teacher, system administrator" },
        org: "Andijan Development Center (ADC)",
        date: { ru: "май 2024 — н. в.", uz: "2024-yil may — hozir", en: "May 2024 — present" },
        points: {
          ru: ["Преподаю IT и математику.", "Обслуживаю сеть, Wi-Fi и компьютеры, устраняю неполадки."],
          uz: ["IT va matematikadan dars beraman.", "Tarmoq, Wi-Fi va kompyuterlarga xizmat koʻrsataman, nosozliklarni bartaraf etaman."],
          en: ["Teach IT and math.", "Maintain the network, Wi-Fi and computers; troubleshoot issues."],
        },
      },
    ],
    skills: [
      { group: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "HTML / CSS", "Tailwind CSS", "Bootstrap", "three.js"] },
      { group: { ru: "Backend и базы", uz: "Backend va bazalar", en: "Backend & databases" }, items: ["Node.js", "NestJS", "REST API", "PostgreSQL", "SQL", "Prisma"] },
      { group: "DevOps", items: ["Linux", "Docker", "Git · GitHub", "GitHub Actions", "Caddy", W.deploy, "DNS", W.domains] },
      { group: { ru: "AI и боты", uz: "AI va botlar", en: "AI & bots" }, items: ["LLM", "Gemini API", "Anthropic API", W.aiInt, W.bots, "Mini Apps"] },
      { group: { ru: "Ещё", uz: "Yana", en: "Also" }, items: ["Figma", "UX / UI", "Webflow", "Shopify", W.net] },
    ],
    contactTitle: {
      ru: "Нужна платформа, CRM или бот? <em>Давайте обсудим.</em>",
      uz: "Platforma, CRM yoki bot kerakmi? <em>Keling, gaplashamiz.</em>",
      en: "Need a platform, CRM or bot? <em>Let's talk.</em>",
    },
  },

  /* ======================================================= MARKETING */
  mkt: {
    kineticPre: { ru: "Делаю", uz: "", en: "I make" },
    kineticPost: "",
    rotator: {
      ru: ["Reels и Shorts", "таргет в Facebook Ads", "заявки из рекламы", "визуал для бренда", "лендинги под кампании"],
      uz: ["Reels va Shorts tayyorlayman", "Facebook Ads’da target sozlayman", "reklamadan arizalar olib kelaman", "brend uchun vizual yarataman", "kampaniyalar uchun lending qilaman"],
      en: ["Reels & Shorts", "Facebook Ads campaigns", "leads from ads", "visuals for brands", "campaign landing pages"],
    },
    summary: {
      ru: "Маркетолог, контент-мейкер и таргетолог. Основатель онлайн-школы Codov — сам веду её маркетинг и набор учеников. Снимаю и монтирую Reels с motion-дизайном, запускаю рекламу на лиды, а сайт или Telegram-бота под кампанию делаю сам.",
      uz: "Marketolog, kontent-meyker va targetolog. Codov onlayn maktabining asoschisiman — uning marketingi va oʻquvchilar qabulini oʻzim yurgizaman. Reels’ni motion-dizayn bilan tayyorlayman, lidlar uchun reklama ishga tushiraman, kampaniya uchun sayt yoki Telegram-botni esa oʻzim yasayman.",
      en: "Marketer, content creator and ads specialist. Founder of the Codov online school — I run its marketing and student enrollment myself. I shoot and edit Reels with motion design, launch lead-gen ads, and build the campaign's landing page or Telegram bot myself.",
    },
    cv: "cv/Ozodbek_Sokhibjonov_Content_Maker.pdf",
    stats: [
      { num: "4", text: { ru: "направления: видео, реклама, визуал, IT", uz: "yoʻnalish: video, reklama, vizual, IT", en: "areas: video, ads, visuals, IT" } },
      { num: "2024", text: { ru: "начал в маркетинге", uz: "marketingda boshlagan yilim", en: "started in marketing" } },
      { num: "300+", text: { ru: "учеников обучил — умею объяснять просто", uz: "oʻquvchini oʻqitganman — sodda tushuntiraman", en: "students taught — I explain things simply" } },
      { num: "3", text: { ru: "языка: узбекский, русский, английский", uz: "til: oʻzbek, rus, ingliz", en: "languages: Uzbek, Russian, English" } },
    ],
    marquee: ["Reels", "Shorts", "After Effects", "DaVinci Resolve", "Motion design", "Facebook Ads", W.targeting, W.leadgen, "SMM", "Figma", "Photoshop", "Illustrator", "UX / UI", W.bots, W.landings],
    workTitle: { ru: "Чем я полезен бизнесу", uz: "Biznesga qanday foyda keltiraman", en: "How I help businesses" },
    workSub: {
      ru: "Закрываю путь клиента целиком: внимание → интерес → заявка → продажа.",
      uz: "Mijoz yoʻlini toʻliq qamrab olaman: eʼtibor → qiziqish → ariza → sotuv.",
      en: "I cover the whole customer journey: attention → interest → lead → sale.",
    },
    services: [
      {
        name: { ru: "Видеоконтент", uz: "Video kontent", en: "Video content" },
        kind: { ru: "Reels и Shorts", uz: "Reels va Shorts", en: "Reels & Shorts" },
        desc: { ru: "Монтаж, motion-дизайн и интерактивные форматы для Instagram и YouTube.", uz: "Instagram va YouTube uchun montaj, motion-dizayn va interaktiv formatlar.", en: "Editing, motion design and interactive formats for Instagram and YouTube." },
        stack: ["After Effects", "DaVinci Resolve", "Motion"],
      },
      {
        name: { ru: "Реклама", uz: "Reklama", en: "Advertising" },
        kind: { ru: "Таргет и лиды", uz: "Target va lidlar", en: "Targeting & leads" },
        desc: { ru: "Таргет в Facebook Ads и привлечение заявок — от запуска до работы с лидами.", uz: "Facebook Ads’da target va arizalar jalb qilish — ishga tushirishdan lidlar bilan ishlashgacha.", en: "Facebook Ads targeting and lead generation — from launch to working the leads." },
        stack: ["Facebook Ads", W.targeting, W.leadgen],
      },
      {
        name: { ru: "Визуал", uz: "Vizual", en: "Visuals" },
        kind: { ru: "Дизайн", uz: "Dizayn", en: "Design" },
        desc: { ru: "Посты, креативы, веб- и UX-дизайн.", uz: "Postlar, kreativlar, veb va UX-dizayn.", en: "Posts, ad creatives, web and UX design." },
        stack: ["Figma", "Photoshop", "Illustrator"],
      },
      {
        name: { ru: "Инструменты для продаж", uz: "Sotuv vositalari", en: "Sales tools" },
        kind: { ru: "Сайты и боты", uz: "Saytlar va botlar", en: "Websites & bots" },
        desc: { ru: "Лендинги, CRM и Telegram-боты под рекламную кампанию — без отдельного подрядчика.", uz: "Reklama kampaniyasi uchun lendinglar, CRM va Telegram-botlar — alohida pudratchisiz.", en: "Landing pages, CRMs and Telegram bots for an ad campaign — no separate contractor needed." },
        stack: [W.landings, "CRM", W.bots],
      },
    ],
    casesTitle: { ru: "Лендинги под рекламу, которые я сделал", uz: "Men yaratgan reklama lendinglari", en: "Ad landing pages I built" },
    featured: [
      {
        name: "Codov",
        brand: true,
        kind: { ru: "Лендинг онлайн-школы", uz: "Onlayn maktab lendingi", en: "Online school landing page" },
        desc: {
          ru: "Мой бренд: сам веду маркетинг и сам сделал сайт. Оффер «первый урок бесплатно», запись на пробный урок, аналитика через Яндекс Метрику и Meta Pixel для рекламы.",
          uz: "Shaxsiy brendim: marketingni ham, saytni ham oʻzim qildim. «Birinchi dars bepul» taklifi, sinov darsiga yozilish, reklama uchun Yandex Metrika va Meta Pixel analitikasi.",
          en: "My own brand: I run the marketing and built the site. A “first lesson free” offer, trial-lesson sign-up, and Yandex Metrica + Meta Pixel analytics for ads.",
        },
        stack: [W.leadgen, "Meta Pixel", { ru: "Яндекс Метрика", uz: "Yandex Metrika", en: "Yandex Metrica" }],
        img: "img/projects/codov.jpg",
        live: "https://www.codov.uz",
        liveLabel: "codov.uz",
        repo: GH + "codov",
        slug: "codov",
      },
      {
        name: "Royal Music School",
        kind: { ru: "Лендинг курса гитары", uz: "Gitara kursi lendingi", en: "Guitar course landing page" },
        desc: {
          ru: "Лендинг школы, где я веду маркетинг: сильный оффер, цифры доверия и кнопка записи на бесплатный пробный урок. Узбекский и русский языки.",
          uz: "Men marketingini yuritadigan maktab lendingi: kuchli taklif, ishonch raqamlari va bepul sinov darsiga yozilish tugmasi. Oʻzbek va rus tillarida.",
          en: "Landing page for the school where I run marketing: a strong offer, trust numbers and a free trial lesson sign-up button. Uzbek and Russian.",
        },
        stack: [{ ru: "Оффер", uz: "Taklif", en: "Offer" }, { ru: "Лид-форма", uz: "Lid-forma", en: "Lead form" }, "UZ / RU"],
        img: "img/projects/royalg.jpg",
        live: "https://royalg-liart.vercel.app",
        liveLabel: "royalg-liart.vercel.app",
        repo: GH + "royalg",
      },
    ],
    crosslink: {
      title: { ru: "Маркетолог, который умеет программировать", uz: "Dasturlashni biladigan marketolog", en: "A marketer who can code" },
      text: {
        ru: "Не нужно ждать разработчика: лендинг под кампанию, бот для приёма заявок или CRM для лидов я сделаю сам.",
        uz: "Dasturchini kutish shart emas: kampaniya uchun lending, arizalar uchun bot yoki lidlar uchun CRM’ni oʻzim yasayman.",
        en: "No need to wait for a developer: I'll build the campaign landing page, the lead bot or the CRM myself.",
      },
      label: { ru: "Проекты разработчика", uz: "Dasturchi loyihalari", en: "Developer work" },
      to: "dev",
    },
    experience: [
      {
        title: { ru: "Основатель и маркетолог", uz: "Asoschi va marketolog", en: "Founder & marketer" },
        org: { ru: "Codov — мой бренд, групповые онлайн-курсы", uz: "Codov — shaxsiy brendim, guruhli onlayn kurslar", en: "Codov — my own brand, group online courses" },
        date: W.ownBiz,
        brand: true,
        points: {
          ru: ["Сам планирую маркетинг, веду соцсети и развиваю курсы.", "Набираю учеников и получаю заявки через соцсети и рекламу.", "Сам сделал сайт codov.uz с записью на пробный урок."],
          uz: ["Marketingni oʻzim rejalashtiraman, ijtimoiy tarmoqlarni yuritaman va kurslarni rivojlantiraman.", "Ijtimoiy tarmoqlar va reklama orqali oʻquvchilar va arizalar jalb qilaman.", "codov.uz saytini sinov darsiga yozilish bilan oʻzim yaratdim."],
          en: ["Plan the marketing, run social media and grow the courses myself.", "Recruit students and get leads through social media and ads.", "Built the codov.uz site with trial-lesson sign-up myself."],
        },
      },
      {
        title: { ru: "Маркетолог и Software Engineer", uz: "Marketolog va Software Engineer", en: "Marketer & Software Engineer" },
        org: "Royal",
        date: { ru: "фев 2026 — н. в.", uz: "2026-yil fevral — hozir", en: "Feb 2026 — present" },
        points: {
          ru: ["Отвечаю за рекламу и маркетинг компании.", "Настраиваю таргетированную рекламу и работаю с лидами.", "Делаю посты и Reels.", "Создаю сайты и платформы, разработал CRM компании."],
          uz: ["Kompaniya reklamasi va marketingi uchun javobgarman.", "Targetli reklamani sozlayman va lidlar bilan ishlayman.", "Postlar va Reels tayyorlayman.", "Saytlar va platformalar yarataman, kompaniya CRM’ini ishlab chiqdim."],
          en: ["Own the company's advertising and marketing.", "Set up targeted ads and work the leads.", "Create posts and Reels.", "Build websites and platforms; developed the company CRM."],
        },
      },
      {
        title: { ru: "Контент-мейкер", uz: "Kontent-meyker", en: "Content creator" },
        org: "Instagram",
        date: "",
        points: {
          ru: ["Создаю Reels, Shorts и интерактивный контент.", "Монтирую видео и делаю motion-дизайн в After Effects и DaVinci Resolve."],
          uz: ["Reels, Shorts va interaktiv kontent yarataman.", "After Effects va DaVinci Resolve’da video montaj va motion-dizayn qilaman."],
          en: ["Create Reels, Shorts and interactive content.", "Edit video and do motion design in After Effects and DaVinci Resolve."],
        },
      },
      {
        title: { ru: "Маркетолог, UX/UI-дизайнер, преподаватель", uz: "Marketolog, UX/UI-dizayner, oʻqituvchi", en: "Marketer, UX/UI designer, teacher" },
        org: "Andijan Development Center (ADC)",
        date: { ru: "май 2024 — н. в.", uz: "2024-yil may — hozir", en: "May 2024 — present" },
        points: {
          ru: ["Привлекал новых учеников в учебный центр.", "Занимаюсь UX/UI-, веб- и визуальным дизайном.", "Работаю в Figma, Photoshop и Adobe Illustrator.", "Преподаю: умею просто объяснять сложное, что помогает и в контенте."],
          uz: ["Oʻquv markaziga yangi oʻquvchilar jalb qildim.", "UX/UI, veb va vizual dizayn bilan shugʻullanaman.", "Figma, Photoshop va Adobe Illustrator’da ishlayman.", "Dars beraman: murakkabni sodda tushuntira olaman — bu kontentda ham yordam beradi."],
          en: ["Brought new students to the learning center.", "Do UX/UI, web and visual design.", "Work in Figma, Photoshop and Adobe Illustrator.", "Teach — I can explain complex things simply, which helps with content too."],
        },
      },
    ],
    skills: [
      { group: { ru: "Видео", uz: "Video", en: "Video" }, items: ["After Effects", "DaVinci Resolve", "Motion design", W.editing, "Reels / Shorts"] },
      { group: { ru: "Дизайн", uz: "Dizayn", en: "Design" }, items: ["Figma", "Photoshop", "Illustrator", "Visual design", "Web design", "UX / UI", "Game design"] },
      { group: { ru: "Маркетинг", uz: "Marketing", en: "Marketing" }, items: ["Facebook Ads", W.targeting, W.leadgen, "SMM", W.posts] },
      { group: { ru: "Технологии", uz: "Texnologiyalar", en: "Tech" }, items: [W.aiTools, W.sites, "Webflow", "Shopify", W.bots] },
    ],
    contactTitle: {
      ru: "Нужен контент или реклама, которая приводит заявки? <em>Напишите.</em>",
      uz: "Ariza olib keladigan kontent yoki reklama kerakmi? <em>Yozing.</em>",
      en: "Need content or ads that bring in leads? <em>Get in touch.</em>",
    },
  },
};

/* ---------------------------------------------------------- state & helpers */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const params = new URLSearchParams(location.search);
let lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : "ru";
let role = DATA[params.get("role")] ? params.get("role") : "dev";

/** перевод: строка — как есть, объект {ru,uz,en} — по текущему языку */
const t = (v) => (v && typeof v === "object" && !Array.isArray(v) && "ru" in v ? v[lang] ?? v.ru : v);
const ui = (k) => t(UI[k]) ?? k;

const ICON = {
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.3 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/>',
  arrow: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
};
const svg = (name, size = 16, sw = 2) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

/* ---------------------------------------------------------- templates */
const stackLine = (list) => `<p class="stack">${list.map((x) => `<span>${esc(t(x))}</span>`).join(' <i>/</i> ')}</p>`;

const links = (p) => `
  <div class="links">
    ${p.live ? `<a class="link link--live" href="${p.live}" target="_blank" rel="noopener">${ui("site")} ${svg("arrow", 14, 2.4)}</a>` : ""}
    ${p.repo ? `<a class="link" href="${p.repo}" target="_blank" rel="noopener">${svg("github", 14)} ${ui("code")}</a>` : ""}
  </div>`;

const BAR_H = [38, 62, 48, 78, 56, 90, 68, 84];

function coverMock(p) {
  const c = p.cover;
  const nav = t(c.nav);
  if (c.phone) {
    return `
      <div class="screen__view mock mock--phone">
        <div class="phone">
          <div class="phone__head"><span class="phone__ava">PC</span><span><b>${esc(t(p.name))}</b><small>Mini App · Telegram</small></span></div>
          <div class="phone__tabs">${nav.map((n, i) => `<span class="${i === 0 ? "is-on" : ""}">${esc(n)}</span>`).join("")}</div>
          <div class="phone__grid">${[0, 1, 2, 3].map(() => `<div class="phone__card"><i></i><b></b><s></s></div>`).join("")}</div>
          <div class="phone__btn">${ui("order")}</div>
        </div>
      </div>`;
  }
  let main;
  if (c.metrics) {
    main = `
      <div class="mock__metrics">${c.metrics.map(([n, l]) => `<div class="mock__metric"><b>${esc(n)}</b><span>${esc(t(l))}</span></div>`).join("")}</div>
      <div class="mock__chart">${BAR_H.map((h) => `<i style="--h:${h}%"></i>`).join("")}</div>`;
  } else if (c.table) {
    main = `
      <div class="mock__toolbar"><span></span><span></span><b></b></div>
      <div class="mock__table">${[0, 1, 2, 3, 4].map((r) => `<div class="mock__row"><i></i><s style="--w:${[64, 48, 72, 56, 40][r]}%"></s>${[0, 1, 2, 3, 4].map((k) => `<em class="${(r + k) % 3 === 0 ? "off" : ""}"></em>`).join("")}</div>`).join("")}</div>`;
  } else {
    main = `
      <div class="mock__kpis">${[0, 1, 2].map(() => `<div class="mock__kpi"><s></s><b></b></div>`).join("")}</div>
      <div class="mock__chart">${BAR_H.map((h) => `<i style="--h:${h}%"></i>`).join("")}</div>
      <div class="mock__list">${[0, 1, 2].map(() => `<div><i></i><s></s><b></b></div>`).join("")}</div>`;
  }
  return `
    <div class="screen__view mock">
      <aside class="mock__side">
        <span class="mock__logo">${esc(t(p.name))}</span>
        ${nav.map((n, i) => `<span class="mock__nav ${i === 0 ? "is-on" : ""}">${esc(n)}</span>`).join("")}
      </aside>
      <div class="mock__main">${main}</div>
    </div>`;
}

const PAGE = document.body.dataset.page || "home";
const caseOf = (p) => (p.slug && typeof CASES !== "undefined" ? CASES[p.slug] : null);
const detailsHref = (p) => `project.html?id=${p.slug}&lang=${lang}`;

function shotView(p) {
  const name = t(p.name);
  return p.cover
    ? coverMock(p)
    : `<div class="screen__view"><img src="${p.img}" alt="${esc(name)}" loading="lazy" width="1200" height="${p.img.includes("codov") ? 692 : 750}"></div>`;
}
const screen = (p) => `
  <div class="screen">
    <div class="screen__bar"><i></i><i></i><i></i><span>${esc(p.cover ? t(p.cover.label) : p.liveLabel)}</span></div>
    ${shotView(p)}
  </div>`;

const metaLine = (p, i) => `
  <p class="proj__meta">
    ${i != null ? `<span class="proj__idx">${String(i + 1).padStart(2, "0")}</span>` : ""}
    <span>${esc(t(p.kind))}</span>
    ${p.brand ? `<span class="badge">● ${ui("brand")}</span>` : ""}
  </p>`;

function projectCard(p, i) {
  const c = caseOf(p);
  const href = c ? detailsHref(p) : p.live || p.repo;
  const ext = c ? "" : ' target="_blank" rel="noopener"';
  return `
  <article class="proj reveal">
    <a class="proj__shot" href="${href}"${ext} aria-label="${esc(t(p.name))}">${screen(p)}</a>
    <div class="proj__body">
      ${metaLine(p, i)}
      <h3 class="proj__name">${esc(t(p.name))}</h3>
      <p class="proj__desc">${esc(t(c ? c.teaser : p.desc))}</p>
      <div class="links">
        ${c ? `<a class="link link--more" href="${detailsHref(p)}">${ui("more.btn")} <span aria-hidden="true">→</span></a>` : ""}
        ${p.live ? `<a class="link ${c ? "" : "link--live"}" href="${p.live}" target="_blank" rel="noopener">${ui("site")} ${svg("arrow", 14, 2.4)}</a>` : ""}
        ${p.repo ? `<a class="link" href="${p.repo}" target="_blank" rel="noopener">${svg("github", 14)} ${ui("code")}</a>` : ""}
      </div>
    </div>
  </article>`;
}

const moreRow = (p) => `
  <li class="mini reveal">
    ${caseOf(p) ? `<a class="mini__name" href="${detailsHref(p)}">${esc(t(p.name))}</a>` : `<span class="mini__name">${esc(t(p.name))}</span>`}
    <span class="mini__kind">${esc(t(p.kind))}</span>
    <span class="mini__links">
      ${caseOf(p) ? `<a class="mini__more" href="${detailsHref(p)}">${ui("more.btn")} →</a>` : ""}
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${ui("site")} ↗</a>` : ""}
      ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
    </span>
  </li>`;

/* ---------------------------------------------------------- render */
let rotatorTimer;

function applyUI() {
  document.documentElement.lang = lang;
  document.title = ui("meta.title");
  $$("[data-i18n]").forEach((el) => (el.textContent = ui(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = ui(el.dataset.i18nHtml)));
  $$("[data-lang]").forEach((b) => b.classList.toggle("is-on", b.dataset.lang === lang));
  const dark = document.documentElement.dataset.theme === "dark";
  $("[data-theme-toggle]").setAttribute("aria-label", ui(dark ? "theme.light" : "theme.dark"));
  $("[data-theme-toggle]").title = ui(dark ? "theme.light" : "theme.dark");
}

function render() {
  if (PAGE === "project") return renderProject();
  const d = DATA[role];
  const isDev = role === "dev";
  document.body.dataset.role = role;
  applyUI();

  $('a[href="#work"]').textContent = ui(isDev ? "nav.work" : "nav.work.mkt");
  $('[data-bind="kineticPre"]').textContent = t(d.kineticPre);
  $('[data-bind="kineticPost"]').textContent = t(d.kineticPost);
  $('[data-bind="summary"]').textContent = t(d.summary);
  $('[data-bind-href="cv"]').setAttribute("href", d.cv);
  $('[data-bind="workTitle"]').textContent = t(d.workTitle);
  $('[data-bind="workSub"]').textContent = t(d.workSub);
  $('[data-bind="contactTitle"]').innerHTML = t(d.contactTitle);

  $('[data-bind="now"]').innerHTML = NOW.map(
    (n) => `<li><b>${esc(t(n.org))}</b><span>${esc(t(n.text))}</span><em>${esc(t(n.meta))}</em></li>`
  ).join("");

  $('[data-bind="stats"]').innerHTML = d.stats
    .map((s) => `<li class="stat reveal"><span class="stat__num" data-count="${esc(s.num)}">${esc(s.num)}</span><span class="stat__text">${esc(t(s.text))}</span></li>`)
    .join("");

  const mq = d.marquee.map((x) => `<span>${esc(t(x))}</span><i>✳</i>`).join("");
  $('[data-bind="marquee"]').innerHTML = mq + mq;

  let work = "";
  if (isDev) {
    work += `<div class="projects">${d.featured.map(projectCard).join("")}</div>`;
    work += `<h3 class="subhead reveal">${ui("more")} <span>— ${ui("more.sub")}</span></h3>`;
    work += `<ul class="minis">${d.more.map(moreRow).join("")}</ul>`;
    const a = d.approach;
    work += `
      <div class="approach reveal">
        <div class="approach__head">
          <h3 class="approach__title">${esc(t(a.title))}</h3>
          <p class="approach__sub">${esc(t(a.sub))}</p>
        </div>
        <ol class="approach__list">${a.items
          .map((it, i) => `<li><span>0${i + 1}</span><h4>${esc(t(it.title))}</h4><p>${esc(t(it.text))}</p></li>`)
          .join("")}</ol>
      </div>`;
  } else {
    work += `<ol class="services">${d.services
      .map(
        (s, i) => `
      <li class="service reveal">
        <span class="service__num">0${i + 1}</span>
        <div>
          <p class="service__kind">${esc(t(s.kind))}</p>
          <h3 class="service__name">${esc(t(s.name))}</h3>
          <p class="service__desc">${esc(t(s.desc))}</p>
        </div>
      </li>`
      )
      .join("")}</ol>`;
    work += `<h3 class="subhead reveal">${esc(t(d.casesTitle))} <span>— ${ui("cases.sub")}</span></h3>`;
    work += `<div class="projects">${d.featured.map(projectCard).join("")}</div>`;
  }
  $('[data-bind="work"]').innerHTML = work;

  $('[data-bind="crosslink"]').hidden = isDev;
  $('[data-bind="crosslink"]').innerHTML = isDev ? "" : `
    <div>
      <h3 class="crosslink__title">${esc(t(d.crosslink.title))}</h3>
      <p class="crosslink__text">${esc(t(d.crosslink.text))}</p>
    </div>
    <button class="btn btn--ink" data-switch="${d.crosslink.to}">${esc(t(d.crosslink.label))} ${svg("arrow", 16, 2.4)}</button>`;

  $('[data-bind="experience"]').innerHTML = d.experience
    .map(
      (e) => `
      <li class="tl ${e.brand ? "tl--brand" : ""} reveal">
        <details>
          <summary>
            <span class="tl__date">${esc(t(e.date) || ui("parallel"))}</span>
            <span class="tl__title">${esc(t(e.title))}</span>
            <span class="tl__org">${esc(t(e.org))}</span>
            <span class="tl__toggle" aria-hidden="true"></span>
          </summary>
          <ul class="tl__points">${t(e.points).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </details>
      </li>`
    )
    .join("");

  $('[data-bind="teach"]').innerHTML = TEACH.map(
    (x) => `<li class="teach__item reveal"><span class="teach__date">${esc(t(x.date))}</span><h3>${esc(t(x.org))}</h3><p>${esc(t(x.text))}</p></li>`
  ).join("");

  const skillRow = (name, body) => `<div class="skill reveal"><h3 class="skill__name">${name}</h3>${body}</div>`;
  const pills = (items) => `<ul class="pills">${items.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul>`;
  $('[data-bind="skills"]').innerHTML =
    d.skills.map((g) => skillRow(esc(t(g.group)), pills(g.items))).join("") +
    skillRow(ui("langs.title"), pills([
      `${ui("langs.uz")} — ${ui("langs.native").toLowerCase()}`,
      `${ui("langs.ru")} — C1`,
      `${ui("langs.en")} — B2`,
    ])) +
    skillRow(ui("edu.title"), `<p class="skill__text"><b>${ui("edu.p1")}</b> · ${ui("edu.d1")} <span>(${ui("edu.y1")})</span><br>${ui("edu.p2")} · ${ui("edu.d2")} <span>(2023 — 2025)</span></p>`);

  $$(".switch__btn").forEach((b) => {
    const on = b.dataset.role === role;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on);
  });
  moveGlider();
  startRotator(t(d.rotator));
  observeReveals();
  countUp();
}

/* ---------------------------------------------------------- project page */
function renderProject() {
  document.body.dataset.role = "dev";
  applyUI();
  const list = DATA.dev.featured.concat(DATA.dev.more).filter((p) => caseOf(p));
  const idx = list.findIndex((p) => p.slug === params.get("id"));
  if (idx < 0) return location.replace("index.html#work");
  const p = list[idx];
  const c = caseOf(p);
  const next = list[(idx + 1) % list.length];
  document.title = `${t(p.name)} — ${ui("name.full")}`;

  const block = (n, key, body) => `
    <section class="cs__row reveal">
      <h2 class="cs__label"><span>0${n}</span>${ui("case." + key)}</h2>
      <div class="cs__body">${body}</div>
    </section>`;

  const arch = `
    <div class="arch">
      <div class="arch__stack">
        ${c.layers
          .map((l) => `<div class="arch__layer"><span class="arch__name">${esc(t(l.name))}</span><code>${esc(l.tech)}</code><small>${esc(t(l.note))}</small></div>`)
          .join('<i class="arch__arrow" aria-hidden="true">↓</i>')}
      </div>
      <div class="arch__side">
        <span class="arch__link" aria-hidden="true">↔</span>
        <div class="arch__layer arch__layer--side"><span class="arch__name">${esc(t(c.side.name))}</span><code>${esc(c.side.tech)}</code><small>${esc(t(c.side.note))}</small></div>
      </div>
    </div>
    <p class="arch__infra"><b>${ui("case.infra")}</b>${esc(t(c.infra))}</p>`;

  $('[data-bind="project"]').innerHTML = `
    <header class="ph container">
      <a class="back" href="index.html?lang=${lang}#work"><span aria-hidden="true">←</span> ${ui("back")}</a>
      <div class="ph__grid">
        <div class="ph__text reveal">
          ${metaLine(p)}
          <h1 class="ph__title">${esc(t(p.name))}</h1>
          <p class="ph__lead">${esc(t(p.desc))}</p>
          ${links(p)}
        </div>
        <div class="ph__shot reveal">${screen(p)}</div>
      </div>
    </header>

    <div class="cs container">
      ${block(1, "problem", `<p class="cs__big">${esc(t(c.problem))}</p>`)}
      ${block(2, "solution", `<p>${esc(t(c.solution))}</p>`)}
      ${block(3, "features", `<ul class="feat">${c.features.map((f) => `<li>${esc(t(f))}</li>`).join("")}</ul>`)}
      ${block(4, "arch", arch)}
      ${block(5, "stack", `<ul class="pills">${p.stack.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul>`)}
      ${block(6, "role", `<p>${esc(t(c.role))}</p>`)}
    </div>

    <div class="container">
      <a class="next reveal" href="${detailsHref(next)}">
        <span class="next__label">${ui("next")}</span>
        <span class="next__name">${esc(t(next.name))} <i aria-hidden="true">→</i></span>
      </a>
      <div class="crosslink reveal">
        <div>
          <h3 class="crosslink__title">${ui("proj.cta.title")}</h3>
          <p class="crosslink__text">${ui("proj.cta.text")}</p>
        </div>
        <a class="btn btn--ink" href="index.html?lang=${lang}#contact">${ui("nav.cta")} ${svg("arrow", 16, 2.4)}</a>
      </div>
    </div>`;
  fitTitle();
  observeReveals();
}

/* shrink a long project name so its longest word fits the column */
function fitTitle() {
  const h = $(".ph__title");
  if (!h) return;
  h.style.fontSize = "";
  let size = parseFloat(getComputedStyle(h).fontSize);
  while (h.scrollWidth > h.clientWidth + 1 && size > 28) {
    size -= 2;
    h.style.fontSize = size + "px";
  }
}
if (PAGE === "project") {
  let fitTimer;
  addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitTitle, 100); });
  if (document.fonts) document.fonts.ready.then(fitTitle);
}

/* ---------------------------------------------------------- rotator */
function startRotator(words) {
  const el = $('[data-bind="rotator"]');
  clearInterval(rotatorTimer);
  let i = 0;
  const show = () => {
    el.innerHTML = `<span class="rotator__word">${esc(words[i])}</span>`;
    i = (i + 1) % words.length;
  };
  show();
  if (!reduceMotion) rotatorTimer = setInterval(show, 2300);
}

/* ---------------------------------------------------------- switch glider */
function moveGlider() {
  const sw = $(".switch");
  if (!sw) return;
  const a = $(".switch__btn.is-active", sw);
  const g = $(".switch__glider", sw);
  if (!a || !g) return;
  g.style.width = `${a.offsetWidth}px`;
  g.style.transform = `translateX(${a.offsetLeft}px)`;
}

/* ---------------------------------------------------------- reveal on scroll */
const io = "IntersectionObserver" in window
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" })
  : null;

function observeReveals() {
  const vh = innerHeight || 800;
  $$(".reveal:not(.is-in)").forEach((el) => {
    if (!io || reduceMotion || el.getBoundingClientRect().top < vh) {
      requestAnimationFrame(() => el.classList.add("is-in"));
      setTimeout(() => el.classList.add("is-in"), 400);
    } else io.observe(el);
  });
}
addEventListener("scroll", () => {
  const vh = innerHeight;
  $$(".reveal:not(.is-in)").forEach((el) => el.getBoundingClientRect().top < vh * 0.95 && el.classList.add("is-in"));
}, { passive: true });

/* ---------------------------------------------------------- count up */
function countUp() {
  if (reduceMotion) return;
  $$(".stat__num[data-count]").forEach((el) => {
    const m = el.dataset.count.match(/^(\d+)(.*)$/);
    if (!m) return;
    const target = +m[1], suffix = m[2], from = target > 1000 ? target - 12 : 0, t0 = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / 1000), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(from + (target - from) * e) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------------------------------------------------------- state changes */
function syncURL() {
  const url = new URL(location.href);
  if (role === "dev" || PAGE === "project") url.searchParams.delete("role"); // главная страница — профиль программиста
  else url.searchParams.set("role", role);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
}

function softRender() {
  const main = $("main");
  main.classList.add("is-switching");
  setTimeout(() => { render(); main.classList.remove("is-switching"); }, 180);
}

function setRole(r) {
  if (!DATA[r] || r === role) return;
  role = r;
  syncURL();
  softRender();
}

function setLang(l) {
  if (!LANGS.includes(l) || l === lang) return;
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  syncURL();
  softRender();
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#0e0e10" : "#fbfaf6");
  applyUI();
}

/* ---------------------------------------------------------- init */
document.documentElement.classList.add("no-anim");
try { localStorage.setItem("lang", lang); } catch (e) {}
render();
if (document.documentElement.dataset.theme === "dark") $('meta[name="theme-color"]').setAttribute("content", "#0e0e10");
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("no-anim")));

document.addEventListener("click", (e) => {
  const tab = e.target.closest(".switch__btn");
  if (tab) return setRole(tab.dataset.role);

  const lb = e.target.closest("[data-lang]");
  if (lb) return setLang(lb.dataset.lang);

  if (e.target.closest("[data-theme-toggle]")) return toggleTheme();

  const sw = e.target.closest("[data-switch]");
  if (sw) {
    setRole(sw.dataset.switch);
    $("#work").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }

  const copy = e.target.closest("[data-copy]");
  if (copy) {
    const text = copy.dataset.copy;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(() => toast(ui("toast")))
      .catch(() => (location.href = "mailto:" + text));
  }
});

function toast(msg) {
  const el = $(".toast");
  el.textContent = msg;
  el.classList.add("is-on");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove("is-on"), 1800);
}

addEventListener("resize", moveGlider);
document.fonts && document.fonts.ready.then(() => {
  document.documentElement.classList.add("no-anim");
  moveGlider();
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("no-anim")));
});
$("#year").textContent = new Date().getFullYear();

const nav = $(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 12);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
