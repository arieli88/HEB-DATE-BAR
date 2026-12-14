import { HDate, HebrewCalendar, GeoLocation, Zmanim, gematriya, months, flags } from '@hebcal/core';

// ===== CITIES =====
const CITIES = {
  TLV: { name: 'תל אביב',       lat: 32.0853, lng: 34.7818, tz: 'Asia/Jerusalem' },
  JLM: { name: 'ירושלים',        lat: 31.7683, lng: 35.2137, tz: 'Asia/Jerusalem' },
  HFA: { name: 'חיפה',           lat: 32.7940, lng: 34.9896, tz: 'Asia/Jerusalem' },
  PTQ: { name: 'פתח תקווה',      lat: 32.0841, lng: 34.8878, tz: 'Asia/Jerusalem' },
  BSH: { name: 'באר שבע',        lat: 31.2518, lng: 34.7913, tz: 'Asia/Jerusalem' },
  ELT: { name: 'אילת',           lat: 29.5577, lng: 34.9519, tz: 'Asia/Jerusalem' },
  ASH: { name: 'אשדוד',          lat: 31.8014, lng: 34.6435, tz: 'Asia/Jerusalem' },
  ASK: { name: 'אשקלון',         lat: 31.6688, lng: 34.5743, tz: 'Asia/Jerusalem' },
  NET: { name: 'נתניה',          lat: 32.3215, lng: 34.8532, tz: 'Asia/Jerusalem' },
  MOD: { name: 'מודיעין',        lat: 31.8969, lng: 35.0101, tz: 'Asia/Jerusalem' },
  HOL: { name: 'חולון',          lat: 32.0117, lng: 34.7748, tz: 'Asia/Jerusalem' },
  RMG: { name: 'רמת גן',        lat: 32.0833, lng: 34.8167, tz: 'Asia/Jerusalem' },
  BNB: { name: 'בני ברק',        lat: 32.0834, lng: 34.8333, tz: 'Asia/Jerusalem' },
  RHV: { name: 'רחובות',         lat: 31.8928, lng: 34.8113, tz: 'Asia/Jerusalem' },
  HRZ: { name: 'הרצליה',        lat: 32.1629, lng: 34.7915, tz: 'Asia/Jerusalem' },
  KSB: { name: 'כפר סבא',       lat: 32.1751, lng: 34.9077, tz: 'Asia/Jerusalem' },
  RAN: { name: 'רעננה',          lat: 32.1836, lng: 34.8711, tz: 'Asia/Jerusalem' },
  GVT: { name: 'גבעתיים',       lat: 32.0700, lng: 34.8107, tz: 'Asia/Jerusalem' },
  BYM: { name: 'בת ים',          lat: 32.0171, lng: 34.7513, tz: 'Asia/Jerusalem' },
  RAA: { name: 'ראשון לציון',    lat: 31.9730, lng: 34.7925, tz: 'Asia/Jerusalem' },
  TBR: { name: 'טבריה',          lat: 32.7922, lng: 35.5312, tz: 'Asia/Jerusalem' },
  SFD: { name: 'צפת',            lat: 32.9640, lng: 35.4983, tz: 'Asia/Jerusalem' },
  AKK: { name: 'עכו',            lat: 32.9272, lng: 35.0764, tz: 'Asia/Jerusalem' },
  KRM: { name: 'כרמיאל',        lat: 32.9196, lng: 35.2960, tz: 'Asia/Jerusalem' },
  AFK: { name: 'עפולה',          lat: 32.6093, lng: 35.2886, tz: 'Asia/Jerusalem' },
  LOD: { name: 'לוד',            lat: 31.9516, lng: 34.8882, tz: 'Asia/Jerusalem' },
  YRH: { name: 'ירוחם',         lat: 30.9876, lng: 34.9299, tz: 'Asia/Jerusalem' },
  ARD: { name: 'ערד',            lat: 31.2561, lng: 35.2124, tz: 'Asia/Jerusalem' },
  NYK: { name: 'ניו יורק',      lat: 40.7128, lng: -74.0060, tz: 'America/New_York' },
  LDN: { name: 'לונדון',        lat: 51.5074, lng: -0.1278, tz: 'Europe/London' },
  PRS: { name: 'פריז',           lat: 48.8566, lng: 2.3522,  tz: 'Europe/Paris' },
};

