/* ==========================================================================
   APARTMENTS DATA — single source of truth for stay-detail.html
   --------------------------------------------------------------------------
   To add/edit an apartment: change ONLY this file. stay-detail.html reads
   the "id" from the URL (stay-detail.html?id=galata-tower) and renders it.

   AMENITIES: grouped by category (from your Airbnb host checklist). All 5
   apartments currently share the same STANDARD_AMENITIES set — if a
   specific apartment is missing an item (e.g. no bathtub mat, no smart
   lock), just delete that key from that apartment's own "amenities" array.

   To add Turkish / Russian text: fill the "tr" / "ru" blocks inside each
   apartment's "translations" object, and the "tr" / "ru" blocks inside
   AMENITY_LABELS below. Empty blocks automatically fall back to English.
   ========================================================================== */

/* single check icon used as the fallback for amenities without a dedicated icon */
const CHECK_ICON = 'M20 6L9 17l-5-5';

/* dedicated icons for the most visually important amenities (Airbnb-style).
   Anything not listed here just shows the generic checkmark — still clear, just less decorative. */
const ICON_PATHS = {
  wifi: 'M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01',
  smarttv: 'M17 2l-5 5-5-5M2 7h20v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7z',
  ac_heating: 'M12 2v20M2 12h20M6 6l12 12M18 6L6 18',
  "portable fan": 'M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2',
  seating: 'M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M2 18h20M4 14V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1M14 14V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5',
  selfcheckin: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3',
  freshlinens: 'M2 9V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2M2 9v9M2 9h20M22 9v9M6 9V7M2 18h20',
  hangers: 'M12 4a2 2 0 1 1 2 2c0 .5-.2 1-.6 1.4L12 9l-1.4-1.6A2 2 0 0 1 10 6a2 2 0 0 1 2-2zM12 9L3 15h18z',
  bathtowels: 'M4 3h16v4H4zM4 7v14h4V7M16 7v14h4V7',
  hairdryer: 'M6 9a6 6 0 1 1 10.7 3.8L21 17l-2 2-4.2-4.3A6 6 0 0 1 6 9zM6 15v5a2 2 0 0 0 2 2h1',
  firstaid: 'M4 6h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM12 9v6M9 12h6',
  dishwasher: 'M3 3h18v18H3zM7 3v18M3 9h4M12 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  fridge: 'M5 2h14v20H5zM5 10h14M9 5v3M9 13v3',
  microwave: 'M2 6h20v12H2zM6 9h8v6H6zM18 11h.01M18 14h.01',
  coffeemaker: 'M4 3h10v3H4zM6 6v3a4 4 0 0 0 8 0V6M9 13v3M6 21h6',
  cutlery: 'M4 2v7a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V2M7 2v20M17 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3z',
  "washing machine": 'M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M5 6h14a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1zM12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  iron: 'M3 21h13a5 5 0 0 0 5-5v-1a3 3 0 0 0-3-3H8a5 5 0 0 0-5 5z',
  smartlock: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10V7a6 6 0 1 1 12 0v3M5 10h14v11H5z',
  smokealarm: 'M12 2a7 7 0 0 0-7 7c0 4 3 6 3 9h8c0-3 3-5 3-9a7 7 0 0 0-7-7zM9 21h6',
  fireextinguisher: 'M12 2a3 3 0 0 0-3 3v2H7l1 4h8l1-4h-2V5a3 3 0 0 0-3-3zM8 11v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9'
};

/* static UI text (calendar, house rules, review CTA, meta line) — separate from
   the per-apartment "translations" block since these strings are the same on every page. */
const UI_STRINGS = {
  en: {
    entireUnit: "Entire rental unit in Istanbul",
    guests: "guests", bedroom: "bedroom", bedrooms: "bedrooms", bed: "bed", beds: "beds", bath: "bath", baths: "baths",
    houseRulesTitle: "House rules", checkin: "Check-in", checkout: "Check-out",
    noSmoking: "No smoking", noParties: "No parties or events", petsNote: "Pets not allowed", quietHours: "Quiet hours 12 AM – 8 AM",
    availabilityTitle: "Availability", selectDates: "Select dates", minNights: "Minimum stay: 2 nights", directRules: "20% prepayment to confirm · €100 refundable security deposit at check-in", confirmDates: "Confirm dates",
    available: "Available", booked: "Booked",
    writeReview: "Write a review", reviewPending: "Your review will be published after approval.",
    showAll: "Show all", amenitiesWord: "amenities", reviewsWord: "reviews", locationTitle: "Where you'll be", showMore: "Show more", showLess: "Show less", otherPropsTitle: "Other properties you might like",
    night: "night", nights: "nights", totalForStay: "total for stay", priceOnRequest: "Price on request",
    perNightSuffix: "/ night", bookingSub: "Price varies by season and length of stay", bookingNote: "Booking direct means no platform fees — same apartment, better price.",
    monthNames: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    dayLabels: ["Mo","Tu","We","Th","Fr","Sa","Su"]
  },
  tr: {
    entireUnit: "İstanbul'da kiralık dairenin tamamı",
    guests: "misafir", bedroom: "yatak odası", bedrooms: "yatak odası", bed: "yatak", beds: "yatak", bath: "banyo", baths: "banyo",
    houseRulesTitle: "Ev kuralları", checkin: "Giriş", checkout: "Çıkış",
    noSmoking: "Sigara içilmez", noParties: "Parti / etkinlik yapılmaz", petsNote: "Evcil hayvan kabul edilmez", quietHours: "Sessiz saatler 00:00 – 08:00",
    availabilityTitle: "Müsaitlik", selectDates: "Tarih seçin", minNights: "En az 2 gece konaklama", directRules: "Onay için %20 ön ödeme · girişte 100 € iade edilen hasar depozitosu", confirmDates: "Tarihleri onayla",
    available: "Müsait", booked: "Dolu",
    writeReview: "Yorum ekle", reviewPending: "Yorumunuz onaylandıktan sonra yayınlanacaktır.",
    showAll: "Tümünü göster", amenitiesWord: "olanak", reviewsWord: "değerlendirme", locationTitle: "Konum", showMore: "Devamını göster", showLess: "Daha az göster", otherPropsTitle: "Beğenebileceğiniz diğer evlerimiz",
    night: "gece", nights: "gece", totalForStay: "toplam", priceOnRequest: "Fiyat için sorunuz",
    perNightSuffix: "/ gece", bookingSub: "Fiyat sezona ve konaklama süresine göre değişir", bookingNote: "Direkt rezervasyon, platform ücreti olmadığı anlamına gelir — aynı daire, daha iyi fiyat.",
    monthNames: ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],
    dayLabels: ["Pt","Sa","Ça","Pe","Cu","Ct","Pz"]
  },
  ru: {
    entireUnit: "Апартаменты целиком в Стамбуле",
    guests: "гостей", bedroom: "спальня", bedrooms: "спальни", bed: "кровать", beds: "кровати", bath: "ванная", baths: "ванных",
    houseRulesTitle: "Правила проживания", checkin: "Заезд", checkout: "Выезд",
    noSmoking: "Курение запрещено", noParties: "Вечеринки запрещены", petsNote: "Животные не допускаются", quietHours: "Тихие часы 00:00 – 08:00",
    availabilityTitle: "Доступность", selectDates: "Выбрать даты", minNights: "Минимум 2 ночи", directRules: "Предоплата 20% для подтверждения · возвратный депозит €100 при заезде", confirmDates: "Подтвердить даты",
    available: "Свободно", booked: "Занято",
    writeReview: "Оставить отзыв", reviewPending: "Ваш отзыв будет опубликован после проверки.",
    showAll: "Показать все", amenitiesWord: "удобств", reviewsWord: "отзывов", locationTitle: "Расположение", showMore: "Показать больше", showLess: "Показать меньше", otherPropsTitle: "Другие апартаменты, которые могут вам понравиться",
    night: "ночь", nights: "ночей", totalForStay: "итого за проживание", priceOnRequest: "Цена по запросу",
    perNightSuffix: "/ ночь", bookingSub: "Цена зависит от сезона и продолжительности проживания", bookingNote: "Прямое бронирование означает отсутствие комиссии платформы — те же апартаменты, лучшая цена.",
    monthNames: ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],
    dayLabels: ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"]
  },
  ar: {
    entireUnit: "شقة كاملة للإيجار في إسطنبول",
    guests: "ضيوف", bedroom: "غرفة نوم", bedrooms: "غرف نوم", bed: "سرير", beds: "أسرّة", bath: "حمّام", baths: "حمّامات",
    houseRulesTitle: "قواعد المنزل", checkin: "تسجيل الوصول", checkout: "تسجيل المغادرة",
    noSmoking: "ممنوع التدخين", noParties: "ممنوع الحفلات والفعاليات", petsNote: "لا يُسمح بالحيوانات الأليفة", quietHours: "ساعات الهدوء 00:00 – 08:00",
    availabilityTitle: "التوفّر", selectDates: "اختر التواريخ", minNights: "الحد الأدنى للإقامة ليلتان", directRules: "دفعة مقدمة 20% للتأكيد · تأمين مسترد 100 يورو عند الوصول", confirmDates: "تأكيد التواريخ",
    available: "متاح", booked: "محجوز",
    writeReview: "اكتب تقييماً", reviewPending: "سيُنشر تقييمك بعد المراجعة.",
    showAll: "عرض كل", amenitiesWord: "المرافق", reviewsWord: "تقييمات", locationTitle: "الموقع", showMore: "عرض المزيد", showLess: "عرض أقل", otherPropsTitle: "شقق أخرى قد تعجبك",
    night: "ليلة", nights: "ليالٍ", totalForStay: "إجمالي الإقامة", priceOnRequest: "السعر عند الطلب",
    perNightSuffix: "/ الليلة", bookingSub: "يختلف السعر حسب الموسم ومدة الإقامة", bookingNote: "الحجز المباشر يعني عدم وجود رسوم منصّات — الشقة نفسها بسعر أفضل.",
    monthNames: ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
    dayLabels: ["ن","ث","ر","خ","ج","س","ح"]
  }
};
function getUIStrings(lang) { return UI_STRINGS[lang] || UI_STRINGS.en; }

