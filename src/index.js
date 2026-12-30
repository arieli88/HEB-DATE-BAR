import { HDate, HebrewCalendar, DailyLearning, GeoLocation, Zmanim, gematriya, months, flags } from '@hebcal/core';
import '@hebcal/learning';
import { getLeyningOnDate } from '@hebcal/leyning';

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

function toDate(d) {
  if (!d) return null;
  if (d instanceof Date) return d;
  if (typeof d.epochMilliseconds === 'number') return new Date(d.epochMilliseconds);
  if (typeof d.toDate === 'function') return d.toDate();
  return null;
}

function fmtTime(d, tz) {
  d = toDate(d);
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
  d = toDate(d);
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
    if (el.textContent !== info.formatted) el.textContent = info.formatted;
    return info;
  }

  el.setAttribute('dir', 'rtl');
  if (opts.className) el.classList.add(...opts.className.split(/\s+/).filter(Boolean));
  update();
  const timer = setInterval(update, opts.refreshInterval || 60000);

  return {
    update,
    destroy() { clearInterval(timer); },
    getInfo() { return getInfo(opts); },
  };
}

// ===== HAFTARA VIA LEYNING =====
const SPECIAL_HAFTAROT_HE = {
  'Shabbat Shekalim':   'מלכים ב׳ י״ב, א-יז',
  'Shabbat Zachor':     'שמואל א׳ ט״ו, ב-לד',
  'Shabbat Parah':      'יחזקאל ל״ו, טז-לח',
  'Shabbat HaChodesh':  'יחזקאל מ״ה, טז – מ״ו, יח',
  'Shabbat HaGadol':    'מלאכי ג׳, ד-כד',
  'Shabbat Shuva':      'הושע י״ד, ב-י; מיכה ז׳, יח-כ',
};

function getHaftaraForShabbat(shabbatDate, parsha, isIL) {
  const hd = new HDate(shabbatDate);
  const events = HebrewCalendar.calendar({ start: hd, end: hd, il: isIL });
  for (const ev of events) {
    const d = ev.getDesc();
    if (SPECIAL_HAFTAROT_HE[d]) return SPECIAL_HAFTAROT_HE[d];
    if (d === 'Rosh Chodesh' || d.startsWith('Rosh Chodesh')) {
      if (!events.some(e => SPECIAL_HAFTAROT_HE[e.getDesc()])) return 'ישעיהו ס״ו, א-כד';
    }
  }
  return parsha ? (HAFTAROT[parsha] || null) : null;
}