// ===== HAFTAROT =====
const HAFTAROT = {
  'בראשית': 'ישעיהו מ״ב, ה-כא',
  'נח': 'ישעיהו נ״ד, א – נ״ה, ה',
  'לך לך': 'ישעיהו מ׳, כז – מ״א, טז',
  'וירא': 'מלכים ב׳ ד׳, א-לז',
  'חיי שרה': 'מלכים א׳ א׳, א-לא',
  'תולדות': 'מלאכי א׳, א – ב׳, ז',
  'ויצא': 'הושע י״ב, יג – י״ד, י',
  'וישלח': 'עובדיה א׳, א-כא',
  'וישב': 'עמוס ב׳, ו – ג׳, ח',
  'מקץ': 'מלכים א׳ ג׳, טו – ד׳, א',
  'ויגש': 'יחזקאל ל״ז, טו-כח',
  'ויחי': 'מלכים א׳ ב׳, א-יב',
  'שמות': 'ישעיהו א׳, א – ב׳, ג',
  'וארא': 'יחזקאל כ״ח, כה – כ״ט, כא',
  'בא': 'ירמיהו מ״ו, יג-כח',
  'בשלח': 'שופטים ד׳, ד – ה׳, לא',
  'יתרו': 'ישעיהו ו׳, א – ז׳, ו',
  'משפטים': 'ירמיהו ל״ד, ח-כב',
  'תרומה': 'מלכים א׳ ה׳, כו – ו׳, יג',
  'תצוה': 'יחזקאל מ״ג, י-כז',
  'כי תשא': 'מלכים א׳ י״ח, א-לט',
  'ויקהל': 'מלכים א׳ ז׳, מ-נ',
  'פקודי': 'מלכים א׳ ז׳, נא – ח׳, כא',
  'ויקהל-פקודי': 'מלכים א׳ ז׳, נא – ח׳, כא',
  'ויקרא': 'ישעיהו מ״ג, כא – מ״ד, כג',
  'צו': 'ירמיהו ז׳, כא – ח׳, ג',
  'שמיני': 'שמואל ב׳ ו׳, א – ז׳, יז',
  'תזריע': 'מלכים ב׳ ד׳, מב – ה׳, יט',
  'מצורע': 'מלכים ב׳ ז׳, ג-כ',
  'תזריע-מצורע': 'מלכים ב׳ ז׳, ג-כ',
  'אחרי מות': 'יחזקאל כ״ב, א-טז',
  'קדושים': 'עמוס ט׳, ז-טו',
  'אחרי מות-קדושים': 'עמוס ט׳, ז-טו',
  'אמור': 'יחזקאל מ״ד, טו-לא',
  'בהר': 'ירמיהו ל״ב, ו-כז',
  'בחקתי': 'ירמיהו ט״ז, יט – י״ז, יד',
  'בהר-בחקתי': 'ירמיהו ט״ז, יט – י״ז, יד',
  'במדבר': 'הושע ב׳, א-כב',
  'נשא': 'שופטים י״ג, ב-כה',
  'בהעלותך': 'זכריה ב׳, יד – ד׳, ז',
  'שלח': 'יהושע ב׳, א-כד',
  'קרח': 'שמואל א׳ י״א, יד – י״ב, כב',
  'חקת': 'שופטים י״א, א-לג',
  'בלק': 'מיכה ה׳, ו – ו׳, ח',
  'חקת-בלק': 'מיכה ה׳, ו – ו׳, ח',
  'פינחס': 'מלכים א׳ י״ח, מו – י״ט, כא',
  'מטות': 'ירמיהו א׳, א – ב׳, ג',
  'מסעי': 'ירמיהו ב׳, ד-כח',
  'מטות-מסעי': 'ירמיהו ב׳, ד-כח',
  'דברים': 'ישעיהו א׳, א-כז',
  'ואתחנן': 'ישעיהו מ׳, א-כו',
  'עקב': 'ישעיהו מ״ט, יד – נ״א, ג',
  'ראה': 'ישעיהו נ״ד, יא – נ״ה, ה',
  'שופטים': 'ישעיהו נ״א, יב – נ״ב, יב',
  'כי תצא': 'ישעיהו נ״ד, א-י',
  'כי תבוא': 'ישעיהו ס׳, א-כב',
  'נצבים': 'ישעיהו ס״א, י – ס״ג, ט',
  'וילך': 'ישעיהו נ״ה, ו – נ״ו, ח',
  'נצבים-וילך': 'ישעיהו ס״א, י – ס״ג, ט',
  'האזינו': 'שמואל ב׳ כ״ב, א-נא',
  'וזאת הברכה': 'יהושע א׳, א-יח',
};