/* ==========================================================================
   STAY.HTML PAGE TEXT — powers the single stay.html template (hero, platform
   bar, "why us" features, guest reviews section, CTA band, footer labels).
   Same pattern as UI_STRINGS: fill "tr"/"ru", empty strings fall back to "en".
   ========================================================================== */
const FEATURE_ICONS = [
  '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  '<polyline points="20 6 9 17 4 12"/>',
  '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
];

const STAY_PAGE = {
  en: {
    backHome: "← Back to Hancı Global",
    heroEyebrow: "Hancı Stay · Istanbul",
    heroH1a: "Luxury stays in the", heroH1em: "heart of Istanbul",
    heroP: "Curated apartments in Taksim, Galata & Beyoğlu. Each property is professionally managed and ready for your arrival. Book on Airbnb or contact us directly for the best rate.",
    heroBtn1: "View our properties", heroBtn2: "💬 Ask availability",
    platformsLabel: "Book on", platformsAirbnb: "🏠 Airbnb", platformsDirect: "💬 Direct booking (best rate)",
    listingsEyebrow: "Our properties", listingsH2a: "Find your", listingsH2em: "Istanbul home",
    bedroomsWord: "bedrooms", guestsUpTo: "Up to", guestsWord: "guests", fromWord: "From ", perNight: " / night",
    viewAirbnb: "🏠 View on Airbnb", bookDirect: "📅 Book now", checkDates: "📅 Check dates", getDirections: "📍 Get directions",
    bookDirectBest: "💬 Book direct — best rate", amenitiesTitle: "What this place offers",
    featuresEyebrow: "Why Hancı Stay", featuresH2a: "What makes us", featuresH2em: "different",
    features: [
      {title:"Prime locations", desc:"All properties are in Taksim, Galata & Beyoğlu — Istanbul's most vibrant neighbourhoods, within walking distance of everything."},
      {title:"Professionally managed", desc:"Every apartment is cleaned and inspected before each arrival. High standards, every time, no exceptions."},
      {title:"Responsive team", desc:"We're on WhatsApp throughout your stay — real people, fast replies, in English, Turkish and Russian. No bots."},
      {title:"Best rate direct", desc:"Book directly via WhatsApp and skip platform fees. You get the best rate — we handle everything."},
      {title:"Flexible check-in", desc:"Early arrivals and late check-outs arranged on request. We work around your schedule, not the other way around."},
      {title:"Local know-how", desc:"We know every restaurant, café and hidden gem in Beyoğlu. Ask us anything about the city."}
    ],
    reviewsEyebrow: "What our guests say", reviewsH2a: "Guest", reviewsH2em: "reviews",
    reviewsShowAll: "Show all reviews",
    ctaH2: "Ready to book your stay?", ctaP: "Contact us on WhatsApp for availability and the best direct rate. We reply fast — in English, Turkish and Russian.",
    ctaBtn1: "💬 WhatsApp us now", ctaBtn2: "📞 Call us",
    footerServices: "Services", footerContact: "Contact", footerCompany: "Company"
  },
  tr: {
    backHome: "← Hancı Global'e dön",
    heroEyebrow: "Hancı Stay · İstanbul",
    heroH1a: "İstanbul'un", heroH1em: "kalbinde lüks konaklama",
    heroP: "Taksim, Galata & Beyoğlu'nda özenle seçilmiş daireler. Her mülk profesyonelce yönetilir ve varışınıza hazırdır. Airbnb'de rezervasyon yapın veya en iyi fiyat için doğrudan bize ulaşın.",
    heroBtn1: "Mülklerimizi görün", heroBtn2: "💬 Müsaitlik sorun",
    platformsLabel: "Rezervasyon için", platformsAirbnb: "🏠 Airbnb", platformsDirect: "💬 Direkt rezervasyon (en iyi fiyat)",
    listingsEyebrow: "Mülklerimiz", listingsH2a: "", listingsH2em: "İstanbul evinizi bulun",
    bedroomsWord: "yatak odası", guestsUpTo: "", guestsWord: "kişiye kadar", fromWord: "", perNight: "'dan başlayan fiyatlarla",
    viewAirbnb: "🏠 Airbnb'de gör", bookDirect: "📅 Rezervasyon Yap", checkDates: "📅 Tarihleri kontrol et", getDirections: "📍 Yol tarifi al",
    bookDirectBest: "💬 Direkt rezervasyon — en iyi fiyat", amenitiesTitle: "Bu evde neler var",
    featuresEyebrow: "Neden Hancı Stay?", featuresH2a: "Bizi", featuresH2em: "farklı kılan nedir",
    features: [
      {title:"Merkezi konumlar", desc:"Tüm mülkler Taksim, Galata & Beyoğlu'nda — İstanbul'un en canlı semtlerinde, her yere yürüme mesafesinde."},
      {title:"Profesyonel yönetim", desc:"Her daire, her varıştan önce temizlenir ve kontrol edilir. Her zaman yüksek standartlar, istisnasız."},
      {title:"Hızlı yanıt veren ekip", desc:"Konaklamanız boyunca WhatsApp'tayız — gerçek insanlar, hızlı yanıtlar, İngilizce, Türkçe ve Rusça. Bot yok."},
      {title:"En iyi fiyat direkt", desc:"WhatsApp üzerinden direkt rezervasyon yapın ve platform ücretlerinden kurtulun. En iyi fiyatı siz alın — gerisini biz hallederiz."},
      {title:"Esnek check-in", desc:"Erken varış ve geç check-out talep üzerine ayarlanır. Biz sizin programınıza uyarız, siz bizimkine değil."},
      {title:"Yerel bilgi", desc:"Beyoğlu'ndaki her restoran, kafe ve gizli mekânı biliyoruz. Şehir hakkında her şeyi bize sorun."}
    ],
    reviewsEyebrow: "Misafirlerimiz ne diyor", reviewsH2a: "Misafir", reviewsH2em: "yorumları",
    reviewsShowAll: "Tüm yorumları göster",
    ctaH2: "Konaklamanızı rezerve etmeye hazır mısınız?", ctaP: "Müsaitlik ve en iyi direkt fiyat için WhatsApp'tan ulaşın. Hızlı yanıt veriyoruz — İngilizce, Türkçe veya Rusça.",
    ctaBtn1: "💬 Şimdi WhatsApp'tan yazın", ctaBtn2: "📞 Bizi arayın",
    footerServices: "Hizmetler", footerContact: "İletişim", footerCompany: "Şirket"
  },
  ru: {
    backHome: "← Вернуться на Hancı Global",
    heroEyebrow: "Hancı Stay · Стамбул",
    heroH1a: "Роскошное проживание в", heroH1em: "сердце Стамбула",
    heroP: "Отборные апартаменты в Таксиме, Галате и Бейоглу. Профессиональное управление, готовность к вашему приезду. Бронируйте на Airbnb или обращайтесь к нам напрямую для лучшей цены.",
    heroBtn1: "Смотреть объекты", heroBtn2: "💬 Узнать о наличии",
    platformsLabel: "Забронировать на", platformsAirbnb: "🏠 Airbnb", platformsDirect: "💬 Прямое бронирование (лучшая цена)",
    listingsEyebrow: "Наши объекты", listingsH2a: "Найдите свой", listingsH2em: "дом в Стамбуле",
    bedroomsWord: "спален", guestsUpTo: "До", guestsWord: "гостей", fromWord: "От ", perNight: " / ночь",
    viewAirbnb: "🏠 Смотреть на Airbnb", bookDirect: "📅 Забронировать", checkDates: "📅 Проверить даты", getDirections: "📍 Как добраться",
    bookDirectBest: "💬 Прямое бронирование — лучшая цена", amenitiesTitle: "Что есть в квартире",
    featuresEyebrow: "Почему Hancı Stay", featuresH2a: "Что делает нас", featuresH2em: "особенными",
    features: [
      {title:"Премиальные локации", desc:"Все объекты в Таксиме, Галате и Бейоглу — самых оживлённых районах Стамбула, в пешей доступности от всего."},
      {title:"Профессиональное управление", desc:"Каждые апартаменты убираются и проверяются перед каждым заездом. Высокие стандарты, всегда, без исключений."},
      {title:"Быстрый отклик", desc:"Мы в WhatsApp на протяжении всего вашего пребывания — живые люди, быстрые ответы, на русском и английском. Никаких ботов."},
      {title:"Лучшая цена напрямую", desc:"Бронируйте напрямую через WhatsApp и избегайте комиссий платформ. Лучшая цена — всё остальное мы берём на себя."},
      {title:"Гибкий заезд", desc:"Ранний заезд и поздний выезд по запросу. Мы подстраиваемся под ваш график, а не наоборот."},
      {title:"Местные знания", desc:"Мы знаем каждый ресторан, кафе и скрытую жемчужину в Бейоглу. Спрашивайте нас всё о городе."}
    ],
    reviewsEyebrow: "Что говорят наши гости", reviewsH2a: "Отзывы", reviewsH2em: "гостей",
    reviewsShowAll: "Показать все отзывы",
    ctaH2: "Готовы забронировать проживание?", ctaP: "Напишите в WhatsApp для уточнения наличия и лучшей цены. Отвечаем быстро — на русском, английском и турецком.",
    ctaBtn1: "💬 Написать в WhatsApp", ctaBtn2: "📞 Позвонить",
    footerServices: "Услуги", footerContact: "Контакты", footerCompany: "Компания"
  },
  ar: {
    backHome: "→ العودة إلى Hancı Global",
    heroEyebrow: "Hancı Stay · إسطنبول",
    heroH1a: "إقامة فاخرة في", heroH1em: "قلب إسطنبول",
    heroP: "شقق مختارة بعناية في تقسيم وغلطة وبي أوغلو. كل عقار تُديره فرق محترفة وجاهز لاستقبالك. احجز عبر Airbnb أو تواصل معنا مباشرةً للحصول على أفضل سعر.",
    heroBtn1: "اطّلع على شققنا", heroBtn2: "💬 استفسر عن التوفّر",
    platformsLabel: "احجز عبر", platformsAirbnb: "🏠 Airbnb", platformsDirect: "💬 حجز مباشر (أفضل سعر)",
    listingsEyebrow: "شققنا", listingsH2a: "اعثر على", listingsH2em: "بيتك في إسطنبول",
    bedroomsWord: "غرف نوم", guestsUpTo: "حتى", guestsWord: "ضيوف", fromWord: "ابتداءً من ", perNight: " / الليلة",
    viewAirbnb: "🏠 عرض على Airbnb", bookDirect: "📅 احجز الآن", checkDates: "📅 تحقّق من التواريخ", getDirections: "📍 الاتجاهات",
    bookDirectBest: "💬 احجز مباشرةً — أفضل سعر", amenitiesTitle: "ما يوفّره هذا المكان",
    featuresEyebrow: "لماذا Hancı Stay", featuresH2a: "ما الذي", featuresH2em: "يميّزنا",
    features: [
      {title:"مواقع مميّزة", desc:"جميع شققنا في تقسيم وغلطة وبي أوغلو — أكثر أحياء إسطنبول حيوية، وعلى مسافة قريبة سيراً من كل شيء."},
      {title:"إدارة احترافية", desc:"تُنظَّف كل شقة وتُفحص قبل كل وصول. معايير عالية دائماً، بلا استثناء."},
      {title:"فريق سريع الاستجابة", desc:"نحن معك على واتساب طوال إقامتك — أشخاص حقيقيون وردود سريعة. لا روبوتات."},
      {title:"أفضل سعر بالحجز المباشر", desc:"احجز مباشرةً عبر واتساب وتجنّب رسوم المنصّات. تحصل على أفضل سعر — ونحن نتولّى كل شيء."},
      {title:"مرونة في تسجيل الوصول", desc:"الوصول المبكر والمغادرة المتأخرة متاحان عند الطلب. نتكيّف مع جدولك، لا العكس."},
      {title:"خبرة محلية", desc:"نعرف كل مطعم ومقهى وجوهرة مخفية في بي أوغلو. اسألنا عن أي شيء في المدينة."}
    ],
    reviewsEyebrow: "ماذا يقول ضيوفنا", reviewsH2a: "تقييمات", reviewsH2em: "الضيوف",
    reviewsShowAll: "عرض جميع التقييمات",
    ctaH2: "هل أنت مستعد لحجز إقامتك؟", ctaP: "تواصل معنا عبر واتساب لمعرفة التوفّر والحصول على أفضل سعر مباشر. نردّ بسرعة.",
    ctaBtn1: "💬 راسلنا على واتساب", ctaBtn2: "📞 اتصل بنا",
    footerServices: "الخدمات", footerContact: "التواصل", footerCompany: "الشركة"
  }
};
function getStayPage(lang) { return STAY_PAGE[lang] || STAY_PAGE.en; }

