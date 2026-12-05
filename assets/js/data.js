/* TARJIMALAR VA MA'LUMOTLAR. Yangi til qo'shish uchun: I18N.ru = { ... } (uz bilan bir xil kalitlar). */
window.I18N = {
  uz: {
    nav: { home: "Bosh sahifa", about: "Men haqimda", skills: "Ko'nikmalar", projects: "Loyihalar", education: "Ta'lim", services: "Xizmatlar", contact: "Aloqa" },
    hero: {
      hello: "Salom, men", name: "Azizjon Xalimov.",
      roles: ["Developer", "AI Enthusiast", "Creative Designer", "Technology Explorer"],
      desc: "Men dasturlash, sun'iy intellekt va kreativ texnologiyalar orqali g'oyalarni foydali raqamli yechimlarga aylantirishga intilaman.",
      cta1: "Loyihalarimni ko'rish", cta2: "Men bilan bog'lanish", badge: "3-kurs talabasi"
    },
    about: {
      title: "Men haqimda", kicker: "01 / about",
      p1: "Men Azizjon Xalimov — dasturlash, sun'iy intellekt va kreativ dizaynni birlashtirib, g'oyalarni foydali raqamli yechimlarga aylantiraman.",
      p2: "Yangi texnologiyalarni o'rganish, amaliy loyihalar yaratish va foydalanuvchilar uchun qulay yechimlar ishlab chiqishga intilaman. Dasturlash bilan bir qatorda grafik dizayn, video montaj va Office dasturlari bilan ham ishlayman.",
      facts: [{ k: "Universitet", v: "Sharof Rashidov nomidagi Samarqand davlat universiteti" }, { k: "Institut", v: "Sun'iy intellekt va raqamli texnologiyalar instituti" }, { k: "Yo'nalish", v: "Axborot tizimlari va texnologiyalari" }, { k: "Bosqich", v: "3-kurs talabasi" }, { k: "Manzil", v: "Samarqand, O'zbekiston" }],
      cards: [
        { icon: "code", t: "Software Development", d: "Veb va amaliy dasturiy yechimlar" },
        { icon: "brain", t: "Artificial Intelligence", d: "AI vositalari va kreativ AI" },
        { icon: "shield", t: "Cybersecurity", d: "Linux, kriptografiya, asoslar" },
        { icon: "palette", t: "Creative Design", d: "Grafik dizayn va video montaj" }
      ],
      zoom: "Rasmni kattalashtirish", photoAlt: "Azizjon Xalimov dasturchi ish joyida, ko'k yoritilgan xonada"
    },
    skills: {
      title: "Ko'nikmalar", kicker: "02 / skills",
      groups: [
        { icon: "code", t: "Programming & Web Development", items: ["HTML", "Java", "JavaScript", "Python", "SQL"] },
        { icon: "brain", t: "Artificial Intelligence", items: ["AI texnologiyalariga qiziqish", "AI vositalaridan amaliy foydalanish", "AI yordamida kreativ kontent yaratish"] },
        { icon: "shield", t: "Cybersecurity & Systems", items: ["Linux", "Kriptografiya", "Kiberxavfsizlik asoslari"] },
        { icon: "film", t: "Video Editing", items: ["CapCut", "InShot", "AI yordamida video yaratish"] },
        { icon: "palette", t: "Graphic Design", items: ["Figma", "Vizitka dizayni", "Taklifnoma dizayni"] },
        { icon: "file", t: "Office & Productivity", items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Access", "Boshqa Office dasturlari"] }
      ]
    },
    projects: {
      title: "Loyihalar", kicker: "03 / projects", more: "Batafsil ko'rish", live: "Jonli ko'rish", close: "Yopish", status: "Holati", stack: "Texnologiyalar",
      note: "Amaliy va jonli loyihalar — har bir kartada tayyorlik darajasi ko'rsatilgan. SinoMed va Urgut Ko'ylaklari loyihalarini jonli ko'rishingiz mumkin.",
      items: [
        { id: "sinomed", icon: "heart", t: "SinoMed — 3D Medical Academy", s: "Live", demo: "https://sinomed.onrender.com/", d: "3 tilda ishlaydigan interaktiv 3D tibbiy ta'lim platformasi: 15 ta 3D atlas, 1,200+ audio dars, Admin panel va kiberxavfsizlik.", long: "Shifokorlar, o'qituvchilar va tibbiyot talabalari uchun to'liq ishlab chiqilgan jonli platforma. Node.js backend, Supabase PostgreSQL bulutli baza, Three.js 3D topografik tana va organlar atlasi, 3 tilda (UZ/EN/RU) interfeys, Email + Ommaviy oferta roziligi, 1-qurilma qulfi va 9 ta kiberhujumdan himoya bilan jihozlangan.", tech: ["Node.js", "JavaScript", "Three.js", "Supabase", "Security"] },
        { id: "urgut-dresses", icon: "bag", t: "Urgut Ko'ylaklari — Fashion Store", s: "Live", demo: "https://urgutnikoylaklari.vercel.app/", d: "Milliy va zamonaviy ayollar ko'ylaklari onlayn katalogi va buyurtma platformasi.", long: "Urgut milliy va zamonaviy ko'ylaklari uchun ishlab chiqilgan zamonaviy e-commerce veb-sayti. Mahsulotlar katalogi, qulay mobil moslashuvchan dizayn, tezkor ko'rish va mijozlar uchun sodda buyurtma berish interfeysi bilan jihozlangan.", tech: ["HTML", "CSS", "JavaScript", "Responsive UI", "Vercel"] },
        { id: "ai-web", icon: "brain", t: "AI-Powered Web Applications", s: "Concept", d: "Sun'iy intellekt imkoniyatlarini veb-ilovalarga ulash g'oyasi.", long: "Foydalanuvchiga yordam beradigan AI vositalarini qulay veb-interfeys orqali taqdim etish yo'nalishi. Hozircha g'oya (concept) bosqichida.", tech: ["JavaScript", "Python", "AI tools"] },
        { id: "tasks", icon: "check", t: "Student Task & Reminder System", s: "Concept", d: "Talabalar uchun vazifa va eslatmalar tizimi.", long: "Talabalarga topshiriqlar, muddatlar va eslatmalarni tartibga solishda yordam beradigan tizim g'oyasi. Hozircha rejalashtirish bosqichida.", tech: ["HTML", "JavaScript", "SQL"] },
        { id: "pharmacy", icon: "pill", t: "Pharmacy Management System", s: "Prototype", d: "Dorixona boshqaruvi uchun tizim yo'nalishi.", long: "Dori-darmon hisobi va dorixona jarayonlarini boshqarish tizimi yo'nalishi. Holati: prototip yo'nalishi.", tech: ["Java", "SQL"] },
        { id: "inventory", icon: "box", t: "Inventory and Sales Management", s: "Prototype", d: "Ombor va savdo hisobini yuritish tizimi.", long: "Mahsulot qoldig'i va savdoni hisobga olish uchun ma'lumotlar bazasi asosidagi tizim yo'nalishi.", tech: ["Python", "SQL"] },
        { id: "design", icon: "palette", t: "Creative Graphic Design", s: "In Progress", d: "Vizitka, taklifnoma va interfeys dizaynlari.", long: "Figma orqali vizitka, taklifnoma va interfeys dizaynlari ustida ishlash. Doimiy davom etadigan yo'nalish.", tech: ["Figma", "Graphic Design"] },
        { id: "video", icon: "film", t: "AI Video Creation", s: "In Progress", d: "CapCut, InShot va AI yordamida video yaratish.", long: "Qisqa videolar montaji va AI vositalari yordamida kreativ video kontent yaratish.", tech: ["CapCut", "InShot", "AI tools"] }
      ]
    },
    education: {
      title: "Ta'lim", kicker: "04 / education",
      steps: [
        { t: "Sharof Rashidov nomidagi Samarqand davlat universiteti", d: "Universitet" },
        { t: "Sun'iy intellekt va raqamli texnologiyalar instituti", d: "Institut" },
        { t: "Axborot tizimlari va texnologiyalari", d: "Yo'nalish" },
        { t: "3-kurs talabasi", d: "Hozirgi bosqich" }
      ]
    },
    services: {
      title: "Xizmatlar", kicker: "05 / services",
      items: [
        { icon: "globe", t: "Veb-sahifalar yaratish" }, { icon: "code", t: "HTML, CSS va JavaScript interfeyslari" },
        { icon: "terminal", t: "Python orqali kichik dasturiy yechimlar" }, { icon: "db", t: "SQL va ma'lumotlar bazalari bilan amaliy ishlar" },
        { icon: "palette", t: "Figma orqali interfeys dizayni" }, { icon: "card", t: "Vizitka va taklifnoma dizayni" },
        { icon: "film", t: "CapCut va InShot orqali video montaj" }, { icon: "brain", t: "AI yordamida kreativ kontent" },
        { icon: "file", t: "Office hujjatlari, jadvallari va taqdimotlari" }
      ]
    },
    tech: { title: "Tech Stack", kicker: "06 / stack" },
    contact: {
      title: "Aloqa", kicker: "07 / contact", lead: "Loyiha yoki hamkorlik bo'yicha yozing — quyidagi kanallarning istalgani orqali bog'lanishingiz mumkin.",
      telegram: "Telegram", instagram: "Instagram", phone: "Telefon", email: "Email", address: "Manzil",
      copy: "Nusxalash", copied: "Nusxalandi", form: "Xabar qoldirish", name: "Ism", mail: "Email", msg: "Xabar", send: "Xabar yuborish",
      formNote: "Tugmani bossangiz Gmail oynasi ochiladi — xat u yerda «Send»ni bosganingizdan keyin jo'natiladi.",
      opened: "Gmail oynasi ochildi. Xatni jo'natish uchun u yerda «Send»ni bosing.", fill: "Iltimos, barcha maydonlarni to'ldiring."
    },
    stats: { a: "Loyiha yo'nalishi", b: "Texnologiya", c: "Kurs", d: "O'rganish" },
    ticker: ["ideas into reality", "clean code & meaningful products", "creative development", "AI · Web · Design"],
    term: { welcome: "Xush kelibsiz! Buyruqlar uchun «help» deb yozing.", help: "Buyruqlar: help · whoami · about · skills · projects · contact · clear", whoami: "Azizjon Xalimov — developer & creative", about: ["> SamDU 3-kurs talabasi", "> Dasturlash, AI, kiberxavfsizlik", "> G'oyalarni mahsulotga aylantiraman"], unk: "Noma'lum buyruq. «help» deb yozing." },
    footer: { ctaK: "hamkorlik", cta: "Birgalikda yangi narsa yarataylik.", tag: "Developer | AI Enthusiast | Creative Designer", links: "Bo'limlar", social: "Ijtimoiy tarmoqlar", sign: "Designed & Developed by Azizjon Xalimov", built: "Built with curiosity, code & creativity." },
    meta: { title: "Azizjon Xalimov — Developer | AI Enthusiast | Creative Designer" },
    ui: { talk: "Bog'lanish", top: "Yuqoriga", theme: "Rejimni almashtirish", menu: "Menyu", skip: "Asosiy mazmunga o'tish", online: "SYSTEM ONLINE" }
  }
  // ru: { ... }, en: { ... }  — shu yerga qo'shing, so'ng index.html dagi #lang tugmasini yoqing.
};

(function () {
  var U = window.I18N.uz;
  function m(b, o) {
    if (Array.isArray(b)) return o == null ? b : b.map(function (x, i) { return m(x, o[i]); });
    if (b && typeof b === "object") { var r = {}; for (var k in b) r[k] = m(b[k], o == null ? undefined : o[k]); return r; }
    return o == null ? b : o;
  }
  window.I18N.en = m(U, {
    nav: { home: "Home", about: "About", skills: "Skills", projects: "Projects", education: "Education", services: "Services", contact: "Contact" },
    hero: { hello: "Hi, I'm", desc: "I turn ideas into useful digital solutions through programming, artificial intelligence and creative technology.", cta1: "View my projects", cta2: "Get in touch", badge: "3rd-year student" },
    about: { title: "About me", p1: "I'm Azizjon Xalimov — I combine programming, artificial intelligence and creative design to turn ideas into useful digital solutions.", p2: "I enjoy learning new technologies, building practical projects and creating user-friendly solutions. Alongside programming, I also work with graphic design, video editing and Office tools.",
      facts: [{ k: "University", v: "Sharof Rashidov Samarkand State University" }, { k: "Institute", v: "Institute of Artificial Intelligence and Digital Technologies" }, { k: "Major", v: "Information Systems and Technologies" }, { k: "Stage", v: "3rd-year student" }, { k: "Location", v: "Samarkand, Uzbekistan" }],
      cards: [{ d: "Web and applied software solutions" }, { d: "AI tools and creative AI" }, { d: "Linux, cryptography, fundamentals" }, { d: "Graphic design and video editing" }], zoom: "Enlarge photo", photoAlt: "Azizjon Xalimov at his desk in a blue-lit room" },
    skills: { title: "Skills", groups: [{}, { items: ["Interest in AI technologies", "Practical use of AI tools", "Creating creative content with AI"] }, { items: ["Linux", "Cryptography", "Cybersecurity basics"] }, { items: ["CapCut", "InShot", "AI-assisted video creation"] }, { items: ["Figma", "Business card design", "Invitation design"] }, { items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Access", "Other Office apps"] }] },
    projects: { title: "Projects", more: "View details", live: "Live Demo", close: "Close", status: "Status", stack: "Technologies", note: "Live and active projects — readiness is shown openly on each card. Try the live SinoMed and Urgut Fashion Store platforms below.",
      items: [{ d: "Trilingual interactive 3D medical education platform: 15 3D atlases, 1,200+ audio lessons, Admin Panel & 9-vector security.", long: "Full-stack production medical academy built for doctors, teachers, and students. Features Node.js backend, Supabase PostgreSQL cloud persistence, Three.js layered 3D anatomy & organ atlases, UZ/EN/RU interface, Email + Public Offer consent, 1-device lock, and hardened security." }, { d: "Online catalog and storefront for traditional and modern Urgut dresses.", long: "Responsive e-commerce showcase built for Urgut traditional and modern women's dresses, featuring a clean product catalog, mobile-first layout, and quick customer ordering." }, { d: "The idea of connecting AI capabilities to web applications.", long: "A direction focused on delivering helpful AI tools through a convenient web interface. Currently at the concept stage." }, { d: "A task and reminder system for students.", long: "A system idea that helps students organize assignments, deadlines and reminders. Currently in the planning stage." }, { d: "A system direction for pharmacy management.", long: "A direction for a system that tracks medicines and manages pharmacy processes. Status: prototype direction." }, { d: "A system for tracking stock and sales.", long: "A database-driven system direction for tracking product stock and sales." }, { d: "Business card, invitation and interface designs.", long: "Working on business card, invitation and interface designs in Figma. An ongoing direction." }, { d: "Video creation with CapCut, InShot and AI.", long: "Editing short videos and creating creative video content with AI tools." }] },
    education: { title: "Education", steps: [{ t: "Sharof Rashidov Samarkand State University", d: "University" }, { t: "Institute of Artificial Intelligence and Digital Technologies", d: "Institute" }, { t: "Information Systems and Technologies", d: "Major" }, { t: "3rd-year student", d: "Current stage" }] },
    services: { title: "Services", items: [{ t: "Building web pages" }, { t: "HTML, CSS and JavaScript interfaces" }, { t: "Small software solutions with Python" }, { t: "Practical work with SQL and databases" }, { t: "Interface design in Figma" }, { t: "Business card and invitation design" }, { t: "Video editing with CapCut and InShot" }, { t: "Creative content with AI" }, { t: "Office documents, spreadsheets and presentations" }] },
    contact: { title: "Contact", lead: "Write to me about a project or collaboration — you can reach me through any of the channels below.", phone: "Phone", address: "Address", copy: "Copy", copied: "Copied", form: "Leave a message", name: "Name", msg: "Message", send: "Send message", formNote: "The button opens a Gmail compose window — the email is sent once you press “Send” there.", opened: "Gmail opened. Press “Send” there to deliver the message.", fill: "Please fill in all fields." },
    stats: { a: "Project directions", b: "Technologies", c: "Year of study", d: "Learning" },
    term: { welcome: "Welcome! Type “help” to see commands.", about: ["> 3rd-year student at SamSU", "> Programming, AI, cybersecurity", "> I turn ideas into products"], unk: "Unknown command. Type “help”." },
    footer: { ctaK: "collaboration", cta: "Let's build something new together.", links: "Sections" },
    ui: { talk: "Let's talk", top: "Back to top", theme: "Toggle theme", menu: "Menu", skip: "Skip to main content" }
  });
  window.I18N.ru = m(U, {
    nav: { home: "Главная", about: "Обо мне", skills: "Навыки", projects: "Проекты", education: "Образование", services: "Услуги", contact: "Контакты" },
    hero: { hello: "Привет, я", name: "Азизжон Халимов.", desc: "Через программирование, искусственный интеллект и креативные технологии я превращаю идеи в полезные цифровые решения.", cta1: "Смотреть проекты", cta2: "Связаться со мной", badge: "Студент 3 курса" },
    about: { title: "Обо мне", p1: "Я Азизжон Халимов — объединяю программирование, искусственный интеллект и креативный дизайн, превращая идеи в полезные цифровые решения.", p2: "Я стремлюсь изучать новые технологии, создавать практические проекты и разрабатывать удобные решения для пользователей. Помимо программирования, занимаюсь графическим дизайном, видеомонтажом и работаю в Office.",
      facts: [{ k: "Университет", v: "Самаркандский государственный университет имени Шарофа Рашидова" }, { k: "Институт", v: "Институт искусственного интеллекта и цифровых технологий" }, { k: "Направление", v: "Информационные системы и технологии" }, { k: "Этап", v: "Студент 3 курса" }, { k: "Адрес", v: "Самарканд, Узбекистан" }],
      cards: [{ d: "Веб и прикладные программные решения" }, { d: "ИИ-инструменты и креативный ИИ" }, { d: "Linux, криптография, основы" }, { d: "Графический дизайн и видеомонтаж" }], zoom: "Увеличить фото", photoAlt: "Азизжон Халимов за рабочим столом в комнате с синей подсветкой" },
    skills: { title: "Навыки", groups: [{}, { items: ["Интерес к технологиям ИИ", "Практическое использование ИИ-инструментов", "Создание креативного контента с помощью ИИ"] }, { items: ["Linux", "Криптография", "Основы кибербезопасности"] }, { items: ["CapCut", "InShot", "Создание видео с помощью ИИ"] }, { items: ["Figma", "Дизайн визиток", "Дизайн приглашений"] }, { items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Access", "Другие программы Office"] }] },
    projects: { title: "Проекты", more: "Подробнее", live: "Открыть сайт", close: "Закрыть", status: "Статус", stack: "Технологии", note: "Живые и активные проекты — степень готовности указана на каждой карточке. Проекты SinoMed и Urgut Ko'ylaklari уже работают онлайн.",
      items: [{ d: "Интерактивная 3D медицинская платформа на 3 языках: 15 3D-атласов, 1 200+ аудиоуроков, админ-панель и киберзащита.", long: "Полноценная онлайн-академия для врачей, преподавателей и студентов-медиков. Построена на Node.js, Supabase PostgreSQL и Three.js: послойное 3D-тело, интерфейс UZ/EN/RU, вход по Email с публичной офертой, привязка к 1 устройству и защита от 9 типов кибератак." }, { d: "Онлайн-каталог и витрина национальных и современных платьев Ургута.", long: "Современный адаптивный интернет-каталог женских национальных и современных платьев Ургута с удобным просмотром моделей и быстрым оформлением заказа." }, { d: "Идея подключения возможностей ИИ к веб-приложениям.", long: "Направление по предоставлению полезных ИИ-инструментов через удобный веб-интерфейс. Сейчас на стадии концепции." }, { d: "Система задач и напоминаний для студентов.", long: "Идея системы, помогающей студентам упорядочить задания, сроки и напоминания. Сейчас на стадии планирования." }, { d: "Направление системы управления аптекой.", long: "Направление системы учёта лекарств и управления процессами аптеки. Статус: прототип." }, { d: "Система учёта склада и продаж.", long: "Направление системы на базе данных для учёта остатков товаров и продаж." }, { d: "Дизайн визиток, приглашений и интерфейсов.", long: "Работа над дизайном визиток, приглашений и интерфейсов в Figma. Постоянное направление." }, { d: "Создание видео в CapCut, InShot и с помощью ИИ.", long: "Монтаж коротких видео и создание креативного видеоконтента с помощью ИИ-инструментов." }] },
    education: { title: "Образование", steps: [{ t: "Самаркандский государственный университет имени Шарофа Рашидова", d: "Университет" }, { t: "Институт искусственного интеллекта и цифровых технологий", d: "Институт" }, { t: "Информационные системы и технологии", d: "Направление" }, { t: "Студент 3 курса", d: "Текущий этап" }] },
    services: { title: "Услуги", items: [{ t: "Создание веб-страниц" }, { t: "Интерфейсы на HTML, CSS и JavaScript" }, { t: "Небольшие программные решения на Python" }, { t: "Практическая работа с SQL и базами данных" }, { t: "Дизайн интерфейсов в Figma" }, { t: "Дизайн визиток и приглашений" }, { t: "Видеомонтаж в CapCut и InShot" }, { t: "Креативный контент с помощью ИИ" }, { t: "Документы, таблицы и презентации Office" }] },
    contact: { title: "Контакты", lead: "Напишите мне по поводу проекта или сотрудничества — можно через любой из каналов ниже.", phone: "Телефон", address: "Адрес", copy: "Копировать", copied: "Скопировано", form: "Оставить сообщение", name: "Имя", msg: "Сообщение", send: "Отправить сообщение", formNote: "Кнопка откроет окно Gmail — письмо уйдёт после нажатия «Send» там.", opened: "Gmail открыт. Нажмите там «Send», чтобы отправить письмо.", fill: "Пожалуйста, заполните все поля." },
    stats: { a: "Направлений проектов", b: "Технологий", c: "Курс", d: "Обучение" },
    term: { welcome: "Добро пожаловать! Введите «help», чтобы увидеть команды.", whoami: "Азизжон Халимов — разработчик и креатив", about: ["> Студент 3 курса СамГУ", "> Программирование, ИИ, кибербезопасность", "> Превращаю идеи в продукты"], unk: "Неизвестная команда. Введите «help»." },
    footer: { ctaK: "сотрудничество", cta: "Давайте создадим что-то новое вместе.", links: "Разделы" },
    ui: { talk: "Связаться", top: "Наверх", theme: "Сменить тему", menu: "Меню", skip: "Перейти к содержимому" }
  });
})();
window.TECH = [
  { n: "HTML", c: "#e44d26", l: "H5" }, { n: "Java", c: "#f89820", l: "Jv" }, { n: "JavaScript", c: "#f7df1e", l: "JS", d: 1 },
  { n: "Python", c: "#4b8bbe", l: "Py" }, { n: "SQL", c: "#00b4d8", l: "SQL" }, { n: "Linux", c: "#fcc624", l: "Lx", d: 1 },
  { n: "Figma", c: "#a259ff", l: "Fg" }, { n: "CapCut", c: "#e5e7eb", l: "Cc", d: 1 }, { n: "Office", c: "#d83b01", l: "Of" }
];
