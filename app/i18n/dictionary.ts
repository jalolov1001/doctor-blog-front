// Translation dictionary — Russian (ru) and Uzbek Latin (uz).
// Translations are written for medical/ENT context — not literal translations.

export type Lang = "uz" | "ru";

export const SUPPORTED_LANGS: Lang[] = ["uz", "ru"];
export const DEFAULT_LANG: Lang = "uz";
export const COOKIE_NAME = "site-lang";

type Messages = Record<string, string>;

const uz: Messages = {
  // ─── Brand / shared ────────────────────────────────────────────
  "brand.name": "Doctent",
  "common.langName": "O'zbekcha",
  "common.langCode": "UZ",
  "common.dateLocale": "uz-Latn-UZ",

  // ─── Top bar (desktop) ─────────────────────────────────────────
  "topBar.address": "Toshkent sh., Mirzo Ulug'bek tumani",
  "topBar.phone": "+998 (90) 123-45-67",
  "topBar.email": "info@doctent.uz",

  // ─── Navigation ─────────────────────────────────────────────────
  "nav.home": "BOSH SAHIFA",
  "nav.services": "XIZMATLAR",
  "nav.blog": "MAQOLALAR",
  "nav.videos": "VIDEOLAR",
  "nav.contact": "BOG'LANISH",
  "nav.menu.open": "Menyuni ochish",
  "nav.menu.close": "Menyuni yopish",

  // ─── Hero section ───────────────────────────────────────────────
  "hero.badge": "Sog'liq — eng asosiysi",
  "hero.headline.start": "Hayotni yaxshilaymiz —",
  "hero.headline.highlight": "mutaxassis g'amxo'rligi bilan",
  "hero.description":
    "Quloq, tomoq va burun kasalliklarini davolashda zamonaviy yondashuv. Tajribali shifokorlar, aniq tashxis va har bir bemor uchun shaxsiy davolash rejasi.",
  "hero.cta.explore": "BATAFSIL",
  "hero.cta.callLabel": "Hoziroq qo'ng'iroq qiling!",
  "hero.cta.phone": "+998 (90) 123-45-67",
  "hero.stats.doctorsValue": "10+",
  "hero.stats.doctorsLabel": "Tajribali shifokorlar",
  "hero.stats.emergencyValue": "24/7",
  "hero.stats.emergencyLabel": "Tez yordam xizmati",
  "hero.placeholder.text": "Bu yerga rasmingiz keladi",

  // ─── Services section ──────────────────────────────────────────
  "services.badge": "XIZMATLAR",
  "services.heading.line1": "Quloq, tomoq va burun",
  "services.heading.line2": "muammolarini hal qilamiz",
  "services.description":
    "Otorinolaringologiya bo'yicha to'liq xizmatlar — profilaktik ko'rikdan murakkab amaliyotlargacha. Zamonaviy uskunalar, tajribali mutaxassislar va har bir bemorga shaxsiy yondashuv.",
  "services.card.nose.title": "Burun va sinus kasalliklari",
  "services.card.headNeck.title": "Bosh va bo'yin jarrohligi",
  "services.card.inOffice.title": "Ambulator amaliyotlar",
  "services.card.hearing.title": "Eshitish va muvozanat",
  "services.item.pediatric": "Bolalar LOR yordami",
  "services.item.earDisorders": "Quloq kasalliklari",
  "services.item.hearingDisorders": "Eshitish nuqsonlari",
  "services.item.earTubes": "Quloq shuntlash",
  "services.item.tonsillectomy": "Bodomcha bezini olib tashlash",

  // ─── Latest blog (homepage) ────────────────────────────────────
  "blog.badge": "YANGILIKLAR VA MAQOLALAR",
  "blog.heading": "Blogdagi so'nggi maqolalar",
  "blog.readMore": "Batafsil o'qish",
  "blog.allArticles": "BARCHA MAQOLALAR",

  // ─── Latest videos (homepage) ──────────────────────────────────
  "videos.badge": "YOUTUBE KANALI",
  "videos.heading": "So'nggi videolar",
  "videos.allVideos": "BARCHA VIDEOLAR",
  "videos.visitChannel": "KANALGA O'TISH",
  "videos.tapToPlay": "Ijro etish uchun bosing",

  // ─── Contact section ───────────────────────────────────────────
  "contact.badge": "BOG'LANISH",
  "contact.heading": "Biz bilan bog'laning",
  "contact.description":
    "Savollaringiz bormi yoki qabulga yozilmoqchimisiz? Quyidagi shaklni to'ldiring — tez orada siz bilan bog'lanamiz.",
  "contact.info.location": "Manzilimiz",
  "contact.info.locationValue": "Toshkent sh., Mirzo Ulug'bek tumani",
  "contact.info.phone": "Telefon",
  "contact.info.phoneValue": "+998 (90) 123-45-67",
  "contact.info.email": "Elektron pochta",
  "contact.info.emailValue": "info@doctent.uz",
  "contact.info.hours": "Ish vaqti",
  "contact.info.hoursValue":
    "Du–Ju: 8:00–21:00 &nbsp;|&nbsp; Sha–Yak: 8:00–13:00",

  "contact.form.title": "Xabar yuboring",
  "contact.form.fullName": "Ism va familiya",
  "contact.form.fullNamePh": "Masalan, Aliyev Ali",
  "contact.form.phone": "Telefon raqami",
  "contact.form.phonePh": "+998 (__) ___-__-__",
  "contact.form.subject": "Mavzu",
  "contact.form.subjectPh": "Qabulga yozilish",
  "contact.form.message": "Xabar matni",
  "contact.form.messagePh": "Savolingizni qisqacha yozing...",
  "contact.form.submit": "YUBORISH",
  "contact.form.submitting": "YUBORILMOQDA…",
  "contact.form.successTitle": "Xabar yuborildi!",
  "contact.form.successDesc": "Tez orada siz bilan bog'lanamiz.",
  "contact.form.sendAnother": "Yana bitta xabar yuborish",
  "contact.form.error": "Xatolik yuz berdi. Qaytadan urinib ko'ring.",

  // ─── Footer ─────────────────────────────────────────────────────
  "footer.tagline":
    "Quloq, tomoq va burun kasalliklarida professional yordam. Har bir bemorga g'amxo'rlik va e'tibor bilan.",
  "footer.quickLinks": "Tezkor havolalar",
  "footer.contactInfo": "Aloqa ma'lumotlari",
  "footer.link.home": "Bosh sahifa",
  "footer.link.about": "Biz haqimizda",
  "footer.link.services": "Xizmatlar",
  "footer.link.blog": "Maqolalar",
  "footer.link.contact": "Bog'lanish",

  // ─── Videos page ───────────────────────────────────────────────
  "videosPage.heading": "Videolarimiz",
  "videosPage.description":
    "Tibbiyot jamoamizdan foydali videolar va sog'liq bo'yicha maslahatlar.",
  "videosPage.empty": "Hozircha videolar yo'q.",
  "videosPage.checkBack": "Tez orada qayting.",

  // ─── Blog page ─────────────────────────────────────────────────
  "blogPage.badge": "YANGILIKLAR VA MAQOLALAR",
  "blogPage.heading": "Blogimiz",
  "blogPage.description":
    "Foydali maslahatlar, tibbiyot yangiliklari va LOR-shifokorlarimizdan ekspert maqolalari.",
  "blogPage.empty": "Hozircha maqolalar chop etilmagan.",
  "blogPage.checkBack": "Tez orada qayting.",
  "blogPage.readMore": "Batafsil o'qish",

  // ─── Article page ──────────────────────────────────────────────
  "article.backToBlog": "Maqolalarga qaytish",
  "article.related": "O'xshash maqolalar",

  // ─── Article interactions (likes, comments) ────────────────────
  "interactions.like": "Yoqtirish",
  "interactions.unlike": "Yoqtirishni bekor qilish",
  "interactions.comments": "Sharhlar",
  "interactions.noComments": "Sharhlar yo'q. Birinchi bo'ling!",
  "interactions.leaveComment": "Sharh qoldirish",
  "interactions.name": "Ism",
  "interactions.namePh": "Ismingiz",
  "interactions.email": "Elektron pochta",
  "interactions.emailPh": "siz@email.com",
  "interactions.optional": "(ixtiyoriy)",
  "interactions.required": "*",
  "interactions.message": "Sharh",
  "interactions.messagePh": "Fikringizni yozing...",
  "interactions.submit": "Yuborish",
  "interactions.submitting": "Yuborilmoqda…",
  "interactions.successMsg":
    "Sharhingiz yuborildi va moderatsiyadan o'tishini kutmoqda.",
  "interactions.error": "Xatolik yuz berdi. Qaytadan urinib ko'ring.",

  // ─── Metadata ───────────────────────────────────────────────────
  "meta.title": "Doctent — Ishonchli LOR markazi",
  "meta.description":
    "Quloq, tomoq va burun kasalliklari bo'yicha professional tibbiy yordam va maslahatlar.",

  // ─── Language switcher ─────────────────────────────────────────
  "lang.switcher.label": "Til",
  "lang.uz": "O'zbekcha",
  "lang.ru": "Русский",

  // ─── Theme switcher ────────────────────────────────────────────
  "theme.toggleLabel": "Mavzuni o'zgartirish",
  "theme.light": "Yorug'",
  "theme.dark": "Qorong'i",
  "theme.system": "Tizim",

  // ─── Aria labels ───────────────────────────────────────────────
  "aria.facebook": "Facebook",
  "aria.linkedin": "LinkedIn",
  "aria.instagram": "Instagram",
  "aria.previousSlide": "Oldingi slayd",
  "aria.nextSlide": "Keyingi slayd",
};