/* ==========================================================================
   OTHER SERVICES — "More from Hancı Global" fotoğraflı kartları
   (index.html ve stay.html; çizim renderOtherServices ile ortak).
   img: svc-*.jpg (720x450) · icon: fotoğrafın köşesindeki rozet ikonu
   ========================================================================== */
const OTHER_SERVICES = [
  {
    key: "property", link: "property.html", img: "svc-property.jpg", stroke: "#BA7517", linkColor: "var(--amber)",
    /* bina */
    icon: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>'
  },
  {
    key: "renovation", link: "renovation.html", img: "svc-renovation.jpg", stroke: "#2C5F2E", linkColor: "#2C5F2E",
    /* boya rulosu */
    icon: '<rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="4" height="6" x="8" y="16" rx="1"/>'
  },
  {
    key: "travel", link: "travel.html", img: "svc-travel.jpg", stroke: "#185FA5", linkColor: "var(--blue)",
    /* yelkenli */
    icon: '<path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z"/><path d="M21 14 10 2 3 14h18Z"/><path d="M10 2v16"/>'
  },
  {
    key: "visa", link: "visa.html", img: "svc-visa.jpg", stroke: "#993C1D", linkColor: "var(--coral)",
    /* vize damgası */
    icon: '<path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.69 0-3 1-3 3 0 2 1 2 1 3.5V13"/>'
  }
];
const OTHER_SERVICES_TEXT = {
  en: {
    sectionTitle: "More from Hancı Global",
    property:   { name:"Hancı Property",   desc:"Buy, rent & invest in Istanbul",                  cta:"Explore" },
    renovation: { name:"Hancı Renovation", desc:"Turnkey renovation & project management",         cta:"Explore" },
    travel:     { name:"Hancı Travel",     desc:"VIP transfers, Bosphorus tours & chauffeur hire", cta:"Explore" },
    visa:       { name:"Hancı Visa",       desc:"Schengen, UK & US visa consultancy",              cta:"Explore" }
  },
  tr: {
    sectionTitle: "Hancı Global'den daha fazlası",
    property:   { name:"Hancı Property",   desc:"İstanbul'da satılık, kiralık ve yatırım",   cta:"Keşfet" },
    renovation: { name:"Hancı Renovation", desc:"Anahtar teslim tadilat ve proje yönetimi",  cta:"Keşfet" },
    travel:     { name:"Hancı Travel",     desc:"VIP transfer, Boğaz turu ve şoförlü araç",  cta:"Keşfet" },
    visa:       { name:"Hancı Visa",       desc:"Schengen, İngiltere ve ABD vize danışmanlığı", cta:"Keşfet" }
  },
  ru: {
    sectionTitle: "Больше от Hancı Global",
    property:   { name:"Hancı Property",   desc:"Покупка, аренда и инвестиции в Стамбуле",          cta:"Подробнее" },
    renovation: { name:"Hancı Renovation", desc:"Ремонт под ключ и управление проектом",            cta:"Подробнее" },
    travel:     { name:"Hancı Travel",     desc:"VIP-трансферы, прогулки по Босфору, авто с водителем", cta:"Подробнее" },
    visa:       { name:"Hancı Visa",       desc:"Визы: Шенген, Великобритания, США",                cta:"Подробнее" }
  },
  ar: {
    sectionTitle: "المزيد من Hancı Global",
    property:   { name:"Hancı Property",   desc:"شراء العقارات واستئجارها والاستثمار في إسطنبول", cta:"اكتشف" },
    renovation: { name:"Hancı Renovation", desc:"تجديد بنظام تسليم المفتاح وإدارة المشاريع",      cta:"اكتشف" },
    travel:     { name:"Hancı Travel",     desc:"نقل VIP وجولات البوسفور وسيارات مع سائق",       cta:"اكتشف" },
    visa:       { name:"Hancı Visa",       desc:"استشارات تأشيرات شنغن وبريطانيا وأمريكا",        cta:"اكتشف" }
  }
};
function getOtherServicesText(lang) { return OTHER_SERVICES_TEXT[lang] || OTHER_SERVICES_TEXT.en; }
/* kartların HTML'i (index.html + stay.html ortak) */
function renderOtherServices(lang) {
  const ost = getOtherServicesText(lang);
  const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
  return OTHER_SERVICES.map(svc => {
    const text = ost[svc.key];
    const link = lang && lang !== 'en' ? `${svc.link}?lang=${lang}` : svc.link;
    return `
    <a href="${link}" class="strip-card">
      <div class="strip-media">
        <div class="strip-photo"><img loading="lazy" src="${svc.img}" alt="${text.name}" width="720" height="450"></div>
        <span class="strip-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${svc.stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svc.icon}</svg></span>
      </div>
      <div class="strip-body">
        <div class="strip-name">${text.name}</div>
        <div class="strip-desc">${text.desc}</div>
        <span class="strip-link" style="color:${svc.linkColor}">${text.cta}${arrow}</span>
      </div>
    </a>`;
  }).join('');
}

/* categories + which items belong to each (order = display order) */
const AMENITY_CATEGORIES = [
  { key: "common",   items: ["wifi","smarttv","ac_heating","portable fan","seating","coffeetable","selfcheckin","blackoutcurtains"] },
  { key: "bedrooms", items: ["freshlinens","pillows","mattressprotector","bedsidelamp","hangers","closet"] },
  { key: "bathrooms",items: ["bathtowels","handtowels","toiletpaper","soap","shampoo","hairdryer","firstaid"] },
  { key: "kitchen",  items: ["dishwasher","stove","oven","cutlery","cookware","cookingutensils","knifeset","microwave","coffeemaker","fridge","dishsoap","bins","saltpepper"] },
  { key: "dining",   items: ["platesglassware","diningtable"] },
  { key: "laundry",  items: ["washing machine","detergent","iron"] },
  { key: "safety",   items: ["smartlock","smokealarm","fireextinguisher"] },
  { key: "extras",   items: ["luggage drop-off","cot","highchair"] }
];

/* the full standard set — used by every apartment below unless overridden */
const STANDARD_AMENITIES = AMENITY_CATEGORIES.flatMap(c => c.items);

