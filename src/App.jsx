import { useState } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import Adabiyotlar from "./pages/adabiyotlar/Adabiyotlar";
import Maqolalar from "./pages/maqolalar/Maqolalar";
import Dissertatsiyalar from "./pages/dissertatsiyalar/Dissertatsiyalar";
import Monografiyalar from "./pages/monografiyalar/Monografiyalar";
import Muassasalar from "./pages/muassasalar/Muassasalar";
import Mualliflar from "./pages/mualliflar/Mualliflar";
import Jurnallar from "./pages/jurnallar/Jurnallar";
import Detail from "./pages/detail/Detail";
import ChopEtish from "./pages/chopEtish/ChopEtish";

const CATEGORY_THEMES = {
  adabiyotlar: { from: "#F59E0B", to: "#EA580C", badge: "KITOB" },
  maqolalar: { from: "#F43F5E", to: "#BE123C", badge: "MAQOLA" },
  dissertatsiyalar: { from: "#6366F1", to: "#3730A3", badge: "DISSERTATSIYA" },
  monografiyalar: { from: "#10B981", to: "#047857", badge: "MONOGRAFIYA" },
  muassasalar: { from: "#0EA5E9", to: "#1D4ED8", badge: "MUASSASA" },
  mualliflar: { from: "#A855F7", to: "#6D28D9", badge: "MUALLIF" },
  jurnallar: { from: "#F97316", to: "#C2410C", badge: "JURNAL" },
};

