// Facts only from veon/client.json and audit/site-text.txt (irbarkad.com/uk, Dec 2026).
export const WA_NUMBER = "34638326447";
export const WA_DISPLAY = "+34 638 326 447";
export const INSTAGRAM = "https://www.instagram.com/irbarkad/";
export const UNKNOWN = "уточнюйте";

export const wa = (text: string): string =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const MSG = {
  general: "Вітаю! Мене цікавить житло IR BARKAD.",
  invest: "Вітаю! Хочу обговорити інвестиційну співпрацю з IR BARKAD.",
  blanesNext: "Вітаю! Повідомте, будь ласка, про старт продажів нового проєкту в Бланесі.",
  project: (name: string, city: string) =>
    `Вітаю! Цікавить ${name} (${city}): наявність, ціни, планування.`,
  unit: (code: string) =>
    `Вітаю! Цікавить квартира ${code}. Надішліть, будь ласка, ціну та планування.`,
};

export const NAV = [
  { href: "#projects", label: "Проєкти" },
  { href: "#residences", label: "Квартири" },
  { href: "#progress", label: "Будівництво" },
  { href: "#company", label: "Про компанію" },
  { href: "#invest", label: "Інвесторам" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const OTHER_LANGS = ["CA", "ES", "EN", "RU", "FR", "DE"] as const;

export type Outdoor = "terrace" | "balcony";
export type ProjectKey = "ee" | "bg";
export interface Unit {
  code: string;
  project: ProjectKey;
  floor: number;
  beds: number;
  baths: number | null;
  outdoor: Outdoor;
  duplex?: boolean;
  outdoorArea?: string;
  totalArea?: string;
}

const ee = (code: string, beds: number, baths: number, outdoor: Outdoor): Unit => ({
  code,
  project: "ee",
  floor: Number(code.split("-")[1]),
  beds,
  baths,
  outdoor,
});

// /uk/habitatges — 24 available units of Edifici Extremadura (EE-floor-position).
export const EXTREMADURA_UNITS: Unit[] = [
  ee("EE-1-1", 3, 2, "terrace"), ee("EE-1-2", 3, 2, "terrace"), ee("EE-1-3", 2, 1, "terrace"), ee("EE-1-4", 1, 1, "balcony"),
  ee("EE-1-5", 2, 1, "terrace"), ee("EE-1-6", 3, 2, "terrace"), ee("EE-1-7", 2, 1, "balcony"), ee("EE-1-8", 3, 2, "balcony"),
  ee("EE-2-1", 3, 2, "balcony"), ee("EE-2-2", 3, 2, "balcony"), ee("EE-2-3", 2, 1, "balcony"), ee("EE-2-4", 1, 1, "balcony"),
  ee("EE-2-5", 2, 1, "balcony"), ee("EE-2-6", 3, 2, "balcony"), ee("EE-2-7", 2, 1, "balcony"), ee("EE-2-8", 3, 2, "balcony"),
  ee("EE-3-1", 3, 2, "balcony"), ee("EE-3-2", 3, 2, "balcony"), ee("EE-3-3", 2, 1, "balcony"), ee("EE-3-4", 1, 1, "balcony"),
  ee("EE-3-5", 2, 1, "balcony"), ee("EE-3-6", 3, 2, "balcony"), ee("EE-3-7", 2, 1, "balcony"), ee("EE-3-8", 3, 2, "balcony"),
].map((u) => (u.code === "EE-3-7" ? { ...u, outdoorArea: "12,19 m²", totalArea: "67,25 m²" } : u));

// /uk/habitatges — available units of Edifici Balmes & Guimerà.
export const BALMES_UNITS: Unit[] = [
  { code: "AG-1-3", project: "bg", floor: 1, beds: 3, baths: null, outdoor: "balcony" },
  { code: "AG-2-3", project: "bg", floor: 2, beds: 3, baths: null, outdoor: "balcony" },
  { code: "BA-0-1", project: "bg", floor: 0, beds: 3, baths: null, outdoor: "terrace" },
  { code: "BA-3-2", project: "bg", floor: 3, beds: 3, baths: 2, outdoor: "terrace", duplex: true },
];

export const bedsLabel = (n: number): string => (n === 1 ? "1 спальня" : `${n} спальні`);
export const bathsLabel = (n: number | null): string =>
  n === null ? `санвузли: ${UNKNOWN}` : n === 1 ? "1 санвузол" : `${n} санвузли`;
export const outdoorLabel = (o: Outdoor): string => (o === "terrace" ? "Тераса" : "Балкон");
export const floorLabel = (f: number): string => (f === 0 ? "Поверх 0" : `Поверх ${f}`);

// /uk/edifici-balmes — construction stages.
export const BALMES_STAGES = [
  { n: 1, name: "Фундамент", date: "05.2025", month: "травень 2025", status: "done" },
  { n: 2, name: "Каркас", date: "09.2025", month: "вересень 2025", status: "done" },
  { n: 3, name: "Фасад", date: "05.2026", month: "травень 2026", status: "done" },
  { n: 4, name: "Внутрішні роботи та інженерія", date: "07.2026", month: "липень 2026", status: "done" },
  { n: 5, name: "Оздоблення", date: "10.2026", month: "жовтень 2026", status: "active" },
  { n: 6, name: "Здача", date: "10.2026", month: "жовтень 2026", status: "next" },
] as const;

export const STATUS_LABEL = { done: "Завершено", active: "У роботі", next: "Попереду" } as const;

// /uk/about
export const COMPANY_NUMBERS = [
  { value: "36", label: "житлових одиниць" },
  { value: "5 449 m²", label: "загальна площа забудови" },
  { value: "3", label: "житлових будинки" },
  { value: "90%", label: "продано до здачі" },
] as const;

export const INVEST_STEPS = [
  { n: "01", name: "Пошук", text: "Знаходимо можливості для житлової забудови." },
  { n: "02", name: "Структура", text: "Оцінюємо, плануємо та структуруємо кожен проєкт." },
  { n: "03", name: "Будівництво", text: "Керуємо проєктуванням і будівництвом із точністю." },
  { n: "04", name: "Реалізація", text: "Виводимо готові оселі на ринок і реалізуємо цінність." },
] as const;

// /uk/contacte
export const NEXT_STEPS = [
  "Ми розглянемо ваш запит і відповімо протягом одного робочого дня.",
  "Ми скеруємо вас до потрібного фахівця залежно від вашого запиту.",
  "Щодо нерухомості ми надамо наявність, ціни та планування. Щодо інвестицій — обговоримо поточні та майбутні проєкти.",
] as const;

export const NOTE_FUTURE = "Розділ у розробці";