/* shortcut: remove one or more whole categories at once.
   Example: amenities: amenitiesWithout("safety")
   Example (multiple): amenities: amenitiesWithout("safety", "laundry") */
function amenitiesWithout(...categoryKeys) {
  const excluded = new Set(
    AMENITY_CATEGORIES.filter(c => categoryKeys.includes(c.key)).flatMap(c => c.items)
  );
  return STANDARD_AMENITIES.filter(k => !excluded.has(k));
}

/* tek tek kalem çıkarma — bir evde olmayan birkaç şeyi belirtmek için */
function standardExcept(...itemKeys) {
  const excluded = new Set(itemKeys);
  return STANDARD_AMENITIES.filter(k => !excluded.has(k));
}

/* category + item labels per language. tr/ru left empty on purpose —
   fill them in later, English shows automatically until then. */
const AMENITY_LABELS = {
  en: {
    categories: {
      common:"Common space", bedrooms:"Bedrooms", bathrooms:"Bathrooms", kitchen:"Kitchen",
      dining:"Dining room", laundry:"Laundry", safety:"Safety & entry", extras:"Guest extras"
    },
    categoryNotes: { extras: "Available upon request" },
    items: {
      wifi:"High-speed wifi", smarttv:"Smart TV with Netflix", ac_heating:"Air conditioning & heating",
      "portable fan":"Portable fan",
      seating:"Comfortable seating", coffeetable:"Coffee table & coasters", charging:"Multi-device charging station",
      selfcheckin:"Self check-in instructions", blackoutcurtains:"Blackout curtains",
      freshlinens:"Fresh bed linens & duvet", pillows:"Pillows & pillow protectors", mattressprotector:"Mattress protector",
      bedsidelamp:"Bedside lamps", hangers:"Clothes hangers", closet:"Closet / dresser storage",
      bathtowels:"Bath towels", handtowels:"Hand & Body Towels", toiletpaper:"Toilet paper (4+ rolls)",
      soap:"Hand soap", shampoo:"Shampoo & Shower Gel", hairdryer:"Hair dryer",
      nonslipmat:"Non-slip bath mat", firstaid:"First aid kit",
      dishwasher:"Dishwasher", stove:"Stove / hob", oven:"Oven / Microwave",
      cutlery:"Full cutlery set", cookware:"Kettle, pots, pans & baking tray", cookingutensils:"Cooking utensils",
      knifeset:"Knife set & chopping boards", microwave:"Toaster", coffeemaker:"Coffee maker / French press",
      fridge:"Fridge & freezer space", dishsoap:"Dish soap & sponge", bins:"Bin liners & rubbish bins",
      saltpepper:"Salt, pepper & cooking oil",
      platesglassware:"Plates, bowls & glassware", diningtable:"Dining table & chairs", kettle:"Tea, coffee & sugar starter kit",
      "washing machine":"Washing machine", detergent:"Laundry detergent", iron:"Iron & ironing board",
      smartlock:"Smart lock / lockbox", smokealarm:"Smoke & CO alarms", fireextinguisher:"Fire extinguisher",
      emergencycontact:"Emergency contact card",
      "luggage drop-off":"Luggage drop-off", cot:"Baby cot", highchair:"High chair"
    }
  },
  tr: {
    categories: {
      common:"Ortak alan", bedrooms:"Yatak odaları", bathrooms:"Banyolar", kitchen:"Mutfak",
      dining:"Yemek alanı", laundry:"Çamaşır", safety:"Güvenlik ve giriş", extras:"Misafir ekstraları"
    },
    categoryNotes: { extras: "Talep üzerine sağlanır" },
    items: {
      wifi:"Yüksek hızlı wifi", smarttv:"Netflix'li Smart TV", ac_heating:"Klima ve ısıtma",
      "portable fan":"Taşınabilir vantilatör",
      seating:"Konforlu oturma alanı", coffeetable:"Sehpa ve bardak altlıkları", charging:"Çoklu cihaz şarj istasyonu",
      selfcheckin:"Self check-in talimatları", blackoutcurtains:"Karartma perdeleri",
      freshlinens:"Temiz nevresim takımı", pillows:"Yastık ve yastık koruyucuları", mattressprotector:"Yatak koruyucu",
      bedsidelamp:"Başucu lambaları", hangers:"Askılar", closet:"Gardırop / dolap",
      bathtowels:"Banyo havluları", handtowels:"El ve Vücut Havluları", toiletpaper:"Tuvalet kağıdı (4+ rulo)",
      soap:"El sabunu", shampoo:"Şampuan ve Duş Jeli", hairdryer:"Saç kurutma makinesi",
      nonslipmat:"Kaymaz banyo paspası", firstaid:"İlk yardım çantası",
      dishwasher:"Bulaşık makinesi", stove:"Ocak", oven:"Fırın / Mikrodalga",
      cutlery:"Tam çatal-bıçak takımı", cookware:"Su ısıtıcısı, tencere, tava ve fırın tepsisi", cookingutensils:"Mutfak gereçleri",
      knifeset:"Bıçak seti ve kesme tahtaları", microwave:"Tost makinesi", coffeemaker:"Kahve makinesi / French press",
      fridge:"Buzdolabı ve dondurucu alanı", dishsoap:"Bulaşık deterjanı ve sünger", bins:"Çöp poşeti ve çöp kutuları",
      saltpepper:"Tuz, karabiber ve yemeklik yağ",
      platesglassware:"Tabak, kase ve bardaklar", diningtable:"Yemek masası ve sandalyeler", kettle:"Çay, kahve ve şeker başlangıç seti",
      "washing machine":"Çamaşır makinesi", detergent:"Çamaşır deterjanı", iron:"Ütü ve ütü masası",
      smartlock:"Akıllı kilit / kilit kutusu", smokealarm:"Duman ve karbonmonoksit alarmı", fireextinguisher:"Yangın söndürücü",
      emergencycontact:"Acil durum iletişim kartı",
      "luggage drop-off":"Bagaj bırakma", cot:"Bebek yatağı", highchair:"Mama sandalyesi"
    }
  },
  ru: {
    categories: {
      common:"Общее пространство", bedrooms:"Спальни", bathrooms:"Ванные комнаты", kitchen:"Кухня",
      dining:"Столовая", laundry:"Прачечная", safety:"Безопасность и вход", extras:"Дополнительно для гостей"
    },
    categoryNotes: { extras: "Предоставляется по запросу" },
    items: {
      wifi:"Высокоскоростной wifi", smarttv:"Смарт-ТВ с Netflix", ac_heating:"Кондиционер и отопление",
      "portable fan":"Переносной вентилятор",
      seating:"Удобные зоны отдыха", coffeetable:"Журнальный столик и подставки", charging:"Станция для зарядки нескольких устройств",
      selfcheckin:"Инструкции для самостоятельного заезда", blackoutcurtains:"Плотные шторы",
      freshlinens:"Свежее постельное бельё и одеяло", pillows:"Подушки и наволочки", mattressprotector:"Наматрасник",
      bedsidelamp:"Прикроватные лампы", hangers:"Плечики для одежды", closet:"Шкаф / место для хранения",
      bathtowels:"Банные полотенца", handtowels:"Полотенца для рук и тела", toiletpaper:"Туалетная бумага (4+ рулона)",
      soap:"Мыло для рук", shampoo:"Шампунь и гель для душа", hairdryer:"Фен",
      nonslipmat:"Нескользящий коврик для ванной", firstaid:"Аптечка первой помощи",
      dishwasher:"Посудомоечная машина", stove:"Плита", oven:"Духовка / Микроволновка",
      cutlery:"Полный набор столовых приборов", cookware:"Чайник, кастрюли, сковороды и противень", cookingutensils:"Кухонные принадлежности",
      knifeset:"Набор ножей и разделочные доски", microwave:"Тостер", coffeemaker:"Кофеварка / френч-пресс",
      fridge:"Холодильник и морозильная камера", dishsoap:"Средство для мытья посуды и губка", bins:"Пакеты для мусора и мусорные вёдра",
      saltpepper:"Соль, перец и растительное масло",
      platesglassware:"Тарелки, миски и стаканы", diningtable:"Обеденный стол и стулья", kettle:"Стартовый набор чая, кофе и сахара",
      "washing machine":"Стиральная машина", detergent:"Стиральный порошок", iron:"Утюг и гладильная доска",
      smartlock:"Умный замок / сейф для ключей", smokealarm:"Датчики дыма и угарного газа", fireextinguisher:"Огнетушитель",
      emergencycontact:"Карточка с контактами на случай ЧС",
      "luggage drop-off":"Хранение багажа", cot:"Детская кроватка", highchair:"Стульчик для кормления"
    }
  },
  ar: {
    categories: {
      common:"المساحة المشتركة", bedrooms:"غرف النوم", bathrooms:"الحمّامات", kitchen:"المطبخ",
      dining:"غرفة الطعام", laundry:"الغسيل", safety:"الأمان والدخول", extras:"إضافات للضيوف"
    },
    categoryNotes: { extras: "متوفّرة عند الطلب" },
    items: {
      wifi:"واي فاي عالي السرعة", smarttv:"تلفاز ذكي مع Netflix", ac_heating:"تكييف وتدفئة",
      "portable fan":"مروحة متنقّلة",
      seating:"جلسات مريحة", coffeetable:"طاولة قهوة وحوامل أكواب", charging:"محطة شحن لعدة أجهزة",
      selfcheckin:"تعليمات تسجيل الوصول الذاتي", blackoutcurtains:"ستائر معتمة",
      freshlinens:"أغطية سرير ولحاف نظيفة", pillows:"وسائد وواقيات وسائد", mattressprotector:"واقي مرتبة",
      bedsidelamp:"مصابيح بجانب السرير", hangers:"علّاقات ملابس", closet:"خزانة ملابس",
      bathtowels:"مناشف حمّام", handtowels:"مناشف لليدين والجسم", toiletpaper:"ورق تواليت (4 لفّات أو أكثر)",
      soap:"صابون لليدين", shampoo:"شامبو وجل استحمام", hairdryer:"مجفّف شعر",
      nonslipmat:"دوّاسة حمّام مانعة للانزلاق", firstaid:"حقيبة إسعافات أولية",
      dishwasher:"غسّالة صحون", stove:"موقد", oven:"فرن / ميكروويف",
      cutlery:"طقم أدوات مائدة كامل", cookware:"غلّاية وقدور ومقالٍ وصينية خَبز", cookingutensils:"أدوات طهي",
      knifeset:"طقم سكاكين وألواح تقطيع", microwave:"محمصة خبز", coffeemaker:"آلة قهوة / مكبس فرنسي",
      fridge:"ثلاجة ومجمّد", dishsoap:"سائل جلي وإسفنجة", bins:"أكياس وسلال نفايات",
      saltpepper:"ملح وفلفل وزيت طهي",
      platesglassware:"أطباق وأوعية وأكواب", diningtable:"طاولة طعام وكراسٍ", kettle:"مجموعة شاي وقهوة وسكّر",
      "washing machine":"غسّالة ملابس", detergent:"مسحوق غسيل", iron:"مكواة وطاولة كيّ",
      smartlock:"قفل ذكي / صندوق مفاتيح", smokealarm:"أجهزة إنذار الدخان وأول أكسيد الكربون", fireextinguisher:"طفّاية حريق",
      emergencycontact:"بطاقة أرقام الطوارئ",
      "luggage drop-off":"إيداع الأمتعة", cot:"سرير أطفال", highchair:"كرسي مرتفع للأطفال"
    }
  }
};