// ===== FORMATTING =====

const DAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const DAY_LETTERS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];

function stripNikud(s) {
  return s.replace(/[֑-ֽֿ-ׇ]/g, '');
}

function pad2(n) { return String(n).padStart(2, '0'); }

function fmtTime(d, tz) {
  if (!d || isNaN(d.getTime())) return null;
  if (tz) {
    const p = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, hour12: false, hour: '2-digit', minute: '2-digit',
    }).formatToParts(d);
    return `${p.find(x => x.type === 'hour').value}:${p.find(x => x.type === 'minute').value}`;
  }
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function dateToMinutesInTz(d, tz) {
  if (!d || isNaN(d.getTime())) return null;
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hour12: false, hour: '2-digit', minute: '2-digit',
  }).formatToParts(d);
  return parseInt(p.find(x => x.type === 'hour').value) * 60 +
         parseInt(p.find(x => x.type === 'minute').value);
}

function getDateInTz(date, tz) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(date);
  const g = (t) => parseInt(parts.find(p => p.type === t).value);
  return { year: g('year'), month: g('month'), day: g('day'), hours: g('hour'), minutes: g('minute') };
}

function detectCityFromBrowser() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const match = Object.entries(CITIES).find(([, c]) => c.tz === tz);
    return match ? match[0] : null;
  } catch { return null; }
}

function getOmerDay(hd) {
  try {
    const nisan16 = new HDate(16, months.NISAN, hd.getFullYear());
    const diff = hd.abs() - nisan16.abs();
    if (diff >= 0 && diff < 49) return diff + 1;
  } catch {}
  return null;
}

function formatHoliday(str, compact) {
  str = str.replace(/ראש השנה (\d{4})/, (_, yr) => `ראש השנה ${gematriya(parseInt(yr))}`);
  str = str.replace(/חנוכה: ([א-ת]׳) נר(?:ות)?/, (_, n) => compact ? `🕎🕯️${n}` : `חנוכה: נר ${n}`);
  if (compact) str = str.replace(/חנוכה: יום ([א-ת]׳)/, (_, n) => `🕎${n}`);
  return str;
}

const SKIP_DESCS = new Set([
  'Leil Selichot', 'Shabbat Shuva', 'Shabbat Shirah', 'Shabbat Shekalim',
  'Shabbat Zachor', 'Shabbat Parah', 'Shabbat HaChodesh', 'Shabbat HaGadol',
  'Shabbat Chazon', 'Shabbat Nachamu', 'Shabbat Mevarchim',
  'Chag HaBanot', 'Rosh Hashana LaBehemot',
]);

function holidayScore(ev) {
  const f = ev.getFlags();
  if (f & flags.CHAG) return 100;
  if (f & flags.MAJOR_FAST) return 90;
  if (f & flags.CHOL_HAMOED) return 80;
  if (f & flags.CHANUKAH_CANDLES) return 70;
  if ((f & flags.EREV) && !(f & flags.MINOR_HOLIDAY)) return 65;
  if (f & flags.MINOR_FAST) return 60;
  if (f & flags.EREV) return 55;
  if (f & flags.ROSH_CHODESH) return 50;
  if (f & flags.MODERN_HOLIDAY) return 40;
  if (f & flags.MINOR_HOLIDAY) return 30;
  return 10;
}

// ===== CORE LOGIC =====