// ===== ZMANIM CSS =====
const ZMANIM_CSS = `
.hdc-z{font-family:'Segoe UI',system-ui,sans-serif;border-radius:10px;overflow:hidden;font-size:.88rem;line-height:1.5}
.hdc-z.dark{background:#0d1117;color:#e2e8f0;border:1px solid #334155}
.hdc-z.light{background:#f8fafc;color:#1e293b;border:1px solid #e2e8f0}
.hdc-nav{padding:12px 16px;display:flex;justify-content:space-between;align-items:center}
.hdc-z.dark .hdc-nav{background:linear-gradient(135deg,#1e3a5f,#1a2744);border-bottom:1px solid rgba(56,189,248,.3)}
.hdc-z.light .hdc-nav{background:linear-gradient(135deg,#e0f2fe,#f0f9ff);border-bottom:1px solid rgba(14,116,144,.2)}
.hdc-nav-text{font-weight:600;font-size:.95rem}
.hdc-clock{font-size:1.3rem;font-weight:700;font-variant-numeric:tabular-nums}
.hdc-z.dark .hdc-clock{color:#38bdf8}
.hdc-z.light .hdc-clock{color:#0284c7}
.hdc-sec{padding:10px 16px}
.hdc-sec-title{font-size:.8rem;font-weight:600;margin-bottom:6px}
.hdc-z.dark .hdc-sec-title{color:#38bdf8}
.hdc-z.light .hdc-sec-title{color:#0284c7}
.hdc-row{display:flex;justify-content:space-between;padding:5px 0}
.hdc-z.dark .hdc-row{border-bottom:1px solid rgba(51,65,85,.5)}
.hdc-z.light .hdc-row{border-bottom:1px solid #e2e8f0}
.hdc-row:last-child{border:none}
.hdc-z.dark .hdc-lbl{color:#94a3b8}
.hdc-z.light .hdc-lbl{color:#475569}
.hdc-time{font-weight:600;font-variant-numeric:tabular-nums}
.hdc-time.passed{text-decoration:line-through}
.hdc-z.dark .hdc-time.passed{color:#475569}
.hdc-z.light .hdc-time.passed{color:#cbd5e1}
.hdc-z.dark .hdc-time.next{color:#38bdf8}
.hdc-z.light .hdc-time.next{color:#0284c7}
.hdc-z.dark .hdc-time.future{color:#e2e8f0}
.hdc-z.light .hdc-time.future{color:#1e293b}
.hdc-div{margin:0}
.hdc-z.dark .hdc-div{border-top:1px solid #334155}
.hdc-z.light .hdc-div{border-top:1px solid #e2e8f0}
.hdc-learn{display:flex;justify-content:space-between;padding:4px 0}
.hdc-z.dark .hdc-learn .ll{color:#94a3b8}
.hdc-z.light .hdc-learn .ll{color:#475569}
.hdc-learn .lv{font-weight:500}
`;

function injectCSS() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('hdc-zmanim-css')) return;
  const s = document.createElement('style');
  s.id = 'hdc-zmanim-css';
  s.textContent = ZMANIM_CSS;
  document.head.appendChild(s);
}

// ===== ZMANIM MODE =====

function getZmanimTimes(city, date) {
  const local = getDateInTz(date, city.tz);
  const localDate = new Date(local.year, local.month - 1, local.day, 12, 0, 0);
  const geo = new GeoLocation(city.name, city.lat, city.lng, 0, city.tz);
  const z = new Zmanim(geo, localDate, false);
  const f = (d) => d ? fmtTime(d, city.tz) : '—';
  const toMin = (d) => d ? dateToMinutesInTz(d, city.tz) : null;

  const times = [
    { label: 'עלות השחר (72 ד׳)', date: z.alotHaShachar72() },
    { label: 'זמן טלית ותפילין', date: z.misheyakir() },
    { label: 'הנץ החמה', date: z.sunrise() },
    { label: 'סוף זמן ק״ש (מג״א)', date: z.sofZmanShmaMGA() },
    { label: 'סוף זמן ק״ש (גר״א)', date: z.sofZmanShma() },
    { label: 'סוף זמן תפילה (מג״א)', date: z.sofZmanTfillaMGA() },
    { label: 'סוף זמן תפילה (גר״א)', date: z.sofZmanTfilla() },
    { label: 'חצות היום', date: z.chatzot() },
    { label: 'מנחה גדולה', date: z.minchaGedola() },
    { label: 'מנחה קטנה', date: z.minchaKetana() },
    { label: 'פלג המנחה', date: z.plagHaMincha() },
    { label: 'שקיעה', date: z.sunset() },
    { label: 'צאת הכוכבים', date: z.tzeit() },
    { label: 'צאת הכוכבים ר״ת', date: z.tzeit72() },
    { label: 'חצות הלילה', date: z.chatzotNight() },
  ];

  return times.map(t => ({
    label: t.label,
    time: f(t.date),
    minutes: toMin(t.date),
  }));
}