function getAmenityLabels(lang) {
  const l = AMENITY_LABELS[lang];
  const en = AMENITY_LABELS.en;
  return {
    categories: { ...en.categories, ...(l ? l.categories : {}) },
    categoryNotes: { ...en.categoryNotes, ...(l ? l.categoryNotes : {}) },
    items: { ...en.items, ...(l ? l.items : {}) }
  };
}

const APARTMENTS = [

  {
    id: "galata-tower",
    airbnbUrl: "https://www.airbnb.co.uk/rooms/1234624841258038203",
    directionsUrl: "https://maps.app.goo.gl/XKS1oDmeWqDZxfi47",
    waNumber: "905063335154",
    placeId: "ChIJJcHiMAe5yhQRRQVjidxnBRw", // real Google Business Profile — pulls live Google reviews
    bedrooms: 2, beds: 3, baths: 2, guests: 5,
    priceFrom: 80, currency: "€",
    rating: null, reviewCount: null, // fill with real Airbnb numbers e.g. rating: 4.92, reviewCount: 38 — leave null to hide the stars row
    mapQuery: "Bereketzade, Büyük Hendek Cd. No:1, 34421 Beyoğlu/İstanbul", // replace with the exact address for a precise map pin
    reviewFormUrl: "https://forms.gle/PTC9PhAuCbswFZUh9", // same form for all 5, or one per apartment
    checkinTime: "3:00 PM", checkoutTime: "11:00 AM",
    blockedDates: [], // ISO "YYYY-MM-DD" nights that are booked — will be auto-filled once Google Calendar sync is connected
    images: ["stay1-1.jpg.webp","stay1-2.jpg.webp","stay1-3.jpg.webp","stay1-4.jpg.webp","stay1-5.jpg.webp","stay1-6.jpg.webp","stay1-7.jpg.webp","stay1-8.jpg.webp"],
    amenities: standardExcept("microwave","smokealarm","fireextinguisher"),
    translations: {
      en: {
        location: "Taksim · Galata",
        name: "Galata Tower Heritage Loft With Stunning Views",
        shortDesc: "A beautifully restored historic residence steps from the iconic Galata Tower. Stunning panoramic views, high ceilings, and preserved architectural details — original doors and volta ceilings — blend history with modern comfort.",
        longDesc: "This heritage loft sits in a beautifully restored building just steps from the iconic Galata Tower. High ceilings, original doors and preserved volta ceilings give the space real character, while every modern comfort has been added without disturbing that character. Panoramic views stretch across the rooftops of Galata. Perfect for couples or small families who want to be in the middle of Istanbul's most atmospheric neighbourhood.",
        reviews: [
          {name:"Marie", text:"You'll feel like you're touching the past while enjoying all the modern amenities. Prime location, the apartment was comfortable and the hosts were always reachable.", stars:5},
          {name:"Sarah", text:"It was right opposite the Galata Tower and walkable to a tram stop. The apartment was super clean and suited us perfectly as a family of 4.", stars:5}
        ]
      },
      tr: { name: "Galata Kulesi Manzaralı Tarihi Loft", location: "Taksim · Galata",
        shortDesc: "İkonik Galata Kulesi'ne birkaç adım mesafede, güzelce restore edilmiş tarihi bir konut. Muhteşem panoramik manzaralar, yüksek tavanlar ve orijinal kapılar ile volta tavanlar gibi korunmuş mimari detaylar — tarih ile modern konforu bir arada sunar." },
      ru: { location: "Taksim · Galata", name: "Апартаменты с видом на Галатскую башню",
        shortDesc: "Красиво отреставрированные исторические апартаменты в нескольких шагах от Галатской башни. Потрясающие панорамные виды, высокие потолки и сохранившиеся архитектурные детали — сочетание истории с современным комфортом.",
        longDesc: "Эти апартаменты с историей расположены в прекрасно отреставрированном здании всего в нескольких шагах от знаменитой Галатской башни. Высокие потолки, оригинальные двери и сохранившиеся сводчатые потолки придают пространству настоящий характер, а все современные удобства добавлены так, чтобы не нарушить эту атмосферу. Панорамный вид открывается на крыши Галаты. Идеальный вариант для пар или небольших семей, которые хотят оказаться в самом сердце одного из самых атмосферных районов Стамбула." },
      ar: { location: "تقسيم · غلطة", name: "لوفت تاريخي بإطلالة خلّابة على برج غلطة",
        shortDesc: "مسكن تاريخي مُرمَّم بعناية على بُعد خطوات من برج غلطة الشهير. إطلالات بانورامية مذهلة وأسقف عالية وتفاصيل معمارية أصلية محفوظة — أبواب قديمة وأسقف مقبّبة — تجمع بين عبق التاريخ وراحة العصر.",
        longDesc: "يقع هذا اللوفت التراثي في مبنى مُرمَّم بإتقان على بُعد خطوات من برج غلطة الشهير. الأسقف العالية والأبواب الأصلية والأسقف المقبّبة المحفوظة تمنح المكان طابعاً حقيقياً، مع إضافة جميع وسائل الراحة الحديثة دون المساس بهذا الطابع. تمتدّ الإطلالات البانورامية فوق أسطح غلطة. مثالي للأزواج والعائلات الصغيرة الراغبة في الإقامة في قلب أكثر أحياء إسطنبول سحراً." }
    }
  },

  {
    id: "magical-sea-view",
    airbnbUrl: "https://www.airbnb.co.uk/rooms/755682121457369800",
    directionsUrl: "https://maps.app.goo.gl/nW7ouETecjW4CiKh9",
    waNumber: "905063335154",
    placeId: "ChIJBWpYHSS5yhQRsPkVPLe8Tsc", // real Google Business Profile — pulls live Google reviews
    bedrooms: 2, beds: 3, baths: 1.5, guests: 8,
    priceFrom: 80, currency: "€",
    rating: null, reviewCount: null, // fill with real Airbnb numbers e.g. rating: 4.92, reviewCount: 38 — leave null to hide the stars row
    mapQuery: "Bereketzade, Galata Kulesi Sk. 6A, 34421 Beyoğlu/İstanbul", // replace with the exact address for a precise map pin
    reviewFormUrl: "https://forms.gle/PTC9PhAuCbswFZUh9", // same form for all 5, or one per apartment
    checkinTime: "3:00 PM", checkoutTime: "11:00 AM",
    blockedDates: [], // ISO "YYYY-MM-DD" nights that are booked — will be auto-filled once Google Calendar sync is connected
    images: ["stay2-1.webp","stay2-2.webp","stay2-3.webp","stay2-4.webp","stay2-5.webp","stay2-6.webp","stay2-7.webp","stay2-8.webp"],
    amenities: standardExcept("portable fan","firstaid","dishwasher","microwave","smokealarm","fireextinguisher"),
    translations: {
      en: {
        location: "Taksim · Galata",
        name: "Magical Sea View — Only 20 Steps to Galata Tower",
        shortDesc: "Luxurious, refurbished and well-lit — a spectacular Golden Horn view with 2 bedrooms and 1.5 baths in a historical building next to Istanbul's most famous landmark.",
        longDesc: "Refurbished top to bottom and flooded with natural light, this apartment sits just 20 steps from Galata Tower. The living room opens onto a spectacular Golden Horn view. Two bedrooms and one and a half bathrooms make it comfortable for larger groups, and the historical building it sits in adds character you won't find in a new-build.",
        reviews: [
          {name:"Noemi", text:"The apartment is welcoming and spacious — we immediately felt at home! The rooms are large and the view is breathtaking. Highly recommended!", stars:5},
          {name:"James", text:"Ideal in location and amenities. From one side you can view the Galata Tower, from the other the Golden Horn. Very walkable with lots of good nightlife and restaurants.", stars:5}
        ]
      },
      tr: { name: "Büyülü Deniz Manzarası — Galata Kulesi'ne 20 Adım", location: "Taksim · Galata",
        shortDesc: "Lüks, yenilenmiş ve aydınlık — İstanbul'un en ünlü yapısının yanında, 2 yatak odalı ve 1,5 banyolu tarihi binada muhteşem Haliç manzarası." },
      ru: { location: "Taksim · Galata", name: "Волшебный вид на море — 20 шагов до Галатской башни",
        shortDesc: "Роскошные, обновлённые, светлые апартаменты с видом на Золотой Рог. 2 спальни, 1,5 ванных в историческом здании рядом с главной достопримечательностью Стамбула." },
      ar: { location: "تقسيم · غلطة", name: "إطلالة بحرية ساحرة — على بُعد 20 خطوة من برج غلطة",
        shortDesc: "شقة فاخرة مجدّدة ومشرقة بإطلالة رائعة على القرن الذهبي، تضمّ غرفتَي نوم وحمّاماً ونصف في مبنى تاريخي بجوار أشهر معالم إسطنبول.",
        longDesc: "جُدّدت هذه الشقة بالكامل وتغمرها الإضاءة الطبيعية، وتقع على بُعد 20 خطوة فقط من برج غلطة. تطلّ غرفة المعيشة على منظر خلّاب للقرن الذهبي. غرفتا النوم والحمّام والنصف تجعلها مريحة للمجموعات الكبيرة، ويضفي المبنى التاريخي طابعاً لا تجده في المباني الحديثة." }
    }
  },

  {
    id: "heritage-street",
    airbnbUrl: "https://www.airbnb.co.uk/rooms/1386135456988178273",
    directionsUrl: "https://maps.app.goo.gl/M2HiMtFyV1pjm4wK7",
    waNumber: "905063335154",
    placeId: "ChIJo-5zlTS5yhQRteRGCI5FeZk", // real Google Business Profile — pulls live Google reviews
    bedrooms: 4, beds: 5, baths: 1.5, guests: 10,
    priceFrom: 150, currency: "€",
    rating: null, reviewCount: null, // fill with real Airbnb numbers e.g. rating: 4.92, reviewCount: 38 — leave null to hide the stars row
    mapQuery: "Firuzağa, Cezayir Sk. No:5 D:3, 34425 Beyoğlu/İstanbul", // replace with the exact address for a precise map pin
    reviewFormUrl: "https://forms.gle/PTC9PhAuCbswFZUh9", // same form for all 5, or one per apartment
    checkinTime: "3:00 PM", checkoutTime: "11:00 AM",
    blockedDates: [], // ISO "YYYY-MM-DD" nights that are booked — will be auto-filled once Google Calendar sync is connected
    images: ["stay3-1.webp","stay3-2.webp","stay3-3.webp","stay3-4.webp","stay3-5.webp","stay3-6.webp","stay3-7.webp","stay3-8.webp","stay3-9.webp","stay3-10.webp"],
    amenities: standardExcept("microwave"),
    translations: {
      en: {
        location: "Beyoğlu · Taksim",
        name: "The Heaven on Heritage Street",
        shortDesc: "Spacious and inviting apartment on one of Istanbul's most famous streets. Steps from vibrant cafes, boutique shops, cultural hotspots and iconic landmarks in a beautifully preserved historic building.",
        longDesc: "Four bedrooms and one and a half bathrooms make this the largest of our apartments — ideal for bigger groups or families travelling together. It sits on one of Istanbul's most famous streets, steps from cafes, boutique shops and cultural landmarks, inside a beautifully preserved historic building.",
        reviews: [
          {name:"Josh", text:"Really nice and convenient place. The location was perfect — close to all the nightlife and tourist areas but the street was a lot more relaxed. Would highly recommend!", stars:5},
          {name:"Arigun", text:"The hosts are very friendly and kind. Don't be afraid to ask for help — they are genuinely nice people who have your comfort in mind.", stars:5}
        ]
      },
      tr: { name: "Tarihi Sokaktaki Cennet", location: "Beyoğlu · Taksim",
        shortDesc: "İstanbul'un en ünlü sokaklarından birinde ferah ve davetkar bir daire. Tarihi binada, canlı kafeler, butik dükkanlar ve ikonik mekânlara yürüme mesafesinde." },
      ru: { location: "Beyoğlu · Taksim", name: "Рай на Исторической улице",
        shortDesc: "Просторные апартаменты на одной из самых известных улиц Стамбула. Кафе, бутики, культурные места — всё рядом в прекрасно сохранившемся историческом здании." },
      ar: { location: "بي أوغلو · تقسيم", name: "الجنّة في الشارع التاريخي",
        shortDesc: "شقة واسعة ومرحِّبة في أحد أشهر شوارع إسطنبول، على بُعد خطوات من المقاهي النابضة بالحياة والمتاجر الصغيرة والمعالم الثقافية، في مبنى تاريخي محفوظ بعناية.",
        longDesc: "بأربع غرف نوم وحمّام ونصف، هذه أكبر شققنا — مثالية للمجموعات الكبيرة والعائلات المسافرة معاً. تقع في أحد أشهر شوارع إسطنبول، على بُعد خطوات من المقاهي والمتاجر والمعالم الثقافية، داخل مبنى تاريخي محفوظ بعناية." }
    }
  },

  {
    id: "golden-horn-hidden-heaven",
    airbnbUrl: "https://www.airbnb.co.uk/rooms/1349242709634643218",
    directionsUrl: "https://maps.app.goo.gl/So39V1y36HcxUQEz7",
    waNumber: "905063335154",
    placeId: "ChIJ3RiwVtO5yhQRRaVjIifPWnc", // real Google Business Profile — pulls live Google reviews
    bedrooms: 2, beds: 3, baths: 1, guests: 4,
    priceFrom: 130, currency: "€",
    rating: null, reviewCount: null, // fill with real Airbnb numbers e.g. rating: 4.92, reviewCount: 38 — leave null to hide the stars row
    mapQuery: "Evliya Çelebi, Bedrettin Sk. No:2, 34430 Beyoğlu/İstanbul", // replace with the exact address for a precise map pin
    reviewFormUrl: "https://forms.gle/PTC9PhAuCbswFZUh9", // same form for all 5, or one per apartment
    checkinTime: "3:00 PM", checkoutTime: "11:00 AM",
    blockedDates: [], // ISO "YYYY-MM-DD" nights that are booked — will be auto-filled once Google Calendar sync is connected
    images: ["stay4-1.webp","stay4-2.webp","stay4-3.webp","stay4-4.webp","stay4-5.webp","stay4-6.webp","stay4-7.webp"],
    amenities: standardExcept("portable fan","dishwasher"),
    translations: {
      en: {
        location: "Taksim · Galata",
        name: "Golden Horn Hidden Heaven",
        shortDesc: "Newly renovated luxury apartment with a sweeping Golden Horn view, steps from Galata Tower. A calm, private retreat in a historic Galata building.",
        longDesc: "Fully renovated in December 2026, Golden Horn Hidden Heaven is our most refined apartment. The living room frames a sweeping view over the Golden Horn, the two bedrooms are calm and quiet, and the historic Galata building gives it a private, special feel. Galata Tower, Beyoğlu's best restaurants and rooftop bars, and the metro are all a short walk away. Made for couples and small families who want a stay in Istanbul to remember.",
        reviews: [
          {name:"Jessica", text:"Loved our stay. The view was magical to wake up to. Location was great — close to Galata Tower and a metro line with lots of nearby restaurants. Beds were very comfy.", stars:5},
          {name:"Oliver", text:"Great communication from the host, very responsive. The area is a great location with lots of cafes and supermarkets nearby. Flat was exactly as described. Would stay again.", stars:5}
        ]
      },
      tr: { name: "Haliç'in Gizli Cenneti", location: "Taksim · Galata",
        shortDesc: "Galata Kulesi'nin hemen yanında, geniş Haliç manzaralı, baştan sona yenilenmiş lüks daire. Tarihi bir Galata binasında sakin ve size özel bir kaçamak.",
        longDesc: "Aralık 2026'da baştan sona yenilenen Haliç'in Gizli Cenneti, en özenli dairemiz. Salon geniş bir Haliç manzarasına açılıyor, iki yatak odası sakin ve sessiz; tarihi Galata binası ise daireye özel bir hava katıyor. Galata Kulesi, Beyoğlu'nun en iyi restoranları ve teras barları ile metro birkaç dakikalık yürüme mesafesinde. İstanbul'da unutulmaz bir konaklama isteyen çiftler ve küçük aileler için." },
      ru: { location: "Taksim · Galata", name: "Тайный рай на Золотом Роге",
        shortDesc: "Полностью обновлённые роскошные апартаменты с панорамным видом на Золотой Рог, в шаге от Галатской башни. Тихое уединённое место в историческом доме Галаты.",
        longDesc: "Апартаменты полностью обновлены в декабре 2026 года — это самые изысканные из наших квартир. Из гостиной открывается широкий вид на Золотой Рог, две спальни тихие и уютные, а исторический дом Галаты придаёт им особую атмосферу. Галатская башня, лучшие рестораны и террасы-бары Бейоглу и метро — в нескольких минутах пешком. Для пар и небольших семей, которые хотят незабываемого отдыха в Стамбуле." },
      ar: { location: "تقسيم · غلطة", name: "الجنّة الخفية على القرن الذهبي",
        shortDesc: "شقة فاخرة مجدّدة بالكامل بإطلالة واسعة على القرن الذهبي، على بُعد خطوات من برج غلطة. ملاذ هادئ وخاص في مبنى تاريخي في غلطة.",
        longDesc: "جُدّدت هذه الشقة بالكامل في ديسمبر 2026، وهي الأكثر رقيّاً بين شققنا. تطلّ غرفة المعيشة على منظر واسع للقرن الذهبي، وغرفتا النوم هادئتان ومريحتان، ويمنحها المبنى التاريخي في غلطة طابعاً خاصاً ومميزاً. برج غلطة وأفضل مطاعم بيوغلو وبارات الأسطح ومحطة المترو على بُعد دقائق سيراً. مثالية للأزواج والعائلات الصغيرة الباحثين عن إقامة لا تُنسى في إسطنبول." }
    }
  },

  {
    id: "hidden-oasis",
    airbnbUrl: "https://www.airbnb.co.uk/rooms/1088463429757145807",
    directionsUrl: "https://maps.app.goo.gl/w6KHozbpJtxX7jwM8",
    waNumber: "905063335154",
    placeId: "ChIJeW0Vrre3yhQRxmJ9Zcm2i50", // real Google Business Profile — pulls live Google reviews
    bedrooms: 2, beds: 3, baths: 1, guests: 5,
    priceFrom: 65, currency: "€",
    rating: null, reviewCount: null, // fill with real Airbnb numbers e.g. rating: 4.92, reviewCount: 38 — leave null to hide the stars row
    mapQuery: "Firuzağa, Çukur Cuma Cd. No:32, 34425 Beyoğlu/İstanbul", // replace with the exact address for a precise map pin
    reviewFormUrl: "https://forms.gle/PTC9PhAuCbswFZUh9", // same form for all 5, or one per apartment
    checkinTime: "3:00 PM", checkoutTime: "11:00 AM",
    blockedDates: [], // ISO "YYYY-MM-DD" nights that are booked — will be auto-filled once Google Calendar sync is connected
    images: ["stay5-1.webp","stay5-2.webp","stay5-3.webp","stay5-4.webp","stay5-5.webp","stay5-6.webp"],
    amenities: standardExcept("firstaid","smokealarm","fireextinguisher"),
    translations: {
      en: {
        location: "Beyoğlu · Taksim",
        name: "Hidden Oasis: Historic 2BR with Views in Taksim",
        shortDesc: "Charming and cozy flat in the heart of Istanbul. Right between Taksim Square and Galata Tower — the perfect base for your Istanbul adventure.",
        longDesc: "Cozy and full of character, this two-bedroom flat sits right between Taksim Square and Galata Tower — genuinely equidistant from both. A great base for guests who want to explore on foot.",
        reviews: [
          {name:"Alexander", text:"Check-in was easy and smooth. The place was even better than in the photos — clean, warm, and cozy. The area is very central, yet surprisingly quiet. We would definitely stay again.", stars:5},
          {name:"Pavel", text:"We spent several wonderful days in Istanbul. Check-in was seamless, the apartment perfectly located. The mattresses were very comfortable and the shower pressure excellent.", stars:5}
        ]
      },
      tr: { name: "Gizli Vaha: Taksim'de Manzaralı Tarihi 2 Yatak Odalı", location: "Beyoğlu · Taksim",
        shortDesc: "İstanbul'un kalbinde büyüleyici ve samimi bir daire. Taksim Meydanı ile Galata Kulesi arasında — İstanbul maceranız için mükemmel üs." },
      ru: { location: "Beyoğlu · Taksim", name: "Скрытый оазис: историческая квартира с видом в Таксиме",
        shortDesc: "Уютная квартира в самом сердце Стамбула. Между площадью Таксим и Галатской башней — идеальная база для вашего стамбульского приключения." },
      ar: { location: "بي أوغلو · تقسيم", name: "الواحة الخفية: شقة تاريخية بغرفتَي نوم وإطلالة في تقسيم",
        shortDesc: "شقة ساحرة ودافئة في قلب إسطنبول، بين ميدان تقسيم وبرج غلطة تماماً — القاعدة المثالية لمغامرتك في إسطنبول.",
        longDesc: "شقة دافئة مليئة بالطابع، بغرفتَي نوم، تقع بين ميدان تقسيم وبرج غلطة وعلى المسافة نفسها تقريباً من كليهما. قاعدة رائعة للضيوف الذين يحبّون استكشاف المدينة سيراً على الأقدام." }
    }
  }

];