function getInfo(opts = {}) {
  const cityCode = (opts.city || detectCityFromBrowser() || 'TLV').toUpperCase();
  const city = CITIES[cityCode] || CITIES.TLV;
  const isIL = city.tz === 'Asia/Jerusalem';

  // Use opts.date or browser's current time, converted to the city's timezone
  const baseDate = opts.date || new Date();
  const local = getDateInTz(baseDate, city.tz);
  const localDate = new Date(local.year, local.month - 1, local.day, 12, 0, 0);

  // Zmanim
  const geo = new GeoLocation(city.name, city.lat, city.lng, 0, city.tz);
  const zman = new Zmanim(geo, localDate, false);
  const sunsetDate = zman.sunset();
  const sunsetStr = fmtTime(sunsetDate, city.tz);
  const sunsetMinutes = dateToMinutesInTz(sunsetDate, city.tz);
  const currentMinutes = local.hours * 60 + local.minutes;
  const afterSunset = sunsetMinutes != null && currentMinutes >= sunsetMinutes;

  // Hebrew date (adjusted for sunset)
  const hd = new HDate(localDate);
  const hebrewDate = afterSunset ? hd.next() : hd;

  // Gregorian display date
  const gregDate = `${pad2(local.day)}.${pad2(local.month)}.${local.year}`;

  // Day of week in city's timezone
  const dow = new Date(local.year, local.month - 1, local.day).getDay();

  // Shabbat / Motzei Shabbat detection
  const havdalahMin = opts.havdalahMinutes ?? 42;
  const candleLightingMin = opts.candleLightingMinutes ?? (isIL ? 20 : 18);
  let isShabbat = false;
  let isMotzeiShabbat = false;
  let isErevShabbat = false;
  let candleLightingStr = null;
  let havdalahStr = null;

  if (dow === 5 && !afterSunset) {
    isErevShabbat = true;
    if (sunsetMinutes != null) {
      const clMin = sunsetMinutes - candleLightingMin;
      candleLightingStr = `${Math.floor(clMin / 60)}:${pad2(Math.floor(clMin % 60))}`;
    }
  } else if (dow === 5 && afterSunset) {
    isShabbat = true;
  } else if (dow === 6 && !afterSunset) {
    isShabbat = true;
  } else if (dow === 6 && afterSunset) {
    const havMin = sunsetMinutes + havdalahMin;
    if (currentMinutes < havMin) {
      isShabbat = true;
    } else {
      isMotzeiShabbat = true;
      havdalahStr = `${Math.floor(havMin / 60)}:${pad2(Math.floor(havMin % 60))}`;
    }
  }

  // Parsha (of the current or upcoming Shabbat; after motzei shabbat → next week)
  let parsha = null;
  const shabbatDate = new Date(localDate);
  if (dow === 6 && afterSunset) {
    shabbatDate.setDate(shabbatDate.getDate() + 7);
  } else if (dow !== 6) {
    shabbatDate.setDate(shabbatDate.getDate() + (6 - dow));
  }
  const parshaEvents = HebrewCalendar.calendar({
    start: shabbatDate, end: shabbatDate,
    sedrot: true, il: isIL, noHolidays: true,
  });
  for (const ev of parshaEvents) {
    if (ev.getDesc().startsWith('Parashat ')) {
      const locale = opts.nikud ? 'he' : 'he-x-NoNikud';
      parsha = ev.render(locale).replace(/^פָּרָשַׁת\s+|^פרשת\s+/, '');
      break;
    }
  }

  // Haftara lookup from parsha name
  const haftara = parsha ? (HAFTAROT[parsha] || null) : null;

  // Holiday — after sunset use the next Gregorian day (which hebcal maps to the new Hebrew date)
  let holiday = null;
  let holidayCompact = null;
  if (opts.showHoliday !== false) {
    const holidayDate = new Date(local.year, local.month - 1, local.day + (afterSunset ? 1 : 0), 12, 0, 0);
    const hEvents = HebrewCalendar.calendar({
      start: holidayDate, end: holidayDate, il: isIL,
    });
    const locale = opts.nikud ? 'he' : 'he-x-NoNikud';
    let best = null;
    let bestScore = -1;
    let roshChodesh = null;
    for (const ev of hEvents) {
      const d = ev.getDesc();
      if (d.startsWith('Parashat ') || d.startsWith('Candle') || d.startsWith('Havdalah')) continue;
      if (SKIP_DESCS.has(d)) continue;
      if (ev.getFlags() & flags.ROSH_CHODESH) { roshChodesh = ev; }
      const s = holidayScore(ev);
      if (s > bestScore) { best = ev; bestScore = s; }
    }
    if (best) {
      holiday = formatHoliday(best.render(locale), false);
      holidayCompact = formatHoliday(best.render(locale), true);
      if (roshChodesh && best !== roshChodesh) {
        const rc = roshChodesh.render(locale);
        holiday += ` | ${rc}`;
        holidayCompact += ` | ${rc}`;
      }
    }
  }

  // Omer
  let omer = null;
  if (opts.showOmer) {
    omer = getOmerDay(hebrewDate);
  }

  // Hebrew date string
  let hebDateStr = hebrewDate.renderGematriya();
  if (!opts.nikud) hebDateStr = stripNikud(hebDateStr);

  // "Aor Le" prefix at night
  const useOrL = (opts.orLPrefix !== false) && afterSunset;
  const hebDateDisplay = useOrL ? `אור ל${hebDateStr}` : hebDateStr;

  // Day label
  const compact = opts.compact ?? false;
  let dayLabel;
  if (isMotzeiShabbat) {
    dayLabel = compact ? 'מוצ״ש' : 'מוצאי שבת';
  } else if (isShabbat) {
    dayLabel = compact ? 'שבת' : 'יום שבת';
  } else if (isErevShabbat) {
    dayLabel = compact ? 'ע״ש' : 'ערב שבת';
  } else {
    dayLabel = compact ? `יום ${DAY_LETTERS[dow]}` : `יום ${DAY_NAMES[dow]}`;
  }

  // Assembled lines
  const sep = opts.separator || ' | ';
  const parts = [dayLabel, hebDateDisplay];
  if (opts.showGregorian !== false) parts.push(gregDate);
  if (opts.showParsha !== false && parsha) {
    parts.push(compact ? parsha : `פרשת: ${parsha}`);
  }
  if (opts.showAftara && haftara) {
    parts.push(`הפטרה: ${haftara}`);
  }
  if (compact && holidayCompact) parts.push(holidayCompact);
  else if (holiday) parts.push(holiday);

  const formatted = parts.join(sep);

  // Compact variant (always built for convenience)
  const cParts = [
    isMotzeiShabbat ? 'מוצ״ש' : isShabbat ? 'שבת' : isErevShabbat ? 'ע״ש' : `יום ${DAY_LETTERS[dow]}`,
    useOrL ? `אור ל${stripNikud(hebrewDate.renderGematriya())}` : stripNikud(hebrewDate.renderGematriya()),
    gregDate,
  ];
  if (parsha) cParts.push(stripNikud(parsha));
  if (holidayCompact) cParts.push(stripNikud(holidayCompact));
  else if (holiday) cParts.push(stripNikud(holiday));
  const formattedCompact = cParts.join(sep);

  return {
    formatted,
    formattedCompact,
    dayLabel,
    hebrewDate: hebDateStr,
    hebrewDateDisplay: hebDateDisplay,
    gregorianDate: gregDate,
    parsha,
    haftara,
    holiday,
    holidayCompact: holidayCompact || holiday,
    omer,
    isShabbat,
    isMotzeiShabbat,
    isErevShabbat,
    isNight: afterSunset,
    sunset: sunsetStr,
    candleLighting: candleLightingStr,
    havdalah: havdalahStr,
    city: { code: cityCode, name: city.name },
  };
}