const LEARNING_CYCLES = [
  { key: 'dafYomi',          lookup: 'dafyomi',                label: 'דף יומי בבלי' },
  { key: 'yerushalmi',       lookup: 'yerushalmi-vilna',       label: 'ירושלמי וילנא' },
  { key: 'yerushalmiSch',    lookup: 'yerushalmi-schottenstein', label: 'ירושלמי שוטנשטיין' },
  { key: 'rambam',           lookup: 'rambam1',                label: 'רמב״ם יומי' },
  { key: 'rambam3',          lookup: 'rambam3',                label: 'רמב״ם ג׳ פרקים' },
  { key: 'mishnaYomit',      lookup: 'mishnayomi',             label: 'משנה יומית' },
  { key: 'nachYomi',         lookup: 'nachyomi',               label: 'נ״ך יומי' },
  { key: 'chofetzChaim',     lookup: 'chofetzchaim',           label: 'חפץ חיים' },
  { key: 'psalms',           lookup: 'psalms',                 label: 'תהילים יומי' },
  { key: 'tanya',            lookup: 'tanyayomi',              label: 'תניא יומי' },
  { key: 'shemiratHaLashon', lookup: 'shemirathalashon',       label: 'שמירת הלשון' },
  { key: 'perekYomi',        lookup: 'perekyomi',              label: 'פרק יומי' },
  { key: 'dafWeekly',        lookup: 'dafweekly',              label: 'דף שבועי' },
  { key: 'amudYomi',         lookup: 'dirshuamudyomi',         label: 'עמוד יומי דרשו' },
  { key: 'dafHalacha',       lookup: 'dirshudafhalacha',       label: 'דף הלכה דרשו' },
  { key: 'arukhShulchan',    lookup: 'arukhhashulchanyomi',    label: 'ערוך השולחן יומי' },
  { key: 'kitzur',           lookup: 'kitzurshulchanaruch',    label: 'קיצור שולחן ערוך' },
  { key: 'seferHaMitzvot',   lookup: 'seferhamitzvot',         label: 'ספר המצוות' },
];

function hebrewify(text) {
  return text
    .replace(/^Kitzur Shulchan Arukh\s*/i, '')
    .replace(/^Dirshu Amud HaYomi:\s*/i, '')
    .replace(/\bBook I\b/g, 'ספר א׳')
    .replace(/\bBook II\b/g, 'ספר ב׳')
    .replace(/\bDay (\d+):/g, 'יום $1:')
    .replace(/\bPositive Commandment\b/g, 'מצוות עשה')
    .replace(/\bNegative Commandment\b/g, 'מצוות לא תעשה');
}

function getDailyLearning(date, opts) {
  const hd = new HDate(date);
  const items = [];
  for (const c of LEARNING_CYCLES) {
    if (c.key === 'dafYomi' ? opts.dafYomi !== false : opts[c.key]) {
      try {
        const ev = DailyLearning.lookup(c.lookup, hd);
        if (ev) items.push({ label: c.label, value: hebrewify(ev.render('he')) });
      } catch {}
    }
  }
  return items;
}