/* Fallback: if a "tr" or "ru" translation block is missing a field, fall back to "en".
   Special case: if that language has a shortDesc but no longDesc, use its own
   shortDesc for the long paragraph too — better than dropping into English mid-page. */
function getApartmentText(apt, lang) {
  const en = apt.translations.en;
  const l = apt.translations[lang] || {};
  const merged = { ...en, ...l };
  if (!l.longDesc) merged.longDesc = l.shortDesc || en.longDesc;
  return merged;
}

/* ---------- Doğrudan rezervasyon avantajı ----------
   Sitedeki fiyatlar (PriceLabs) Airbnb fiyatından %10 indirimli geliyor.
   Airbnb fiyatı buradan geri hesaplanır: Airbnb = site fiyatı / (1 - indirim).
   İndirim oranı değişirse sadece DIRECT_DISCOUNT'u güncellemek yeterli. */
const DIRECT_DISCOUNT = 0.10;
const DIRECT_DISCOUNT_TEXT = {
  en: { badge: "−{pct}% vs Airbnb", save: "You save {amount} compared to Airbnb" },
  tr: { badge: "Airbnb'den %{pct} ucuz", save: "Airbnb'ye göre {amount} tasarruf" },
  ru: { badge: "−{pct}% к Airbnb", save: "Экономия {amount} по сравнению с Airbnb" },
  ar: { badge: "أرخص بـ {pct}% من Airbnb", save: "توفّر {amount} مقارنةً بـ Airbnb" }
};
function airbnbPriceOf(price) { return Math.round(price / (1 - DIRECT_DISCOUNT)); }
function getDirectDiscountText(lang) {
  const t = DIRECT_DISCOUNT_TEXT[lang] || DIRECT_DISCOUNT_TEXT.en;
  const pct = Math.round(DIRECT_DISCOUNT * 100);
  return { badge: t.badge.replace('{pct}', pct), save: t.save };
}
/* ---------- Sık sorulan sorular (daire detay sayfası) ----------
   {checkin} / {checkout} dairenin kendi saatleriyle değiştirilir.
   link: "travel" → Hancı Travel sayfası, "dates" → sayfadaki takvime kaydırır. */