const escapeXml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const createItemImage = (item, categoryKey = "adabiyotlar") => {
  const theme = CATEGORY_THEMES[categoryKey] || CATEGORY_THEMES.adabiyotlar;
  const rawTitle = item.title || "Library";
  const shortTitle =
    rawTitle.length > 34 ? `${rawTitle.slice(0, 31)}...` : rawTitle;
  const shortSubtitle = item.subtitle
    ? item.subtitle.length > 32
      ? `${item.subtitle.slice(0, 29)}...`
      : item.subtitle
    : "";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${theme.from}" />
        <stop offset="100%" stop-color="${theme.to}" />
      </linearGradient>
    </defs>
    <rect width="600" height="360" rx="24" fill="url(#bg)" />
    <circle cx="515" cy="70" r="85" fill="rgba(255,255,255,0.12)" />
    <circle cx="95" cy="310" r="110" fill="rgba(255,255,255,0.08)" />
    <rect x="36" y="34" width="150" height="32" rx="16" fill="rgba(255,255,255,0.22)" />
    <text x="111" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="1">${escapeXml(
      item.categoryLabel || theme.badge
    )}</text>
    <g transform="translate(470, 215)" opacity="0.22" fill="#FFFFFF">
      <rect x="0" y="0" width="76" height="96" rx="10" />
      <rect x="12" y="16" width="52" height="8" rx="4" fill="${theme.to}" />
      <rect x="12" y="34" width="38" height="8" rx="4" fill="${theme.to}" />
    </g>
    <text x="36" y="175" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="28" font-weight="700">${escapeXml(
      shortTitle
    )}</text>
    <text x="36" y="215" fill="rgba(255,255,255,0.9)" font-family="Arial, sans-serif" font-size="18" font-weight="500">${escapeXml(
      shortSubtitle
    )}</text>
    <text x="36" y="318" fill="rgba(255,255,255,0.85)" font-family="Arial, sans-serif" font-size="14" font-weight="600">${escapeXml(
      item.year || ""
    )}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const RAW_CATEGORY_DATA = {
  adabiyotlar: [
    { id: "ad-1", title: "Umumiy psixologiya", subtitle: "A.V. Petrovskiy", categoryLabel: "Darslik", year: "2023", writtenYear: "1986-yil (2023-yil nashri)", publisher: "O'qituvchi nashriyoti", language: "O'zbek tili", ratingRank: "1-o'rin", meta: "412 bet • O'zbek tili", description: "Psixologiya fanining asosiy nazariy tushunchalari, shaxs va faoliyat psixologiyasi haqida darslik." },
    { id: "ad-2", title: "O'tkan kunlar", subtitle: "Abdulla Qodiriy", categoryLabel: "Badiiy adabiyot", year: "1926", writtenYear: "1925–1926-yillar", publisher: "Sharq nashriyoti", language: "O'zbek tili", ratingRank: "2-o'rin", meta: "380 bet • O'zbek tili", description: "O'zbek romanchiligining ilk va eng mashhur namunalaridan biri." },
    { id: "ad-3", title: "Atom odatlar", subtitle: "James Clear", categoryLabel: "Shaxsiy rivojlanish", year: "2018", writtenYear: "2018-yil", publisher: "Asaxiy Books", language: "O'zbek tili (tarjima)", ratingRank: "3-o'rin", meta: "320 bet • O'zbek tili", description: "Kichik odatlar orqali katta natijalarga erishish metodikasi." },
    { id: "ad-4", title: "Dunyoning ishlari", subtitle: "O'tkir Hoshimov", categoryLabel: "Badiiy adabiyot", year: "1982", writtenYear: "1982-yil", publisher: "Yangi asr avlodi", language: "O'zbek tili", ratingRank: "4-o'rin", meta: "256 bet • O'zbek tili", description: "Ona mehri, insoniy qadriyatlar va hayotiy hikoyalar to'plami." },
    { id: "ad-5", title: "Sariq devni minib", subtitle: "Xudoyberdi To'xtaboyev", categoryLabel: "Badiiy adabiyot", year: "1968", writtenYear: "1968-yil", publisher: "Yosh gvardiya nashriyoti", language: "O'zbek tili", ratingRank: "5-o'rin", meta: "290 bet • O'zbek tili", description: "Bolalar va o'smirlar uchun sarguzasht roman." },
    { id: "ad-6", title: "Ikki eshik orasi", subtitle: "O'tkir Hoshimov", categoryLabel: "Badiiy adabiyot", year: "1986", writtenYear: "1986-yil", publisher: "G'afur G'ulom nashriyoti", language: "O'zbek tili", ratingRank: "6-o'rin", meta: "520 bet • O'zbek tili", description: "Urush va tinchlik davridagi insonlar taqdirini yorituvchi roman." },
    { id: "ad-7", title: "Shaytanat", subtitle: "Tohir Malik", categoryLabel: "Detektiv", year: "1994", writtenYear: "1992–1994-yillar", publisher: "Sharq nashriyoti", language: "O'zbek tili", ratingRank: "7-o'rin", meta: "640 bet • O'zbek tili", description: "Detektiv va ijtimoiy-falsafiy ruhdagi mashhur asar." },
    { id: "ad-8", title: "Algoritmlar va ma'lumotlar tuzilmasi", subtitle: "T.H. Cormen", categoryLabel: "Darslik", year: "2022", writtenYear: "2009-yil (4-nashr 2022)", publisher: "MIT Press / TATU", language: "Ingliz / O'zbek", ratingRank: "8-o'rin", meta: "780 bet • Ingliz / O'zbek", description: "Dasturlash va kompyuter fanlari uchun fundamental qo'llanma." },
    { id: "ad-9", title: "Ufq", subtitle: "Said Ahmad", categoryLabel: "Badiiy adabiyot", year: "1974", writtenYear: "1964–1974-yillar", publisher: "O'zbekiston nashriyoti", language: "O'zbek tili", ratingRank: "9-o'rin", meta: "610 bet • O'zbek tili", description: "Ikkinchi jahon urushi va urushdan keyingi davr voqealariga bag'ishlangan trilogiya." },
    { id: "ad-10", title: "Boy ota, kambag'al ota", subtitle: "Robert Kiyosaki", categoryLabel: "Moliya", year: "1997", writtenYear: "1997-yil", publisher: "Factor Books", language: "O'zbek tili (tarjima)", ratingRank: "10-o'rin", meta: "336 bet • O'zbek tili", description: "Moliyaviy savodxonlik va investitsiya asoslari haqida kitob." },
    { id: "ad-11", title: "Mehrobdan chayon", subtitle: "Abdulla Qodiriy", categoryLabel: "Badiiy adabiyot", year: "1929", writtenYear: "1928–1929-yillar", publisher: "Yangi asr avlodi", language: "O'zbek tili", ratingRank: "3-o'rin", meta: "340 bet • O'zbek tili", description: "Anvar va Ra'no muhabbati hamda saroy muhitini yorituvchi klassik roman." },
    { id: "ad-12", title: "Yulduzli tunlar", subtitle: "Pirimqul Qodirov", categoryLabel: "Tarixiy roman", year: "1978", writtenYear: "1978-yil", publisher: "Sharq nashriyoti", language: "O'zbek tili", ratingRank: "4-o'rin", meta: "560 bet • O'zbek tili", description: "Zahiriddin Muhammad Bobur hayoti va faoliyatiga bag'ishlangan tarixiy roman." },
    { id: "ad-13", title: "Kecha va kunduz", subtitle: "Cho'lpon", categoryLabel: "Badiiy adabiyot", year: "1936", writtenYear: "1934–1936-yillar", publisher: "Ilm-Ziyo-Zakovat", language: "O'zbek tili", ratingRank: "6-o'rin", meta: "310 bet • O'zbek tili", description: "XX asr boshlaridagi ijtimoiy hayot va ma'rifatparvarlik g'oyalari aks etgan asar." },
    { id: "ad-14", title: "Alkimyogar", subtitle: "Paulo Coelho", categoryLabel: "Falsafiy roman", year: "1988", writtenYear: "1988-yil", publisher: "Ziyo nashr", language: "O'zbek tili (tarjima)", ratingRank: "7-o'rin", meta: "210 bet • O'zbek tili", description: "O'z taqdiri va orzulari ortidan yo'lga chiqqan cho'pon yigit haqidagi falsafiy qissa." },
    { id: "ad-15", title: "1984", subtitle: "George Orwell", categoryLabel: "Jahon adabiyoti", year: "1949", writtenYear: "1948–1949-yillar", publisher: "Nihol nashriyoti", language: "O'zbek tili (tarjima)", ratingRank: "8-o'rin", meta: "328 bet • O'zbek tili", description: "Totalitar jamiyat va inson erkinligi haqidagi mashhur antiutopik roman." },
    { id: "ad-16", title: "Jinoyat va jazo", subtitle: "Fyodor Dostoyevskiy", categoryLabel: "Jahon adabiyoti", year: "1866", writtenYear: "1866-yil", publisher: "G'afur G'ulom nashriyoti", language: "O'zbek tili (tarjima)", ratingRank: "9-o'rin", meta: "672 bet • O'zbek tili", description: "Inson vijdoni, axloq va ruhiy iztiroblar chuqur tahlil qilingan psixologik roman." },
    { id: "ad-17", title: "Tafakkur gulshani", subtitle: "Turli mualliflar", categoryLabel: "Falsafa", year: "2020", writtenYear: "2020-yil", publisher: "Ma'naviyat nashriyoti", language: "O'zbek tili", ratingRank: "10-o'rin", meta: "280 bet • O'zbek tili", description: "Sharq va G'arb mutafakkirlarining hikmatli so'zlari hamda falsafiy qarashlari." },
    { id: "ad-18", title: "Oliy matematika asoslari", subtitle: "Sh.A. Alimov", categoryLabel: "O'quv qo'llanma", year: "2024", writtenYear: "2024-yil", publisher: "O'zMU nashriyoti", language: "O'zbek tili", meta: "510 bet • O'zbek tili", description: "Matematik analiz, chiziqli algebra va differensial tenglamalar bo'yicha qo'llanma." },
    { id: "ad-19", title: "Makroiqtisodiyot", subtitle: "N. Gregory Mankiw", categoryLabel: "Darslik", year: "2021", writtenYear: "2021-yil", publisher: "TDIU nashriyoti", language: "O'zbek / Ingliz tili", meta: "600 bet • O'zbek tili", description: "Zamonaviy makroiqtisodiy jarayonlar va iqtisodiy siyosat tahlili." },
    { id: "ad-20", title: "Boburnoma", subtitle: "Zahiriddin Muhammad Bobur", categoryLabel: "Tarixiy asar", year: "1530", writtenYear: "1526–1530-yillar", publisher: "Sharq nashriyoti", language: "O'zbek (chig'atoy) tili", meta: "480 bet • O'zbek tili", description: "Buyuk davlat arbobi va shoir Zahiriddin Muhammad Boburning memuar asari." },
    { id: "ad-21", title: "Diskret matematika", subtitle: "R. Johnsonbaugh", categoryLabel: "Darslik", year: "2022", writtenYear: "2022-yil", publisher: "TATU nashriyoti", language: "O'zbek / Ingliz tili", meta: "430 bet • O'zbek tili", description: "Mantiq, to'plamlar nazariyasi va graflar bo'yicha o'quv qo'llanma." },
    { id: "ad-22", title: "Kvant fizikasi asoslari", subtitle: "M. Karimov", categoryLabel: "O'quv qo'llanma", year: "2023", writtenYear: "2023-yil", publisher: "Fan nashriyoti", language: "O'zbek tili", meta: "350 bet • O'zbek tili", description: "Atom va subatom zarralar fizikasiga kirish." },
    { id: "ad-23", title: "Ekologiya va atrof-muhit muhofazasi", subtitle: "S. Tursunova", categoryLabel: "Qo'llanma", year: "2024", writtenYear: "2024-yil", publisher: "O'zbekiston Milliy ensiklopediyasi", language: "O'zbek tili", meta: "290 bet • O'zbek tili", description: "Barqaror rivojlanish va tabiiy resurslarni asrash asoslari." },
  ],
  maqolalar: [
    { id: "mq-1", title: "Sun'iy intellektning ta'lim tizimidagi o'rni", subtitle: "D. Karimova", categoryLabel: "Ilmiy maqola", year: "2025", meta: "Axborot texnologiyalari jurnali", description: "Raqamli ta'lim platformalarida neyron tarmoqlardan foydalanish samaradorligi tahlili." },
    { id: "mq-2", title: "Yashil iqtisodiyotga o'tishning huquqiy asoslari", subtitle: "B. Tursunov", categoryLabel: "Tahliliy maqola", year: "2024", meta: "Iqtisodiyot va innovatsiya", description: "O'zbekistonda qayta tiklanuvchi energiya manbalarini rivojlantirish istiqbollari." },
    { id: "mq-3", title: "O'zbek tilining raqamli korpusini yaratish muammolari", subtitle: "M. Abdullayev", categoryLabel: "Ilmiy maqola", year: "2025", meta: "Filologiya masalalari", description: "NLP tizimlari uchun o'zbek tili matnlarini teglash va tizimlashtirish usullari." },
    { id: "mq-4", title: "Kiberxavfsizlikda zamonaviy shifrlash standartlari", subtitle: "S. Raximov", categoryLabel: "Ilmiy maqola", year: "2024", meta: "Kiberxavfsizlik xabarnomasi", description: "Post-kvant kriptografiya algoritmlarining amaliy qo'llanilishi." },
  ],
  dissertatsiyalar: [
    { id: "ds-1", title: "Oliy ta'lim muassasalarida elektron kutubxona tizimlarini optimallashtirish", subtitle: "N. Xolmatov (PhD)", categoryLabel: "PhD Dissertatsiya", year: "2024", meta: "05.01.02 • TATU", description: "Elektron axborot-resurs markazlarida qidiruv va tavsiya algoritmlarini takomillashtirish." },
    { id: "ds-2", title: "Qishloq xo'jaligida suv resurslaridan oqilona foydalanishning iqtisodiy mexanizmlari", subtitle: "O. Jo'rayev (DSc)", categoryLabel: "DSc Dissertatsiya", year: "2023", meta: "08.00.04 • TDIU", description: "Suv tejovchi texnologiyalarni joriy etishning makroiqtisodiy samaradorligi." },
    { id: "ds-3", title: "Zamonaviy o'zbek she'riyatida badiiy obrazlar tizimi", subtitle: "Z. Qosimova (PhD)", categoryLabel: "PhD Dissertatsiya", year: "2025", meta: "10.00.02 • O'zMU", description: "XXI asr o'zbek she'riyatidagi poetik yangilanishlar va metaforik uslub." },
  ],
  monografiyalar: [
    { id: "mn-1", title: "Raqamli transformatsiya va ta'lim innovatsiyalari", subtitle: "Prof. R. Alimov", categoryLabel: "Monografiya", year: "2024", meta: "Fan nashriyoti • 240 bet", description: "Ta'lim jarayonini raqamlashtirishning metodologik asoslari va xalqaro tajriba." },
    { id: "mn-2", title: "Markaziy Osiyo me'morchiligi tarixi", subtitle: "Acad. E. Rtveladze", categoryLabel: "Monografiya", year: "2022", meta: "Akademnashr • 360 bet", description: "Qadimgi va o'rta asrlar me'moriy yodgorliklari bo'yicha fundamental tadqiqot." },
    { id: "mn-3", title: "Bioinformatika va genetik ma'lumotlar tahlili", subtitle: "Dr. U. Soliyev", categoryLabel: "Monografiya", year: "2025", meta: "Universitet nashriyoti • 295 bet", description: "Genom ketma-ketliklarini tahlil qilishda mashinaviy o'qitish usullari." },
  ],
  muassasalar: [
    { id: "ms-1", title: "Mirzo Ulug'bek nomidagi O'zbekiston Milliy universiteti", subtitle: "Toshkent shahri", categoryLabel: "Universitet", year: "1918", meta: "48 500+ resurs", description: "Tabiiy, aniq va ijtimoiy fanlar bo'yicha mamlakatning yetakchi oliy ta'lim muassasasi." },
    { id: "ms-2", title: "Muhammad al-Xorazmiy nomidagi TATU", subtitle: "Toshkent shahri", categoryLabel: "Universitet", year: "1955", meta: "32 100+ resurs", description: "Axborot-kommunikatsiya texnologiyalari va dasturiy injiniring bo'yicha tayanch OTM." },
    { id: "ms-3", title: "Toshkent davlat iqtisodiyot universiteti", subtitle: "Toshkent shahri", categoryLabel: "Universitet", year: "1931", meta: "29 800+ resurs", description: "Iqtisodiyot, moliya va biznes boshqaruvi yo'nalishidagi yirik universitet." },
    { id: "ms-4", title: "Samarqand davlat universiteti", subtitle: "Samarqand shahri", categoryLabel: "Universitet", year: "1927", meta: "36 400+ resurs", description: "Sharof Rashidov nomidagi qadimiy va nufuzli ilmiy-ta'lim markazi." },
  ],
  mualliflar: [
    { id: "ml-1", title: "Abdulla Qodiriy", subtitle: "Yozuvchi, o'zbek romanchiligi asoschisi", categoryLabel: "Adib", year: "1894–1938", meta: "18 ta asar", description: "'O'tkan kunlar' va 'Mehrobdan chayon' kabi klassik romanlar muallifi." },
    { id: "ml-2", title: "O'tkir Hoshimov", subtitle: "O'zbekiston xalq yozuvchisi", categoryLabel: "Adib", year: "1941–2013", meta: "34 ta asar", description: "'Dunyoning ishlari', 'Ikki eshik orasi' va 'Tushda kechgan umrlar' muallifi." },
    { id: "ml-3", title: "Prof. Shavkat Alimov", subtitle: "Fizika-matematika fanlari doktori", categoryLabel: "Olim", year: "Akademik", meta: "120+ ilmiy ish", description: "Matematik fizika va differensial tenglamalar sohasidagi taniqli olim." },
    { id: "ml-4", title: "Pirimqul Qodirov", subtitle: "O'zbekiston xalq yozuvchisi", categoryLabel: "Adib", year: "1928–2010", meta: "25 ta asar", description: "Tarixiy romanlar ustasi, 'Yulduzli tunlar' va 'Avlodlar dovoni' muallifi." },
  ],
  jurnallar: [
    { id: "jr-1", title: "O'zbekiston axborot texnologiyalari jurnali", subtitle: "TATU nashriyoti", categoryLabel: "Ilmiy jurnal", year: "ISSN 2181-1234", meta: "Yiliga 4 son", description: "Dasturiy injiniring, sun'iy intellekt va telekommunikatsiya bo'yicha maqolalar." },
    { id: "jr-2", title: "O'zbekiston tili va adabiyoti", subtitle: "O'zR FA nashriyoti", categoryLabel: "Ilmiy jurnal", year: "ISSN 2010-5678", meta: "Yiliga 6 son", description: "Tilshunoslik va adabiyotshunoslikka oid ilmiy tadqiqotlar jurnali." },
    { id: "jr-3", title: "Iqtisodiyot va innovatsion texnologiyalar", subtitle: "TDIU elektron jurnali", categoryLabel: "Elektron jurnal", year: "ISSN 2181-9491", meta: "Yiliga 6 son", description: "Zamonaviy iqtisodiyot, moliya va raqamli biznes tahlillari." },
    { id: "jr-4", title: "Tafakkur", subtitle: "Ijtimoiy-falsafiy jurnal", categoryLabel: "Adabiy-ilmiy", year: "ISSN 1998-4321", meta: "Yiliga 4 son", description: "Falsafa, tarix, madaniyat va ma'naviyat mavzularidagi nashr." },
  ],
};

const CATEGORY_DATA = Object.fromEntries(
  Object.entries(RAW_CATEGORY_DATA).map(([key, items]) => [
    key,
    items.map((item) => ({
      ...item,
      image: item.image || createItemImage(item, key),
    })),
  ])
);

const pickBooksByIds = (books, ids) =>
  ids.map((id) => books.find((book) => book.id === id)).filter(Boolean);

const WEEKLY_TOP_BOOKS = pickBooksByIds(CATEGORY_DATA.adabiyotlar, [
  "ad-1",
  "ad-2",
  "ad-3",
  "ad-4",
  "ad-5",
  "ad-6",
  "ad-7",
  "ad-8",
  "ad-9",
  "ad-10",
  "ad-11",
  "ad-12",
  "ad-13",
  "ad-14",
  "ad-15",
  "ad-16",
  "ad-17",
  "ad-18",
  "ad-19",
  "ad-20",
]);

const MONTHLY_TOP_BOOKS = pickBooksByIds(CATEGORY_DATA.adabiyotlar, [
  "ad-1",
  "ad-2",
  "ad-11",
  "ad-12",
  "ad-3",
  "ad-13",
  "ad-14",
  "ad-15",
  "ad-16",
  "ad-17",
  "ad-4",
  "ad-5",
  "ad-6",
  "ad-7",
  "ad-8",
  "ad-9",
  "ad-10",
  "ad-20",
  "ad-18",
  "ad-19",
]);

function AppContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryData, setCategoryData] = useState(CATEGORY_DATA);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [savedBooks, setSavedBooks] = useState(() => {
    try {
      const stored = localStorage.getItem("savedBooks");
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const navigate = useNavigate();

  const handleSearchChange = (value) => {
    setSearchQuery(value);
  };

  const handleSelectItem = (item) => {
    navigate(`/detail/${item.id}`);
  };

  const handleToggleSaveBook = (book) => {
    setSavedBooks((prev) => {
      const exists = prev.some((item) => item.id === book.id);
      const updated = exists
        ? prev.filter((item) => item.id !== book.id)
        : [...prev, book];

      try {
        localStorage.setItem("savedBooks", JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  const handlePublishResource = (formData) => {
    const categoryLabels = {
      adabiyotlar: "Adabiyot",
      maqolalar: "Ilmiy maqola",
      dissertatsiyalar: "Dissertatsiya",
      monografiyalar: "Monografiya",
    };

    const baseItem = {
      id: `pub-${Date.now()}`,
      title: formData.title.trim(),
      subtitle: formData.subtitle.trim(),
      categoryLabel: categoryLabels[formData.category] || "Resurs",
      year: formData.year || "2026",
      writtenYear: formData.year ? `${formData.year}-yil` : "2026-yil",
      publisher: formData.publisher.trim() || "Muallif nashri",
      language: formData.language || "O'zbek tili",
      meta: `${formData.year || "2026"} • ${formData.language || "O'zbek tili"}`,
      description:
        formData.description.trim() ||
        "Foydalanuvchi tomonidan chop etilgan yangi resurs.",
    };

    const newItem = {
      ...baseItem,
      image: createItemImage(baseItem, formData.category),
    };

    setCategoryData((prev) => ({
      ...prev,
      [formData.category]: [newItem, ...(prev[formData.category] || [])],
    }));
  };

  const allCategoryItems = Object.values(categoryData).flat();

  const getItemById = (id) =>
    allCategoryItems.find((item) => String(item.id) === String(id));

  const getItemRanks = (id) => {
    const weeklyIndex = WEEKLY_TOP_BOOKS.findIndex(
      (item) => String(item.id) === String(id)
    );
    const monthlyIndex = MONTHLY_TOP_BOOKS.findIndex(
      (item) => String(item.id) === String(id)
    );

    return {
      weeklyRank: weeklyIndex !== -1 ? weeklyIndex + 1 : null,
      monthlyRank: monthlyIndex !== -1 ? monthlyIndex + 1 : null,
    };
  };

  const filterItemsBySearch = (items) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return items;

    return items.filter((item) => {
      const titleMatch = item.title?.toLowerCase().includes(query);
      const subtitleMatch = item.subtitle?.toLowerCase().includes(query);
      const categoryMatch = item.categoryLabel?.toLowerCase().includes(query);
      const descriptionMatch = item.description?.toLowerCase().includes(query);
      return titleMatch || subtitleMatch || categoryMatch || descriptionMatch;
    });
  };

  const homeSearchResults = searchQuery.trim()
    ? filterItemsBySearch(allCategoryItems)
    : [];

  return (
    <>
      <Navbar
        onClick={() => {
          setContactSent(false);
          setIsContactOpen(true);
        }}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        savedBooks={savedBooks}
        onToggleSaveBook={handleToggleSaveBook}
        onSelectBook={handleSelectItem}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              weeklyTopBooks={WEEKLY_TOP_BOOKS}
              monthlyTopBooks={MONTHLY_TOP_BOOKS}
              searchQuery={searchQuery}
              searchResults={homeSearchResults}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
              onSelectBook={handleSelectItem}
            />
          }
        />
        <Route
          path="/adabiyotlar"
          element={
            <Adabiyotlar
              items={filterItemsBySearch(categoryData.adabiyotlar)}
              searchQuery={searchQuery}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/maqolalar"
          element={
            <Maqolalar
              items={filterItemsBySearch(categoryData.maqolalar)}
              searchQuery={searchQuery}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/dissertatsiyalar"
          element={
            <Dissertatsiyalar
              items={filterItemsBySearch(categoryData.dissertatsiyalar)}
              searchQuery={searchQuery}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/monografiyalar"
          element={
            <Monografiyalar
              items={filterItemsBySearch(categoryData.monografiyalar)}
              searchQuery={searchQuery}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/muassasalar"
          element={
            <Muassasalar
              items={filterItemsBySearch(categoryData.muassasalar)}
              searchQuery={searchQuery}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/mualliflar"
          element={
            <Mualliflar
              items={filterItemsBySearch(categoryData.mualliflar)}
              searchQuery={searchQuery}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/jurnallar"
          element={
            <Jurnallar
              items={filterItemsBySearch(categoryData.jurnallar)}
              searchQuery={searchQuery}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
              onSelectItem={handleSelectItem}
            />
          }
        />
        <Route
          path="/chop-etish"
          element={<ChopEtish onPublish={handlePublishResource} />}
        />
        <Route
          path="/detail/:id"
          element={
            <Detail
              getItemById={getItemById}
              getItemRanks={getItemRanks}
              savedBooks={savedBooks}
              onToggleSaveBook={handleToggleSaveBook}
            />
          }
        />
      </Routes>
      <Footer />

      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setIsContactOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-xl font-bold text-[#262A37FF]">
                Bog&apos;lanish
              </h3>
              <button
                type="button"
                onClick={() => setIsContactOpen(false)}
                className="cursor-pointer text-sm font-semibold text-gray-400 hover:text-gray-600"
              >
                Yopish
              </button>
            </div>

            <div className="mb-4 space-y-1.5 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
              <p>
                <span className="font-semibold text-[#262A37FF]">Telefon:</span>{" "}
                (+998 71) 123-45-67
              </p>
              <p>
                <span className="font-semibold text-[#262A37FF]">Email:</span>{" "}
                library@gmail.com
              </p>
              <p>
                <span className="font-semibold text-[#262A37FF]">Manzil:</span>{" "}
                Toshkent shahri, 2-Chimboy ko&apos;chasi, 96-uy
              </p>
            </div>

            {contactSent ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-700">
                Xabaringiz yuborildi! Tez orada javob beramiz.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Ismingiz"
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-[#12376e]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email manzilingiz"
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-[#12376e]"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Xabaringizni yozing..."
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-sm outline-none focus:border-[#12376e]"
                />
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-xl bg-[#12376e] py-2.5 text-sm font-semibold text-white transition hover:bg-[#00154c]"
                >
                  Yuborish
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

// https://uiverse.io/TCdesign-dev/silent-sheep-31