function renderZmanim(target, opts = {}) {
  injectCSS();
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return null;

  const dir = opts.dir || 'rtl';
  const themeOf = () => opts.theme === 'light' ? 'light'
    : opts.theme === 'auto' && window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light'
    : 'dark';
  const showNavbar = opts.showNavbar !== false;
  const showZmanim = opts.showZmanim !== false;
  const showShabbat = opts.showShabbat !== false;
  const showAftara = opts.showAftara !== false;
  const showLearning = opts.showLearning !== false;
  const showHighlight = opts.showHighlight !== false;

  let clockTimer, refreshTimer;

  function update() {
    const cityCode = (opts.city || detectCityFromBrowser() || 'TLV').toUpperCase();
    const city = CITIES[cityCode] || CITIES.TLV;
    const isIL = city.tz === 'Asia/Jerusalem';
    const now = opts.date || new Date();
    const local = getDateInTz(now, city.tz);
    const nowMin = local.hours * 60 + local.minutes;

    const info = getInfo({ ...opts, showHoliday: true, showOmer: true, showAftara: true });
    const zmanimTimes = getZmanimTimes(city, now);

    // Find the upcoming Shabbat for haftara
    const localDate = new Date(local.year, local.month - 1, local.day, 12, 0, 0);
    const dow = localDate.getDay();
    const shabbatDate = new Date(localDate);
    const afterSunset = info.isNight;
    if (dow === 6 && afterSunset) shabbatDate.setDate(shabbatDate.getDate() + 7);
    else if (dow !== 6) shabbatDate.setDate(shabbatDate.getDate() + (6 - dow));

    const haftara = getHaftaraForShabbat(shabbatDate, info.parsha, isIL);

    // Daily learning
    const learningItems = showLearning ? getDailyLearning(localDate, opts) : [];

    let html = '';

    // Navbar
    if (showNavbar) {
      html += `<div class="hdc-nav" style="direction:${dir}">`;
      html += `<span class="hdc-nav-text">${info.dayLabel} | ${info.hebrewDate} | ${info.gregorianDate}`;
      if (info.parsha) html += ` | ${info.parsha}`;
      if (info.holiday) html += ` | ${info.holiday}`;
      html += `</span>`;
      const n = new Date();
      html += `<span class="hdc-clock">${pad2(n.getHours())}:${pad2(n.getMinutes())}:${pad2(n.getSeconds())}</span>`;
      html += `</div>`;
    }

    // Zmanim table
    if (showZmanim) {
      html += `<div class="hdc-sec" style="direction:${dir}">`;
      html += `<div class="hdc-sec-title">זמני היום — ${city.name}</div>`;
      let foundNext = false;
      for (const z of zmanimTimes) {
        let cls = 'future';
        if (showHighlight && z.minutes != null) {
          if (z.minutes < nowMin) cls = 'passed';
          else if (!foundNext) { cls = 'next'; foundNext = true; }
        }
        html += `<div class="hdc-row"><span class="hdc-lbl">${z.label}</span><span class="hdc-time ${cls}">${z.time}</span></div>`;
      }
      html += `</div>`;
    }

    // Shabbat
    if (showShabbat) {
      html += `<div class="hdc-div"></div>`;
      html += `<div class="hdc-sec" style="direction:${dir}">`;
      html += `<div class="hdc-sec-title">השבת הקרובה — ${info.parsha || ''}</div>`;

      // Calculate candle lighting and havdalah for the upcoming Shabbat
      const havMin = opts.havdalahMinutes ?? 42;
      const clMin = opts.candleLightingMinutes ?? (isIL ? 20 : 18);
      const fridayDate = new Date(shabbatDate);
      fridayDate.setDate(fridayDate.getDate() - 1);
      const geoFri = new GeoLocation(city.name, city.lat, city.lng, 0, city.tz);
      const zFri = new Zmanim(geoFri, fridayDate, false);
      const friSunset = zFri.sunset();
      const cl = friSunset ? new Date(friSunset.getTime() - clMin * 60000) : null;
      const zSat = new Zmanim(geoFri, shabbatDate, false);
      const satSunset = zSat.sunset();
      const hav = satSunset ? new Date(satSunset.getTime() + havMin * 60000) : null;

      html += `<div class="hdc-row"><span class="hdc-lbl">כניסת שבת</span><span class="hdc-time future">${cl ? fmtTime(cl, city.tz) : '—'}</span></div>`;
      html += `<div class="hdc-row"><span class="hdc-lbl">צאת שבת</span><span class="hdc-time future">${hav ? fmtTime(hav, city.tz) : '—'}</span></div>`;

      if (showAftara && haftara) {
        html += `<div class="hdc-row"><span class="hdc-lbl">הפטרה</span><span style="font-size:.82rem">${haftara}</span></div>`;
      }
      html += `</div>`;
    }

    // Learning
    if (showLearning && learningItems.length) {
      html += `<div class="hdc-div"></div>`;
      html += `<div class="hdc-sec" style="direction:${dir}">`;
      html += `<div class="hdc-sec-title">לימוד יומי</div>`;
      for (const item of learningItems) {
        html += `<div class="hdc-learn"><span class="ll">${item.label}</span><span class="lv">${item.value}</span></div>`;
      }
      html += `</div>`;
    }

    // Swap only the sections whose content changed, so a refresh never redraws the whole widget.
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const next = [...tmp.children];
    if (next.length !== el.children.length || el.children.length !== el.childNodes.length) el.replaceChildren(...next);
    else next.forEach((n, i) => { if (!n.isEqualNode(el.children[i])) el.children[i].replaceWith(n); });

    const theme = themeOf();
    el.classList.add('hdc-z');
    el.classList.toggle('dark', theme === 'dark');
    el.classList.toggle('light', theme === 'light');
    el.setAttribute('dir', dir);
  }

  function tickClock() {
    const clock = el.querySelector('.hdc-clock');
    if (clock) {
      const n = new Date();
      clock.textContent = `${pad2(n.getHours())}:${pad2(n.getMinutes())}:${pad2(n.getSeconds())}`;
    }
  }

  update();
  clockTimer = setInterval(tickClock, 1000);
  refreshTimer = setInterval(update, opts.refreshInterval || 60000);

  return {
    update,
    destroy() { clearInterval(clockTimer); clearInterval(refreshTimer); },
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

  const mode = script.getAttribute('data-mode');

  if (mode === 'zmanim') {
    const zmOpts = {
      city:                  opts.city,
      dir:                   script.getAttribute('data-dir') || 'rtl',
      theme:                 script.getAttribute('data-theme') || 'dark',
      showNavbar:            bool('data-navbar', true),
      showZmanim:            bool('data-zmanim', true),
      showShabbat:           bool('data-shabbat', true),
      showAftara:            bool('data-aftara', true),
      showLearning:          bool('data-learning', true),
      showHighlight:         bool('data-highlight', true),
      havdalahMinutes:       opts.havdalahMinutes,
      candleLightingMinutes: opts.candleLightingMinutes,
      refreshInterval:       opts.refreshInterval,
      // learning cycles (all default false except dafYomi)
      dafYomi:               bool('data-daf-yomi', true),
      yerushalmi:            bool('data-yerushalmi', false),
      rambam:                bool('data-rambam', false),
      mishnaYomit:           bool('data-mishna-yomit', false),
      nachYomi:              bool('data-nach-yomi', false),
      chofetzChaim:          bool('data-chofetz-chaim', false),
      psalms:                bool('data-psalms', false),
      tanya:                 bool('data-tanya', false),
      shemiratHaLashon:      bool('data-shemirat-halashon', false),
      perekYomi:             bool('data-perek-yomi', false),
      dafWeekly:             bool('data-daf-weekly', false),
      yerushalmiSch:         bool('data-yerushalmi-sch', false),
      rambam3:               bool('data-rambam3', false),
      amudYomi:              bool('data-amud-yomi', false),
      dafHalacha:            bool('data-daf-halacha', false),
      arukhShulchan:         bool('data-arukh-shulchan', false),
      kitzur:                bool('data-kitzur', false),
      seferHaMitzvot:        bool('data-sefer-hamitzvot', false),
    };
    const go = () => renderZmanim(target, zmOpts);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', go);
    } else {
      go();
    }
  } else {
    const go = () => render(target, opts);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', go);
    } else {
      go();
    }
  }
}

function scriptCityFromUrl(script) {
  try {
    const url = new URL(script.src);
    return url.searchParams.get('city') || url.hash.slice(1) || null;
  } catch { return null; }
}

// ===== EXPORT =====

const HebrewDateCDN = { getInfo, render, renderZmanim, CITIES, version: '3.0.0' };
if (typeof window !== 'undefined') window.HebrewDateCDN = HebrewDateCDN;
autoInit();

export { getInfo, render, renderZmanim, CITIES };
export default HebrewDateCDN;