const STAY_FAQ = {
  en: { title: "Frequently asked questions", items: [
    { q: "Is there parking at the apartment?", a: "None of our apartments has its own parking, but there are affordable and secure car parks nearby. Just ask us and we will send you their details." },
    { q: "Can I check in early or check out late?", a: "Check-in is from {checkin} and check-out is until {checkout}. If there is no guest staying right before or after you, we do our best to extend your times — just let us know in advance." },
    { q: "Can I leave my luggage before check-in or after check-out?", a: "Yes. In every case we help you keep your luggage for longer, so you can explore the city without carrying your bags." },
    { q: "Do you arrange airport transfers?", a: "Yes. We arrange private airport transfers from both Istanbul airports for a fee, through Hancı Travel.", link: "travel", linkText: "See transfer options →" },
    { q: "How do I book directly?", a: "Choose your dates in the calendar on this page and send them to us on WhatsApp. We confirm availability and the price — booking direct costs 10% less than on Airbnb.", link: "dates", linkText: "Check dates →" }
  ]},
  tr: { title: "Sık sorulan sorular", items: [
    { q: "Dairede otopark var mı?", a: "Dairelerimizin hiçbirinin kendi otoparkı yok, ancak çevrede uygun fiyatlı ve güvenli otoparklar bulunuyor. Bize sormanız yeterli, bilgilerini paylaşırız." },
    { q: "Erken giriş ya da geç çıkış yapabilir miyim?", a: "Giriş saati {checkin}, çıkış saati {checkout}. Sizden hemen önce ya da hemen sonra misafirimiz yoksa süreyi elimizden geldiğince uzatmaya çalışıyoruz — önceden haber vermeniz yeterli." },
    { q: "Girişten önce ya da çıkıştan sonra bavullarımı bırakabilir miyim?", a: "Evet. Her durumda bavullarınızı daha uzun süre tutmanıza yardımcı oluyoruz; böylece şehri bavul taşımadan gezebilirsiniz." },
    { q: "Havalimanı transferi ayarlıyor musunuz?", a: "Evet. Hancı Travel üzerinden, ücreti karşılığında her iki İstanbul havalimanından özel transfer ayarlıyoruz.", link: "travel", linkText: "Transfer seçeneklerini görün →" },
    { q: "Doğrudan nasıl rezervasyon yaparım?", a: "Bu sayfadaki takvimden tarihlerinizi seçip WhatsApp'tan bize gönderin. Müsaitliği ve fiyatı onaylıyoruz — doğrudan rezervasyon Airbnb'den %10 daha uygun.", link: "dates", linkText: "Tarihleri kontrol et →" }
  ]},
  ru: { title: "Часто задаваемые вопросы", items: [
    { q: "Есть ли парковка?", a: "Ни в одной из наших квартир нет собственной парковки, но рядом есть недорогие и охраняемые парковки. Просто спросите нас — мы пришлём их данные." },
    { q: "Можно ли заехать раньше или выехать позже?", a: "Заезд с {checkin}, выезд до {checkout}. Если прямо перед вами или после вас нет гостей, мы постараемся продлить время — просто сообщите нам заранее." },
    { q: "Можно ли оставить багаж до заезда или после выезда?", a: "Да. В любом случае мы поможем вам оставить багаж подольше, чтобы вы могли гулять по городу без чемоданов." },
    { q: "Вы организуете трансфер из аэропорта?", a: "Да. Через Hancı Travel мы организуем платный частный трансфер из обоих аэропортов Стамбула.", link: "travel", linkText: "Варианты трансфера →" },
    { q: "Как забронировать напрямую?", a: "Выберите даты в календаре на этой странице и отправьте их нам в WhatsApp. Мы подтвердим наличие и цену — прямое бронирование на 10% дешевле, чем на Airbnb.", link: "dates", linkText: "Проверить даты →" }
  ]},
  ar: { title: "الأسئلة الشائعة", items: [
    { q: "هل يوجد موقف سيارات؟", a: "لا يوجد موقف سيارات خاص بأيٍّ من شققنا، لكن توجد مواقف آمنة وبأسعار مناسبة في الجوار. اسألنا وسنرسل لك تفاصيلها." },
    { q: "هل يمكنني تسجيل الوصول مبكراً أو المغادرة متأخراً؟", a: "تسجيل الوصول من الساعة {checkin} والمغادرة حتى الساعة {checkout}. إذا لم يكن هناك ضيف قبلك أو بعدك مباشرةً، نبذل قصارى جهدنا لتمديد الوقت — فقط أخبرنا مسبقاً." },
    { q: "هل يمكنني ترك أمتعتي قبل تسجيل الوصول أو بعد المغادرة؟", a: "نعم. في جميع الأحوال نساعدك على الاحتفاظ بأمتعتك لفترة أطول، لتتجوّل في المدينة دون حمل حقائبك." },
    { q: "هل توفّرون النقل من المطار؟", a: "نعم. نوفّر عبر Hancı Travel نقلاً خاصاً مدفوعاً من كلا مطارَي إسطنبول.", link: "travel", linkText: "← خيارات النقل" },
    { q: "كيف أحجز مباشرةً؟", a: "اختر تواريخك من التقويم في هذه الصفحة وأرسلها إلينا عبر واتساب. نؤكّد التوفّر والسعر — الحجز المباشر أرخص بنسبة 10% من Airbnb.", link: "dates", linkText: "← تحقّق من التواريخ" }
  ]}
};
function getStayFaq(lang) { return STAY_FAQ[lang] || STAY_FAQ.en; }