const ru: Messages = {
  // ─── Brand / shared ────────────────────────────────────────────
  "brand.name": "Doctent",
  "common.langName": "Русский",
  "common.langCode": "RU",
  "common.dateLocale": "ru-RU",

  // ─── Top bar (desktop) ─────────────────────────────────────────
  "topBar.address": "г. Ташкент, Мирзо-Улугбекский район",
  "topBar.phone": "+998 (90) 123-45-67",
  "topBar.email": "info@doctent.uz",

  // ─── Navigation ─────────────────────────────────────────────────
  "nav.home": "ГЛАВНАЯ",
  "nav.services": "УСЛУГИ",
  "nav.blog": "СТАТЬИ",
  "nav.videos": "ВИДЕО",
  "nav.contact": "СВЯЗАТЬСЯ",
  "nav.menu.open": "Открыть меню",
  "nav.menu.close": "Закрыть меню",

  // ─── Hero section ───────────────────────────────────────────────
  "hero.badge": "Здоровье — главное",
  "hero.headline.start": "Меняем жизни —",
  "hero.headline.highlight": "профессиональной заботой",
  "hero.description":
    "Современный подход к лечению заболеваний уха, горла и носа. Опытные врачи, точная диагностика и индивидуальный план лечения для каждого пациента.",
  "hero.cta.explore": "ПОДРОБНЕЕ",
  "hero.cta.callLabel": "Позвоните прямо сейчас!",
  "hero.cta.phone": "+998 (90) 123-45-67",
  "hero.stats.doctorsValue": "10+",
  "hero.stats.doctorsLabel": "опытных врачей",
  "hero.stats.emergencyValue": "24/7",
  "hero.stats.emergencyLabel": "экстренная помощь",
  "hero.placeholder.text": "Здесь будет ваше фото",

  // ─── Services section ──────────────────────────────────────────
  "services.badge": "УСЛУГИ",
  "services.heading.line1": "Решаем проблемы",
  "services.heading.line2": "уха, горла и носа",
  "services.description":
    "Полный спектр оториноларингологических услуг — от профилактических осмотров до сложных операций. Современное оборудование, опытные специалисты и забота о каждом пациенте.",
  "services.card.nose.title": "Заболевания носа и пазух",
  "services.card.headNeck.title": "Хирургия головы и шеи",
  "services.card.inOffice.title": "Амбулаторные процедуры",
  "services.card.hearing.title": "Слух и равновесие",
  "services.item.pediatric": "Детская ЛОР-помощь",
  "services.item.earDisorders": "Заболевания уха",
  "services.item.hearingDisorders": "Нарушения слуха",
  "services.item.earTubes": "Шунтирование уха",
  "services.item.tonsillectomy": "Удаление миндалин",

  // ─── Latest blog (homepage) ────────────────────────────────────
  "blog.badge": "НОВОСТИ И СТАТЬИ",
  "blog.heading": "Свежие статьи блога",
  "blog.readMore": "Читать далее",
  "blog.allArticles": "ВСЕ СТАТЬИ",

  // ─── Latest videos (homepage) ──────────────────────────────────
  "videos.badge": "YOUTUBE-КАНАЛ",
  "videos.heading": "Свежие видео",
  "videos.allVideos": "ВСЕ ВИДЕО",
  "videos.visitChannel": "ПЕРЕЙТИ НА КАНАЛ",
  "videos.tapToPlay": "Нажмите для просмотра",

  // ─── Contact section ───────────────────────────────────────────
  "contact.badge": "СВЯЗАТЬСЯ",
  "contact.heading": "Свяжитесь с нами",
  "contact.description":
    "Остались вопросы или хотите записаться на приём? Заполните форму — наши специалисты свяжутся с вами в ближайшее время.",
  "contact.info.location": "Наш адрес",
  "contact.info.locationValue": "г. Ташкент, Мирзо-Улугбекский район",
  "contact.info.phone": "Телефон",
  "contact.info.phoneValue": "+998 (90) 123-45-67",
  "contact.info.email": "Эл. почта",
  "contact.info.emailValue": "info@doctent.uz",
  "contact.info.hours": "Часы работы",
  "contact.info.hoursValue":
    "Пн–Пт: 8:00–21:00 &nbsp;|&nbsp; Сб–Вс: 8:00–13:00",

  "contact.form.title": "Отправьте сообщение",
  "contact.form.fullName": "Имя и фамилия",
  "contact.form.fullNamePh": "Например, Иван Иванов",
  "contact.form.phone": "Номер телефона",
  "contact.form.phonePh": "+998 (__) ___-__-__",
  "contact.form.subject": "Тема",
  "contact.form.subjectPh": "Запись на приём",
  "contact.form.message": "Сообщение",
  "contact.form.messagePh": "Кратко опишите ваш вопрос...",
  "contact.form.submit": "ОТПРАВИТЬ",
  "contact.form.submitting": "ОТПРАВКА…",
  "contact.form.successTitle": "Сообщение отправлено!",
  "contact.form.successDesc": "Мы свяжемся с вами в ближайшее время.",
  "contact.form.sendAnother": "Отправить ещё одно",
  "contact.form.error": "Что-то пошло не так. Попробуйте ещё раз.",

  // ─── Footer ─────────────────────────────────────────────────────
  "footer.tagline":
    "Профессиональная помощь при заболеваниях уха, горла и носа. С заботой и вниманием к каждому пациенту.",
  "footer.quickLinks": "Быстрые ссылки",
  "footer.contactInfo": "Контакты",
  "footer.link.home": "Главная",
  "footer.link.about": "О нас",
  "footer.link.services": "Услуги",
  "footer.link.blog": "Статьи",
  "footer.link.contact": "Связаться",

  // ─── Videos page ───────────────────────────────────────────────
  "videosPage.heading": "Наши видео",
  "videosPage.description":
    "Полезные видео и советы по здоровью от нашей медицинской команды.",
  "videosPage.empty": "Видео пока нет.",
  "videosPage.checkBack": "Загляните позже.",

  // ─── Blog page ─────────────────────────────────────────────────
  "blogPage.badge": "НОВОСТИ И СТАТЬИ",
  "blogPage.heading": "Наш блог",
  "blogPage.description":
    "Полезные советы, новости медицины и экспертные статьи от наших ЛОР-врачей.",
  "blogPage.empty": "Статей пока нет.",
  "blogPage.checkBack": "Загляните позже.",
  "blogPage.readMore": "Читать далее",

  // ─── Article page ──────────────────────────────────────────────
  "article.backToBlog": "Назад к статьям",
  "article.related": "Похожие статьи",

  // ─── Article interactions (likes, comments) ────────────────────
  "interactions.like": "Поставить лайк",
  "interactions.unlike": "Убрать лайк",
  "interactions.comments": "Комментарии",
  "interactions.noComments": "Комментариев пока нет. Будьте первым!",
  "interactions.leaveComment": "Оставить комментарий",
  "interactions.name": "Имя",
  "interactions.namePh": "Ваше имя",
  "interactions.email": "Эл. почта",
  "interactions.emailPh": "вы@email.com",
  "interactions.optional": "(необязательно)",
  "interactions.required": "*",
  "interactions.message": "Комментарий",
  "interactions.messagePh": "Поделитесь мнением...",
  "interactions.submit": "Отправить",
  "interactions.submitting": "Отправка…",
  "interactions.successMsg":
    "Ваш комментарий отправлен и ожидает модерации.",
  "interactions.error": "Что-то пошло не так. Попробуйте ещё раз.",

  // ─── Metadata ───────────────────────────────────────────────────
  "meta.title": "Doctent — Надёжный ЛОР-центр",
  "meta.description":
    "Профессиональная медицинская помощь и консультации при заболеваниях уха, горла и носа.",

  // ─── Language switcher ─────────────────────────────────────────
  "lang.switcher.label": "Язык",
  "lang.uz": "O'zbekcha",
  "lang.ru": "Русский",

  // ─── Theme switcher ────────────────────────────────────────────
  "theme.toggleLabel": "Сменить тему",
  "theme.light": "Светлая",
  "theme.dark": "Тёмная",
  "theme.system": "Системная",

  // ─── Aria labels ───────────────────────────────────────────────
  "aria.facebook": "Facebook",
  "aria.linkedin": "LinkedIn",
  "aria.instagram": "Instagram",
  "aria.previousSlide": "Предыдущий слайд",
  "aria.nextSlide": "Следующий слайд",
};

const messages: Record<Lang, Messages> = { uz, ru };

export function t(key: string, lang: Lang): string {
  return messages[lang][key] ?? messages[DEFAULT_LANG][key] ?? key;
}

export function isLang(value: unknown): value is Lang {
  return value === "uz" || value === "ru";
}