// ===== RENDERING =====

function render(target, opts = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return null;

  function update() {
    const info = getInfo(opts);
    el.textContent = info.formatted;
    el.setAttribute('dir', 'rtl');
    if (opts.className) el.className = opts.className;
    return info;
  }

  update();
  const timer = setInterval(update, opts.refreshInterval || 60000);

  return {
    update,
    destroy() { clearInterval(timer); },
    getInfo() { return getInfo(opts); },
  };
}

// ===== AUTO-INIT =====

function autoInit() {
  if (typeof document === 'undefined') return;
  const script = document.currentScript;
  if (!script) return;

  const target = script.getAttribute('data-target');
  if (!target) return;

  const bool = (attr, def) => {
    const v = script.getAttribute(attr);
    return v == null ? def : v === 'true';
  };

  const opts = {
    city:                  script.getAttribute('data-city') || scriptCityFromUrl(script) || undefined,
    compact:               bool('data-compact', false),
    nikud:                 bool('data-nikud', false),
    showParsha:            bool('data-parsha', true),
    showGregorian:         bool('data-gregorian', true),
    showHoliday:           bool('data-holiday', true),
    showOmer:              bool('data-omer', false),
    showAftara:            bool('data-aftara', false),
    orLPrefix:             bool('data-or-l', true),
    separator:             script.getAttribute('data-separator') || ' | ',
    havdalahMinutes:       parseInt(script.getAttribute('data-havdalah')) || 42,
    candleLightingMinutes: parseInt(script.getAttribute('data-candle-lighting')) || undefined,
    refreshInterval:       parseInt(script.getAttribute('data-refresh')) || 60000,
    className:             script.getAttribute('data-class') || '',
  };

  const go = () => render(target, opts);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', go);
  } else {
    go();
  }
}

function scriptCityFromUrl(script) {
  try {
    const url = new URL(script.src);
    return url.searchParams.get('city') || url.hash.slice(1) || null;
  } catch { return null; }
}

// ===== EXPORT =====

const HebrewDateCDN = { getInfo, render, CITIES, version: '1.1.0' };
if (typeof window !== 'undefined') window.HebrewDateCDN = HebrewDateCDN;
autoInit();

export { getInfo, render, CITIES };
export default HebrewDateCDN;