/* "<s>€111</s> From €100 / night  [−10% vs Airbnb]" — ilan kartları ve rezervasyon kutusu için */
function directPriceHtml(lang, curr, price, prefix, suffix) {
  return `<s class="airbnb-strike">${curr}${airbnbPriceOf(price)}</s> ${prefix || ''}${curr}${price}<span>${suffix || ''}</span>` +
         `<em class="direct-badge">${getDirectDiscountText(lang).badge}</em>`;
}

/* Canlı veri (PriceLabs + takvimler, Apps Script üzerinden).
   - Her deneme en fazla 12 sn bekler (Apps Script bazen soğuk başlangıçta takılıyor).
   - 4 deneme, aralarda 1 / 2 / 3 sn bekleme.
   - Son başarılı yanıt tarayıcıda saklanır; tüm denemeler başarısız olursa
     statik veri yerine en fazla 3 günlük bu kayıt kullanılır. */
const LIVE_DATA_CACHE_KEY = 'hanci-live-data';
const LIVE_DATA_CACHE_MAX_AGE = 3 * 24 * 60 * 60 * 1000;

function readCachedLiveData() {
  try {
    const cached = JSON.parse(localStorage.getItem(LIVE_DATA_CACHE_KEY) || 'null');
    if (cached && cached.data && Date.now() - cached.savedAt < LIVE_DATA_CACHE_MAX_AGE) return cached.data;
  } catch (e) {}
  return null;
}

async function fetchLiveData(url) {
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller && setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, { cache: 'no-store', signal: controller ? controller.signal : undefined });
      if (!response.ok) throw new Error(`Live data request failed (${response.status})`);

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.toLowerCase().includes('application/json')) {
        throw new Error(`Expected JSON from live data endpoint, received ${contentType || 'unknown content type'}`);
      }

      const liveData = await response.json();
      const hasApartmentData = liveData && typeof liveData === 'object' && !Array.isArray(liveData) &&
        Object.values(liveData).some(item => item && typeof item === 'object' &&
          ('priceFrom' in item || 'prices' in item || 'blockedDates' in item));
      if (!hasApartmentData) throw new Error('Live data response contains no apartment data');
      try { localStorage.setItem(LIVE_DATA_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: liveData })); } catch (e) {}
      return liveData;
    } catch (err) {
      lastError = err;
      console.warn(`[LiveData] attempt ${attempt + 1} failed:`, err);
      if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  const cached = readCachedLiveData();
  if (cached) {
    console.warn('[LiveData] using last saved live data');
    return cached;
  }
  throw lastError;
}

/* ==========================================================================
   GOOGLE PUANI (elle girilir) — Google'a istek gitmez, ücretsiz.
   Puan ve yorum sayısı "Hancı · Google puanları" e-tablosuna elle yazılır;
   Apps Script canlı veriye `_ratings: { daireId: { googleRating, googleReviews } }` olarak ekler.
   Tablo okunamazsa / boşsa sadece sitedeki misafir yorumları kullanılır.
   ========================================================================== */
function googleStatsFor(liveData, aptId) {
  const r = liveData && liveData._ratings && liveData._ratings[aptId];
  const rating = r && parseFloat(r.googleRating), count = r && parseInt(r.googleReviews, 10);
  return rating > 0 && rating <= 5 && count > 0 ? { rating, count } : null;
}
/* sitedeki misafir yorumları (apartments-data) + elle girilen Google puanı → ağırlıklı ortalama */
function siteReviewStats(apt) {
  const rv = (apt.translations.en.reviews) || [];
  return { count: rv.length, avg: rv.length ? rv.reduce((s, r) => s + (r.stars || 5), 0) / rv.length : 0 };
}
function combinedRating(apt, g) {
  const s = siteReviewStats(apt);
  const gc = g ? g.count : 0, total = s.count + gc;
  if (!total) return null;
  return { avg: (s.avg * s.count + (g ? g.rating * gc : 0)) / total, count: total };
}
/* sayfa açılır açılmaz son kayıtlı canlı veriyle göster, yeni veri gelince güncelle */
function withRatings(callback) {
  const cached = readCachedLiveData();
  if (cached) callback(cached);
  return cached;
}

/* ==========================================================================
   MİSAFİR HARİTASI (index + stay) — guest-map.js → renderGuestMap
   Asıl liste "Hancı · Google puanları" e-tablosunun "Misafir ülkeleri" sekmesinde;
   Apps Script canlı veriye `_guests: [['US', 66], …]` olarak ekler (sıra = tablodaki sıra, sonuncusu "son eklenen").
   Tablo okunamazsa aşağıdaki yedek liste (16.10.2026) gösterilir.
   ========================================================================== */
const GUEST_COUNTRIES = [["US",66],["CA",14],["CH",12],["MA",5],["ZA",4],["TR",4],["AR",3],["KZ",4],["GB",8],["GE",2],["CY",2],["SA",3],["AE",2],["LB",2],["VN",1],["PL",2],["NC",1],["JO",1],["CZ",2],["JP",1],["PK",1],["KG",1],["MY",1],["ES",10],["MK",1],["SI",1],["MN",1],["FR",4],["ME",1],["CN",4],["PT",2],["LV",1],["AT",2],["HR",1],["BY",1],["IT",2],["EE",2],["NO",1],["QA",1],["MT",1],["RU",4],["NL",2],["DE",3],["SG",1],["LT",1],["UZ",1],["RO",1],["AM",1],["UA",1],["KR",1],["IN",1]];
function guestCountriesFrom(liveData) {
  const g = liveData && liveData._guests;
  return Array.isArray(g) && g.length ? g : GUEST_COUNTRIES;
}
/* son kayıtlı canlı veriyle hemen çiz; yeni veri farklıysa yeniden çiz */
function mountGuestMap(el, lang, livePromise) {
  if (!el || typeof renderGuestMap !== 'function') return;
  let shown = JSON.stringify(guestCountriesFrom(readCachedLiveData()));
  renderGuestMap(el, lang, JSON.parse(shown));
  if (livePromise) livePromise.then(d => {
    const next = JSON.stringify(guestCountriesFrom(d));
    if (next !== shown) { shown = next; renderGuestMap(el, lang, JSON.parse(next)); }
  }).catch(() => {});
}

/* daire listesindeki yorum özeti metinleri */
const REVIEW_SUMMARY_TEXT = {
  en: { basedOn: "Based on {n} reviews", onGoogle: "on Google", fromGuests: "from our guests", reviewsWord: "reviews", byApartment: "Rating by apartment", leaveReview: "✍️ Leave a review", seeApartment: "See reviews" },
  tr: { basedOn: "{n} değerlendirmeye göre", onGoogle: "Google'da", fromGuests: "misafirlerimizden", reviewsWord: "yorum", byApartment: "Daire bazında puan", leaveReview: "✍️ Yorum bırakın", seeApartment: "Yorumları gör" },
  ru: { basedOn: "На основе {n} отзывов", onGoogle: "в Google", fromGuests: "от наших гостей", reviewsWord: "отзывов", byApartment: "Рейтинг по апартаментам", leaveReview: "✍️ Оставить отзыв", seeApartment: "Отзывы" },
  ar: { basedOn: "بناءً على {n} تقييم", onGoogle: "على Google", fromGuests: "من ضيوفنا", reviewsWord: "تقييم", byApartment: "التقييم حسب الشقة", leaveReview: "✍️ اكتب تقييمك", seeApartment: "عرض التقييمات" }
};
function getReviewSummaryText(lang) { return REVIEW_SUMMARY_TEXT[lang] || REVIEW_SUMMARY_TEXT.en; }
