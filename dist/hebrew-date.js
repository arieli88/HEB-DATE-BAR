/* hebrew-date-cdn v3.0.0 | github.com/arieli88/HEB-DATE-BAR | MIT */
var HebrewDateCDN = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod3) => __copyProps(__defProp({}, "__esModule", { value: true }), mod3);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    CITIES: () => CITIES,
    default: () => index_default,
    getInfo: () => getInfo,
    render: () => render,
    renderZmanim: () => renderZmanim
  });

  // node_modules/@hebcal/core/dist/esm/pkgVersion.js
  var version = "6.17.1";

  // node_modules/@hebcal/hdate/dist/esm/greg.js
  var monthLengths = [
    [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  ];
  function mod(x, y) {
    return x - y * Math.floor(x / y);
  }
  function quotient(x, y) {
    return Math.floor(x / y);
  }
  function yearFromFixed(abs) {
    const l0 = abs - 1;
    const n400 = quotient(l0, 146097);
    const d1 = mod(l0, 146097);
    const n100 = quotient(d1, 36524);
    const d2 = mod(d1, 36524);
    const n4 = quotient(d2, 1461);
    const d3 = mod(d2, 1461);
    const n1 = quotient(d3, 365);
    const year = 400 * n400 + 100 * n100 + 4 * n4 + n1;
    return n100 !== 4 && n1 !== 4 ? year + 1 : year;
  }
  function isGregLeapYear(year) {
    return !(year % 4) && (!!(year % 100) || !(year % 400));
  }
  function daysInGregMonth(month, year) {
    return monthLengths[+isGregLeapYear(year)][month];
  }
  function isDate(obj) {
    return obj instanceof Date;
  }
  function toFixed(year, month, day) {
    const py = year - 1;
    return 365 * py + quotient(py, 4) - quotient(py, 100) + quotient(py, 400) + quotient(367 * month - 362, 12) + (month <= 2 ? 0 : isGregLeapYear(year) ? -1 : -2) + day;
  }
  function greg2abs(date) {
    if (!isDate(date)) {
      throw new TypeError(`not a Date: ${date}`);
    } else if (isNaN(date.getTime())) {
      throw new RangeError("Invalid Date");
    }
    const abs = toFixed(date.getFullYear(), date.getMonth() + 1, date.getDate());
    return abs;
  }
  function abs2greg(abs) {
    if (typeof abs !== "number" || isNaN(abs)) {
      throw new TypeError(`not a Number: ${abs}`);
    }
    abs = Math.trunc(abs);
    const year = yearFromFixed(abs);
    const priorDays = abs - toFixed(year, 1, 1);
    const correction = abs < toFixed(year, 3, 1) ? 0 : isGregLeapYear(year) ? 1 : 2;
    const month = quotient(12 * (priorDays + correction) + 373, 367);
    const day = abs - toFixed(year, month, 1) + 1;
    const dt = new Date(year, month - 1, day);
    if (year < 100 && year >= 0) {
      dt.setFullYear(year);
    }
    return dt;
  }

  // node_modules/@hebcal/hdate/dist/esm/hebrewStripNikkud.js
  function hebrewStripNikkud(str) {
    if (typeof str !== "string") {
      throw new TypeError(`bad nikkud str: ${str}`);
    }
    const a = str.normalize();
    return a.replace(/[\u0590-\u05bd]/g, "").replace(/[\u05bf-\u05c7]/g, "");
  }

  // node_modules/@hebcal/hdate/dist/esm/hdateBase.js
  var NISAN = 1;
  var IYYAR = 2;
  var SIVAN = 3;
  var TAMUZ = 4;
  var AV = 5;
  var ELUL = 6;
  var TISHREI = 7;
  var CHESHVAN = 8;
  var KISLEV = 9;
  var TEVET = 10;
  var SHVAT = 11;
  var ADAR_I = 12;
  var ADAR_II = 13;
  var months = {
    /** Nissan / ניסן */
    NISAN,
    /** Iyyar / אייר */
    IYYAR,
    /** Sivan / סיון */
    SIVAN,
    /** Tamuz (sometimes Tammuz) / תמוז */
    TAMUZ,
    /** Av / אב */
    AV,
    /** Elul / אלול */
    ELUL,
    /** Tishrei / תִּשְׁרֵי */
    TISHREI,
    /** Cheshvan / חשון */
    CHESHVAN,
    /** Kislev / כסלו */
    KISLEV,
    /** Tevet / טבת */
    TEVET,
    /** Sh'vat / שבט */
    SHVAT,
    /** Adar or Adar Rishon / אדר */
    ADAR_I,
    /** Adar Sheini (only on leap years) / אדר ב׳ */
    ADAR_II
  };
  var NISAN_STR = "Nisan";
  var monthNames0 = [
    "",
    NISAN_STR,
    "Iyyar",
    "Sivan",
    "Tamuz",
    "Av",
    "Elul",
    "Tishrei",
    "Cheshvan",
    "Kislev",
    "Tevet",
    "Sh'vat"
  ];
  var monthNames = [
    [...monthNames0, "Adar", NISAN_STR],
    [...monthNames0, "Adar I", "Adar II", NISAN_STR]
  ];
  var ED_CACHE_MIN = 5e3;
  var ED_CACHE_MAX = 6999;
  var edCache = new Int32Array(ED_CACHE_MAX - ED_CACHE_MIN + 1);
  var EPOCH = -1373428;
  var AVG_HEBYEAR_DAYS = 365.24682220597794;
  function assertNumber(n, name) {
    if (typeof n !== "number" || isNaN(n)) {
      throw new TypeError(`param '${name}' not a number: ${n}`);
    }
  }
  function hebrew2abs(year, month, day) {
    assertNumber(year, "year");
    assertNumber(month, "month");
    assertNumber(day, "day");
    if (year < 1) {
      throw new RangeError(`hebrew2abs: invalid year ${year}`);
    }
    let tempabs = day;
    if (month < TISHREI) {
      const endMonth = monthsInYear(year);
      for (let m = TISHREI; m <= endMonth; m++) {
        tempabs += daysInMonth(m, year);
      }
      for (let m = NISAN; m < month; m++) {
        tempabs += daysInMonth(m, year);
      }
    } else {
      for (let m = TISHREI; m < month; m++) {
        tempabs += daysInMonth(m, year);
      }
    }
    return EPOCH + elapsedDays(year) + tempabs - 1;
  }
  function newYear(year) {
    return EPOCH + elapsedDays(year);
  }
  function abs2hebrew(abs) {
    assertNumber(abs, "abs");
    abs = Math.trunc(abs);
    if (abs <= EPOCH) {
      throw new RangeError(`abs2hebrew: ${abs} is before epoch`);
    }
    let year = Math.floor((abs - EPOCH) / AVG_HEBYEAR_DAYS);
    while (newYear(year) <= abs) {
      ++year;
    }
    --year;
    let month = abs < hebrew2abs(year, 1, 1) ? 7 : 1;
    while (abs > hebrew2abs(year, month, daysInMonth(month, year))) {
      ++month;
    }
    const day = 1 + abs - hebrew2abs(year, month, 1);
    return { yy: year, mm: month, dd: day };
  }
  function isLeapYear(year) {
    return (1 + year * 7) % 19 < 7;
  }
  function monthsInYear(year) {
    return 12 + +isLeapYear(year);
  }
  var STATIC_DAYS_IN_MONTH = [
    0,
    30,
    29,
    30,
    29,
    30,
    29,
    30,
    0,
    0,
    29,
    30,
    0,
    29
  ];
  function daysInMonth(month, year) {
    const d2 = STATIC_DAYS_IN_MONTH[month];
    if (d2 !== 0)
      return d2;
    if (month === ADAR_I)
      return isLeapYear(year) ? 30 : 29;
    if (month === CHESHVAN)
      return longCheshvan(year) ? 30 : 29;
    return shortKislev(year) ? 29 : 30;
  }
  function getMonthName(month, year) {
    assertNumber(month, "month");
    assertNumber(year, "year");
    if (month < 1 || month > 14) {
      throw new TypeError(`bad monthNum: ${month}`);
    }
    return monthNames[+isLeapYear(year)][month];
  }
  function elapsedDays(year) {
    if (year >= ED_CACHE_MIN && year <= ED_CACHE_MAX) {
      const idx = year - ED_CACHE_MIN;
      const n = edCache[idx];
      if (n !== 0)
        return n;
      const elapsed = elapsedDays0(year);
      edCache[idx] = elapsed;
      return elapsed;
    }
    return elapsedDays0(year);
  }
  function elapsedDays0(year) {
    const prevYear = year - 1;
    const mElapsed = 235 * Math.floor(prevYear / 19) + // Months in complete 19 year lunar (Metonic) cycles so far
    12 * (prevYear % 19) + // Regular months in this cycle
    Math.floor((prevYear % 19 * 7 + 1) / 19);
    const pElapsed = 204 + 793 * (mElapsed % 1080);
    const hElapsed = 5 + 12 * mElapsed + 793 * Math.floor(mElapsed / 1080) + Math.floor(pElapsed / 1080);
    const parts = pElapsed % 1080 + 1080 * (hElapsed % 24);
    const day = 1 + 29 * mElapsed + Math.floor(hElapsed / 24);
    let altDay = day;
    if (parts >= 19440 || 2 === day % 7 && parts >= 9924 && !isLeapYear(year) || 1 === day % 7 && parts >= 16789 && isLeapYear(prevYear)) {
      altDay++;
    }
    if (altDay % 7 === 0 || altDay % 7 === 3 || altDay % 7 === 5) {
      return altDay + 1;
    } else {
      return altDay;
    }
  }
  function daysInYear(year) {
    return elapsedDays(year + 1) - elapsedDays(year);
  }
  function longCheshvan(year) {
    return daysInYear(year) % 10 === 5;
  }
  function shortKislev(year) {
    return daysInYear(year) % 10 === 3;
  }
  function adarFromName(c) {
    const suffix = c.replace(/^(adar|אדר)/, "").replace(/[\s.'`\-׳״]/g, "");
    if (suffix === "1" || suffix === "i" || suffix === "a" || suffix === "א" || suffix.startsWith("alef") || suffix.startsWith("aleph") || suffix.startsWith("alaph") || suffix.startsWith("rish") || suffix.startsWith("ראש") || suffix.startsWith("אל")) {
      return ADAR_I;
    }
    return ADAR_II;
  }
  function monthFromName(monthName) {
    if (typeof monthName === "number") {
      if (isNaN(monthName) || monthName < 1 || monthName > 14) {
        throw new RangeError(`bad monthName: ${monthName}`);
      }
      return monthName;
    }
    if (typeof monthName !== "string") {
      throw new TypeError(`bad monthName: ${monthName}`);
    }
    let c = monthName.trim().toLowerCase();
    c = hebrewStripNikkud(c).replace(/׳$/, "");
    if (c.startsWith("ב")) {
      c = c.substring(1);
    }
    switch (c[0]) {
      case "n":
      case "נ":
        if (c[1] === "o") {
          break;
        }
        return NISAN;
      case "i":
        return IYYAR;
      case "e":
        return ELUL;
      case "c":
      case "ח":
        return CHESHVAN;
      case "k":
      case "כ":
        return KISLEV;
      case "s":
        switch (c[1]) {
          case "i":
            return SIVAN;
          case "h":
            return SHVAT;
          default:
            break;
        }
        break;
      case "t":
        switch (c[1]) {
          case "a":
            return TAMUZ;
          case "i":
            return TISHREI;
          case "e":
            return TEVET;
          default:
            break;
        }
        break;
      case "a":
        switch (c[1]) {
          case "v":
            return AV;
          case "d":
            return adarFromName(c);
          default:
            break;
        }
        break;
      case "ס":
        return SIVAN;
      case "ט":
        return TEVET;
      case "ש":
        return SHVAT;
      case "א":
        switch (c[1]) {
          case "ב":
            return AV;
          case "ד":
            return adarFromName(c);
          case "י":
            return IYYAR;
          case "ל":
            return ELUL;
          default:
            break;
        }
        break;
      case "ת":
        switch (c[1]) {
          case "מ":
            return TAMUZ;
          case "ש":
            return TISHREI;
          default:
            break;
        }
        break;
    }
    throw new RangeError(`bad monthName: ${monthName}`);
  }

  // node_modules/@hebcal/hdate/dist/esm/anniversary.js
  var NISAN2 = months.NISAN;
  var CHESHVAN2 = months.CHESHVAN;
  var KISLEV2 = months.KISLEV;
  var TEVET2 = months.TEVET;
  var SHVAT2 = months.SHVAT;
  var ADAR_I2 = months.ADAR_I;
  var ADAR_II2 = months.ADAR_II;
  function isSimpleHebrewDate(obj) {
    if (typeof obj !== "object" || obj === null) {
      return false;
    }
    const hd = obj;
    return typeof hd.yy === "number" && typeof hd.mm === "number" && typeof hd.dd === "number";
  }
  function toSimpleHebrewDate(obj) {
    if (isSimpleHebrewDate(obj)) {
      return { yy: obj.yy, mm: obj.mm, dd: obj.dd };
    } else if (isDate(obj)) {
      return abs2hebrew(greg2abs(obj));
    } else {
      return abs2hebrew(obj);
    }
  }
  function getYahrzeitHD(hyear, date) {
    let hDeath = toSimpleHebrewDate(date);
    if (hyear <= hDeath.yy) {
      return void 0;
    }
    if (hDeath.mm === CHESHVAN2 && hDeath.dd === 30 && !longCheshvan(hDeath.yy + 1)) {
      hDeath = abs2hebrew(hebrew2abs(hyear, KISLEV2, 1) - 1);
    } else if (hDeath.mm === KISLEV2 && hDeath.dd === 30 && shortKislev(hDeath.yy + 1)) {
      hDeath = abs2hebrew(hebrew2abs(hyear, TEVET2, 1) - 1);
    } else if (hDeath.mm === ADAR_II2) {
      hDeath.mm = monthsInYear(hyear);
    } else if (hDeath.mm === ADAR_I2 && hDeath.dd === 30 && !isLeapYear(hyear)) {
      hDeath.dd = 30;
      hDeath.mm = SHVAT2;
    }
    if (hDeath.mm === CHESHVAN2 && hDeath.dd === 30 && !longCheshvan(hyear)) {
      hDeath.mm = KISLEV2;
      hDeath.dd = 1;
    } else if (hDeath.mm === KISLEV2 && hDeath.dd === 30 && shortKislev(hyear)) {
      hDeath.mm = TEVET2;
      hDeath.dd = 1;
    }
    hDeath.yy = hyear;
    return hDeath;
  }
  function getBirthdayHD(hyear, date) {
    const orig = toSimpleHebrewDate(date);
    const origYear = orig.yy;
    if (hyear === origYear) {
      return orig;
    } else if (hyear < origYear) {
      return void 0;
    }
    const isOrigLeap = isLeapYear(origYear);
    let month = orig.mm;
    let day = orig.dd;
    if (month === ADAR_I2 && !isOrigLeap || month === ADAR_II2 && isOrigLeap) {
      month = monthsInYear(hyear);
    } else if (month === CHESHVAN2 && day === 30 && !longCheshvan(hyear)) {
      month = KISLEV2;
      day = 1;
    } else if (month === KISLEV2 && day === 30 && shortKislev(hyear)) {
      month = TEVET2;
      day = 1;
    } else if (month === ADAR_I2 && day === 30 && isOrigLeap && !isLeapYear(hyear)) {
      month = NISAN2;
      day = 1;
    }
    return { yy: hyear, mm: month, dd: day };
  }

  // node_modules/@hebcal/hdate/dist/esm/gematriya.js
  var GERESH = "׳";
  var GERSHAYIM = "״";
  var heb2num = {
    א: 1,
    ב: 2,
    ג: 3,
    ד: 4,
    ה: 5,
    ו: 6,
    ז: 7,
    ח: 8,
    ט: 9,
    י: 10,
    כ: 20,
    ל: 30,
    מ: 40,
    נ: 50,
    ס: 60,
    ע: 70,
    פ: 80,
    צ: 90,
    ק: 100,
    ר: 200,
    ש: 300,
    ת: 400
  };
  var num2heb = {};
  for (const [key, val] of Object.entries(heb2num)) {
    num2heb[val] = key;
  }
  var sofit2num = {
    ך: 20,
    ם: 40,
    ן: 50,
    ף: 80,
    ץ: 90
  };
  function num2digits(num) {
    const digits = [];
    while (num > 0) {
      if (num === 15 || num === 16) {
        digits.push(9, num - 9);
        break;
      }
      let incr = 100;
      let i;
      for (i = 400; i > num; i -= incr) {
        if (i === incr) {
          incr = incr / 10;
        }
      }
      digits.push(i);
      num -= i;
    }
    return digits;
  }
  function gematriya(num) {
    const num1 = parseInt(String(num), 10);
    if (!num1 || num1 < 0) {
      throw new TypeError(`invalid number: ${num}`);
    }
    let str = "";
    const thousands = Math.floor(num1 / 1e3);
    if (thousands > 0 && thousands !== 5) {
      const tdigits = num2digits(thousands);
      for (const tdig of tdigits) {
        str += num2heb[tdig];
      }
      str += GERESH;
    }
    const digits = num2digits(num1 % 1e3);
    if (digits.length === 1) {
      return str + num2heb[digits[0]] + GERESH;
    }
    for (let i = 0; i < digits.length; i++) {
      if (i + 1 === digits.length) {
        str += GERSHAYIM;
      }
      str += num2heb[digits[i]];
    }
    return str;
  }
  function gematriyaStrToNum(str) {
    if (typeof str !== "string") {
      throw new TypeError(`bad gematriya str: ${str}`);
    }
    let num = 0;
    const gereshIdx = str.indexOf(GERESH);
    if (gereshIdx !== -1 && gereshIdx !== str.length - 1) {
      const thousands = str.substring(0, gereshIdx);
      num += gematriyaStrToNum(thousands) * 1e3;
      str = str.substring(gereshIdx);
    }
    for (const ch of str) {
      const n = heb2num[ch] ?? sofit2num[ch];
      if (typeof n === "number") {
        num += n;
      }
    }
    return num;
  }

  // node_modules/@hebcal/hdate/dist/esm/pad.js
  function pad4(num) {
    if (num < 0) {
      return "-00" + pad4(-num);
    } else if (num < 10) {
      return "000" + num;
    } else if (num < 100) {
      return "00" + num;
    } else if (num < 1e3) {
      return "0" + num;
    }
    return String(num);
  }
  function pad2(num) {
    if (num >= 0 && num < 10) {
      return "0" + num;
    }
    return String(num);
  }

  // node_modules/@hebcal/hdate/dist/esm/dateFormat.js
  var _formatters = /* @__PURE__ */ new Map();
  function getFormatter(tzid) {
    const fmt = _formatters.get(tzid);
    if (fmt)
      return fmt;
    const f = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: tzid
    });
    _formatters.set(tzid, f);
    return f;
  }
  var dateFormatRegex = /^(\d+).(\d+).(\d+),?\s+(\d+).(\d+).(\d+)/;
  function getPseudoISO(tzid, date) {
    const str = getFormatter(tzid).format(date);
    const m = dateFormatRegex.exec(str);
    if (m === null) {
      throw new Error(`Unable to parse formatted string: ${str}`);
    }
    let hour = m[4];
    if (hour === "24") {
      hour = "00";
    }
    m[3] = pad4(parseInt(m[3], 10));
    return `${m[3]}-${m[1]}-${m[2]}T${hour}:${m[5]}:${m[6]}Z`;
  }
  function getTimezoneOffset(tzid, date) {
    const utcStr = getPseudoISO("UTC", date);
    const localStr = getPseudoISO(tzid, date);
    const diffMs = new Date(utcStr).getTime() - new Date(localStr).getTime();
    return Math.ceil(diffMs / 1e3 / 60);
  }
  function isoDateString(dt) {
    return pad4(dt.getFullYear()) + "-" + pad2(dt.getMonth() + 1) + "-" + pad2(dt.getDate());
  }

  // node_modules/@hebcal/hdate/dist/esm/ashkenazi.po.js
  var ashkenazi_po_default = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "und-x-ashkenaz" }, "contexts": { "": { "Tevet": ["Teves"] } } };

  // node_modules/@hebcal/hdate/dist/esm/he.po.js
  var he_po_default = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "he" }, "contexts": { "": { "Adar": ["אֲדָר"], "Adar I": ["אֲדָר א׳"], "Adar II": ["אֲדָר ב׳"], "Av": ["אָב"], "Cheshvan": ["חֶשְׁוָן"], "Elul": ["אֱלוּל"], "Iyyar": ["אִיָּיר"], "Kislev": ["כִּסְלֵו"], "Nisan": ["נִיסָן"], "Sh'vat": ["שְׁבָט"], "Sivan": ["סִיוָן"], "Tamuz": ["תַּמּוּז"], "Tammuz": ["תַּמּוּז"], "Tevet": ["טֵבֵת"], "Tishrei": ["תִּשְׁרֵי"] } } };

  // node_modules/@hebcal/hdate/dist/esm/locale.js
  var noopLocale = {
    headers: { "plural-forms": "nplurals=2; plural=(n!=1);" },
    contexts: { "": {} }
  };
  var alias = {
    h: "he",
    a: "ashkenazi",
    s: "en",
    "": "en"
  };
  var locales = /* @__PURE__ */ new Map();
  function getEnOrdinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }
  function checkLocale(locale) {
    if (typeof locale !== "string") {
      throw new TypeError(`Invalid locale name: ${locale}`);
    }
    locale = alias[locale] || locale;
    return locale.toLowerCase();
  }
  function getExistingLocale(locale) {
    const locale1 = checkLocale(locale);
    const loc = locales.get(locale1);
    if (!loc) {
      throw new RangeError(`Locale '${locale}' not found`);
    }
    return loc;
  }
  var Locale = class _Locale {
    /**
     * Returns translation only if `locale` offers a non-empty translation for `id`.
     * Otherwise, returns `undefined`.
     * @param id Message ID to translate
     * @param [locale] Optional locale name (i.e: `'he'`, `'fr'`). Defaults to no-op locale.
     * @example
     * Locale.lookupTranslation('Adar II', 'he-x-NoNikud'); // 'אדר ב׳'
     * Locale.lookupTranslation('Foobar', 'he-x-NoNikud');  // undefined
     */
    static lookupTranslation(id, locale) {
      const loc = typeof locale === "string" && locales.get(checkLocale(locale)) || noopLocale.contexts[""];
      const array = loc[id];
      if (array?.length && array[0].length) {
        return array[0];
      }
      return void 0;
    }
    /**
     * By default, if no translation was found, returns `id`.
     * @param id Message ID to translate
     * @param [locale] Optional locale name (i.e: `'he'`, `'fr'`). Defaults to no-op locale.
     * @example
     * Locale.gettext('Elul', 'he');          // 'אֱלוּל'
     * Locale.gettext('Tevet', 'ashkenazi');  // 'Teves'
     * Locale.gettext('Unknown', 'he');       // 'Unknown' (falls back to id)
     */
    static gettext(id, locale) {
      const text = this.lookupTranslation(id, locale);
      if (text === void 0) {
        return id;
      }
      return text;
    }
    /**
     * Register locale translations, replacing the locale entirely if it
     * was already registered. Use {@link Locale.addTranslations} to merge
     * into an existing locale instead.
     * @param locale Locale name (i.e.: `'he'`, `'fr'`)
     * @param data parsed data from a `.po` file.
     * @throws {TypeError} if `data` is not in the compact `.po` format
     * @example
     * import {Locale} from '@hebcal/hdate';
     * // typically `import poFr from './fr.po'` — inlined here for clarity
     * const poFr = {headers: {}, contexts: {'': {Shabbat: ['Chabbat']}}};
     * Locale.addLocale('fr', poFr);
     * Locale.gettext('Shabbat', 'fr'); // 'Chabbat'
     */
    static addLocale(locale, data) {
      locale = checkLocale(locale);
      const ctx = data.contexts;
      if (typeof ctx !== "object" || typeof ctx[""] !== "object") {
        throw new TypeError(`Locale '${locale}' invalid compact format`);
      }
      locales.set(locale, ctx[""]);
    }
    /**
     * Adds a translation to `locale`, replacing any previous translation.
     * @param locale Locale name (i.e: `'he'`, `'fr'`).
     * @param id Message ID to translate
     * @param translation Translation text
     * @example
     * Locale.addTranslation('ashkenazi', 'Foobar', 'Quux');
     * Locale.gettext('Foobar', 'ashkenazi'); // 'Quux'
     */
    static addTranslation(locale, id, translation) {
      const loc = getExistingLocale(locale);
      if (typeof id !== "string" || id.length === 0) {
        throw new TypeError(`Invalid id string: ${id}`);
      }
      const isArray = Array.isArray(translation);
      if (isArray) {
        const t0 = translation[0];
        if (typeof t0 !== "string" || t0.length === 0) {
          throw new TypeError(`Invalid translation array: ${translation}`);
        }
      } else if (typeof translation !== "string") {
        throw new TypeError(`Invalid translation string: ${translation}`);
      }
      loc[id] = isArray ? translation : [translation];
    }
    /**
     * Adds multiple translations to `locale`, replacing any previous translations.
     *
     * The locale must already be registered (typically via `addLocale`);
     * to register a brand-new locale instead, call `addLocale` directly.
     * Use this method to merge an additional `.po` file (e.g. holiday
     * translations supplied by a separate `@hebcal/*` package) into an
     * existing locale.
     * @param locale Locale name (i.e: `'he'`, `'fr'`).
     * @param data parsed data from a `.po` file.
     * @throws {RangeError} if `locale` has not been registered
     * @throws {TypeError} if `data` is not in the compact `.po` format
     * @example
     * import {Locale} from '@hebcal/hdate';
     * Locale.addTranslations('ashkenazi', {
     *   headers: {},
     *   contexts: {'': {Sukkot: ['Sukkos'], Shavuot: ['Shavuos']}},
     * });
     * Locale.gettext('Sukkot', 'ashkenazi'); // 'Sukkos'
     * Locale.gettext('Tevet', 'ashkenazi');  // 'Teves' (existing translations kept)
     */
    static addTranslations(locale, data) {
      const loc = getExistingLocale(locale);
      const ctx = data.contexts;
      if (typeof ctx !== "object" || typeof ctx[""] !== "object") {
        throw new TypeError(`Locale '${locale}' invalid compact format`);
      }
      Object.assign(loc, ctx[""]);
    }
    /**
     * Returns the names of registered locales
     * @example
     * Locale.getLocaleNames(); // ['ashkenazi', 'en', 'he', 'he-x-nonikud']
     */
    static getLocaleNames() {
      const keys = Array.from(locales.keys());
      return keys.sort((a, b) => a.localeCompare(b));
    }
    /**
     * Checks whether a locale has been registered
     * @param locale Locale name (i.e: `'he'`, `'fr'`).
     * @example
     * Locale.hasLocale('he'); // true
     * Locale.hasLocale('fr'); // false
     */
    static hasLocale(locale) {
      const locale1 = checkLocale(locale);
      return locales.has(locale1);
    }
    /**
     * Renders a number in ordinal, such as 1st, 2nd or 3rd
     * @param [locale] Optional locale name (i.e: `'he'`, `'fr'`). Defaults to no-op locale.
     * @example
     * Locale.ordinal(3, 'en'); // '3rd'
     * Locale.ordinal(3, 'es'); // '3º'
     * Locale.ordinal(3, 'fr'); // '3.'
     * Locale.ordinal(3, 'he'); // '3'
     */
    static ordinal(n, locale) {
      const locale1 = checkLocale(locale || "");
      if (locale1 === "en" || locale1.startsWith("ashkenazi")) {
        return getEnOrdinal(n);
      } else if (_Locale.isHebrewLocale(locale1)) {
        return String(n);
      } else if (locale1 === "es") {
        return n + "º";
      }
      return n + ".";
    }
    /**
     * Removes nekudot from Hebrew string
     * @example
     * Locale.hebrewStripNikkud('אֱלוּל'); // 'אלול'
     */
    static hebrewStripNikkud(str) {
      return hebrewStripNikkud(str);
    }
    /**
     * Returns a new `LocaleData` derived from `data` with niqqud (vowel
     * points) stripped from every translation value. The input is not
     * modified.
     *
     * This is the helper used internally to build the `he-x-NoNikud`
     * locale from `he`; call it when registering a derived "no nikud"
     * variant of a custom Hebrew-script locale.
     * @param data locale data to copy
     * @returns a new `LocaleData` with niqqud removed
     * @see {@link Locale.hebrewStripNikkud}
     * @example
     * import {Locale} from '@hebcal/hdate';
     * const withNikud = {
     *   headers: {},
     *   contexts: {'': {Elul: ['אֱלוּל']}},
     * };
     * const stripped = Locale.copyLocaleNoNikud(withNikud);
     * stripped.contexts[''].Elul[0];   // 'אלול'
     * withNikud.contexts[''].Elul[0];  // 'אֱלוּל' (input unchanged)
     */
    static copyLocaleNoNikud(data) {
      const strs = data.contexts[""];
      const m = {};
      for (const [key, val] of Object.entries(strs)) {
        m[key] = [hebrewStripNikkud(val[0])];
      }
      return {
        headers: data.headers,
        contexts: { "": m }
      };
    }
    /**
     * Returns true if `locale` is a Hebrew locale (i.e. `he` or `he-x-NoNikud`)
     * @example
     * Locale.isHebrewLocale('he');           // true
     * Locale.isHebrewLocale('he-x-NoNikud'); // true
     * Locale.isHebrewLocale('en');           // false
     */
    static isHebrewLocale(locale) {
      if (typeof locale !== "string") {
        return false;
      }
      locale = alias[locale] || locale;
      locale = locale.toLowerCase();
      return locale.startsWith("he");
    }
  };
  Locale.addLocale("en", noopLocale);
  Locale.addLocale("ashkenazi", ashkenazi_po_default);
  Locale.addLocale("he", he_po_default);
  var poHeNoNikud = Locale.copyLocaleNoNikud(he_po_default);
  Locale.addLocale("he-x-NoNikud", poHeNoNikud);

  // node_modules/@hebcal/hdate/dist/esm/hdate.js
  function mod2(x, y) {
    return x - y * Math.floor(x / y);
  }
  function isSimpleHebrewDate2(obj) {
    return obj.yy !== void 0;
  }
  var UNITS_DAY = "day";
  var UNITS_WEEK = "week";
  var UNITS_MONTH = "month";
  var UNITS_YEAR = "year";
  var HDate = class _HDate {
    /**
     * Create a Hebrew date. There are 3 basic forms for the `HDate()` constructor.
     *
     * 1. No parameters - represents the current Hebrew date at time of instantiation
     * 2. One parameter
     *    * `Date` - represents the Hebrew date corresponding to the Gregorian date using
     *       local time. Hours, minutes, seconds and milliseconds are ignored.
     *    * `HDate` - clones a copy of the given Hebrew date
     *    * `number` - Converts absolute R.D. days to Hebrew date.
     *       R.D. 1 == the imaginary date January 1, 1 (Gregorian)
     * 3. Three parameters: Hebrew day, Hebrew month, Hebrew year. Hebrew day should
     *    be a number between 1-30, Hebrew month can be a number or string, and
     *    Hebrew year is always a number.
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     *
     * const hd1 = new HDate();
     * const hd2 = new HDate(new Date(2008, 10, 13));
     * const hd3 = new HDate(15, 'Cheshvan', 5769);
     * const hd4 = new HDate(15, months.CHESHVAN, 5769);
     * const hd5 = new HDate(733359); // ==> 15 Cheshvan 5769
     * const monthName = 'אייר';
     * const hd6 = new HDate(5, monthName, 5773);
     * @param [day] - Day of month (1-30) if a `number`.
     *   If a `Date` is specified, represents the Hebrew date corresponding to the
     *   Gregorian date using local time.
     *   If an `HDate` is specified, clones a copy of the given Hebrew date.
     * @param [month] - Hebrew month of year (1=NISAN, 7=TISHREI)
     * @param [year] - Hebrew year
     */
    constructor(day, month, year) {
      /** Hebrew year, 1-9999 */
      __publicField(this, "yy");
      /** Hebrew month of year (1=NISAN, 7=TISHREI) */
      __publicField(this, "mm");
      /** Hebrew day within the month (1-30) */
      __publicField(this, "dd");
      /** absolute Rata Die (R.D.) days */
      __publicField(this, "rd");
      if (arguments.length === 2 || arguments.length > 3) {
        throw new TypeError("HDate constructor requires 0, 1 or 3 arguments");
      }
      if (arguments.length === 3) {
        this.dd = this.mm = 1;
        const yy = typeof year === "string" ? parseInt(year, 10) : year;
        if (isNaN(yy)) {
          throw new TypeError(`HDate called with bad year: ${year}`);
        }
        this.yy = yy;
        setMonth(this, month);
        const dd = typeof day === "string" ? parseInt(day, 10) : day;
        if (isNaN(dd)) {
          throw new TypeError(`HDate called with bad day: ${day}`);
        }
        setDate(this, dd);
      } else {
        if (day === void 0 || day === null) {
          day = /* @__PURE__ */ new Date();
        }
        const abs0 = typeof day === "number" && !isNaN(day) ? day : isDate(day) ? greg2abs(day) : isSimpleHebrewDate2(day) ? day : null;
        if (abs0 === null) {
          throw new TypeError(`HDate called with bad arg: ${day}`);
        }
        const isNumber = typeof abs0 === "number";
        const d2 = isNumber ? abs2hebrew(abs0) : abs0;
        this.yy = d2.yy;
        this.mm = d2.mm;
        this.dd = d2.dd;
        if (isNumber) {
          this.rd = abs0;
        }
      }
    }
    /**
     * Returns the Hebrew year of this Hebrew date
     * @returns an integer >= 1
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.getFullYear(); // 5769
     */
    getFullYear() {
      return this.yy;
    }
    /**
     * Returns `true` if this Hebrew date occurs during a Hebrew leap year
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.isLeapYear(); // false
     */
    isLeapYear() {
      return isLeapYear(this.yy);
    }
    /**
     * Returns the Hebrew month (1=NISAN, 7=TISHREI) of this Hebrew date
     * @returns an integer 1-13
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.getMonth(); // 8
     */
    getMonth() {
      return this.mm;
    }
    /**
     * The Tishrei-based month of this Hebrew date. 1 is Tishrei, 7 is Nisan, 13 is Elul in a leap year
     * @returns an integer 1-13
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.getTishreiMonth(); // 2
     */
    getTishreiMonth() {
      const nummonths = monthsInYear(this.getFullYear());
      return (this.getMonth() + nummonths - 6) % nummonths || nummonths;
    }
    /**
     * Number of days in the month of this Hebrew date (29 or 30)
     * @returns an integer 29-30
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.daysInMonth(); // 29
     */
    daysInMonth() {
      return daysInMonth(this.getMonth(), this.getFullYear());
    }
    /**
     * Gets the day within the month (1-30)
     * @returns an integer 1-30
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.getDate(); // 15
     */
    getDate() {
      return this.dd;
    }
    /**
     * Returns the day of the week for this Hebrew date,
     * where 0 represents Sunday, 1 represents Monday, 6 represents Saturday.
     *
     * For the day of the month, see `getDate()`
     * @returns an integer 0-6
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.getDay(); // 4 (Thursday)
     */
    getDay() {
      return mod2(this.abs(), 7);
    }
    /**
     * Converts this Hebrew date to the corresponding Gregorian date.
     *
     * The returned `Date` object will be in the local (i.e. host system) time zone.
     * Hours, minutes, seconds and milliseconds will all be zero.
     *
     * Note that this function returns the daytime portion of the date.
     * For example, the 15th of Cheshvan 5769 began at sundown on
     * 12 November 2008 and continues through 13 November 2008. This
     * function would return only the date 13 November 2008.
     * @example
     * const hd = new HDate(15, 'Cheshvan', 5769);
     * const date = hd.greg(); // 13 November 2008
     * const year = date.getFullYear(); // 2008
     * const monthNum = date.getMonth() + 1; // 11
     * const day = date.getDate(); // 13
     */
    greg() {
      return abs2greg(this.abs());
    }
    /**
     * Converts from Hebrew date representation to R.D. (Rata Die) fixed days.
     * R.D. 1 is the imaginary date Monday, January 1, 1 (Gregorian).
     * Note also that R.D. = Julian Date − 1,721,424.5
     * @see {@link https://en.wikipedia.org/wiki/Rata_Die | Rata Die}
     * @example
     * const hd = new HDate(15, 'Cheshvan', 5769);
     * hd.abs(); // 733359
     */
    abs() {
      if (typeof this.rd !== "number") {
        this.rd = hebrew2abs(this.yy, this.mm, this.dd);
      }
      return this.rd;
    }
    /**
     * Converts Hebrew date to R.D. (Rata Die) fixed days.
     * R.D. 1 is the imaginary date Monday, January 1, 1 on the Gregorian
     * Calendar.
     * @param year Hebrew year
     * @param month Hebrew month (1=NISAN, 7=TISHREI)
     * @param day Hebrew date (1-30)
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     * HDate.hebrew2abs(5769, months.CHESHVAN, 15); // 733359
     */
    static hebrew2abs(year, month, day) {
      return hebrew2abs(year, month, day);
    }
    /**
     * Returns a transliterated Hebrew month name, e.g. `'Elul'` or `'Cheshvan'`.
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.getMonthName(); // 'Cheshvan'
     */
    getMonthName() {
      return getMonthName(this.getMonth(), this.getFullYear());
    }
    /**
     * Renders this Hebrew date as a translated or transliterated string,
     * including ordinal e.g. `'15th of Cheshvan, 5769'`.
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     *
     * const hd = new HDate(15, months.CHESHVAN, 5769);
     * console.log(hd.render('en')); // '15th of Cheshvan, 5769'
     * console.log(hd.render('he')); // '15 חֶשְׁוָן, 5769'
     * console.log(hd.render('en', false)); // '15th of Cheshvan'
     * console.log(hd.render('he', false)); // '15 חֶשְׁוָן'
     * @param [locale] Optional locale name (defaults to active locale).
     * @param [showYear=true] Display year (defaults to true).
     * @see {@link Locale}
     */
    render(locale, showYear = true) {
      const locale0 = locale || "en";
      const day = this.getDate();
      const monthName0 = Locale.gettext(this.getMonthName(), locale0);
      const monthName = monthName0.replaceAll("'", "’");
      const nth = Locale.ordinal(day, locale0);
      const dayOf = getDayOfTranslation(locale0);
      const dateStr = `${nth}${dayOf} ${monthName}`;
      if (showYear) {
        const fullYear = this.getFullYear();
        return `${dateStr}, ${fullYear}`;
      } else {
        return dateStr;
      }
    }
    /**
     * Renders this Hebrew date in Hebrew gematriya, regardless of locale.
     * @param suppressNikud - suppress nekudot (default false)
     * @param suppressYear - suppress Hebrew year (default false)
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     * const hd = new HDate(15, months.CHESHVAN, 5769);
     * hd.renderGematriya(); // 'ט״ו חֶשְׁוָן תשס״ט'
     * hd.renderGematriya(true); // 'ט״ו חשון תשס״ט'
     * hd.renderGematriya(false, true); // 'ט״ו חֶשְׁוָן'
     */
    renderGematriya(suppressNikud = false, suppressYear = false) {
      const d2 = this.getDate();
      const locale = suppressNikud ? "he-x-NoNikud" : "he";
      const m = Locale.gettext(this.getMonthName(), locale);
      const prefix = gematriya(d2) + " " + m;
      if (suppressYear) {
        return prefix;
      }
      const y = this.getFullYear();
      return prefix + " " + gematriya(y);
    }
    /**
     * Returns an `HDate` corresponding to the specified day of week
     * **before** this Hebrew date.
     *
     * Strictly before: if this date already falls on `dayOfWeek`, the
     * previous occurrence a week earlier is returned.
     * @example
     * const wed = new HDate(new Date('Wednesday February 19, 2014'));
     * wed.before(6).greg().toDateString(); // 'Sat Feb 15 2014'
     * @param dayOfWeek day of week: Sunday=0, Saturday=6
     * @returns a new `HDate`; the original is not modified
     */
    before(dayOfWeek) {
      return onOrBefore(dayOfWeek, this, -1);
    }
    /**
     * Returns an `HDate` corresponding to the specified day of week
     * **on or before** this Hebrew date
     * @example
     * const wed = new HDate(new Date('Wednesday February 19, 2014'));
     * const sat = new HDate(new Date('Saturday February 22, 2014'));
     * const sun = new HDate(new Date('Sunday February 23, 2014'));
     * wed.onOrBefore(6).greg().toDateString(); // 'Sat Feb 15 2014'
     * sat.onOrBefore(6).greg().toDateString(); // 'Sat Feb 22 2014'
     * sun.onOrBefore(6).greg().toDateString(); // 'Sat Feb 22 2014'
     * @param dayOfWeek day of week: Sunday=0, Saturday=6
     * @returns a new `HDate`; the original is not modified
     */
    onOrBefore(dayOfWeek) {
      return onOrBefore(dayOfWeek, this, 0);
    }
    /**
     * Returns an `HDate` corresponding to the specified day of week
     * **nearest** to this Hebrew date.
     *
     * Ties are broken forward: a date exactly 3 days from `dayOfWeek` in
     * both directions resolves to the later one.
     * @example
     * const wed = new HDate(new Date('Wednesday February 19, 2014'));
     * const tue = new HDate(new Date('Tuesday February 18, 2014'));
     * wed.nearest(6).greg().toDateString(); // 'Sat Feb 22 2014'
     * tue.nearest(6).greg().toDateString(); // 'Sat Feb 15 2014'
     * @param dayOfWeek day of week: Sunday=0, Saturday=6
     * @returns a new `HDate`; the original is not modified
     */
    nearest(dayOfWeek) {
      return onOrBefore(dayOfWeek, this, 3);
    }
    /**
     * Returns an `HDate` corresponding to the specified day of week
     * **on or after** this Hebrew date
     * @example
     * const wed = new HDate(new Date('Wednesday February 19, 2014'));
     * const sat = new HDate(new Date('Saturday February 22, 2014'));
     * const sun = new HDate(new Date('Sunday February 23, 2014'));
     * wed.onOrAfter(6).greg().toDateString(); // 'Sat Feb 22 2014'
     * sat.onOrAfter(6).greg().toDateString(); // 'Sat Feb 22 2014'
     * sun.onOrAfter(6).greg().toDateString(); // 'Sat Mar 01 2014'
     * @param dayOfWeek day of week: Sunday=0, Saturday=6
     * @returns a new `HDate`; the original is not modified
     */
    onOrAfter(dayOfWeek) {
      return onOrBefore(dayOfWeek, this, 6);
    }
    /**
     * Returns an `HDate` corresponding to the specified day of week
     * **after** this Hebrew date.
     *
     * Strictly after: if this date already falls on `dayOfWeek`, the next
     * occurrence a week later is returned.
     * @example
     * const wed = new HDate(new Date('Wednesday February 19, 2014'));
     * const sat = new HDate(new Date('Saturday February 22, 2014'));
     * const sun = new HDate(new Date('Sunday February 23, 2014'));
     * wed.after(6).greg().toDateString(); // 'Sat Feb 22 2014'
     * sat.after(6).greg().toDateString(); // 'Sat Mar 01 2014'
     * sun.after(6).greg().toDateString(); // 'Sat Mar 01 2014'
     * @param dayOfWeek day of week: Sunday=0, Saturday=6
     * @returns a new `HDate`; the original is not modified
     */
    after(dayOfWeek) {
      return onOrBefore(dayOfWeek, this, 7);
    }
    /**
     * Returns the next Hebrew date
     * @returns a new `HDate` one day later; the original is not modified
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.next().toString(); // '16 Cheshvan 5769'
     */
    next() {
      return new _HDate(this.abs() + 1);
    }
    /**
     * Returns the previous Hebrew date
     * @returns a new `HDate` one day earlier; the original is not modified
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.prev().toString(); // '14 Cheshvan 5769'
     */
    prev() {
      return new _HDate(this.abs() - 1);
    }
    /**
     * Returns a cloned `HDate` object with a specified amount of time added
     *
     * Units are case insensitive, and support plural and short forms.
     * Note, short forms are case sensitive.
     *
     * | Unit | Shorthand | Description
     * | --- | --- | --- |
     * | `day` | `d` | days |
     * | `week` | `w` | weeks |
     * | `month` | `M` | months |
     * | `year` | `y` | years |
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     *
     * const hd1 = new HDate(15, months.CHESHVAN, 5769);
     * hd1.add(7, 'd').toString();     // '22 Cheshvan 5769'
     * hd1.add(1, 'weeks').toString(); // '22 Cheshvan 5769'
     * hd1.add(1, 'year').toString();  // '15 Cheshvan 5770'
     * @param amount number of units to add (negative values subtract)
     * @param [units=d] unit of time, defaults to days
     * @returns a new `HDate`; the original is not modified
     * @throws {TypeError} if `units` is not a recognized unit of time
     */
    add(amount, units = "d") {
      amount = typeof amount === "string" ? parseInt(amount, 10) : amount;
      if (!amount) {
        return new _HDate(this);
      }
      units = standardizeUnits(units);
      if (units === UNITS_DAY) {
        return new _HDate(this.abs() + amount);
      } else if (units === UNITS_WEEK) {
        return new _HDate(this.abs() + 7 * amount);
      } else if (units === UNITS_YEAR) {
        return new _HDate(this.getDate(), this.getMonth(), this.getFullYear() + amount);
      } else {
        let hd = new _HDate(this);
        const sign = amount > 0 ? 1 : -1;
        amount = Math.abs(amount);
        for (let i = 0; i < amount; i++) {
          hd = new _HDate(hd.abs() + sign * hd.daysInMonth());
        }
        return hd;
      }
    }
    /**
     * Returns a cloned `HDate` object with a specified amount of time subracted
     *
     * Units are case insensitive, and support plural and short forms.
     * Note, short forms are case sensitive.
     *
     * | Unit | Shorthand | Description
     * | --- | --- | --- |
     * | `day` | `d` | days |
     * | `week` | `w` | weeks |
     * | `month` | `M` | months |
     * | `year` | `y` | years |
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     *
     * const hd1 = new HDate(15, months.CHESHVAN, 5769);
     * hd1.subtract(1, 'weeks').toString(); // '8 Cheshvan 5769'
     * hd1.subtract(3, 'M').toString();     // '16 Av 5768'
     * @param amount number of units to subtract (negative values add)
     * @param [units=d] unit of time, defaults to days
     * @returns a new `HDate`; the original is not modified
     * @throws {TypeError} if `units` is not a recognized unit of time
     */
    subtract(amount, units = "d") {
      return this.add(amount * -1, units);
    }
    /**
     * Returns the difference in days between the two given HDates.
     *
     * The result is positive if `this` date is comes chronologically
     * after the `other` date, and negative
     * if the order of the two dates is reversed.
     *
     * The result is zero if the two dates are identical.
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     *
     * const hd1 = new HDate(25, months.KISLEV, 5770);
     * const hd2 = new HDate(15, months.CHESHVAN, 5769);
     * const days = hd1.deltaDays(hd2); // 394
     * @param other Hebrew date to compare
     */
    deltaDays(other) {
      return this.abs() - other.abs();
    }
    /**
     * Compares this Hebrew date to another date, returning `true` if the dates match.
     * @param other Hebrew date to compare
     * @example
     * const hd1 = new HDate(new Date(2008, 10, 13));
     * const hd2 = new HDate(15, 'Cheshvan', 5769);
     * hd1.isSameDate(hd2); // true
     */
    isSameDate(other) {
      return this.yy === other.yy && this.mm === other.mm && this.dd === other.dd;
    }
    /**
     * Returns a string representation of this Hebrew date using English transliterations
     * @example
     * const hd = new HDate(new Date(2008, 10, 13)); // 15 Cheshvan 5769
     * hd.toString(); // '15 Cheshvan 5769'
     */
    toString() {
      const day = this.getDate();
      const fullYear = this.getFullYear();
      const monthName = this.getMonthName();
      return `${day} ${monthName} ${fullYear}`;
    }
    /**
     * Returns true if Hebrew year is a leap year
     * @param year Hebrew year
     * @example
     * HDate.isLeapYear(5783); // false
     * HDate.isLeapYear(5784); // true
     */
    static isLeapYear(year) {
      return isLeapYear(year);
    }
    /**
     * Number of months in this Hebrew year (either 12 or 13 depending on leap year)
     * @param year Hebrew year
     * @example
     * HDate.monthsInYear(5783); // 12
     * HDate.monthsInYear(5784); // 13
     */
    static monthsInYear(year) {
      return monthsInYear(year);
    }
    /**
     * Number of days in Hebrew month in a given year (29 or 30)
     * @param month Hebrew month (e.g. months.TISHREI)
     * @param year Hebrew year
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     * HDate.daysInMonth(months.CHESHVAN, 5769); // 29
     */
    static daysInMonth(month, year) {
      return daysInMonth(month, year);
    }
    /**
     * Returns a transliterated string name of Hebrew month in year,
     * for example 'Elul' or 'Cheshvan'.
     * @param month Hebrew month (e.g. months.TISHREI)
     * @param year Hebrew year
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     * HDate.getMonthName(months.CHESHVAN, 5769); // 'Cheshvan'
     */
    static getMonthName(month, year) {
      return getMonthName(month, year);
    }
    /**
     * Returns the Hebrew month number (NISAN=1, TISHREI=7)
     * @param month A number, or Hebrew month name string
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     * HDate.monthNum(months.CHESHVAN); // 8
     * HDate.monthNum('Cheshvan'); // 8
     * HDate.monthNum('חשון'); // 8
     */
    static monthNum(month) {
      if (typeof month === "number") {
        if (isNaN(month) || month > 14) {
          throw new RangeError(`bad monthNum: ${month}`);
        }
        return month;
      }
      if (typeof month !== "string") {
        throw new TypeError(`bad monthNum: ${month}`);
      }
      return month.charCodeAt(0) >= 48 && month.charCodeAt(0) <= 57 ? parseInt(month, 10) : monthFromName(month);
    }
    /**
     * Number of days in the Hebrew year.
     * Regular years can have 353, 354, or 355 days.
     * Leap years can have 383, 384, or 385 days.
     * @param year Hebrew year
     * @example
     * HDate.daysInYear(5783); // 355
     * HDate.daysInYear(5784); // 383
     */
    static daysInYear(year) {
      return daysInYear(year);
    }
    /**
     * true if Cheshvan is long in Hebrew year
     * @param year Hebrew year
     * @example
     * HDate.longCheshvan(5783); // true
     * HDate.longCheshvan(5784); // false
     */
    static longCheshvan(year) {
      return longCheshvan(year);
    }
    /**
     * true if Kislev is short in Hebrew year
     * @param year Hebrew year
     * @example
     * HDate.shortKislev(5783); // false
     * HDate.shortKislev(5784); // true
     */
    static shortKislev(year) {
      return shortKislev(year);
    }
    /**
     * Converts Hebrew month string name to numeric
     * @example
     * import {HDate, months} from '@hebcal/hdate';
     * HDate.monthFromName(months.CHESHVAN); // 8
     * HDate.monthFromName('Cheshvan'); // 8
     * HDate.monthFromName('חשון'); // 8
     */
    static monthFromName(monthName) {
      return monthFromName(monthName);
    }
    /**
     * Convenience function for determining the R.D. date
     * near a specified R.D. date, corresponding to the specified day of week.
     *
     * Note: Applying this function to d+6 gives us the `dayOfWeek` on or after an
     * absolute day d. Similarly, applying it to d+3 gives the `dayOfWeek` nearest to
     * absolute date d, applying it to d-1 gives the `dayOfWeek` previous to absolute
     * date d, and applying it to d+7 gives the `dayOfWeek` following absolute date d.
     *
     * The instance methods {@link HDate.before}, {@link HDate.onOrBefore},
     * {@link HDate.nearest}, {@link HDate.onOrAfter} and {@link HDate.after}
     * wrap this with those offsets already applied.
     * @param dayOfWeek day of week: Sunday=0, Saturday=6
     * @param absdate R.D. number of days
     * @returns R.D. number of days
     * @example
     * import {HDate} from '@hebcal/hdate';
     * // 733359 is Thursday 13 November 2008
     * HDate.dayOnOrBefore(6, 733359); // 733354 (Saturday 8 November 2008)
     * HDate.dayOnOrBefore(6, 733359 + 6); // 733361 (Saturday 15 November 2008)
     */
    static dayOnOrBefore(dayOfWeek, absdate) {
      return absdate - mod2(absdate - dayOfWeek, 7);
    }
    /**
     * Tests if the object is an instance of `HDate`
     * @example
     * HDate.isHDate(new HDate()); // true
     * HDate.isHDate(new Date()); // false
     * HDate.isHDate(null); // false
     * HDate.isHDate(12345); // false
     * HDate.isHDate('15 Cheshvan 5769'); // false
     */
    static isHDate(obj) {
      if (typeof obj !== "object" || obj === null) {
        return false;
      }
      const hd = obj;
      return typeof hd.yy === "number" && typeof hd.mm === "number" && typeof hd.dd === "number" && typeof hd.greg === "function" && typeof hd.abs === "function";
    }
    /**
     * Construct a new instance of `HDate` from a Gematriya-formatted string.
     *
     * The string must have the form day-month-year, with the month name
     * written in Hebrew script (nikud optional, an optional bet prefix
     * allowed). A year below 1000 is assumed to omit the thousands and has
     * `currentThousands` added to it.
     * @param str Hebrew date in gematriya, e.g. `'כ״ז בְּתַמּוּז תשפ״ג'`
     * @param [currentThousands=5000] added to a year below 1000
     * @returns the parsed Hebrew date
     * @throws {TypeError} if `str` is not a string
     * @throws {RangeError} if `str` is not 3 or 4 space-separated parts,
     *   or the month name is not recognized
     * @example
     * HDate.fromGematriyaString('כ״ז בְּתַמּוּז תשפ״ג').toString(); // '27 Tamuz 5783'
     * HDate.fromGematriyaString('כ׳ סיון תש״ד').toString(); // '20 Sivan 5704'
     * HDate.fromGematriyaString('ה׳ אִיָיר תש״ח').toString(); // '5 Iyyar 5708'
     */
    static fromGematriyaString(str, currentThousands = 5e3) {
      if (typeof str !== "string") {
        throw new TypeError(`bad gematriya str: ${str}`);
      }
      const parts = str.split(" ").filter((x) => x.length !== 0);
      const numParts = parts.length;
      if (numParts !== 3 && numParts !== 4) {
        throw new RangeError(`cannot parse gematriya str: "${str}"`);
      }
      const day = gematriyaStrToNum(parts[0]);
      const monthStr = numParts === 3 ? parts[1] : parts[1] + " " + parts[2];
      const month = monthFromName(monthStr);
      const yearStr = numParts === 3 ? parts[2] : parts[3];
      let year = gematriyaStrToNum(yearStr);
      if (year < 1e3) {
        year += currentThousands;
      }
      return new _HDate(day, month, year);
    }
  };
  function standardizeUnits(units) {
    switch (units) {
      case "d":
        return UNITS_DAY;
      case "w":
        return UNITS_WEEK;
      case "M":
        return UNITS_MONTH;
      case "y":
        return UNITS_YEAR;
    }
    const str = String(units || "").toLowerCase().replace(/s$/, "");
    switch (str) {
      case UNITS_DAY:
      case UNITS_WEEK:
      case UNITS_MONTH:
      case UNITS_YEAR:
        return str;
    }
    throw new TypeError(`Invalid units '${units}'`);
  }
  function getDayOfTranslation(locale) {
    switch (locale) {
      case "en":
      case "s":
      case "a":
      case "ashkenazi":
        return " of";
      default:
        break;
    }
    const ofStr = Locale.lookupTranslation("of", locale);
    if (ofStr) {
      return " " + ofStr;
    }
    if (locale.startsWith("ashkenazi")) {
      return " of";
    }
    return "";
  }
  function setMonth(hd, month) {
    hd.mm = HDate.monthNum(month);
    fix(hd);
    return hd;
  }
  function setDate(hd, date) {
    hd.dd = date;
    fix(hd);
    return hd;
  }
  function fix(hd) {
    fixMonth(hd);
    fixDate(hd);
  }
  function fixDate(hd) {
    if (hd.dd < 1) {
      if (hd.mm === months.TISHREI) {
        hd.yy -= 1;
      }
      hd.dd += daysInMonth(hd.mm, hd.yy);
      hd.mm -= 1;
      fix(hd);
    }
    if (hd.dd > daysInMonth(hd.mm, hd.yy)) {
      if (hd.mm === months.ELUL) {
        hd.yy += 1;
      }
      hd.dd -= daysInMonth(hd.mm, hd.yy);
      if (hd.mm === monthsInYear(hd.yy)) {
        hd.mm = 1;
      } else {
        hd.mm += 1;
      }
      fix(hd);
    }
    fixMonth(hd);
  }
  function fixMonth(hd) {
    if (hd.mm === months.ADAR_II && !hd.isLeapYear()) {
      hd.mm -= 1;
      fix(hd);
    } else if (hd.mm < 1) {
      hd.mm += monthsInYear(hd.yy);
      hd.yy -= 1;
      fix(hd);
    } else if (hd.mm > monthsInYear(hd.yy)) {
      hd.mm -= monthsInYear(hd.yy);
      hd.yy += 1;
      fix(hd);
    }
    delete hd.rd;
  }
  function onOrBefore(day, t, offset) {
    return new HDate(HDate.dayOnOrBefore(day, t.abs() + offset));
  }

  // node_modules/@hebcal/hdate/dist/esm/anniversaryHDate.js
  function yahrzeit(hyear, date) {
    const hd = getYahrzeitHD(hyear, date);
    return hd && new HDate(hd);
  }
  function birthdayOrAnniversary(hyear, date) {
    const hd = getBirthdayHD(hyear, date);
    return hd && new HDate(hd);
  }

  // node_modules/@hebcal/core/dist/esm/ashkenazi.po.js
  var poAshkenazi = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "und-x-ashkenaz" }, "contexts": { "": { "Shabbat": ["Shabbos"], "Achrei Mot": ["Achrei Mos"], "Bechukotai": ["Bechukosai"], "Beha'alotcha": ["Beha’aloscha"], "Bereshit": ["Bereshis"], "Chukat": ["Chukas"], "Erev Shavuot": ["Erev Shavuos"], "Erev Sukkot": ["Erev Sukkos"], "Ki Tavo": ["Ki Savo"], "Ki Teitzei": ["Ki Seitzei"], "Ki Tisa": ["Ki Sisa"], "Matot": ["Matos"], "Pesach Shabbat Chol ha-Moed": ["Pesach Shabbos Chol ha-Moed"], "Purim Katan": ["Purim Koton"], "Rosh Hashana LaBehemot": ["Rosh Hashana LaBeheimos"], "Shabbat Chazon": ["Shabbos Chazon"], "Shabbat HaChodesh": ["Shabbos HaChodesh"], "Shabbat HaGadol": ["Shabbos HaGadol"], "Shabbat Nachamu": ["Shabbos Nachamu"], "Shabbat Parah": ["Shabbos Parah"], "Shabbat Shekalim": ["Shabbos Shekalim"], "Shabbat Shuva": ["Shabbos Shuvah"], "Shabbat Zachor": ["Shabbos Zachor"], "Shavuot": ["Shavuos"], "Shavuot I": ["Shavuos I"], "Shavuot II": ["Shavuos II"], "Shemot": ["Shemos"], "Shmini Atzeret": ["Shmini Atzeres"], "Simchat Torah": ["Simchas Torah"], "Sukkot": ["Sukkos"], "Sukkot I": ["Sukkos I"], "Sukkot II": ["Sukkos II"], "Sukkot II (CH''M)": ["Sukkos II (CH’’M)"], "Sukkot III (CH''M)": ["Sukkos III (CH’’M)"], "Sukkot IV (CH''M)": ["Sukkos IV (CH’’M)"], "Sukkot V (CH''M)": ["Sukkos V (CH’’M)"], "Sukkot VI (CH''M)": ["Sukkos VI (CH’’M)"], "Sukkot VII (Hoshana Raba)": ["Sukkos VII (Hoshana Raba)"], "Sukkot Shabbat Chol ha-Moed": ["Sukkos Shabbos Chol ha-Moed"], "Ta'anit Bechorot": ["Ta’anis Bechoros"], "Ta'anit BeHaB": ["Ta’anis BeHaB"], "Ta'anit Esther": ["Ta’anis Esther"], "Toldot": ["Toldos"], "Vaetchanan": ["Vaeschanan"], "Yitro": ["Yisro"], "Vezot Haberakhah": ["Vezos Haberakhah"], "Parashat": ["Parshas"], "Leil Selichot": ["Leil Selichos"], "Shabbat Mevarchim Chodesh": ["Shabbos Mevorchim Chodesh"], "Shabbat Shirah": ["Shabbos Shirah"], "Asara B'Tevet": ["Asara B’Teves"], "Birkat Hachamah": ["Birkas HaChamah"], "Birkat HaChamah": ["Birkas HaChamah"], "Shushan Purim Katan": ["Shushan Purim Koton"], "Alot HaShachar": ["Alos HaShachar"], "Misheyakir": ["Misheyakir"], "Misheyakir Machmir": ["Misheyakir Machmir"], "Sunrise": ["Sunrise"], "Kriat Shema, sof zeman": ["Krias Shema, sof zman"], "Tefilah, sof zeman": ["Tefilah, sof zman"], "Kriat Shema, sof zeman (MGA)": ["Krias Shema, sof zman (MGA)"], "Kriat Shema, sof zeman (GRA)": ["Krias Shema, sof zman (GRA)"], "Tefilah, sof zeman (MGA)": ["Tefilah, sof zman (MGA)"], "Tefilah, sof zeman (GRA)": ["Tefilah, sof zman (GRA)"], "Chatzot HaLailah": ["Chatzos HaLailah"], "Chatzot HaYom": ["Chatzos"], "Chatzot hayom": ["Chatzos"], "Mincha Gedolah": ["Mincha Gedolah"], "Mincha Ketanah": ["Mincha Ketanah"], "Plag HaMincha": ["Plag HaMincha"], "Sunset": ["Sunset"], "Bein HaShemashot": ["Bein HaShemashos"], "Tzeit HaKochavim": ["Tzeis HaKochavim"], "Latest Kiddush Levana": ["Latest Kiddush Levanah"] } } };

  // node_modules/@hebcal/core/dist/esm/he.po.js
  var poHe = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "he_IL" }, "contexts": { "": { "Shabbat": ["שַׁבָּת"], "Parashat": ["פָּרָשַׁת"], "Achrei Mot": ["אַחֲרֵי מוֹת"], "Balak": ["בָּלָק"], "Bamidbar": ["בְּמִדְבַּר"], "Bechukotai": ["בְּחֻקֹּתַי"], "Beha'alotcha": ["בְּהַעֲלֹתְךָ"], "Behar": ["בְּהַר"], "Bereshit": ["בְּרֵאשִׁית"], "Beshalach": ["בְּשַׁלַּח"], "Bo": ["בֹּא"], "Chayei Sara": ["חַיֵּי שָֹרָה"], "Chukat": ["חֻקַּת"], "Devarim": ["דְּבָרִים"], "Eikev": ["עֵקֶב"], "Emor": ["אֱמוֹר"], "Ha'azinu": ["הַאֲזִינוּ"], "Kedoshim": ["קְדֹשִׁים"], "Ki Tavo": ["כִּי־תָבוֹא"], "Ki Teitzei": ["כִּי־תֵצֵא"], "Ki Tisa": ["כִּי תִשָּׂא"], "Korach": ["קֹרַח"], "Lech-Lecha": ["לֶךְ־לְךָ"], "Masei": ["מַסְעֵי"], "Matot": ["מַטּוֹת"], "Metzora": ["מְצֹרָע"], "Miketz": ["מִקֵּץ"], "Mishpatim": ["מִשְׁפָּטִים"], "Nasso": ["נָשׂא"], "Nitzavim": ["נִצָּבִים"], "Noach": ["נֹחַ"], "Pekudei": ["פְקוּדֵי"], "Pinchas": ["פִּינְחָס"], "Re'eh": ["רְאֵה"], "Sh'lach": ["שְׁלַח־לְךָ"], "Shemot": ["שְׁמוֹת"], "Shmini": ["שְּׁמִינִי"], "Shoftim": ["שׁוֹפְטִים"], "Tazria": ["תַזְרִיעַ"], "Terumah": ["תְּרוּמָה"], "Tetzaveh": ["תְּצַוֶּה"], "Toldot": ["תּוֹלְדוֹת"], "Tzav": ["צַו"], "Vaera": ["וָאֵרָא"], "Vaetchanan": ["וָאֶתְחַנַּן"], "Vayakhel": ["וַיַּקְהֵל"], "Vayechi": ["וַיְחִי"], "Vayeilech": ["וַיֵּלֶךְ"], "Vayera": ["וַיֵּרָא"], "Vayeshev": ["וַיֵּשֶׁב"], "Vayetzei": ["וַיֵּצֵא"], "Vayigash": ["וַיִּגַּשׁ"], "Vayikra": ["וַיִּקְרָא"], "Vayishlach": ["וַיִּשְׁלַח"], "Vezot Haberakhah": ["וְזֹאת הַבְּרָכָה"], "Yitro": ["יִתְרוֹ"], "Asara B'Tevet": ["עֲשָׂרָה בְּטֵבֵת"], "Candle lighting": ["הַדְלָקַת נֵרוֹת"], "Chanukah": ["חֲנוּכָּה"], "Chanukah: 1 Candle": ["חֲנוּכָּה: א׳ נֵר"], "Chanukah: 2 Candles": ["חֲנוּכָּה: ב׳ נֵרוֹת"], "Chanukah: 3 Candles": ["חֲנוּכָּה: ג׳ נֵרוֹת"], "Chanukah: 4 Candles": ["חֲנוּכָּה: ד׳ נֵרוֹת"], "Chanukah: 5 Candles": ["חֲנוּכָּה: ה׳ נֵרוֹת"], "Chanukah: 6 Candles": ["חֲנוּכָּה: ו׳ נֵרוֹת"], "Chanukah: 7 Candles": ["חֲנוּכָּה: ז׳ נֵרוֹת"], "Chanukah: 8 Candles": ["חֲנוּכָּה: ח׳ נֵרוֹת"], "Chanukah: 8th Day": ["חֲנוּכָּה: יוֹם ח׳"], "Days of the Omer": ["סְפִירַת הָעוֹמֶר"], "Omer": ["עוֹמֶר"], "day of the Omer": ["בָּעוֹמֶר"], "Erev Pesach": ["עֶרֶב פֶּסַח"], "Erev Purim": ["עֶרֶב פּוּרִים"], "Erev Rosh Hashana": ["עֶרֶב רֹאשׁ הַשָּׁנָה"], "Erev Shavuot": ["עֶרֶב שָׁבוּעוֹת"], "Erev Simchat Torah": ["עֶרֶב שִׂמְחַת תּוֹרָה"], "Erev Sukkot": ["עֶרֶב סֻכּוֹת"], "Erev Tish'a B'Av": ["עֶרֶב תִּשְׁעָה בְּאָב"], "Erev Yom Kippur": ["עֶרֶב יוֹם כִּפּוּר"], "Havdalah": ["הַבְדָּלָה"], "Lag BaOmer": ["ל״ג בָּעוֹמֶר"], "Leil Selichot": ["סְלִיחוֹת"], "Pesach": ["פֶּסַח"], "Pesach I": ["פֶּסַח א׳"], "Pesach II": ["פֶּסַח ב׳"], "Pesach II (CH''M)": ["פֶּסַח ב׳ (חוה״מ)"], "Pesach III (CH''M)": ["פֶּסַח ג׳ (חוה״מ)"], "Pesach IV (CH''M)": ["פֶּסַח ד׳ (חוה״מ)"], "Pesach Sheni": ["פֶּסַח שֵׁנִי"], "Pesach V (CH''M)": ["פֶּסַח ה׳ (חוה״מ)"], "Pesach VI (CH''M)": ["פֶּסַח ו׳ (חוה״מ)"], "Pesach VII": ["פֶּסַח ז׳"], "Pesach VIII": ["פֶּסַח ח׳"], "Pesach Shabbat Chol ha-Moed": ["שַׁבַּת חֹל הַמּוֹעֵד פֶּסַח"], "Purim": ["פּוּרִים"], "Purim Katan": ["פּוּרִים קָטָן"], "Rosh Chodesh": ["רֹאשׁ חוֹדֶשׁ"], "Rosh Hashana": ["רֹאשׁ הַשָּׁנָה"], "Rosh Hashana I": ["רֹאשׁ הַשָּׁנָה א׳"], "Rosh Hashana II": ["רֹאשׁ הַשָּׁנָה ב׳"], "Shabbat Chazon": ["שַׁבַּת חֲזוֹן"], "Shabbat HaChodesh": ["שַׁבַּת הַחֹדֶשׁ"], "Shabbat HaGadol": ["שַׁבַּת הַגָּדוֹל"], "Shabbat Nachamu": ["שַׁבַּת נַחֲמוּ"], "Shabbat Parah": ["שַׁבַּת פָּרָה"], "Shabbat Shekalim": ["שַׁבַּת שְׁקָלִים"], "Shabbat Shuva": ["שַׁבַּת שׁוּבָה"], "Shabbat Zachor": ["שַׁבַּת זָכוֹר"], "Shavuot": ["שָׁבוּעוֹת"], "Shavuot I": ["שָׁבוּעוֹת א׳"], "Shavuot II": ["שָׁבוּעוֹת ב׳"], "Shmini Atzeret": ["שְׁמִינִי עֲצֶרֶת"], "Shushan Purim": ["שׁוּשָׁן פּוּרִים"], "Sigd": ["חַג הַסִּיגְד"], "Simchat Torah": ["שִׂמְחַת תּוֹרָה"], "Sukkot": ["סֻכּוֹת"], "Sukkot I": ["סֻכּוֹת א׳"], "Sukkot II": ["סֻכּוֹת ב׳"], "Sukkot II (CH''M)": ["סֻכּוֹת ב׳ (חוה״מ)"], "Sukkot III (CH''M)": ["סֻכּוֹת ג׳ (חוה״מ)"], "Sukkot IV (CH''M)": ["סֻכּוֹת ד׳ (חוה״מ)"], "Sukkot V (CH''M)": ["סֻכּוֹת ה׳ (חוה״מ)"], "Sukkot VI (CH''M)": ["סֻכּוֹת ו׳ (חוה״מ)"], "Sukkot VII (Hoshana Raba)": ["סֻכּוֹת ז׳ (הוֹשַׁעְנָא רַבָּה)"], "Sukkot Shabbat Chol ha-Moed": ["שַׁבַּת חֹל הַמּוֹעֵד סֻכּוֹת"], "Ta'anit Bechorot": ["תַּעֲנִית בְּכוֹרוֹת"], "Ta'anit BeHaB": ["תַּעֲנִית בה״ב"], "Ta'anit Esther": ["תַּעֲנִית אֶסְתֵּר"], "Tish'a B'Av": ["תִּשְׁעָה בְּאָב"], "Tu B'Av": ["ט״וּ בְּאָב"], "Tu BiShvat": ["ט״וּ בִּשְׁבָט"], "Tu B'Shvat": ["ט״וּ בִּשְׁבָט"], "Tzom Gedaliah": ["צוֹם גְּדַלְיָה"], "Tzom Tammuz": ["צוֹם י״ז בְּתַמּוּז"], "Yom HaAtzma'ut": ["יוֹם הָעַצְמָאוּת"], "Yom HaShoah": ["יוֹם הַשּׁוֹאָה"], "Yom HaZikaron": ["יוֹם הַזִּכָּרוֹן"], "Yom Kippur": ["יוֹם כִּפּוּר"], "Yom Yerushalayim": ["יוֹם יְרוּשָׁלַיִם"], "Yom HaAliyah": ["יוֹם הַעֲלִיָּה"], "Yom HaAliyah School Observance": ["שְׁמִירָת בֵּית הַסֵפֶר לְיוֹם הַעֲלִיָּה"], "Rosh Chodesh Adar": ["רֹאשׁ חוֹדֶשׁ אֲדָר"], "Rosh Chodesh Adar I": ["רֹאשׁ חוֹדֶשׁ אֲדָר א׳"], "Rosh Chodesh Adar II": ["רֹאשׁ חוֹדֶשׁ אֲדָר ב׳"], "Rosh Chodesh Av": ["רֹאשׁ חוֹדֶשׁ אָב"], "Rosh Chodesh Cheshvan": ["רֹאשׁ חוֹדֶשׁ חֶשְׁוָן"], "Rosh Chodesh Elul": ["רֹאשׁ חוֹדֶשׁ אֱלוּל"], "Rosh Chodesh Iyyar": ["רֹאשׁ חוֹדֶשׁ אִיָּיר"], "Rosh Chodesh Kislev": ["רֹאשׁ חוֹדֶשׁ כִּסְלֵו"], "Rosh Chodesh Nisan": ["רֹאשׁ חוֹדֶשׁ נִיסָן"], "Rosh Chodesh Sh'vat": ["רֹאשׁ חוֹדֶשׁ שְׁבָט"], "Rosh Chodesh Sivan": ["רֹאשׁ חוֹדֶשׁ סִיוָן"], "Rosh Chodesh Tamuz": ["רֹאשׁ חוֹדֶשׁ תַּמּוּז"], "Rosh Chodesh Tammuz": ["רֹאשׁ חוֹדֶשׁ תַּמּוּז"], "Rosh Chodesh Tevet": ["רֹאשׁ חוֹדֶשׁ טֵבֵת"], "min": ["דַּקּוֹת"], "Fast begins": ["תְּחִילַּת הַצוֹם"], "Fast ends": ["סִיּוּם הַצוֹם"], "Rosh Hashana LaBehemot": ["רֹאשׁ הַשָּׁנָה לְמַעְשַׂר בְּהֵמָה"], "Tish'a B'Av (observed)": ["(תִּשְׁעָה בְּאָב (נִדְחָה"], "Shabbat Mevarchim Chodesh": ["שַׁבַּת מְבָרְכִים חוֹדֶשׁ"], "Shabbat Shirah": ["שַׁבַּת שִׁירָה"], "Lovingkindness": ["חֶסֶד"], "Might": ["גְּבוּרָה"], "Beauty": ["תִּפְאֶרֶת"], "Eternity": ["נֶּצַח"], "Splendor": ["הוֹד"], "Foundation": ["יְּסוֹד"], "Majesty": ["מַּלְכוּת"], "day": ["יוֹם"], "Yom Kippur Katan": ["יוֹם כִּפּוּר קָטָן"], "Yizkor": ["יִזְכּוֹר"], "Family Day": ["יוֹם הַמִּשׁפָּחָה"], "Yitzhak Rabin Memorial Day": ["יוֹם הַזִּכָּרוֹן לְיִצְחָק רַבִּין"], "Jabotinsky Day": ["יוֹם זַ׳בּוֹטִינְסְקִי"], "Herzl Day": ["יוֹם הֶרְצְל"], "Ben-Gurion Day": ["יוֹם בֶּן־גּוּרִיּוֹן"], "Hebrew Language Day": ["יוֹם הַשָׂפָה הַעִברִית"], "Birkat Hachamah": ["בִּרְכַּת הַחַמָּה"], "Birkat HaChamah": ["בִּרְכַּת הַחַמָּה"], "Shushan Purim Katan": ["שׁוּשָׁן פּוּרִים קָטָן"], "Purim Meshulash": ["פּוּרִים מְשׁוּלָּשׁ"], "Chag HaBanot": ["חַג הַבָּנוֹת"], "Molad": ["מוֹלָד הָלְּבָנָה"], "chalakim": ["חֲלָקִים"], "Alot HaShachar": ["עֲלוֹת הַשַּׁחַר"], "Misheyakir": ["מִשֶּׁיַּכִּיר"], "Misheyakir Machmir": ["מִשֶּׁיַּכִּיר מַחְמִיר"], "Sunrise": ["נֵץ הַחַמָּה"], "Kriat Shema, sof zeman": ["סוֹף זְמַן קְרִיאַת שְׁמַע"], "Tefilah, sof zeman": ["סוֹף זְמַן תְּפִלָּה"], "Kriat Shema, sof zeman (MGA)": ["סוֹף זְמַן קְרִיאַת שְׁמַע (מג״א)"], "Kriat Shema, sof zeman (GRA)": ["סוֹף זְמַן קְרִיאַת שְׁמַע (גְּרָ״א)"], "Tefilah, sof zeman (MGA)": ["סוֹף זְמַן תְּפִלָּה (מג״א)"], "Tefilah, sof zeman (GRA)": ["סוֹף זְמַן תְּפִלָּה (גְּרָ״א)"], "Chatzot HaLailah": ["חֲצוֹת הַלַּיְלָה"], "Chatzot HaYom": ["חֲצוֹת הַיּוֹם"], "Chatzot hayom": ["חֲצוֹת הַיּוֹם"], "Mincha Gedolah": ["מִנְחָה גְּדוֹלָה"], "Mincha Ketanah": ["מִנְחָה קְטַנָּה"], "Plag HaMincha": ["פְּלַג הַמִּנְחָה"], "Sunset": ["שְׁקִיעַת הַחַמָּה"], "Bein HaShemashot": ["בֵּין הַשְּׁמָשׁוֹת"], "Tzeit HaKochavim": ["צֵאת הַכּוֹכָבִים"], "Biur Chametz": ["בִּעוּר חָמֵץ"], "Finish eating chametz": ["סוֹף זְמַן אֲכִילַת חָמֵץ"], "Swords of Iron War Memorial Day": ["יוֹם הַזִּכָּרוֹן לְחַלְלֵי מִלְחֶמֶת חַרְבוֹת בַּרְזֶל"], "Latest Kiddush Levana": ["סוֹף זְמַן קִדּוּשׁ לְבָנָה"] } } };

  // node_modules/@hebcal/core/dist/esm/he-x-NoNikud.po.js
  var noNikudOverride = { "headers": { "plural-forms": "nplurals=2; plural=(n != 1);", "language": "he-x-NoNikud" }, "contexts": { "": { "Korach": ["קורח"], "Chukat": ["חוקת"], "Erev Yom Kippur": ["ערב יום כיפור"], "Yom Kippur": ["יום כיפור"], "Yom Kippur Katan": ["יום כיפור קטן"], "Pesach Shabbat Chol ha-Moed": ["שבת חול המועד פסח"], "Sukkot Shabbat Chol ha-Moed": ["שבת חול המועד סוכות"], "Erev Sukkot": ["ערב סוכות"], "Sukkot": ["סוכות"], "Sukkot I": ["סוכות א׳"], "Sukkot II": ["סוכות ב׳"], "Sukkot II (CH''M)": ["סוכות ב׳ (חוה״מ)"], "Sukkot III (CH''M)": ["סוכות ג׳ (חוה״מ)"], "Sukkot IV (CH''M)": ["סוכות ד׳ (חוה״מ)"], "Sukkot V (CH''M)": ["סוכות ה׳ (חוה״מ)"], "Sukkot VI (CH''M)": ["סוכות ו׳ (חוה״מ)"], "Sukkot VII (Hoshana Raba)": ["סוכות ז׳ (הושענא רבה)"], "Swords of Iron War Memorial Day": ["יום הזיכרון לחללי מלחמת חרבות ברזל"], "Latest Kiddush Levana": ["סוף זמן קידוש לבנה"] } } };

  // node_modules/@hebcal/core/dist/esm/locale.js
  Locale.addTranslations("he", poHe);
  Locale.addTranslations("ashkenazi", poAshkenazi);
  var poHeNoNikud2 = Locale.copyLocaleNoNikud(poHe);
  Locale.addTranslations("he-x-NoNikud", poHeNoNikud2);
  Locale.addTranslations("he-x-NoNikud", noNikudOverride);

  // node_modules/@hebcal/core/dist/esm/event.js
  var flags = {
    /** Chag, yontiff, yom tov */
    CHAG: 1,
    /** Light candles before sundown */
    LIGHT_CANDLES: 2,
    /** End of holiday (end of Yom Tov)  */
    YOM_TOV_ENDS: 4,
    /** Observed only in the Diaspora (chutz l'aretz)  */
    CHUL_ONLY: 8,
    /** Observed only in Israel */
    IL_ONLY: 16,
    /** Light candles in the evening at Tzeit time (3 small stars) */
    LIGHT_CANDLES_TZEIS: 32,
    /** Candle-lighting for Chanukah */
    CHANUKAH_CANDLES: 64,
    /** Rosh Chodesh, beginning of a new Hebrew month */
    ROSH_CHODESH: 128,
    /** Minor fasts like Tzom Tammuz, Ta'anit Esther, ... */
    MINOR_FAST: 256,
    /** Shabbat Shekalim, Zachor, ... */
    SPECIAL_SHABBAT: 512,
    /** Weekly sedrot on Saturdays */
    PARSHA_HASHAVUA: 1024,
    /** Daily page of Talmud (Bavli) */
    DAF_YOMI: 2048,
    /** Days of the Omer */
    OMER_COUNT: 4096,
    /** Yom HaShoah, Yom HaAtzma'ut, ... */
    MODERN_HOLIDAY: 8192,
    /** Yom Kippur and Tish'a B'Av */
    MAJOR_FAST: 16384,
    /** On the Saturday before Rosh Chodesh */
    SHABBAT_MEVARCHIM: 32768,
    /** Molad */
    MOLAD: 65536,
    /** Yahrzeit or Hebrew Anniversary */
    USER_EVENT: 131072,
    /** Daily Hebrew date ("11th of Sivan, 5780") */
    HEBREW_DATE: 262144,
    /** A holiday that's not major, modern, rosh chodesh, or a fast day */
    MINOR_HOLIDAY: 524288,
    /** Evening before a major or minor holiday */
    EREV: 1048576,
    /** Chol haMoed, intermediate days of Pesach or Sukkot */
    CHOL_HAMOED: 2097152,
    /** Mishna Yomi */
    MISHNA_YOMI: 4194304,
    /** Yom Kippur Katan, minor day of atonement on the day preceeding each Rosh Chodesh */
    YOM_KIPPUR_KATAN: 8388608,
    /** Daily page of Jerusalem Talmud (Yerushalmi) */
    YERUSHALMI_YOMI: 16777216,
    /** Nach Yomi */
    NACH_YOMI: 33554432,
    /** Daily Learning */
    DAILY_LEARNING: 67108864,
    /** Yizkor */
    YIZKOR: 134217728,
    /** BeHaB fast days on Monday, Thursday and Monday after Pesach and Sukkot */
    BEHAB: 268435456,
    /** Latest time for Kiddush Levana (Sanctification of the Moon) */
    KIDDUSH_LEVANA: 536870912
  };
  var flagEntries = Object.entries(flags);
  function flagBit(name) {
    const bit = flags[name];
    if (typeof bit !== "number") {
      throw new RangeError(`Unknown flag name: ${String(name)}`);
    }
    return bit;
  }
  var flagToCategory = [
    [flags.MAJOR_FAST, "holiday", "major", "fast"],
    [flags.CHANUKAH_CANDLES, "holiday", "minor"],
    [flags.HEBREW_DATE, "hebdate"],
    [flags.MINOR_FAST, "holiday", "fast"],
    [flags.MINOR_HOLIDAY, "holiday", "minor"],
    [flags.MODERN_HOLIDAY, "holiday", "modern"],
    [flags.MOLAD, "molad"],
    [flags.OMER_COUNT, "omer"],
    [flags.PARSHA_HASHAVUA, "parashat"],
    // backwards-compat
    [flags.ROSH_CHODESH, "roshchodesh"],
    [flags.SHABBAT_MEVARCHIM, "mevarchim"],
    [flags.SPECIAL_SHABBAT, "holiday", "shabbat"],
    [flags.USER_EVENT, "user"],
    [flags.YIZKOR, "yizkor"]
  ];
  var Event = class {
    /**
     * Constructs Event
     * @param date Hebrew date event occurs
     * @param desc Description (not translated)
     * @param [mask=0] optional bitmask of holiday flags (see {@link flags})
     * @param [attrs={}] optional additional attributes (e.g. `eventTimeStr`, `cholHaMoedDay`)
     */
    constructor(date, desc, mask = 0, attrs) {
      /** Hebrew date of this event */
      __publicField(this, "date");
      /**
       * Untranslated title of this event. Note that these description
       * strings are always in English and will remain stable across releases.
       * To get the title of the event in another language, use the
       * `render()` method.
       */
      __publicField(this, "desc");
      /** Bitmask of optional event flags. See {@link flags} */
      __publicField(this, "mask");
      /** Optional emoji character such as ✡️, 🕯️, 🕎, 🕍, 🌒 */
      __publicField(this, "emoji");
      /** Optional longer description or memo text */
      __publicField(this, "memo");
      /** Alarms are used by iCalendar feeds */
      __publicField(this, "alarm");
      if (!HDate.isHDate(date)) {
        throw new TypeError(`Invalid Event date: ${date}`);
      }
      if (typeof desc !== "string") {
        throw new TypeError(`Invalid Event description: ${desc}`);
      }
      this.date = date;
      this.desc = desc;
      this.mask = +mask;
      if (typeof attrs === "object" && attrs !== null) {
        Object.assign(this, attrs);
      }
    }
    /**
     * Hebrew date of this event
     */
    getDate() {
      return this.date;
    }
    /**
     * Gregorian date of this event
     */
    greg() {
      return this.date.greg();
    }
    /**
     * Untranslated title of this event. Note that these description
     * strings are always in English and will remain stable across releases.
     * To get the title of the event in another language, use the
     * `render()` method.
     */
    getDesc() {
      return this.desc;
    }
    /**
     * Bitmask of optional event flags. See {@link flags}
     * @deprecated Use {@link Event.hasFlag} to test for a flag, or
     * {@link Event.flagNames} to list them. Code that genuinely needs the
     * raw bitmask can read {@link Event.mask}.
     */
    getFlags() {
      return this.mask;
    }
    /**
     * Does this event have the given flag?
     *
     * A readable alternative to testing the bitmask with `&`.
     * @example
     * import {Event, HDate, flags} from '@hebcal/core';
     * const ev = new Event(new HDate(7, 'Sivan', 5749), 'Shavuot II',
     *   flags.CHAG | flags.CHUL_ONLY);
     * ev.hasFlag('CHAG');        // true
     * ev.hasFlag('CHUL_ONLY');   // true
     * ev.hasFlag('MINOR_FAST');  // false
     * @param name flag name, one of the keys of {@link flags}
     * @throws {RangeError} if `name` is not a key of {@link flags}
     */
    hasFlag(name) {
      return (this.mask & flagBit(name)) !== 0;
    }
    /**
     * Does this event have at least one of the given flags?
     *
     * Returns `false` when called with no arguments.
     * @example
     * import {Event, HDate, flags} from '@hebcal/core';
     * const ev = new Event(new HDate(10, 'Tishrei', 5784), 'Yom Kippur',
     *   flags.CHAG | flags.MAJOR_FAST);
     * ev.hasAnyFlag('MAJOR_FAST', 'MINOR_FAST');  // true
     * ev.hasAnyFlag('ROSH_CHODESH', 'MINOR_FAST'); // false
     * @param names flag names, each one of the keys of {@link flags}
     * @throws {RangeError} if any name is not a key of {@link flags}
     */
    hasAnyFlag(...names) {
      let bits = 0;
      for (const name of names) {
        bits |= flagBit(name);
      }
      return (this.mask & bits) !== 0;
    }
    /**
     * Names of all {@link flags} set on this event, in ascending bit order.
     * Returns an empty array for an event with no flags.
     * @example
     * import {Event, HDate, flags} from '@hebcal/core';
     * const ev = new Event(new HDate(7, 'Sivan', 5749), 'Shavuot II',
     *   flags.CHAG | flags.CHUL_ONLY);
     * ev.flagNames(); // ['CHAG', 'CHUL_ONLY']
     */
    flagNames() {
      return flagEntries.filter(([, bit]) => this.mask & bit).map(([name]) => name);
    }
    /**
     * Returns (translated) description of this event
     * @example
     * const ev = new Event(new HDate(6, 'Sivan', 5749), 'Shavuot', flags.CHAG);
     * ev.render('en'); // 'Shavuot'
     * ev.render('he'); // 'שָׁבוּעוֹת'
     * ev.render('ashkenazi'); // 'Shavuos'
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      return Locale.gettext(this.desc, locale);
    }
    /**
     * Returns a brief (translated) description of this event.
     *
     * For most events this is the same as {@link render}. Some subclasses
     * (e.g. {@link CandleLightingEvent}, {@link HavdalahEvent},
     * {@link OmerEvent}) produce shorter text without an attached time or
     * extra qualifier — useful for compact UI display.
     * @example
     * import {CandleLightingEvent} from '@hebcal/core';
     * // For a regular Event, renderBrief() == render():
     * const ev = new Event(new HDate(6, 'Sivan', 5749), 'Shavuot', flags.CHAG);
     * ev.renderBrief('en'); // 'Shavuot'
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      return this.render(locale);
    }
    /**
     * Returns the event's emoji character (e.g. `🕯️`, `🕎`, `🇮🇱`, `🍏🍯`),
     * or `null` if no emoji is associated with this event.
     * Subclasses override this to provide holiday-specific emoji.
     */
    getEmoji() {
      return this.emoji || null;
    }
    /**
     * Returns a simplified (untranslated) description for this event, suitable
     * for grouping related events under a single name.
     *
     * For example, {@link HolidayEvent} strips qualifiers so that
     * `"Erev Pesach"` → `"Pesach"` and `"Sukkot III (CH''M)"` → `"Sukkot"`.
     * For many events the basename and the event description are identical.
     * @example
     * import {HolidayEvent, HDate, months, flags} from '@hebcal/core';
     * const ev = new HolidayEvent(
     *   new HDate(14, months.NISAN, 5784), 'Erev Pesach', flags.EREV);
     * ev.getDesc();    // 'Erev Pesach'
     * ev.basename();   // 'Pesach'
     */
    basename() {
      return this.getDesc();
    }
    /**
     * Returns a URL to hebcal.com or sefaria.org for more detail on the event,
     * or `undefined` for events with no detail page.
     *
     * Subclasses such as {@link HolidayEvent}, {@link ChanukahEvent},
     * {@link AsaraBTevetEvent}, {@link ParshaEvent}, and {@link OmerEvent}
     * override this with their own URL patterns.
     */
    url() {
      return void 0;
    }
    /**
     * Is this event observed in Israel?
     * @example
     * const ev1 = new Event(new HDate(7, 'Sivan', 5749), 'Shavuot II', flags.CHAG | flags.CHUL_ONLY);
     * ev1.observedInIsrael(); // false
     * const ev2 = new Event(new HDate(26, 'Kislev', 5749), 'Chanukah: 3 Candles', 0);
     * ev2.observedInIsrael(); // true
     */
    observedInIsrael() {
      return !this.hasFlag("CHUL_ONLY");
    }
    /**
     * Is this event observed in the Diaspora?
     * @example
     * const ev1 = new Event(new HDate(7, 'Sivan', 5749), 'Shavuot II', flags.CHAG | flags.CHUL_ONLY);
     * ev1.observedInDiaspora(); // true
     * const ev2 = new Event(new HDate(26, 'Kislev', 5749), 'Chanukah: 3 Candles', 0);
     * ev2.observedInDiaspora(); // true
     */
    observedInDiaspora() {
      return !this.hasFlag("IL_ONLY");
    }
    /**
     * Is this event observed in Israel/Diaspora?
     * @example
     * const ev1 = new Event(new HDate(7, 'Sivan', 5749), 'Shavuot II', flags.CHAG | flags.CHUL_ONLY);
     * ev1.observedIn(false); // true
     * ev1.observedIn(true); // false
     * const ev2 = new Event(new HDate(26, 'Kislev', 5749), 'Chanukah: 3 Candles', 0);
     * ev2.observedIn(false); // true
     * ev2.observedIn(true); // true
     * @param il
     */
    observedIn(il) {
      return il ? this.observedInIsrael() : this.observedInDiaspora();
    }
    /**
     * Returns an array of category strings classifying this event, derived
     * from its {@link flags} bitmask. The first element is the broad category
     * (e.g. `'holiday'`, `'roshchodesh'`, `'parashat'`, `'omer'`), followed
     * by zero or more refinements (e.g. `'major'`, `'minor'`, `'fast'`).
     *
     * Returns `['unknown']` if no flag maps to a known category.
     * @example
     * import {Event, HDate, flags} from '@hebcal/core';
     * new Event(new HDate(10, 'Tishrei', 5784), 'Yom Kippur', flags.MAJOR_FAST)
     *   .getCategories(); // ['holiday', 'major', 'fast']
     * new Event(new HDate(1, 'Shvat', 5784), 'Rosh Chodesh Sh\'vat', flags.ROSH_CHODESH)
     *   .getCategories(); // ['roshchodesh']
     */
    getCategories() {
      for (const [bit, ...categories] of flagToCategory) {
        if (this.mask & bit) {
          return categories;
        }
      }
      return ["unknown"];
    }
  };

  // node_modules/@hebcal/core/dist/esm/HebrewDateEvent.js
  var HebrewDateEvent = class extends Event {
    /**
     * @param date
     */
    constructor(date) {
      super(date, date.toString(), flags.HEBREW_DATE);
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     * @example
     * import {HDate, HebrewDateEvent, months} from '@hebcal/core';
     *
     * const hd = new HDate(15, months.CHESHVAN, 5769);
     * const ev = new HebrewDateEvent(hd);
     * console.log(ev.render('en')); // '15th of Cheshvan, 5769'
     * console.log(ev.render('he')); // 'ט״ו חֶשְׁוָן תשס״ט'
     */
    render(locale) {
      const locale1 = locale?.toLowerCase();
      const locale0 = locale1 ?? "en";
      const hd = this.getDate();
      switch (locale0) {
        case "h":
        case "he":
          return hd.renderGematriya(false);
        case "he-x-nonikud":
          return hd.renderGematriya(true);
        default:
          return hd.render(locale0, true);
      }
    }
    renderBriefHebrew(locale) {
      const hd = this.getDate();
      const dd = hd.getDate();
      const mm = Locale.gettext(hd.getMonthName(), locale);
      return `${gematriya(dd)} ${mm}`;
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     * @example
     * import {HDate, HebrewDateEvent, months} from '@hebcal/core';
     *
     * const hd = new HDate(15, months.CHESHVAN, 5769);
     * const ev = new HebrewDateEvent(hd);
     * console.log(ev.renderBrief()); // '15th of Cheshvan'
     * console.log(ev.renderBrief('he')); // 'ט״ו חֶשְׁוָן'
     */
    renderBrief(locale) {
      const locale1 = locale?.toLowerCase();
      const locale0 = locale1 ?? "en";
      const hd = this.getDate();
      if (hd.getMonth() === months.TISHREI && hd.getDate() === 1) {
        return this.render(locale0);
      }
      switch (locale0) {
        case "h":
        case "he":
        case "he-x-nonikud":
          return this.renderBriefHebrew(locale0);
        default:
          return hd.render(locale0, false);
      }
    }
  };

  // node_modules/temporal-utils/dist/errorMessages.js
  var expectedPositive = (entityName, num) => `Non-positive ${entityName}: ${num}`;
  var expectedFinite = (entityName, num) => `Non-finite ${entityName}: ${num}`;
  var forbiddenBigIntToNumber = (entityName) => `Cannot convert bigint to ${entityName}`;
  var invalidObject = "Invalid object";
  var numberOutOfRange = (entityName, val, min, max) => invalidEntity(entityName, val) + `; must be between ${min}-${max}`;
  var invalidEntity = (fieldName, val) => `Invalid ${fieldName}: ${val}`;

  // node_modules/temporal-utils/dist/utils.js
  var nanoInMicro = 1e3;
  var nanoInMilli = 1e6;
  var nanoInSec = 1e9;
  var nanoInMinute = 6e10;
  var nanoInHour = 36e11;
  function normalizeOptions(options) {
    if (options === void 0) {
      return /* @__PURE__ */ Object.create(null);
    }
    return requireObjectLike(options);
  }
  function toFiniteNumber(arg, entityName = "number") {
    if (typeof arg === "bigint") {
      throw new TypeError(forbiddenBigIntToNumber(entityName));
    }
    arg = Number(arg);
    if (!Number.isFinite(arg)) {
      throw new RangeError(expectedFinite(entityName, arg));
    }
    return arg;
  }
  function toIntegerWithTrunc(arg, entityName) {
    return Math.trunc(toFiniteNumber(arg, entityName)) || 0;
  }
  function toPositiveIntegerWithTruncation(arg, entityName) {
    return requireNumberIsPositive(toIntegerWithTrunc(arg, entityName), entityName);
  }
  function requireNumberIsPositive(num, entityName = "number") {
    if (num <= 0) {
      throw new RangeError(expectedPositive(entityName, num));
    }
    return num;
  }
  function constrainToRange(num, min, max) {
    return Math.min(Math.max(num, min), max);
  }
  function isObjectLike(arg) {
    return arg !== null && (typeof arg === "object" || typeof arg === "function");
  }
  function requireObjectLike(arg) {
    if (!isObjectLike(arg)) {
      throw new TypeError(invalidObject);
    }
    return arg;
  }

  // node_modules/temporal-polyfill/chunks/internal.js
  var invalidEntity2 = invalidEntity;
  var missingField = (fieldName) => `Missing ${fieldName}`;
  var invalidBag = "Invalid bag";
  var invalidChoice = (fieldName, val, choiceMap) => invalidEntity(fieldName, val) + "; must be " + Object.keys(choiceMap).join();
  var forbiddenValueOf = "Cannot use valueOf";
  var invalidCallingContext = "Invalid calling context";
  var missingYear = (allowEra) => "Missing year" + (allowEra ? "/era/eraYear" : "");
  var invalidLeapMonth = "Invalid leap month";
  var invalidCalendar = (calendarId) => invalidEntity("Calendar", calendarId);
  var exoticCalendarRequired = (calendarId, remedy) => `Unknown calendar ${calendarId}; might need ${remedy}`;
  var invalidTimeZone = (calendarId) => invalidEntity("TimeZone", calendarId);
  var outOfBoundsDate = "Out-of-bounds date";
  var failedParse = (s) => `Cannot parse: ${s}`;
  var invalidFormatType = (branding) => `Cannot format ${branding}`;
  var mismatchingFormatTypes = "Mismatching types for formatting";
  var constrainToRange2 = constrainToRange;
  var isObjectLike2 = isObjectLike;
  function throwRangeError(message) {
    throw new RangeError(message);
  }
  function throwTypeError(message) {
    throw new TypeError(message);
  }
  function clampProp(props, propName, min, max, overflow) {
    return clampEntity(propName, ((props2, propName2) => {
      const propVal = props2[propName2];
      return void 0 === propVal && throwTypeError(missingField(propName2)), propVal;
    })(props, propName), min, max, overflow);
  }
  function clampEntity(entityName, num, min, max, overflow, choices) {
    const clamped = constrainToRange2(num, min, max);
    return overflow && num !== clamped && throwRangeError(((entityName2, val, min2, max2, choices2) => choices2 ? numberOutOfRange(entityName2, choices2[val], choices2[min2], choices2[max2]) : numberOutOfRange(entityName2, val, min2, max2))(entityName, num, min, max, choices)), clamped;
  }
  function memoize(generator, MapClass = Map, maxSize = 1e4) {
    const map = new MapClass();
    return (key, ...otherArgs) => {
      if (map.has(key)) {
        return map.get(key);
      }
      map.size >= maxSize && map.clear();
      const val = generator(key, ...otherArgs);
      return map.set(key, val), val;
    };
  }
  var createNameDescriptors = (name) => createPropDescriptors({
    name
  }, 1);
  var createPropDescriptors = (propVals, readonly) => mapProps((value) => ({
    value,
    configurable: 1,
    writable: !readonly
  }), propVals);
  var createStringTagDescriptors = (value) => ({
    [Symbol.toStringTag]: {
      value,
      configurable: 1
    }
  });
  function mapProps(transformer, props) {
    const res = {};
    for (const propName in props) {
      res[propName] = transformer(props[propName], propName);
    }
    return res;
  }
  function zipPropsConst(propNames, propVal) {
    const res = {};
    for (const propName of propNames) {
      res[propName] = propVal;
    }
    return res;
  }
  function createPropGetters(propNames) {
    const getters = {};
    for (const propName of propNames) {
      getters[propName] = (slots) => slots[propName];
    }
    return getters;
  }
  function pluckProps(propNames, props, dest = /* @__PURE__ */ Object.create(null)) {
    for (const propName of propNames) {
      dest[propName] = props[propName];
    }
    return dest;
  }
  function allPropsEqual(propNames, props0, props1) {
    for (const propName of propNames) {
      if (props0[propName] !== props1[propName]) {
        return 0;
      }
    }
    return 1;
  }
  function zeroOutProps(propNames, clearUntilI, props) {
    const copy = {
      ...props
    };
    for (let i = 0; i < clearUntilI; i++) {
      copy[propNames[i]] = 0;
    }
    return copy;
  }
  function bindArgs(f, ...boundArgs) {
    return (...dynamicArgs) => f(...boundArgs, ...dynamicArgs);
  }
  function identity(arg) {
    return arg;
  }
  function noop() {
  }
  function capitalize(s) {
    return s[0].toUpperCase() + s.substring(1);
  }
  function sortStrings(...strss) {
    return [].concat(...strss).sort();
  }
  function createRegExp(meat) {
    return new RegExp(`^${meat}$`);
  }
  function parseSubsecNano(fracStr) {
    return parseInt(fracStr.padEnd(9, "0"));
  }
  function parseInt0(s) {
    return void 0 === s ? 0 : parseInt(s);
  }
  function padNumber(digits, num) {
    return String(num).padStart(digits, "0");
  }
  var padNumber2 = /* @__PURE__ */ bindArgs(padNumber, 2);
  function compareNumbers(a, b) {
    return Math.sign(a - b);
  }
  function compareBigInts(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function divFloorBigInt(num, denom) {
    const whole = num / denom;
    return num % denom < 0n ? whole - 1n : whole;
  }
  function divModFloorBigInt(num, divisor) {
    const quotient2 = divFloorBigInt(num, divisor);
    return [quotient2, num - quotient2 * divisor];
  }
  function divModFloor(num, divisor) {
    return [Math.floor(num / divisor), modFloor(num, divisor)];
  }
  function modFloor(num, divisor) {
    return (num % divisor + divisor) % divisor;
  }
  function divTrunc(num, divisor) {
    return Math.trunc(num / divisor) || 0;
  }
  function modTrunc(num, divisor) {
    return num % divisor || 0;
  }
  function fabricateNearHalfFraction(halfCompare, sign = 1) {
    return sign * (0.5 + halfCompare / 5);
  }
  function hasHalf(num) {
    return 0.5 === Math.abs(num % 1);
  }
  var isoCalendarId = "iso8601";
  var gregoryCalendarId = "gregory";
  var gregoryEraOrigins = {
    "bce": -1,
    "ce": 0
  };
  function normalizeEraName(era) {
    const normalized = era.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");
    return "bc" === normalized || "b" === normalized ? "bce" : "ad" === normalized || "a" === normalized ? "ce" : normalized;
  }
  var isoCalendarImpl = void 0;
  var gregoryCalendarImpl = 0;
  function getCalendarSlotId(calendar2) {
    return calendar2 === isoCalendarImpl ? "iso8601" : 0 === calendar2 ? "gregory" : calendar2.id;
  }
  var monthCodeRegExp = /^M(\d{2})(L?)$/;
  function parseMonthCode(monthCode) {
    const m = monthCodeRegExp.exec(monthCode);
    return m || throwRangeError(((monthCode2) => `Invalid monthCode: ${monthCode2}`)(monthCode)), [parseInt(m[1]), Boolean(m[2])];
  }
  function formatMonthCode(monthCodeNumber, isLeapMonth) {
    return "M" + padNumber2(monthCodeNumber) + (isLeapMonth ? "L" : "");
  }
  function monthCodeNumberToMonth(monthCodeNumber, isLeapMonth, leapMonth) {
    return monthCodeNumber + (isLeapMonth || leapMonth && monthCodeNumber >= leapMonth ? 1 : 0);
  }
  var unitNameMap = {
    nanosecond: 0,
    microsecond: 1,
    millisecond: 2,
    second: 3,
    minute: 4,
    hour: 5,
    day: 6,
    week: 7,
    month: 8,
    year: 9
  };
  var unitNamesAsc = /* @__PURE__ */ Object.keys(unitNameMap);
  var nanoInMicro2 = nanoInMicro;
  var nanoInMilli2 = nanoInMilli;
  var nanoInSec2 = nanoInSec;
  var nanoInMinute2 = nanoInMinute;
  var nanoInHour2 = nanoInHour;
  var nanoInUtcDay = 864e11;
  var unitNanoMap = [1, nanoInMicro2, nanoInMilli2, nanoInSec2, nanoInMinute2, nanoInHour2, nanoInUtcDay];
  var bigNanoInMicro = /* @__PURE__ */ BigInt(nanoInMicro2);
  var bigNanoInMilli = /* @__PURE__ */ BigInt(nanoInMilli2);
  var bigNanoInSec = /* @__PURE__ */ BigInt(nanoInSec2);
  var bigNanoInMinute = /* @__PURE__ */ BigInt(nanoInMinute2);
  var bigNanoInHour = /* @__PURE__ */ BigInt(nanoInHour2);
  var bigNanoInUtcDay = /* @__PURE__ */ BigInt(nanoInUtcDay);
  function divideNanoToNumber(numerator, denominator) {
    return Number((numerator << 256n) / denominator) / 2 ** 256;
  }
  var timeFieldNamesAsc = /* @__PURE__ */ unitNamesAsc.slice(0, 6);
  var timeGetters = /* @__PURE__ */ createPropGetters(timeFieldNamesAsc);
  var yearFieldNamesAsc = ["year"];
  var dayFieldNamesAsc = ["day"];
  var calendarDateFieldNamesAsc = ["day", "month", "year"];
  var offsetFieldNames = ["offset"];
  var timeZoneFieldNames = ["timeZone"];
  var eraYearFieldNames = ["era", "eraYear"];
  var allYearFieldNames = ["era", "eraYear", "year"];
  var monthFieldNames = ["month", "monthCode"];
  var monthDayFieldNames = ["day", "month", "monthCode"];
  var timeFieldNamesAlpha = /* @__PURE__ */ sortStrings(timeFieldNamesAsc);
  var yearFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(eraYearFieldNames, yearFieldNamesAsc);
  var yearMonthFieldNamesAlpha = /* @__PURE__ */ sortStrings(monthFieldNames, yearFieldNamesAsc);
  var yearMonthFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(eraYearFieldNames, yearMonthFieldNamesAlpha);
  var yearMonthCodeFieldNamesAlpha = /* @__PURE__ */ sortStrings(["monthCode"], yearFieldNamesAsc);
  var yearMonthCodeFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(eraYearFieldNames, yearMonthCodeFieldNamesAlpha);
  var monthCodeDayFieldNamesAlpha = /* @__PURE__ */ sortStrings(dayFieldNamesAsc, ["monthCode"]);
  var dateFieldNamesAlpha = /* @__PURE__ */ sortStrings(dayFieldNamesAsc, yearMonthFieldNamesAlpha);
  var dateFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(dayFieldNamesAsc, eraYearFieldNames, yearMonthFieldNamesAlpha);
  var dateTimeFieldNamesAlpha = /* @__PURE__ */ sortStrings(dateFieldNamesAlpha, timeFieldNamesAsc);
  var dateTimeFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(dateFieldNamesWithEraAlpha, timeFieldNamesAsc);
  var dateTimeAndOffsetFieldNamesAlpha = /* @__PURE__ */ sortStrings(dateFieldNamesAlpha, timeFieldNamesAsc, offsetFieldNames);
  var dateTimeAndOffsetFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(dateFieldNamesWithEraAlpha, timeFieldNamesAsc, offsetFieldNames);
  var dateTimeAndZoneFieldNamesAlpha = /* @__PURE__ */ sortStrings(dateFieldNamesAlpha, timeFieldNamesAsc, offsetFieldNames, timeZoneFieldNames);
  var dateTimeAndZoneFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(dateFieldNamesWithEraAlpha, timeFieldNamesAsc, offsetFieldNames, timeZoneFieldNames);
  var yearMonthCodeDayFieldNamesAlpha = /* @__PURE__ */ sortStrings(dayFieldNamesAsc, yearMonthCodeFieldNamesAlpha);
  var yearMonthCodeDayFieldNamesWithEraAlpha = /* @__PURE__ */ sortStrings(dayFieldNamesAsc, eraYearFieldNames, yearMonthCodeFieldNamesAlpha);
  var timeFieldDefaults = /* @__PURE__ */ zipPropsConst(timeFieldNamesAsc, 0);
  function validateTimeFields(timeFields) {
    return constrainTimeFields(timeFields, 1), timeFields;
  }
  var maxValues = {
    hour: 23,
    minute: 59,
    second: 59
  };
  function constrainTimeFields(timeFields, overflow) {
    const constrainedFields = {};
    for (const fieldName of timeFieldNamesAsc) {
      constrainedFields[fieldName] = clampEntity(fieldName, timeFields[fieldName], 0, maxValues[fieldName] || 999, overflow);
    }
    return constrainedFields;
  }
  function timeFieldsToNano(timeFields) {
    return timeFieldsToSec(timeFields) * nanoInSec2 + timeFieldsToSubsecNano(timeFields);
  }
  function timeFieldsToMilli(timeFields) {
    return 1e3 * timeFieldsToSec(timeFields) + timeFields.millisecond;
  }
  function timeFieldsToSec(timeFields) {
    return 3600 * timeFields.hour + 60 * timeFields.minute + timeFields.second;
  }
  function timeFieldsToSubsecNano(timeFields) {
    return timeFields.millisecond * nanoInMilli2 + timeFields.microsecond * nanoInMicro2 + timeFields.nanosecond;
  }
  function nanoToTimeAndDay(nano) {
    const [dayDelta, timeNano] = divModFloor(nano, nanoInUtcDay);
    return [nanoToTimeFields(timeNano), dayDelta];
  }
  function nanoToTimeFields(timeNano) {
    const [timeMilli, nanoAfterMilli] = divModFloor(timeNano, nanoInMilli2);
    const [microsecond, nanosecond] = divModFloor(nanoAfterMilli, nanoInMicro2);
    return milliToTimeFields(timeMilli, microsecond, nanosecond);
  }
  function milliToTimeFields(timeMilli, microsecond = 0, nanosecond = 0) {
    const [hour, milliAfterHour] = divModFloor(timeMilli, 36e5);
    const [minute, milliAfterMinute] = divModFloor(milliAfterHour, 6e4);
    const [second, millisecond] = divModFloor(milliAfterMinute, 1e3);
    return {
      hour,
      minute,
      second,
      millisecond,
      microsecond,
      nanosecond
    };
  }
  function epochNanoToSecMod(epochNano) {
    const [epochSec, nano] = divModFloorBigInt(epochNano, bigNanoInSec);
    return [Number(epochSec), Number(nano)];
  }
  function epochNanoToMilli(epochNano) {
    return Number(divFloorBigInt(epochNano, bigNanoInMilli));
  }
  function isoDateTimeToEpochNano(isoDateTime) {
    return isoDateToEpochNano(isoDateTime) + BigInt(timeFieldsToNano(isoDateTime));
  }
  function isoDateTimeToEpochMilli(isoDateTime) {
    return isoDateToEpochMilli(isoDateTime) + timeFieldsToMilli(isoDateTime);
  }
  function isoDateToEpochNano(isoDate) {
    return BigInt(isoDateToEpochDays(isoDate)) * bigNanoInUtcDay;
  }
  function isoDateToEpochMilli(isoDate) {
    return 864e5 * isoDateToEpochDays(isoDate);
  }
  function isoDateToEpochDays(isoDate) {
    return isoPartsToEpochDays(isoDate.year, isoDate.month, isoDate.day);
  }
  function isoPartsToEpochDays(isoYear, isoMonth = 1, isoDay = 1) {
    const monthIndex = isoMonth - 1;
    return isoYear += Math.floor(monthIndex / 12), isoMonth = modFloor(monthIndex, 12), Date.UTC(isoYear % 400 - 400, isoMonth, 0) / 864e5 + 146097 * (divTrunc(isoYear, 400) + 1) + isoDay;
  }
  function epochNanoToIsoDateTime(epochNano) {
    const [epochDays, nanoAfterDay] = divModFloorBigInt(epochNano, bigNanoInUtcDay);
    return {
      ...epochDaysToIsoDate(Number(epochDays)),
      ...nanoToTimeFields(Number(nanoAfterDay))
    };
  }
  function epochDaysToIsoDate(epochDays) {
    const legacyDate = new Date(864e5 * modFloor(epochDays, 146097));
    return {
      year: legacyDate.getUTCFullYear() + 400 * Math.floor(epochDays / 146097),
      month: legacyDate.getUTCMonth() + 1,
      day: legacyDate.getUTCDate()
    };
  }
  var isoEpochFirstLeapYear = 1972;
  function computeIsoMonthCodeParts(month) {
    return [month, 0];
  }
  function computeIsoYearMonthFieldsForMonthDay(monthCodeNumber, isLeapMonth) {
    if (!isLeapMonth) {
      return {
        year: 1972,
        month: monthCodeNumber
      };
    }
  }
  function computeIsoFieldsFromParts(year, month, day) {
    return {
      year,
      month,
      day
    };
  }
  function computeIsoDaysInMonth(year, month) {
    switch (month) {
      case 2:
        return computeIsoInLeapYear(year) ? 29 : 28;
      case 4:
      case 6:
      case 9:
      case 11:
        return 30;
    }
    return 31;
  }
  function computeIsoDaysInYear(year) {
    return computeIsoInLeapYear(year) ? 366 : 365;
  }
  function computeIsoInLeapYear(year) {
    return year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
  }
  function addIsoMonths(year, month, monthDelta) {
    return year += divTrunc(monthDelta, 12), (month += modTrunc(monthDelta, 12)) < 1 ? (year--, month += 12) : month > 12 && (year++, month -= 12), {
      year,
      month
    };
  }
  function diffIsoMonthSlots(year0, month0, year1, month1) {
    return 12 * (year1 - year0) + month1 - month0;
  }
  function computeIsoDayOfWeek(isoDate) {
    return modFloor(isoPartsToEpochDays(isoDate.year, isoDate.month, isoDate.day) + 4, 7) || 7;
  }
  function computeIsoDayOfYear(isoDate) {
    return isoPartsToEpochDays(isoDate.year, isoDate.month, isoDate.day) - isoPartsToEpochDays(isoDate.year) + 1;
  }
  function computeIsoWeekFields(isoDate) {
    let yearOfWeek = isoDate.year;
    let weekOfYear = Math.floor((computeIsoDayOfYear(isoDate) - computeIsoDayOfWeek(isoDate) + 10) / 7);
    let weeksInYear = computeIsoWeeksInYear(yearOfWeek);
    return weekOfYear < 1 ? weekOfYear = weeksInYear = computeIsoWeeksInYear(--yearOfWeek) : weekOfYear > weeksInYear && (weekOfYear = 1, weeksInYear = computeIsoWeeksInYear(++yearOfWeek)), {
      weekOfYear,
      yearOfWeek,
      De: weeksInYear
    };
  }
  function computeIsoWeeksInYear(year) {
    const y0DayOfWeek = computeIsoDayOfWeek({
      year,
      month: 1,
      day: 1
    });
    return 4 === y0DayOfWeek || 3 === y0DayOfWeek && computeIsoInLeapYear(year) ? 53 : 52;
  }
  function computeGregoryEraFields({ year }) {
    return year < 1 ? {
      era: "bce",
      eraYear: 1 - year
    } : {
      era: "ce",
      eraYear: year
    };
  }
  function validateIsoDateTimeFields(isoDateTime) {
    return validateIsoDateFields(isoDateTime), validateTimeFields(isoDateTime);
  }
  function validateIsoDateFields(isoInternals) {
    return constrainIsoDateFields(isoInternals, 1), isoInternals;
  }
  function constrainIsoDateFields(isoDate, overflow) {
    const { year } = isoDate;
    const month = clampProp(isoDate, "month", 1, 12, overflow);
    return {
      year,
      month,
      day: clampProp(isoDate, "day", 1, computeIsoDaysInMonth(year, month), overflow)
    };
  }
  function computeCalendarDateFields(calendar2, isoDate) {
    return calendar2 ? calendar2.ae(isoDate) : isoDate;
  }
  function computeCalendarMonthCodeParts(calendar2, year, month) {
    return calendar2 ? calendar2.L(year, month) : computeIsoMonthCodeParts(month);
  }
  function computeCalendarEraFields(calendar2, isoDate) {
    return 0 === calendar2 ? computeGregoryEraFields(isoDate) : calendar2 && calendar2.h?.(isoDate) || {};
  }
  function computeCalendarIsoFieldsFromParts(calendar2, year, month, day) {
    return calendar2 ? calendar2.de(year, month, day) : computeIsoFieldsFromParts(year, month, day);
  }
  function computeCalendarMonthsInYearForYear(calendar2, year) {
    return calendar2 ? calendar2.j(year) : 12;
  }
  function computeCalendarDaysInMonthForYearMonth(calendar2, year, month) {
    return calendar2 ? calendar2.o(year, month) : computeIsoDaysInMonth(year, month);
  }
  function computeCalendarMonthCode(calendar2, isoDate) {
    const { year, month } = computeCalendarDateFields(calendar2, isoDate);
    const [monthCodeNumber, isLeapMonth] = computeCalendarMonthCodeParts(calendar2, year, month);
    return formatMonthCode(monthCodeNumber, isLeapMonth);
  }
  function computeCalendarInLeapYear(calendar2, isoDate) {
    const { year } = computeCalendarDateFields(calendar2, isoDate);
    return calendar2 ? calendar2.p(year) : computeIsoInLeapYear(year);
  }
  function computeCalendarMonthsInYear(calendar2, isoDate) {
    const { year } = computeCalendarDateFields(calendar2, isoDate);
    return computeCalendarMonthsInYearForYear(calendar2, year);
  }
  function computeCalendarDaysInMonth(calendar2, isoDate) {
    const { year, month } = computeCalendarDateFields(calendar2, isoDate);
    return computeCalendarDaysInMonthForYearMonth(calendar2, year, month);
  }
  function computeCalendarDaysInYear(calendar2, isoDate) {
    const { year } = computeCalendarDateFields(calendar2, isoDate);
    return calendar2 ? calendar2.i(year) : computeIsoDaysInYear(year);
  }
  function computeCalendarDayOfYear(calendar2, isoDate) {
    if (!calendar2) {
      return computeIsoDayOfYear(isoDate);
    }
    const { year } = computeCalendarDateFields(calendar2, isoDate);
    const yearStartIsoDate = computeCalendarIsoFieldsFromParts(calendar2, year, 1, 1);
    return isoDateToEpochDays(isoDate) - isoDateToEpochDays(yearStartIsoDate) + 1;
  }
  function computeCalendarWeekOfYear(calendar2, isoDate) {
    return calendar2 === isoCalendarImpl ? computeIsoWeekFields(isoDate).weekOfYear : void 0;
  }
  function computeCalendarYearOfWeek(calendar2, isoDate) {
    return calendar2 === isoCalendarImpl ? computeIsoWeekFields(isoDate).yearOfWeek : void 0;
  }
  var durationFieldNamesAsc = /* @__PURE__ */ unitNamesAsc.map((unitName) => unitName + "s");
  var durationGetters = /* @__PURE__ */ createPropGetters(durationFieldNamesAsc);
  var durationFieldNamesAlpha = /* @__PURE__ */ sortStrings(durationFieldNamesAsc);
  var durationTimeFieldNamesAsc = /* @__PURE__ */ durationFieldNamesAsc.slice(0, 6);
  var durationDateFieldNamesAsc = /* @__PURE__ */ durationFieldNamesAsc.slice(6);
  var durationCalendarFieldNamesAsc = /* @__PURE__ */ durationDateFieldNamesAsc.slice(1);
  var durationFieldDefaults = /* @__PURE__ */ zipPropsConst(durationFieldNamesAsc, 0);
  var durationTimeFieldDefaults = /* @__PURE__ */ zipPropsConst(durationTimeFieldNamesAsc, 0);
  var clearDurationFields = /* @__PURE__ */ bindArgs(zeroOutProps, durationFieldNamesAsc);
  function requirePropDefined(optionName, optionVal) {
    return null == optionVal && throwRangeError(missingField(optionName)), optionVal;
  }
  var requireString = /* @__PURE__ */ bindArgs(requireType, "string");
  function requireType(typeName, arg, entityName = typeName) {
    return typeof arg !== typeName && throwTypeError(invalidEntity2(entityName, arg)), arg;
  }
  function requireNumberIsInteger(num, entityName = "number") {
    return Number.isInteger(num) || throwRangeError(((entityName2, num2) => `Non-integer ${entityName2}: ${num2}`)(entityName, num)), num || 0;
  }
  function toString(arg) {
    return "symbol" == typeof arg && throwTypeError("Cannot convert Symbol to string"), String(arg);
  }
  function toPrimitiveWithStringHint(arg) {
    if (!isObjectLike(arg)) {
      return arg;
    }
    const exoticToPrimitive = arg[Symbol.toPrimitive];
    if (null != exoticToPrimitive) {
      "function" != typeof exoticToPrimitive && throwTypeError();
      const primitive = Reflect.apply(exoticToPrimitive, arg, ["string"]);
      return isObjectLike(primitive) && throwTypeError(), primitive;
    }
    return Date.prototype[Symbol.toPrimitive].call(arg, "string");
  }
  function toBigInt(bi) {
    return "boolean" == typeof bi ? BigInt(bi ? 1 : 0) : "string" == typeof bi ? BigInt(bi) : ("bigint" != typeof bi && throwTypeError(`Invalid bigint: ${bi}`), bi);
  }
  function toStrictInteger(arg, entityName) {
    return requireNumberIsInteger(toFiniteNumber(arg, entityName), entityName);
  }
  var smallestUnitStr = "smallestUnit";
  var overflowMap = {
    constrain: 0,
    reject: 1
  };
  var epochDisambigMap = {
    compatible: 0,
    reject: 1,
    earlier: 2,
    later: 3
  };
  var offsetDisambigMap = {
    reject: 0,
    use: 1,
    prefer: 2,
    ignore: 3
  };
  var calendarDisplayMap = {
    auto: 0,
    never: 1,
    critical: 2,
    always: 3
  };
  var timeZoneDisplayMap = {
    auto: 0,
    never: 1,
    critical: 2
  };
  var offsetDisplayMap = {
    auto: 0,
    never: 1
  };
  var roundingModeMap = {
    floor: 0,
    halfFloor: 1,
    ceil: 2,
    halfCeil: 3,
    trunc: 4,
    halfTrunc: 5,
    expand: 6,
    halfExpand: 7,
    halfEven: 8
  };
  var roundingModeFuncs = [Math.floor, (num) => hasHalf(num) ? Math.floor(num) : Math.round(num), Math.ceil, (num) => hasHalf(num) ? Math.ceil(num) : Math.round(num), Math.trunc, (num) => hasHalf(num) ? Math.trunc(num) || 0 : Math.round(num), (num) => num < 0 ? Math.floor(num) : Math.ceil(num), (num) => Math.sign(num) * Math.round(Math.abs(num)) || 0, (num) => hasHalf(num) ? (num = Math.trunc(num) || 0) + num % 2 : Math.round(num)];
  var directionMap = {
    previous: -1,
    next: 1
  };
  function coerceRoundingIncInteger(options) {
    const roundingInc = options.roundingIncrement;
    if (void 0 === roundingInc) {
      return 1;
    }
    const integer = toIntegerWithTrunc(roundingInc, "roundingIncrement");
    return (integer < 1 || integer > 10 ** 9) && throwRangeError(invalidEntity2("roundingIncrement", integer)), integer;
  }
  function coerceFractionalSecondDigits(options) {
    let subsecDigits = options.fractionalSecondDigits;
    if (void 0 !== subsecDigits) {
      if ("number" != typeof subsecDigits) {
        if ("auto" === toString(subsecDigits)) {
          return;
        }
        throwRangeError(invalidEntity2("fractionalSecondDigits", subsecDigits));
      }
      subsecDigits = clampEntity("fractionalSecondDigits", Math.floor(subsecDigits), 0, 9, 1);
    }
    return subsecDigits;
  }
  function coerceUnitOption(optionName, options, minUnit = 0, ensureDefined) {
    let unitStr = options[optionName];
    if (void 0 === unitStr) {
      return ensureDefined ? minUnit : void 0;
    }
    if (unitStr = toString(unitStr), "auto" === unitStr) {
      return ensureDefined ? minUnit : null;
    }
    let unit = unitNameMap[unitStr];
    return void 0 === unit && (unit = durationFieldNamesAsc.indexOf(unitStr)), unit < 0 && throwRangeError(invalidChoice(optionName, unitStr, unitNameMap)), unit;
  }
  function coerceChoiceOption(optionName, enumNameMap, options, defaultChoice = 0) {
    const enumArg = options[optionName];
    if (void 0 === enumArg) {
      return defaultChoice;
    }
    const enumStr = toString(enumArg);
    const enumNum = enumNameMap[enumStr];
    return void 0 === enumNum && throwRangeError(invalidChoice(optionName, enumStr, enumNameMap)), enumNum;
  }
  var coerceSmallestUnit = /* @__PURE__ */ bindArgs(coerceUnitOption, smallestUnitStr);
  var coerceLargestUnit = /* @__PURE__ */ bindArgs(coerceUnitOption, "largestUnit");
  var coerceTotalUnit = /* @__PURE__ */ bindArgs(coerceUnitOption, "unit");
  var coerceOverflow = /* @__PURE__ */ bindArgs(coerceChoiceOption, "overflow", overflowMap);
  var coerceEpochDisambig = /* @__PURE__ */ bindArgs(coerceChoiceOption, "disambiguation", epochDisambigMap);
  var coerceOffsetDisambig = /* @__PURE__ */ bindArgs(coerceChoiceOption, "offset", offsetDisambigMap);
  var coerceCalendarDisplay = /* @__PURE__ */ bindArgs(coerceChoiceOption, "calendarName", calendarDisplayMap);
  var coerceTimeZoneDisplay = /* @__PURE__ */ bindArgs(coerceChoiceOption, "timeZoneName", timeZoneDisplayMap);
  var coerceOffsetDisplay = /* @__PURE__ */ bindArgs(coerceChoiceOption, "offset", offsetDisplayMap);
  var coerceRoundingMode = /* @__PURE__ */ bindArgs(coerceChoiceOption, "roundingMode", roundingModeMap);
  var coerceDirection = /* @__PURE__ */ bindArgs(coerceChoiceOption, "direction", directionMap);
  function normalizeOptionsOrString(options, optionName) {
    return "string" == typeof options ? ((optionName2, optionVal) => {
      const res = /* @__PURE__ */ Object.create(null);
      return res[optionName2] = optionVal, res;
    })(optionName, options) : requireObjectLike(options);
  }
  function validateRoundingInc(roundingInc, smallestUnit, allowManyLargeUnits, solarMode) {
    const upUnitNano = solarMode ? nanoInUtcDay : unitNanoMap[smallestUnit + 1];
    if (upUnitNano) {
      const incNano = roundingInc * unitNanoMap[smallestUnit];
      (upUnitNano % incNano || !solarMode && incNano === upUnitNano) && throwRangeError(invalidEntity2("roundingIncrement", roundingInc));
    } else {
      !allowManyLargeUnits && roundingInc > 1 && throwRangeError(invalidEntity2("roundingIncrement", roundingInc));
    }
    return roundingInc;
  }
  function validateUnitRange(optionName, unit, minUnit, maxUnit) {
    return null != unit && clampEntity(optionName, unit, minUnit, maxUnit, 1, unitNamesAsc), unit;
  }
  function checkLargestSmallestUnit(largestUnit, smallestUnit) {
    smallestUnit > largestUnit && throwRangeError("smallestUnit > largestUnit");
  }
  function refineDiffOptions(roundingModeInvert, options, defaultLargestUnit, maxUnit = 9, minUnit = 0, defaultRoundingMode = 4) {
    options = normalizeOptions(options);
    let largestUnit = coerceLargestUnit(options, minUnit);
    let roundingInc = coerceRoundingIncInteger(options);
    let roundingMode = coerceRoundingMode(options, defaultRoundingMode);
    let smallestUnit = coerceSmallestUnit(options, minUnit, 1);
    return largestUnit = validateUnitRange("largestUnit", largestUnit, minUnit, maxUnit), smallestUnit = validateUnitRange(smallestUnitStr, smallestUnit, minUnit, maxUnit), null == largestUnit ? largestUnit = Math.max(defaultLargestUnit, smallestUnit) : checkLargestSmallestUnit(largestUnit, smallestUnit), roundingInc = validateRoundingInc(roundingInc, smallestUnit, 1), roundingModeInvert && (roundingMode = ((roundingMode2) => roundingMode2 < 4 ? (roundingMode2 + 2) % 4 : roundingMode2)(roundingMode)), [largestUnit, smallestUnit, roundingInc, roundingMode];
  }
  function refineRoundingOptions(options, maxUnit = 6, solarMode) {
    let roundingInc = coerceRoundingIncInteger(options = normalizeOptionsOrString(options, smallestUnitStr));
    const roundingMode = coerceRoundingMode(options, 7);
    let smallestUnit = coerceSmallestUnit(options);
    return smallestUnit = requirePropDefined(smallestUnitStr, smallestUnit), smallestUnit = validateUnitRange(smallestUnitStr, smallestUnit, 0, maxUnit), roundingInc = validateRoundingInc(roundingInc, smallestUnit, void 0, solarMode), [smallestUnit, roundingInc, roundingMode];
  }
  function combineDateAndTime(isoDate, time) {
    return pluckProps(calendarDateFieldNamesAsc, isoDate, pluckProps(timeFieldNamesAsc, time));
  }
  var epochNanoMax = /* @__PURE__ */ BigInt(1e8) * bigNanoInUtcDay;
  var epochNanoMin = /* @__PURE__ */ BigInt(-1e8) * bigNanoInUtcDay;
  var plainDateEpochNanoMin = epochNanoMin - bigNanoInUtcDay;
  function checkIsoYearMonthInBounds(isoDate) {
    const isoYearMonthIndex = 12 * isoDate.year + isoDate.month;
    return (isoYearMonthIndex < -3261848 || isoYearMonthIndex > 3309129) && throwRangeError(outOfBoundsDate), isoDate;
  }
  function checkIsoDateInBounds(isoDate, allowPlainDateLowerEdge = 1) {
    const epochNano = isoDateToEpochNano(isoDate);
    return (epochNano < (allowPlainDateLowerEdge ? plainDateEpochNanoMin : epochNanoMin) || epochNano > epochNanoMax) && throwRangeError(outOfBoundsDate), isoDate;
  }
  function checkIsoDateTimeInBounds(isoDateTime) {
    return checkIsoDateTimeEpochNanoInBounds(isoDateTimeToEpochNano(isoDateTime)), isoDateTime;
  }
  function checkIsoDateTimeEpochNanoInBounds(epochNano) {
    return (epochNano <= plainDateEpochNanoMin || epochNano >= epochNanoMax + bigNanoInUtcDay) && throwRangeError(outOfBoundsDate), epochNano;
  }
  function checkEpochNanoInBounds(epochNano) {
    return (epochNano < epochNanoMin || epochNano > epochNanoMax) && throwRangeError(outOfBoundsDate), epochNano;
  }
  function isoDateTimeAndOffsetToEpochNano(isoDateTime, offsetNano) {
    return checkEpochNanoInBounds(isoDateToEpochNano(isoDateTime) + BigInt(timeFieldsToNano(isoDateTime) - offsetNano));
  }
  function roundNumberToInc(num, roundingInc, roundingMode) {
    return roundWithMode(num / roundingInc, roundingMode) * roundingInc || 0;
  }
  function roundWithMode(num, roundingMode) {
    return roundingModeFuncs[roundingMode](num);
  }
  function totalRelativeUnit(wholeValue, sign, endEpochNano, moveValueToEpochNano) {
    const { me: startValue, _: epochNano0, ee: epochNano1 } = clampRelativeUnitValue(wholeValue, sign, moveValueToEpochNano, endEpochNano);
    const windowNano = epochNano1 - epochNano0;
    return windowNano ? divideNanoToNumber(BigInt(startValue) * windowNano + BigInt(sign) * (endEpochNano - epochNano0), windowNano) : startValue;
  }
  function roundRelativeUnitWindow(unitWindow, endEpochNano, roundingInc, roundingMode) {
    const fraction = computeEpochNanoFrac(endEpochNano, unitWindow._, unitWindow.ee);
    return roundNumberToInc(unitWindow.me + fraction * (unitWindow.qe - unitWindow.me), roundingInc, roundingMode);
  }
  function clampRelativeUnitValue(startValue, valueDelta, moveValueToEpochNano, epochNanoProgress) {
    let unitWindow = computeRelativeUnitWindow(startValue, valueDelta, moveValueToEpochNano);
    return ((epochNanoProgress2, epochNano0, epochNano1, sign) => sign > 0 ? epochNano0 <= epochNanoProgress2 && epochNanoProgress2 <= epochNano1 : epochNano1 <= epochNanoProgress2 && epochNanoProgress2 <= epochNano0)(epochNanoProgress, unitWindow._, unitWindow.ee, Math.sign(valueDelta)) || (unitWindow = computeRelativeUnitWindow(startValue + valueDelta, valueDelta, moveValueToEpochNano)), unitWindow;
  }
  function computeRelativeUnitWindow(startValue, valueDelta, moveValueToEpochNano) {
    const endValue = startValue + valueDelta;
    return {
      me: startValue,
      qe: endValue,
      _: moveValueToEpochNano(startValue),
      ee: moveValueToEpochNano(endValue)
    };
  }
  function computeEpochNanoFrac(epochNanoProgress, epochNano0, epochNano1) {
    const denomBig = epochNano1 - epochNano0;
    const numeratorBig = epochNanoProgress - epochNano0;
    if (!numeratorBig) {
      return 0;
    }
    const absNumerator = numeratorBig < 0n ? -numeratorBig : numeratorBig;
    const absDenom = denomBig < 0n ? -denomBig : denomBig;
    const fracSign = compareBigInts(numeratorBig, 0n) === compareBigInts(denomBig, 0n) ? 1 : -1;
    return compareBigInts(absNumerator, absDenom) <= 0 ? absNumerator === absDenom ? fracSign : fabricateNearHalfFraction(compareBigInts(2n * absNumerator, absDenom), fracSign) : Number(numeratorBig) / Number(denomBig);
  }
  function createEpochNanoSlots(epochNano) {
    return {
      epochNanoseconds: epochNano
    };
  }
  function createZonedEpochNanoSlots(epochNano, timeZone, calendar2) {
    return {
      calendar: calendar2,
      timeZone,
      epochNanoseconds: epochNano
    };
  }
  function createDateTimeSlots(isoDateTime, calendar2) {
    return pluckProps(timeFieldNamesAsc, isoDateTime, createDateSlots(isoDateTime, calendar2));
  }
  function createDateSlots(isoDate, calendar2) {
    return pluckProps(calendarDateFieldNamesAsc, isoDate, {
      calendar: calendar2
    });
  }
  function createTimeSlots(time) {
    return pluckProps(timeFieldNamesAsc, time);
  }
  function createDurationSlots(durationFields) {
    return pluckProps(durationFieldNamesAsc, durationFields, {
      sign: computeDurationSign(durationFields)
    });
  }
  function roundZonedEpochSlotsToUnit(slots, smallestUnit, roundingInc, roundingMode) {
    return createZonedEpochNanoSlots(6 === smallestUnit ? roundZonedEpochToDay(slots, roundingMode) : roundZonedEpochToTime(slots, smallestUnit, roundingInc, roundingMode), slots.timeZone, slots.calendar);
  }
  function computeZonedHoursInDay(slots) {
    const [epochNano0, epochNano1] = computeZonedDayEpochInterval(slots);
    return Number(epochNano1 - epochNano0) / nanoInHour2;
  }
  function computeZonedStartOfDay(slots) {
    const { timeZone, calendar: calendar2 } = slots;
    return createZonedEpochNanoSlots(getStartOfDayInstantFor(timeZone, combineDateAndTime(zonedEpochSlotsToIso(slots), timeFieldDefaults)), timeZone, calendar2);
  }
  function roundRelativeDuration(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, relativeOps, isZoned) {
    if (0 === smallestUnit && 1 === roundingInc) {
      return durationFields;
    }
    const sign = computeDurationSign(durationFields) || 1;
    const nudgeFunc = isUniformUnit(smallestUnit, isZoned) ? isZoned && smallestUnit < 6 && largestUnit >= 6 ? nudgeZonedTimeDuration : nudgeDayTimeDuration : nudgeRelativeDuration;
    let [roundedDurationFields, roundedEpochNano, grewBigUnit] = nudgeFunc(sign, durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, relativeOps);
    return grewBigUnit && 7 !== smallestUnit && (roundedDurationFields = ((durationFields2, endEpochNano2, largestUnit2, smallestUnit2, sign2, relativeOps2) => {
      for (let currentUnit = smallestUnit2 + 1; currentUnit <= largestUnit2; currentUnit++) {
        if (7 === currentUnit && 7 !== largestUnit2) {
          continue;
        }
        const baseDurationFields = clearDurationFields(currentUnit, durationFields2);
        baseDurationFields[durationFieldNamesAsc[currentUnit]] += sign2;
        const thresholdCompare = compareBigInts(endEpochNano2, moveRelativeMarkerToEpochNano(relativeOps2, baseDurationFields));
        if (thresholdCompare && thresholdCompare !== sign2) {
          break;
        }
        durationFields2 = baseDurationFields;
      }
      return durationFields2;
    })(roundedDurationFields, roundedEpochNano, largestUnit, Math.max(6, smallestUnit), sign, relativeOps)), roundedDurationFields;
  }
  function roundDayTimeDuration(durationFields, largestUnit, smallestUnit, roundingInc, roundingMode) {
    const roundedBigNano = roundBigNanoToInc(durationDayTimeToBigNano(durationFields), computeBigNanoInc(smallestUnit, roundingInc), roundingMode);
    return {
      ...durationFieldDefaults,
      ...nanoToDurationDayTimeFields(roundedBigNano, largestUnit)
    };
  }
  function roundDayTimeDurationByInc(durationFields, nanoInc, roundingMode) {
    const maxUnit = Math.max(Math.min(getMaxDurationUnit(durationFields), 6), 3);
    return nanoToDurationDayTimeFields(roundBigNanoToInc(durationDayTimeToBigNano(durationFields), BigInt(nanoInc), roundingMode), maxUnit);
  }
  function roundZonedEpochToDay(slots, roundingMode) {
    const [epochNano0, epochNano1] = computeZonedDayEpochInterval(slots);
    return roundZonedEpochToBounds(slots.epochNanoseconds, epochNano0, epochNano1, roundingMode);
  }
  function roundZonedEpochToTime(slots, smallestUnit, roundingInc, roundingMode) {
    if (0 === smallestUnit && 1 === roundingInc) {
      return slots.epochNanoseconds;
    }
    const isoDateTime = zonedEpochSlotsToIso(slots);
    return getInstantPreferringOffset(slots.timeZone, roundDateTimeToUnit(isoDateTime, smallestUnit, roundingInc, roundingMode), isoDateTime.offsetNanoseconds);
  }
  function roundDateTimeToUnit(isoDateTime, smallestUnit, roundingInc, roundingMode) {
    return roundDateTimeToInc(isoDateTime, computeNanoInc(smallestUnit, roundingInc), roundingMode, unitNanoMap[smallestUnit + 1]);
  }
  function roundTimeToUnit(timeFields, smallestUnit, roundingInc, roundingMode) {
    return roundTimeToInc(timeFields, computeNanoInc(smallestUnit, roundingInc), roundingMode, unitNanoMap[smallestUnit + 1]);
  }
  function roundDateTimeToInc(isoDateTime, nanoInc, roundingMode, spanNano) {
    const [roundedTimeFields, dayDelta] = roundTimeToInc(isoDateTime, nanoInc, roundingMode, spanNano);
    const roundedIsoDateTime = combineDateAndTime(moveDateByDays(isoDateTime, dayDelta), roundedTimeFields);
    return checkIsoDateTimeInBounds(roundedIsoDateTime), roundedIsoDateTime;
  }
  function roundTimeToInc(timeFields, nanoInc, roundingMode, spanNano = nanoInUtcDay) {
    const timeNano = timeFieldsToNano(timeFields);
    const remainderNano = timeNano % spanNano;
    return nanoToTimeAndDay(timeNano - remainderNano + roundNumberToInc(remainderNano, nanoInc, roundingMode));
  }
  function nudgeRelativeDuration(sign, durationFields, endEpochNano, _largestUnit, smallestUnit, roundingInc, roundingMode, relativeOps) {
    const smallestUnitFieldName = durationFieldNamesAsc[smallestUnit];
    const baseDurationFields = clearDurationFields(smallestUnit, durationFields);
    7 === smallestUnit && (durationFields = {
      ...durationFields,
      weeks: durationFields.weeks + Math.trunc(durationFields.days / 7)
    });
    const truncedVal = divTrunc(durationFields[smallestUnitFieldName], roundingInc) * roundingInc;
    const nudgeWindow = clampRelativeUnitValue(truncedVal, roundingInc * sign, (value) => (baseDurationFields[smallestUnitFieldName] = value, moveRelativeMarkerToEpochNano(relativeOps, baseDurationFields)), endEpochNano);
    const roundedVal = roundRelativeUnitWindow(nudgeWindow, endEpochNano, roundingInc, roundingMode);
    return baseDurationFields[smallestUnitFieldName] = roundedVal, [baseDurationFields, roundedVal === nudgeWindow.qe ? nudgeWindow.ee : nudgeWindow._, roundedVal !== truncedVal];
  }
  function nudgeZonedTimeDuration(sign, durationFields, _endEpochNano, _largestUnit, smallestUnit, roundingInc, roundingMode, relativeOps) {
    const timeNano = Number(durationTimeToBigNano(durationFields));
    const nanoInc = computeNanoInc(smallestUnit, roundingInc);
    let roundedTimeNano = roundNumberToInc(timeNano, nanoInc, roundingMode);
    const dateDurationFields = {
      ...durationFields,
      ...durationTimeFieldDefaults
    };
    const dayEpochNano0 = relativeOps.V(dateDurationFields);
    const dayEpochNano1 = relativeOps.V({
      ...dateDurationFields,
      days: dateDurationFields.days + sign
    });
    const daySpanNano = Number(dayEpochNano1 - dayEpochNano0);
    Math.sign(daySpanNano) !== sign && throwRangeError("Out-of-bounds TimeZone gap");
    const beyondDayNano = roundedTimeNano - daySpanNano;
    let dayDelta = 0;
    let nudgedEpochNano;
    beyondDayNano && Math.sign(beyondDayNano) !== sign ? nudgedEpochNano = dayEpochNano0 + BigInt(roundedTimeNano) : (dayDelta += sign, roundedTimeNano = roundNumberToInc(beyondDayNano, nanoInc, roundingMode), nudgedEpochNano = dayEpochNano1 + BigInt(roundedTimeNano));
    const durationTimeFields = nanoToDurationTimeFields(roundedTimeNano);
    return [{
      ...durationFields,
      ...durationTimeFields,
      days: durationFields.days + dayDelta
    }, nudgedEpochNano, Boolean(dayDelta)];
  }
  function nudgeDayTimeDuration(sign, durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode) {
    const bigNano = durationDayTimeToBigNano(durationFields);
    const roundedBigNano = roundBigNanoToInc(bigNano, computeBigNanoInc(smallestUnit, roundingInc), roundingMode);
    const nanoDiff = roundedBigNano - bigNano;
    const expandedBigUnit = Math.sign(Number(roundedBigNano / bigNanoInUtcDay) - Number(bigNano / bigNanoInUtcDay)) === sign;
    const roundedDayTimeFields = nanoToDurationDayTimeFields(roundedBigNano, Math.min(largestUnit, 6));
    return [{
      ...durationFields,
      ...roundedDayTimeFields
    }, endEpochNano + nanoDiff, expandedBigUnit];
  }
  function computeZonedDayEpochInterval(slots) {
    const { timeZone } = slots;
    const isoDateTime0 = combineDateAndTime(zonedEpochSlotsToIso(slots), timeFieldDefaults);
    const isoDateTime1 = combineDateAndTime(moveDateByDays(isoDateTime0, 1), timeFieldDefaults);
    return [getStartOfDayInstantFor(timeZone, isoDateTime0), getStartOfDayInstantFor(timeZone, isoDateTime1)];
  }
  function roundZonedEpochToBounds(epochNano, epochNano0, epochNano1, roundingMode) {
    return roundWithMode(computeEpochNanoFrac(epochNano < epochNano1 ? epochNano : epochNano1 - 1n, epochNano0, epochNano1), roundingMode) ? epochNano1 : epochNano0;
  }
  function roundToMinute(offsetNano) {
    return roundNumberToInc(offsetNano, nanoInMinute2, 7);
  }
  function roundBigNanoToInc(bigNano, bigNanoInc, roundingMode) {
    return roundBigNanoToIncWithTail(bigNano, bigNanoInc, roundingMode, bigNano / bigNanoInc % 2n);
  }
  function roundBigNanoToDayOriginInc(bigNano, bigNanoInc, roundingMode) {
    const [day, timeNano] = divModFloorBigInt(bigNano, bigNanoInUtcDay);
    const dayOriginNano = day * bigNanoInUtcDay;
    return dayOriginNano + roundBigNanoToIncWithTail(timeNano, bigNanoInc, roundingMode, dayOriginNano / bigNanoInc + timeNano / bigNanoInc & 1n);
  }
  function roundBigNanoToIncWithTail(bigNano, bigNanoInc, roundingMode, quotientTail) {
    const quotient2 = bigNano / bigNanoInc;
    const remainder = bigNano % bigNanoInc;
    let fraction = 0;
    remainder && (fraction = fabricateNearHalfFraction(compareBigInts(2n * (remainder < 0n ? -remainder : remainder), bigNanoInc), Math.sign(Number(remainder))));
    const roundedTail = roundWithMode(Number(quotientTail) + fraction, roundingMode);
    return (quotient2 - quotientTail + BigInt(roundedTail)) * bigNanoInc;
  }
  function computeNanoInc(smallestUnit, roundingInc) {
    return unitNanoMap[smallestUnit] * roundingInc;
  }
  function computeBigNanoInc(smallestUnit, roundingInc) {
    return BigInt(unitNanoMap[smallestUnit]) * BigInt(roundingInc);
  }
  var zonedEpochSlotsToIso = /* @__PURE__ */ memoize(_zonedEpochSlotsToIso, WeakMap);
  function _zonedEpochSlotsToIso(slots) {
    const { epochNanoseconds, timeZone } = slots;
    const offsetNanoseconds = timeZone.B(epochNanoseconds);
    return {
      ...epochNanoToIsoDateTime(epochNanoseconds + BigInt(offsetNanoseconds)),
      offsetNanoseconds
    };
  }
  function getInstantPreferringOffset(timeZone, isoDateTime, offsetNano) {
    return getMatchingInstantFor(timeZone, isoDateTime, offsetNano, 2, 0);
  }
  function getMatchingInstantFor(timeZone, isoDateTime, offsetNano, offsetDisambig = 0, epochDisambig = 0, epochFuzzy, hasZ) {
    if (hasZ || void 0 !== offsetNano && 1 === offsetDisambig) {
      return isoDateTimeAndOffsetToEpochNano(isoDateTime, offsetNano || 0);
    }
    const possibleEpochNanos = timeZone.N(isoDateTime);
    if (void 0 !== offsetNano && 3 !== offsetDisambig) {
      checkIsoDateInBounds(isoDateTime, 0);
      const matchingEpochNano = ((possibleEpochNanos2, isoDateTime2, offsetNano2, fuzzy) => {
        const zonedEpochNano = isoDateTimeToEpochNano(isoDateTime2);
        fuzzy && (offsetNano2 = roundToMinute(offsetNano2));
        for (const possibleEpochNano of possibleEpochNanos2) {
          let possibleOffsetNano = Number(zonedEpochNano - possibleEpochNano);
          if (fuzzy && (possibleOffsetNano = roundToMinute(possibleOffsetNano)), possibleOffsetNano === offsetNano2) {
            return possibleEpochNano;
          }
        }
      })(possibleEpochNanos, isoDateTime, offsetNano, epochFuzzy);
      if (void 0 !== matchingEpochNano) {
        return matchingEpochNano;
      }
      0 === offsetDisambig && throwRangeError("Invalid TimeZone offset");
    }
    return getSingleInstantFor(timeZone, isoDateTime, epochDisambig, possibleEpochNanos);
  }
  function getSingleInstantFor(timeZone, isoDateTime, disambig = 0, possibleEpochNanos = timeZone.N(isoDateTime)) {
    if (1 === possibleEpochNanos.length) {
      return possibleEpochNanos[0];
    }
    if (1 === disambig && throwRangeError("Ambiguous offset"), possibleEpochNanos.length) {
      return possibleEpochNanos[3 === disambig ? 1 : 0];
    }
    const zonedEpochNano = isoDateTimeToEpochNano(isoDateTime);
    const gapNano = ((timeZone2, zonedEpochNano2) => {
      const startOffsetNano = timeZone2.B(zonedEpochNano2 - bigNanoInUtcDay);
      return ((gapNano2) => (gapNano2 > nanoInUtcDay && throwRangeError("Out-of-bounds TimeZone gap"), gapNano2))(timeZone2.B(zonedEpochNano2 + bigNanoInUtcDay) - startOffsetNano);
    })(timeZone, zonedEpochNano);
    const shiftedIsoDateTime = epochNanoToIsoDateTime(zonedEpochNano + BigInt(gapNano * (2 === disambig ? -1 : 1)));
    return (possibleEpochNanos = timeZone.N(shiftedIsoDateTime))[2 === disambig ? 0 : possibleEpochNanos.length - 1];
  }
  function getStartOfDayInstantFor(timeZone, isoDateTime) {
    const possibleEpochNanos = timeZone.N(isoDateTime);
    if (possibleEpochNanos.length) {
      return possibleEpochNanos[0];
    }
    const zonedEpochNanoDayBefore = isoDateTimeToEpochNano(isoDateTime) - bigNanoInUtcDay;
    return timeZone.C(zonedEpochNanoDayBefore, 1);
  }
  function moveYearMonth(calendar2, isoDate, durationSlots, overflow = 0) {
    const subMonthUnit = getMaxDurationUnit(durationSlots, 7);
    durationSlots[durationFieldNamesAsc[subMonthUnit]] && clampEntity("unit", subMonthUnit, 8, 9, 1, durationFieldNamesAsc);
    const first = checkIsoDateInBounds(moveToStartOfMonth(calendar2, isoDate));
    return moveToStartOfMonth(calendar2, moveDate(calendar2, first, durationSlots, overflow));
  }
  function moveZonedEpochSlots(slots, durationFields, overflow = 0) {
    const { calendar: calendar2, epochNanoseconds: epochNano, timeZone } = slots;
    const timeOnlyNano = durationTimeToBigNano(durationFields);
    let movedEpochNano = epochNano;
    if (durationHasDateParts(durationFields)) {
      const isoDateTime = zonedEpochSlotsToIso(slots);
      movedEpochNano = getSingleInstantFor(timeZone, combineDateAndTime(moveDate(calendar2, isoDateTime, {
        ...durationFields,
        ...durationTimeFieldDefaults
      }, overflow), isoDateTime)) + timeOnlyNano;
    } else {
      movedEpochNano += timeOnlyNano;
    }
    return {
      ...slots,
      epochNanoseconds: checkEpochNanoInBounds(movedEpochNano)
    };
  }
  function moveDateTime(calendar2, isoDateTime, durationFields, overflow = 0) {
    const [movedTimeFields, dayDelta] = moveTime(isoDateTime, durationFields);
    return checkIsoDateTimeInBounds(combineDateAndTime(moveDate(calendar2, isoDateTime, {
      ...durationFields,
      ...durationTimeFieldDefaults,
      days: durationFields.days + dayDelta
    }, overflow), movedTimeFields));
  }
  function moveTime(timeFields, durationFields) {
    return moveTimeByNano(timeFields, durationTimeToBigNano(durationFields));
  }
  function moveEpochNano(epochNano, durationFields) {
    return moveEpochNanoByNano(epochNano, (clampEntity("unit", getMaxDurationUnit(fields = durationFields), 0, 5, 1, durationFieldNamesAsc), durationTimeToBigNano(fields)));
    var fields;
  }
  function moveDate(calendar2, isoDate, durationFields, overflow = 0) {
    let { years, months: months2, weeks, days } = durationFields;
    let movedIsoDate;
    if (days += Number(durationTimeToBigNano(durationFields) / bigNanoInUtcDay), years || months2) {
      movedIsoDate = moveDateByCalendarUnits(calendar2, isoDate, years, months2, overflow);
    } else {
      if (!weeks && !days) {
        return isoDate;
      }
      movedIsoDate = isoDate;
    }
    return (weeks || days) && (movedIsoDate = moveDateByDays(movedIsoDate, 7 * weeks + days)), checkIsoDateInBounds(movedIsoDate);
  }
  function moveToStartOfMonth(calendar2, isoDate) {
    return moveDateByDays(isoDate, 1 - computeCalendarDateFields(calendar2, isoDate).day);
  }
  function moveDateByCalendarUnits(calendar2, isoDate, years, months2, overflow) {
    const dateParts = computeCalendarDateFields(calendar2, isoDate);
    let { year, month, day } = dateParts;
    if (years) {
      const [monthCodeNumber, isLeapMonth] = computeCalendarMonthCodeParts(calendar2, year, month);
      year += years, month = clampEntity("month", resolveMonthInMovedYear(calendar2, year, monthCodeNumber, isLeapMonth, overflow), 1, computeCalendarMonthsInYearForYear(calendar2, year), overflow);
    }
    if (months2) {
      const yearMonthParts = addCalendarMonths(calendar2, year, month, months2);
      ({ year, month } = yearMonthParts);
    }
    return day = clampEntity("day", day, 1, computeCalendarDaysInMonthForYearMonth(calendar2, year, month), overflow), computeCalendarIsoFieldsFromParts(calendar2, year, month, day);
  }
  function addCalendarMonths(calendar2, year, month, monthDelta) {
    return calendar2 ? calendar2.ne(year, month, monthDelta) : addIsoMonths(year, month, monthDelta);
  }
  function resolveMonthInMovedYear(calendar2, year, monthCodeNumber, isLeapMonth, overflow) {
    const targetLeapMonth = calendar2 ? calendar2.q(year) : void 0;
    if (isLeapMonth) {
      const leapMonthMeta = calendar2 ? calendar2.l : void 0;
      if (void 0 !== targetLeapMonth && (leapMonthMeta < 0 || targetLeapMonth === monthCodeNumber + 1)) {
        return targetLeapMonth;
      }
      if (1 === overflow && throwRangeError(invalidLeapMonth), leapMonthMeta < 0) {
        return -leapMonthMeta;
      }
    }
    return monthCodeNumberToMonth(monthCodeNumber, 0, targetLeapMonth);
  }
  function moveTimeByNano(timeFields, durationBigNano) {
    const durDays = Number(durationBigNano / bigNanoInUtcDay);
    const durTimeNano = Number(durationBigNano % bigNanoInUtcDay);
    const [newTimeFields, overflowDays] = nanoToTimeAndDay(timeFieldsToNano(timeFields) + durTimeNano);
    return [newTimeFields, durDays + overflowDays];
  }
  function moveEpochNanoByNano(epochNano, deltaNano) {
    return checkEpochNanoInBounds(epochNano + deltaNano);
  }
  function moveDateByDays(isoDate, days) {
    return days ? epochDaysToIsoDate(isoDateToEpochDays(isoDate) + days) : isoDate;
  }
  function getCommonCalendar(a, b) {
    return checkCalendarIdsMatch(getCalendarSlotId(a), getCalendarSlotId(b)), a;
  }
  function checkCalendarIdsMatch(calendarId0, calendarId1) {
    calendarId0 !== calendarId1 && throwRangeError(((calendarId02, calendarId12) => `Mismatching calendars: ${calendarId02} and ${calendarId12}`)(calendarId0, calendarId1));
  }
  function getCommonTimeZone(a, b) {
    return a.m !== b.m && throwRangeError(`Mismatching time zones: ${a.id} and ${b.id}`), a;
  }
  function getZonedTimeZoneId(slots) {
    return slots.timeZone.id;
  }
  function diffZonedDateTimesRounded(calendar2, startZoned, endZoned, largestUnit, smallestUnit, roundingInc, roundingMode) {
    return largestUnit < 6 ? diffEpochNanosRounded(startZoned.epochNanoseconds, endZoned.epochNanoseconds, largestUnit, smallestUnit, roundingInc, roundingMode) : ((calendar3, startZoned2, endZoned2, largestUnit2, smallestUnit2, roundingInc2, roundingMode2) => {
      const timeZone = getCommonTimeZone(startZoned2.timeZone, endZoned2.timeZone);
      const endEpochNano = endZoned2.epochNanoseconds;
      if (endEpochNano === startZoned2.epochNanoseconds) {
        return durationFieldDefaults;
      }
      let durationFields;
      return durationFields = diffZonedEpochsExact(timeZone, calendar3, startZoned2, endZoned2, largestUnit2), durationFields = roundRelativeDuration(durationFields, endEpochNano, largestUnit2, smallestUnit2, roundingInc2, roundingMode2, createZonedRelativeOps(calendar3, timeZone, startZoned2), 1), durationFields;
    })(calendar2, startZoned, endZoned, largestUnit, smallestUnit, roundingInc, roundingMode);
  }
  function diffDateTimesRounded(calendar2, startIsoDateTime, endIsoDateTime, largestUnit, smallestUnit, roundingInc, roundingMode) {
    return largestUnit <= 6 ? diffEpochNanosRounded(isoDateTimeToEpochNano(startIsoDateTime), isoDateTimeToEpochNano(endIsoDateTime), largestUnit, smallestUnit, roundingInc, roundingMode) : ((calendar3, startIsoDateTime2, endIsoDateTime2, largestUnit2, smallestUnit2, roundingInc2, roundingMode2) => {
      const endEpochNano = isoDateTimeToEpochNano(endIsoDateTime2);
      const sign = compareBigInts(endEpochNano, isoDateTimeToEpochNano(startIsoDateTime2));
      if (!sign) {
        return durationFieldDefaults;
      }
      let durationFields;
      return durationFields = diffDateTimesBig(calendar3, startIsoDateTime2, endIsoDateTime2, sign, largestUnit2), durationFields = roundRelativeDuration(durationFields, endEpochNano, largestUnit2, smallestUnit2, roundingInc2, roundingMode2, ((calendar4, origin) => ({
        re: isoDateTimeToEpochNano(origin),
        V: (duration) => isoDateTimeToEpochNano(combineDateAndTime(moveDate(calendar4, origin, duration), origin))
      }))(calendar3, startIsoDateTime2)), durationFields;
    })(calendar2, startIsoDateTime, endIsoDateTime, largestUnit, smallestUnit, roundingInc, roundingMode);
  }
  function diffYearMonthsRounded(calendar2, startIsoDate, endIsoDate, largestUnit, smallestUnit, roundingInc, roundingMode) {
    const firstOfMonth0 = moveToStartOfMonth(calendar2, startIsoDate);
    const firstOfMonth1 = moveToStartOfMonth(calendar2, endIsoDate);
    return compareIsoDates(firstOfMonth0, firstOfMonth1) ? diffDateCalendarUnitsRounded(calendar2, checkIsoDateInBounds(firstOfMonth0), checkIsoDateInBounds(firstOfMonth1), largestUnit, smallestUnit, roundingInc, roundingMode, 8) : durationFieldDefaults;
  }
  function diffDatesRounded(calendar2, startIsoDate, endIsoDate, largestUnit, smallestUnit, roundingInc, roundingMode, smallestPrecision = 6) {
    return 6 === largestUnit ? diffEpochNanosRounded(isoDateToEpochNano(startIsoDate), isoDateToEpochNano(endIsoDate), largestUnit, smallestUnit, roundingInc, roundingMode) : diffDateCalendarUnitsRounded(calendar2, startIsoDate, endIsoDate, largestUnit, smallestUnit, roundingInc, roundingMode, smallestPrecision);
  }
  function diffTimesRounded(plainTimeSlots0, plainTimeSlots1, largestUnit, smallestUnit, roundingInc, roundingMode) {
    const timeDiffNano = roundNumberToInc(timeFieldsToNano(plainTimeSlots1) - timeFieldsToNano(plainTimeSlots0), computeNanoInc(smallestUnit, roundingInc), roundingMode);
    return {
      ...durationFieldDefaults,
      ...nanoToDurationTimeFields(timeDiffNano, largestUnit)
    };
  }
  function diffDateCalendarUnitsRounded(calendar2, startIsoDate, endIsoDate, largestUnit, smallestUnit, roundingInc, roundingMode, smallestPrecision = 6) {
    const endEpochNano = isoDateToEpochNano(endIsoDate);
    if (!compareIsoDates(startIsoDate, endIsoDate)) {
      return durationFieldDefaults;
    }
    let durationFields;
    return durationFields = diffCalendarDates(calendar2, startIsoDate, endIsoDate, largestUnit), smallestUnit === smallestPrecision && 1 === roundingInc || (durationFields = roundRelativeDuration(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, createDateRelativeOps(calendar2, startIsoDate))), durationFields;
  }
  function diffEpochNanosRounded(startEpochNano, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode) {
    return {
      ...durationFieldDefaults,
      ...nanoToDurationDayTimeFields(roundBigNanoToInc(endEpochNano - startEpochNano, computeBigNanoInc(smallestUnit, roundingInc), roundingMode), largestUnit)
    };
  }
  function diffZonedEpochsExact(timeZone, calendar2, startZoned, endZoned, largestUnit) {
    return largestUnit < 6 ? {
      ...durationFieldDefaults,
      ...nanoToDurationDayTimeFields(endZoned.epochNanoseconds - startZoned.epochNanoseconds, largestUnit)
    } : ((timeZone2, startZoned2, endZoned2) => {
      const sign = compareBigInts(endZoned2.epochNanoseconds, startZoned2.epochNanoseconds);
      if (!sign) {
        return durationFieldDefaults;
      }
      if (!compareIsoDates(zonedEpochSlotsToIso(startZoned2), zonedEpochSlotsToIso(endZoned2))) {
        return {
          ...durationFieldDefaults,
          ...nanoToDurationDayTimeFields(endZoned2.epochNanoseconds - startZoned2.epochNanoseconds, 5)
        };
      }
      const [startIsoDateTime, endIsoDate, remainderNano] = prepareZonedEpochDiff(timeZone2, startZoned2, endZoned2, sign);
      return {
        ...(start = startIsoDateTime, end = endIsoDate, diffCalendarDates(calendar2, start, end, largestUnit)),
        ...nanoToDurationTimeFields(remainderNano)
      };
      var start, end;
    })(timeZone, startZoned, endZoned);
  }
  function diffDateTimesExact(calendar2, startIsoDateTime, endIsoDateTime, largestUnit) {
    const startEpochNano = isoDateTimeToEpochNano(startIsoDateTime);
    const endEpochNano = isoDateTimeToEpochNano(endIsoDateTime);
    const sign = compareBigInts(endEpochNano, startEpochNano);
    return sign ? largestUnit <= 6 ? {
      ...durationFieldDefaults,
      ...nanoToDurationDayTimeFields(endEpochNano - startEpochNano, largestUnit)
    } : diffDateTimesBig(calendar2, startIsoDateTime, endIsoDateTime, sign, largestUnit) : durationFieldDefaults;
  }
  function diffDateTimesBig(calendar2, startIsoDateTime, endIsoDateTime, sign, largestUnit) {
    let diffEndDate = endIsoDateTime;
    let timeNano = timeFieldsToNano(endIsoDateTime) - timeFieldsToNano(startIsoDateTime);
    return Math.sign(timeNano) === -sign && (diffEndDate = moveDateByDays(endIsoDateTime, -sign), timeNano += nanoInUtcDay * sign), {
      ...diffCalendarDates(calendar2, startIsoDateTime, diffEndDate, largestUnit),
      ...nanoToDurationTimeFields(timeNano)
    };
  }
  function prepareZonedEpochDiff(timeZone, startZoned, endZoned, sign) {
    const startIsoDate = zonedEpochSlotsToIso(startZoned);
    const endIsoDate = zonedEpochSlotsToIso(endZoned);
    const endEpochNano = endZoned.epochNanoseconds;
    let dayCorrection = 0;
    const timeDiffNano = timeFieldsToNano(endIsoDate) - timeFieldsToNano(startIsoDate);
    Math.sign(timeDiffNano) === -sign && dayCorrection++;
    const maxDayCorrection = sign > 0 ? 2 : 1;
    for (; ; dayCorrection++) {
      const midIsoDate = moveDateByDays(endIsoDate, dayCorrection * -sign);
      const midEpochNano = getSingleInstantFor(timeZone, combineDateAndTime(midIsoDate, startIsoDate));
      if (dayCorrection === maxDayCorrection || compareBigInts(endEpochNano, midEpochNano) !== -sign) {
        return [startIsoDate, midIsoDate, Number(endEpochNano - midEpochNano)];
      }
    }
  }
  function diffCalendarDates(calendar2, startIsoDate, endIsoDate, largestUnit) {
    if (largestUnit <= 7) {
      return ((asWeeks, start, end) => {
        const days2 = countIsoDays(start, end);
        return asWeeks ? {
          ...durationFieldDefaults,
          weeks: divTrunc(days2, 7),
          days: modTrunc(days2, 7)
        } : {
          ...durationFieldDefaults,
          days: days2
        };
      })(7 === largestUnit, startIsoDate, endIsoDate);
    }
    const sign = compareIsoDates(endIsoDate, startIsoDate);
    let years = 0;
    let months2 = 0;
    let days = 0;
    if (sign) {
      const { year: year0, month: month0, day: day0 } = computeCalendarDateFields(calendar2, startIsoDate);
      const { year: year1, month: month1, day: day1 } = computeCalendarDateFields(calendar2, endIsoDate);
      const dayOrder = compareNumbers(day0, day1);
      let movedMonth = month0;
      if (9 === largestUnit && (years = year1 - year0)) {
        const [monthCodeNumber0, isLeapMonth0] = computeCalendarMonthCodeParts(calendar2, year0, month0);
        const [monthCodeNumber1, isLeapMonth1] = computeCalendarMonthCodeParts(calendar2, year1, month1);
        movedMonth = resolveMonthInMovedYear(calendar2, year1, monthCodeNumber0, isLeapMonth0, 0), (sign * (compareNumbers(2 * monthCodeNumber0 + Number(isLeapMonth0), 2 * monthCodeNumber1 + Number(isLeapMonth1)) || dayOrder) > 0 || sign * (compareNumbers(movedMonth, month1) || dayOrder) > 0) && (years -= sign, movedMonth = resolveMonthInMovedYear(calendar2, year0 + years, monthCodeNumber0, isLeapMonth0, 0));
      }
      months2 = (calendar2 ? calendar2.he(year0 + years, movedMonth, year1, month1) : diffIsoMonthSlots(year0 + years, movedMonth, year1, month1)) - (sign * dayOrder > 0 ? sign : 0), days = countIsoDays(years || months2 ? moveDateByCalendarUnits(calendar2, startIsoDate, years, months2, 0) : startIsoDate, endIsoDate);
    }
    return {
      ...durationFieldDefaults,
      years,
      months: months2,
      days
    };
  }
  function compareIsoDates(isoDate0, isoDate1) {
    return compareNumbers(isoDate0.year, isoDate1.year) || compareNumbers(isoDate0.month, isoDate1.month) || compareNumbers(isoDate0.day, isoDate1.day);
  }
  function countIsoDays(startIsoDate, endIsoDate) {
    return isoDateToEpochDays(endIsoDate) - isoDateToEpochDays(startIsoDate);
  }
  function spanRelativeDuration(relativeToSlots, durationFields, largestUnit) {
    return isZonedEpochSlots(relativeToSlots) ? ((relativeToSlots2, durationFields2, largestUnit2) => {
      const { calendar: calendar2, timeZone } = relativeToSlots2;
      const endSlots = moveZonedEpochSlots(relativeToSlots2, durationFields2);
      return [diffZonedEpochsExact(timeZone, calendar2, relativeToSlots2, endSlots, largestUnit2), endSlots.epochNanoseconds, createZonedRelativeOps(calendar2, timeZone, relativeToSlots2)];
    })(relativeToSlots, durationFields, largestUnit) : ((relativeToSlots2, durationFields2, largestUnit2) => {
      const { calendar: calendar2 } = relativeToSlots2;
      const origin = checkIsoDateTimeInBounds(combineDateAndTime(relativeToSlots2, timeFieldDefaults));
      const end = moveDateTime(calendar2, origin, durationFields2);
      return [diffDateTimesExact(calendar2, origin, end, largestUnit2), isoDateTimeToEpochNano(end), createDateRelativeOps(calendar2, relativeToSlots2)];
    })(relativeToSlots, durationFields, largestUnit);
  }
  function countDateDurationDays(relativeToSlots, durationFields) {
    return durationFields.days + isoDateToEpochDays(moveDate(relativeToSlots.calendar, relativeToSlots, {
      ...durationFields,
      ...durationTimeFieldDefaults,
      days: 0
    })) - isoDateToEpochDays(relativeToSlots);
  }
  function moveRelativeMarkerToEpochNano(relativeOps, dateDuration) {
    return durationHasDateParts(dateDuration) ? relativeOps.V(dateDuration) : relativeOps.re;
  }
  function createZonedRelativeOps(calendar2, timeZone, slots) {
    const origin = zonedEpochSlotsToIso(slots);
    return {
      re: slots.epochNanoseconds,
      V: (duration) => getSingleInstantFor(timeZone, combineDateAndTime(moveDate(calendar2, origin, duration), origin))
    };
  }
  function createDateRelativeOps(calendar2, origin) {
    return {
      re: isoDateToEpochNano(origin),
      V: (duration) => isoDateToEpochNano(moveDate(calendar2, origin, duration))
    };
  }
  function isZonedEpochSlots(slots) {
    return "timeZone" in slots;
  }
  function isUniformUnit(unit, isZoned) {
    return unit <= 6 - (isZoned ? 1 : 0);
  }
  function nanoToGivenFields(nano, largestUnit, fieldNames) {
    const fields = {};
    for (let unit = largestUnit; unit >= 0; unit--) {
      const divisor = unitNanoMap[unit];
      fields[fieldNames[unit]] = divTrunc(nano, divisor), nano = modTrunc(nano, divisor);
    }
    return fields;
  }
  var maxDurationSeconds = 2 ** 53;
  function addDurationsWithoutRelativeTo(doSubtract, slots, otherSlots) {
    const maxUnit = Math.max(getMaxDurationUnit(slots), getMaxDurationUnit(otherSlots));
    return clampEntity("unit", maxUnit, 0, 6, 1, durationFieldNamesAsc), ((doSubtract2, slots2, otherSlots2, maxUnit2) => createDurationSlots(validateDurationFields(((a, b, largestUnit, doSubtract3) => {
      const combined = durationDayTimeToBigNano(a) + durationDayTimeToBigNano(b) * BigInt(doSubtract3 ? -1 : 1);
      return Number.isFinite(Number(combined / bigNanoInUtcDay)) || throwRangeError(outOfBoundsDate), {
        ...durationFieldDefaults,
        ...nanoToDurationDayTimeFields(combined, largestUnit)
      };
    })(slots2, otherSlots2, maxUnit2, doSubtract2))))(doSubtract, slots, otherSlots, maxUnit);
  }
  function roundDuration(refineRelativeTo, slots, options) {
    const durationLargestUnit = getMaxDurationUnit(slots);
    const [largestUnit, smallestUnit, roundingInc, roundingMode, relativeToSlots] = ((options2, defaultLargestUnit, refineRelativeTo2) => {
      options2 = normalizeOptionsOrString(options2, smallestUnitStr);
      let largestUnit2 = coerceLargestUnit(options2);
      const relativeToInternals = refineRelativeTo2(options2.relativeTo);
      let roundingInc2 = coerceRoundingIncInteger(options2);
      const roundingMode2 = coerceRoundingMode(options2, 7);
      let smallestUnit2 = coerceSmallestUnit(options2);
      return void 0 === largestUnit2 && void 0 === smallestUnit2 && throwRangeError("Required smallestUnit or largestUnit"), null == smallestUnit2 && (smallestUnit2 = 0), null == largestUnit2 && (largestUnit2 = Math.max(smallestUnit2, defaultLargestUnit)), checkLargestSmallestUnit(largestUnit2, smallestUnit2), roundingInc2 = validateRoundingInc(roundingInc2, smallestUnit2, 1), roundingInc2 > 1 && smallestUnit2 > 5 && largestUnit2 !== smallestUnit2 && throwRangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit"), [largestUnit2, smallestUnit2, roundingInc2, roundingMode2, relativeToInternals];
    })(options, durationLargestUnit, refineRelativeTo);
    if (!relativeToSlots && Math.max(durationLargestUnit, largestUnit) <= 6) {
      return createDurationSlots(validateDurationFields(roundDayTimeDuration(slots, largestUnit, smallestUnit, roundingInc, roundingMode)));
    }
    relativeToSlots || throwRangeError("Missing relativeTo");
    const isZoned = isZonedEpochSlots(relativeToSlots);
    if (!slots.sign && (!isZoned || largestUnit < 6)) {
      return slots;
    }
    const [balancedDuration, endEpochNano, relativeOps] = spanRelativeDuration(relativeToSlots, slots, Math.max(largestUnit, 3));
    return createDurationSlots(largestUnit < 3 ? roundDayTimeDuration(balancedDuration, largestUnit, smallestUnit, roundingInc, roundingMode) : roundRelativeDuration(balancedDuration, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, relativeOps, isZoned));
  }
  function absDuration(slots) {
    return -1 === slots.sign ? negateDuration(slots) : slots;
  }
  function negateDuration(slots) {
    return createDurationSlots(negateDurationFields(slots));
  }
  function negateDurationFields(fields) {
    const res = {};
    for (const fieldName of durationFieldNamesAsc) {
      res[fieldName] = -1 * fields[fieldName] || 0;
    }
    return res;
  }
  function computeDurationSign(fields, fieldNames = durationFieldNamesAsc) {
    let sign = 0;
    for (const fieldName of fieldNames) {
      const fieldSign = Math.sign(fields[fieldName]);
      fieldSign && (sign && sign !== fieldSign && throwRangeError("Cannot mix duration signs"), sign = fieldSign);
    }
    return sign;
  }
  function validateDurationFields(fields) {
    for (const calendarUnit of durationCalendarFieldNamesAsc) {
      validateDurationCalendarUnit(calendarUnit, fields[calendarUnit]);
    }
    return validateDurationDayTime(fields), fields;
  }
  function validateDurationDayTime(fields) {
    const bigNano = durationDayTimeToBigNano(fields);
    return validateDurationTimeUnit(Number(bigNano / bigNanoInSec)), bigNano;
  }
  function validateDurationCalendarUnit(unit, value) {
    return clampEntity(unit, value, -4294967295, 4294967295, 1);
  }
  function validateDurationTimeUnit(n) {
    Number.isSafeInteger(n) || throwRangeError("Out-of-bounds duration");
  }
  function durationDayTimeToBigNano(fields) {
    return BigInt(fields.days) * bigNanoInUtcDay + durationTimeToBigNano(fields);
  }
  function durationTimeToBigNano(fields) {
    return BigInt(fields.hours) * bigNanoInHour + BigInt(fields.minutes) * bigNanoInMinute + durationSubMinuteToBigNano(fields);
  }
  function durationSubMinuteToBigNano(fields) {
    return BigInt(fields.seconds) * bigNanoInSec + BigInt(fields.milliseconds) * bigNanoInMilli + BigInt(fields.microseconds) * bigNanoInMicro + BigInt(fields.nanoseconds);
  }
  function nanoToDurationDayTimeFields(bigNano, largestUnit = 6) {
    const days = Number(bigNano / bigNanoInUtcDay);
    const timeNano = Number(bigNano % bigNanoInUtcDay);
    const unitNano = unitNanoMap[largestUnit];
    const largestUnitVal = largestUnit <= 3 ? Number(bigNano / BigInt(unitNano)) : days * (nanoInUtcDay / unitNano) + divTrunc(timeNano, unitNano);
    Number.isFinite(largestUnitVal) || throwRangeError(outOfBoundsDate), largestUnit <= 3 && Math.abs(largestUnitVal) / (nanoInSec2 / unitNanoMap[largestUnit]) >= maxDurationSeconds && throwRangeError(outOfBoundsDate);
    const dayTimeFields = nanoToGivenFields(timeNano, largestUnit, durationFieldNamesAsc);
    return dayTimeFields[durationFieldNamesAsc[largestUnit]] = largestUnitVal, dayTimeFields;
  }
  function nanoToDurationTimeFields(nano, largestUnit = 5) {
    return nanoToGivenFields(nano, largestUnit, durationFieldNamesAsc);
  }
  function durationHasDateParts(fields) {
    return Boolean(computeDurationSign(fields, durationDateFieldNamesAsc));
  }
  function getMaxDurationUnit(fields, unit = 9) {
    for (; unit > 0 && !fields[durationFieldNamesAsc[unit]]; unit--) {
    }
    return unit;
  }
  function compareZonedEpochSlots(zonedEpochSlots0, zonedEpochSlots1) {
    return compareBigInts(zonedEpochSlots0.epochNanoseconds, zonedEpochSlots1.epochNanoseconds);
  }
  function compareDurations(refineRelativeTo, durationSlots0, durationSlots1, options) {
    const relativeToSlots = refineRelativeTo(normalizeOptions(options).relativeTo);
    const maxUnit = Math.max(getMaxDurationUnit(durationSlots0), getMaxDurationUnit(durationSlots1));
    if (allPropsEqual(durationFieldNamesAsc, durationSlots0, durationSlots1)) {
      return 0;
    }
    if (isUniformUnit(maxUnit, relativeToSlots && isZonedEpochSlots(relativeToSlots))) {
      return compareBigInts(durationDayTimeToBigNano(durationSlots0), durationDayTimeToBigNano(durationSlots1));
    }
    if (relativeToSlots || throwRangeError("Missing relativeTo"), isZonedEpochSlots(relativeToSlots)) {
      return compareBigInts(moveZonedEpochSlots(relativeToSlots, durationSlots0).epochNanoseconds, moveZonedEpochSlots(relativeToSlots, durationSlots1).epochNanoseconds);
    }
    const days0 = countDateDurationDays(relativeToSlots, durationSlots0);
    const days1 = countDateDurationDays(relativeToSlots, durationSlots1);
    return compareBigInts(validateDurationDayTime({
      ...durationSlots0,
      days: days0
    }), validateDurationDayTime({
      ...durationSlots1,
      days: days1
    }));
  }
  function compareIsoDateTimeFields(isoDateTime0, isoDateTime1) {
    return compareIsoDateFields(isoDateTime0, isoDateTime1) || compareTimeFields(isoDateTime0, isoDateTime1);
  }
  function compareIsoDateFields(isoDate0, isoDate1) {
    return compareNumbers(isoDateToEpochDays(isoDate0), isoDateToEpochDays(isoDate1));
  }
  function compareTimeFields(timeFields0, timeFields1) {
    return compareNumbers(timeFieldsToNano(timeFields0), timeFieldsToNano(timeFields1));
  }
  function instantsEqual(instantSlots0, instantSlots1) {
    return !compareZonedEpochSlots(instantSlots0, instantSlots1);
  }
  function zonedDateTimesEqual(zonedDateTimeSlots0, zonedDateTimeSlots1) {
    return !compareZonedEpochSlots(zonedDateTimeSlots0, zonedDateTimeSlots1) && zonedDateTimeSlots0.timeZone.m === zonedDateTimeSlots1.timeZone.m && zonedDateTimeSlots0.calendar === zonedDateTimeSlots1.calendar;
  }
  function plainDateTimesEqual(plainDateTimeSlots0, plainDateTimeSlots1) {
    return !compareIsoDateTimeFields(plainDateTimeSlots0, plainDateTimeSlots1) && plainDateTimeSlots0.calendar === plainDateTimeSlots1.calendar;
  }
  function plainDatesEqual(plainDateSlots0, plainDateSlots1) {
    return !compareIsoDateFields(plainDateSlots0, plainDateSlots1) && plainDateSlots0.calendar === plainDateSlots1.calendar;
  }
  function plainYearMonthsEqual(plainYearMonthSlots0, plainYearMonthSlots1) {
    return !compareIsoDateFields(plainYearMonthSlots0, plainYearMonthSlots1) && plainYearMonthSlots0.calendar === plainYearMonthSlots1.calendar;
  }
  function plainMonthDaysEqual(plainMonthDaySlots0, plainMonthDaySlots1) {
    return !compareIsoDateFields(plainMonthDaySlots0, plainMonthDaySlots1) && plainMonthDaySlots0.calendar === plainMonthDaySlots1.calendar;
  }
  function plainTimesEqual(plainTimeSlots0, plainTimeSlots1) {
    return !compareTimeFields(plainTimeSlots0, plainTimeSlots1);
  }
  function getCalendarEraOrigins(calendar2) {
    return 0 === calendar2 ? gregoryEraOrigins : calendar2 ? calendar2.k : void 0;
  }
  function getCalendarFieldNames(calendar2, fieldNames, fieldNamesWithEra = fieldNames) {
    return getCalendarEraOrigins(calendar2) ? fieldNamesWithEra : fieldNames;
  }
  function resolveCalendarYear(fields, calendar2) {
    const exoticCalendar = calendar2 || void 0;
    const eraOrigins = getCalendarEraOrigins(calendar2);
    let { era, eraYear, year } = fields;
    if (void 0 !== year && (year = toIntegerWithTrunc(year, "year")), void 0 !== eraYear && (eraYear = toIntegerWithTrunc(eraYear, "eraYear")), void 0 !== era || void 0 !== eraYear) {
      void 0 !== era && void 0 !== eraYear || throwTypeError("Mismatching era/eraYear"), eraOrigins || throwRangeError("Forbidden era/eraYear");
      const normalizedEra = normalizeEraName(era);
      const eraOrigin = eraOrigins[normalizedEra];
      void 0 === eraOrigin && throwRangeError(((era2) => `Invalid era: ${era2}`)(era));
      const yearByEra = exoticCalendar?.$ ? exoticCalendar.$(eraYear, normalizedEra, eraOrigin) : eraYearToYear(eraYear, eraOrigin);
      void 0 !== year && year !== yearByEra && throwRangeError("Mismatching year/eraYear"), year = yearByEra;
    } else {
      void 0 === year && throwTypeError(missingYear(eraOrigins));
    }
    return year;
  }
  function resolveCalendarMonth(fields, calendar2, year, monthCodeParts, overflow) {
    let { month, monthCode } = fields;
    if (void 0 !== monthCode) {
      const monthByCode = ((calendar3, monthCode2, year2, overflow2, monthCodeParts2 = parseMonthCode(monthCode2)) => {
        const leapMonth = calendar3 ? calendar3.q(year2) : void 0;
        const [monthCodeNumber, wantsLeapMonth] = monthCodeParts2;
        let month2 = monthCodeNumberToMonth(monthCodeNumber, wantsLeapMonth, leapMonth);
        if (wantsLeapMonth) {
          const leapMonthMeta = calendar3 ? calendar3.l : void 0;
          void 0 === leapMonthMeta && throwRangeError(invalidLeapMonth), leapMonthMeta > 0 ? (month2 > leapMonthMeta && throwRangeError(invalidLeapMonth), leapMonth !== month2 && (1 === overflow2 && throwRangeError(invalidLeapMonth), month2 = monthCodeNumberToMonth(monthCodeNumber, 0, leapMonth))) : (month2 !== -leapMonthMeta && throwRangeError(invalidLeapMonth), void 0 === leapMonth && 1 === overflow2 && throwRangeError(invalidLeapMonth));
        }
        return month2;
      })(calendar2, monthCode, year, overflow, monthCodeParts);
      void 0 !== month && month !== monthByCode && throwRangeError("Mismatching month/monthCode"), month = monthByCode, overflow = 1;
    } else {
      void 0 === month && throwTypeError("Missing month/monthCode");
    }
    return clampEntity("month", month, 1, computeCalendarMonthsInYearForYear(calendar2, year), overflow);
  }
  function resolveCalendarDay(fields, calendar2, year, month, overflow) {
    return clampProp(fields, "day", 1, computeCalendarDaysInMonthForYearMonth(calendar2, year, month), overflow);
  }
  function eraYearToYear(eraYear, eraOrigin) {
    return (eraOrigin + eraYear) * (Math.sign(eraOrigin) || 1) || 0;
  }
  function resolveTimeFields(fields, overflow) {
    return constrainTimeFields(pluckProps(timeFieldNamesAsc, {
      ...timeFieldDefaults,
      ...fields
    }), overflow);
  }
  var offsetRegExp = /^([+-])([01]\d|2[0-3])(?:(:?)([0-5]\d)(?:\3([0-5]\d)(?:[.,](\d{1,9}))?)?)?$/;
  function parseOffsetNano(s) {
    const offsetNano = parseOffsetNanoMaybe(s);
    return void 0 === offsetNano && throwRangeError(failedParse(s)), offsetNano;
  }
  function parseOffsetNanoMaybe(s, onlyHourMinute) {
    const parts = offsetRegExp.exec(s);
    if (parts) {
      return onlyHourMinute && parts[5] && throwRangeError(failedParse(s)), /* @__PURE__ */ ((s2) => s2 && "+" !== s2 ? -1 : 1)(parts[1]) * (parseInt(parts[2]) * nanoInHour2 + parseInt0(parts[4]) * nanoInMinute2 + parseInt0(parts[5]) * nanoInSec2 + parseSubsecNano(parts[6] || ""));
    }
  }
  var dateFieldRefiners = {
    era: toString,
    month: toPositiveIntegerWithTruncation,
    monthCode(monthCode, fieldName) {
      return requireString(toPrimitiveWithStringHint(monthCode), fieldName);
    },
    day: toPositiveIntegerWithTruncation
  };
  var timeFieldRefiners = /* @__PURE__ */ zipPropsConst(timeFieldNamesAsc, toIntegerWithTrunc);
  var durationFieldRefiners = /* @__PURE__ */ zipPropsConst(durationFieldNamesAsc, toStrictInteger);
  var dateTimeFieldRefiners = /* @__PURE__ */ Object.assign({}, dateFieldRefiners, timeFieldRefiners);
  var zonedDateTimeFieldRefiners = {
    offset(offsetString) {
      return parseOffsetNano(requireString(toPrimitiveWithStringHint(offsetString)));
    },
    ...dateTimeFieldRefiners
  };
  function readAndRefineBagFields(bag, validFieldNames, fieldRefiners, requiredFieldNames, disallowEmpty = !requiredFieldNames) {
    const res = {};
    let anyMatching = 0;
    for (const fieldName of validFieldNames) {
      let fieldVal = bag[fieldName];
      if (void 0 !== fieldVal) {
        anyMatching = 1;
        const refiner = fieldRefiners[fieldName];
        refiner && (fieldVal = refiner(fieldVal, fieldName)), res[fieldName] = fieldVal;
      } else {
        requiredFieldNames && requiredFieldNames.includes(fieldName) && throwTypeError(missingField(fieldName));
      }
    }
    return disallowEmpty && !anyMatching && throwTypeError("No valid fields: " + validFieldNames.join()), res;
  }
  function refineOverflowOptions(options) {
    return void 0 === options ? 0 : coerceOverflow(requireObjectLike(options));
  }
  function refineZonedFieldOptions(options, defaultOffsetDisambig = 0) {
    options = normalizeOptions(options);
    const epochDisambig = coerceEpochDisambig(options);
    const offsetDisambig = coerceOffsetDisambig(options, defaultOffsetDisambig);
    return [coerceOverflow(options), offsetDisambig, epochDisambig];
  }
  function refineEpochDisambigOptions(options) {
    return coerceEpochDisambig(normalizeOptions(options));
  }
  function refineCalendarDateFields(fields, calendar2, allowMissingDay) {
    const eraOrigins = getCalendarEraOrigins(calendar2);
    void 0 !== fields.year || void 0 !== fields.era && void 0 !== fields.eraYear || throwTypeError(missingYear(eraOrigins)), void 0 === fields.monthCode && void 0 === fields.month && throwTypeError("Missing month/monthCode"), allowMissingDay || void 0 !== fields.day || throwTypeError(missingField("day"));
    const monthCodeParts = parseMonthCodeField(fields);
    return [resolveCalendarYear(fields, calendar2), monthCodeParts];
  }
  function refineMonthDayFields(fields, calendar2) {
    const isIso = calendar2 === isoCalendarImpl;
    const eraOrigins = getCalendarEraOrigins(calendar2);
    void 0 === fields.day && throwTypeError(missingField("day")), isIso || void 0 === fields.month || void 0 !== fields.year || void 0 !== fields.era && void 0 !== fields.eraYear || throwTypeError(missingYear(eraOrigins));
    const monthCodeParts = parseMonthCodeField(fields);
    return [void 0 !== fields.eraYear || void 0 !== fields.year ? resolveCalendarYear(fields, calendar2) : void 0, monthCodeParts];
  }
  function createDateTimeFromRefinedFields(isoDate, timeFields = timeFieldDefaults, calendar2) {
    const isoDateTime = combineDateAndTime(isoDate, timeFields);
    return checkIsoDateTimeInBounds(isoDateTime), createDateTimeSlots(isoDateTime, calendar2);
  }
  function createDateFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow) {
    const month = resolveCalendarMonth(fields, calendar2, year, monthCodeParts, overflow);
    return createDateSlots(checkIsoDateInBounds(computeCalendarIsoFieldsFromParts(calendar2, year, month, resolveCalendarDay(fields, calendar2, year, month, overflow))), calendar2);
  }
  function createYearMonthFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow) {
    return createYearMonthFromCalendarParts(calendar2, year, resolveCalendarMonth(fields, calendar2, year, monthCodeParts, overflow));
  }
  function createMonthDayFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow) {
    const isIso = calendar2 === isoCalendarImpl;
    let yearMaybe = year;
    let day;
    let monthCodeNumber;
    let isLeapMonth;
    if (void 0 === yearMaybe && isIso && (yearMaybe = 1972), void 0 !== yearMaybe) {
      isIso || checkIsoDateInBounds(computeCalendarIsoFieldsFromParts(calendar2, yearMaybe, 1, 1));
      const month = resolveCalendarMonth(fields, calendar2, yearMaybe, monthCodeParts, overflow);
      day = resolveCalendarDay(fields, calendar2, yearMaybe, month, overflow), [monthCodeNumber, isLeapMonth] = computeCalendarMonthCodeParts(calendar2, yearMaybe, month);
    } else {
      void 0 === fields.monthCode && throwTypeError("Missing month/monthCode"), [monthCodeNumber, isLeapMonth] = monthCodeParts;
      const referenceYear = calendar2 ? calendar2.te : 1972;
      if (void 0 !== referenceYear) {
        day = resolveCalendarDay(fields, calendar2, referenceYear, resolveCalendarMonth(fields, calendar2, referenceYear, monthCodeParts, overflow), overflow);
      } else {
        const constrainedDay = 0 === overflow && calendar2 ? calendar2.fe?.(monthCodeNumber, isLeapMonth, fields.day) : void 0;
        day = void 0 !== constrainedDay ? constrainedDay : fields.day;
      }
    }
    return createMonthDayFromMonthCodeParts(calendar2, monthCodeNumber, isLeapMonth, day, fields.day, overflow);
  }
  function createYearMonthFromCalendarParts(calendar2, year, month) {
    return createDateSlots(checkIsoYearMonthInBounds(computeCalendarIsoFieldsFromParts(calendar2, year, month, 1)), calendar2);
  }
  function createMonthDayFromMonthCodeParts(calendar2, monthCodeNumber, isLeapMonthArg, day, requestedDay, overflow) {
    let isLeapMonth = isLeapMonthArg;
    isLeapMonth && ((calendar2 && calendar2.R?.[monthCodeNumber]) ?? 1 / 0) < requestedDay && (1 === overflow && throwRangeError(invalidLeapMonth), isLeapMonth = 0, day = constrainToRange2(requestedDay, 1, (calendar2 && calendar2.O) ?? 1 / 0));
    let res = calendar2 ? calendar2.u(monthCodeNumber, Boolean(isLeapMonth), day) : computeIsoYearMonthFieldsForMonthDay(monthCodeNumber, Boolean(isLeapMonth));
    for (; !res && 0 === overflow && day > 1; ) {
      day--, res = calendar2 ? calendar2.u(monthCodeNumber, Boolean(isLeapMonth), day) : computeIsoYearMonthFieldsForMonthDay(monthCodeNumber, Boolean(isLeapMonth));
    }
    res || throwRangeError("Cannot guess year");
    const { year: finalYear, month: finalMonth } = res;
    return createDateSlots(checkIsoDateInBounds(computeCalendarIsoFieldsFromParts(calendar2, finalYear, finalMonth, day)), calendar2);
  }
  function parseMonthCodeField(fields) {
    if (void 0 !== fields.monthCode) {
      return parseMonthCode(fields.monthCode);
    }
  }
  var RawDateTimeFormat = Intl.DateTimeFormat;
  function formatEpochMilliToPartsRecord(intlFormat, epochMilli) {
    epochMilli < -864e13 && throwRangeError(outOfBoundsDate);
    const parts = intlFormat.formatToParts(epochMilli);
    const hash = {};
    for (const part of parts) {
      hash[part.type] = part.value;
    }
    return hash;
  }
  var timeZonePeriodDaysByName = {
    "El_Aaiun": 16,
    "Tucuman": 12,
    "Tirane": 11,
    "Riga": 10,
    "Simferopol": 9,
    "Vienna": 9,
    "Tunis": 8,
    "Boa_Vista": 6,
    "Fortaleza": 6,
    "Maceio": 6,
    "Noronha": 6,
    "Recife": 6,
    "Gaza": 6,
    "Hebron": 6,
    "DeNoronha": 6
  };
  var minPossibleTransitionSec = -4e9;
  function refineTimeDisplayTuple(options, maxSmallestUnit = 4) {
    const subsecDigits = coerceFractionalSecondDigits(options);
    const roundingMode = coerceRoundingMode(options, 4);
    const smallestUnit = coerceSmallestUnit(options);
    return [roundingMode, ...resolveSmallestUnitAndSubsecDigits(validateUnitRange(smallestUnitStr, smallestUnit, 0, maxSmallestUnit), subsecDigits)];
  }
  function refineDateDisplayOptions(options) {
    return coerceCalendarDisplay(normalizeOptions(options));
  }
  function refineTimeDisplayOptions(options, maxSmallestUnit) {
    return refineTimeDisplayTuple(normalizeOptions(options), maxSmallestUnit);
  }
  function resolveSmallestUnitAndSubsecDigits(smallestUnit, subsecDigits) {
    return null != smallestUnit ? [unitNanoMap[smallestUnit], smallestUnit < 4 ? 9 - 3 * smallestUnit : -1] : [void 0 === subsecDigits ? 1 : 10 ** (9 - subsecDigits), subsecDigits];
  }
  function formatInstantIso(refineTimeZoneString, instantSlots, options) {
    const [timeZoneArg, roundingMode, nanoInc, subsecDigits] = ((options2) => {
      const subsecDigits2 = coerceFractionalSecondDigits(options2 = normalizeOptions(options2));
      const roundingMode2 = coerceRoundingMode(options2, 4);
      const smallestUnit = coerceSmallestUnit(options2);
      return [options2.timeZone, roundingMode2, ...resolveSmallestUnitAndSubsecDigits(validateUnitRange(smallestUnitStr, smallestUnit, 0, 4), subsecDigits2)];
    })(options);
    const providedTimeZone = void 0 !== timeZoneArg;
    return ((providedTimeZone2, timeZone, epochNano, roundingMode2, nanoInc2, subsecDigits2) => {
      epochNano = roundBigNanoToDayOriginInc(epochNano, BigInt(nanoInc2), roundingMode2);
      const offsetNano = timeZone.B(epochNano);
      return formatIsoDateTimeFields(epochNanoToIsoDateTime(epochNano + BigInt(offsetNano)), subsecDigits2) + (providedTimeZone2 ? formatOffsetNano(roundToMinute(offsetNano)) : "Z");
    })(providedTimeZone, queryTimeZone(providedTimeZone ? refineTimeZoneString(timeZoneArg) : "UTC"), instantSlots.epochNanoseconds, roundingMode, nanoInc, subsecDigits);
  }
  function formatZonedDateTimeIso(zonedDateTimeSlots0, options) {
    const displayOptions = ((options2) => {
      options2 = normalizeOptions(options2);
      const calendarDisplay = coerceCalendarDisplay(options2);
      const subsecDigits = coerceFractionalSecondDigits(options2);
      const offsetDisplay = coerceOffsetDisplay(options2);
      const roundingMode = coerceRoundingMode(options2, 4);
      const smallestUnit = coerceSmallestUnit(options2);
      return [calendarDisplay, coerceTimeZoneDisplay(options2), offsetDisplay, roundingMode, ...resolveSmallestUnitAndSubsecDigits(validateUnitRange(smallestUnitStr, smallestUnit, 0, 4), subsecDigits)];
    })(options);
    return ((calendar2, timeZoneId, timeZone, epochNano, calendarDisplay, timeZoneDisplay, offsetDisplay, roundingMode, nanoInc, subsecDigits) => {
      epochNano = roundBigNanoToDayOriginInc(epochNano, BigInt(nanoInc), roundingMode);
      const offsetNano = timeZone.B(epochNano);
      return formatIsoDateTimeFields(epochNanoToIsoDateTime(epochNano + BigInt(offsetNano)), subsecDigits) + formatOffsetNano(roundToMinute(offsetNano), offsetDisplay) + formatTimeZone(timeZoneId, timeZoneDisplay) + formatCalendar(calendar2, calendarDisplay);
    })(zonedDateTimeSlots0.calendar, zonedDateTimeSlots0.timeZone.id, zonedDateTimeSlots0.timeZone, zonedDateTimeSlots0.epochNanoseconds, ...displayOptions);
  }
  function formatPlainDateTimeIso(plainDateTimeSlots0, options) {
    const displayOptions = ((options2) => (options2 = normalizeOptions(options2), [coerceCalendarDisplay(options2), ...refineTimeDisplayTuple(options2)]))(options);
    return ((calendar2, isoDateTime, calendarDisplay, roundingMode, nanoInc, subsecDigits) => formatIsoDateTimeFields(roundDateTimeToInc(isoDateTime, nanoInc, roundingMode), subsecDigits) + formatCalendar(calendar2, calendarDisplay))(plainDateTimeSlots0.calendar, plainDateTimeSlots0, ...displayOptions);
  }
  function formatPlainDateIso(plainDateSlots, options) {
    return calendar2 = plainDateSlots.calendar, isoDate = plainDateSlots, calendarDisplay = refineDateDisplayOptions(options), formatIsoDateFields(isoDate) + formatCalendar(calendar2, calendarDisplay);
    var calendar2, isoDate, calendarDisplay;
  }
  function formatPlainYearMonthIso(plainYearMonthSlots, options) {
    return formatDateLikeIso(plainYearMonthSlots.calendar, formatIsoYearMonthFields, plainYearMonthSlots, refineDateDisplayOptions(options));
  }
  function formatPlainMonthDayIso(plainMonthDaySlots, options) {
    return formatDateLikeIso(plainMonthDaySlots.calendar, formatIsoMonthDayFields, plainMonthDaySlots, refineDateDisplayOptions(options));
  }
  function formatDateLikeIso(calendar2, formatSimple, isoDate, calendarDisplay) {
    const showCalendar = calendarDisplay > 1 || 0 === calendarDisplay && calendar2 !== isoCalendarImpl;
    return 1 === calendarDisplay ? calendar2 === isoCalendarImpl ? formatSimple(isoDate) : formatIsoDateFields(isoDate) : showCalendar ? formatIsoDateFields(isoDate) + formatCalendarId(getCalendarSlotId(calendar2), 2 === calendarDisplay) : formatSimple(isoDate);
  }
  function formatPlainTimeIso(slots, options) {
    return ((fields, roundingMode, nanoInc, subsecDigits) => formatTimeFields(roundTimeToInc(fields, nanoInc, roundingMode)[0], subsecDigits))(slots, ...refineTimeDisplayOptions(options));
  }
  function formatDurationIso(slots, options) {
    const [roundingMode, nanoInc, subsecDigits] = refineTimeDisplayOptions(options, 3);
    return nanoInc > 1 && ((slots = {
      ...slots,
      ...roundDayTimeDurationByInc(slots, nanoInc, roundingMode)
    }).sign = computeDurationSign(slots), validateDurationFields(slots)), formatDurationSlots(slots, subsecDigits);
  }
  function formatDurationSlots(durationSlots, subsecDigits) {
    const { sign } = durationSlots;
    const abs = -1 === sign ? negateDurationFields(durationSlots) : durationSlots;
    const { hours, minutes } = abs;
    const bigNano = durationSubMinuteToBigNano(abs);
    const wholeSec = Number(bigNano / bigNanoInSec);
    const subsecNano = Number(bigNano % bigNanoInSec);
    validateDurationTimeUnit(wholeSec);
    const subsecNanoString = formatSubsecNano(subsecNano, subsecDigits);
    const forceSec = subsecDigits >= 0 || !sign || subsecNanoString;
    return (sign < 0 ? "-" : "") + "P" + formatDurationFragments({
      "Y": formatDurationNumber(abs.years),
      "M": formatDurationNumber(abs.months),
      "W": formatDurationNumber(abs.weeks),
      "D": formatDurationNumber(abs.days)
    }) + (hours || minutes || wholeSec || forceSec ? "T" + formatDurationFragments({
      "H": formatDurationNumber(hours),
      "M": formatDurationNumber(minutes),
      "S": formatDurationNumber(wholeSec, forceSec) + subsecNanoString
    }) : "");
  }
  function formatDurationFragments(fragObj) {
    const parts = [];
    for (const fragName in fragObj) {
      const fragVal = fragObj[fragName];
      fragVal && parts.push(fragVal, fragName);
    }
    return parts.join("");
  }
  function formatDurationNumber(n, force) {
    if (!n && !force) {
      return "";
    }
    const options = /* @__PURE__ */ Object.create(null);
    return options.useGrouping = 0, n.toLocaleString("fullwide", options);
  }
  function formatIsoDateTimeFields(isoDateTime, subsecDigits) {
    return formatIsoDateFields(isoDateTime) + "T" + formatTimeFields(isoDateTime, subsecDigits);
  }
  function formatIsoDateFields(isoDate) {
    return formatIsoYearMonthFields(isoDate) + "-" + padNumber2(isoDate.day);
  }
  function formatIsoYearMonthFields(isoDate) {
    const { year } = isoDate;
    return (year < 0 || year > 9999 ? getSignStr(year) + padNumber(6, Math.abs(year)) : padNumber(4, year)) + "-" + padNumber2(isoDate.month);
  }
  function formatIsoMonthDayFields(isoDate) {
    return padNumber2(isoDate.month) + "-" + padNumber2(isoDate.day);
  }
  function formatTimeFields(timeFields, subsecDigits) {
    const parts = [padNumber2(timeFields.hour), padNumber2(timeFields.minute)];
    return -1 !== subsecDigits && parts.push(padNumber2(timeFields.second) + ((millisecond, microsecond, nanosecond, subsecDigits2) => formatSubsecNano(millisecond * nanoInMilli2 + microsecond * nanoInMicro2 + nanosecond, subsecDigits2))(timeFields.millisecond, timeFields.microsecond, timeFields.nanosecond, subsecDigits)), parts.join(":");
  }
  function formatOffsetNano(offsetNano, offsetDisplay = 0) {
    if (1 === offsetDisplay) {
      return "";
    }
    const [hour, nanoRemainder0] = divModFloor(Math.abs(offsetNano), nanoInHour2);
    const [minute, nanoRemainder1] = divModFloor(nanoRemainder0, nanoInMinute2);
    const [second, nanoRemainder2] = divModFloor(nanoRemainder1, nanoInSec2);
    return getSignStr(offsetNano) + padNumber2(hour) + ":" + padNumber2(minute) + (second || nanoRemainder2 ? ":" + padNumber2(second) + formatSubsecNano(nanoRemainder2) : "");
  }
  function formatTimeZone(timeZoneId, timeZoneDisplay) {
    return 1 !== timeZoneDisplay ? "[" + (2 === timeZoneDisplay ? "!" : "") + timeZoneId + "]" : "";
  }
  function formatCalendar(calendar2, calendarDisplay) {
    return calendarDisplay > 1 || 0 === calendarDisplay && calendar2 !== isoCalendarImpl ? formatCalendarId(getCalendarSlotId(calendar2), 2 === calendarDisplay) : "";
  }
  function formatCalendarId(calendarId, isCritical) {
    return "[" + (isCritical ? "!" : "") + "u-ca=" + calendarId + "]";
  }
  var trailingZerosRE = /0+$/;
  function formatSubsecNano(totalNano, subsecDigits) {
    let s = padNumber(9, totalNano);
    return s = void 0 === subsecDigits ? s.replace(trailingZerosRE, "") : s.slice(0, subsecDigits), s ? "." + s : "";
  }
  function getSignStr(num) {
    return num < 0 ? "-" : "+";
  }
  var icuRegExp = /^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/;
  var badCharactersRegExp = /[^\w\/:+-]+/;
  function refineTimeZoneId(rawId) {
    return resolveTimeZoneId(requireString(rawId));
  }
  function resolveTimeZoneId(rawId) {
    return resolveTimeZoneRecord(rawId).id;
  }
  var resolveTimeZoneRecord = /* @__PURE__ */ memoize((rawId) => {
    const upperRawId = rawId.toUpperCase();
    const offsetRecord = ((upperRawId2) => {
      const offsetNano = parseOffsetNanoMaybe(upperRawId2, 1);
      if (void 0 !== offsetNano) {
        return {
          id: formatOffsetNano(offsetNano),
          X: offsetNano,
          m: offsetNano
        };
      }
    })(upperRawId);
    if (offsetRecord) {
      return {
        kind: "fixed",
        ...offsetRecord
      };
    }
    const normId = "UTC" === upperRawId ? "UTC" : ((rawId2) => (badCharactersRegExp.test(rawId2) && throwRangeError(invalidTimeZone(rawId2)), icuRegExp.test(rawId2) && throwRangeError("Forbidden ICU TimeZone"), rawId2.toLowerCase().split("/").map((part, partI) => (part.length <= 3 || /\d/.test(part)) && !/etc|yap/.test(part) ? part.toUpperCase() : part.replace(/baja|dumont|[a-z]+/g, (a, i) => a.length <= 2 && !partI || "in" === a || "chat" === a ? a.toUpperCase() : a.length > 2 || !i ? capitalize(a).replace(/island|noronha|murdo|rivadavia|urville/, capitalize) : a)).join("/")))(rawId);
    return queryNamedTimeZoneRecord(normId);
  });
  var queryNamedTimeZoneRecord = /* @__PURE__ */ memoize((normId) => {
    if ("UTC" === normId) {
      return {
        kind: "utc",
        id: normId,
        m: normId
      };
    }
    const format = ((normId2) => new RawDateTimeFormat("en-u-hc-h23", {
      calendar: "iso8601",
      timeZone: normId2,
      era: "short",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric"
    }))(normId);
    return {
      kind: "named",
      id: normId,
      format,
      m: format.resolvedOptions().timeZone
    };
  });
  function queryTimeZone(rawTimeZoneId) {
    const record = resolveTimeZoneRecord(rawTimeZoneId);
    return queryTimeZoneRecord(record.id, record);
  }
  var queryTimeZoneRecord = /* @__PURE__ */ memoize((normTimeZoneId, record) => "named" === record.kind ? new IntlTimeZone(normTimeZoneId, record.m, record.format) : new FixedTimeZone(normTimeZoneId, record.m, "fixed" === record.kind ? record.X : 0));
  var FixedTimeZone = class {
    constructor(id, compareKey, offsetNano) {
      this.id = id, this.m = compareKey, this.X = offsetNano;
    }
    B() {
      return this.X;
    }
    N(isoDateTime) {
      return [isoDateTimeAndOffsetToEpochNano(isoDateTime, this.X)];
    }
    C() {
    }
  };
  var IntlTimeZone = class {
    constructor(id, compareKey, format) {
      this.id = id, this.m = compareKey, this.oe = ((computeOffsetSec, periodDays) => {
        const getSample = memoize(computeOffsetSec);
        const getSplit = memoize(createSplitTuple);
        const periodSec = 86400 * periodDays;
        function getOffsetSec(epochSec) {
          const [startEpochSec, endEpochSec] = computePeriod(epochSec, periodSec);
          const clampedStartEpochSec = clampIntlSampleEpochSec(startEpochSec);
          const clampedEndEpochSec = clampIntlSampleEpochSec(endEpochSec);
          const startOffsetSec = getSample(clampedStartEpochSec);
          const endOffsetSec = getSample(clampedEndEpochSec);
          return startOffsetSec === endOffsetSec ? startOffsetSec : pinch(getSplit(clampedStartEpochSec, clampedEndEpochSec), startOffsetSec, endOffsetSec, epochSec);
        }
        function searchTransition(searchEpochSec, direction, searchLimit, epochSec = searchEpochSec) {
          let [startEpochSec, endEpochSec] = computePeriod(searchEpochSec, periodSec);
          const inc = periodSec * direction;
          const inBounds = () => direction < 0 ? endEpochSec > searchLimit : startEpochSec < searchLimit;
          for (; inBounds(); ) {
            const clampedStartEpochSec = clampIntlSampleEpochSec(startEpochSec);
            const clampedEndEpochSec = clampIntlSampleEpochSec(endEpochSec);
            const startOffsetSec = getSample(clampedStartEpochSec);
            const endOffsetSec = getSample(clampedEndEpochSec);
            if (startOffsetSec !== endOffsetSec) {
              const split = getSplit(clampedStartEpochSec, clampedEndEpochSec);
              pinch(split, startOffsetSec, endOffsetSec);
              const transitionEpochSec = split[0];
              if ((compareNumbers(transitionEpochSec, epochSec) || 1) === direction) {
                return transitionEpochSec;
              }
            }
            startEpochSec += inc, endEpochSec += inc;
          }
        }
        function pinch(split, startOffsetSec, endOffsetSec, forEpochSec) {
          let offsetSec;
          let splitDurSec;
          for (; (void 0 === forEpochSec || void 0 === (offsetSec = forEpochSec < split[0] ? startOffsetSec : forEpochSec >= split[1] ? endOffsetSec : void 0)) && (splitDurSec = split[1] - split[0]); ) {
            const middleEpochSec = split[0] + Math.floor(splitDurSec / 2);
            computeOffsetSec(middleEpochSec) === endOffsetSec ? split[1] = middleEpochSec : split[0] = middleEpochSec + 1;
          }
          return offsetSec;
        }
        return {
          Ae(zonedEpochSec) {
            const wideOffsetSec0 = getOffsetSec(zonedEpochSec - 86400);
            const wideOffsetSec1 = getOffsetSec(zonedEpochSec + 86400);
            const wideUtcEpochSec0 = zonedEpochSec - wideOffsetSec0;
            const wideUtcEpochSec1 = zonedEpochSec - wideOffsetSec1;
            if (wideOffsetSec0 === wideOffsetSec1) {
              return [wideUtcEpochSec0];
            }
            const narrowOffsetSec0 = getOffsetSec(wideUtcEpochSec0);
            return narrowOffsetSec0 === getOffsetSec(wideUtcEpochSec1) ? [zonedEpochSec - narrowOffsetSec0] : wideOffsetSec0 > wideOffsetSec1 ? [wideUtcEpochSec0, wideUtcEpochSec1] : [];
          },
          ze: getOffsetSec,
          C(epochSec, direction) {
            if (!(direction > 0 && epochSec >= 864e10)) {
              if (direction < 0) {
                if (epochSec <= minPossibleTransitionSec) {
                  return;
                }
                return epochSec > 4e9 ? searchTransition(epochSec, -1, epochSec - 94867200) ?? searchTransition(4e9, -1, minPossibleTransitionSec) : searchTransition(epochSec, -1, minPossibleTransitionSec);
              }
              return searchTransition(Math.max(epochSec, minPossibleTransitionSec) - 1, 1, Math.max(epochSec, Math.floor(Date.now() / 1e3)) + 94867200, epochSec);
            }
          }
        };
      })(/* @__PURE__ */ ((format2) => (epochSec) => {
        const intlParts = formatEpochMilliToPartsRecord(format2, 1e3 * epochSec);
        return 86400 * isoPartsToEpochDays(((intlParts2) => {
          const relatedYear = intlParts2.relatedYear;
          if (void 0 !== relatedYear) {
            return parseInt(relatedYear);
          }
          const year = parseInt(intlParts2.year);
          return void 0 !== intlParts2.era && "bce" === normalizeEraName(intlParts2.era) ? 1 - year : year;
        })(intlParts), parseInt(intlParts.month), parseInt(intlParts.day)) + 3600 * parseInt(intlParts.hour) + 60 * parseInt(intlParts.minute) + parseInt(intlParts.second) - epochSec;
      })(format), ((timeZoneId) => {
        const timeZoneName = timeZoneId.split("/").pop();
        return timeZonePeriodDaysByName[timeZoneName] || 19;
      })(id));
    }
    B(epochNano) {
      return this.oe.ze(((epochNano2) => epochNanoToSecMod(epochNano2)[0])(epochNano)) * nanoInSec2;
    }
    N(isoDateTime) {
      const zonedEpochSec = 86400 * isoDateToEpochDays(isoDateTime) + timeFieldsToSec(isoDateTime);
      const subsecNano = timeFieldsToSubsecNano(isoDateTime);
      return this.oe.Ae(zonedEpochSec).map((epochSec) => checkEpochNanoInBounds(BigInt(epochSec) * bigNanoInSec + BigInt(subsecNano)));
    }
    C(epochNano, direction) {
      const [epochSec, subsecNano] = epochNanoToSecMod(epochNano);
      const resEpochSec = this.oe.C(epochSec + (direction > 0 || subsecNano ? 1 : 0), direction);
      if (void 0 !== resEpochSec) {
        return BigInt(resEpochSec) * bigNanoInSec;
      }
    }
  };
  function createSplitTuple(startEpochSec, endEpochSec) {
    return [startEpochSec, endEpochSec];
  }
  function computePeriod(epochSec, periodSec) {
    const startEpochSec = Math.floor(epochSec / periodSec) * periodSec;
    return [startEpochSec, startEpochSec + periodSec];
  }
  function clampIntlSampleEpochSec(epochSec) {
    return constrainToRange2(epochSec, -1e10, 864e10);
  }
  function refineMaybeZonedDateTimeObjectLike(refineTimeZoneString, calendar2, bag) {
    const fields = readAndRefineBagFields(bag, getCalendarFieldNames(calendar2, dateTimeAndZoneFieldNamesAlpha, dateTimeAndZoneFieldNamesWithEraAlpha), zonedDateTimeFieldRefiners, [], 0);
    const isZoned = void 0 !== fields.timeZone;
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2);
    const isoDate = createDateFromRefinedFields(fields, calendar2, year, monthCodeParts, 0);
    if (isZoned) {
      const timeFields = resolveTimeFields(fields);
      const timeZone = queryTimeZone(refineTimeZoneString(fields.timeZone));
      return {
        epochNanoseconds: getMatchingInstantFor(timeZone, combineDateAndTime(isoDate, timeFields), fields.offset),
        timeZone,
        calendar: calendar2
      };
    }
    return isoDate;
  }
  function refineZonedDateTimeObjectLike(refineTimeZoneString, calendar2, bag, options) {
    const fields = readAndRefineBagFields(bag, getCalendarFieldNames(calendar2, dateTimeAndZoneFieldNamesAlpha, dateTimeAndZoneFieldNamesWithEraAlpha), zonedDateTimeFieldRefiners, timeZoneFieldNames, 0);
    const timeZoneId = refineTimeZoneString(fields.timeZone);
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2);
    const [overflow, offsetDisambig, epochDisambig] = refineZonedFieldOptions(options);
    const isoDate = createDateFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow);
    const timeFields = resolveTimeFields(fields, overflow);
    const timeZone = queryTimeZone(timeZoneId);
    return createZonedEpochNanoSlots(getMatchingInstantFor(timeZone, combineDateAndTime(isoDate, timeFields), fields.offset, offsetDisambig, epochDisambig), timeZone, calendar2);
  }
  function refinePlainDateTimeObjectLike(calendar2, bag, options) {
    const fields = readAndRefineBagFields(bag, getCalendarFieldNames(calendar2, dateTimeFieldNamesAlpha, dateTimeFieldNamesWithEraAlpha), dateTimeFieldRefiners, [], 0);
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2);
    const overflow = refineOverflowOptions(options);
    return createDateTimeFromRefinedFields(createDateFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow), resolveTimeFields(fields, overflow), calendar2);
  }
  function refinePlainDateObjectLike(calendar2, bag, options, requireFields = []) {
    const fields = readAndRefineBagFields(bag, getCalendarFieldNames(calendar2, dateFieldNamesAlpha, dateFieldNamesWithEraAlpha), dateFieldRefiners, requireFields);
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2);
    return createDateFromRefinedFields(fields, calendar2, year, monthCodeParts, refineOverflowOptions(options));
  }
  function refinePlainYearMonthObjectLike(calendar2, bag, options, requireFields) {
    const fields = readAndRefineBagFields(bag, getCalendarFieldNames(calendar2, yearMonthFieldNamesAlpha, yearMonthFieldNamesWithEraAlpha), dateFieldRefiners, requireFields);
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2, 1);
    return createYearMonthFromRefinedFields(fields, calendar2, year, monthCodeParts, refineOverflowOptions(options));
  }
  function refinePlainMonthDayObjectLike(calendar2, calendarAbsent, bag, options) {
    const fields = readAndRefineBagFields(bag, getCalendarFieldNames(calendar2, dateFieldNamesAlpha, dateFieldNamesWithEraAlpha), dateFieldRefiners, dayFieldNamesAsc, 0);
    calendarAbsent && void 0 !== fields.month && void 0 === fields.monthCode && void 0 === fields.year && (fields.year = 1972);
    const [year, monthCodeParts] = refineMonthDayFields(fields, calendar2);
    return createMonthDayFromRefinedFields(fields, calendar2, year, monthCodeParts, refineOverflowOptions(options));
  }
  function refinePlainTimeObjectLike(bag, options) {
    return resolveTimeFields(readAndRefineBagFields(bag, timeFieldNamesAlpha, timeFieldRefiners, [], 1), refineOverflowOptions(options));
  }
  function refineDurationObjectLike(bag) {
    const durationFields = readAndRefineBagFields(bag, durationFieldNamesAlpha, durationFieldRefiners);
    return createDurationSlots(validateDurationFields({
      ...durationFieldDefaults,
      ...durationFields
    }));
  }
  function throwFailedParse(s) {
    throwRangeError(failedParse(s));
  }
  function parseInstant(s) {
    const organized = parseDateTimeLike(s = requireString(toPrimitiveWithStringHint(s)));
    let offsetNano;
    return organized || throwFailedParse(s), organized.I ? offsetNano = 0 : organized.offset ? offsetNano = parseOffsetNano(organized.offset) : throwFailedParse(s), createEpochNanoSlots(isoDateTimeAndOffsetToEpochNano(organized, offsetNano));
  }
  function parseRelativeToSlots(s, resolveCalendar) {
    const organized = parseDateTimeLike(requireString(s));
    return organized && organized.timeZoneId ? finalizeZonedDateTime(organized, resolveCalendar, void 0) : finalizeDate(parsePlainDateLike(s), resolveCalendar);
  }
  function parseZonedDateTime(s, resolveCalendar, options) {
    const organized = parseDateTimeLike(requireString(s));
    return organized && organized.timeZoneId || throwFailedParse(s), finalizeZonedDateTime(organized, resolveCalendar, options);
  }
  function parsePlainDateTime(s, resolveCalendar) {
    const organized = parsePlainDateLike(s);
    return checkIsoDateTimeInBounds(organized), {
      ...combineDateAndTime(organized, organized),
      calendar: resolveCalendar(organized.calendarId)
    };
  }
  function parsePlainDate(s, resolveCalendar) {
    return finalizeDate(parsePlainDateLike(s), resolveCalendar);
  }
  function parsePlainYearMonth(s, resolveCalendar) {
    const organized = parseYearMonthOnly(requireString(s)) || parsePlainDateLike(s);
    const calendar2 = resolveCalendar(organized.calendarId);
    return createDateSlots(checkIsoYearMonthInBounds(moveToStartOfMonth(calendar2, checkIsoYearMonthInBounds(organized))), calendar2);
  }
  function parsePlainMonthDay(s, resolveCalendar) {
    const organized = parseMonthDayOnly(requireString(s)) || parsePlainDateLike(s);
    if ("iso8601" === organized.calendarId) {
      return createDateSlots({
        ...organized,
        year: 1972
      }, resolveCalendar("iso8601"));
    }
    const { calendar: calendar2 } = finalizeDate(organized, resolveCalendar);
    const { year: origYear, month: origMonth, day } = computeCalendarDateFields(calendar2, organized);
    const [monthCodeNumber, isLeapMonth] = computeCalendarMonthCodeParts(calendar2, origYear, origMonth);
    const yearMonthFields = calendar2 ? calendar2.u(monthCodeNumber, isLeapMonth, day) : computeIsoYearMonthFieldsForMonthDay(monthCodeNumber, isLeapMonth);
    return yearMonthFields || throwRangeError("Cannot guess year"), createDateSlots(checkIsoDateInBounds(computeCalendarIsoFieldsFromParts(calendar2, yearMonthFields.year, yearMonthFields.month, day)), calendar2);
  }
  function parsePlainTime(s) {
    const organized = parseDateTimeLike(s = requireString(s)) || parseTimeOnly(s);
    return (!organized || !organized.se || organized.I || parseYearMonthOnly(s) || parseMonthDayOnly(s)) && throwFailedParse(s), createTimeSlots(organized);
  }
  function parseDuration(s) {
    const parts = durationRegExp.exec(requireString(s));
    parts && !invalidDurationRegExp.test(s) || throwFailedParse(s);
    const fraction = nanoToGivenFields(3600 * parseSubsecNano(parts[7] || "") + 60 * parseSubsecNano(parts[9] || "") + parseSubsecNano(parts[11] || ""), 4, durationFieldNamesAsc);
    const durationFields = {
      ...fraction,
      years: parseInt0(parts[2]),
      months: parseInt0(parts[3]),
      weeks: parseInt0(parts[4]),
      days: parseInt0(parts[5]),
      hours: parseInt0(parts[6]),
      minutes: parseInt0(parts[8]) + fraction.minutes,
      seconds: parseInt0(parts[10]) + fraction.seconds
    };
    return createDurationSlots(validateDurationFields("-" === parts[1] ? negateDurationFields(durationFields) : durationFields));
  }
  function parseCalendarId(s) {
    const organized = parseDateTimeLike(s) || parseYearMonthOnly(s) || parseMonthDayOnly(s) || parseTimeOnly(s);
    return organized ? organized.calendarId : s;
  }
  function parseTimeZoneId(s) {
    const parsed = parseDateTimeLike(s);
    return parsed && (parsed.timeZoneId || parsed.I && "UTC" || parsed.offset) || s;
  }
  function parsePlainDateLike(s) {
    const organized = parseDateTimeLike(requireString(s));
    return organized && !organized.I || throwFailedParse(s), organized;
  }
  function finalizeZonedDateTime(organized, resolveCalendar, options) {
    const timeZone = queryTimeZone(resolveTimeZoneId(organized.timeZoneId));
    let epochNano;
    if (organized.se) {
      const offsetNano = organized.offset ? parseOffsetNano(organized.offset) : void 0;
      const [, offsetDisambig, epochDisambig] = refineZonedFieldOptions(options);
      epochNano = getMatchingInstantFor(timeZone, organized, offsetNano, offsetDisambig, epochDisambig, !(timeZone.X || void 0 === organized.offset || (offset = organized.offset, offset.length > 6)), organized.I);
    } else {
      refineZonedFieldOptions(options), epochNano = getStartOfDayInstantFor(timeZone, organized);
    }
    var offset;
    return checkEpochNanoInBounds(epochNano), createZonedEpochNanoSlots(epochNano, timeZone, resolveCalendar(organized.calendarId));
  }
  function finalizeDate(organized, resolveCalendar) {
    return createDateSlots(checkIsoDateInBounds(organized), resolveCalendar(organized.calendarId));
  }
  function timeRegExpStr(separatorIndex, leapSecondStr = "") {
    return `([01]\\d|2[0-3])(?:(:?)([0-5]\\d)(?:\\${separatorIndex}([0-5]\\d${leapSecondStr})(?:[.,](\\d{1,9}))?)?)?`;
  }
  var dateTimeRegExpStr = "((?!-0{6})[+-]\\d{6}|\\d{4})(-?)(0[1-9]|1[0-2])\\2(0[1-9]|[12]\\d|3[01])(?:[Tt ]" + timeRegExpStr(6, "|60") + "(?:([Zz])|(([+-])" + timeRegExpStr(14) + "))?)?";
  var yearMonthRegExp = /* @__PURE__ */ createRegExp("((?!-0{6})[+-]\\d{6}|\\d{4})-?(0[1-9]|1[0-2])(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)");
  var monthDayRegExp = /* @__PURE__ */ createRegExp("(?:--)?(0[1-9]|1[0-2])-?(0[1-9]|[12]\\d|3[01])(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)");
  var dateTimeRegExp = /* @__PURE__ */ createRegExp(dateTimeRegExpStr + "(?:\\[!?([+-](?:[01]\\d|2[0-3])(?::?[0-5]\\d)?|[a-zA-Z._][\\w.+-]*(?:/[a-zA-Z._][\\w.+-]*)*)\\])?((?:\\[!?[a-z_][a-z\\d_-]*=[a-zA-Z\\d]+(?:-[a-zA-Z\\d]+)*\\])*)");
  var annotationRegExp = /\[(!?)([^=]+)=([^\]]+)/g;
  var durationRegExp = /^([+-])?P(\d+Y)?(\d+M)?(\d+W)?(\d+D)?(?:T(?:(\d+)(?:[.,](\d{1,9}))?H)?(?:(\d+)(?:[.,](\d{1,9}))?M)?(?:(\d+)(?:[.,](\d{1,9}))?S)?)?$/i;
  var invalidDurationRegExp = /[PT]$|[.,]\d+[HMS]./i;
  function parseDateTimeLike(s) {
    const parts = dateTimeRegExp.exec(s);
    if (!parts) {
      return;
    }
    const organized = ((parts2) => ({
      year: parseInt(parts2[1]),
      month: parseInt(parts2[3]),
      day: parseInt(parts2[4]),
      ...nanoToTimeAndDay(parseSubsecNano(parts2[9] || ""))[0],
      hour: parseInt0(parts2[5]),
      minute: parseInt0(parts2[7]),
      second: Math.min(parseInt0(parts2[8]), 59),
      ...organizeAnnotationParts(parts2[18], parts2[19]),
      se: !!parts2[5],
      I: !!parts2[10],
      offset: parts2[11]
    }))(parts);
    return validateIsoDateFields(organized);
  }
  function parseYearMonthOnly(s) {
    const parts = yearMonthRegExp.exec(s);
    return parts ? requireIsoCalendar(((parts2) => ({
      year: parseInt(parts2[1]),
      month: parseInt(parts2[2]),
      day: 1,
      ...organizeAnnotationParts(parts2[3], parts2[4])
    }))(parts)) : void 0;
  }
  function parseMonthDayOnly(s) {
    const parts = monthDayRegExp.exec(s);
    if (parts) {
      const organized = ((parts2) => ({
        year: 1972,
        month: parseInt(parts2[1]),
        day: parseInt(parts2[2]),
        ...organizeAnnotationParts(parts2[3], parts2[4])
      }))(parts);
      if (allPropsEqual(calendarDateFieldNamesAsc, isoDate = organized, constrainIsoDateFields(isoDate))) {
        return requireIsoCalendar(organized);
      }
    }
    var isoDate;
  }
  function requireIsoCalendar(organized) {
    return "iso8601" !== organized.calendarId && throwFailedParse(organized.calendarId), organized;
  }
  function parseTimeOnly(s) {
    const organized = parseDateTimeLike(s.replace(/^t?/i, "0000-01-01T"));
    return organized && !organized.I ? organized : void 0;
  }
  function organizeAnnotationParts(timeZoneId, s) {
    let calendarIsCritical;
    const calendarIds = [];
    return s.replace(annotationRegExp, (whole, criticalStr, key, value) => ("u-ca" === key ? (calendarIds.push(value.toLowerCase()), calendarIsCritical || (calendarIsCritical = criticalStr)) : criticalStr && throwFailedParse(whole), "")), calendarIds.length > 1 && calendarIsCritical && throwFailedParse(s), {
      timeZoneId,
      calendarId: calendarIds[0] || "iso8601"
    };
  }
  function mergeCalendarFields(calendar2, baseFields, additionalFields) {
    const merged = Object.assign(/* @__PURE__ */ Object.create(null), baseFields);
    return spliceFields(merged, additionalFields, monthFieldNames), getCalendarEraOrigins(calendar2) && (spliceFields(merged, additionalFields, allYearFieldNames), calendar2 && calendar2.je && spliceFields(merged, additionalFields, monthDayFieldNames, eraYearFieldNames)), merged;
  }
  function spliceFields(dest, additional, allPropNames, deletablePropNames) {
    let anyMatching = 0;
    const nonMatchingPropNames = [];
    for (const propName of allPropNames) {
      void 0 !== additional[propName] ? anyMatching = 1 : nonMatchingPropNames.push(propName);
    }
    if (Object.assign(dest, additional), anyMatching) {
      for (const deletablePropName of deletablePropNames || nonMatchingPropNames) {
        delete dest[deletablePropName];
      }
    }
  }
  function mergeZonedDateTimeFields(calendar2, zonedDateTimeSlots, modFields) {
    const validFieldNames = getCalendarFieldNames(calendar2, dateTimeAndOffsetFieldNamesAlpha, dateTimeAndOffsetFieldNamesWithEraAlpha);
    const zonedSlots = zonedEpochSlotsToIso(zonedDateTimeSlots);
    const { year, month, day } = computeCalendarDateFields(calendar2, zonedSlots);
    const origFields = {
      year,
      monthCode: computeMonthCode(calendar2, year, month),
      day,
      hour: zonedSlots.hour,
      minute: zonedSlots.minute,
      second: zonedSlots.second,
      millisecond: zonedSlots.millisecond,
      microsecond: zonedSlots.microsecond,
      nanosecond: zonedSlots.nanosecond,
      offset: zonedSlots.offsetNanoseconds
    };
    const partialFields = readAndRefineBagFields(modFields, validFieldNames, zonedDateTimeFieldRefiners);
    const mergedCalendarFields = mergeCalendarFields(calendar2, origFields, partialFields);
    return [{
      ...origFields,
      ...partialFields
    }, mergedCalendarFields];
  }
  function mergeDateTimeFields(calendar2, plainDateTimeSlots, modFields) {
    const validFieldNames = getCalendarFieldNames(calendar2, dateTimeFieldNamesAlpha, dateTimeFieldNamesWithEraAlpha);
    const { year, month, day } = computeCalendarDateFields(calendar2, plainDateTimeSlots);
    const origFields = {
      year,
      monthCode: computeMonthCode(calendar2, year, month),
      day,
      hour: plainDateTimeSlots.hour,
      minute: plainDateTimeSlots.minute,
      second: plainDateTimeSlots.second,
      millisecond: plainDateTimeSlots.millisecond,
      microsecond: plainDateTimeSlots.microsecond,
      nanosecond: plainDateTimeSlots.nanosecond
    };
    const partialFields = readAndRefineBagFields(modFields, validFieldNames, dateTimeFieldRefiners);
    const mergedCalendarFields = mergeCalendarFields(calendar2, origFields, partialFields);
    return [{
      ...origFields,
      ...partialFields
    }, mergedCalendarFields];
  }
  function mergeDateFields(calendar2, plainDateSlots, modFields) {
    const validFieldNames = getCalendarFieldNames(calendar2, dateFieldNamesAlpha, dateFieldNamesWithEraAlpha);
    const { year, month, day } = computeCalendarDateFields(calendar2, plainDateSlots);
    return mergeCalendarFields(calendar2, {
      year,
      monthCode: computeMonthCode(calendar2, year, month),
      day
    }, readAndRefineBagFields(modFields, validFieldNames, dateFieldRefiners));
  }
  function mergeYearMonthFields(calendar2, plainYearMonthSlots, modFields) {
    const validFieldNames = getCalendarFieldNames(calendar2, yearMonthFieldNamesAlpha, yearMonthFieldNamesWithEraAlpha);
    const { year, month } = computeCalendarDateFields(calendar2, plainYearMonthSlots);
    return mergeCalendarFields(calendar2, {
      year,
      monthCode: computeMonthCode(calendar2, year, month)
    }, readAndRefineBagFields(modFields, validFieldNames, dateFieldRefiners));
  }
  function mergeMonthDayFields(calendar2, plainMonthDaySlots, modFields) {
    const validFieldNames = getCalendarFieldNames(calendar2, dateFieldNamesAlpha, dateFieldNamesWithEraAlpha);
    const { year, month, day } = computeCalendarDateFields(calendar2, plainMonthDaySlots);
    return mergeCalendarFields(calendar2, {
      monthCode: computeMonthCode(calendar2, year, month),
      day
    }, readAndRefineBagFields(modFields, validFieldNames, dateFieldRefiners));
  }
  function createZonedDateTimeFromMergedFields(zonedDateTimeSlots, mergedAllFields, calendarFields, year, monthCodeParts, overflow, offsetDisambig, epochDisambig) {
    const { calendar: calendar2, timeZone } = zonedDateTimeSlots;
    return createZonedEpochNanoSlots(getMatchingInstantFor(timeZone, combineDateAndTime(createDateFromRefinedFields(calendarFields, calendar2, year, monthCodeParts, overflow), constrainTimeFields(mergedAllFields, overflow)), mergedAllFields.offset, offsetDisambig, epochDisambig), timeZone, calendar2);
  }
  function createDateTimeFromMergedFields(mergedAllFields, calendarFields, calendar2, year, monthCodeParts, overflow) {
    return createDateTimeFromRefinedFields(createDateFromRefinedFields(calendarFields, calendar2, year, monthCodeParts, overflow), constrainTimeFields(mergedAllFields, overflow), calendar2);
  }
  function mergeTimeFields(initialFields, modFields) {
    return {
      ...pluckProps(timeFieldNamesAlpha, initialFields),
      ...readAndRefineBagFields(modFields, timeFieldNamesAlpha, timeFieldRefiners)
    };
  }
  function mergeDurationFields(slots, fields) {
    return createDurationSlots((initialFields = slots, modFields = fields, validateDurationFields({
      ...initialFields,
      ...readAndRefineBagFields(modFields, durationFieldNamesAlpha, durationFieldRefiners)
    })));
    var initialFields, modFields;
  }
  function computeMonthCode(calendar2, year, month) {
    const [monthCodeNumber, isLeapMonth] = computeCalendarMonthCodeParts(calendar2, year, month);
    return formatMonthCode(monthCodeNumber, isLeapMonth);
  }
  function totalDuration(refineRelativeTo, slots, options) {
    const [totalUnit, relativeToSlots] = ((options2, refineRelativeTo2) => {
      const relativeToInternals = refineRelativeTo2((options2 = normalizeOptionsOrString(options2, "unit")).relativeTo);
      let totalUnit2 = coerceTotalUnit(options2);
      return totalUnit2 = requirePropDefined("unit", totalUnit2), [totalUnit2, relativeToInternals];
    })(options, refineRelativeTo);
    const maxDurationUnit = getMaxDurationUnit(slots);
    const maxUnit = Math.max(totalUnit, maxDurationUnit);
    const isZoned = relativeToSlots && isZonedEpochSlots(relativeToSlots);
    if (!relativeToSlots && isUniformUnit(maxUnit, isZoned)) {
      return totalDayTimeDuration(slots, totalUnit);
    }
    if (relativeToSlots || throwRangeError("Missing relativeTo"), !slots.sign && (!isZoned || totalUnit < 6)) {
      return 0;
    }
    const [balancedDuration, endEpochNano, relativeOps] = spanRelativeDuration(relativeToSlots, slots, Math.max(totalUnit, 3));
    return isUniformUnit(totalUnit, isZoned) ? totalDayTimeDuration(balancedDuration, totalUnit) : ((durationFields, endEpochNano2, totalUnit2, relativeOps2) => {
      const fieldName = durationFieldNamesAsc[totalUnit2];
      const baseDurationFields = clearDurationFields(totalUnit2, durationFields);
      return totalRelativeUnit(durationFields[fieldName], computeDurationSign(durationFields) || 1, endEpochNano2, (value) => (baseDurationFields[fieldName] = value, moveRelativeMarkerToEpochNano(relativeOps2, baseDurationFields)));
    })(balancedDuration, endEpochNano, totalUnit, relativeOps);
  }
  function totalDayTimeDuration(durationFields, totalUnit) {
    return divideNanoToNumber(durationDayTimeToBigNano(durationFields), BigInt(unitNanoMap[totalUnit]));
  }
  function instantToZonedDateTime(instantSlots, timeZone, calendar2) {
    return createZonedEpochNanoSlots(instantSlots.epochNanoseconds, timeZone, calendar2);
  }
  function zonedDateTimeToInstant(zonedDateTimeSlots0) {
    return createEpochNanoSlots(zonedDateTimeSlots0.epochNanoseconds);
  }
  function zonedDateTimeToDateTime(zonedDateTimeSlots0) {
    return createDateTimeSlots(zonedEpochSlotsToIso(zonedDateTimeSlots0), zonedDateTimeSlots0.calendar);
  }
  function zonedDateTimeToDate(zonedDateTimeSlots0) {
    return createDateSlots(zonedEpochSlotsToIso(zonedDateTimeSlots0), zonedDateTimeSlots0.calendar);
  }
  function zonedDateTimeToTime(zonedDateTimeSlots0) {
    return createTimeSlots(zonedEpochSlotsToIso(zonedDateTimeSlots0));
  }
  function dateTimeToZonedDateTime(plainDateTimeSlots, timeZone, epochDisambig) {
    return createZonedEpochNanoSlots(checkEpochNanoInBounds(getSingleInstantFor(timeZone, plainDateTimeSlots, epochDisambig)), timeZone, plainDateTimeSlots.calendar);
  }
  function dateToZonedDateTime(plainDateSlots, timeZone, timeFields) {
    let epochNano;
    return epochNano = timeFields ? getSingleInstantFor(timeZone, combineDateAndTime(plainDateSlots, timeFields)) : getStartOfDayInstantFor(timeZone, combineDateAndTime(plainDateSlots, timeFieldDefaults)), createZonedEpochNanoSlots(epochNano, timeZone, plainDateSlots.calendar);
  }
  function yearMonthToDate(calendar2, input, bag) {
    return mergeFieldsIntoDate(calendar2, pluckProps(getCalendarFieldNames(calendar2, yearMonthCodeFieldNamesAlpha, yearMonthCodeFieldNamesWithEraAlpha), input), readAndRefineBagFields(requireObjectLike(bag), dayFieldNamesAsc, dateFieldRefiners, []));
  }
  function monthDayToDate(calendar2, input, bag) {
    const extraFieldNames = getCalendarFieldNames(calendar2, yearFieldNamesAsc, yearFieldNamesWithEraAlpha);
    return mergeFieldsIntoDate(calendar2, pluckProps(monthCodeDayFieldNamesAlpha, input), readAndRefineBagFields(requireObjectLike(bag), extraFieldNames, dateFieldRefiners, []));
  }
  function fieldsToMonthDay(calendar2, input) {
    const refinedFields = readAndRefineBagFields(input, monthCodeDayFieldNamesAlpha, dateFieldRefiners);
    const [year, monthCodeParts] = refineMonthDayFields(refinedFields, calendar2);
    return createMonthDayFromRefinedFields(refinedFields, calendar2, year, monthCodeParts, 0);
  }
  function fieldsToYearMonth(calendar2, input) {
    const refinedFields = readAndRefineBagFields(input, getCalendarFieldNames(calendar2, yearMonthCodeFieldNamesAlpha, yearMonthCodeFieldNamesWithEraAlpha), dateFieldRefiners);
    const [year, monthCodeParts] = refineCalendarDateFields(refinedFields, calendar2, 1);
    return createYearMonthFromRefinedFields(refinedFields, calendar2, year, monthCodeParts, 0);
  }
  function mergeFieldsIntoDate(calendar2, inputFields, extraFields) {
    const mergedFieldNames = getCalendarFieldNames(calendar2, yearMonthCodeDayFieldNamesAlpha, yearMonthCodeDayFieldNamesWithEraAlpha);
    let mergedFields = mergeCalendarFields(calendar2, inputFields, extraFields);
    mergedFields = readAndRefineBagFields(mergedFields, mergedFieldNames, dateFieldRefiners, []);
    const [year, monthCodeParts] = refineCalendarDateFields(mergedFields, calendar2);
    return createDateFromRefinedFields(mergedFields, calendar2, year, monthCodeParts, 0);
  }
  function epochMilliToInstant(epochMilli) {
    return createEpochNanoSlots(checkEpochNanoInBounds(BigInt(toStrictInteger(epochMilli)) * bigNanoInMilli));
  }
  function epochNanoToInstant(epochNano) {
    return createEpochNanoSlots(checkEpochNanoInBounds(toBigInt(epochNano)));
  }
  function applyPlainFormatTimeZone(options) {
    return options.timeZone = "UTC", ["full", "long"].includes(options.timeStyle) && (options.timeStyle = "medium"), options;
  }
  function applyZonedFormatTimeZone(options, timeZoneId) {
    return void 0 !== options.timeZone && throwTypeError("Cannot specify TimeZone"), options.timeZone = timeZoneId, options;
  }
  function checkResolvedCalendarCompatible(format, slots, strictCalendarCheck) {
    (strictCalendarCheck || slots.calendar !== isoCalendarImpl) && checkCalendarIdsMatch(getCalendarSlotId(slots.calendar), format.resolvedOptions().calendar);
  }
  function createOptionsTransformer(shapeFieldNames, invalidShapeFieldNames, ignoredFieldNames, defaultShapeFields, dateStyleReplacementFields) {
    const shapeFieldNameSet = new Set(shapeFieldNames);
    const invalidShapeFieldNameSet = new Set(invalidShapeFieldNames);
    const ignoredFieldNameSet = new Set(ignoredFieldNames);
    return (options, allowPartialOverlap) => {
      let dateStyle;
      let timeStyle;
      const granularShapeFields = {};
      const modifierFields = {};
      const otherFields = {};
      let hasInvalidGranularShapeFields = 0;
      let hasInvalidStyleFields = 0;
      for (const name of Object.keys(options)) {
        const value = options[name];
        void 0 === value || ignoredFieldNameSet.has(name) || (shapeFieldNameSet.has(name) ? "dateStyle" === name ? dateStyle = value : "timeStyle" === name ? timeStyle = value : granularShapeFields[name] = value : "era" === name ? modifierFields[name] = value : invalidShapeFieldNameSet.has(name) ? "dateStyle" === name || "timeStyle" === name ? hasInvalidStyleFields = 1 : hasInvalidGranularShapeFields = 1 : otherFields[name] = value);
      }
      const hasDateStyle = void 0 !== dateStyle;
      const hasTimeStyle = void 0 !== timeStyle;
      const hasAnyStyle = hasDateStyle || hasTimeStyle;
      const hasGranularShapeFields = Object.keys(granularShapeFields).length > 0;
      const hasInvalids = hasInvalidGranularShapeFields || hasInvalidStyleFields;
      const hasShapeFields = hasGranularShapeFields || hasDateStyle || hasTimeStyle;
      const hasModifierFields = Object.keys(modifierFields).length > 0;
      (!allowPartialOverlap && hasInvalids || allowPartialOverlap && hasInvalids && !hasShapeFields || hasAnyStyle && (hasGranularShapeFields || hasModifierFields || hasInvalidGranularShapeFields)) && throwTypeError("Invalid formatting options");
      const transformedOptions = {};
      return hasAnyStyle || hasShapeFields || Object.assign(transformedOptions, defaultShapeFields), Object.assign(transformedOptions, granularShapeFields, modifierFields, otherFields), hasDateStyle && (dateStyleReplacementFields ? Object.assign(transformedOptions, dateStyleReplacementFields[dateStyle]) : transformedOptions.dateStyle = dateStyle), hasTimeStyle && (transformedOptions.timeStyle = timeStyle), transformedOptions;
    };
  }
  var dateDefaultShapeFields = {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  };
  var timeDefaultShapeFields = {
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  };
  var dateTimeDefaultShapeFields = /* @__PURE__ */ Object.assign({}, dateDefaultShapeFields, timeDefaultShapeFields);
  var dateShapeFieldNames = ["weekday", "year", "month", "day", "dateStyle"];
  var timeShapeFieldNames = ["dayPeriod", "hour", "minute", "second", "fractionalSecondDigits", "timeStyle"];
  var dateTimeShapeFieldNames = /* @__PURE__ */ dateShapeFieldNames.concat(timeShapeFieldNames);
  var yearMonthIgnoredFieldNames = /* @__PURE__ */ ["weekday", "day"].concat(timeShapeFieldNames);
  var monthDayIgnoredFieldNames = /* @__PURE__ */ ["weekday", "year"].concat(timeShapeFieldNames);
  var transformInstantOptions = /* @__PURE__ */ createOptionsTransformer(dateTimeShapeFieldNames, [], [], dateTimeDefaultShapeFields);
  var transformZonedOptions = /* @__PURE__ */ createOptionsTransformer(dateTimeShapeFieldNames, [], [], {
    ...dateTimeDefaultShapeFields,
    timeZoneName: "short"
  });
  var transformDateTimeOptions = /* @__PURE__ */ createOptionsTransformer(dateTimeShapeFieldNames, [], ["timeZoneName"], dateTimeDefaultShapeFields);
  var transformDateOptions = /* @__PURE__ */ createOptionsTransformer(dateShapeFieldNames, timeShapeFieldNames, ["timeZoneName"], dateDefaultShapeFields);
  var transformTimeOptions = /* @__PURE__ */ createOptionsTransformer(timeShapeFieldNames, dateShapeFieldNames, ["timeZoneName", "era"], timeDefaultShapeFields);
  var transformYearMonthOptions = /* @__PURE__ */ createOptionsTransformer(["year", "month", "dateStyle"], yearMonthIgnoredFieldNames, ["timeZoneName"], {
    year: "numeric",
    month: "numeric"
  }, {
    full: {
      year: "numeric",
      month: "long"
    },
    long: {
      year: "numeric",
      month: "long"
    },
    medium: {
      year: "numeric",
      month: "short"
    },
    short: {
      year: "2-digit",
      month: "numeric"
    }
  });
  var transformMonthDayOptions = /* @__PURE__ */ createOptionsTransformer(["month", "day", "dateStyle"], monthDayIgnoredFieldNames, ["timeZoneName", "era"], {
    month: "numeric",
    day: "numeric"
  }, {
    full: {
      month: "long",
      day: "numeric"
    },
    long: {
      month: "long",
      day: "numeric"
    },
    medium: {
      month: "short",
      day: "numeric"
    },
    short: {
      month: "numeric",
      day: "numeric"
    }
  });
  function zonedDateTimeWithPlainTime(zonedDateTimeSlots, plainTimeFields) {
    const { timeZone } = zonedDateTimeSlots;
    const newIsoDateTime = combineDateAndTime(zonedEpochSlotsToIso(zonedDateTimeSlots), plainTimeFields || timeFieldDefaults);
    return createZonedEpochNanoSlots(plainTimeFields ? getSingleInstantFor(timeZone, newIsoDateTime) : getStartOfDayInstantFor(timeZone, newIsoDateTime), timeZone, zonedDateTimeSlots.calendar);
  }
  function refineDirectionOptions(options) {
    const normalizedOptions = normalizeOptionsOrString(options, "direction");
    const res = coerceDirection(normalizedOptions, 0);
    return res || throwRangeError(invalidEntity2("direction", res)), res;
  }
  function getCurrentIsoDateTime(timeZone) {
    const epochNano = getCurrentEpochNano();
    const offsetNano = timeZone.B(epochNano);
    return epochNanoToIsoDateTime(epochNano + BigInt(offsetNano));
  }
  function getCurrentEpochNano() {
    return BigInt(Date.now()) * bigNanoInMilli;
  }
  function getCurrentTimeZoneId() {
    return new RawDateTimeFormat().resolvedOptions().timeZone || "UTC";
  }
  function createDateTimeFormatShell(createArgsProvider, transformOptions = identity) {
    const internalsMap = /* @__PURE__ */ new WeakMap();
    function getInternals(format) {
      const internals = internalsMap.get(format);
      return internals || throwTypeError("Invalid calling context"), internals;
    }
    class ShimDateTimeFormat {
      constructor(locales2, options = /* @__PURE__ */ Object.create(null)) {
        const transformedOptions = transformOptions(options);
        const observedOptionNames = [];
        const trackedOptions = new Proxy(/* @__PURE__ */ Object.create(null), {
          get(_target, name) {
            const value = transformedOptions[name];
            return void 0 !== value && observedOptionNames.push(name), value;
          }
        });
        const baseFormat = new RawDateTimeFormat(locales2, trackedOptions);
        const resolvedOptions = baseFormat.resolvedOptions();
        const copiedOptions = pluckProps(observedOptionNames, resolvedOptions);
        internalsMap.set(this, {
          Z: createArgsProvider({
            t: baseFormat,
            Ce: resolvedOptions.locale,
            F: copiedOptions,
            Ee: transformedOptions
          }),
          t: baseFormat
        });
      }
      get format() {
        const internals = getInternals(this);
        return internals.we || (internals.we = (record) => {
          const [format, ...rest] = internals.Z.A(record);
          return format.format(...rest);
        });
      }
      formatToParts(record) {
        const { Z: argsProvider } = getInternals(this);
        const [format, ...rest] = argsProvider.A(record);
        return format.formatToParts(...rest);
      }
      resolvedOptions() {
        return getInternals(this).t.resolvedOptions();
      }
    }
    const { prototype } = ShimDateTimeFormat;
    function DateTimeFormat2(locales2, options) {
      return new ShimDateTimeFormat(locales2, options);
    }
    RawDateTimeFormat.prototype.formatRange && Object.defineProperties(prototype, createPropDescriptors({
      formatRange(record0, record1) {
        const { Z: argsProvider } = getInternals(this);
        const [format, epochMilli0, epochMilli1] = argsProvider.v(record0, record1);
        return format.formatRange(epochMilli0, epochMilli1);
      },
      formatRangeToParts(record0, record1) {
        const { Z: argsProvider } = getInternals(this);
        const [format, epochMilli0, epochMilli1] = argsProvider.v(record0, record1);
        return format.formatRangeToParts(epochMilli0, epochMilli1);
      }
    }));
    const rawStaticDescriptors = Object.getOwnPropertyDescriptors(RawDateTimeFormat);
    return rawStaticDescriptors.prototype.value = prototype, Object.defineProperties(DateTimeFormat2, rawStaticDescriptors), prototype.constructor = DateTimeFormat2, Object.defineProperties(prototype, createStringTagDescriptors("Intl.DateTimeFormat")), DateTimeFormat2;
  }

  // node_modules/temporal-polyfill/chunks/root.js
  var NativeTemporal = globalThis.Temporal;

  // node_modules/temporal-polyfill/chunks/apiHelpers.js
  var PlainYearMonthBranding = "PlainYearMonth";
  var PlainMonthDayBranding = "PlainMonthDay";
  var PlainDateBranding = "PlainDate";
  var PlainDateTimeBranding = "PlainDateTime";
  var PlainTimeBranding = "PlainTime";
  var ZonedDateTimeBranding = "ZonedDateTime";
  var InstantBranding = "Instant";
  var DurationBranding = "Duration";
  function defineTemporalClass(branding, cls, getSlots, ...getterMaps) {
    return Object.defineProperties(cls, createNameDescriptors(branding)), Object.defineProperties(cls.prototype, createStringTagDescriptors("Temporal." + branding)), Object.defineProperties(cls.prototype, mapProps((getter) => ({
      get() {
        return getter(getSlots(this));
      },
      configurable: 1
    }), Object.assign({}, ...getterMaps))), cls;
  }
  var attachDebugString = "noop" !== noop.name || globalThis.process ? noop : (instance) => {
    Object.defineProperty(instance, "_str_", {
      value: instance.toJSON()
    });
  };
  function invalidRecordType() {
    throwTypeError(invalidCallingContext);
  }
  function forbiddenValueOf2() {
    throwTypeError(forbiddenValueOf);
  }
  var yearMonthFieldGetters$1 = {
    era(slots) {
      return computeCalendarEraFields(slots.calendar, slots).era;
    },
    eraYear(slots) {
      return computeCalendarEraFields(slots.calendar, slots).eraYear;
    },
    year(slots) {
      return computeCalendarDateFields(slots.calendar, slots).year;
    },
    month(slots) {
      return computeCalendarDateFields(slots.calendar, slots).month;
    },
    monthCode(slots) {
      return computeCalendarMonthCode(slots.calendar, slots);
    }
  };
  var dateFieldGetters$1 = {
    era(slots) {
      return computeCalendarEraFields(slots.calendar, slots).era;
    },
    eraYear(slots) {
      return computeCalendarEraFields(slots.calendar, slots).eraYear;
    },
    year(slots) {
      return computeCalendarDateFields(slots.calendar, slots).year;
    },
    month(slots) {
      return computeCalendarDateFields(slots.calendar, slots).month;
    },
    monthCode(slots) {
      return computeCalendarMonthCode(slots.calendar, slots);
    },
    day(slots) {
      return computeCalendarDateFields(slots.calendar, slots).day;
    }
  };
  var monthDayFieldGetters$1 = {
    monthCode(slots) {
      return computeCalendarMonthCode(slots.calendar, slots);
    },
    day(slots) {
      return computeCalendarDateFields(slots.calendar, slots).day;
    }
  };
  var yearMonthDerivedGetters = {
    daysInMonth(slots) {
      return computeCalendarDaysInMonth(slots.calendar, slots);
    },
    daysInYear(slots) {
      return computeCalendarDaysInYear(slots.calendar, slots);
    },
    monthsInYear(slots) {
      return computeCalendarMonthsInYear(slots.calendar, slots);
    },
    inLeapYear(slots) {
      return computeCalendarInLeapYear(slots.calendar, slots);
    }
  };
  var dateDerivedGetters = {
    dayOfWeek(slots) {
      return computeIsoDayOfWeek(slots);
    },
    dayOfYear(slots) {
      return computeCalendarDayOfYear(slots.calendar, slots);
    },
    weekOfYear(slots) {
      return computeCalendarWeekOfYear(slots.calendar, slots);
    },
    yearOfWeek(slots) {
      return computeCalendarYearOfWeek(slots.calendar, slots);
    },
    daysInWeek() {
      return 7;
    },
    daysInMonth(slots) {
      return computeCalendarDaysInMonth(slots.calendar, slots);
    },
    daysInYear(slots) {
      return computeCalendarDaysInYear(slots.calendar, slots);
    },
    monthsInYear(slots) {
      return computeCalendarMonthsInYear(slots.calendar, slots);
    },
    inLeapYear(slots) {
      return computeCalendarInLeapYear(slots.calendar, slots);
    }
  };
  function diffInstants(invert, instantSlots0, instantSlots1, options) {
    const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 3, 5);
    return createDiffDurationSlots(invert, diffEpochNanosRounded(instantSlots0.epochNanoseconds, instantSlots1.epochNanoseconds, largestUnit, smallestUnit, roundingInc, roundingMode));
  }
  function diffZonedDateTimes(invert, slots0, slots1, options) {
    const calendar2 = getCommonCalendar(slots0.calendar, slots1.calendar);
    const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 5);
    return createDiffDurationSlots(invert, diffZonedDateTimesRounded(calendar2, slots0, slots1, largestUnit, smallestUnit, roundingInc, roundingMode));
  }
  function diffDateTimes(invert, plainDateTimeSlots0, plainDateTimeSlots1, options) {
    const calendar2 = getCommonCalendar(plainDateTimeSlots0.calendar, plainDateTimeSlots1.calendar);
    const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 6);
    return createDiffDurationSlots(invert, diffDateTimesRounded(calendar2, plainDateTimeSlots0, plainDateTimeSlots1, largestUnit, smallestUnit, roundingInc, roundingMode));
  }
  function diffDates(invert, plainDateSlots0, plainDateSlots1, options) {
    const calendar2 = getCommonCalendar(plainDateSlots0.calendar, plainDateSlots1.calendar);
    const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 6, 9, 6);
    return createDiffDurationSlots(invert, diffDatesRounded(calendar2, plainDateSlots0, plainDateSlots1, largestUnit, smallestUnit, roundingInc, roundingMode));
  }
  function diffYearMonths(invert, plainYearMonthSlots0, plainYearMonthSlots1, options) {
    const calendar2 = getCommonCalendar(plainYearMonthSlots0.calendar, plainYearMonthSlots1.calendar);
    const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 9, 9, 8);
    return createDiffDurationSlots(invert, diffYearMonthsRounded(calendar2, plainYearMonthSlots0, plainYearMonthSlots1, largestUnit, smallestUnit, roundingInc, roundingMode));
  }
  function diffTimes(invert, plainTimeSlots0, plainTimeSlots1, options) {
    const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 5, 5);
    return createDiffDurationSlots(invert, diffTimesRounded(plainTimeSlots0, plainTimeSlots1, largestUnit, smallestUnit, roundingInc, roundingMode));
  }
  function createDiffDurationSlots(invert, durationFields) {
    return createDurationSlots(invert ? negateDurationFields(durationFields) : durationFields);
  }
  function withDateFields(slots, modFields, options) {
    const { calendar: calendar2 } = slots;
    const fields = mergeDateFields(calendar2, slots, modFields);
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2);
    const overflow = refineOverflowOptions(options);
    return createDateFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow);
  }
  function withDateTimeFields(slots, modFields, options) {
    const { calendar: calendar2 } = slots;
    const [mergedFields, calendarFields] = mergeDateTimeFields(calendar2, slots, modFields);
    const [year, monthCodeParts] = refineCalendarDateFields(calendarFields, calendar2);
    const overflow = refineOverflowOptions(options);
    return createDateTimeFromMergedFields(mergedFields, calendarFields, calendar2, year, monthCodeParts, overflow);
  }
  function withYearMonthFields(slots, modFields, options) {
    const { calendar: calendar2 } = slots;
    const fields = mergeYearMonthFields(calendar2, slots, modFields);
    const [year, monthCodeParts] = refineCalendarDateFields(fields, calendar2, 1);
    const overflow = refineOverflowOptions(options);
    return createYearMonthFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow);
  }
  function withMonthDayFields(slots, modFields, options) {
    const { calendar: calendar2 } = slots;
    const fields = mergeMonthDayFields(calendar2, slots, modFields);
    const [year, monthCodeParts] = refineMonthDayFields(fields, calendar2);
    const overflow = refineOverflowOptions(options);
    return createMonthDayFromRefinedFields(fields, calendar2, year, monthCodeParts, overflow);
  }
  function withTimeFields(slots, modFields, options) {
    const refinedFields = mergeTimeFields(slots, modFields);
    const overflow = refineOverflowOptions(options);
    return resolveTimeFields(refinedFields, overflow);
  }
  function withZonedDateTimeFields(slots, modFields, options) {
    const { calendar: calendar2 } = slots;
    const [mergedFields, calendarFields] = mergeZonedDateTimeFields(calendar2, slots, modFields);
    const [year, monthCodeParts] = refineCalendarDateFields(calendarFields, calendar2);
    const [overflow, offsetDisambig, epochDisambig] = refineZonedFieldOptions(options, 2);
    return createZonedDateTimeFromMergedFields(slots, mergedFields, calendarFields, year, monthCodeParts, overflow, offsetDisambig, epochDisambig);
  }

  // node_modules/temporal-polyfill/chunks/classApi.js
  function createDateTimeFormatClass(getTemporalBrandingAndSlots2) {
    return createDateTimeFormatShell((internals) => {
      const getTemporalFormat = memoize((branding) => {
        let options;
        switch (branding) {
          case InstantBranding:
            options = transformInstantOptions(internals.F, 1);
            break;
          case PlainDateTimeBranding:
            options = applyPlainFormatTimeZone(transformDateTimeOptions(internals.F, 1));
            break;
          case PlainDateBranding:
            options = applyPlainFormatTimeZone(transformDateOptions(internals.F, 1));
            break;
          case PlainTimeBranding:
            options = applyPlainFormatTimeZone(transformTimeOptions(internals.F, 1));
            break;
          case PlainYearMonthBranding:
            options = applyPlainFormatTimeZone(transformYearMonthOptions(internals.F, 1));
            break;
          case PlainMonthDayBranding:
            options = applyPlainFormatTimeZone(transformMonthDayOptions(internals.F, 1));
            break;
          default:
            throwTypeError(invalidFormatType(branding));
        }
        return new RawDateTimeFormat(internals.Ce, options);
      });
      return {
        A(formattable) {
          if (void 0 === formattable) {
            return [internals.t];
          }
          const brandingAndSlots = getTemporalBrandingAndSlots2(formattable);
          if (!brandingAndSlots) {
            return [internals.t, Number(formattable)];
          }
          const [branding, slots] = brandingAndSlots;
          const format = getTemporalFormat(branding);
          return checkTemporalDateTimeFormatCompatible(format, branding, slots), [format, temporalDateTimeToEpochMilli(branding, slots)];
        },
        v(start, end) {
          void 0 !== start && void 0 !== end || throwTypeError(mismatchingFormatTypes);
          const startBrandingAndSlots = getTemporalBrandingAndSlots2(start);
          const startEpochMilli = startBrandingAndSlots ? void 0 : Number(start);
          const endBrandingAndSlots = getTemporalBrandingAndSlots2(end);
          const endEpochMilli = endBrandingAndSlots ? void 0 : Number(end);
          if (!startBrandingAndSlots && !endBrandingAndSlots) {
            return [internals.t, startEpochMilli, endEpochMilli];
          }
          startBrandingAndSlots && endBrandingAndSlots || throwTypeError(mismatchingFormatTypes);
          const [startBranding, startSlots] = startBrandingAndSlots;
          const [endBranding, endSlots] = endBrandingAndSlots;
          startBranding !== endBranding && throwTypeError(mismatchingFormatTypes);
          const format = getTemporalFormat(startBranding);
          return checkTemporalDateTimeFormatCompatible(format, startBranding, startSlots), checkTemporalDateTimeFormatCompatible(format, startBranding, endSlots), [format, temporalDateTimeToEpochMilli(startBranding, startSlots), temporalDateTimeToEpochMilli(startBranding, endSlots)];
        }
      };
    });
  }
  function checkTemporalDateTimeFormatCompatible(format, branding, slots) {
    switch (branding) {
      case InstantBranding:
      case PlainTimeBranding:
        return;
      case PlainDateTimeBranding:
      case PlainDateBranding:
        return void checkResolvedCalendarCompatible(format, slots);
      case PlainYearMonthBranding:
      case PlainMonthDayBranding:
        return void checkResolvedCalendarCompatible(format, slots, 1);
      default:
        throwTypeError(invalidFormatType(branding));
    }
  }
  function temporalDateTimeToEpochMilli(branding, slots) {
    switch (branding) {
      case InstantBranding:
        return epochNanoToMilli(slots.epochNanoseconds);
      case PlainDateTimeBranding:
        return isoDateTimeToEpochMilli(slots);
      case PlainDateBranding:
      case PlainYearMonthBranding:
      case PlainMonthDayBranding:
        return isoDateToEpochMilli(slots);
      case PlainTimeBranding:
        return timeFieldsToMilli(slots);
      default:
        throwTypeError(invalidFormatType(branding));
    }
  }

  // node_modules/temporal-polyfill/chunks/classApi-basic.js
  function resolveBasicCalendarId(rawCalendarId) {
    const lowerRawCalendarId = requireString(rawCalendarId).toLowerCase();
    return lowerRawCalendarId === isoCalendarId ? isoCalendarImpl : lowerRawCalendarId === gregoryCalendarId ? gregoryCalendarImpl : void throwRangeError(exoticCalendarRequired(rawCalendarId, "temporal-polyfill/full"));
  }
  function resolveBasicCalendarArg(rawCalendarId = isoCalendarId) {
    return resolveBasicCalendarId(rawCalendarId);
  }
  var zonedDateTimeSlotsMap = /* @__PURE__ */ new WeakMap();
  var ZonedDateTime = /* @__PURE__ */ defineTemporalClass(ZonedDateTimeBranding, class {
    constructor(epochNanoseconds, timeZoneId, calendar2 = void 0) {
      const epochNano = checkEpochNanoInBounds(toBigInt(epochNanoseconds));
      const timeZone = queryTimeZone(refineTimeZoneId(timeZoneId));
      const calendarImpl2 = resolveBasicCalendarArg(calendar2);
      initZonedDateTime(this, createZonedEpochNanoSlots(epochNano, timeZone, calendarImpl2));
    }
    static from(arg, options = void 0) {
      return createZonedDateTime(toZonedDateTimeSlots(arg, options));
    }
    static compare(arg0, arg1) {
      return compareZonedEpochSlots(toZonedDateTimeSlots(arg0), toZonedDateTimeSlots(arg1));
    }
    get calendarId() {
      return getCalendarSlotId(getZonedDateTimeSlots(this).calendar);
    }
    get timeZoneId() {
      return getZonedDateTimeSlots(this).timeZone.id;
    }
    get epochMilliseconds() {
      return epochNanoToMilli(getZonedDateTimeSlots(this).epochNanoseconds);
    }
    get epochNanoseconds() {
      return getZonedDateTimeSlots(this).epochNanoseconds;
    }
    get offset() {
      return formatOffsetNano(zonedEpochSlotsToIso(getZonedDateTimeSlots(this)).offsetNanoseconds);
    }
    get offsetNanoseconds() {
      return zonedEpochSlotsToIso(getZonedDateTimeSlots(this)).offsetNanoseconds;
    }
    get hoursInDay() {
      return computeZonedHoursInDay(getZonedDateTimeSlots(this));
    }
    with(mod3, options = void 0) {
      return createZonedDateTime(withZonedDateTimeFields(getZonedDateTimeSlots(this), validateBag(mod3), options));
    }
    withCalendar(calendarArg) {
      return createZonedDateTime({
        ...getZonedDateTimeSlots(this),
        calendar: refineCalendarArg(calendarArg)
      });
    }
    withTimeZone(timeZoneArg) {
      return createZonedDateTime({
        ...getZonedDateTimeSlots(this),
        timeZone: queryTimeZone(refineTimeZoneArg(timeZoneArg))
      });
    }
    withPlainTime(plainTimeArg = void 0) {
      return createZonedDateTime(zonedDateTimeWithPlainTime(getZonedDateTimeSlots(this), optionalToPlainTimeFields(plainTimeArg)));
    }
    add(durationArg, options = void 0) {
      const slots = getZonedDateTimeSlots(this);
      return createZonedDateTime(moveZonedEpochSlots(slots, toDurationSlots(durationArg), refineOverflowOptions(options)));
    }
    subtract(durationArg, options = void 0) {
      const slots = getZonedDateTimeSlots(this);
      return createZonedDateTime(moveZonedEpochSlots(slots, negateDurationFields(toDurationSlots(durationArg)), refineOverflowOptions(options)));
    }
    until(otherArg, options = void 0) {
      const slots = getZonedDateTimeSlots(this);
      const other = toZonedDateTimeSlots(otherArg);
      return createDuration(diffZonedDateTimes(0, slots, other, options));
    }
    since(otherArg, options = void 0) {
      const slots = getZonedDateTimeSlots(this);
      const other = toZonedDateTimeSlots(otherArg);
      return createDuration(diffZonedDateTimes(1, slots, other, options));
    }
    round(options) {
      const slots = getZonedDateTimeSlots(this);
      const [smallestUnit, roundingInc, roundingMode] = refineRoundingOptions(options);
      return createZonedDateTime(roundZonedEpochSlotsToUnit(slots, smallestUnit, roundingInc, roundingMode));
    }
    startOfDay() {
      return createZonedDateTime(computeZonedStartOfDay(getZonedDateTimeSlots(this)));
    }
    equals(otherArg) {
      return zonedDateTimesEqual(getZonedDateTimeSlots(this), toZonedDateTimeSlots(otherArg));
    }
    toInstant() {
      return createInstant(zonedDateTimeToInstant(getZonedDateTimeSlots(this)));
    }
    toPlainDateTime() {
      return createPlainDateTime(zonedDateTimeToDateTime(getZonedDateTimeSlots(this)));
    }
    toPlainDate() {
      return createPlainDate(zonedDateTimeToDate(getZonedDateTimeSlots(this)));
    }
    toPlainTime() {
      return createPlainTime(zonedDateTimeToTime(getZonedDateTimeSlots(this)));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getZonedDateTimeSlots(this);
      const format = new RawDateTimeFormat(locales2, applyZonedFormatTimeZone(transformZonedOptions(options), getZonedTimeZoneId(slots)));
      return checkResolvedCalendarCompatible(format, slots), format.format(epochNanoToMilli(slots.epochNanoseconds));
    }
    toString(options = void 0) {
      return formatZonedDateTimeIso(getZonedDateTimeSlots(this), options);
    }
    toJSON() {
      return formatZonedDateTimeIso(getZonedDateTimeSlots(this));
    }
    getTimeZoneTransition(options) {
      const slots = getZonedDateTimeSlots(this);
      const newEpochNano = slots.timeZone.C(slots.epochNanoseconds, refineDirectionOptions(options));
      return void 0 !== newEpochNano ? createZonedDateTime({
        ...slots,
        epochNanoseconds: newEpochNano
      }) : null;
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getZonedDateTimeIsoSlots, dateFieldGetters$1, dateDerivedGetters, timeGetters);
  function createZonedDateTime(slots) {
    return initZonedDateTime(Object.create(ZonedDateTime.prototype), slots);
  }
  function getZonedDateTimeSlots(obj) {
    return getZonedDateTimeSlotsIfPresent(obj) || invalidRecordType();
  }
  function getZonedDateTimeIsoSlots(obj) {
    const slots = getZonedDateTimeSlots(obj);
    return {
      ...zonedEpochSlotsToIso(slots),
      calendar: slots.calendar
    };
  }
  function getZonedDateTimeSlotsIfPresent(obj) {
    return zonedDateTimeSlotsMap.get(obj);
  }
  function toZonedDateTimeSlots(arg, options) {
    if (isObjectLike2(arg)) {
      const ownSlots = getZonedDateTimeSlotsIfPresent(arg);
      if (ownSlots) {
        return refineZonedFieldOptions(options), ownSlots;
      }
      const calendar2 = getCalendarFromBag(arg);
      return refineZonedDateTimeObjectLike(refineTimeZoneArg, calendar2, arg, options);
    }
    return parseZonedDateTime(arg, resolveBasicCalendarId, options);
  }
  function initZonedDateTime(instance, slots) {
    return zonedDateTimeSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  function refineTimeZoneArg(arg) {
    if (isObjectLike2(arg)) {
      const slots = getZonedDateTimeSlotsIfPresent(arg);
      return slots || throwTypeError(invalidTimeZone(arg)), slots.timeZone.id;
    }
    return ((arg2) => resolveTimeZoneId(parseTimeZoneId(requireString(arg2))))(arg);
  }
  var instantSlotsMap = /* @__PURE__ */ new WeakMap();
  var Instant = /* @__PURE__ */ defineTemporalClass(InstantBranding, class {
    constructor(epochNanoseconds) {
      const epochNano = checkEpochNanoInBounds(toBigInt(epochNanoseconds));
      initInstant(this, createEpochNanoSlots(epochNano));
    }
    static from(arg) {
      return createInstant(toInstantSlots(arg));
    }
    static fromEpochMilliseconds(epochMilli) {
      return createInstant(epochMilliToInstant(epochMilli));
    }
    static fromEpochNanoseconds(epochNano) {
      return createInstant(epochNanoToInstant(epochNano));
    }
    static compare(a, b) {
      return compareZonedEpochSlots(toInstantSlots(a), toInstantSlots(b));
    }
    get epochMilliseconds() {
      return epochNanoToMilli(getInstantSlots(this).epochNanoseconds);
    }
    get epochNanoseconds() {
      return getInstantSlots(this).epochNanoseconds;
    }
    add(durationArg) {
      const slots = getInstantSlots(this);
      return createInstant(createEpochNanoSlots(moveEpochNano(slots.epochNanoseconds, toDurationSlots(durationArg))));
    }
    subtract(durationArg) {
      const slots = getInstantSlots(this);
      return createInstant(createEpochNanoSlots(moveEpochNano(slots.epochNanoseconds, negateDurationFields(toDurationSlots(durationArg)))));
    }
    until(otherArg, options = void 0) {
      return createDuration(diffInstants(0, getInstantSlots(this), toInstantSlots(otherArg), options));
    }
    since(otherArg, options = void 0) {
      return createDuration(diffInstants(1, getInstantSlots(this), toInstantSlots(otherArg), options));
    }
    round(options) {
      const slots = getInstantSlots(this);
      const [smallestUnit, roundingInc, roundingMode] = refineRoundingOptions(options, 5, 1);
      return createInstant(createEpochNanoSlots(roundBigNanoToDayOriginInc(slots.epochNanoseconds, computeBigNanoInc(smallestUnit, roundingInc), roundingMode)));
    }
    equals(otherArg) {
      return instantsEqual(getInstantSlots(this), toInstantSlots(otherArg));
    }
    toZonedDateTimeISO(timeZoneArg) {
      return createZonedDateTime(instantToZonedDateTime(getInstantSlots(this), queryTimeZone(refineTimeZoneArg(timeZoneArg))));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getInstantSlots(this);
      return new RawDateTimeFormat(locales2, transformInstantOptions(options)).format(epochNanoToMilli(slots.epochNanoseconds));
    }
    toString(options = void 0) {
      return formatInstantIso(refineTimeZoneArg, getInstantSlots(this), options);
    }
    toJSON() {
      return formatInstantIso(refineTimeZoneArg, getInstantSlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  });
  function createInstant(slots) {
    return initInstant(Object.create(Instant.prototype), slots);
  }
  function getInstantSlots(obj) {
    return getInstantSlotsIfPresent(obj) || invalidRecordType();
  }
  function getInstantSlotsIfPresent(obj) {
    return instantSlotsMap.get(obj);
  }
  function toInstantSlots(arg) {
    if (isObjectLike2(arg)) {
      const ownSlots = getInstantSlotsIfPresent(arg);
      if (ownSlots) {
        return ownSlots;
      }
      const zonedDateTimeSlots = getZonedDateTimeSlotsIfPresent(arg);
      if (zonedDateTimeSlots) {
        return createEpochNanoSlots(zonedDateTimeSlots.epochNanoseconds);
      }
    }
    return parseInstant(arg);
  }
  var { toTemporalInstant } = {
    toTemporalInstant() {
      const epochMilli = Date.prototype.valueOf.call(this);
      return createInstant(createEpochNanoSlots(BigInt(requireNumberIsInteger(epochMilli)) * bigNanoInMilli));
    }
  };
  function initInstant(instance, slots) {
    return instantSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  var plainMonthDaySlotsMap = /* @__PURE__ */ new WeakMap();
  var PlainMonthDay = /* @__PURE__ */ defineTemporalClass(PlainMonthDayBranding, class {
    constructor(isoMonth, isoDay, calendar2 = void 0, referenceIsoYear) {
      const isoMonthInt = toIntegerWithTrunc(isoMonth);
      const isoDayInt = toIntegerWithTrunc(isoDay);
      const calendarImpl2 = resolveBasicCalendarArg(calendar2);
      const isoYearInt = toIntegerWithTrunc(referenceIsoYear ?? isoEpochFirstLeapYear);
      const fields = checkIsoDateInBounds(validateIsoDateFields({
        year: isoYearInt,
        month: isoMonthInt,
        day: isoDayInt
      }));
      initPlainMonthDay(this, createDateSlots(fields, calendarImpl2));
    }
    static from(arg, options = void 0) {
      return createPlainMonthDay(toPlainMonthDaySlots(arg, options));
    }
    get calendarId() {
      return getCalendarSlotId(getPlainMonthDaySlots(this).calendar);
    }
    with(mod3, options = void 0) {
      return createPlainMonthDay(withMonthDayFields(getPlainMonthDaySlots(this), validateBag(mod3), options));
    }
    equals(otherArg) {
      return plainMonthDaysEqual(getPlainMonthDaySlots(this), toPlainMonthDaySlots(otherArg));
    }
    toPlainDate(bag) {
      const slots = getPlainMonthDaySlots(this);
      return createPlainDate(monthDayToDate(slots.calendar, this, bag));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getPlainMonthDaySlots(this);
      const format = new RawDateTimeFormat(locales2, applyPlainFormatTimeZone(transformMonthDayOptions(options)));
      return checkResolvedCalendarCompatible(format, slots, 1), format.format(isoDateToEpochMilli(slots));
    }
    toString(options = void 0) {
      return formatPlainMonthDayIso(getPlainMonthDaySlots(this), options);
    }
    toJSON() {
      return formatPlainMonthDayIso(getPlainMonthDaySlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getPlainMonthDaySlots, monthDayFieldGetters$1);
  function createPlainMonthDay(slots) {
    return initPlainMonthDay(Object.create(PlainMonthDay.prototype), slots);
  }
  function getPlainMonthDaySlots(obj) {
    return getPlainMonthDaySlotsIfPresent(obj) || invalidRecordType();
  }
  function getPlainMonthDaySlotsIfPresent(obj) {
    return plainMonthDaySlotsMap.get(obj);
  }
  function toPlainMonthDaySlots(arg, options) {
    if (isObjectLike2(arg)) {
      const ownSlots = getPlainMonthDaySlotsIfPresent(arg);
      if (ownSlots) {
        return refineOverflowOptions(options), ownSlots;
      }
      const calendarMaybe = extractCalendarFromBag(arg);
      return refinePlainMonthDayObjectLike(void 0 === calendarMaybe ? isoCalendarImpl : calendarMaybe, void 0 === calendarMaybe, arg, options);
    }
    const res = parsePlainMonthDay(arg, resolveBasicCalendarId);
    return refineOverflowOptions(options), res;
  }
  function initPlainMonthDay(instance, slots) {
    return plainMonthDaySlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  var plainYearMonthSlotsMap = /* @__PURE__ */ new WeakMap();
  var PlainYearMonth = /* @__PURE__ */ defineTemporalClass(PlainYearMonthBranding, class {
    constructor(isoYear, isoMonth, calendar2 = void 0, referenceIsoDay) {
      const isoYearInt = toIntegerWithTrunc(isoYear);
      const isoMonthInt = toIntegerWithTrunc(isoMonth);
      const calendarImpl2 = resolveBasicCalendarArg(calendar2);
      const isoDayInt = toIntegerWithTrunc(referenceIsoDay ?? 1);
      const fields = checkIsoYearMonthInBounds(validateIsoDateFields({
        year: isoYearInt,
        month: isoMonthInt,
        day: isoDayInt
      }));
      initPlainYearMonth(this, createDateSlots(fields, calendarImpl2));
    }
    static from(arg, options = void 0) {
      return createPlainYearMonth(toPlainYearMonthSlots(arg, options));
    }
    static compare(arg0, arg1) {
      return compareIsoDateFields(toPlainYearMonthSlots(arg0), toPlainYearMonthSlots(arg1));
    }
    get calendarId() {
      return getCalendarSlotId(getPlainYearMonthSlots(this).calendar);
    }
    with(mod3, options = void 0) {
      return createPlainYearMonth(withYearMonthFields(getPlainYearMonthSlots(this), validateBag(mod3), options));
    }
    add(durationArg, options = void 0) {
      const slots = getPlainYearMonthSlots(this);
      return createPlainYearMonth(createDateSlots(moveYearMonth(slots.calendar, slots, toDurationSlots(durationArg), refineOverflowOptions(options)), slots.calendar));
    }
    subtract(durationArg, options = void 0) {
      const slots = getPlainYearMonthSlots(this);
      return createPlainYearMonth(createDateSlots(moveYearMonth(slots.calendar, slots, negateDurationFields(toDurationSlots(durationArg)), refineOverflowOptions(options)), slots.calendar));
    }
    until(otherArg, options = void 0) {
      const slots = getPlainYearMonthSlots(this);
      const other = toPlainYearMonthSlots(otherArg);
      return createDuration(diffYearMonths(0, slots, other, options));
    }
    since(otherArg, options = void 0) {
      const slots = getPlainYearMonthSlots(this);
      const other = toPlainYearMonthSlots(otherArg);
      return createDuration(diffYearMonths(1, slots, other, options));
    }
    equals(otherArg) {
      return plainYearMonthsEqual(getPlainYearMonthSlots(this), toPlainYearMonthSlots(otherArg));
    }
    toPlainDate(bag) {
      const slots = getPlainYearMonthSlots(this);
      return createPlainDate(yearMonthToDate(slots.calendar, this, bag));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getPlainYearMonthSlots(this);
      const format = new RawDateTimeFormat(locales2, applyPlainFormatTimeZone(transformYearMonthOptions(options)));
      return checkResolvedCalendarCompatible(format, slots, 1), format.format(isoDateToEpochMilli(slots));
    }
    toString(options = void 0) {
      return formatPlainYearMonthIso(getPlainYearMonthSlots(this), options);
    }
    toJSON() {
      return formatPlainYearMonthIso(getPlainYearMonthSlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getPlainYearMonthSlots, yearMonthFieldGetters$1, yearMonthDerivedGetters);
  function createPlainYearMonth(slots) {
    return initPlainYearMonth(Object.create(PlainYearMonth.prototype), slots);
  }
  function getPlainYearMonthSlots(obj) {
    return getPlainYearMonthSlotsIfPresent(obj) || invalidRecordType();
  }
  function getPlainYearMonthSlotsIfPresent(obj) {
    return plainYearMonthSlotsMap.get(obj);
  }
  function toPlainYearMonthSlots(arg, options) {
    if (isObjectLike2(arg)) {
      const ownSlots = getPlainYearMonthSlotsIfPresent(arg);
      if (ownSlots) {
        return refineOverflowOptions(options), ownSlots;
      }
      const calendar2 = getCalendarFromBag(arg);
      return refinePlainYearMonthObjectLike(calendar2, arg, options);
    }
    const res = parsePlainYearMonth(arg, resolveBasicCalendarId);
    return refineOverflowOptions(options), res;
  }
  function initPlainYearMonth(instance, slots) {
    return plainYearMonthSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  function getTemporalBrandingAndSlots(obj) {
    if (!isObjectLike2(obj)) {
      return;
    }
    let slots = getInstantSlotsIfPresent(obj);
    return slots ? [InstantBranding, slots] : (slots = getZonedDateTimeSlotsIfPresent(obj), slots ? [ZonedDateTimeBranding, slots] : (slots = getPlainDateTimeSlotsIfPresent(obj), slots ? [PlainDateTimeBranding, slots] : (slots = getPlainDateSlotsIfPresent(obj), slots ? [PlainDateBranding, slots] : (slots = getPlainTimeSlotsIfPresent(obj), slots ? [PlainTimeBranding, slots] : (slots = getPlainYearMonthSlotsIfPresent(obj), slots ? [PlainYearMonthBranding, slots] : (slots = getPlainMonthDaySlotsIfPresent(obj), slots ? [PlainMonthDayBranding, slots] : (slots = getDurationSlotsIfPresent(obj), slots ? [DurationBranding, slots] : void 0)))))));
  }
  function validateBag(bag) {
    return (getTemporalBrandingAndSlots(bag) || void 0 !== bag.calendar || void 0 !== bag.timeZone) && throwTypeError(invalidBag), bag;
  }
  var plainTimeSlotsMap = /* @__PURE__ */ new WeakMap();
  var PlainTime = /* @__PURE__ */ defineTemporalClass(PlainTimeBranding, class {
    constructor(hour = 0, minute = 0, second = 0, millisecond = 0, microsecond = 0, nanosecond = 0) {
      const fields = validateTimeFields(mapProps(toIntegerWithTrunc, {
        hour,
        minute,
        second,
        millisecond,
        microsecond,
        nanosecond
      }));
      initPlainTime(this, createTimeSlots(fields));
    }
    static from(arg, options = void 0) {
      return createPlainTime(toPlainTimeSlots(arg, options));
    }
    static compare(arg0, arg1) {
      return compareTimeFields(toPlainTimeSlots(arg0), toPlainTimeSlots(arg1));
    }
    with(mod3, options = void 0) {
      return createPlainTime(withTimeFields(getPlainTimeSlots(this), validateBag(mod3), options));
    }
    add(durationArg) {
      const slots = getPlainTimeSlots(this);
      return createPlainTime(moveTime(slots, toDurationSlots(durationArg))[0]);
    }
    subtract(durationArg) {
      const slots = getPlainTimeSlots(this);
      return createPlainTime(moveTime(slots, negateDurationFields(toDurationSlots(durationArg)))[0]);
    }
    until(otherArg, options = void 0) {
      return createDuration(diffTimes(0, getPlainTimeSlots(this), toPlainTimeSlots(otherArg), options));
    }
    since(otherArg, options = void 0) {
      return createDuration(diffTimes(1, getPlainTimeSlots(this), toPlainTimeSlots(otherArg), options));
    }
    round(options) {
      const slots = getPlainTimeSlots(this);
      const [smallestUnit, roundingInc, roundingMode] = refineRoundingOptions(options, 5);
      return createPlainTime(roundTimeToUnit(slots, smallestUnit, roundingInc, roundingMode)[0]);
    }
    equals(other) {
      return plainTimesEqual(getPlainTimeSlots(this), toPlainTimeSlots(other));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getPlainTimeSlots(this);
      return new RawDateTimeFormat(locales2, applyPlainFormatTimeZone(transformTimeOptions(options))).format(timeFieldsToMilli(slots));
    }
    toString(options = void 0) {
      return formatPlainTimeIso(getPlainTimeSlots(this), options);
    }
    toJSON() {
      return formatPlainTimeIso(getPlainTimeSlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getPlainTimeSlots, timeGetters);
  function createPlainTime(slots) {
    return initPlainTime(Object.create(PlainTime.prototype), slots);
  }
  function getPlainTimeSlots(obj) {
    return getPlainTimeSlotsIfPresent(obj) || invalidRecordType();
  }
  function getPlainTimeSlotsIfPresent(obj) {
    return plainTimeSlotsMap.get(obj);
  }
  function toPlainTimeSlots(arg, options) {
    if (isObjectLike2(arg)) {
      const ownSlots = getPlainTimeSlotsIfPresent(arg);
      if (ownSlots) {
        return refineOverflowOptions(options), ownSlots;
      }
      const dateTimeSlots = getPlainDateTimeSlotsIfPresent(arg);
      if (dateTimeSlots) {
        return refineOverflowOptions(options), createTimeSlots(dateTimeSlots);
      }
      const zonedDateTimeSlots = getZonedDateTimeSlotsIfPresent(arg);
      return zonedDateTimeSlots ? (refineOverflowOptions(options), zonedDateTimeToTime(zonedDateTimeSlots)) : refinePlainTimeObjectLike(arg, options);
    }
    const timeSlots = parsePlainTime(arg);
    return refineOverflowOptions(options), timeSlots;
  }
  function optionalToPlainTimeFields(timeArg) {
    return void 0 === timeArg ? void 0 : toPlainTimeSlots(timeArg);
  }
  function initPlainTime(instance, slots) {
    return plainTimeSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  var plainDateTimeSlotsMap = /* @__PURE__ */ new WeakMap();
  var PlainDateTime = /* @__PURE__ */ defineTemporalClass(PlainDateTimeBranding, class {
    constructor(isoYear, isoMonth, isoDay, hour = 0, minute = 0, second = 0, millisecond = 0, microsecond = 0, nanosecond = 0, calendar2 = void 0) {
      const fields = checkIsoDateTimeInBounds(validateIsoDateTimeFields(mapProps(toIntegerWithTrunc, {
        year: isoYear,
        month: isoMonth,
        day: isoDay,
        hour,
        minute,
        second,
        millisecond,
        microsecond,
        nanosecond
      })));
      const calendarImpl2 = resolveBasicCalendarArg(calendar2);
      initPlainDateTime(this, createDateTimeSlots(fields, calendarImpl2));
    }
    static from(arg, options = void 0) {
      return createPlainDateTime(toPlainDateTimeSlots(arg, options));
    }
    static compare(arg0, arg1) {
      const slots0 = toPlainDateTimeSlots(arg0);
      const slots1 = toPlainDateTimeSlots(arg1);
      return compareIsoDateTimeFields(slots0, slots1);
    }
    get calendarId() {
      return getCalendarSlotId(getPlainDateTimeSlots(this).calendar);
    }
    with(mod3, options = void 0) {
      return createPlainDateTime(withDateTimeFields(getPlainDateTimeSlots(this), validateBag(mod3), options));
    }
    withCalendar(calendarArg) {
      const slots = getPlainDateTimeSlots(this);
      return createPlainDateTime(createDateTimeSlots(slots, refineCalendarArg(calendarArg)));
    }
    withPlainTime(plainTimeArg = void 0) {
      const slots = getPlainDateTimeSlots(this);
      return createPlainDateTime(createDateTimeFromRefinedFields(slots, optionalToPlainTimeFields(plainTimeArg), slots.calendar));
    }
    add(durationArg, options = void 0) {
      const slots = getPlainDateTimeSlots(this);
      return createPlainDateTime(createDateTimeSlots(moveDateTime(slots.calendar, slots, toDurationSlots(durationArg), refineOverflowOptions(options)), slots.calendar));
    }
    subtract(durationArg, options = void 0) {
      const slots = getPlainDateTimeSlots(this);
      return createPlainDateTime(createDateTimeSlots(moveDateTime(slots.calendar, slots, negateDurationFields(toDurationSlots(durationArg)), refineOverflowOptions(options)), slots.calendar));
    }
    until(otherArg, options = void 0) {
      const slots = getPlainDateTimeSlots(this);
      const other = toPlainDateTimeSlots(otherArg);
      return createDuration(diffDateTimes(0, slots, other, options));
    }
    since(otherArg, options = void 0) {
      const slots = getPlainDateTimeSlots(this);
      const other = toPlainDateTimeSlots(otherArg);
      return createDuration(diffDateTimes(1, slots, other, options));
    }
    round(options) {
      const slots = getPlainDateTimeSlots(this);
      const [smallestUnit, roundingInc, roundingMode] = refineRoundingOptions(options);
      return createPlainDateTime(createDateTimeSlots(roundDateTimeToUnit(slots, smallestUnit, roundingInc, roundingMode), slots.calendar));
    }
    equals(otherArg) {
      return plainDateTimesEqual(getPlainDateTimeSlots(this), toPlainDateTimeSlots(otherArg));
    }
    toZonedDateTime(timeZoneArg, options = void 0) {
      return createZonedDateTime(dateTimeToZonedDateTime(getPlainDateTimeSlots(this), queryTimeZone(refineTimeZoneArg(timeZoneArg)), refineEpochDisambigOptions(options)));
    }
    toPlainDate() {
      const slots = getPlainDateTimeSlots(this);
      return createPlainDate(createDateSlots(slots, slots.calendar));
    }
    toPlainTime() {
      return createPlainTime(createTimeSlots(getPlainDateTimeSlots(this)));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getPlainDateTimeSlots(this);
      const format = new RawDateTimeFormat(locales2, applyPlainFormatTimeZone(transformDateTimeOptions(options)));
      return checkResolvedCalendarCompatible(format, slots), format.format(isoDateTimeToEpochMilli(slots));
    }
    toString(options = void 0) {
      return formatPlainDateTimeIso(getPlainDateTimeSlots(this), options);
    }
    toJSON() {
      return formatPlainDateTimeIso(getPlainDateTimeSlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getPlainDateTimeSlots, dateFieldGetters$1, dateDerivedGetters, timeGetters);
  function createPlainDateTime(slots) {
    return initPlainDateTime(Object.create(PlainDateTime.prototype), slots);
  }
  function getPlainDateTimeSlots(obj) {
    return getPlainDateTimeSlotsIfPresent(obj) || invalidRecordType();
  }
  function getPlainDateTimeSlotsIfPresent(obj) {
    return plainDateTimeSlotsMap.get(obj);
  }
  function toPlainDateTimeSlots(arg, options) {
    if (isObjectLike2(arg)) {
      const ownSlots = getPlainDateTimeSlotsIfPresent(arg);
      if (ownSlots) {
        return refineOverflowOptions(options), ownSlots;
      }
      const dateSlots = getPlainDateSlotsIfPresent(arg);
      if (dateSlots) {
        return refineOverflowOptions(options), createDateTimeSlots(combineDateAndTime(dateSlots, timeFieldDefaults), dateSlots.calendar);
      }
      const zonedDateTimeSlots = getZonedDateTimeSlotsIfPresent(arg);
      if (zonedDateTimeSlots) {
        return refineOverflowOptions(options), zonedDateTimeToDateTime(zonedDateTimeSlots);
      }
      const calendar2 = getCalendarFromBag(arg);
      return refinePlainDateTimeObjectLike(calendar2, arg, options);
    }
    const res = parsePlainDateTime(arg, resolveBasicCalendarId);
    return refineOverflowOptions(options), res;
  }
  function initPlainDateTime(instance, slots) {
    return plainDateTimeSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  var plainDateSlotsMap = /* @__PURE__ */ new WeakMap();
  var PlainDate = /* @__PURE__ */ defineTemporalClass(PlainDateBranding, class {
    constructor(isoYear, isoMonth, isoDay, calendar2 = void 0) {
      const fields = checkIsoDateInBounds(validateIsoDateFields(mapProps(toIntegerWithTrunc, {
        year: isoYear,
        month: isoMonth,
        day: isoDay
      })));
      const calendarImpl2 = resolveBasicCalendarArg(calendar2);
      initPlainDate(this, createDateSlots(fields, calendarImpl2));
    }
    static from(arg, options = void 0) {
      return createPlainDate(toPlainDateSlots(arg, options));
    }
    static compare(arg0, arg1) {
      return compareIsoDateFields(toPlainDateSlots(arg0), toPlainDateSlots(arg1));
    }
    get calendarId() {
      return getCalendarSlotId(getPlainDateSlots(this).calendar);
    }
    with(mod3, options = void 0) {
      return createPlainDate(withDateFields(getPlainDateSlots(this), validateBag(mod3), options));
    }
    withCalendar(calendarArg) {
      const slots = getPlainDateSlots(this);
      return createPlainDate(createDateSlots(slots, refineCalendarArg(calendarArg)));
    }
    add(durationArg, options = void 0) {
      const slots = getPlainDateSlots(this);
      return createPlainDate(createDateSlots(moveDate(slots.calendar, slots, toDurationSlots(durationArg), refineOverflowOptions(options)), slots.calendar));
    }
    subtract(durationArg, options = void 0) {
      const slots = getPlainDateSlots(this);
      return createPlainDate(createDateSlots(moveDate(slots.calendar, slots, negateDurationFields(toDurationSlots(durationArg)), refineOverflowOptions(options)), slots.calendar));
    }
    until(otherArg, options = void 0) {
      const slots = getPlainDateSlots(this);
      const other = toPlainDateSlots(otherArg);
      return createDuration(diffDates(0, slots, other, options));
    }
    since(otherArg, options = void 0) {
      const slots = getPlainDateSlots(this);
      const other = toPlainDateSlots(otherArg);
      return createDuration(diffDates(1, slots, other, options));
    }
    equals(otherArg) {
      return plainDatesEqual(getPlainDateSlots(this), toPlainDateSlots(otherArg));
    }
    toZonedDateTime(options) {
      const optionsObj = isObjectLike2(options) ? {
        timeZone: options.timeZone,
        plainTime: options.plainTime
      } : {
        timeZone: options
      };
      const slots = getPlainDateSlots(this);
      const timeZoneId = refineTimeZoneArg(optionsObj.timeZone);
      const plainTimeArg = optionsObj.plainTime;
      const timeFields = void 0 !== plainTimeArg ? toPlainTimeSlots(plainTimeArg) : void 0;
      return createZonedDateTime(dateToZonedDateTime(slots, queryTimeZone(timeZoneId), timeFields));
    }
    toPlainDateTime(plainTimeArg = void 0) {
      const slots = getPlainDateSlots(this);
      return createPlainDateTime(createDateTimeFromRefinedFields(slots, optionalToPlainTimeFields(plainTimeArg), slots.calendar));
    }
    toPlainYearMonth() {
      const slots = getPlainDateSlots(this);
      return createPlainYearMonth(fieldsToYearMonth(slots.calendar, this));
    }
    toPlainMonthDay() {
      const slots = getPlainDateSlots(this);
      return createPlainMonthDay(fieldsToMonthDay(slots.calendar, this));
    }
    toLocaleString(locales2 = void 0, options = {}) {
      const slots = getPlainDateSlots(this);
      const format = new RawDateTimeFormat(locales2, applyPlainFormatTimeZone(transformDateOptions(options)));
      return checkResolvedCalendarCompatible(format, slots), format.format(isoDateToEpochMilli(slots));
    }
    toString(options = void 0) {
      return formatPlainDateIso(getPlainDateSlots(this), options);
    }
    toJSON() {
      return formatPlainDateIso(getPlainDateSlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getPlainDateSlots, dateFieldGetters$1, dateDerivedGetters);
  function createPlainDate(slots) {
    return initPlainDate(Object.create(PlainDate.prototype), slots);
  }
  function getPlainDateSlots(obj) {
    return getPlainDateSlotsIfPresent(obj) || invalidRecordType();
  }
  function getPlainDateSlotsIfPresent(obj) {
    return plainDateSlotsMap.get(obj);
  }
  function toPlainDateSlots(arg, options) {
    if (isObjectLike2(arg)) {
      const ownSlots = getPlainDateSlotsIfPresent(arg);
      if (ownSlots) {
        return refineOverflowOptions(options), ownSlots;
      }
      const dateTimeSlots = getPlainDateTimeSlotsIfPresent(arg);
      if (dateTimeSlots) {
        return refineOverflowOptions(options), createDateSlots(dateTimeSlots, dateTimeSlots.calendar);
      }
      const zonedDateTimeSlots = getZonedDateTimeSlotsIfPresent(arg);
      if (zonedDateTimeSlots) {
        return refineOverflowOptions(options), zonedDateTimeToDate(zonedDateTimeSlots);
      }
      const calendar2 = getCalendarFromBag(arg);
      return refinePlainDateObjectLike(calendar2, arg, options);
    }
    const res = parsePlainDate(arg, resolveBasicCalendarId);
    return refineOverflowOptions(options), res;
  }
  function initPlainDate(instance, slots) {
    return plainDateSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  function getCalendarFromBag(bag) {
    const calendar2 = extractCalendarFromBag(bag);
    return void 0 === calendar2 ? isoCalendarImpl : calendar2;
  }
  function extractCalendarFromBag(bag) {
    const { calendar: calendarArg } = bag;
    if (void 0 !== calendarArg) {
      return refineCalendarArg(calendarArg);
    }
  }
  function refineCalendarArg(arg) {
    if (isObjectLike2(arg)) {
      const slots = getPlainDateSlotsIfPresent(arg) || getPlainDateTimeSlotsIfPresent(arg) || getZonedDateTimeSlotsIfPresent(arg) || getPlainMonthDaySlotsIfPresent(arg) || getPlainYearMonthSlotsIfPresent(arg);
      return slots || throwTypeError(invalidCalendar(arg)), slots.calendar;
    }
    return ((arg2) => resolveBasicCalendarId(parseCalendarId(requireString(arg2))))(arg);
  }
  var durationSlotsMap = /* @__PURE__ */ new WeakMap();
  var Duration = /* @__PURE__ */ defineTemporalClass(DurationBranding, class {
    constructor(years = 0, months2 = 0, weeks = 0, days = 0, hours = 0, minutes = 0, seconds = 0, milliseconds = 0, microseconds = 0, nanoseconds = 0) {
      const fields = validateDurationFields(mapProps(toStrictInteger, {
        years,
        months: months2,
        weeks,
        days,
        hours,
        minutes,
        seconds,
        milliseconds,
        microseconds,
        nanoseconds
      }));
      initDuration(this, createDurationSlots(fields));
    }
    static from(arg) {
      return createDuration(toDurationSlots(arg));
    }
    static compare(durationArg0, durationArg1, options = void 0) {
      return compareDurations(refinePublicRelativeTo, toDurationSlots(durationArg0), toDurationSlots(durationArg1), options);
    }
    get sign() {
      return getDurationSlots(this).sign;
    }
    get blank() {
      return !getDurationSlots(this).sign;
    }
    with(mod3) {
      return createDuration(mergeDurationFields(getDurationSlots(this), mod3));
    }
    negated() {
      return createDuration(negateDuration(getDurationSlots(this)));
    }
    abs() {
      return createDuration(absDuration(getDurationSlots(this)));
    }
    add(otherArg) {
      return createDuration(addDurationsWithoutRelativeTo(0, getDurationSlots(this), toDurationSlots(otherArg)));
    }
    subtract(otherArg) {
      return createDuration(addDurationsWithoutRelativeTo(1, getDurationSlots(this), toDurationSlots(otherArg)));
    }
    round(roundTo) {
      return createDuration(roundDuration(refinePublicRelativeTo, getDurationSlots(this), roundTo));
    }
    total(totalOf) {
      return totalDuration(refinePublicRelativeTo, getDurationSlots(this), totalOf);
    }
    toLocaleString(locales2 = void 0, options) {
      const slots = getDurationSlots(this);
      return Intl.DurationFormat ? new Intl.DurationFormat(locales2, options).format(slots) : formatDurationIso(slots, options);
    }
    toString(options = void 0) {
      return formatDurationIso(getDurationSlots(this), options);
    }
    toJSON() {
      return formatDurationIso(getDurationSlots(this));
    }
    valueOf() {
      return forbiddenValueOf2();
    }
  }, getDurationSlots, durationGetters);
  function createDuration(slots) {
    return initDuration(Object.create(Duration.prototype), slots);
  }
  function getDurationSlots(obj) {
    return getDurationSlotsIfPresent(obj) || invalidRecordType();
  }
  function getDurationSlotsIfPresent(obj) {
    return durationSlotsMap.get(obj);
  }
  function toDurationSlots(arg) {
    if (isObjectLike2(arg)) {
      return getDurationSlotsIfPresent(arg) || refineDurationObjectLike(arg);
    }
    return parseDuration(arg);
  }
  function refinePublicRelativeTo(relativeTo) {
    if (void 0 !== relativeTo) {
      if (isObjectLike2(relativeTo)) {
        const zonedDateTimeSlots = getZonedDateTimeSlotsIfPresent(relativeTo);
        if (zonedDateTimeSlots) {
          return zonedDateTimeSlots;
        }
        const dateSlots = getPlainDateSlotsIfPresent(relativeTo);
        if (dateSlots) {
          return dateSlots;
        }
        const dateTimeSlots = getPlainDateTimeSlotsIfPresent(relativeTo);
        if (dateTimeSlots) {
          return createDateSlots(dateTimeSlots, dateTimeSlots.calendar);
        }
        const calendar2 = getCalendarFromBag(relativeTo);
        return refineMaybeZonedDateTimeObjectLike(refineTimeZoneArg, calendar2, relativeTo);
      }
      return parseRelativeToSlots(relativeTo, resolveBasicCalendarId);
    }
  }
  function initDuration(instance, slots) {
    return durationSlotsMap.set(instance, slots), attachDebugString(instance), instance;
  }
  var Now = /* @__PURE__ */ Object.defineProperties({}, {
    ...createStringTagDescriptors("Temporal.Now"),
    ...createPropDescriptors({
      timeZoneId() {
        return getCurrentTimeZoneId();
      },
      instant() {
        return createInstant(createEpochNanoSlots(getCurrentEpochNano()));
      },
      zonedDateTimeISO(timeZoneArg = getCurrentTimeZoneId()) {
        const timeZone = queryTimeZone(refineTimeZoneArg(timeZoneArg));
        return createZonedDateTime(createZonedEpochNanoSlots(getCurrentEpochNano(), timeZone));
      },
      plainDateTimeISO(timeZoneArg = getCurrentTimeZoneId()) {
        const isoDateTime = getCurrentIsoDateTime(queryTimeZone(refineTimeZoneArg(timeZoneArg)));
        return createPlainDateTime(createDateTimeSlots(isoDateTime));
      },
      plainDateISO(timeZoneArg = getCurrentTimeZoneId()) {
        const isoDateTime = getCurrentIsoDateTime(queryTimeZone(refineTimeZoneArg(timeZoneArg)));
        return createPlainDate(createDateSlots(isoDateTime));
      },
      plainTimeISO(timeZoneArg = getCurrentTimeZoneId()) {
        const isoDateTime = getCurrentIsoDateTime(queryTimeZone(refineTimeZoneArg(timeZoneArg)));
        return createPlainTime(createTimeSlots(isoDateTime));
      }
    })
  });
  var Temporal2 = /* @__PURE__ */ Object.defineProperties({}, {
    ...createStringTagDescriptors("Temporal"),
    ...createPropDescriptors({
      PlainYearMonth,
      PlainMonthDay,
      PlainDate,
      PlainTime,
      PlainDateTime,
      ZonedDateTime,
      Instant,
      Duration,
      Now
    })
  });
  var DateTimeFormat = /* @__PURE__ */ createDateTimeFormatClass(getTemporalBrandingAndSlots);

  // node_modules/temporal-polyfill/shim.js
  function installImplementation() {
    Object.defineProperties(globalThis, createPropDescriptors({
      Temporal: Temporal2
    })), Object.defineProperties(Intl, createPropDescriptors({
      DateTimeFormat
    })), Object.defineProperties(Date.prototype, createPropDescriptors({
      toTemporalInstant
    }));
  }
  function install() {
    NativeTemporal || installImplementation();
  }

  // node_modules/temporal-polyfill/global.esm.js
  install();

  // node_modules/@hebcal/noaa/dist/index.js
  function degreesToRadians(degrees) {
    return degrees * Math.PI / 180;
  }
  function radiansToDegrees(radians) {
    return radians * 180 / Math.PI;
  }
  var GeoLocation = class {
    /**
     * GeoLocation constructor with parameters for all required fields.
     *
     * @param {string} name
     *            The location name for display use such as &quot;Lakewood, NJ&quot;
     * @param {number} latitude
     *            the latitude in a double format such as 40.095965 for Lakewood, NJ.
     *            <b>Note: </b> For latitudes south of the equator, a negative value should be used.
     * @param {number} longitude
     *            double the longitude in a double format such as -74.222130 for Lakewood, NJ.
     *            <b>Note: </b> For longitudes west of the <a href="http://en.wikipedia.org/wiki/Prime_Meridian">Prime
     *            Meridian </a> (Greenwich), a negative value should be used.
     * @param {number} elevation
     *            the elevation above sea level in Meters. Elevation is not used in most algorithms used for calculating
     *            sunrise and set.
     * @param {string} timeZoneId
     *            the <code>TimeZone</code> for the location.
     */
    constructor(name, latitude, longitude, elevation, timeZoneId) {
      __publicField(this, "latitude");
      __publicField(this, "longitude");
      __publicField(this, "locationName", null);
      __publicField(this, "timeZoneId");
      __publicField(this, "elevation");
      this.setLocationName(name);
      this.setLatitude(latitude);
      this.setLongitude(longitude);
      this.setElevation(elevation);
      this.setTimeZone(timeZoneId);
    }
    /**
     * Method to get the elevation in Meters.
     *
     * @return {number} Returns the elevation in Meters.
     */
    getElevation() {
      return this.elevation;
    }
    /**
     * Method to set the elevation in Meters <b>above </b> sea level.
     *
     * @param {number} elevation
     *            The elevation to set in Meters. An Error will be thrown if the value is a negative.
     */
    setElevation(elevation) {
      if (typeof elevation !== "number")
        throw new TypeError("Invalid elevation");
      if (elevation < 0) {
        throw new RangeError(`elevation ${elevation} must be zero or positive`);
      }
      this.elevation = elevation;
    }
    setLatitude(latitude) {
      if (typeof latitude !== "number")
        throw new TypeError("Invalid latitude");
      if (latitude < -90 || latitude > 90) {
        throw new RangeError(`Latitude ${latitude} out of range [-90,90]`);
      }
      this.latitude = latitude;
    }
    /**
     * @return {number} Returns the latitude.
     */
    getLatitude() {
      return this.latitude;
    }
    setLongitude(longitude) {
      if (typeof longitude !== "number")
        throw new TypeError("Invalid longitude");
      if (longitude < -180 || longitude > 180) {
        throw new RangeError(`Longitude ${longitude} out of range [-180,180]`);
      }
      this.longitude = longitude;
    }
    /**
     * @return {number} Returns the longitude.
     */
    getLongitude() {
      return this.longitude;
    }
    /**
     * @return {string|null} Returns the location name.
     */
    getLocationName() {
      return this.locationName;
    }
    /**
     * @param {string|null} name
     *            The setter method for the display name.
     */
    setLocationName(name) {
      this.locationName = name;
    }
    /**
     * @return {string} Returns the timeZone.
     */
    getTimeZone() {
      return this.timeZoneId;
    }
    /**
     * Method to set the TimeZone.
     * @param {string} timeZoneId
     *            The timeZone to set.
     */
    setTimeZone(timeZoneId) {
      if (!timeZoneId) {
        throw new RangeError("Invalid timeZoneId");
      }
      this.timeZoneId = timeZoneId;
    }
    /**
     * A method that will return the location's local mean time offset in milliseconds from local
     * [standard time](https://en.wikipedia.org/wiki/Standard_time). The globe is split into 360&deg;, with
     * 15&deg; per hour of the day. For a local that is at a longitude that is evenly divisible by 15
     * (longitude % 15 == 0), at solar noon (with adjustment for the
     * [equation of time](https://en.wikipedia.org/wiki/Equation_of_time)) the sun should be directly overhead,
     * so a user who is 1&deg; west of this will have noon at 4 minutes after standard time noon, and conversely,
     * a user who is 1&deg; east of the 15&deg; longitude will have noon at 11:56 AM.
     * @param instant the instant at which to read the time zone offset (DST is taken into account)
     * @return the offset in milliseconds not accounting for Daylight saving time. A positive value will be returned
     *         East of the 15&deg; timezone line, and a negative value West of it.
     */
    getLocalMeanTimeOffset(instant) {
      const timezoneOffsetMillis = instant.toZonedDateTimeISO(this.timeZoneId).offsetNanoseconds / 1e6;
      return this.longitude * 4 * 60 * 1e3 - timezoneOffsetMillis;
    }
    /**
     * Adjust the date for [antimeridian](https://en.wikipedia.org/wiki/180th_meridian) crossover. This is
     * needed to deal with edge cases such as Samoa that use a different calendar date than expected based on their
     * geographic location.
     *
     * The actual Time Zone offset may deviate from the expected offset based on the longitude. Since the 'absolute time'
     * calculations are always based on longitudinal offset from UTC for a given date, the date is presumed to only
     * increase East of the Prime Meridian, and to only decrease West of it. For Time Zones that cross the antimeridian,
     * the date will be artificially adjusted before calculation to conform with this presumption.
     *
     * For example, Apia, Samoa with a longitude of -171.75 uses a local offset of +14:00. When calculating sunrise for
     * 2018-02-03, the calculator should operate using 2018-02-02 since the expected zone is -11. After determining the
     * UTC time, the local DST offset of [UTC+14:00](https://en.wikipedia.org/wiki/UTC%2B14:00) should be applied
     * to bring the date back to 2018-02-03.
     * @param date the date, at the start of which (in this location's time zone) the offset is read
     * @return the number of days to adjust the date This will typically be 0 unless the date crosses the antimeridian
     */
    getAntimeridianAdjustment(date) {
      if (this.longitude > -90 && this.longitude < 120) {
        return 0;
      }
      const midnight = date.toZonedDateTime(this.timeZoneId).toInstant();
      const localHoursOffset = this.getLocalMeanTimeOffset(midnight) / 36e5;
      if (localHoursOffset >= 20) {
        return 1;
      } else if (localHoursOffset <= -20) {
        return -1;
      }
      return 0;
    }
  };
  var refraction = 34 / 60;
  var solarRadius = 16 / 60;
  var earthRadius = 6356.9;
  var _NOAACalculator = class _NOAACalculator {
    /**
     * A constructor that takes in <a href="http://en.wikipedia.org/wiki/Geolocation">geolocation</a> information as a
     * parameter.
     *
     * @param {GeoLocation} geoLocation
     *            The location information used for calculating astronomical sun times.
     * @param {Temporal.PlainDate} date
     */
    constructor(geoLocation, date) {
      /**
       * The Java Calendar encapsulated by this class to track the current date used by the class
       * @private
       */
      __publicField(this, "date");
      /**
       * the {@link GeoLocation} used for calculations.
       * @private
       */
      __publicField(this, "geoLocation");
      /** Memoized result of {@link getAdjustedDate} */
      __publicField(this, "adjustedDate");
      this.date = date;
      this.geoLocation = geoLocation;
    }
    /**
     * The getSunrise method Returns a `Date` representing the
     * {@link getElevationAdjustment elevation adjusted} sunrise time. The zenith used
     * for the calculation uses {@link GEOMETRIC_ZENITH geometric zenith} of 90&deg; plus
     * {@link getElevationAdjustment}. This is adjusted
     * to add approximately 50/60 of a degree to account for 34 archminutes of refraction
     * and 16 archminutes for the sun's radius for a total of {@link adjustZenith 90.83333&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} the `Date` representing the exact sunrise time. If the calculation can't be computed such as
     *         in the Arctic Circle where there is at least one day a year where the sun does not rise, and one where it
     *         does not set, a null will be returned. See detailed explanation on top of the page.
     * @see adjustZenith
     * @see getSeaLevelSunrise()
     * @see getUTCSunrise
     */
    getSunrise() {
      const sunrise = this.getUTCSunrise0(_NOAACalculator.GEOMETRIC_ZENITH);
      if (isNaN(sunrise))
        return null;
      return this.getDateFromTime(sunrise, true);
    }
    /**
     * A method that returns the sunrise without {@link getElevationAdjustment elevation
     * adjustment}. Non-sunrise and sunset calculations such as dawn and dusk, depend on the amount of visible light,
     * something that is not affected by elevation. This method returns sunrise calculated at sea level. This forms the
     * base for dawn calculations that are calculated as a dip below the horizon before sunrise.
     *
     * @return {Temporal.ZonedDateTime | null} the `Date` representing the exact sea-level sunrise time. If the calculation can't be computed
     *         such as in the Arctic Circle where there is at least one day a year where the sun does not rise, and one
     *         where it does not set, a null will be returned. See detailed explanation on top of the page.
     * @see getSunrise
     * @see getUTCSeaLevelSunrise
     * @see getSeaLevelSunset()
     */
    getSeaLevelSunrise() {
      const sunrise = this.getUTCSeaLevelSunrise(_NOAACalculator.GEOMETRIC_ZENITH);
      if (isNaN(sunrise))
        return null;
      return this.getDateFromTime(sunrise, true);
    }
    /**
     * A method that returns the beginning of civil twilight (dawn) using a zenith of {@link CIVIL_ZENITH 96&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` of the beginning of civil twilight using a zenith of 96&deg;. If the calculation
     *         can't be computed, null will be returned. See detailed explanation on top of the page.
     * @see CIVIL_ZENITH
     */
    getBeginCivilTwilight() {
      return this.getSunriseOffsetByDegrees(_NOAACalculator.CIVIL_ZENITH);
    }
    /**
     * A method that returns the beginning of nautical twilight using a zenith of {@link NAUTICAL_ZENITH 102&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` of the beginning of nautical twilight using a zenith of 102&deg;. If the
     *         calculation can't be computed null will be returned. See detailed explanation on top of the page.
     * @see NAUTICAL_ZENITH
     */
    getBeginNauticalTwilight() {
      return this.getSunriseOffsetByDegrees(_NOAACalculator.NAUTICAL_ZENITH);
    }
    /**
     * A method that returns the beginning of astronomical twilight using a zenith of {@link ASTRONOMICAL_ZENITH
     * 108&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` of the beginning of astronomical twilight using a zenith of 108&deg;. If the
     *         calculation can't be computed, null will be returned. See detailed explanation on top of the page.
     * @see ASTRONOMICAL_ZENITH
     */
    getBeginAstronomicalTwilight() {
      return this.getSunriseOffsetByDegrees(_NOAACalculator.ASTRONOMICAL_ZENITH);
    }
    /**
     * The getSunset method Returns a `Date` representing the
     * {@link getElevationAdjustment elevation adjusted} sunset time. The zenith used for
     * the calculation uses {@link GEOMETRIC_ZENITH geometric zenith} of 90&deg; plus
     * {@link getElevationAdjustment}. This is adjusted
     * to add approximately 50/60 of a degree to account for 34 archminutes of refraction
     * and 16 archminutes for the sun's radius for a total of {@link adjustZenith 90.83333&deg;}.
     * Note:
     * In certain cases the calculates sunset will occur before sunrise. This will typically happen when a timezone
     * other than the local timezone is used (calculating Los Angeles sunset using a GMT timezone for example). In this
     * case the sunset date will be incremented to the following date.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` representing the exact sunset time. If the calculation can't be computed such as in
     *         the Arctic Circle where there is at least one day a year where the sun does not rise, and one where it
     *         does not set, a null will be returned. See detailed explanation on top of the page.
     * @see adjustZenith
     * @see getSeaLevelSunset()
     * @see getUTCSunset
     */
    getSunset() {
      const sunset = this.getUTCSunset0(_NOAACalculator.GEOMETRIC_ZENITH);
      if (isNaN(sunset))
        return null;
      return this.getDateFromTime(sunset, false);
    }
    /**
     * A method that returns the sunset without {@link getElevationAdjustment elevation
     * adjustment}. Non-sunrise and sunset calculations such as dawn and dusk, depend on the amount of visible light,
     * something that is not affected by elevation. This method returns sunset calculated at sea level. This forms the
     * base for dusk calculations that are calculated as a dip below the horizon after sunset.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` representing the exact sea-level sunset time. If the calculation can't be computed
     *         such as in the Arctic Circle where there is at least one day a year where the sun does not rise, and one
     *         where it does not set, a null will be returned. See detailed explanation on top of the page.
     * @see getSunset
     * @see getUTCSeaLevelSunset
     */
    getSeaLevelSunset() {
      const sunset = this.getUTCSeaLevelSunset(_NOAACalculator.GEOMETRIC_ZENITH);
      if (isNaN(sunset))
        return null;
      return this.getDateFromTime(sunset, false);
    }
    /**
     * A method that returns the end of civil twilight using a zenith of {@link CIVIL_ZENITH 96&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` of the end of civil twilight using a zenith of {@link CIVIL_ZENITH 96&deg;}. If
     *         the calculation can't be computed, null will be returned. See detailed explanation on top of the page.
     * @see CIVIL_ZENITH
     */
    getEndCivilTwilight() {
      return this.getSunsetOffsetByDegrees(_NOAACalculator.CIVIL_ZENITH);
    }
    /**
     * A method that returns the end of nautical twilight using a zenith of {@link NAUTICAL_ZENITH 102&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` of the end of nautical twilight using a zenith of {@link NAUTICAL_ZENITH 102&deg;}
     *         . If the calculation can't be computed, null will be returned. See detailed explanation on top of the
     *         page.
     * @see NAUTICAL_ZENITH
     */
    getEndNauticalTwilight() {
      return this.getSunsetOffsetByDegrees(_NOAACalculator.NAUTICAL_ZENITH);
    }
    /**
     * A method that returns the end of astronomical twilight using a zenith of {@link ASTRONOMICAL_ZENITH 108&deg;}.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` of the end of astronomical twilight using a zenith of {@link ASTRONOMICAL_ZENITH
     *         108&deg;}. If the calculation can't be computed, null will be returned. See detailed explanation on top
     *         of the page.
     * @see ASTRONOMICAL_ZENITH
     */
    getEndAstronomicalTwilight() {
      return this.getSunsetOffsetByDegrees(_NOAACalculator.ASTRONOMICAL_ZENITH);
    }
    /**
     * A utility method that returns a date offset by the offset time passed in. Please note that the level of light
     * during twilight is not affected by elevation, so if this is being used to calculate an offset before sunrise or
     * after sunset with the intent of getting a rough "level of light" calculation, the sunrise or sunset time passed
     * to this method should be sea level sunrise and sunset.
     *
     * @param {Temporal.ZonedDateTime | null} time
     *            the start time
     * @param {number} offset
     *            the offset in milliseconds to add to the time.
     * @return {Temporal.ZonedDateTime | null} the `Date` with the offset in milliseconds added to it
     */
    static getTimeOffset(time, offset) {
      if (time === null || isNaN(offset)) {
        return null;
      }
      return time.add({ milliseconds: offset });
    }
    /**
     * A utility method that returns the time of an offset by degrees below or above the horizon of
     * {@link getSunrise() sunrise}. Note that the degree offset is from the vertical, so for a calculation of 14&deg;
     * before sunrise, an offset of 14 + {@link GEOMETRIC_ZENITH} = 104 would have to be passed as a parameter.
     *
     * @param {number} offsetZenith
     *            the degrees before {@link getSunrise} to use in the calculation. For time after sunrise use
     *            negative numbers. Note that the degree offset is from the vertical, so for a calculation of 14&deg;
     *            before sunrise, an offset of 14 + {@link GEOMETRIC_ZENITH} = 104 would have to be passed as a
     *            parameter.
     * @return {Temporal.ZonedDateTime | null} The `Date` of the offset after (or before) {@link getSunrise}. If the calculation
     *         can't be computed such as in the Arctic Circle where there is at least one day a year where the sun does
     *         not rise, and one where it does not set, a null will be returned. See detailed explanation on top of the
     *         page.
     */
    getSunriseOffsetByDegrees(offsetZenith) {
      const dawn = this.getUTCSunrise0(offsetZenith);
      if (isNaN(dawn))
        return null;
      return this.getDateFromTime(dawn, true);
    }
    /**
     * A utility method that returns the time of an offset by degrees below or above the horizon of {@link getSunset()
     * sunset}. Note that the degree offset is from the vertical, so for a calculation of 14&deg; after sunset, an
     * offset of 14 + {@link GEOMETRIC_ZENITH} = 104 would have to be passed as a parameter.
     *
     * @param {number} offsetZenith
     *            the degrees after {@link getSunset} to use in the calculation. For time before sunset use negative
     *            numbers. Note that the degree offset is from the vertical, so for a calculation of 14&deg; after
     *            sunset, an offset of 14 + {@link GEOMETRIC_ZENITH} = 104 would have to be passed as a parameter.
     * @return {Temporal.ZonedDateTime | null} The `Date`of the offset after (or before) {@link getSunset}. If the calculation can't
     *         be computed such as in the Arctic Circle where there is at least one day a year where the sun does not
     *         rise, and one where it does not set, a null will be returned. See detailed explanation on top of the
     *         page.
     */
    getSunsetOffsetByDegrees(offsetZenith) {
      const sunset = this.getUTCSunset0(offsetZenith);
      if (isNaN(sunset))
        return null;
      return this.getDateFromTime(sunset, false);
    }
    /**
     * A method that returns the sunrise in UTC time without correction for time zone offset from GMT and without using
     * daylight savings time.
     *
     * @param {number} zenith
     *            the degrees below the horizon. For time after sunrise use negative numbers.
     * @return {number} The time in the format: 18.75 for 18:45:00 UTC/GMT. If the calculation can't be computed such as in the
     *         Arctic Circle where there is at least one day a year where the sun does not rise, and one where it does
     *         not set, `NaN` will be returned. See detailed explanation on top of the page.
     */
    getUTCSunrise0(zenith) {
      return this.getUTCSunrise(this.getAdjustedDate(), this.geoLocation, zenith, true);
    }
    /**
     * A method that returns the sunrise in UTC time without correction for time zone offset from GMT and without using
     * daylight savings time. Non-sunrise and sunset calculations such as dawn and dusk, depend on the amount of visible
     * light, something that is not affected by elevation. This method returns UTC sunrise calculated at sea level. This
     * forms the base for dawn calculations that are calculated as a dip below the horizon before sunrise.
     *
     * @param {number} zenith
     *            the degrees below the horizon. For time after sunrise use negative numbers.
     * @return {number} The time in the format: 18.75 for 18:45:00 UTC/GMT. If the calculation can't be computed such as in the
     *         Arctic Circle where there is at least one day a year where the sun does not rise, and one where it does
     *         not set, `NaN` will be returned. See detailed explanation on top of the page.
     * @see getUTCSunrise
     * @see getUTCSeaLevelSunset
     */
    getUTCSeaLevelSunrise(zenith) {
      return this.getUTCSunrise(this.getAdjustedDate(), this.geoLocation, zenith, false);
    }
    /**
     * A method that returns the sunset in UTC time without correction for time zone offset from GMT and without using
     * daylight savings time.
     *
     * @param {number} zenith
     *            the degrees below the horizon. For time after sunset use negative numbers.
     * @return {number} The time in the format: 18.75 for 18:45:00 UTC/GMT. If the calculation can't be computed such as in the
     *         Arctic Circle where there is at least one day a year where the sun does not rise, and one where it does
     *         not set, `NaN` will be returned. See detailed explanation on top of the page.
     * @see getUTCSeaLevelSunset
     */
    getUTCSunset0(zenith) {
      return this.getUTCSunset(this.getAdjustedDate(), this.geoLocation, zenith, true);
    }
    /**
     * A method that returns the sunset in UTC time without correction for elevation, time zone offset from GMT and
     * without using daylight savings time. Non-sunrise and sunset calculations such as dawn and dusk, depend on the
     * amount of visible light, something that is not affected by elevation. This method returns UTC sunset calculated
     * at sea level. This forms the base for dusk calculations that are calculated as a dip below the horizon after
     * sunset.
     *
     * @param {number} zenith
     *            the degrees below the horizon. For time before sunset use negative numbers.
     * @return {number} The time in the format: 18.75 for 18:45:00 UTC/GMT. If the calculation can't be computed such as in the
     *         Arctic Circle where there is at least one day a year where the sun does not rise, and one where it does
     *         not set, `NaN` will be returned. See detailed explanation on top of the page.
     * @see getUTCSunset
     * @see getUTCSeaLevelSunrise
     */
    getUTCSeaLevelSunset(zenith) {
      return this.getUTCSunset(this.getAdjustedDate(), this.geoLocation, zenith, false);
    }
    /**
     * Adjusts the <code>Calendar</code> to deal with edge cases where the location crosses the antimeridian.
     * @private
     * @see GeoLocation#getAntimeridianAdjustment()
     * @return the adjusted Calendar
     */
    getAdjustedDate() {
      if (this.adjustedDate === void 0) {
        const offset = this.geoLocation.getAntimeridianAdjustment(this.date);
        this.adjustedDate = offset === 0 ? this.date : this.date.add({ days: offset });
      }
      return this.adjustedDate;
    }
    /**
     * Method to return the adjustment to the zenith required to account for the elevation. Since a person at a higher
     * elevation can see farther below the horizon, the calculation for sunrise / sunset is calculated below the horizon
     * used at sea level. This is only used for sunrise and sunset and not times before or after it such as
     * {@link getBeginNauticalTwilight() nautical twilight} since those
     * calculations are based on the level of available light at the given dip below the horizon, something that is not
     * affected by elevation, the adjustment should only made if the zenith == 90&deg; {@link adjustZenith adjusted}
     * for refraction and solar radius. The algorithm used is
     *
     * <pre>
     * elevationAdjustment = Math.toDegrees(Math.acos(earthRadiusInMeters / (earthRadiusInMeters + elevationMeters)));
     * </pre>
     *
     * The source of this algorithm is <a href="http://www.calendarists.com">Calendrical Calculations</a> by Edward M.
     * Reingold and Nachum Dershowitz. An alternate algorithm that produces an almost identical (but not accurate)
     * result found in Ma'aglay Tzedek by Moishe Kosower and other sources is:
     *
     * <pre>
     * elevationAdjustment = 0.0347 * Math.sqrt(elevationMeters);
     * </pre>
     *
     * @param {number} elevation
     *            elevation in Meters.
     * @return {number} the adjusted zenith
     */
    getElevationAdjustment(elevation) {
      const elevationAdjustment = radiansToDegrees(Math.acos(earthRadius / (earthRadius + elevation / 1e3)));
      return elevationAdjustment;
    }
    /**
     * Adjusts the zenith of astronomical sunrise and sunset to account for solar refraction, solar radius and
     * elevation. The value for Sun's zenith and true rise/set Zenith (used in this class and subclasses) is the angle
     * that the center of the Sun makes to a line perpendicular to the Earth's surface. If the Sun were a point and the
     * Earth were without an atmosphere, true sunset and sunrise would correspond to a 90&deg; zenith. Because the Sun
     * is not a point, and because the atmosphere refracts light, this 90&deg; zenith does not, in fact, correspond to
     * true sunset or sunrise, instead the centre of the Sun's disk must lie just below the horizon for the upper edge
     * to be obscured. This means that a zenith of just above 90&deg; must be used. The Sun subtends an angle of 16
     * minutes of arc, and atmospheric refraction
     * accounts for 34 minutes or so, giving a total
     * of 50 arcminutes. The total value for ZENITH is 90+(5/6) or 90.8333333&deg; for true sunrise/sunset. Since a
     * person at an elevation can see blow the horizon of a person at sea level, this will also adjust the zenith to
     * account for elevation if available. Note that this will only adjust the value if the zenith is exactly 90 degrees.
     * For values below and above this no correction is done. As an example, astronomical twilight is when the sun is
     * 18&deg; below the horizon or {@link ASTRONOMICAL_ZENITH 108&deg;
     * below the zenith}. This is traditionally calculated with none of the above mentioned adjustments. The same goes
     * for various <em>tzais</em> and <em>alos</em> times such as the
     * {@link ZmanimCalendar#ZENITH_16_POINT_1 16.1&deg;} dip used in
     * {@link ComplexZmanimCalendar#getAlos16Point1Degrees}.
     *
     * @param {number} zenith
     *            the azimuth below the vertical zenith of 90&deg;. For sunset typically the {@link adjustZenith
     *            zenith} used for the calculation uses geometric zenith of 90&deg; and {@link adjustZenith adjusts}
     *            this slightly to account for solar refraction and the sun's radius. Another example would be
     *            {@link getEndNauticalTwilight} that passes
     *            {@link NAUTICAL_ZENITH} to this method.
     * @param {number} elevation
     *            elevation in Meters.
     * @return {number} The zenith adjusted to include the sun's radius, refracton
     *         and {@link getElevationAdjustment elevation} adjustment. This will only be adjusted for
     *         sunrise and sunset (if the zenith == 90&deg;)
     * @see getElevationAdjustment
     */
    adjustZenith(zenith, elevation) {
      let adjustedZenith = zenith;
      if (zenith === _NOAACalculator.GEOMETRIC_ZENITH) {
        adjustedZenith = zenith + (solarRadius + refraction + this.getElevationAdjustment(elevation));
      }
      return adjustedZenith;
    }
    /**
     * A method that calculates UTC sunrise as well as any time based on an angle above or below sunrise.
     * @param date
     *            Used to calculate day of year.
     * @param geoLocation
     *            The location information used for astronomical calculating sun times.
     * @param zenith
     *            the azimuth below the vertical zenith of 90 degrees. for sunrise typically the {@link adjustZenith
     *            zenith} used for the calculation uses geometric zenith of 90&deg; and {@link adjustZenith adjusts}
     *            this slightly to account for solar refraction and the sun's radius. Another example would be
     *            {@link getBeginNauticalTwilight} that passes
     *            {@link NAUTICAL_ZENITH} to this method.
     * @param adjustForElevation
     *            Should the time be adjusted for elevation
     * @return The UTC time of sunrise in 24 hour format. 5:45:00 AM will return 5.75.0. If an error was encountered in
     *         the calculation (expected behavior for some locations such as near the poles,
     *         `NaN` will be returned.
     */
    getUTCSunrise(date, geoLocation, zenith, adjustForElevation) {
      const elevation = adjustForElevation ? geoLocation.getElevation() : 0;
      const adjustedZenith = this.adjustZenith(zenith, elevation);
      let sunrise = _NOAACalculator.getSunriseUTC(_NOAACalculator.getJulianDay(date), geoLocation.getLatitude(), -geoLocation.getLongitude(), adjustedZenith);
      sunrise = sunrise / 60;
      while (sunrise < 0) {
        sunrise += 24;
      }
      while (sunrise >= 24) {
        sunrise -= 24;
      }
      return sunrise;
    }
    /**
     * A method that calculates UTC sunset as well as any time based on an angle above or below sunset.
     * @param date
     *            Used to calculate day of year.
     * @param geoLocation
     *            The location information used for astronomical calculating sun times.
     * @param zenith
     *            the azimuth below the vertical zenith of 90&deg;. For sunset typically the {@link adjustZenith
     *            zenith} used for the calculation uses geometric zenith of 90&deg; and {@link adjustZenith adjusts}
     *            this slightly to account for solar refraction and the sun's radius. Another example would be
     *            {@link getEndNauticalTwilight} that passes
     *            {@link NAUTICAL_ZENITH} to this method.
     * @param adjustForElevation
     *            Should the time be adjusted for elevation
     * @return The UTC time of sunset in 24 hour format. 5:45:00 AM will return 5.75.0. If an error was encountered in
     *         the calculation (expected behavior for some locations such as near the poles,
     *         `NaN` will be returned.
     */
    getUTCSunset(date, geoLocation, zenith, adjustForElevation) {
      const elevation = adjustForElevation ? geoLocation.getElevation() : 0;
      const adjustedZenith = this.adjustZenith(zenith, elevation);
      let sunset = _NOAACalculator.getSunsetUTC(_NOAACalculator.getJulianDay(date), geoLocation.getLatitude(), -geoLocation.getLongitude(), adjustedZenith);
      sunset = sunset / 60;
      while (sunset < 0) {
        sunset += 24;
      }
      while (sunset >= 24) {
        sunset -= 24;
      }
      return sunset;
    }
    /**
     * A utility method that will allow the calculation of a temporal (solar) hour based on the sunrise and sunset
     * passed as parameters to this method. An example of the use of this method would be the calculation of a
     * non-elevation adjusted temporal hour by passing in {@link getSeaLevelSunrise() sea level sunrise} and
     * {@link getSeaLevelSunset() sea level sunset} as parameters.
     *
     * @param {Temporal.ZonedDateTime | null} startOfDay
     *            The start of the day.
     * @param {Temporal.ZonedDateTime | null} endOfDay
     *            The end of the day.
     *
     * @return {number} the <code>long</code> millisecond length of the temporal hour. If the calculation can't be computed a
     *         `NaN` will be returned. See detailed explanation on top of the page.
     *
     * @see getTemporalHour()
     */
    getTemporalHour(startOfDay = this.getSeaLevelSunrise(), endOfDay = this.getSeaLevelSunset()) {
      if (startOfDay === null || endOfDay === null) {
        return NaN;
      }
      const delta = endOfDay.epochMilliseconds - startOfDay.epochMilliseconds;
      return Math.floor(delta / 12);
    }
    /**
     * A method that returns sundial or solar noon. It occurs when the Sun is <a href
     * ="http://en.wikipedia.org/wiki/Transit_%28astronomy%29">transiting</a> the <a
     * href="http://en.wikipedia.org/wiki/Meridian_%28astronomy%29">celestial meridian</a>. In this class it is
     * calculated as halfway between the sunrise and sunset passed to this method. This time can be slightly off the
     * real transit time due to changes in declination (the lengthening or shortening day).
     *
     * @param {Temporal.ZonedDateTime | null} startOfDay
     *            the start of day for calculating the sun's transit. This can be sea level sunrise, visual sunrise (or
     *            any arbitrary start of day) passed to this method.
     * @param {Temporal.ZonedDateTime | null} endOfDay
     *            the end of day for calculating the sun's transit. This can be sea level sunset, visual sunset (or any
     *            arbitrary end of day) passed to this method.
     *
     * @return {Temporal.ZonedDateTime | null} The `Date` representing Sun's transit. If the calculation can't be computed such as in the
     *         Arctic Circle where there is at least one day a year where the sun does not rise, and one where it does
     *         not set, null will be returned. See detailed explanation on top of the page.
     */
    getSunTransit(startOfDay = this.getSeaLevelSunrise(), endOfDay = this.getSeaLevelSunset()) {
      const temporalHour = this.getTemporalHour(startOfDay, endOfDay);
      return _NOAACalculator.getTimeOffset(startOfDay, temporalHour * 6);
    }
    /**
     * A method that returns a `Date` from the time passed in as a parameter.
     * @protected
     * @param {number} time
     *            The time to be set as the time for the `Date`. The time expected is in the format: 18.75
     *            for 6:45:00 PM.
     * @param {boolean} isSunrise true if the time is sunrise, and false if it is sunset
     * @return {Temporal.ZonedDateTime | null} The Date.
     */
    getDateFromTime(time, isSunrise) {
      const epochMillis = this.getEpochMillisFromTime(time, isSunrise);
      if (isNaN(epochMillis)) {
        return null;
      }
      return Temporal.Instant.fromEpochMilliseconds(epochMillis).toZonedDateTimeISO(this.geoLocation.getTimeZone());
    }
    /**
     * The instant that {@link getDateFromTime} describes, as milliseconds since
     * the epoch, without building a `Temporal.ZonedDateTime`.
     *
     * Constructing a `ZonedDateTime` costs roughly 750ns because the IANA zone
     * has to be resolved, and that dominates this calculation. Callers that only
     * want an instant — a `Date`, or the difference between two times — can skip
     * it. Deriving the instant arithmetically also avoids a `PlainTime`
     * allocation and turns the day rollover into a subtraction rather than a
     * ~610ns `PlainDate.add({days})`.
     *
     * @param {number} time
     *            The time in the format 18.75 for 6:45:00 PM, as returned by
     *            {@link getUTCSunrise} / {@link getUTCSunset}, i.e. already
     *            normalized to `[0, 24)`.
     * @param {boolean} isSunrise true if the time is sunrise, and false if it is sunset
     * @return {number} milliseconds since the epoch, or `NaN` if `time` is `NaN`
     */
    getEpochMillisFromTime(time, isSunrise) {
      if (isNaN(time)) {
        return NaN;
      }
      let calculatedTime = time;
      const cal = this.getAdjustedDate();
      const hours = Math.trunc(calculatedTime);
      calculatedTime -= hours;
      const minutes = Math.trunc(calculatedTime *= 60);
      calculatedTime -= minutes;
      const seconds = Math.trunc(calculatedTime *= 60);
      calculatedTime -= seconds;
      const localTimeHours = Math.trunc(this.geoLocation.getLongitude() / 15);
      let dayOffset = 0;
      if (isSunrise && localTimeHours + hours > 18) {
        dayOffset = -1;
      } else if (!isSunrise && localTimeHours + hours < 6) {
        dayOffset = 1;
      }
      const year = cal.year;
      let millis = Date.UTC(year, cal.month - 1, cal.day, hours, minutes, seconds, Math.trunc(calculatedTime * 1e3));
      if (year >= 0 && year < 100) {
        const d2 = new Date(millis);
        d2.setUTCFullYear(year);
        millis = d2.getTime();
      }
      return millis + dayOffset * 864e5;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Julian_day">Julian day</a> from a Java Calendar
     * @private
     * @param {Temporal.ZonedDateTime} date
     *            The Java Calendar
     * @return the Julian day corresponding to the date Note: Number is returned for start of day. Fractional days
     *         should be added later.
     */
    static getJulianDay(date) {
      let { year, month } = date;
      const { day } = date;
      if (month <= 2) {
        year -= 1;
        month += 12;
      }
      const a = Math.trunc(year / 100);
      const b = 2 - a + Math.trunc(a / 4);
      return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + b - 1524.5;
    }
    /**
     * Convert <a href="http://en.wikipedia.org/wiki/Julian_day">Julian day</a> to centuries since J2000.0.
     * @private
     * @param julianDay
     *            the Julian Day to convert
     * @return the centuries since 2000 Julian corresponding to the Julian Day
     */
    static getJulianCenturiesFromJulianDay(julianDay) {
      return (julianDay - _NOAACalculator.JULIAN_DAY_JAN_1_2000) / _NOAACalculator.JULIAN_DAYS_PER_CENTURY;
    }
    /**
     * Convert centuries since J2000.0 to <a href="http://en.wikipedia.org/wiki/Julian_day">Julian day</a>.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the Julian Day corresponding to the Julian centuries passed in
     */
    static getJulianDayFromJulianCenturies(julianCenturies) {
      return julianCenturies * _NOAACalculator.JULIAN_DAYS_PER_CENTURY + _NOAACalculator.JULIAN_DAY_JAN_1_2000;
    }
    /**
     * Returns the Geometric <a href="http://en.wikipedia.org/wiki/Mean_longitude">Mean Longitude</a> of the Sun.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the Geometric Mean Longitude of the Sun in degrees
     */
    static getSunGeometricMeanLongitude(julianCenturies) {
      let longitude = 280.46646 + julianCenturies * (36000.76983 + 3032e-7 * julianCenturies);
      while (longitude > 360) {
        longitude -= 360;
      }
      while (longitude < 0) {
        longitude += 360;
      }
      return longitude;
    }
    /**
     * Returns the Geometric <a href="http://en.wikipedia.org/wiki/Mean_anomaly">Mean Anomaly</a> of the Sun.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the Geometric Mean Anomaly of the Sun in degrees
     */
    static getSunGeometricMeanAnomaly(julianCenturies) {
      return 357.52911 + julianCenturies * (35999.05029 - 1537e-7 * julianCenturies);
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Eccentricity_%28orbit%29">eccentricity of earth's orbit</a>.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the unitless eccentricity
     */
    static getEarthOrbitEccentricity(julianCenturies) {
      return 0.016708634 - julianCenturies * (42037e-9 + 1267e-10 * julianCenturies);
    }
    /**
     * Returns the <a href="http://en.wikipedia.org/wiki/Equation_of_the_center">equation of center</a> for the sun.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the equation of center for the sun in degrees
     */
    static getSunEquationOfCenter(julianCenturies) {
      const m = _NOAACalculator.getSunGeometricMeanAnomaly(julianCenturies);
      const mrad = degreesToRadians(m);
      const sinm = Math.sin(mrad);
      const sin2m = Math.sin(mrad + mrad);
      const sin3m = Math.sin(mrad + mrad + mrad);
      return sinm * (1.914602 - julianCenturies * (4817e-6 + 14e-6 * julianCenturies)) + sin2m * (0.019993 - 101e-6 * julianCenturies) + sin3m * 289e-6;
    }
    /**
     * Return the true longitude of the sun
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the sun's true longitude in degrees
     */
    static getSunTrueLongitude(julianCenturies) {
      const sunLongitude = _NOAACalculator.getSunGeometricMeanLongitude(julianCenturies);
      const center = _NOAACalculator.getSunEquationOfCenter(julianCenturies);
      return sunLongitude + center;
    }
    /**
     * Return the apparent longitude of the sun
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return sun's apparent longitude in degrees
     */
    static getSunApparentLongitude(julianCenturies) {
      const sunTrueLongitude = _NOAACalculator.getSunTrueLongitude(julianCenturies);
      const omega = 125.04 - 1934.136 * julianCenturies;
      const lambda = sunTrueLongitude - 569e-5 - 478e-5 * Math.sin(degreesToRadians(omega));
      return lambda;
    }
    /**
     * Returns the mean <a href="http://en.wikipedia.org/wiki/Axial_tilt">obliquity of the ecliptic</a> (Axial tilt).
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the mean obliquity in degrees
     */
    static getMeanObliquityOfEcliptic(julianCenturies) {
      const seconds = 21.448 - julianCenturies * (46.815 + julianCenturies * (59e-5 - julianCenturies * 1813e-6));
      return 23 + (26 + seconds / 60) / 60;
    }
    /**
     * Returns the corrected <a href="http://en.wikipedia.org/wiki/Axial_tilt">obliquity of the ecliptic</a> (Axial
     * tilt).
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return the corrected obliquity in degrees
     */
    static getObliquityCorrection(julianCenturies) {
      const obliquityOfEcliptic = _NOAACalculator.getMeanObliquityOfEcliptic(julianCenturies);
      const omega = 125.04 - 1934.136 * julianCenturies;
      return obliquityOfEcliptic + 256e-5 * Math.cos(degreesToRadians(omega));
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Declination">declination</a> of the sun.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return
     *            the sun's declination in degrees
     */
    static getSunDeclination(julianCenturies) {
      const obliquityCorrection = _NOAACalculator.getObliquityCorrection(julianCenturies);
      const lambda = _NOAACalculator.getSunApparentLongitude(julianCenturies);
      const sint = Math.sin(degreesToRadians(obliquityCorrection)) * Math.sin(degreesToRadians(lambda));
      const theta = radiansToDegrees(Math.asin(sint));
      return theta;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Equation_of_time">Equation of Time</a> - the difference between
     * true solar time and mean solar time
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @return equation of time in minutes of time
     */
    static getEquationOfTime(julianCenturies) {
      const epsilon = _NOAACalculator.getObliquityCorrection(julianCenturies);
      const geomMeanLongSun = _NOAACalculator.getSunGeometricMeanLongitude(julianCenturies);
      const eccentricityEarthOrbit = _NOAACalculator.getEarthOrbitEccentricity(julianCenturies);
      const geomMeanAnomalySun = _NOAACalculator.getSunGeometricMeanAnomaly(julianCenturies);
      let y = Math.tan(degreesToRadians(epsilon) / 2);
      y *= y;
      const sin2l0 = Math.sin(2 * degreesToRadians(geomMeanLongSun));
      const sinm = Math.sin(degreesToRadians(geomMeanAnomalySun));
      const cos2l0 = Math.cos(2 * degreesToRadians(geomMeanLongSun));
      const sin4l0 = Math.sin(4 * degreesToRadians(geomMeanLongSun));
      const sin2m = Math.sin(2 * degreesToRadians(geomMeanAnomalySun));
      const equationOfTime = y * sin2l0 - 2 * eccentricityEarthOrbit * sinm + 4 * eccentricityEarthOrbit * y * sinm * cos2l0 - 0.5 * y * y * sin4l0 - 1.25 * eccentricityEarthOrbit * eccentricityEarthOrbit * sin2m;
      return radiansToDegrees(equationOfTime) * 4;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Hour_angle">hour angle</a> of the sun at sunrise for the
     * latitude.
     * @private
     * @param {number} lat
     *            , the latitude of observer in degrees
     * @param solarDec
     *            the declination angle of sun in degrees
     * @param {number} zenith
     *            the zenith
     * @return hour angle of sunrise in radians
     */
    static getSunHourAngleAtSunrise(lat, solarDec, zenith) {
      const latRad = degreesToRadians(lat);
      const sdRad = degreesToRadians(solarDec);
      return Math.acos(Math.cos(degreesToRadians(zenith)) / (Math.cos(latRad) * Math.cos(sdRad)) - Math.tan(latRad) * Math.tan(sdRad));
    }
    /**
     * Returns the <a href="http://en.wikipedia.org/wiki/Hour_angle">hour angle</a> of the sun at sunset for the
     * latitude.
     * @private
     * @param {number} lat
     *            the latitude of observer in degrees
     * @param solarDec
     *            the declination angle of sun in degrees
     * @param {number} zenith
     *            the zenith
     * @return the hour angle of sunset in radians
     */
    static getSunHourAngleAtSunset(lat, solarDec, zenith) {
      const latRad = degreesToRadians(lat);
      const sdRad = degreesToRadians(solarDec);
      const hourAngle = Math.acos(Math.cos(degreesToRadians(zenith)) / (Math.cos(latRad) * Math.cos(sdRad)) - Math.tan(latRad) * Math.tan(sdRad));
      return -hourAngle;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Celestial_coordinate_system">Solar Elevation</a> for the
     * horizontal coordinate system at the given location at the given time. Can be negative if the sun is below the
     * horizon. Not corrected for altitude.
     *
     * @param {Temporal.ZonedDateTime} date
     *            time of calculation
     * @param {number} lat
     *            latitude of location for calculation
     * @param {number} lon
     *            longitude of location for calculation
     * @return {number} solar elevation in degrees - horizon is 0 degrees, civil twilight is -6 degrees
     */
    static getSolarElevation(date, lat, lon) {
      const julianDay = _NOAACalculator.getJulianDay(date.toPlainDate());
      const julianCenturies = _NOAACalculator.getJulianCenturiesFromJulianDay(julianDay);
      const equationOfTime = _NOAACalculator.getEquationOfTime(julianCenturies);
      let longitude = date.hour + 12 + (date.minute + equationOfTime + date.second / 60) / 60;
      longitude = -(longitude * 360 / 24) % 360;
      const hourAngleRad = degreesToRadians(lon - longitude);
      const declination = _NOAACalculator.getSunDeclination(julianCenturies);
      const decRad = degreesToRadians(declination);
      const latRad = degreesToRadians(lat);
      return radiansToDegrees(Math.asin(Math.sin(latRad) * Math.sin(decRad) + Math.cos(latRad) * Math.cos(decRad) * Math.cos(hourAngleRad)));
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Celestial_coordinate_system">Solar Azimuth</a> for the
     * horizontal coordinate system at the given location at the given time. Not corrected for altitude. True south is 0
     * degrees.
     *
     * @param {Temporal.ZonedDateTime} date
     *            time of calculation
     * @param {number} latitude
     *            latitude of location for calculation
     * @param {number} lon
     *            longitude of location for calculation
     * @return {number}
     */
    static getSolarAzimuth(date, latitude, lon) {
      const julianDay = _NOAACalculator.getJulianDay(date.toPlainDate());
      const julianCenturies = _NOAACalculator.getJulianCenturiesFromJulianDay(julianDay);
      const equationOfTime = _NOAACalculator.getEquationOfTime(julianCenturies);
      let longitude = date.hour + 12 + (date.minute + equationOfTime + date.second / 60) / 60;
      longitude = -(longitude * 360 / 24) % 360;
      const hourAngleRad = degreesToRadians(lon - longitude);
      const declination = _NOAACalculator.getSunDeclination(julianCenturies);
      const decRad = degreesToRadians(declination);
      const latRad = degreesToRadians(latitude);
      return radiansToDegrees(Math.atan(Math.sin(hourAngleRad) / (Math.cos(hourAngleRad) * Math.sin(latRad) - Math.tan(decRad) * Math.cos(latRad)))) + 180;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Universal_Coordinated_Time">Universal Coordinated Time</a> (UTC)
     * of sunrise for the given day at the given location on earth
     * @private
     * @param julianDay
     *            the Julian day
     * @param {number} latitude
     *            the latitude of observer in degrees
     * @param {number} longitude
     *            the longitude of observer in degrees
     * @param {number} zenith
     *            the zenith
     * @return the time in minutes from zero UTC
     */
    static getSunriseUTC(julianDay, latitude, longitude, zenith) {
      const julianCenturies = _NOAACalculator.getJulianCenturiesFromJulianDay(julianDay);
      const noonmin = _NOAACalculator.getSolarNoonUTC(julianCenturies, longitude);
      const tnoon = _NOAACalculator.getJulianCenturiesFromJulianDay(julianDay + noonmin / 1440);
      let eqTime = _NOAACalculator.getEquationOfTime(tnoon);
      let solarDec = _NOAACalculator.getSunDeclination(tnoon);
      let hourAngle = _NOAACalculator.getSunHourAngleAtSunrise(latitude, solarDec, zenith);
      let delta = longitude - radiansToDegrees(hourAngle);
      let timeDiff = 4 * delta;
      let timeUTC = 720 + timeDiff - eqTime;
      const newt = _NOAACalculator.getJulianCenturiesFromJulianDay(_NOAACalculator.getJulianDayFromJulianCenturies(julianCenturies) + timeUTC / 1440);
      eqTime = _NOAACalculator.getEquationOfTime(newt);
      solarDec = _NOAACalculator.getSunDeclination(newt);
      hourAngle = _NOAACalculator.getSunHourAngleAtSunrise(latitude, solarDec, zenith);
      delta = longitude - radiansToDegrees(hourAngle);
      timeDiff = 4 * delta;
      timeUTC = 720 + timeDiff - eqTime;
      return timeUTC;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Universal_Coordinated_Time">Universal Coordinated Time</a> (UTC)
     * of <a href="http://en.wikipedia.org/wiki/Noon#Solar_noon">solar noon</a> for the given day at the given location
     * on earth.
     * @private
     * @param julianCenturies
     *            the number of Julian centuries since J2000.0
     * @param {number} longitude
     *            the longitude of observer in degrees
     * @return the time in minutes from zero UTC
     */
    static getSolarNoonUTC(julianCenturies, longitude) {
      const tnoon = _NOAACalculator.getJulianCenturiesFromJulianDay(_NOAACalculator.getJulianDayFromJulianCenturies(julianCenturies) + longitude / 360);
      let eqTime = _NOAACalculator.getEquationOfTime(tnoon);
      const solNoonUTC = 720 + longitude * 4 - eqTime;
      const newt = _NOAACalculator.getJulianCenturiesFromJulianDay(_NOAACalculator.getJulianDayFromJulianCenturies(julianCenturies) - 0.5 + solNoonUTC / 1440);
      eqTime = _NOAACalculator.getEquationOfTime(newt);
      return 720 + longitude * 4 - eqTime;
    }
    /**
     * Return the <a href="http://en.wikipedia.org/wiki/Universal_Coordinated_Time">Universal Coordinated Time</a> (UTC)
     * of sunset for the given day at the given location on earth
     * @private
     * @param julianDay
     *            the Julian day
     * @param {number} latitude
     *            the latitude of observer in degrees
     * @param {number} longitude
     *            : longitude of observer in degrees
     * @param {number} zenith
     *            the zenith
     * @return the time in minutes from zero Universal Coordinated Time (UTC)
     */
    static getSunsetUTC(julianDay, latitude, longitude, zenith) {
      const julianCenturies = _NOAACalculator.getJulianCenturiesFromJulianDay(julianDay);
      const noonmin = _NOAACalculator.getSolarNoonUTC(julianCenturies, longitude);
      const tnoon = _NOAACalculator.getJulianCenturiesFromJulianDay(julianDay + noonmin / 1440);
      let eqTime = _NOAACalculator.getEquationOfTime(tnoon);
      let solarDec = _NOAACalculator.getSunDeclination(tnoon);
      let hourAngle = _NOAACalculator.getSunHourAngleAtSunset(latitude, solarDec, zenith);
      let delta = longitude - radiansToDegrees(hourAngle);
      let timeDiff = 4 * delta;
      let timeUTC = 720 + timeDiff - eqTime;
      const newt = _NOAACalculator.getJulianCenturiesFromJulianDay(_NOAACalculator.getJulianDayFromJulianCenturies(julianCenturies) + timeUTC / 1440);
      eqTime = _NOAACalculator.getEquationOfTime(newt);
      solarDec = _NOAACalculator.getSunDeclination(newt);
      hourAngle = _NOAACalculator.getSunHourAngleAtSunset(latitude, solarDec, zenith);
      delta = longitude - radiansToDegrees(hourAngle);
      timeDiff = 4 * delta;
      timeUTC = 720 + timeDiff - eqTime;
      return timeUTC;
    }
  };
  /**
   * The zenith of astronomical sunrise and sunset. The sun is 90&deg; from the vertical 0&deg;
   * @private
   */
  __publicField(_NOAACalculator, "GEOMETRIC_ZENITH", 90);
  /**
   * Default value for Sun's zenith and true rise/set Zenith (used in this class and subclasses) is the angle that the
   * center of the Sun makes to a line perpendicular to the Earth's surface. If the Sun were a point and the Earth
   * were without an atmosphere, true sunset and sunrise would correspond to a 90&deg; zenith. Because the Sun is not
   * a point, and because the atmosphere refracts light, this 90&deg; zenith does not, in fact, correspond to true
   * sunset or sunrise, instead the center of the Sun's disk must lie just below the horizon for the upper edge to be
   * obscured. This means that a zenith of just above 90&deg; must be used. The Sun subtends an angle of 16 minutes of
   * arc, and atmospheric refraction accounts for
   * 34 minutes or so, giving a total of 50
   * arcminutes. The total value for ZENITH is 90+(5/6) or 90.8333333&deg; for true sunrise/sunset.
   */
  // const ZENITH: number = GEOMETRIC_ZENITH + 5.0 / 6.0;
  /** Sun's zenith at civil twilight (96&deg;). */
  __publicField(_NOAACalculator, "CIVIL_ZENITH", 96);
  /** Sun's zenith at nautical twilight (102&deg;). */
  __publicField(_NOAACalculator, "NAUTICAL_ZENITH", 102);
  /** Sun's zenith at astronomical twilight (108&deg;). */
  __publicField(_NOAACalculator, "ASTRONOMICAL_ZENITH", 108);
  /**
   * The <a href="http://en.wikipedia.org/wiki/Julian_day">Julian day</a> of January 1, 2000
   * @private
   */
  __publicField(_NOAACalculator, "JULIAN_DAY_JAN_1_2000", 2451545);
  /**
   * Julian days per century
   * @private
   */
  __publicField(_NOAACalculator, "JULIAN_DAYS_PER_CENTURY", 36525);
  var NOAACalculator = _NOAACalculator;

  // node_modules/@hebcal/core/dist/esm/cities.json.js
  var citiesJson = [
    "Ashdod|IL|31.79213|34.64966|Asia/Jerusalem|27",
    "Atlanta|US|33.749|-84.38798|America/New_York|336",
    "Austin|US|30.26715|-97.74306|America/Chicago|165",
    "Baghdad|IQ|33.34058|44.40088|Asia/Baghdad|41",
    "Beer Sheva|IL|31.25181|34.7913|Asia/Jerusalem|285",
    "Berlin|DE|52.52437|13.41053|Europe/Berlin|43",
    "Baltimore|US|39.29038|-76.61219|America/New_York|35",
    "Bogota|CO|4.60971|-74.08175|America/Bogota|2582",
    "Boston|US|42.35843|-71.05977|America/New_York|38",
    "Budapest|HU|47.49801|19.03991|Europe/Budapest|104",
    "Buenos Aires|AR|-34.61315|-58.37723|America/Argentina/Buenos_Aires|31",
    "Buffalo|US|42.88645|-78.87837|America/New_York|191",
    "Chicago|US|41.85003|-87.65005|America/Chicago|180",
    "Cincinnati|US|39.162|-84.45689|America/New_York|267",
    "Cleveland|US|41.4995|-81.69541|America/New_York|204",
    "Dallas|US|32.78306|-96.80667|America/Chicago|139",
    "Denver|US|39.73915|-104.9847|America/Denver|1636",
    "Detroit|US|42.33143|-83.04575|America/Detroit|192",
    "Eilat|IL|29.55805|34.94821|Asia/Jerusalem|63",
    "Gibraltar|GI|36.14474|-5.35257|Europe/Gibraltar|11",
    "Haifa|IL|32.81841|34.9885|Asia/Jerusalem|40",
    "Hawaii|US|21.30694|-157.85833|Pacific/Honolulu|18",
    "Helsinki|FI|60.16952|24.93545|Europe/Helsinki|26",
    "Houston|US|29.76328|-95.36327|America/Chicago|30",
    "Jerusalem|IL|31.76904|35.21633|Asia/Jerusalem|786",
    "Johannesburg|ZA|-26.20227|28.04363|Africa/Johannesburg|1767",
    "Kiev|UA|50.45466|30.5238|Europe/Kiev|187",
    "La Paz|BO|-16.5|-68.15|America/La_Paz|3782",
    "Livingston|US|40.79593|-74.31487|America/New_York|98",
    "Las Vegas|US|36.17497|-115.13722|America/Los_Angeles|613",
    "London|GB|51.50853|-0.12574|Europe/London|25",
    "Los Angeles|US|34.05223|-118.24368|America/Los_Angeles|96",
    "Marseilles|FR|43.29695|5.38107|Europe/Paris|28",
    "Miami|US|25.77427|-80.19366|America/New_York|25",
    "Minneapolis|US|44.97997|-93.26384|America/Chicago|262",
    "Melbourne|AU|-37.814|144.96332|Australia/Melbourne|25",
    "Mexico City|MX|19.42847|-99.12766|America/Mexico_City|2240",
    "Montreal|CA|45.50884|-73.58781|America/Toronto|216",
    "Moscow|RU|55.75222|37.61556|Europe/Moscow|144",
    "New York|US|40.71427|-74.00597|America/New_York|57",
    "Omaha|US|41.25861|-95.93779|America/Chicago|315",
    "Ottawa|CA|45.41117|-75.69812|America/Toronto|71",
    "Panama City|PA|8.9936|-79.51973|America/Panama|17",
    "Paris|FR|48.85341|2.3488|Europe/Paris|42",
    "Pawtucket|US|41.87871|-71.38256|America/New_York|0",
    "Petach Tikvah|IL|32.08707|34.88747|Asia/Jerusalem|54",
    "Philadelphia|US|39.95233|-75.16379|America/New_York|8",
    "Phoenix|US|33.44838|-112.07404|America/Phoenix|366",
    "Pittsburgh|US|40.44062|-79.99589|America/New_York|239",
    "Providence|US|41.82399|-71.41283|America/New_York|0",
    "Portland|US|45.52345|-122.67621|America/Los_Angeles|15",
    "Saint Louis|US|38.62727|-90.19789|America/Chicago|149",
    "Saint Petersburg|RU|59.93863|30.31413|Europe/Moscow|11",
    "San Diego|US|32.71533|-117.15726|America/Los_Angeles|20",
    "San Francisco|US|37.77493|-122.41942|America/Los_Angeles|28",
    "Sao Paulo|BR|-23.5475|-46.63611|America/Sao_Paulo|769",
    "Seattle|US|47.60621|-122.33207|America/Los_Angeles|56",
    "Sydney|AU|-33.86785|151.20732|Australia/Sydney|58",
    "Tel Aviv|IL|32.08088|34.78057|Asia/Jerusalem|15",
    "Tiberias|IL|32.79221|35.53124|Asia/Jerusalem|0",
    "Toronto|CA|43.70011|-79.4163|America/Toronto|175",
    "Vancouver|CA|49.24966|-123.11934|America/Vancouver|70",
    "White Plains|US|41.03399|-73.76291|America/New_York|82",
    "Washington DC|US|38.89511|-77.03637|America/New_York|6",
    "Worcester|US|42.26259|-71.80229|America/New_York|164"
  ];

  // node_modules/quick-lru/index.js
  var isValidMaxSize = (value) => typeof value === "number" && value > 0 && (Number.isInteger(value) || value === Infinity);
  var hasExpiry = (item) => item.expiry !== void 0 && !Number.isNaN(item.expiry);
  var MODE_KEYS = 0;
  var MODE_VALUES = 1;
  var MODE_ENTRIES = 2;
  var MODE_ITEMS = 3;
  var INVALID_MAX_SIZE_MESSAGE = "`maxSize` must be a whole number greater than 0 or `Infinity`";
  var _cache, _oldCache, _maxSize, _maxAge, _onEviction, _QuickLRU_instances, emitEvictions_fn, deleteIfExpired_fn, getItemValue_fn, set_fn, moveToRecent_fn, liveItem_fn, getLiveItem_fn, olderKeys_fn, walk_fn;
  var QuickLRU = class extends Map {
    constructor(options = {}) {
      super();
      __privateAdd(this, _QuickLRU_instances);
      __privateAdd(this, _cache, /* @__PURE__ */ new Map());
      __privateAdd(this, _oldCache, /* @__PURE__ */ new Map());
      __privateAdd(this, _maxSize);
      __privateAdd(this, _maxAge);
      __privateAdd(this, _onEviction);
      if (!isValidMaxSize(options.maxSize)) {
        throw new TypeError(INVALID_MAX_SIZE_MESSAGE);
      }
      if (typeof options.maxAge === "number" && !(options.maxAge > 0)) {
        throw new TypeError("`maxAge` must be a number greater than 0");
      }
      __privateSet(this, _maxSize, options.maxSize);
      __privateSet(this, _maxAge, typeof options.maxAge === "number" ? options.maxAge : Infinity);
      __privateSet(this, _onEviction, options.onEviction);
    }
    // For tests. Public on purpose, so the test suite can see where an item lives.
    // eslint-disable-next-line unicorn/prefer-private-class-fields
    get __oldCache() {
      return __privateGet(this, _oldCache);
    }
    get(key) {
      const item = __privateMethod(this, _QuickLRU_instances, getLiveItem_fn).call(this, key);
      return item === void 0 ? void 0 : item.value;
    }
    getOrInsert(key, value) {
      const item = __privateMethod(this, _QuickLRU_instances, getLiveItem_fn).call(this, key);
      if (item === void 0) {
        this.set(key, value);
        return value;
      }
      return item.value;
    }
    getOrInsertComputed(key, callback) {
      const item = __privateMethod(this, _QuickLRU_instances, getLiveItem_fn).call(this, key);
      if (item === void 0) {
        const value = callback(key);
        this.set(key, value);
        return value;
      }
      return item.value;
    }
    set(key, value, { maxAge = __privateGet(this, _maxAge) } = {}) {
      const expiry = typeof maxAge === "number" && maxAge !== Infinity ? Date.now() + maxAge : void 0;
      __privateMethod(this, _QuickLRU_instances, set_fn).call(this, key, { value, expiry });
      return this;
    }
    has(key) {
      const item = __privateGet(this, _cache).get(key) ?? __privateGet(this, _oldCache).get(key);
      return item !== void 0 && !__privateMethod(this, _QuickLRU_instances, deleteIfExpired_fn).call(this, key, item);
    }
    peek(key) {
      const item = __privateGet(this, _cache).get(key) ?? __privateGet(this, _oldCache).get(key);
      return item === void 0 ? void 0 : __privateMethod(this, _QuickLRU_instances, getItemValue_fn).call(this, key, item);
    }
    expiresIn(key) {
      const item = __privateGet(this, _cache).get(key) ?? __privateGet(this, _oldCache).get(key);
      if (item) {
        return hasExpiry(item) ? item.expiry - Date.now() : Infinity;
      }
    }
    delete(key) {
      const deleted = __privateGet(this, _cache).delete(key);
      return __privateGet(this, _oldCache).delete(key) || deleted;
    }
    clear() {
      __privateGet(this, _cache).clear();
      __privateGet(this, _oldCache).clear();
    }
    resize(newSize) {
      if (!isValidMaxSize(newSize)) {
        throw new TypeError(INVALID_MAX_SIZE_MESSAGE);
      }
      const items = [...__privateMethod(this, _QuickLRU_instances, walk_fn).call(this, MODE_ITEMS)];
      const removeCount = items.length - newSize;
      if (removeCount < 0) {
        __privateSet(this, _cache, new Map(items));
        __privateSet(this, _oldCache, /* @__PURE__ */ new Map());
      } else {
        __privateSet(this, _oldCache, new Map(items.slice(removeCount)));
        __privateSet(this, _cache, /* @__PURE__ */ new Map());
      }
      __privateSet(this, _maxSize, newSize);
      if (removeCount > 0) {
        __privateMethod(this, _QuickLRU_instances, emitEvictions_fn).call(this, items.slice(0, removeCount));
      }
    }
    evict(count = 1) {
      const requested = Number(count);
      if (!requested || requested <= 0) {
        return;
      }
      const live = [...__privateMethod(this, _QuickLRU_instances, walk_fn).call(this, MODE_ITEMS)];
      const evictCount = Math.min(Math.trunc(requested), Math.max(live.length - 1, 0));
      const evicted = [];
      for (const [key] of live.slice(0, evictCount)) {
        const item = __privateGet(this, _cache).get(key) ?? __privateGet(this, _oldCache).get(key);
        if (item !== void 0 && this.delete(key)) {
          evicted.push([key, item]);
        }
      }
      __privateMethod(this, _QuickLRU_instances, emitEvictions_fn).call(this, evicted);
    }
    keys() {
      return __privateMethod(this, _QuickLRU_instances, walk_fn).call(this, MODE_KEYS);
    }
    values() {
      return __privateMethod(this, _QuickLRU_instances, walk_fn).call(this, MODE_VALUES);
    }
    [Symbol.iterator]() {
      return this.entriesAscending();
    }
    entriesDescending() {
      return __privateMethod(this, _QuickLRU_instances, walk_fn).call(this, MODE_ENTRIES, true);
    }
    entriesAscending() {
      return __privateMethod(this, _QuickLRU_instances, walk_fn).call(this, MODE_ENTRIES);
    }
    get size() {
      const recentSize = __privateGet(this, _cache).size;
      const olderSize = __privateGet(this, _oldCache).size;
      if (recentSize === 0 || olderSize === 0) {
        return Math.min(recentSize + olderSize, __privateGet(this, _maxSize));
      }
      let walked = __privateGet(this, _cache);
      let checked = __privateGet(this, _oldCache);
      if (olderSize < recentSize) {
        walked = __privateGet(this, _oldCache);
        checked = __privateGet(this, _cache);
      }
      let duplicates = 0;
      for (const key of walked.keys()) {
        if (checked.has(key)) {
          duplicates++;
        }
      }
      return Math.min(recentSize + olderSize - duplicates, __privateGet(this, _maxSize));
    }
    get maxSize() {
      return __privateGet(this, _maxSize);
    }
    get maxAge() {
      return __privateGet(this, _maxAge);
    }
    entries() {
      return this.entriesAscending();
    }
    forEach(callbackFunction, thisArgument = this) {
      for (const [key, value] of this.entriesAscending()) {
        callbackFunction.call(thisArgument, value, key, this);
      }
    }
    get [Symbol.toStringTag]() {
      return "QuickLRU";
    }
    toString() {
      return `QuickLRU(${this.size}/${this.maxSize})`;
    }
    [/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")]() {
      return this.toString();
    }
  };
  _cache = new WeakMap();
  _oldCache = new WeakMap();
  _maxSize = new WeakMap();
  _maxAge = new WeakMap();
  _onEviction = new WeakMap();
  _QuickLRU_instances = new WeakSet();
  emitEvictions_fn = function(cache) {
    if (typeof __privateGet(this, _onEviction) !== "function") {
      return;
    }
    const evictions = [...cache].filter(([key]) => !__privateGet(this, _cache).has(key) && !__privateGet(this, _oldCache).has(key));
    for (const [key, item] of evictions) {
      __privateGet(this, _onEviction).call(this, key, item.value);
    }
  };
  deleteIfExpired_fn = function(key, item) {
    if (hasExpiry(item) && item.expiry <= Date.now()) {
      const deleted = this.delete(key);
      if (deleted && typeof __privateGet(this, _onEviction) === "function") {
        __privateGet(this, _onEviction).call(this, key, item.value);
      }
      return deleted;
    }
    return false;
  };
  // Returns the value, or `undefined` once the item has been removed as expired.
  getItemValue_fn = function(key, item) {
    return __privateMethod(this, _QuickLRU_instances, deleteIfExpired_fn).call(this, key, item) === false ? item.value : void 0;
  };
  set_fn = function(key, item) {
    __privateGet(this, _cache).set(key, item);
    if (__privateGet(this, _cache).size < __privateGet(this, _maxSize)) {
      return;
    }
    const oldCache = __privateGet(this, _oldCache);
    __privateSet(this, _oldCache, __privateGet(this, _cache));
    __privateSet(this, _cache, /* @__PURE__ */ new Map());
    __privateMethod(this, _QuickLRU_instances, emitEvictions_fn).call(this, oldCache);
  };
  moveToRecent_fn = function(key, item) {
    __privateGet(this, _oldCache).delete(key);
    __privateMethod(this, _QuickLRU_instances, set_fn).call(this, key, item);
  };
  // The current item for `key`, or `undefined` if it is gone or has expired. The recent cache wins, since an old cache copy of a key that is in both is stale. Not a generator, since this runs once per item during iteration.
  liveItem_fn = function(key) {
    const item = __privateGet(this, _cache).get(key) ?? __privateGet(this, _oldCache).get(key);
    if (item !== void 0 && __privateMethod(this, _QuickLRU_instances, deleteIfExpired_fn).call(this, key, item) === false) {
      return item;
    }
  };
  // The current item for `key`, promoted to the recent cache when it was in the old one, or `undefined` when the key is missing or has expired. Only for the methods that refresh recency, since promoting is what separates them from `peek()`. One lookup per cache, since where the item is found decides the promotion. Not a generator, since this runs once per lookup.
  getLiveItem_fn = function(key) {
    let item = __privateGet(this, _cache).get(key);
    if (item === void 0) {
      item = __privateGet(this, _oldCache).get(key);
      if (item === void 0 || __privateMethod(this, _QuickLRU_instances, deleteIfExpired_fn).call(this, key, item)) {
        return;
      }
      __privateMethod(this, _QuickLRU_instances, moveToRecent_fn).call(this, key, item);
    } else if (__privateMethod(this, _QuickLRU_instances, deleteIfExpired_fn).call(this, key, item)) {
      return;
    }
    return item;
  };
  // The old cache keys that are not also in the recent cache, since an old copy of such a key is stale. A plain loop, since this runs once per item during iteration.
  olderKeys_fn = function() {
    const keys = [];
    for (const key of __privateGet(this, _oldCache).keys()) {
      if (!__privateGet(this, _cache).has(key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  walk_fn = function* (mode, descending) {
    const keys = [...__privateMethod(this, _QuickLRU_instances, olderKeys_fn).call(this), ...__privateGet(this, _cache).keys()];
    if (descending) {
      keys.reverse();
    }
    for (const key of keys) {
      const item = __privateMethod(this, _QuickLRU_instances, liveItem_fn).call(this, key);
      if (item === void 0) {
        continue;
      }
      if (mode === MODE_KEYS) {
        yield key;
      } else if (mode === MODE_VALUES) {
        yield item.value;
      } else if (mode === MODE_ITEMS) {
        yield [key, item];
      } else {
        yield [key, item.value];
      }
    }
  };

  // node_modules/@hebcal/core/dist/esm/location.js
  var classicCities = /* @__PURE__ */ new Map();
  var ZIPCODES_TZ_MAP = {
    "0": "UTC",
    "4": "America/Puerto_Rico",
    // Atlantic (GMT -04:00)
    "5": "America/New_York",
    //    Eastern  (GMT -05:00)
    "6": "America/Chicago",
    //     Central  (GMT -06:00)
    "7": "America/Denver",
    //      Mountain (GMT -07:00)
    "8": "America/Los_Angeles",
    // Pacific  (GMT -08:00)
    "9": "America/Anchorage",
    //   Alaska   (GMT -09:00)
    "10": "Pacific/Honolulu",
    //   Hawaii-Aleutian Islands (GMT -10:00)
    "11": "Pacific/Pago_Pago",
    //  American Samoa (GMT -11:00)
    "13": "Pacific/Funafuti",
    //   Marshall Islands (GMT +12:00)
    "14": "Pacific/Guam",
    //       Guam     (GMT +10:00)
    "15": "Pacific/Palau",
    //      Palau    (GMT +9:00)
    "16": "Pacific/Chuuk"
    //      Micronesia (GMT +11:00)
  };
  var timeFormatCache = new QuickLRU({
    maxSize: 120
  });
  function getFormatter2(tzid) {
    const fmt = timeFormatCache.get(tzid);
    if (fmt)
      return fmt;
    const f = new Intl.DateTimeFormat("en-US", {
      timeZone: tzid,
      hour: "numeric",
      minute: "numeric",
      hour12: false
    });
    timeFormatCache.set(tzid, f);
    return f;
  }
  function initClassicCities() {
    for (const entry of citiesJson) {
      const [cityName, cc, lat, lng, tzid, elev] = entry.split("|");
      const location = new Location(+lat, +lng, cc === "IL", tzid, cityName, cc, void 0, +elev);
      Location.addLocation(cityName, location);
    }
  }
  var Location = class extends GeoLocation {
    /**
     * Initialize a Location instance
     * @param latitude - Latitude as a decimal, valid range -90 thru +90 (e.g. 41.85003)
     * @param longitude - Longitude as a decimal, valid range -180 thru +180 (e.g. -87.65005)
     * @param il - in Israel (true) or Diaspora (false)
     * @param tzid - Olson timezone ID, e.g. "America/Chicago"
     * @param [cityName] - optional descriptive city name
     * @param [countryCode] - ISO 3166 alpha-2 country code (e.g. "FR")
     * @param [geoid] - optional string or numeric geographic ID
     * @param [elevation] - in meters (default `0`)
     */
    constructor(latitude, longitude, il, tzid, cityName, countryCode, geoid, elevation) {
      const lat = typeof latitude === "number" ? latitude : Number.parseFloat(latitude);
      if (Number.isNaN(lat) || lat < -90 || lat > 90) {
        throw new RangeError(`Latitude ${latitude} out of range [-90,90]`);
      }
      const long = typeof longitude === "number" ? longitude : Number.parseFloat(longitude);
      if (Number.isNaN(long) || long < -180 || long > 180) {
        throw new RangeError(`Longitude ${longitude} out of range [-180,180]`);
      }
      if (!tzid) {
        throw new RangeError("Invalid timezone");
      }
      const elev = typeof elevation === "number" && elevation > 0 ? elevation : 0;
      if (cityName && typeof cityName !== "string") {
        cityName = String(cityName);
      }
      super(cityName || null, lat, long, elev, tzid);
      __publicField(this, "il");
      __publicField(this, "cc");
      __publicField(this, "geoid");
      /**
       * First-level administrative division (e.g. a US state or a French
       * region) as an abbreviation, such as `"CA"`. Not set by this package;
       * populated by callers that hydrate a `Location` from a geo database.
       */
      __publicField(this, "admin1");
      /**
       * Full name of the first-level administrative division, such as
       * `"California"`. Not set by this package.
       */
      __publicField(this, "stateName");
      /**
       * Which kind of lookup produced this location: `'zip'` for a US Zip Code
       * or `'geoname'` for a GeoNames city. Not set by this package.
       */
      __publicField(this, "geo");
      /** US Zip Code, such as `"02912"`. Not set by this package. */
      __publicField(this, "zip");
      /** Approximate population of the city. Not set by this package. */
      __publicField(this, "population");
      /** City name in plain ASCII, for sorting or URL generation. Not set by this package. */
      __publicField(this, "asciiname");
      this.il = Boolean(il) || countryCode === "IL";
      this.cc = countryCode;
      this.geoid = geoid;
    }
    /**
     * Returns `true` if this location is in Israel (uses the Israeli holiday
     * and Torah-reading schedule), `false` for the Diaspora.
     */
    getIsrael() {
      return this.il;
    }
    /**
     * Returns the full descriptive location name passed to the constructor,
     * or `null` if no name was provided.
     *
     * Note that the built-in classic cities are named by city alone, so
     * `getName()` and {@link getShortName} return the same string for them.
     * @example
     * const loc = new Location(41.85003, -87.65005, false,
     *   'America/Chicago', 'Chicago, Illinois, USA', 'US');
     * loc.getName(); // 'Chicago, Illinois, USA'
     * Location.lookup('San Francisco')?.getName(); // 'San Francisco'
     */
    getName() {
      return this.getLocationName();
    }
    /**
     * Returns the location name truncated at the first comma. Useful for
     * compact display where only the city name is desired.
     *
     * Special-cased so that US locations of the form `"Washington, DC ..."` or
     * `"Washington, D.C., ..."` keep the `DC` / `D.C.` suffix attached.
     * @example
     * const chi = new Location(41.85003, -87.65005, false,
     *   'America/Chicago', 'Chicago, Illinois, USA', 'US');
     * chi.getShortName(); // 'Chicago'
     * const dc = new Location(38.89511, -77.03637, false,
     *   'America/New_York', 'Washington, D.C., USA', 'US');
     * dc.getShortName(); // 'Washington, D.C.'
     */
    getShortName() {
      const name = this.getLocationName();
      if (!name)
        return name;
      const comma = name.indexOf(", ");
      if (comma === -1)
        return name;
      if (this.cc === "US" && name[comma + 2] === "D") {
        if (name[comma + 3] === "C") {
          return name.substring(0, comma + 4);
        }
        if (name[comma + 3] === "." && name[comma + 4] === "C") {
          return name.substring(0, comma + 6);
        }
      }
      return name.substring(0, comma);
    }
    /**
     * Returns the ISO 3166 alpha-2 country code (e.g. `"US"`, `"IL"`, `"FR"`)
     * passed to the constructor, or `undefined` if none was provided.
     */
    getCountryCode() {
      return this.cc;
    }
    /**
     * Returns the Olson timezone identifier (e.g. `"America/Chicago"`).
     * Alias for `getTimeZone()` from the parent `GeoLocation` class.
     */
    getTzid() {
      return this.getTimeZone();
    }
    /**
     * Returns a cached 24-hour `Intl.DateTimeFormat` (e.g. `07:41` or `20:03`)
     * configured for this location's timezone. Formatters are memoized by
     * timezone so repeated calls do not allocate.
     * @example
     * const loc = Location.lookup('Tel Aviv')!;
     * const fmt = loc.getTimeFormatter();
     * fmt.format(new Date()); // e.g. '18:42'
     */
    getTimeFormatter() {
      return getFormatter2(this.getTimeZone());
    }
    /**
     * Returns the optional geographic identifier passed to the constructor
     * (typically a GeoNames numeric ID or a US Zip Code string), or
     * `undefined` if none was provided.
     */
    getGeoId() {
      return this.geoid;
    }
    /**
     * Creates a location object from one of 65 "classic" Hebcal city names.
     * The following city names are supported:
     * 'Ashdod', 'Atlanta', 'Austin', 'Baghdad', 'Beer Sheva',
     * 'Berlin', 'Baltimore', 'Bogota', 'Boston', 'Budapest',
     * 'Buenos Aires', 'Buffalo', 'Chicago', 'Cincinnati', 'Cleveland',
     * 'Dallas', 'Denver', 'Detroit', 'Eilat', 'Gibraltar', 'Haifa',
     * 'Hawaii', 'Helsinki', 'Houston', 'Jerusalem', 'Johannesburg',
     * 'Kiev', 'La Paz', 'Livingston', 'Las Vegas', 'London', 'Los Angeles',
     * 'Marseilles', 'Miami', 'Minneapolis', 'Melbourne', 'Mexico City',
     * 'Montreal', 'Moscow', 'New York', 'Omaha', 'Ottawa', 'Panama City',
     * 'Paris', 'Pawtucket', 'Petach Tikvah', 'Philadelphia', 'Phoenix',
     * 'Pittsburgh', 'Providence', 'Portland', 'Saint Louis', 'Saint Petersburg',
     * 'San Diego', 'San Francisco', 'Sao Paulo', 'Seattle', 'Sydney',
     * 'Tel Aviv', 'Tiberias', 'Toronto', 'Vancouver', 'White Plains',
     * 'Washington DC', 'Worcester'
     *
     * Lookups are case-insensitive. Returns `undefined` if the name is not
     * recognized. The list can be extended with {@link Location.addLocation}.
     * @example
     * const loc = Location.lookup('San Francisco');
     * console.log(loc?.getTzid()); // 'America/Los_Angeles'
     * @param name case-insensitive classic city name
     */
    static lookup(name) {
      if (classicCities.size === 0) {
        initClassicCities();
      }
      return classicCities.get(name.toLowerCase());
    }
    /**
     * Returns a JSON-serialized representation of this Location.
     * Useful for debugging and structured logging.
     */
    toString() {
      return JSON.stringify(this);
    }
    /**
     * Converts a legacy Hebcal-style timezone (a numeric GMT offset plus a
     * coarse DST region) to a standard IANA/Olson timezone ID.
     *
     * This exists to migrate data from older Hebcal versions that stored
     * timezones as GMT offset + DST scheme rather than as a full tzid.
     * @example
     * Location.legacyTzToTzid(2, 'israel'); // 'Asia/Jerusalem'
     * Location.legacyTzToTzid(0, 'eu');     // 'Europe/London'
     * Location.legacyTzToTzid(0, 'none');   // 'UTC'
     * Location.legacyTzToTzid(-5, 'none');  // 'Etc/GMT-5'
     * @param tz integer, GMT offset in hours
     * @param dst 'none', 'eu', 'usa', or 'israel'
     */
    static legacyTzToTzid(tz, dst) {
      tz = +tz;
      if (dst === "none") {
        if (tz === 0) {
          return "UTC";
        }
        const plus = tz > 0 ? "+" : "";
        return `Etc/GMT${plus}${tz}`;
      }
      if (tz === 2 && dst === "israel") {
        return "Asia/Jerusalem";
      }
      if (dst === "eu") {
        switch (tz) {
          case -2:
            return "Atlantic/Cape_Verde";
          case -1:
            return "Atlantic/Azores";
          case 0:
            return "Europe/London";
          case 1:
            return "Europe/Paris";
          case 2:
            return "Europe/Athens";
        }
      }
      if (dst === "usa") {
        return ZIPCODES_TZ_MAP[String(tz * -1)];
      }
      return void 0;
    }
    /**
     * Converts timezone info from Zip-Codes.com to a standard Olson tzid.
     * @example
     * Location.getUsaTzid('AZ', 7, 'Y') // 'America/Denver'
     * @param state two-letter all-caps US state abbreviation like 'CA'
     * @param tz positive number, 5=America/New_York, 8=America/Los_Angeles
     * @param dst single char 'Y' or 'N'
     */
    static getUsaTzid(state, tz, dst) {
      tz = +tz;
      if (tz === 10 && state === "AK") {
        return "America/Adak";
      }
      if (tz === 7 && state === "AZ") {
        return dst === "Y" ? "America/Denver" : "America/Phoenix";
      }
      return ZIPCODES_TZ_MAP[tz];
    }
    /**
     * Registers a new named location with the built-in `Location.lookup()`
     * registry. Names are stored case-insensitively. Returns `false` if a
     * location with the same (lower-cased) name is already registered, and
     * `true` if successfully added.
     *
     * Use this to extend the built-in set of 65 classic Hebcal cities with
     * your own custom locations.
     * @example
     * const tlv = new Location(32.0853, 34.7818, true,
     *   'Asia/Jerusalem', 'My Office, Tel Aviv', 'IL');
     * Location.addLocation('My Office', tlv);   // true
     * Location.lookup('my office')?.getTzid();  // 'Asia/Jerusalem'
     * @param cityName name to register the location under (case insensitive)
     * @param location the `Location` instance to register
     */
    static addLocation(cityName, location) {
      const name = cityName.toLowerCase();
      if (classicCities.has(name)) {
        return false;
      }
      classicCities.set(name, location);
      return true;
    }
  };

  // node_modules/@hebcal/core/dist/esm/reformatTimeStr.js
  var hour12cc = /* @__PURE__ */ new Set([
    "US",
    "CA",
    "BR",
    "AU",
    "NZ",
    "DO",
    "PR",
    "GR",
    "IN",
    "KR",
    "NP",
    "ZA"
  ]);
  function reformatTimeStr(timeStr, suffix, options) {
    if (typeof timeStr !== "string")
      throw new TypeError(`Bad timeStr: ${timeStr}`);
    const cc = options?.location?.getCountryCode() || (options?.il ? "IL" : "US");
    const hour12 = options?.hour12;
    if (hour12 !== void 0 && !hour12) {
      return timeStr;
    }
    if (!hour12 && !hour12cc.has(cc)) {
      return timeStr;
    }
    const hm = timeStr.split(":");
    let hour = Number.parseInt(hm[0], 10);
    if (hour < 12 && suffix) {
      suffix = suffix.replace("p", "a").replace("P", "A");
      if (hour === 0) {
        hour = 12;
      }
    } else if (hour > 12) {
      hour = hour % 12;
    } else if (hour === 0) {
      hour = "00";
    }
    return `${hour}:${hm[1]}${suffix}`;
  }

  // node_modules/@hebcal/core/dist/esm/moladBase.js
  var JEWISH_EPOCH = -1373429;
  var CHALAKIM_PER_MINUTE = 18;
  var CHALAKIM_PER_HOUR = 1080;
  var CHALAKIM_PER_DAY = 25920;
  var CHALAKIM_PER_MONTH = 765433;
  var CHALAKIM_MOLAD_TOHU = 31524;
  function getJewishMonthOfYear(year, month) {
    const leap2 = isLeapYear(year);
    return (month + (leap2 ? 6 : 5)) % (leap2 ? 13 : 12) + 1;
  }
  function getChalakimSinceMoladTohu(year, month) {
    const monthOfYear = getJewishMonthOfYear(year, month);
    const monthsElapsed = 235 * Math.trunc((year - 1) / 19) + // Months in complete 19-year lunar (Metonic) cycles so far
    12 * ((year - 1) % 19) + // Regular months in this cycle
    Math.trunc((7 * ((year - 1) % 19) + 1) / 19) + // Leap months this cycle
    (monthOfYear - 1);
    return CHALAKIM_MOLAD_TOHU + CHALAKIM_PER_MONTH * monthsElapsed;
  }
  function moladToAbsDate(chalakim) {
    return Math.trunc(chalakim / CHALAKIM_PER_DAY) + JEWISH_EPOCH;
  }
  function calculateMolad(year, month) {
    const chalakim = getChalakimSinceMoladTohu(year, month);
    const absDate = moladToAbsDate(chalakim);
    let hd = new HDate(absDate);
    const conjunctionDay = Math.trunc(chalakim / CHALAKIM_PER_DAY);
    const conjunctionParts = Math.trunc(chalakim - conjunctionDay * CHALAKIM_PER_DAY);
    let adjustedChalakim = conjunctionParts;
    let hour = Math.trunc(adjustedChalakim / CHALAKIM_PER_HOUR);
    adjustedChalakim = adjustedChalakim - hour * CHALAKIM_PER_HOUR;
    const minutes = Math.trunc(adjustedChalakim / CHALAKIM_PER_MINUTE);
    if (hour >= 6) {
      hd = hd.next();
    }
    hour = (hour + 18) % 24;
    return {
      hdate: hd,
      hour,
      minutes,
      chalakim: adjustedChalakim - minutes * CHALAKIM_PER_MINUTE
    };
  }

  // node_modules/@hebcal/core/dist/esm/moladDate.js
  var DAY_MILLIS = 24 * 60 * 60 * 1e3;
  var EPOCH_RD = 719163;
  var JERUSALEM_LMT_OFFSET_MILLIS = Math.trunc(35.2354 * 4 * 60 * 1e3);
  var moladDateCache = new QuickLRU({
    maxSize: 120
  });
  function getMoladAsDate(molad) {
    const moladSeconds = molad.chalakim * 10 / 3;
    const millis = Math.trunc(1e3 * (moladSeconds - Math.trunc(moladSeconds)));
    const localMillis = (molad.hdate.abs() - EPOCH_RD) * DAY_MILLIS + ((molad.hour * 60 + molad.minutes) * 60 + Math.trunc(moladSeconds)) * 1e3 + millis;
    const epochMillis = localMillis - JERUSALEM_LMT_OFFSET_MILLIS;
    let zdt = moladDateCache.get(epochMillis);
    if (!zdt) {
      zdt = Temporal.Instant.fromEpochMilliseconds(epochMillis).toZonedDateTimeISO("UTC");
      moladDateCache.set(epochMillis, zdt);
    }
    return zdt;
  }

  // node_modules/@hebcal/core/dist/esm/string.js
  function smartApostrophe(str) {
    return str.replaceAll("'", "’");
  }
  function urlFriendly(str) {
    return str.toLowerCase().replaceAll("'", "").replaceAll(" ", "-");
  }

  // node_modules/@hebcal/core/dist/esm/molad.js
  var enDoW = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  var heDayNames = [
    "רִאשׁוֹן",
    "שֵׁנִי",
    "שְׁלִישִׁי",
    "רְבִיעִי",
    "חֲמִישִׁי",
    "שִׁישִּׁי",
    "שַׁבָּת"
  ];
  var frDoW = [
    "Dimanche",
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi"
  ];
  var night = "בַּלַּ֥יְלָה";
  function getDayNames(locale) {
    if (Locale.isHebrewLocale(locale)) {
      return heDayNames;
    }
    if (locale === "fr") {
      return frDoW;
    }
    return enDoW;
  }
  function getHebrewTimeOfDay(hour) {
    if (hour < 5)
      return night;
    if (hour < 12)
      return "בַּבֹּקֶר";
    if (hour < 17)
      return "בַּצׇּהֳרַיִים";
    if (hour < 21)
      return "בָּעֶרֶב";
    return night;
  }
  var Molad = class {
    /**
     * Calculates the molad for a given Hebrew year and month.
     * @param year Hebrew year
     * @param month 1=NISAN, 7=TISHREI (uses Nisan-based numbering)
     */
    constructor(year, month) {
      __publicField(this, "m");
      __publicField(this, "year");
      __publicField(this, "month");
      __publicField(this, "instant");
      this.m = calculateMolad(year, month);
      this.year = year;
      this.month = month;
    }
    /**
     * The exact Hebrew date of the molad, which often falls on the
     * 28th or 30th of the preceeding month, occasionally on the first of the
     * month, and in extremely rare circumstances the 27th of the month.
     * - Molad Shevat 5541 occured on 27 Tevet / 1781-01-24T19:57:20.170Z
     * - Molad Shevat 5788 will occur on 27 Tevet / 2028-01-26T19:07:03.504Z
     * - Molad Nissan 5866 will occur on 27 Adar II / 2106-04-03T21:08:46.837Z
     */
    getMoladDate() {
      return this.m.hdate;
    }
    /**
     * The year of the molad (as constructed)
     */
    getYear() {
      return this.year;
    }
    /**
     * The month (1=NISSAN, 7=TISHREI) as constructed
     */
    getMonth() {
      return this.month;
    }
    /**
     * Returns a transliterated string name of the molad's Hebrew month,
     * for example 'Elul' or 'Cheshvan'.
     */
    getMonthName() {
      return getMonthName(this.month, this.year);
    }
    /**
     * @returns Day of Week (0=Sunday, 6=Saturday)
     */
    getDow() {
      return this.m.hdate.getDay();
    }
    /**
     * @returns hour of day (0-23)
     */
    getHour() {
      return this.m.hour;
    }
    /**
     * @returns minutes past hour (0-59)
     */
    getMinutes() {
      return this.m.minutes;
    }
    /**
     * @returns parts of a minute (0-17)
     */
    getChalakim() {
      return this.m.chalakim;
    }
    /**
     * Returns the moment of the molad as a `Temporal.ZonedDateTime` in the `UTC` zone.
     *
     * The molad is computed in Jerusalem *standard* time and then converted, so the
     * returned instant is correct year-round; only the zone of the returned object
     * is `UTC`. This method subtracts 20.94 minutes (20 minutes and 56.496 seconds)
     * from the computed time — Har Habayis, at longitude 35.2354°, is 5.2354° away
     * from the multiple-of-15 timezone longitude — to get to standard time. Daylight
     * savings time is intentionally not applied; adjust when formatting for display.
     *
     * The returned value is cached after the first call.
     * @example
     * import {Molad, months} from '@hebcal/core';
     * const m = new Molad(5784, months.NISAN);
     * const zdt = m.getInstant();
     * console.log(zdt.toString()); // '2024-04-08T20:36:26.837+00:00[UTC]'
     * @return the `Temporal.ZonedDateTime` representing the moment of the molad
     */
    getInstant() {
      this.instant ?? (this.instant = getMoladAsDate(this.m));
      return this.instant;
    }
    /**
     * Returns the earliest time of _Kiddush Levana_ calculated as 3 days after the molad. This method returns the time
     * even if it is during the day when _Kiddush Levana_ can't be said. Callers of this method should consider
     * displaying the next _tzais_ if the zman is between _alos_ and _tzais_.
     *
     * @return the Temporal.ZonedDateTime representing the moment 3 days after the molad.
     */
    getTchilasZmanKidushLevana3Days() {
      const zdt = this.getInstant();
      return zdt.add({ hours: 72 });
    }
    /**
     * Returns the earliest time of Kiddush Levana calculated as 7 days after the molad as mentioned by the
     * [Mechaber](https://en.wikipedia.org/wiki/Yosef_Karo). See the
     * [Bach's](https://en.wikipedia.org/wiki/Yoel_Sirkis) opinion on this time. This method returns the time
     * even if it is during the day when _Kiddush Levana_ can't be said. Callers of this method should consider
     * displaying the next _tzais_ if the zman is between _alos_ and _tzais_.
     *
     * @return the Temporal.ZonedDateTime representing the moment 7 days after the molad.
     */
    getTchilasZmanKidushLevana7Days() {
      const zdt = this.getInstant();
      return zdt.add({ hours: 168 });
    }
    /**
     * Returns the latest time of Kiddush Levana according to the
     * [Maharil's](https://en.wikipedia.org/wiki/Yaakov_ben_Moshe_Levi_Moelin) opinion that it is calculated as
     * halfway between molad and molad. This adds half the 29 days, 12 hours and 793 chalakim time between molad and
     * molad (14 days, 18 hours, 22 minutes and 666 milliseconds) to the month's molad. This method returns the time
     * even if it is during the day when _Kiddush Levana_ can't be said. Callers of this method should consider
     * displaying _alos_ before this time if the zman is between _alos_ and _tzais_.
     *
     * @return the Temporal.ZonedDateTime representing the moment halfway between molad and molad.
     */
    getSofZmanKidushLevanaBetweenMoldos() {
      const zdt = this.getInstant();
      return zdt.add({
        hours: 24 * 14 + 18,
        minutes: 22,
        seconds: 1,
        milliseconds: 666
      });
    }
    /**
     * Returns the latest time of Kiddush Levana calculated as 15 days after the molad. This is the opinion brought down
     * in the Shulchan Aruch (Orach Chaim 426). It should be noted that some opinions hold that the
     * [Rema](https://en.wikipedia.org/wiki/Moses_Isserles) who brings down the opinion of the
     * [Maharil's](https://en.wikipedia.org/wiki/Yaakov_ben_Moshe_Levi_Moelin) of calculating
     * {@link Molad.getSofZmanKidushLevanaBetweenMoldos | half way between molad and molad} is of the opinion that Mechaber
     * agrees to his opinion. Also see the Aruch Hashulchan. For additional details on the subject, See Rabbi Dovid
     * Heber's very detailed writeup in Siman Daled (chapter 4) of
     * [Shaarei Zmanim](https://www.worldcat.org/oclc/461326125). This method returns the time even if it is during
     * the day when _Kiddush Levana_ can't be said. Callers of this method should consider displaying _alos_
     * before this time if the zman is between _alos_ and _tzais_.
     *
     * @return the Temporal.ZonedDateTime representing the moment 15 days after the molad.
     */
    getSofZmanKidushLevana15Days() {
      const zdt = this.getInstant();
      return zdt.add({ hours: 24 * 15 });
    }
    /**
     * Returns a human-readable, localized string announcing the molad —
     * suitable for use on Shabbat Mevarchim. The format includes the Hebrew
     * month name, day of week, hour : minute, and chalakim if non-zero.
     *
     * Time format honors `options.hour12` and `options.location` (12-hour vs.
     * 24-hour); see {@link reformatTimeStr}.
     * @example
     * import {Molad, months} from '@hebcal/core';
     * const m = new Molad(5784, months.NISAN);
     * m.render('en', {hour12: true});
     * // => 'Molad Nisan: Monday, 10:57pm and 7 chalakim'
     * m.render('en', {hour12: false});
     * // => 'Molad Nisan: Monday, 22:57 and 7 chalakim'
     * m.render('he');
     * // => 'מוֹלָד הָלְּבָנָה נִיסָן יִהְיֶה בַּיּוֹם שֵׁנִי בשָׁבוּעַ, …'
     * @param [locale] Optional locale name (defaults to empty locale)
     * @param options used for time formatting (12-hour vs 24-hour)
     */
    render(locale, options) {
      const monthName = Locale.gettext(this.getMonthName(), locale);
      const dayNames = getDayNames(locale);
      const dow = dayNames[this.getDow()];
      const minutes = this.getMinutes();
      const hour = this.getHour();
      const chalakim = this.getChalakim();
      const moladStr = Locale.gettext("Molad", locale);
      const minutesStr = Locale.lookupTranslation("min", locale) ?? "minutes";
      const chalakimStr = Locale.gettext("chalakim", locale);
      const and = Locale.gettext("and", locale);
      if (Locale.isHebrewLocale(locale)) {
        const ampm = getHebrewTimeOfDay(hour);
        let result2 = `${moladStr} ${monthName} יִהְיֶה בַּיּוֹם ${dow} בשָׁבוּעַ, בְּשָׁעָה ${hour} ${ampm}, ו-${minutes} ${minutesStr}`;
        if (chalakim !== 0) {
          result2 += ` ו-${chalakim} ${chalakimStr}`;
        }
        if (locale.toLocaleLowerCase() === "he-x-nonikud") {
          return Locale.hebrewStripNikkud(result2);
        }
        return result2;
      }
      const fmtTime2 = reformatTimeStr(`${hour}:${pad2(minutes)}`, "pm", options);
      const month = smartApostrophe(monthName);
      const result = `${moladStr} ${month}: ${dow}, ${fmtTime2}`;
      if (chalakim === 0) {
        return result;
      }
      return `${result} ${and} ${chalakim} ${chalakimStr}`;
    }
  };
  var MoladEvent = class extends Event {
    /**
     * @param date Hebrew date event occurs
     * @param hyear molad year
     * @param hmonth molad month
     * @param options
     */
    constructor(date, hyear, hmonth, options) {
      const m = new Molad(hyear, hmonth);
      const monthName = m.getMonthName();
      super(date, `Molad ${monthName} ${hyear}`, flags.MOLAD);
      __publicField(this, "molad");
      __publicField(this, "options");
      this.molad = m;
      this.options = options;
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      return this.molad.render(locale, this.options);
    }
  };

  // node_modules/@hebcal/core/dist/esm/zenith.js
  var GEOMETRIC_ZENITH = 90;
  var CIVIL_ZENITH = GEOMETRIC_ZENITH + 6;
  var ZENITH_1_POINT_583 = GEOMETRIC_ZENITH + 1 + 35 / 60;
  var DEG_6_POINT_45 = 6.45;
  var DEG_7_POINT_083 = 7 + 5 / 60;
  var DEG_8_POINT_5 = 8.5;
  var DEG_16_POINT_1 = 16.1;

  // node_modules/@hebcal/core/dist/esm/horizon.js
  var SOLAR_SEMIDIAMETER = 16 / 60;
  function horizonElevation(profile, azimuth) {
    if (typeof profile === "number") {
      if (!Number.isFinite(profile)) {
        throw new TypeError(`invalid horizon elevation: ${profile}`);
      }
      return profile;
    }
    if (typeof profile === "function") {
      return profile(azimuth);
    }
    const n = profile.length;
    if (n === 0) {
      throw new TypeError("horizon profile has no samples");
    }
    if (n === 1) {
      return profile[0].elevation;
    }
    const sorted = [...profile].sort((a, b) => a.azimuth - b.azimuth);
    let az = azimuth % 360;
    if (az < 0) {
      az += 360;
    }
    let loIdx = -1;
    for (let i = 0; i < n; i++) {
      if (sorted[i].azimuth <= az) {
        loIdx = i;
      } else {
        break;
      }
    }
    let lo;
    let hi;
    let loAz;
    let hiAz;
    if (loIdx === -1) {
      lo = sorted[n - 1];
      loAz = lo.azimuth - 360;
      hi = sorted[0];
      hiAz = hi.azimuth;
    } else if (loIdx === n - 1) {
      lo = sorted[n - 1];
      loAz = lo.azimuth;
      hi = sorted[0];
      hiAz = hi.azimuth + 360;
    } else {
      lo = sorted[loIdx];
      loAz = lo.azimuth;
      hi = sorted[loIdx + 1];
      hiAz = hi.azimuth;
    }
    const t = hiAz === loAz ? 0 : (az - loAz) / (hiAz - loAz);
    return lo.elevation + t * (hi.elevation - lo.elevation);
  }
  function refractionAtApparentAltitude(apparentAltitude) {
    const P = 1010;
    const T = 10;
    const a = apparentAltitude;
    if (a < 15) {
      return P / (T + 273) * (0.1594 + 0.0196 * a + 2e-5 * a * a) / (1 + 0.505 * a + 0.0845 * a * a);
    }
    return 1 / 60 * (P / 1010) * (283 / (273 + T)) / Math.tan((a + 7.31 / (a + 4.4)) * Math.PI / 180);
  }
  function upperLimbApparentAltitude(centerGeometricAltitude) {
    const base = centerGeometricAltitude + SOLAR_SEMIDIAMETER;
    let beta = base + refractionAtApparentAltitude(base);
    for (let i = 0; i < 4; i++) {
      beta = base + refractionAtApparentAltitude(beta);
    }
    return beta;
  }

  // node_modules/@hebcal/core/dist/esm/zmanim.js
  function millisToDate(millis) {
    const res = new Date(millis);
    res.setUTCMilliseconds(0);
    return res;
  }
  function temporalHourMillis(startOfDay, endOfDay) {
    return Math.floor((endOfDay - startOfDay) / 12);
  }
  function addTemporalHours(startOfDay, temporalHour, hours) {
    return new Date(startOfDay.getTime() + Math.floor(hours * temporalHour));
  }
  var Zmanim = class _Zmanim {
    /**
     * Initialize a Zmanim instance.
     * @param gloc GeoLocation including latitude, longitude, and timezone
     * @param date Regular or Hebrew Date. If `date` is a regular `Date`,
     *    hours, minutes, seconds and milliseconds are ignored.
     * @param useElevation use elevation for calculations (default `false`).
     *    If `true`, use elevation to affect the calculation of all sunrise/sunset based
     *    zmanim. Note: there are some zmanim such as degree-based zmanim that are driven
     *    by the amount of light in the sky and are not impacted by elevation.
     *    These zmanim intentionally do not support elevation adjustment.
     */
    constructor(gloc, date, useElevation) {
      __publicField(this, "hdate");
      __publicField(this, "plainDate");
      __publicField(this, "gloc");
      __publicField(this, "noaa");
      __publicField(this, "useElevation");
      this.hdate = new HDate(date);
      const dt = isDate(date) ? date : this.hdate.greg();
      this.plainDate = new Temporal.PlainDate(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
      this.gloc = gloc;
      this.noaa = new NOAACalculator(gloc, this.plainDate);
      this.useElevation = Boolean(useElevation);
    }
    /**
     * Returns `true` if this instance uses the location's elevation when
     * calculating sunrise/sunset-based zmanim.
     */
    getUseElevation() {
      return this.useElevation;
    }
    /**
     * Enables or disables elevation adjustment for sunrise/sunset-based zmanim.
     *
     * Degree-based zmanim (such as {@link alotHaShachar} or {@link tzeit})
     * estimate the amount of light in the sky and are never affected by this
     * setting.
     * @param useElevation `true` to include the location's elevation
     */
    setUseElevation(useElevation) {
      this.useElevation = useElevation;
    }
    /**
     * Convenience function to get the time when sun is above or below the horizon
     * for a certain angle (in degrees).
     * This function does not support elevation adjustment.
     * @param angle degrees of solar depression below the horizon; for example
     *  `8.5` means the center of the sun is 8.5° below the horizon
     * @param rising `true` for the morning (before sunrise), `false` for the
     *  evening (after sunset)
     */
    timeAtAngle(angle, rising) {
      const offsetZenith = GEOMETRIC_ZENITH + angle;
      return millisToDate(rising ? this.sunriseMillis(offsetZenith, true) : this.sunsetMillis(offsetZenith, true));
    }
    /**
     * Sunrise for a given zenith as epoch milliseconds, mirroring what
     * `NOAACalculator.getSunrise()` / `getSeaLevelSunrise()` /
     * `getSunriseOffsetByDegrees()` compute, minus the `ZonedDateTime`.
     *
     * Note that noaa's degree-based accessors pass `adjustForElevation = true`
     * as well; the adjustment is a no-op unless the zenith is exactly
     * {@link GEOMETRIC_ZENITH}, which is why degree-based zmanim are unaffected
     * by elevation.
     */
    sunriseMillis(zenith, useElevation) {
      const utc = useElevation ? this.noaa.getUTCSunrise0(zenith) : this.noaa.getUTCSeaLevelSunrise(zenith);
      return this.noaa.getEpochMillisFromTime(utc, true);
    }
    /**
     * Sunset counterpart of {@link sunriseMillis}.
     */
    sunsetMillis(zenith, useElevation) {
      const utc = useElevation ? this.noaa.getUTCSunset0(zenith) : this.noaa.getUTCSeaLevelSunset(zenith);
      return this.noaa.getEpochMillisFromTime(utc, false);
    }
    /**
     * Upper edge of the Sun appears over the eastern horizon in the morning (0.833° above horizon)
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    sunrise() {
      return millisToDate(this.sunriseMillis(GEOMETRIC_ZENITH, this.useElevation));
    }
    /**
     * Upper edge of the Sun appears over the eastern horizon in the morning (0.833° above horizon).
     * This function does not support elevation adjustment.
     */
    seaLevelSunrise() {
      return millisToDate(this.sunriseMillis(GEOMETRIC_ZENITH, false));
    }
    /**
     * When the upper edge of the Sun disappears below the horizon (0.833° below horizon).
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    sunset() {
      return millisToDate(this.sunsetMillis(GEOMETRIC_ZENITH, this.useElevation));
    }
    /**
     * When the upper edge of the Sun disappears below the horizon (0.833° below horizon).
     * This function does not support elevation adjustment.
     */
    seaLevelSunset() {
      return millisToDate(this.sunsetMillis(GEOMETRIC_ZENITH, false));
    }
    /**
     * Civil dawn; Sun is 6° below the horizon in the morning.
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     */
    dawn() {
      return millisToDate(this.sunriseMillis(CIVIL_ZENITH, true));
    }
    /**
     * Civil dusk; Sun is 6° below the horizon in the evening.
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     */
    dusk() {
      return millisToDate(this.sunsetMillis(CIVIL_ZENITH, true));
    }
    /**
     * Returns sunset for the previous day.
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    gregEve() {
      const prev0 = this.plainDate.subtract({ days: 1 });
      const prev = new Date(prev0.year, prev0.month - 1, prev0.day);
      const zman = new _Zmanim(this.gloc, prev, this.useElevation);
      return zman.sunset();
    }
    /**
     * Length in milliseconds of one halachic hour of the night, calculated as
     * one twelfth of the time between the previous day's sunset and this
     * day's sunrise. Used internally by {@link chatzotNight}.
     */
    nightHour() {
      return (this.sunrise().getTime() - this.gregEve().getTime()) / 12;
    }
    /**
     * Midday – Chatzot; Sunrise plus 6 halachic hours.
     *
     * Unlike most sunrise/sunset-based zmanim, this is always computed from
     * sea-level sunrise and sunset, so it is not affected by the
     * `useElevation` setting.
     */
    chatzot() {
      return millisToDate(this.chatzotMillis());
    }
    /**
     * {@link chatzot} as epoch milliseconds, before the seconds are cut.
     */
    chatzotMillis() {
      const startOfDay = this.sunriseMillis(GEOMETRIC_ZENITH, false);
      const endOfDay = this.sunsetMillis(GEOMETRIC_ZENITH, false);
      return startOfDay + temporalHourMillis(startOfDay, endOfDay) * 6;
    }
    /**
     * Midnight – Chatzot; Sunset plus 6 halachic hours.
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    chatzotNight() {
      return new Date(this.sunrise().getTime() - this.nightHour() * 6);
    }
    /**
     * Dawn – Alot haShachar; Sun is 16.1° below the horizon in the morning.
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     */
    alotHaShachar() {
      return this.timeAtAngle(DEG_16_POINT_1, true);
    }
    /**
     * Dawn – Alot haShachar; calculated as 72 minutes before sunrise or
     * sea level sunrise.
     */
    alotHaShachar72() {
      return this.sunriseOffset(-72, false, false);
    }
    /**
     * Same as {@link alotHaShachar72}, but returns a `Temporal.ZonedDateTime`
     * with seconds precision (instead of a `Date` rounded to the minute), or
     * `null` if sunrise cannot be calculated for this date and location.
     */
    alotHaShachar72zdt() {
      const zdt = this.useElevation ? this.noaa.getSunrise() : this.noaa.getSeaLevelSunrise();
      if (!zdt) {
        return null;
      }
      return zdt.subtract({ minutes: 72 });
    }
    /**
     * Earliest talis & tefillin – Misheyakir; Sun is 11.5° below the horizon in the morning.
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     */
    misheyakir() {
      return this.timeAtAngle(11.5, true);
    }
    /**
     * Earliest talis & tefillin – Misheyakir Machmir; Sun is 10.2° below the horizon in the morning.
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     */
    misheyakirMachmir() {
      return this.timeAtAngle(10.2, true);
    }
    getShaahZmanisBasedZmanMillis(startOfDay, endOfDay, hours) {
      const offset = Math.trunc(temporalHourMillis(startOfDay, endOfDay) * hours);
      return startOfDay + offset;
    }
    /**
     * Utility method for using elevation-aware sunrise/sunset
     * @param hours number of _shaos zmaniyos_ (solar hours) after sunrise
     */
    getShaahZmanisBasedZman(hours) {
      const startOfDay = this.sunriseMillis(GEOMETRIC_ZENITH, this.useElevation);
      const endOfDay = this.sunsetMillis(GEOMETRIC_ZENITH, this.useElevation);
      return millisToDate(this.getShaahZmanisBasedZmanMillis(startOfDay, endOfDay, hours));
    }
    /**
     * Latest Shema (Gra); Sunrise plus 3 halachic hours, according to the Gra.
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    sofZmanShma() {
      return this.getShaahZmanisBasedZman(3);
    }
    /**
     * Latest Shacharit (Gra); Sunrise plus 4 halachic hours, according to the Gra.
     *
     * This method returns the latest *zman tfila* (time to recite the morning prayers)
     * that is 4 *shaos zmaniyos* (solar hours) after sunrise or sea level sunrise
     * (depending on the `useElevation` setting), according
     * to the [GRA](https://en.wikipedia.org/wiki/Vilna_Gaon).
     *
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    sofZmanTfilla() {
      return this.getShaahZmanisBasedZman(4);
    }
    /**
     * This method returns the latest time for burning _chametz_ on _Erev Pesach_ according to the opinion
     * of the [GRA](https://en.wikipedia.org/wiki/Vilna_Gaon). This time is 5 halachic hours into the day, based on
     * the opinion of the GRA that the day is calculated from sunrise to sunset.
     *
     * If elevation is enabled, this function will include elevation in the calculation.
     * @return the `Date` of the latest time for burning _chametz_ on _Erev Pesach_. If the calculation can't be
     *         computed, such as in the Arctic Circle where there is at least one day a year where the sun does not
     *         rise and one where it does not set, an `Invalid Date` will be returned.
     */
    sofZmanBiurChametzGRA() {
      return this.getShaahZmanisBasedZman(5);
    }
    /**
     * Returns a 2-element array with alot (a `Date`, 72 minutes before sunrise)
     * and the length in milliseconds of one halachic hour of the resulting day.
     * Used internally by the Magen Avraham zmanim.
     * @param forceSeaLevel ignore the `useElevation` setting and use sea-level
     *  sunrise and sunset
     */
    getTemporalHour72(forceSeaLevel) {
      const alot72 = this.sunriseOffset(-72, false, forceSeaLevel);
      const tzeit72 = this.sunsetOffset(72, false, forceSeaLevel);
      const temporalHour = (tzeit72.getTime() - alot72.getTime()) / 12;
      return [alot72, temporalHour];
    }
    /**
     * Returns a 2-element array with alot (a `Date`, when the sun is `angle`
     * degrees below the horizon in the morning) and the length in milliseconds
     * of one halachic hour of the resulting day. Used internally by the
     * degree-based Magen Avraham zmanim.
     * @param angle degrees of solar depression below the horizon
     */
    getTemporalHourByDeg(angle) {
      const alot = this.timeAtAngle(angle, true);
      const tzeit = this.timeAtAngle(angle, false);
      const temporalHour = (tzeit.getTime() - alot.getTime()) / 12;
      return [alot, temporalHour];
    }
    /**
     * Latest Shema (MGA); Sunrise plus 3 halachic hours, according to Magen Avraham.
     * Based on the opinion of the MGA that the day is calculated from
     * dawn being fixed 72 minutes before sea-level sunrise, and nightfall is fixed
     * 72 minutes after sea-level sunset.
     */
    sofZmanShmaMGA() {
      const [alot72, temporalHour] = this.getTemporalHour72(true);
      return addTemporalHours(alot72, temporalHour, 3);
    }
    /**
     * Latest Shema (MGA); Sunrise plus 3 halachic hours, according to Magen Avraham.
     * Based on the opinion of the MGA that the day is calculated from
     * dawn to nightfall with both being 16.1° below the horizon.
     */
    sofZmanShmaMGA16Point1() {
      const [alot, temporalHour] = this.getTemporalHourByDeg(DEG_16_POINT_1);
      return addTemporalHours(alot, temporalHour, 3);
    }
    /**
     * Latest Shema (MGA); Sunrise plus 3 halachic hours, according to Magen Avraham.
     * Based on the opinion of the MGA that the day is calculated from
     * dawn to nightfall with both being 19.8° below the horizon.
     *
     * This calculation is based on the position of the sun 90 minutes after sunset in Jerusalem
     * around the equinox / equilux which calculates to 19.8° below geometric zenith.
     * https://kosherjava.com/2022/01/12/equinox-vs-equilux-zmanim-calculations/
     */
    sofZmanShmaMGA19Point8() {
      const [alot, temporalHour] = this.getTemporalHourByDeg(19.8);
      return addTemporalHours(alot, temporalHour, 3);
    }
    /**
     * Latest Shacharit (MGA); Sunrise plus 4 halachic hours, according to Magen Avraham
     */
    sofZmanTfillaMGA() {
      const [alot72, temporalHour] = this.getTemporalHour72(true);
      return addTemporalHours(alot72, temporalHour, 4);
    }
    /**
     * Latest Shacharit (MGA); Sunrise plus 4 halachic hours, according to Magen Avraham.
     * Based on the opinion of the MGA that the day is calculated from
     * dawn to nightfall with both being 16.1° below the horizon.
     */
    sofZmanTfillaMGA16Point1() {
      const [alot, temporalHour] = this.getTemporalHourByDeg(DEG_16_POINT_1);
      return addTemporalHours(alot, temporalHour, 4);
    }
    /**
     * Latest Shacharit (MGA); Sunrise plus 4 halachic hours, according to Magen Avraham.
     * Based on the opinion of the MGA that the day is calculated from
     * dawn to nightfall with both being 19.8° below the horizon.
     *
     * This calculation is based on the position of the sun 90 minutes after sunset in Jerusalem
     * around the equinox / equilux which calculates to 19.8° below geometric zenith.
     * https://kosherjava.com/2022/01/12/equinox-vs-equilux-zmanim-calculations/
     */
    sofZmanTfillaMGA19Point8() {
      const [alot, temporalHour] = this.getTemporalHourByDeg(19.8);
      return addTemporalHours(alot, temporalHour, 4);
    }
    /**
     * Earliest Mincha – Mincha Gedola (GRA); Sunrise plus 6.5 halachic hours.
     * If elevation is enabled, this function will include elevation in the calculation.
     *
     * This method returns *mincha gedola*, the earliest time one can pray mincha,
     * that is 6.5 shaos zmaniyos (solar hours) after sunrise or sea level sunrise
     * (depending on the `useElevation` setting), according
     * to the [GRA](https://en.wikipedia.org/wiki/Vilna_Gaon).
     *
     * The Ramba"m is of the opinion that it is better to delay *mincha* until
     * *mincha ketana* while the Ra"sh, Tur, GRA and others are of the
     * opinion that *mincha* can be prayed *lechatchila* starting at *mincha gedola*.
     */
    minchaGedola() {
      return this.getShaahZmanisBasedZman(6.5);
    }
    /**
     * Earliest Mincha – Mincha Gedola (MGA); Sunrise plus 6.5 halachic hours.
     * If elevation is enabled, this function will include elevation in the calculation.
     *
     * This method returns the time of *mincha gedola* according to the Magen Avraham
     * with the day starting 72 minutes before sunrise and ending 72 minutes after sunset.
     * This is the earliest time to pray *mincha*.
     */
    minchaGedolaMGA() {
      const [alot72, temporalHour] = this.getTemporalHour72(false);
      return addTemporalHours(alot72, temporalHour, 6.5);
    }
    /**
     * Preferable earliest time to recite Minchah – Mincha Ketana; Sunrise plus 9.5 halachic hours.
     * If elevation is enabled, this function will include elevation in the calculation.
     *
     * This method returns *mincha ketana*, the preferred earliest time to pray *mincha* in the
     * opinion of the [Rambam](https://en.wikipedia.org/wiki/Maimonides) and others,
     * that is 9.5 *shaos zmaniyos* (solar hours) after sunrise or sea level sunrise
     * (depending on the `useElevation` setting), according
     * to the [GRA](https://en.wikipedia.org/wiki/Vilna_Gaon).
     */
    minchaKetana() {
      return this.getShaahZmanisBasedZman(9.5);
    }
    /**
     * This method returns the time of *mincha ketana* according to the Magen Avraham
     * with the day starting 72 minutes before sunrise and ending 72 minutes after sunset.
     * This is the preferred earliest time to pray *mincha* according to the opinion of
     * the [Rambam](https://en.wikipedia.org/wiki/Maimonides) and others.
     *
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    minchaKetanaMGA() {
      const [alot72, temporalHour] = this.getTemporalHour72(false);
      return addTemporalHours(alot72, temporalHour, 9.5);
    }
    /**
     * Plag haMincha; Sunrise plus 10.75 halachic hours.
     * If elevation is enabled, this function will include elevation in the calculation.
     */
    plagHaMincha() {
      return this.getShaahZmanisBasedZman(10.75);
    }
    /**
     * Nightfall – Tzeit HaKochavim; the sun is `angle` degrees below the
     * horizon in the evening.
     *
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     * @param [angle=8.5] optional time for solar depression.
     *   Default is 8.5 degrees for 3 small stars, use 7.083 degrees for 3 medium-sized stars.
     */
    tzeit(angle = DEG_8_POINT_5) {
      return this.timeAtAngle(angle, false);
    }
    /**
     * Nightfall – Tzeit HaKochavim; calculated as 72 minutes after sunset
     * (or sea-level sunset, depending on the `useElevation` setting).
     *
     * Returns a `Temporal.ZonedDateTime` with seconds precision, or `null` if
     * sunset cannot be calculated for this date and location.
     */
    tzeit72() {
      const zdt = this.useElevation ? this.noaa.getSunset() : this.noaa.getSeaLevelSunset();
      if (!zdt) {
        return null;
      }
      return zdt.add({ minutes: 72 });
    }
    /**
     * Alias for sunrise
     */
    neitzHaChama() {
      return this.sunrise();
    }
    /**
     * Alias for sunset
     */
    shkiah() {
      return this.sunset();
    }
    /**
     * Visible sunrise — _netz ha-nireh_ (הנץ הנראה): the moment the sun's upper
     * limb, bent up by atmospheric refraction, first clears the real terrain
     * skyline to the east, rather than the flat sea-level horizon {@link sunrise}
     * uses. In mountainous locations (most of Israel) this is noticeably later
     * than {@link sunrise}; many printed Israeli calendars list it alongside the
     * standard time.
     *
     * The caller supplies a {@link HorizonProfile} — the apparent altitude of the
     * skyline as a function of azimuth (a constant, a list of
     * azimuth/elevation samples, or a function). Building such a profile from
     * terrain / digital-elevation-model data is outside this library.
     *
     * The method follows Keller & Hall, _Computers & Geosciences_ 26 (2000), and
     * the Chai Tables (chaitables.com): refraction is Sinclair below 15° and
     * Bennett at or above 15° at standard atmosphere (1010 hPa, 10 °C), applied
     * to the sun's upper limb. No cushion or safety margin is added.
     *
     * The `useElevation` setting is intentionally ignored: the profile is
     * measured from the observer's own eye position (already accounting for the
     * observer's height, terrestrial refraction and Earth's curvature — a sea
     * horizon seen from a height is a negative angle), so applying the library's
     * sea-level-vs-elevation adjustment on top would double-count.
     * @example
     * import {GeoLocation, Zmanim} from '@hebcal/core';
     * const gloc = new GeoLocation('Jerusalem', 31.78, 35.22, 0, 'Asia/Jerusalem');
     * const zmanim = new Zmanim(gloc, new Date(2026, 9, 29), false);
     * const tzid = 'Asia/Jerusalem';
     * // A constant: the skyline is 3° above level in every direction
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.visibleSunrise(3));
     * // '2026-10-29T06:09:07+02:00'
     * // Samples: a 5° ridge to the east (azimuth 90), flat elsewhere; values
     * // between samples are interpolated, and the list wraps around at 360°
     * const ridge = [
     *   {azimuth: 60, elevation: 0},
     *   {azimuth: 80, elevation: 5},
     *   {azimuth: 100, elevation: 5},
     *   {azimuth: 120, elevation: 0},
     * ];
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.visibleSunrise(ridge));
     * // '2026-10-29T06:09:43+02:00'
     * // A function of azimuth (degrees clockwise from true north)
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.visibleSunrise((az) => (az > 70 && az < 110 ? 5 : 0)));
     * // '2026-10-29T06:19:24+02:00'
     * // A flat profile of 0 reproduces sunrise() to within a second
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.visibleSunrise(0));
     * // '2026-10-29T05:52:46+02:00'
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.sunrise());
     * // '2026-10-29T05:52:46+02:00'
     * @param horizon the terrain horizon profile
     * @return the `Date` (to the second) when the sun first becomes visible, or
     *         an `Invalid Date` when there is no such crossing that day (polar
     *         night/day, or the sun never clears the profile).
     */
    visibleSunrise(horizon) {
      return this.visibleSunMillis(horizon, true);
    }
    /**
     * Visible sunset — _shkiah nireit_ (שקיעה נראית): the symmetric evening
     * counterpart of {@link visibleSunrise}, the last moment the sun's upper
     * limb is visible above the real terrain skyline to the west before it
     * disappears behind the ridge line.
     *
     * See {@link visibleSunrise} for the horizon-profile argument, the
     * refraction model, the upper-limb convention, that no cushion is added, and
     * why `useElevation` is ignored.
     * @example
     * import {GeoLocation, Zmanim} from '@hebcal/core';
     * // 300 m up on the Carmel: the sea horizon to the west sits about half a
     * // degree *below* level, so the visible sunset is later than sunset()
     * const tzid = 'Asia/Jerusalem';
     * const gloc = new GeoLocation('Haifa', 32.8, 34.98, 300, tzid);
     * const zmanim = new Zmanim(gloc, new Date(2026, 9, 29), false);
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.sunset());
     * // '2026-10-29T16:52:01+02:00'
     * Zmanim.formatISOWithTimeZone(tzid, zmanim.visibleSunset((az) => (az > 240 && az < 300 ? -0.5 : 0)));
     * // '2026-10-29T16:55:07+02:00'
     * @param horizon the terrain horizon profile
     * @return the `Date` (to the second) when the sun was last visible, or an
     *         `Invalid Date` when there is no such crossing that day.
     */
    visibleSunset(horizon) {
      return this.visibleSunMillis(horizon, false);
    }
    /**
     * Alias for {@link visibleSunrise}
     * @param horizon the terrain horizon profile
     */
    neitzHaNireh(horizon) {
      return this.visibleSunrise(horizon);
    }
    /**
     * Alias for {@link visibleSunset}
     * @param horizon the terrain horizon profile
     */
    shkiahNireit(horizon) {
      return this.visibleSunset(horizon);
    }
    /**
     * Shared search driving {@link visibleSunrise} / {@link visibleSunset}.
     *
     * Scans the sun's geometric centre altitude `a` upward from −2.5° to +10° in
     * 0.05° steps. At each step it maps `a` to a time (via the sea-level
     * sunrise/sunset for the zenith `90 − a`) and that time to the sun's azimuth,
     * then compares the upper limb's apparent altitude against the horizon
     * profile at that azimuth. The sun is visible once that difference `g` is
     * `≥ 0`; the first upward crossing is bisected to 0.0005° and its time
     * returned. For sunrise this is the first moment seen; for sunset (same
     * upward scan, afternoon times) it is the last moment seen.
     * @param horizon the terrain horizon profile
     * @param rising `true` for the morning, `false` for the evening
     */
    visibleSunMillis(horizon, rising) {
      const lat = this.gloc.getLatitude();
      const lon = this.gloc.getLongitude();
      const timeAt = (a) => {
        let zenith = 90 - a;
        if (zenith === 90) {
          zenith = 90 + 1e-9;
        }
        const utc = rising ? this.noaa.getUTCSeaLevelSunrise(zenith) : this.noaa.getUTCSeaLevelSunset(zenith);
        return this.noaa.getEpochMillisFromTime(utc, rising);
      };
      const azimuthAt = (t) => {
        const zdt = Temporal.Instant.fromEpochMilliseconds(t).toZonedDateTimeISO("UTC");
        let az = NOAACalculator.getSolarAzimuth(zdt, lat, lon);
        az = (az % 180 + 180) % 180;
        if (!rising) {
          az += 180;
        }
        return az;
      };
      const g = (a) => upperLimbApparentAltitude(a) - horizonElevation(horizon, azimuthAt(timeAt(a)));
      const aLo = -2.5;
      const aHi = 10;
      const step = 0.05;
      const tol = 5e-4;
      const tLo = timeAt(aLo);
      if (Number.isNaN(tLo)) {
        return millisToDate(Number.NaN);
      }
      if (g(aLo) >= 0) {
        return millisToDate(tLo);
      }
      let prevA = aLo;
      for (let a = aLo + step; a <= aHi + 1e-9; a += step) {
        if (Number.isNaN(timeAt(a))) {
          return millisToDate(Number.NaN);
        }
        if (g(a) >= 0) {
          let lo = prevA;
          let hi = a;
          while (hi - lo > tol) {
            const mid = (lo + hi) / 2;
            if (g(mid) >= 0) {
              hi = mid;
            } else {
              lo = mid;
            }
          }
          return millisToDate(timeAt(hi));
        }
        prevA = a;
      }
      return millisToDate(Number.NaN);
    }
    /**
     * Rabbeinu Tam holds that bein hashmashos is a specific time
     * between sunset and tzeis hakochavim.
     * One opinion on how to calculate this time is that
     * it is 13.5 minutes before tzies 7.083.
     * Because degree-based functions estimate the amount of light in the sky,
     * the result is not impacted by elevation.
     */
    beinHaShmashos() {
      const tzeit = this.tzeit(DEG_7_POINT_083);
      const millis = tzeit.getTime();
      if (Number.isNaN(millis)) {
        return tzeit;
      }
      return new Date(millis - 13.5 * 60 * 1e3);
    }
    /**
     * Used by Molad based _zmanim_ to determine if _zmanim_ occur during the current day.
     * @return previous midnight
     */
    getMidnightLastNight() {
      return this.plainDate.toZonedDateTime({
        timeZone: this.gloc.getTimeZone()
      });
    }
    /**
     * Used by Molad based _zmanim_ to determine if _zmanim_ occur during the current day.
     * @return following midnight
     */
    getMidnightTonight() {
      return this.plainDate.add({ days: 1 }).toZonedDateTime({
        timeZone: this.gloc.getTimeZone()
      });
    }
    /**
     * Returns the Date of the _molad_ based time if it occurs on the current date. Since _Kiddush Levana_
     * can only be said during the day, there are parameters to limit it to between _alos_ and _tzais_. If
     * the time occurs between _alos_ and _tzais_, _tzais_ will be returned.
     *
     * @param moladBasedTime
     *            the _molad_ based time such as _molad_, _tchilas_ and _sof zman Kiddush Levana_
     * @param alos
     *            optional start of day to limit _molad_ times to the end of the night before or beginning of the next night.
     *            Ignored if either _alos_ or _tzais_ are null.
     * @param tzais
     *            optional end of day to limit _molad_ times to the end of the night before or beginning of the next night.
     *            Ignored if either _tzais_ or _alos_ are null
     * @param techila
     *            is it the start of _Kiddush Levana_ time or the end? If it is start roll it to the next _tzais_,
     *            and if it is the end, return the end of the previous night (_alos_ passed in). Ignored if either
     *            _alos_ or _tzais_ are null.
     * @return the _molad_ based time. If the _zman_ does not occur during the current date, `null` will be
     *         returned.
     */
    getMoladBasedTime(moladBasedTime, alos, tzais, techila) {
      const lastMidnight = this.getMidnightLastNight();
      const midnightTonight = this.getMidnightTonight();
      if (Temporal.ZonedDateTime.compare(moladBasedTime, lastMidnight) < 0 || Temporal.ZonedDateTime.compare(moladBasedTime, midnightTonight) > 0) {
        return null;
      }
      if (alos === null || tzais === null) {
        return moladBasedTime.withTimeZone(this.gloc.getTimeZone());
      }
      if (Temporal.ZonedDateTime.compare(moladBasedTime, alos) > 0 && Temporal.ZonedDateTime.compare(moladBasedTime, tzais) < 0) {
        return techila ? tzais : alos;
      }
      return moladBasedTime.withTimeZone(this.gloc.getTimeZone());
    }
    /**
     * Returns the latest time of Kiddush Levana according to the
     * [Maharil's](https://en.wikipedia.org/wiki/Yaakov_ben_Moshe_Levi_Moelin) opinion that it is calculated as
     * halfway between _molad_ and _molad_. This adds half the 29 days, 12 hours and 793 chalakim time between
     * _molad_ and _molad_ (14 days, 18 hours, 22 minutes and 666 milliseconds) to the month's _molad_.
     *
     * The _sof zman Kiddush Levana_ will be returned even if it occurs during the day, unless both `alos` and
     * `tzais` are supplied.
     *
     * @param alos
     *            the beginning of the Jewish day. If _Kidush Levana_ occurs during the day (starting at _alos_ and
     *            ending at _tzais_), the time returned will be alos. If either the _alos_ or _tzais_ parameters
     *            are null, no daytime adjustment will be made.
     * @param tzais
     *            the end of the Jewish day. If Kidush Levana occurs during the day (starting at alos and ending at
     *            tzais), the time returned will be alos. If either the alos or tzais parameters are null, no daytime
     *            adjustment will be made.
     * @return the `Temporal.ZonedDateTime` representing the moment halfway between molad and molad. If the time
     *         occurs between _alos_ and _tzais_, _alos_ will be returned. If the _zman_ will not occur on this
     *         day, `null` will be returned.
     */
    getSofZmanKidushLevanaBetweenMoldos(alos = null, tzais = null) {
      const hd = this.hdate;
      if (hd.getDate() < 11 || hd.getDate() > 16) {
        return null;
      }
      const molad = new Molad(hd.getFullYear(), hd.getMonth());
      return this.getMoladBasedTime(molad.getSofZmanKidushLevanaBetweenMoldos(), alos, tzais, false);
    }
    /**
     * Returns the latest time of _Kiddush Levana_ calculated as 15 days after the molad. This is the opinion of
     * the Shulchan Aruch (Orach Chaim 426). It should be noted that some opinions hold that the
     * [Rema](https://en.wikipedia.org/wiki/Moses_Isserles), who brings down the opinion of the
     * [Maharil](https://en.wikipedia.org/wiki/Yaakov_ben_Moshe_Levi_Moelin) of calculating
     * {@link getSofZmanKidushLevanaBetweenMoldos half way between _molad_ and _molad_}, is of
     * the opinion that the Mechaber agrees to his opinion. Also see the Aruch Hashulchan. For additional details on
     * the subject, see Rabbi Dovid Heber's very detailed write-up in Siman Daled (chapter 4) of
     * [Shaarei Zmanim](https://hebrewbooks.org/53000).
     *
     * The _sof zman Kiddush Levana_ will be returned even if it occurs during the day, unless both `alos` and
     * `tzais` are supplied.
     *
     * @param alos
     *            the beginning of the Jewish day. If either the _alos_ or _tzais_ parameters are null, no daytime
     *            adjustment will be made.
     * @param tzais
     *            the end of the Jewish day. If either the _alos_ or _tzais_ parameters are null, no daytime
     *            adjustment will be made.
     * @return the `Temporal.ZonedDateTime` representing the moment 15 days after the _molad_. If the time occurs
     *         between _alos_ and _tzais_, _alos_ will be returned. If the _zman_ will not occur on this day,
     *         `null` will be returned.
     */
    getSofZmanKidushLevana15Days(alos = null, tzais = null) {
      const hd = this.hdate;
      if (hd.getDate() < 11 || hd.getDate() > 17) {
        return null;
      }
      const molad = new Molad(hd.getFullYear(), hd.getMonth());
      return this.getMoladBasedTime(molad.getSofZmanKidushLevana15Days(), alos, tzais, false);
    }
    /**
     * Returns the earliest time of _Kiddush Levana_ according to
     * [Rabbeinu Yonah](https://en.wikipedia.org/wiki/Yonah_Gerondi)'s opinion that it can be said 3 days after the _molad_.
     * If the time of _tchilas zman Kiddush Levana_ occurs during the day (between _alos_ and _tzais_ passed to
     * this method) it will return the following _tzais_. If null is passed for either _alos_ or _tzais_, the actual
     * _tchilas zman Kiddush Levana_ will be returned, regardless of if it is during the day or not.
     *
     * @param alos
     *            the beginning of the Jewish day. If Kidush Levana occurs during the day (starting at _alos_ and ending
     *            at _tzais_), the time returned will be _tzais_. If either the _alos_ or _tzais_ parameters
     *            are null, no daytime adjustment will be made.
     * @param tzais
     *            the end of the Jewish day. If _Kidush Levana_ occurs during the day (starting at _alos_ and ending at
     *            _tzais_), the time returned will be _tzais_. If either the _alos_ or _tzais_ parameters
     *            are null, no daytime adjustment will be made.
     *
     * @return the `Temporal.ZonedDateTime` representing the moment 3 days after the molad. If the time occurs
     *         between _alos_ and _tzais_, _tzais_ will be returned. If the _zman_ will not occur on this day,
     *         `null` will be returned.
     */
    getTchilasZmanKidushLevana3Days(alos = null, tzais = null) {
      const hd = this.hdate;
      if (hd.getDate() > 5 && hd.getDate() < 30) {
        return null;
      }
      const molad = new Molad(hd.getFullYear(), hd.getMonth());
      let zman = this.getMoladBasedTime(molad.getTchilasZmanKidushLevana3Days(), alos, tzais, true);
      if (zman === null && hd.getDate() === 30) {
        const hd2 = hd.add(1, "week");
        const molad2 = new Molad(hd2.getFullYear(), hd2.getMonth());
        zman = this.getMoladBasedTime(molad2.getTchilasZmanKidushLevana3Days(), null, null, true);
      }
      return zman;
    }
    /**
     * Returns the point in time of the _Molad_, if it occurs on this date. For the traditional day of week, hour,
     * minute and chalakim, see {@link Molad} and its {@link Molad.render} method.
     *
     * @return the `Temporal.ZonedDateTime` representing the moment of the molad. If the _molad_ does not occur on
     *         this day, `null` will be returned.
     */
    getZmanMolad() {
      const hd = this.hdate;
      if (hd.getDate() > 2 && hd.getDate() < 27) {
        return null;
      }
      const molad = new Molad(hd.getFullYear(), hd.getMonth());
      let zman = this.getMoladBasedTime(molad.getInstant(), null, null, true);
      if (zman === null && hd.getDate() > 26) {
        const hd2 = hd.add(1, "week");
        const molad2 = new Molad(hd2.getFullYear(), hd2.getMonth());
        zman = this.getMoladBasedTime(molad2.getInstant(), null, null, true);
      }
      return zman;
    }
    /**
     * Returns the earliest time of _Kiddush Levana_ according to the opinions that it should not be said until 7
     * days after the _molad_. The time will be returned even if it occurs during the day when _Kiddush Levana_
     * can't be recited, unless both `alos` and `tzais` are supplied.
     *
     * @param alos
     *            the beginning of the Jewish day. If _Kidush Levana_ occurs during the day (starting at _alos_ and
     *            ending at _tzais_), the time returned will be _tzais_. If either the _alos_ or _tzais_ parameters
     *            are null, no daytime adjustment will be made.
     * @param tzais
     *            the end of the Jewish day. If either the _alos_ or _tzais_ parameters are null, no daytime
     *            adjustment will be made.
     * @return the `Temporal.ZonedDateTime` representing the moment 7 days after the molad. If the _zman_
     *         will not occur on this day, `null` will be returned.
     */
    getTchilasZmanKidushLevana7Days(alos = null, tzais = null) {
      const hd = this.hdate;
      if (hd.getDate() < 4 || hd.getDate() > 9) {
        return null;
      }
      const molad = new Molad(hd.getFullYear(), hd.getMonth());
      return this.getMoladBasedTime(molad.getTchilasZmanKidushLevana7Days(), alos, tzais, true);
    }
    /**
     * A method that returns the [Baal Hatanya](https://en.wikipedia.org/wiki/Shneur_Zalman_of_Liadi)'s
     * _netz amiti_ (sunrise) without
     * elevation adjustment. This forms the base for the Baal Hatanya's dawn-based calculations that are
     * calculated as a dip below the horizon before sunrise.
     *
     * According to the Baal Hatanya, _netz amiti_, or true (halachic) sunrise, is when the top of the sun's
     * disk is visible at an elevation similar to the mountains of Eretz Yisrael. The time is calculated as the point at which
     * the center of the sun's disk is 1° 35' (1.58333°) below the horizon. This degree-based calculation can be found in Rabbi Shalom
     * DovBer Levine's commentary on
     * [The Baal Hatanya's Seder Hachnasas Shabbos](https://www.chabadlibrary.org/books/pdf/Seder-Hachnosas-Shabbos.pdf).
     * From an elevation of 546 meters, the top of [Har Hacarmel](https://en.wikipedia.org/wiki/Mount_Carmel),
     * the sun disappears when it is 1° 35' or 1.583° below the sea level horizon. This in turn is based on the Gemara
     * [Shabbos 35a](https://hebrewbooks.org/shas.aspx?mesechta=2&daf=35). There are other opinions brought down by
     * Rabbi Levine, including Rabbi Yosef Yitzchok Feigelstock who calculates it as the degrees below the horizon 4 minutes after
     * sunset in Yerushalayim (on the equinox). That is brought down as 1.583°. This is identical to the 1° 35' _zman_
     * and is probably a typo and should be 1.683°. These calculations are used by most
     * [Chabad](https://en.wikipedia.org/wiki/Chabad) calendars that use the Baal Hatanya's _zmanim_. See
     * [About Our Zmanim Calculations @ Chabad.org](https://www.chabad.org/library/article_cdo/aid/3209349/jewish/About-Our-Zmanim-Calculations.htm).
     *
     * Note: _netz amiti_ is used only for calculating certain _zmanim_, and is intentionally unpublished. For
     * practical purposes, daytime _mitzvos_ like _shofar_ and _lulav_ should not be done until after the
     * published time for _netz_ / sunrise.
     *
     * @return the exact sea level _netz amiti_ (sunrise) time. If the calculation can't be
     *         computed, such as in the Arctic Circle where there is at least one day a year where the sun does not rise, and one
     *         where it does not set, `null` will be returned.
     */
    getSunriseBaalHatanya() {
      return this.sunriseMillis(ZENITH_1_POINT_583, true);
    }
    /**
     * A method that returns the [Baal Hatanya](https://en.wikipedia.org/wiki/Shneur_Zalman_of_Liadi)'s
     * _shkiah amiti_ (sunset) without
     * elevation adjustment. This forms the base for the Baal Hatanya's dusk-based calculations that are calculated
     * as a dip below the horizon after sunset.
     *
     * According to the Baal Hatanya, _shkiah amiti_, true (_halachic_) sunset, is when the top of the
     * sun's disk disappears from view at an elevation similar to the mountains of _Eretz Yisrael_.
     * This time is calculated as the point at which the center of the sun's disk is 1° 35' below the horizon.
     *
     * Note: _shkiah amiti_ is used only for calculating certain _zmanim_, and is intentionally unpublished. For
     * practical purposes, all daytime mitzvos should be completed before the published time for _shkiah_ / sunset.
     *
     * For further explanation of the calculations used for the Baal Hatanya's _zmanim_ in this library, see
     * [About Our Zmanim Calculations @ Chabad.org](https://www.chabad.org/library/article_cdo/aid/3209349/jewish/About-Our-Zmanim-Calculations.htm).
     *
     * @return the exact sea level _shkiah amiti_ (sunset) time. If the calculation
     *         can't be computed, such as in the Arctic Circle where there is at least one day a year where the sun does not
     *         rise, and one where it does not set, `null` will be returned.
     */
    getSunsetBaalHatanya() {
      return this.sunsetMillis(ZENITH_1_POINT_583, true);
    }
    /**
     * Returns the [Baal Hatanya](https://en.wikipedia.org/wiki/Shneur_Zalman_of_Liadi)'s _alos_
     * (dawn) calculated as the time when the sun is 16.9° below the eastern geometric horizon
     * before {@link sunrise}.
     *
     * The zenith of 16.9° below is based on the calculation that the time between dawn
     * and _netz amiti_ (sunrise) is 72 minutes, the time that it takes to walk 4 mil at 18 minutes
     * a mil ([Rambam](https://en.wikipedia.org/wiki/Maimonides) and others). The sun's position at 72
     * minutes before _netz amiti_ (sunrise) in Jerusalem
     * [around the equinox / equilux](https://kosherjava.com/2022/01/12/equinox-vs-equilux-zmanim-calculations/)
     * is 16.9° below geometric zenith.
     *
     * @return the `Date` of dawn. If the calculation can't be computed, such as in northern and southern
     *         locations even south of the Arctic Circle and north of the Antarctic Circle where the sun may not reach
     *         low enough below the horizon for this calculation, an `Invalid Date` will be returned.
     */
    alosBaalHatanya() {
      return this.timeAtAngle(16.9, true);
    }
    getShaahZmanisBaalHatanya(hours) {
      return millisToDate(this.getShaahZmanisBasedZmanMillis(this.getSunriseBaalHatanya(), this.getSunsetBaalHatanya(), hours));
    }
    /**
     * This method returns the latest _zman krias shema_ (time to recite Shema in the morning). This time is 3
     * _shaos zmaniyos_ (solar hours) after _netz amiti_ (sunrise), based on the opinion of the Baal Hatanya
     * that the day is calculated from _netz amiti_ (sunrise) to _shkiah amiti_ (sunset).
     *
     * @return the `Date` of the latest _zman shema_ according to the Baal Hatanya. If the calculation
     *         can't be computed, such as in the Arctic Circle where there is at least one day a year where the sun does
     *         not rise and one where it does not set, an `Invalid Date` will be returned.
     */
    sofZmanShmaBaalHatanya() {
      return this.getShaahZmanisBaalHatanya(3);
    }
    /**
     * This method returns the latest _zman tfilah_ (time to recite the morning prayers). This time is 4
     * halachic hours into the day, based on the opinion of the Baal Hatanya that the day is
     * calculated from _netz amiti_ (sunrise) to _shkiah amiti_ (sunset).
     *
     * @return the `Date` of the latest _zman tfilah_. If the calculation can't be computed, such as in
     *         the Arctic Circle where there is at least one day a year where the sun does not rise and one where it does
     *         not set, an `Invalid Date` will be returned.
     */
    sofZmanTfilaBaalHatanya() {
      return this.getShaahZmanisBaalHatanya(4);
    }
    /**
     * This method returns the time of _mincha gedola_. _Mincha gedola_ is the earliest time one can pray
     * _mincha_. The [Rambam](https://en.wikipedia.org/wiki/Maimonides) is of the opinion that it is
     * better to delay _mincha_ until {@link minchaKetanaBaalHatanya | _mincha ketana_} while the
     * [Ra"sh](https://en.wikipedia.org/wiki/Asher_ben_Jehiel),
     * [Tur](https://en.wikipedia.org/wiki/Jacob_ben_Asher),
     * [GRA](https://en.wikipedia.org/wiki/Vilna_Gaon) and others are of the opinion that _mincha_ can be prayed
     * _lechatchila_ starting at _mincha gedola_. This is calculated as {@link chatzot} (the midpoint of
     * sea level sunrise and sunset) plus half a solar hour, based on the opinion of the Baal Hatanya that
     * the day is calculated from _netz amiti_ (sunrise) to _shkiah amiti_ (sunset). This is how Chabad.org
     * calculates it; 6.5 solar hours after _netz amiti_ differs by under a second, but that is enough to
     * change the printed minute on a few days a year.
     * @return the `Date` of the time of _mincha gedola_ according to the Baal Hatanya. If the calculation
     *         can't be computed, such as in the Arctic Circle where there is at least one day a year where the sun does not rise
     *         and one where it does not set, an `Invalid Date` will be returned.
     */
    minchaGedolaBaalHatanya() {
      const hour = temporalHourMillis(this.getSunriseBaalHatanya(), this.getSunsetBaalHatanya());
      return millisToDate(this.chatzotMillis() + hour / 2);
    }
    /**
     * This method returns the time of _mincha ketana_. This is the preferred earliest time to pray
     * _mincha_ in the opinion of the [Rambam](https://en.wikipedia.org/wiki/Maimonides) and others.
     * For more information on this see the documentation on {@link minchaGedolaBaalHatanya | _mincha gedola_}.
     * This is calculated as 9.5 sea level solar hours after _netz amiti_ (sunrise), based on the opinion of
     * the Baal Hatanya that the day is calculated from _netz amiti_ (sunrise) to _shkiah amiti_ (sunset).
     *
     * @return the `Date` of the time of _mincha ketana_. If the calculation can't be computed, such as
     *         in the Arctic Circle where there is at least one day a year where the sun does not rise and one where it
     *         does not set, an `Invalid Date` will be returned.
     */
    minchaKetanaBaalHatanya() {
      return this.getShaahZmanisBaalHatanya(9.5);
    }
    /**
     * This method returns the time of _plag hamincha_. This is calculated as 10.75 sea level solar hours
     * after _netz amiti_ (sunrise), based on the opinion of the Baal Hatanya that the day is calculated
     * from _netz amiti_ (sunrise) to _shkiah amiti_ (sunset).
     *
     * @return the `Date` of the time of _plag hamincha_ according to the Baal Hatanya. If the calculation
     *         can't be computed, such as in the Arctic Circle where there is at least one day a year where the sun does
     *         not rise and one where it does not set, an `Invalid Date` will be returned.
     */
    plagHaminchaBaalHatanya() {
      return this.getShaahZmanisBaalHatanya(10.75);
    }
    /**
     * A method that returns _tzais_ (nightfall) when the sun is 6° below the western geometric horizon
     * (90°) after {@link sunset}. This is the time the Baal Hatanya calls _shkiah amiti_ plus the
     * interval it takes the sun to descend a further 6°.
     *
     * @return the `Date` of nightfall. If the calculation can't be computed, such as in northern and southern
     *         locations — even south of the Arctic Circle and north of the Antarctic Circle — where the sun may not
     *         reach low enough below the horizon for this calculation, an `Invalid Date` will be returned.
     */
    tzaisBaalHatanya() {
      return this.timeAtAngle(6, false);
    }
    /**
     * Uses timeFormat to return a date like '20:34'.
     * Returns `XX:XX` if the date is invalid.
     * @param dt the time to format
     * @param timeFormat formatter to use, e.g. from
     *   {@link Location.getTimeFormatter}
     */
    static formatTime(dt, timeFormat) {
      if (Number.isNaN(dt.getTime())) {
        return "XX:XX";
      }
      const time = timeFormat.format(dt);
      if (time.charCodeAt(0) === 50 && // '2'
      time.charCodeAt(1) === 52 && // '4'
      time.charCodeAt(2) === 58) {
        return `00${time.substring(2)}`;
      }
      return time;
    }
    /**
     * Discards seconds, rounding to nearest minute.
     * @param dt
     */
    static roundTime(dt) {
      const millis = dt.getTime();
      if (Number.isNaN(millis)) {
        return dt;
      }
      const millisOnly = dt.getMilliseconds();
      const seconds = dt.getSeconds();
      if (seconds === 0 && millisOnly === 0) {
        return dt;
      }
      const secAndMillis = seconds * 1e3 + millisOnly;
      const delta = secAndMillis >= 3e4 ? 6e4 - secAndMillis : -1 * secAndMillis;
      return new Date(millis + delta);
    }
    /**
     * Get offset string (like "+05:00" or "-08:00") from tzid (like "Europe/Moscow")
     * @param tzid
     * @param date
     */
    static timeZoneOffset(tzid, date) {
      const offset = getTimezoneOffset(tzid, date);
      const offsetAbs = Math.abs(offset);
      const hours = Math.floor(offsetAbs / 60);
      const minutes = offsetAbs % 60;
      const sign = offset < 0 ? "+" : "-";
      return `${sign}${pad2(hours)}:${pad2(minutes)}`;
    }
    /**
     * Returns a string like "2022-04-01T13:06:00-11:00"
     * @param tzid
     * @param date
     */
    static formatISOWithTimeZone(tzid, date) {
      if (Number.isNaN(date.getTime())) {
        return "0000-00-00T00:00:00Z";
      }
      return getPseudoISO(tzid, date).substring(0, 19) + _Zmanim.timeZoneOffset(tzid, date);
    }
    /**
     * Returns sunrise + `offset` minutes (either positive or negative).
     * If elevation is enabled, this function will include elevation in the calculation
     *  unless `forceSeaLevel` is `true`.
     * @param offset minutes
     * @param roundMinute round time to nearest minute (default true)
     * @param forceSeaLevel use sea-level sunrise (default false)
     */
    sunriseOffset(offset, roundMinute = true, forceSeaLevel = false) {
      const sunrise = forceSeaLevel ? this.seaLevelSunrise() : this.sunrise();
      if (Number.isNaN(sunrise.getTime())) {
        return sunrise;
      }
      if (roundMinute) {
        if (offset > 0 && sunrise.getUTCSeconds() >= 30) {
          offset++;
        }
        sunrise.setUTCSeconds(0, 0);
      }
      return new Date(sunrise.getTime() + offset * 60 * 1e3);
    }
    /**
     * Returns sunset + `offset` minutes (either positive or negative).
     * If elevation is enabled, this function will include elevation in the calculation
     *  unless `forceSeaLevel` is `true`.
     * @param offset minutes
     * @param roundMinute round time to nearest minute (default true)
     * @param forceSeaLevel use sea-level sunset (default false)
     */
    sunsetOffset(offset, roundMinute = true, forceSeaLevel = false) {
      const sunset = forceSeaLevel ? this.seaLevelSunset() : this.sunset();
      if (Number.isNaN(sunset.getTime())) {
        return sunset;
      }
      if (roundMinute) {
        if (offset > 0 && sunset.getUTCSeconds() >= 30) {
          offset++;
        }
        sunset.setUTCSeconds(0, 0);
      }
      return new Date(sunset.getTime() + offset * 60 * 1e3);
    }
    /**
     * Returns the Hebrew date relative to the specified location and Gregorian date,
     * taking into consideration whether the time is before or after sunset.
     *
     * For example, if the given date and is `2024-09-22T10:35` (before sunset), and
     * sunset for the specified location is **19:04**, then this function would
     * return a Hebrew date of `19th of Elul, 5784`.
     * If the given date is the same Gregorian day after sunset
     * (for example `2024-09-22T20:07`), this function would return a
     * Hebrew date of `20th of Elul, 5784`.
     * @example
     * import {GeoLocation, Zmanim, HDate} from '@hebcal/core';
     * const latitude = 48.85341;
     * const longitude = 2.3488;
     * const timezone = 'Europe/Paris';
     * const gloc = new GeoLocation(null, latitude, longitude, 0, timezone);
     * const before = Zmanim.makeSunsetAwareHDate(gloc, new Date('2024-09-22T17:38:46.123Z'), false);
     * console.log(before.toString()); // '19 Elul 5784'
     * const after = Zmanim.makeSunsetAwareHDate(gloc, new Date('2024-09-22T23:45:18.345Z'), false);
     * console.log(after.toString()); // '20 Elul 5784'
     */
    static makeSunsetAwareHDate(gloc, date, useElevation) {
      const zmanim = new _Zmanim(gloc, date, useElevation);
      const sunset = zmanim.sunset();
      let hd = new HDate(date);
      const sunsetMillis = sunset.getTime();
      if (Number.isNaN(sunsetMillis)) {
        return hd;
      }
      if (date.getTime() >= sunsetMillis) {
        hd = hd.next();
      }
      return hd;
    }
  };

  // node_modules/@hebcal/core/dist/esm/isYomTov.js
  function isYomTov(hdate, il) {
    const dd = hdate.getDate();
    switch (hdate.getMonth()) {
      case months.TISHREI:
        return dd === 1 || // Rosh Hashana I
        dd === 2 || // Rosh Hashana II
        dd === 10 || // Yom Kippur
        dd === 15 || // Sukkot I
        dd === 22 || // Shmini Atzeret
        !il && (dd === 16 || dd === 23);
      case months.NISAN:
        return dd === 15 || dd === 21 || !il && (dd === 16 || dd === 22);
      case months.SIVAN:
        return dd === 6 || !il && dd === 7;
      default:
        return false;
    }
  }

  // node_modules/@hebcal/core/dist/esm/isAveilut.js
  var { NISAN: NISAN3, SIVAN: SIVAN2, TAMUZ: TAMUZ2, AV: AV2 } = months;

  // node_modules/@hebcal/core/dist/esm/staticHolidays.js
  var { NISAN: NISAN4, IYYAR: IYYAR2, SIVAN: SIVAN3, AV: AV3, ELUL: ELUL2, TISHREI: TISHREI2, SHVAT: SHVAT3, ADAR_II: ADAR_II3 } = months;
  var { CHAG, LIGHT_CANDLES, YOM_TOV_ENDS, CHUL_ONLY, IL_ONLY, LIGHT_CANDLES_TZEIS, MAJOR_FAST, MINOR_HOLIDAY, EREV, CHOL_HAMOED } = flags;
  var holidayDesc = {
    /** Asara B'Tevet */
    ASARA_BTEVET: "Asara B'Tevet",
    /** Birkat Hachamah */
    BIRKAT_HACHAMAH: "Birkat Hachamah",
    /** Chag HaBanot */
    CHAG_HABANOT: "Chag HaBanot",
    /** Chanukah: 8th Day */
    CHANUKAH_8TH_DAY: "Chanukah: 8th Day",
    /** Erev Tish'a B'Av */
    EREV_TISHA_BAV: "Erev Tish'a B'Av",
    /** Leil Selichot */
    LEIL_SELICHOT: "Leil Selichot",
    /** Purim Katan */
    PURIM_KATAN: "Purim Katan",
    /** Purim Meshulash */
    PURIM_MESHULASH: "Purim Meshulash",
    /** Shabbat Chazon */
    SHABBAT_CHAZON: "Shabbat Chazon",
    /** Shabbat HaChodesh */
    SHABBAT_HACHODESH: "Shabbat HaChodesh",
    /** Shabbat HaGadol */
    SHABBAT_HAGADOL: "Shabbat HaGadol",
    /** Shabbat Nachamu */
    SHABBAT_NACHAMU: "Shabbat Nachamu",
    /** Shabbat Parah */
    SHABBAT_PARAH: "Shabbat Parah",
    /** Shabbat Shekalim */
    SHABBAT_SHEKALIM: "Shabbat Shekalim",
    /** Shabbat Shirah */
    SHABBAT_SHIRAH: "Shabbat Shirah",
    /** Shabbat Shuva */
    SHABBAT_SHUVA: "Shabbat Shuva",
    /** Shabbat Zachor */
    SHABBAT_ZACHOR: "Shabbat Zachor",
    /** Shushan Purim Katan */
    SHUSHAN_PURIM_KATAN: "Shushan Purim Katan",
    /** Ta'anit Bechorot */
    TAANIT_BECHOROT: "Ta'anit Bechorot",
    /** Ta'anit BeHaB */
    TAANIT_BEHAB: "Ta'anit BeHaB",
    /** Ta'anit Esther */
    TAANIT_ESTHER: "Ta'anit Esther",
    /** Tish'a B'Av */
    TISHA_BAV: "Tish'a B'Av",
    /** Tzom Gedaliah */
    TZOM_GEDALIAH: "Tzom Gedaliah",
    /** Tzom Tammuz */
    TZOM_TAMMUZ: "Tzom Tammuz",
    /** Yom HaAtzma'ut */
    YOM_HAATZMA_UT: "Yom HaAtzma'ut",
    /** Yom HaShoah */
    YOM_HASHOAH: "Yom HaShoah",
    /** Yom HaZikaron */
    YOM_HAZIKARON: "Yom HaZikaron",
    /** Ben-Gurion Day */
    BEN_GURION_DAY: "Ben-Gurion Day",
    /** Chanukah: 1 Candle */
    CHANUKAH_1_CANDLE: "Chanukah: 1 Candle",
    /** Erev Pesach */
    EREV_PESACH: "Erev Pesach",
    /** Erev Purim */
    EREV_PURIM: "Erev Purim",
    /** Erev Rosh Hashana */
    EREV_ROSH_HASHANA: "Erev Rosh Hashana",
    /** Erev Shavuot */
    EREV_SHAVUOT: "Erev Shavuot",
    /** Erev Sukkot */
    EREV_SUKKOT: "Erev Sukkot",
    /** Erev Yom Kippur */
    EREV_YOM_KIPPUR: "Erev Yom Kippur",
    /** Family Day */
    FAMILY_DAY: "Family Day",
    /** Hebrew Language Day */
    HEBREW_LANGUAGE_DAY: "Hebrew Language Day",
    /** Herzl Day */
    HERZL_DAY: "Herzl Day",
    /** Jabotinsky Day */
    JABOTINSKY_DAY: "Jabotinsky Day",
    /** Lag BaOmer */
    LAG_BAOMER: "Lag BaOmer",
    /** Pesach I */
    PESACH_I: "Pesach I",
    /** Pesach II */
    PESACH_II: "Pesach II",
    /** Pesach III (CH''M) */
    PESACH_III_CHM: "Pesach III (CH''M)",
    /** Pesach II (CH''M) */
    PESACH_II_CHM: "Pesach II (CH''M)",
    /** Pesach IV (CH''M) */
    PESACH_IV_CHM: "Pesach IV (CH''M)",
    /** Pesach Sheni */
    PESACH_SHENI: "Pesach Sheni",
    /** Pesach VII */
    PESACH_VII: "Pesach VII",
    /** Pesach VIII */
    PESACH_VIII: "Pesach VIII",
    /** Pesach VI (CH''M) */
    PESACH_VI_CHM: "Pesach VI (CH''M)",
    /** Pesach V (CH''M) */
    PESACH_V_CHM: "Pesach V (CH''M)",
    /** Purim */
    PURIM: "Purim",
    /** Rosh Hashana II */
    ROSH_HASHANA_II: "Rosh Hashana II",
    /** Rosh Hashana LaBehemot */
    ROSH_HASHANA_LABEHEMOT: "Rosh Hashana LaBehemot",
    /** Shavuot */
    SHAVUOT: "Shavuot",
    /** Shavuot I */
    SHAVUOT_I: "Shavuot I",
    /** Shavuot II */
    SHAVUOT_II: "Shavuot II",
    /** Shmini Atzeret */
    SHMINI_ATZERET: "Shmini Atzeret",
    /** Shushan Purim */
    SHUSHAN_PURIM: "Shushan Purim",
    /** Sigd */
    SIGD: "Sigd",
    /** Simchat Torah */
    SIMCHAT_TORAH: "Simchat Torah",
    /** Sukkot I */
    SUKKOT_I: "Sukkot I",
    /** Sukkot II */
    SUKKOT_II: "Sukkot II",
    /** Sukkot III (CH''M) */
    SUKKOT_III_CHM: "Sukkot III (CH''M)",
    /** Sukkot II (CH''M) */
    SUKKOT_II_CHM: "Sukkot II (CH''M)",
    /** Sukkot IV (CH''M) */
    SUKKOT_IV_CHM: "Sukkot IV (CH''M)",
    /** Sukkot VII (Hoshana Raba) */
    SUKKOT_VII_HOSHANA_RABA: "Sukkot VII (Hoshana Raba)",
    /** Sukkot VI (CH''M) */
    SUKKOT_VI_CHM: "Sukkot VI (CH''M)",
    /** Sukkot V (CH''M) */
    SUKKOT_V_CHM: "Sukkot V (CH''M)",
    /** Tu B'Av */
    TU_BAV: "Tu B'Av",
    /** Tu BiShvat */
    TU_BISHVAT: "Tu BiShvat",
    /** Yitzhak Rabin Memorial Day */
    YITZHAK_RABIN_MEMORIAL_DAY: "Yitzhak Rabin Memorial Day",
    /** Yom HaAliyah */
    YOM_HAALIYAH: "Yom HaAliyah",
    /** Yom HaAliyah School Observance */
    YOM_HAALIYAH_SCHOOL_OBSERVANCE: "Yom HaAliyah School Observance",
    /** Yom Kippur */
    YOM_KIPPUR: "Yom Kippur",
    /** Yom Yerushalayim */
    YOM_YERUSHALAYIM: "Yom Yerushalayim",
    /** Candle lighting */
    CANDLE_LIGHTING: "Candle lighting",
    /** Havdalah */
    HAVDALAH: "Havdalah",
    /** Fast begins */
    FAST_BEGINS: "Fast begins",
    /** Fast ends */
    FAST_ENDS: "Fast ends",
    /** Biur Chametz */
    BIUR_CHAMETZ: "Biur Chametz",
    /** Finish eating chametz */
    SOF_ZMAN_ACHILAT_CHAMETZ: "Finish eating chametz",
    /** Yizkor */
    YIZKOR: "Yizkor",
    /** Remembrance Day for the Fallen of the Swords of Iron War (October 7) */
    SWORDS_OF_IRON_WAR_MEMORIAL: "Swords of Iron War Memorial Day"
  };
  var d = holidayDesc;
  var emojiRoshHashana = "🍏🍯";
  var emojiSukkot = "🌿🍋";
  var emojiPurim = "🎭️📜";
  var emojiPesach = "🫓";
  var emojiErevPesach = "🫓🍷";
  var emojiShavuot = "⛰️🌸";
  function holiday(mm, dd, desc, holidayFlags, extras) {
    return { mm, dd, desc, flags: holidayFlags, ...extras };
  }
  var staticHolidays = [
    holiday(TISHREI2, 2, d.ROSH_HASHANA_II, CHAG | YOM_TOV_ENDS, {
      emoji: emojiRoshHashana
    }),
    holiday(TISHREI2, 9, d.EREV_YOM_KIPPUR, EREV | LIGHT_CANDLES),
    holiday(TISHREI2, 10, d.YOM_KIPPUR, CHAG | MAJOR_FAST | YOM_TOV_ENDS),
    // Sukkot chutz l'aretz
    holiday(TISHREI2, 14, d.EREV_SUKKOT, CHUL_ONLY | EREV | LIGHT_CANDLES, {
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 15, d.SUKKOT_I, CHUL_ONLY | CHAG | LIGHT_CANDLES_TZEIS, {
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 16, d.SUKKOT_II, CHUL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 17, d.SUKKOT_III_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 1,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 18, d.SUKKOT_IV_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 2,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 19, d.SUKKOT_V_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 3,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 20, d.SUKKOT_VI_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 4,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 22, d.SHMINI_ATZERET, CHUL_ONLY | CHAG | LIGHT_CANDLES_TZEIS),
    holiday(TISHREI2, 23, d.SIMCHAT_TORAH, CHUL_ONLY | CHAG | YOM_TOV_ENDS),
    // Sukkot Israel
    holiday(TISHREI2, 14, d.EREV_SUKKOT, IL_ONLY | EREV | LIGHT_CANDLES, {
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 15, d.SUKKOT_I, IL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 16, d.SUKKOT_II_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 1,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 17, d.SUKKOT_III_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 2,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 18, d.SUKKOT_IV_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 3,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 19, d.SUKKOT_V_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 4,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 20, d.SUKKOT_VI_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 5,
      emoji: emojiSukkot
    }),
    holiday(TISHREI2, 22, d.SHMINI_ATZERET, IL_ONLY | CHAG | YOM_TOV_ENDS),
    // Hoshana Raba (both Israel and Diaspora)
    holiday(TISHREI2, 21, d.SUKKOT_VII_HOSHANA_RABA, LIGHT_CANDLES | CHOL_HAMOED, {
      chmDay: -1,
      emoji: emojiSukkot
    }),
    holiday(SHVAT3, 15, d.TU_BISHVAT, MINOR_HOLIDAY, { emoji: "🌳" }),
    holiday(ADAR_II3, 13, d.EREV_PURIM, EREV | MINOR_HOLIDAY, {
      emoji: emojiPurim
    }),
    holiday(ADAR_II3, 14, d.PURIM, MINOR_HOLIDAY, { emoji: emojiPurim }),
    holiday(ADAR_II3, 15, d.SHUSHAN_PURIM, MINOR_HOLIDAY, { emoji: emojiPurim }),
    // Pesach Israel
    holiday(NISAN4, 14, d.EREV_PESACH, IL_ONLY | EREV | LIGHT_CANDLES, {
      emoji: emojiErevPesach
    }),
    holiday(NISAN4, 15, d.PESACH_I, IL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiPesach
    }),
    holiday(NISAN4, 16, d.PESACH_II_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 1,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 17, d.PESACH_III_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 2,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 18, d.PESACH_IV_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 3,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 19, d.PESACH_V_CHM, IL_ONLY | CHOL_HAMOED, {
      chmDay: 4,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 20, d.PESACH_VI_CHM, IL_ONLY | CHOL_HAMOED | LIGHT_CANDLES, {
      chmDay: 5,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 21, d.PESACH_VII, IL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiPesach
    }),
    // Pesach chutz l'aretz
    holiday(NISAN4, 14, d.EREV_PESACH, CHUL_ONLY | EREV | LIGHT_CANDLES, {
      emoji: emojiErevPesach
    }),
    holiday(NISAN4, 15, d.PESACH_I, CHUL_ONLY | CHAG | LIGHT_CANDLES_TZEIS, {
      emoji: emojiErevPesach
    }),
    holiday(NISAN4, 16, d.PESACH_II, CHUL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiPesach
    }),
    holiday(NISAN4, 17, d.PESACH_III_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 1,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 18, d.PESACH_IV_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 2,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 19, d.PESACH_V_CHM, CHUL_ONLY | CHOL_HAMOED, {
      chmDay: 3,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 20, d.PESACH_VI_CHM, CHUL_ONLY | CHOL_HAMOED | LIGHT_CANDLES, {
      chmDay: 4,
      emoji: emojiPesach
    }),
    holiday(NISAN4, 21, d.PESACH_VII, CHUL_ONLY | CHAG | LIGHT_CANDLES_TZEIS, {
      emoji: emojiPesach
    }),
    holiday(NISAN4, 22, d.PESACH_VIII, CHUL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiPesach
    }),
    holiday(IYYAR2, 14, d.PESACH_SHENI, MINOR_HOLIDAY),
    holiday(IYYAR2, 18, d.LAG_BAOMER, MINOR_HOLIDAY, { emoji: "🔥" }),
    holiday(SIVAN3, 5, d.EREV_SHAVUOT, EREV | LIGHT_CANDLES, {
      emoji: emojiShavuot
    }),
    holiday(SIVAN3, 6, d.SHAVUOT, IL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiShavuot
    }),
    holiday(SIVAN3, 6, d.SHAVUOT_I, CHUL_ONLY | CHAG | LIGHT_CANDLES_TZEIS, {
      emoji: emojiShavuot
    }),
    holiday(SIVAN3, 7, d.SHAVUOT_II, CHUL_ONLY | CHAG | YOM_TOV_ENDS, {
      emoji: emojiShavuot
    }),
    holiday(AV3, 15, d.TU_BAV, MINOR_HOLIDAY, { emoji: "❤️" }),
    holiday(ELUL2, 1, d.ROSH_HASHANA_LABEHEMOT, MINOR_HOLIDAY, { emoji: "🐑" }),
    holiday(ELUL2, 29, d.EREV_ROSH_HASHANA, EREV | LIGHT_CANDLES, {
      emoji: emojiRoshHashana
    })
  ];

  // node_modules/@hebcal/core/dist/esm/HolidayEvent.js
  var HolidayEvent = class extends Event {
    constructor(date, desc, mask = 0, attrs) {
      super(date, desc, mask, attrs);
      /** During Sukkot or Pesach */
      __publicField(this, "cholHaMoedDay");
      /**
       * `true` if the fast day was postponed a day to avoid Shabbat.
       * - Tish'a B'Av postponed from the 9th to the 10th
       * - Tzom Tammuz postponed from the 17th to the 18th
       */
      __publicField(this, "observed");
      if (typeof attrs === "object" && attrs !== null) {
        Object.assign(this, attrs);
      }
    }
    /**
     * Returns a simplified (untranslated) name for this holiday, stripping
     * qualifiers so that related events group under one name.
     *
     * Strips trailing 4-digit years, `(CH''M)`, `(observed)`, `(Hoshana Raba)`,
     * Roman-numeral day numbers (` I`, ` II`, ...), Chanukah candle counts,
     * `: 8th Day`, and a leading `"Erev "`.
     * @example
     * // 'Erev Pesach'           => 'Pesach'
     * // 'Sukkot III (CH''M)'    => 'Sukkot'
     * // 'Chanukah: 5 Candles'   => 'Chanukah'
     * // 'Rosh Hashana 5784'     => 'Rosh Hashana'
     */
    basename() {
      return this.getDesc().replace(/ \d{4}$/, "").replace(/ \(CH''M\)$/, "").replace(/ \(observed\)$/, "").replace(/ \(Hoshana Raba\)$/, "").replace(/ [IV]+$/, "").replace(/: \d Candles?$/, "").replace(/: 8th Day$/, "").replace(/^Erev /, "");
    }
    /**
     * Returns a `https://www.hebcal.com/holidays/...` URL for more detail on
     * this holiday. Israel-only holidays get an `?i=on` query parameter.
     * Returns `undefined` for Gregorian years outside `[1752, 2499]` and for
     * Ta'anit BeHaB, which has no holiday page.
     */
    url() {
      if (this.hasFlag("BEHAB")) {
        return void 0;
      }
      const year = this.greg().getFullYear();
      if (year < 1752 || year > 2499) {
        return void 0;
      }
      const url = `https://www.hebcal.com/holidays/${urlFriendly(this.basename())}-${this.urlDateSuffix()}`;
      return this.hasFlag("IL_ONLY") ? `${url}?i=on` : url;
    }
    /**
     * The date portion of {@link url}. For most holidays this is just the
     * Gregorian year; subclasses override it when a year alone is ambiguous.
     */
    urlDateSuffix() {
      return String(this.greg().getFullYear());
    }
    getEmoji() {
      if (this.emoji) {
        return this.emoji;
      }
      if (this.hasFlag("SPECIAL_SHABBAT")) {
        return "🕍";
      }
      return "✡️";
    }
    getCategories() {
      if (this.cholHaMoedDay) {
        return ["holiday", "major", "cholhamoed"];
      }
      const cats = super.getCategories();
      if (cats[0] !== "unknown") {
        return cats;
      }
      const desc = this.getDesc();
      switch (desc) {
        case holidayDesc.LAG_BAOMER:
        case holidayDesc.LEIL_SELICHOT:
        case holidayDesc.PESACH_SHENI:
        case holidayDesc.EREV_PURIM:
        case holidayDesc.PURIM_KATAN:
        case holidayDesc.SHUSHAN_PURIM:
        case holidayDesc.TU_BAV:
        case holidayDesc.TU_BISHVAT:
        case holidayDesc.ROSH_HASHANA_LABEHEMOT:
          return ["holiday", "minor"];
      }
      return ["holiday", "major"];
    }
    /**
     * Returns (translated) description of this event
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      const str = super.render(locale);
      return smartApostrophe(str);
    }
    /**
     * Returns a brief (translated) description of this event.
     * For most events, this is the same as render(). For some events, it procudes
     * a shorter text (e.g. without a time or added description).
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      const str = super.renderBrief(locale);
      return smartApostrophe(str);
    }
  };
  var AsaraBTevetEvent = class extends HolidayEvent {
    /** Full `YYYYMMDD` date, since the Gregorian year alone is ambiguous here */
    urlDateSuffix() {
      const isoDate = isoDateString(this.greg());
      return isoDate.replaceAll("-", "");
    }
  };
  var chanukahEmoji = "🕎";
  var KEYCAP_DIGITS = [
    "0️⃣",
    "1️⃣",
    "2️⃣",
    "3️⃣",
    "4️⃣",
    "5️⃣",
    "6️⃣",
    "7️⃣",
    "8️⃣",
    "9️⃣"
  ];
  var ChanukahEvent = class extends HolidayEvent {
    /**
     * @param chanukahDay should be undefined for 1st night of Chanukah
     */
    constructor(date, desc, mask, chanukahDay) {
      super(date, desc, mask);
      __publicField(this, "chanukahDay");
      this.chanukahDay = chanukahDay;
      this.emoji = chanukahEmoji;
      if (chanukahDay !== 8) {
        const candles = chanukahDay ? chanukahDay + 1 : 1;
        this.emoji += KEYCAP_DIGITS[candles];
      }
    }
    urlDateSuffix() {
      const dt = this.greg();
      let year = dt.getFullYear();
      if (dt.getMonth() === 0) {
        year--;
      }
      return String(year);
    }
  };
  var RoshHashanaEvent = class extends HolidayEvent {
    /**
     * Normally created by {@link calendar} rather than directly.
     * @param date Hebrew date event occurs
     * @param hyear Hebrew year
     * @param mask optional holiday flags
     */
    constructor(date, hyear, mask) {
      super(date, `Rosh Hashana ${hyear}`, mask);
      __publicField(this, "hyear");
      this.hyear = hyear;
    }
    /**
     * Returns (translated) description of this event
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      return `${Locale.gettext("Rosh Hashana", locale)} ${this.hyear}`;
    }
    getEmoji() {
      return "🍏🍯";
    }
  };
  var roshChodeshStr = "Rosh Chodesh";
  var RoshChodeshEvent = class extends HolidayEvent {
    /**
     * Constructs Rosh Chodesh event
     * @param date Hebrew date event occurs
     * @param monthName Hebrew month name (not translated)
     */
    constructor(date, monthName) {
      super(date, `${roshChodeshStr} ${monthName}`, flags.ROSH_CHODESH);
    }
    /**
     * Returns (translated) description of this event
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      const monthName = this.getDesc().substring(roshChodeshStr.length + 1);
      const monthName0 = Locale.gettext(monthName, locale);
      const monthName1 = smartApostrophe(monthName0);
      return `${Locale.gettext(roshChodeshStr, locale)} ${monthName1}`;
    }
    basename() {
      return this.getDesc();
    }
    getEmoji() {
      return this.emoji || "🌒";
    }
  };

  // node_modules/@hebcal/core/dist/esm/modern.js
  var Day;
  (function(Day2) {
    Day2[Day2["SUN"] = 0] = "SUN";
    Day2[Day2["TUE"] = 2] = "TUE";
    Day2[Day2["THU"] = 4] = "THU";
    Day2[Day2["FRI"] = 5] = "FRI";
    Day2[Day2["SAT"] = 6] = "SAT";
  })(Day || (Day = {}));
  var { NISAN: NISAN5, IYYAR: IYYAR3, CHESHVAN: CHESHVAN3 } = months;
  function dateYomHaShoah(year) {
    if (year < 5711) {
      return null;
    }
    let nisan27dt = new HDate(27, NISAN5, year);
    if (nisan27dt.getDay() === Day.FRI) {
      nisan27dt = new HDate(26, NISAN5, year);
    } else if (nisan27dt.getDay() === Day.SUN) {
      nisan27dt = new HDate(28, NISAN5, year);
    }
    return nisan27dt;
  }
  function dateYomHaZikaron(year) {
    if (year < 5708) {
      return null;
    }
    let day;
    const pesach = new HDate(15, NISAN5, year);
    const pdow = pesach.getDay();
    if (pdow === Day.SUN) {
      day = 2;
    } else if (pdow === Day.SAT) {
      day = 3;
    } else if (year < 5764) {
      day = 4;
    } else if (pdow === Day.TUE) {
      day = 5;
    } else {
      day = 4;
    }
    return new HDate(day, IYYAR3, year);
  }
  function postpone(hd, rule) {
    const dow = hd.getDay();
    switch (rule) {
      case "friSatToThu":
        return dow === Day.FRI || dow === Day.SAT ? hd.onOrBefore(Day.THU) : hd;
      case "friSatToSun":
        if (dow === Day.FRI)
          return hd.next().next();
        return dow === Day.SAT ? hd.next() : hd;
      case "satToSun":
        return dow === Day.SAT ? hd.next() : hd;
      case void 0:
        return hd;
      default:
        return rule;
    }
  }
  var staticModernHolidays = [
    {
      firstYear: 5727,
      mm: IYYAR3,
      dd: 28,
      desc: holidayDesc.YOM_YERUSHALAYIM,
      chul: true
    },
    {
      firstYear: 5737,
      mm: months.KISLEV,
      dd: 6,
      desc: holidayDesc.BEN_GURION_DAY,
      postpone: "friSatToSun"
    },
    { firstYear: 5750, mm: months.SHVAT, dd: 30, desc: holidayDesc.FAMILY_DAY },
    {
      firstYear: 5758,
      mm: CHESHVAN3,
      dd: 12,
      desc: holidayDesc.YITZHAK_RABIN_MEMORIAL_DAY,
      postpone: "friSatToThu"
    },
    {
      firstYear: 5764,
      mm: IYYAR3,
      dd: 10,
      desc: holidayDesc.HERZL_DAY,
      postpone: "satToSun"
    },
    {
      firstYear: 5765,
      mm: months.TAMUZ,
      dd: 29,
      desc: holidayDesc.JABOTINSKY_DAY,
      postpone: "satToSun"
    },
    {
      firstYear: 5769,
      mm: CHESHVAN3,
      dd: 29,
      desc: holidayDesc.SIGD,
      chul: true,
      suppressEmoji: true,
      postpone: "friSatToThu"
    },
    { firstYear: 5777, mm: NISAN5, dd: 10, desc: holidayDesc.YOM_HAALIYAH, chul: true },
    {
      firstYear: 5777,
      mm: CHESHVAN3,
      dd: 7,
      desc: holidayDesc.YOM_HAALIYAH_SCHOOL_OBSERVANCE
    },
    // https://www.gov.il/he/departments/policies/2012_des5234
    {
      firstYear: 5773,
      mm: months.TEVET,
      dd: 21,
      desc: holidayDesc.HEBREW_LANGUAGE_DAY,
      postpone: "friSatToThu"
    },
    /**
     * https://fs.knesset.gov.il/25/law/25_lsr_14184773.pdf
     * (Published in Sefer HaChukim No. 3567 on 8 Av 5786 / July 22, 2026)
     */
    {
      firstYear: 5786,
      mm: months.TISHREI,
      dd: 24,
      desc: holidayDesc.SWORDS_OF_IRON_WAR_MEMORIAL,
      chul: true,
      postpone: "satToSun"
    }
  ];
  var { MODERN_HOLIDAY, IL_ONLY: IL_ONLY2 } = flags;
  var ISRAEL_FLAG = "🇮🇱";
  var emojiIsraelFlag = { emoji: ISRAEL_FLAG };
  function modernHolidaysForYear(year) {
    const events = [];
    const nisan27dt = dateYomHaShoah(year);
    if (nisan27dt) {
      events.push(new HolidayEvent(nisan27dt, holidayDesc.YOM_HASHOAH, MODERN_HOLIDAY));
    }
    const yomHaZikaronDt = dateYomHaZikaron(year);
    if (yomHaZikaronDt) {
      events.push(new HolidayEvent(yomHaZikaronDt, holidayDesc.YOM_HAZIKARON, MODERN_HOLIDAY, emojiIsraelFlag), new HolidayEvent(yomHaZikaronDt.next(), holidayDesc.YOM_HAATZMA_UT, MODERN_HOLIDAY, emojiIsraelFlag));
    }
    for (const h of staticModernHolidays) {
      if (year >= h.firstYear) {
        const hd = postpone(new HDate(h.dd, h.mm, year), h.postpone);
        const mask = h.chul ? MODERN_HOLIDAY : MODERN_HOLIDAY | IL_ONLY2;
        const ev = new HolidayEvent(hd, h.desc, mask);
        if (!h.suppressEmoji) {
          ev.emoji = ISRAEL_FLAG;
        }
        events.push(ev);
      }
    }
    return events;
  }

  // node_modules/@hebcal/core/dist/esm/sedra.js
  var INCOMPLETE = 0;
  var REGULAR = 1;
  var COMPLETE = 2;
  function yearType(hyear) {
    const longC = longCheshvan(hyear);
    const shortK = shortKislev(hyear);
    if (longC && !shortK) {
      return COMPLETE;
    }
    if (!longC && shortK) {
      return INCOMPLETE;
    }
    return REGULAR;
  }
  var Sedra = class {
    /**
     * Calculates the Parashat HaShavua schedule for an entire Hebrew year.
     * @param hyear - Hebrew year (e.g. 5749)
     * @param il - Use Israel sedra schedule (false for Diaspora)
     */
    constructor(hyear, il) {
      __publicField(this, "year");
      __publicField(this, "il");
      __publicField(this, "rh");
      __publicField(this, "firstSaturday");
      __publicField(this, "theSedraArray");
      __publicField(this, "yearKey");
      hyear = +hyear;
      this.year = hyear;
      const rh0 = new HDate(1, months.TISHREI, hyear);
      const rh = this.rh = rh0.abs();
      const rhDay = rh0.getDay() + 1;
      this.firstSaturday = HDate.dayOnOrBefore(6, rh + 6);
      const leap2 = +isLeapYear(hyear);
      this.il = Boolean(il);
      const type = yearType(hyear);
      let key = `${leap2}${rhDay}${type}`;
      if (types[key]) {
        this.theSedraArray = types[key];
        this.yearKey = key;
      } else {
        key = key + +this.il;
        this.theSedraArray = types[key];
        this.yearKey = key;
      }
      if (!this.theSedraArray) {
        throw new Error(`improper sedra year type ${key} calculated for ${hyear}`);
      }
    }
    /**
     * Returns the date a parsha is read this year, or `null` if it does not
     * occur in this year's schedule.
     *
     * A doubled parsha (e.g. `'Matot-Masei'`) will only return a date in years
     * where that pair is actually read together; in years where they are read
     * separately, this returns `null`. Use {@link findContaining} to find the
     * date a parsha is read regardless of whether it is doubled.
     *
     * Throws `RangeError` for an out-of-range numeric input or an invalid
     * doubled-parsha pair, and `TypeError` for a malformed array argument.
     * @example
     * import {Sedra} from '@hebcal/core';
     * const sedra = new Sedra(5784, false);
     * sedra.find('Noach')?.toString();        // '6 Cheshvan 5784'
     * sedra.find(1)?.toString();              // '6 Cheshvan 5784', by 0-based index
     * // Matot and Masei are doubled in 5784, so the pair has a date...
     * sedra.find('Matot-Masei')?.toString();  // '28 Tamuz 5784'
     * sedra.find(['Matot', 'Masei'])?.toString(); // '28 Tamuz 5784'
     * // ...but neither half is read on its own that year:
     * sedra.find('Matot');                    // null
     * @param parsha if a `string`, specified with Sephardic transliterations
     *  like `'Noach'` or `'Matot-Masei'`. If an array, must be a 1- or 2-element
     *  array such as `['Noach']` or `['Matot', 'Masei']`. If a `number`, should
     *  be a 0-based parsha index (`0` for Bereshit, `1` for Noach) or a negative
     *  number for a doubled parsha (e.g. `-21` for Vayakhel-Pekudei).
     *  Note that this index is 0-based, unlike {@link SedraResult.num} which
     *  is 1-based.
     */
    find(parsha) {
      if (typeof parsha === "number") {
        if (parsha >= parshiot.length || parsha < 0 && !isValidDouble(parsha)) {
          throw new RangeError(`Invalid parsha number: ${parsha}`);
        }
        return this.findInternal(parsha);
      }
      if (typeof parsha === "string") {
        const num = parsha2id.get(parsha);
        if (typeof num === "number") {
          return this.find(num);
        }
        if (parsha.includes("-")) {
          if (parsha === CHMPESACH || parsha === CHMSUKOT) {
            return this.findInternal(parsha);
          }
          return this.find(parsha.split("-"));
        }
        return this.findInternal(parsha);
      }
      if (Array.isArray(parsha)) {
        const plen = parsha.length;
        if (plen !== 1 && plen !== 2 || typeof parsha[0] !== "string") {
          throw new TypeError(`Invalid parsha argument: ${JSON.stringify(parsha)}`);
        }
        if (plen === 1) {
          return this.find(parsha[0]);
        }
        const p1 = parsha[0];
        const p2 = parsha[1];
        const num1 = parsha2id.get(p1);
        const num2 = parsha2id.get(p2);
        if (typeof num1 !== "number" || typeof num2 !== "number" || num2 !== num1 + 1 || !isValidDouble(-num1)) {
          throw new RangeError(`Unrecognized parsha name: ${p1}-${p2}`);
        }
        return this.find(-num1);
      }
      return null;
    }
    findInternal(parsha) {
      const idx = this.theSedraArray.indexOf(parsha);
      if (idx === -1) {
        return null;
      }
      return new HDate(this.firstSaturday + idx * 7);
    }
    /**
     * Returns the date a parsha is read this year, looking through both
     * single and doubled forms.
     *
     * For example, if `'Matot'` is read individually this year, this returns
     * its date; if it is read as part of `'Matot-Masei'` this year, this
     * returns the date of `'Matot-Masei'` (and similarly for `'Masei'`).
     * Conversely, asking for `'Matot-Masei'` in a year where they are split
     * will return the date of `'Matot'` alone.
     * @example
     * import {Sedra} from '@hebcal/core';
     * // Matot and Masei are doubled in 5784, so each half resolves to the
     * // date of the combined reading:
     * const sedra = new Sedra(5784, false);
     * sedra.findContaining('Matot')?.toString();        // '28 Tamuz 5784'
     * sedra.findContaining('Masei')?.toString();        // '28 Tamuz 5784'
     * @example
     * import {Sedra} from '@hebcal/core';
     * // They are read separately in 5795, so each half has its own date, and
     * // asking for the doubled name returns the date of the first half:
     * const sedra = new Sedra(5795, false);
     * sedra.findContaining('Matot')?.toString();        // '21 Tamuz 5795'
     * sedra.findContaining('Masei')?.toString();        // '28 Tamuz 5795'
     * sedra.findContaining('Matot-Masei')?.toString();  // '21 Tamuz 5795'
     */
    findContaining(parsha) {
      const hdate = this.find(parsha);
      if (hdate) {
        return hdate;
      }
      if (typeof parsha === "number") {
        const p1 = -parsha;
        if (isValidDouble(p1)) {
          return this.find(p1);
        } else {
          return this.find(p1 + 1);
        }
      } else {
        const num = parsha2id.get(parsha);
        if (num) {
          const p1 = -num;
          if (isValidDouble(p1)) {
            return this.find(p1);
          } else {
            return this.find(p1 + 1);
          }
        } else {
          const [p1] = parsha.split("-");
          return this.find(p1);
        }
      }
    }
    /**
     * Returns the underlying annual reading schedule as an array, where each
     * entry corresponds to one Saturday (starting from the first Shabbat on
     * or after Rosh Hashana). Entries are either:
     * - a non-negative `number`: a 0-based parsha index (e.g. `0` for
     *   *Bereshit*)
     * - a negative `number`: the negated first index of a doubled parsha
     *   (e.g. `-21` for *Vayakhel-Pekudei*)
     * - a `string`: a holiday name when a Yom Tov displaces the weekly reading
     *   (e.g. `'Pesach Shabbat Chol ha-Moed'`, `'Yom Kippur'`)
     *
     * Used by `@hebcal/triennial`.
     */
    getSedraArray() {
      return this.theSedraArray;
    }
    /**
     * Returns the R.D. (Rata Die / Fixed Date) absolute day number of the
     * first Saturday on or after Rosh Hashana of this year. This is the
     * anchor point for {@link getSedraArray} — index `0` of that array
     * corresponds to this date.
     */
    getFirstSaturday() {
      return this.firstSaturday;
    }
    /** Returns the Hebrew year this `Sedra` instance covers. */
    getYear() {
      return this.year;
    }
    /**
     * Returns details about the parsha read on the first Saturday on or after
     * `hd`. If `hd` is itself a Saturday, the reading for that date is
     * returned; otherwise the reading for the upcoming Saturday is returned.
     *
     * If the given date falls in the final days of the Hebrew year (after
     * the last reading of this year's schedule), this method transparently
     * delegates to the next year's `Sedra`.
     * @example
     * import {Sedra, HDate, months} from '@hebcal/core';
     * const sedra = new Sedra(5784, false);
     * // A Friday — returns the upcoming Shabbat's reading
     * const result = sedra.lookup(new HDate(12, months.CHESHVAN, 5784));
     * console.log(result.parsha); // ['Lech-Lecha']
     * console.log(result.chag);   // false
     * console.log(result.hdate.toString()); // '13 Cheshvan 5784' (Saturday)
     * @param hd Hebrew date or R.D. days
     */
    lookup(hd) {
      const abs = toAbsInYear(hd, this.rh, this.year);
      const saturday = HDate.dayOnOrBefore(6, abs + 6);
      const weekNum = (saturday - this.firstSaturday) / 7;
      const index = this.theSedraArray[weekNum];
      if (index === void 0) {
        const sedra = getSedra(this.year + 1, this.il);
        return sedra.lookup(saturday);
      }
      const hdate = new HDate(saturday);
      if (typeof index === "string") {
        return { parsha: [index], chag: true, hdate, il: this.il, num: 0 };
      }
      if (index >= 0) {
        return {
          parsha: [parshiot[index]],
          chag: false,
          num: index + 1,
          hdate,
          il: this.il
        };
      }
      const p1 = D(index);
      return {
        parsha: [parshiot[p1], parshiot[p1 + 1]],
        chag: false,
        num: [p1 + 1, p1 + 2],
        hdate,
        il: this.il
      };
    }
    /**
     * Returns details about the parsha read on Monday or Thursday for `hd`, or
     * `undefined` if `hd` is not a Monday or Thursday.
     *
     * Weekday Torah readings generally begin the upcoming Shabbat parsha. When
     * the upcoming Shabbat is a holiday, this method returns the next regular
     * parsha instead.
     *
     * For the Tishrei weekdays before Sukkot or Simchat Torah, the weekday
     * reading is *Vezot Haberakhah* even though it is not read on Shabbat.
     * @example
     * import {Sedra, HDate, months} from '@hebcal/core';
     * const sedra = new Sedra(5784, false);
     * // Monday 8 Cheshvan — begins the upcoming Shabbat's parsha
     * sedra.lookupWeekday(new HDate(8, months.CHESHVAN, 5784))?.parsha; // ['Lech-Lecha']
     * // Tuesday is neither Monday nor Thursday
     * sedra.lookupWeekday(new HDate(9, months.CHESHVAN, 5784)); // undefined
     * // Thursday 17 Nisan — the upcoming Shabbat is Chol ha-Moed Pesach,
     * // so the next regular parsha is returned instead
     * sedra.lookupWeekday(new HDate(17, months.NISAN, 5784))?.parsha; // ['Achrei Mot']
     * @param hd Hebrew date or R.D. days
     */
    lookupWeekday(hd) {
      const abs = toAbsInYear(hd, this.rh, this.year);
      const hdate = new HDate(abs);
      const day = hdate.getDay();
      if (day !== 1 && day !== 4) {
        return void 0;
      }
      const saturday = new HDate(HDate.dayOnOrBefore(6, abs + 6));
      const parsha = this.lookup(saturday);
      if (!parsha.chag) {
        return parsha;
      }
      return this.findWeekdayParsha(saturday);
    }
    findWeekdayParsha(saturday) {
      const hyear = saturday.getFullYear();
      const il = this.il;
      if (saturday.getMonth() === months.TISHREI) {
        const dd = saturday.getDate();
        const simchatTorah = il ? 22 : 23;
        if (dd > 2 && dd <= simchatTorah) {
          return {
            parsha: ["Vezot Haberakhah"],
            chag: false,
            num: 54,
            hdate: saturday,
            il
          };
        }
      }
      const sedra = hyear === this.year ? this : getSedra(hyear, il);
      const endOfYear = new HDate(1, months.TISHREI, hyear + 1).abs() - 1;
      const endAbs = endOfYear + 30;
      for (let sat2 = saturday.abs() + 7; sat2 <= endAbs; sat2 += 7) {
        const sedra2 = sat2 > endOfYear ? getSedra(hyear + 1, il) : sedra;
        const parsha2 = sedra2.lookup(sat2);
        if (!parsha2.chag) {
          return parsha2;
        }
      }
      throw new Error(`can't find weekday parsha for ${saturday}/${il}`);
    }
  };
  var parshiot = [
    "Bereshit",
    "Noach",
    "Lech-Lecha",
    "Vayera",
    "Chayei Sara",
    "Toldot",
    "Vayetzei",
    "Vayishlach",
    "Vayeshev",
    "Miketz",
    "Vayigash",
    "Vayechi",
    "Shemot",
    "Vaera",
    "Bo",
    "Beshalach",
    "Yitro",
    "Mishpatim",
    "Terumah",
    "Tetzaveh",
    "Ki Tisa",
    "Vayakhel",
    "Pekudei",
    "Vayikra",
    "Tzav",
    "Shmini",
    "Tazria",
    "Metzora",
    "Achrei Mot",
    "Kedoshim",
    "Emor",
    "Behar",
    "Bechukotai",
    "Bamidbar",
    "Nasso",
    "Beha'alotcha",
    "Sh'lach",
    "Korach",
    "Chukat",
    "Balak",
    "Pinchas",
    "Matot",
    "Masei",
    "Devarim",
    "Vaetchanan",
    "Eikev",
    "Re'eh",
    "Shoftim",
    "Ki Teitzei",
    "Ki Tavo",
    "Nitzavim",
    "Vayeilech",
    "Ha'azinu",
    "Vezot Haberakhah"
  ];
  function toAbsInYear(hd, rh, year) {
    const abs = typeof hd === "number" ? hd : HDate.isHDate(hd) ? hd.abs() : Number.NaN;
    if (Number.isNaN(abs)) {
      throw new TypeError(`Bad date argument: ${hd}`);
    }
    if (abs < rh) {
      throw new RangeError(`Date ${hd} before start of Hebrew year ${year}`);
    }
    return abs;
  }
  var parsha2id = new Map(parshiot.map((name, id) => [name, id]));
  var doubles = /* @__PURE__ */ new Set([
    21,
    // Vayakhel-Pekudei
    26,
    // Tazria-Metzora
    28,
    // Achrei Mot-Kedoshim
    31,
    // Behar-Bechukotai
    38,
    // Chukat-Balak
    41,
    // Matot-Masei
    50
    // Nitzavim-Vayeilech
  ]);
  function isValidDouble(id) {
    return doubles.has(-id);
  }
  function D(p) {
    return -p;
  }
  var RH = "Rosh Hashana";
  var YK = "Yom Kippur";
  var SUKKOT = "Sukkot";
  var CHMSUKOT = "Sukkot Shabbat Chol ha-Moed";
  var SHMINI = "Shmini Atzeret";
  var PESACH = "Pesach";
  var PESACH1 = "Pesach I";
  var CHMPESACH = "Pesach Shabbat Chol ha-Moed";
  var PESACH7 = "Pesach VII";
  var PESACH8 = "Pesach VIII";
  var SHAVUOT = "Shavuot";
  function range(start, stop) {
    return Array.from({ length: stop - start + 1 }, (_, k) => k + start);
  }
  var yearStartVayeilech = [51, 52, CHMSUKOT];
  var yearStartHaazinu = [52, YK, CHMSUKOT];
  var yearStartRH = [RH, 52, SUKKOT, SHMINI];
  var r020 = range(0, 20);
  var r027 = range(0, 27);
  var r3340 = range(33, 40);
  var r4349 = range(43, 49);
  var r4350 = range(43, 50);
  var types = {
    /* Hebrew year that starts on Monday, is `incomplete' (Heshvan and
     * Kislev each have 29 days), and has Passover start on Tuesday. */
    // e.g. 5753
    "020": yearStartVayeilech.concat(r020, D(21), 23, 24, CHMPESACH, 25, D(26), D(28), 30, D(31), r3340, D(41), r4349, D(50)),
    /* Hebrew year that starts on Monday, is `complete' (Heshvan and
     * Kislev each have 30 days), and has Passover start on Thursday. */
    // e.g. 5756
    "0220": yearStartVayeilech.concat(r020, D(21), 23, 24, CHMPESACH, 25, D(26), D(28), 30, D(31), 33, SHAVUOT, range(34, 37), D(38), 40, D(41), r4349, D(50)),
    /* Hebrew year that starts on Thursday, is `regular' (Heshvan has 29
     * days and Kislev has 30 days), and has Passover start on Saturday. */
    // e.g. 5701
    "0510": yearStartHaazinu.concat(r020, D(21), 23, 24, PESACH1, PESACH8, 25, D(26), D(28), 30, D(31), r3340, D(41), r4350),
    /* Hebrew year that starts on Thursday, is `regular' (Heshvan has 29
     * days and Kislev has 30 days), and has Passover start on Saturday. */
    // e.g. 5745
    "0511": yearStartHaazinu.concat(r020, D(21), 23, 24, PESACH, 25, D(26), D(28), range(30, 40), D(41), r4350),
    /* Hebrew year that starts on Thursday, is `complete' (Heshvan and
     * Kislev each have 30 days), and has Passover start on Sunday. */
    // e.g. 5754
    "052": yearStartHaazinu.concat(range(0, 24), PESACH7, 25, D(26), D(28), 30, D(31), r3340, D(41), r4350),
    /* Hebrew year that starts on Saturday, is `incomplete' (Heshvan and Kislev
     * each have 29 days), and has Passover start on Sunday. */
    // e.g. 5761
    "070": yearStartRH.concat(r020, D(21), 23, 24, PESACH7, 25, D(26), D(28), 30, D(31), r3340, D(41), r4350),
    /* Hebrew year that starts on Saturday, is `complete' (Heshvan and
     * Kislev each have 30 days), and has Passover start on Tuesday. */
    // e.g. 5716
    "072": yearStartRH.concat(r020, D(21), 23, 24, CHMPESACH, 25, D(26), D(28), 30, D(31), r3340, D(41), r4349, D(50)),
    /* --  The leap year types (keviot) -- */
    /* Hebrew year that starts on Monday, is `incomplete' (Heshvan and
     * Kislev each have 29 days), and has Passover start on Thursday. */
    // e.g. 5746
    "1200": yearStartVayeilech.concat(r027, CHMPESACH, range(28, 33), SHAVUOT, range(34, 37), D(38), 40, D(41), r4349, D(50)),
    /* Hebrew year that starts on Monday, is `incomplete' (Heshvan and
     * Kislev each have 29 days), and has Passover start on Thursday. */
    // e.g. 5746
    "1201": yearStartVayeilech.concat(r027, CHMPESACH, range(28, 40), D(41), r4349, D(50)),
    /* Hebrew year that starts on Monday, is `complete' (Heshvan and
     * Kislev each have 30 days), and has Passover start on Saturday. */
    // e.g.5752
    "1220": yearStartVayeilech.concat(r027, PESACH1, PESACH8, range(28, 40), D(41), r4350),
    /* Hebrew year that starts on Monday, is `complete' (Heshvan and
     * Kislev each have 30 days), and has Passover start on Saturday. */
    // e.g.5752
    "1221": yearStartVayeilech.concat(r027, PESACH, range(28, 50)),
    /* Hebrew year that starts on Thursday, is `incomplete' (Heshvan and
     * Kislev both have 29 days), and has Passover start on Sunday. */
    // e.g. 5768
    "150": yearStartHaazinu.concat(range(0, 28), PESACH7, range(29, 50)),
    /* Hebrew year that starts on Thursday, is `complete' (Heshvan and
     * Kislev both have 30 days), and has Passover start on Tuesday. */
    // eg. 5771
    "152": yearStartHaazinu.concat(range(0, 28), CHMPESACH, range(29, 49), D(50)),
    /* Hebrew year that starts on Saturday, is `incomplete' (Heshvan and
     * Kislev each have 29 days), and has Passover start on Tuesday. */
    // e.g.5757
    "170": yearStartRH.concat(r027, CHMPESACH, range(28, 40), D(41), r4349, D(50)),
    /* Hebrew year that starts on Saturday, is `complete' (Heshvan and
     * Kislev each have 30 days), and has Passover start on Thursday. */
    "1720": yearStartRH.concat(r027, CHMPESACH, range(28, 33), SHAVUOT, range(34, 37), D(38), 40, D(41), r4349, D(50))
  };
  types["0221"] = types["020"];
  types["0310"] = types["0220"];
  types["0311"] = types["020"];
  types["1310"] = types["1220"];
  types["1311"] = types["1221"];
  types["1721"] = types["170"];
  var sedraCache = new QuickLRU({ maxSize: 120 });
  function getSedra(hyear, il) {
    const cacheKey = `${hyear}-${il ? 1 : 0}`;
    let sedra = sedraCache.get(cacheKey);
    if (!sedra) {
      sedra = new Sedra(hyear, il);
      sedraCache.set(cacheKey, sedra);
    }
    return sedra;
  }

  // node_modules/@hebcal/core/dist/esm/TimedEvent.js
  var { HAVDALAH, CANDLE_LIGHTING } = holidayDesc;
  var TimedEvent = class extends Event {
    /**
     * Normally created by {@link calendar} rather than directly.
     * @param date Hebrew date the event occurs
     * @param desc Description (not translated)
     * @param mask optional holiday flags
     * @param eventTime the exact moment of the event
     * @param location geographic location used to format the time
     * @param linkedEvent optional event this time is associated with
     * @param options optional; `locale` and `hour12` affect {@link fmtTime}
     */
    constructor(date, desc, mask, eventTime, location, linkedEvent, options) {
      super(date, desc, mask);
      /** The exact moment of the event, rounded to the nearest minute */
      __publicField(this, "eventTime");
      /** Geographic location used to compute `eventTime` */
      __publicField(this, "location");
      /** 24-hour formatted time string in the location's timezone (e.g. `"19:42"`) */
      __publicField(this, "eventTimeStr");
      /** Locale-aware formatted time string (e.g. `"7:42pm"` in US locale) */
      __publicField(this, "fmtTime");
      /** Optional event this time is associated with (e.g. the Yom Tov being lit for) */
      __publicField(this, "linkedEvent");
      /**
       * Optional length of the event in minutes. Not computed or validated by
       * this class; it's a plain count of minutes for downstream renderers
       * (e.g. `@hebcal/icalendar`) to add to the event's start wall-clock time
       * when producing a non-zero-duration `DTEND`. Undefined means no
       * duration was specified.
       */
      __publicField(this, "duration");
      this.eventTime = Zmanim.roundTime(eventTime);
      this.location = location;
      const timeFormat = location.getTimeFormatter();
      this.eventTimeStr = Zmanim.formatTime(this.eventTime, timeFormat);
      const opts = { ...options, location };
      this.fmtTime = reformatTimeStr(this.eventTimeStr, "pm", opts);
      if (linkedEvent !== void 0) {
        this.linkedEvent = linkedEvent;
      }
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      return `${Locale.gettext(this.getDesc(), locale)}: ${this.fmtTime}`;
    }
    /**
     * Returns translation of "Candle lighting" without the time.
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      return Locale.gettext(this.getDesc(), locale);
    }
    getCategories() {
      const desc = this.getDesc();
      switch (desc) {
        // LIGHT_CANDLES or LIGHT_CANDLES_TZEIS
        case CANDLE_LIGHTING:
          return ["candles"];
        // YOM_TOV_ENDS
        case HAVDALAH:
          return ["havdalah"];
        // flags.MINOR_FAST or flags.MAJOR_FAST
        case holidayDesc.FAST_BEGINS:
        case holidayDesc.FAST_ENDS:
          return ["zmanim", "fast"];
        case holidayDesc.SOF_ZMAN_ACHILAT_CHAMETZ:
          return ["zmanim", "achilasChametz"];
        case holidayDesc.BIUR_CHAMETZ:
          return ["zmanim", "biurChametz"];
      }
      return ["unknown"];
    }
  };
  var CandleLightingEvent = class extends TimedEvent {
    constructor(date, mask, eventTime, location, linkedEvent, options) {
      super(date, CANDLE_LIGHTING, mask, eventTime, location, linkedEvent, options);
    }
    getEmoji() {
      return "🕯️";
    }
  };
  var HavdalahEvent = class extends TimedEvent {
    constructor(date, mask, eventTime, location, havdalahMins, linkedEvent, options) {
      super(date, HAVDALAH, mask, eventTime, location, linkedEvent, options);
      __publicField(this, "havdalahMins");
      if (havdalahMins) {
        this.havdalahMins = havdalahMins;
      }
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      return `${this.renderBrief(locale)}: ${this.fmtTime}`;
    }
    /**
     * Returns translation of "Havdalah" without the time.
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      let str = Locale.gettext(this.getDesc(), locale);
      if (this.havdalahMins) {
        const min = Locale.gettext("min", locale);
        str += ` (${this.havdalahMins} ${min})`;
      }
      return str;
    }
    getEmoji() {
      return "✨";
    }
  };

  // node_modules/@hebcal/core/dist/esm/YomKippurKatanEvent.js
  var ykk = "Yom Kippur Katan";
  var YomKippurKatanEvent = class extends HolidayEvent {
    /**
     * Normally created by {@link calendar} (via
     * `options.yomKippurKatan`) rather than directly.
     * @param date Hebrew date event occurs
     * @param nextMonthName name of the upcoming month
     */
    constructor(date, nextMonthName) {
      super(date, `${ykk} ${nextMonthName}`, flags.MINOR_FAST | flags.YOM_KIPPUR_KATAN);
      __publicField(this, "nextMonthName");
      this.nextMonthName = nextMonthName;
      this.memo = `Minor Day of Atonement on the day preceeding Rosh Chodesh ${nextMonthName}`;
    }
    basename() {
      return this.getDesc();
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      const monthName0 = Locale.gettext(this.nextMonthName, locale);
      const monthName = smartApostrophe(monthName0);
      return `${Locale.gettext(ykk, locale)} ${monthName}`;
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      return Locale.gettext(ykk, locale);
    }
    url() {
      return void 0;
    }
  };

  // node_modules/@hebcal/core/dist/esm/holidays.js
  function getHolidaysOnDate(date, il) {
    let abs;
    let entry;
    const last = lastEntry;
    if (typeof date === "number" && last !== void 0 && date >= last.startAbs && date <= last.endAbs) {
      abs = date;
      entry = last;
    } else {
      const hd = HDate.isHDate(date) ? date : new HDate(date);
      abs = hd.abs();
      entry = getYearEntry(hd.getFullYear());
    }
    const events = entry.map.get(abs);
    if (il === void 0 || events === void 0) {
      return events;
    }
    return events.filter((ev) => ev.observedIn(il));
  }
  var { CHAG: CHAG2, LIGHT_CANDLES_TZEIS: LIGHT_CANDLES_TZEIS2, CHANUKAH_CANDLES, BEHAB, MINOR_FAST, SPECIAL_SHABBAT, MAJOR_FAST: MAJOR_FAST2, MINOR_HOLIDAY: MINOR_HOLIDAY2, EREV: EREV2 } = flags;
  var SUN = 0;
  var TUE = 2;
  var THU = 4;
  var FRI = 5;
  var SAT = 6;
  var { NISAN: NISAN6, IYYAR: IYYAR4, TAMUZ: TAMUZ3, AV: AV4, TISHREI: TISHREI3, CHESHVAN: CHESHVAN4, KISLEV: KISLEV3, TEVET: TEVET3, ADAR_I: ADAR_I3, ADAR_II: ADAR_II4 } = months;
  var yearCache = new QuickLRU({ maxSize: 120 });
  var lastEntry;
  var stringMapCache = /* @__PURE__ */ new WeakMap();
  function addToMap(map, ...events) {
    for (const ev of events) {
      const key = ev.date.abs();
      const arr = map.get(key);
      if (arr !== void 0) {
        arr.push(ev);
      } else {
        map.set(key, [ev]);
      }
    }
  }
  var TIME_OF_DAY_DAWN = 0;
  var TIME_OF_DAY_MORNING = 1;
  var TIME_OF_DAY_MEVARCHIM = 2;
  var TIME_OF_DAY_DAY = 3;
  var TIME_OF_DAY_MIDDAY = 4;
  var TIME_OF_DAY_LEARNING = 5;
  var TIME_OF_DAY_EVENING = 6;
  var TIME_OF_DAY_NIGHT = 7;
  function timeOfDay(ev) {
    if (ev instanceof TimedEvent) {
      return timedEventTimeOfDay(ev);
    }
    const desc = ev.getDesc();
    if (ev.hasAnyFlag("EREV", "CHANUKAH_CANDLES") || desc === holidayDesc.LEIL_SELICHOT) {
      return TIME_OF_DAY_EVENING;
    }
    if (ev.hasAnyFlag("PARSHA_HASHAVUA", "SPECIAL_SHABBAT", "MINOR_FAST") || desc === holidayDesc.BIRKAT_HACHAMAH) {
      return TIME_OF_DAY_MORNING;
    }
    if (ev.hasAnyFlag("SHABBAT_MEVARCHIM", "MOLAD")) {
      return TIME_OF_DAY_MEVARCHIM;
    }
    if (ev.hasAnyFlag("DAILY_LEARNING", "DAF_YOMI", "MISHNA_YOMI", "NACH_YOMI", "YERUSHALMI_YOMI")) {
      return TIME_OF_DAY_LEARNING;
    }
    return TIME_OF_DAY_DAY;
  }
  function timedEventTimeOfDay(ev) {
    const desc = ev.getDesc();
    if (desc === holidayDesc.SOF_ZMAN_ACHILAT_CHAMETZ || desc === holidayDesc.BIUR_CHAMETZ) {
      return TIME_OF_DAY_MIDDAY;
    }
    if (desc === holidayDesc.FAST_BEGINS || ev.hasFlag("KIDDUSH_LEVANA")) {
      const hour = Number.parseInt(ev.eventTimeStr, 10) % 24;
      return hour < 12 ? TIME_OF_DAY_DAWN : TIME_OF_DAY_NIGHT;
    }
    return TIME_OF_DAY_NIGHT;
  }
  function addStaticHolidays(map, year) {
    for (const h of staticHolidays) {
      const hd = new HDate(h.dd, h.mm, year);
      const attrs = {};
      if (h.emoji)
        attrs.emoji = h.emoji;
      if (h.chmDay)
        attrs.cholHaMoedDay = h.chmDay;
      addToMap(map, new HolidayEvent(hd, h.desc, h.flags, attrs));
    }
  }
  function addTishreiHolidays(map, year, RH2) {
    addToMap(map, new RoshHashanaEvent(RH2, year, CHAG2 | LIGHT_CANDLES_TZEIS2));
    const tzomGedaliahDay = RH2.getDay() === THU ? 4 : 3;
    addToMap(
      map,
      new HolidayEvent(new HDate(tzomGedaliahDay, TISHREI3, year), holidayDesc.TZOM_GEDALIAH, MINOR_FAST),
      // first SAT after RH
      new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, 7 + RH2.abs())), holidayDesc.SHABBAT_SHUVA, SPECIAL_SHABBAT)
    );
  }
  function addChanukahAndTevet(map, year) {
    const rchTevet = shortKislev(year) ? new HDate(1, TEVET3, year) : new HDate(30, KISLEV3, year);
    addToMap(map, new HolidayEvent(rchTevet, holidayDesc.CHAG_HABANOT, MINOR_HOLIDAY2), new ChanukahEvent(new HDate(24, KISLEV3, year), holidayDesc.CHANUKAH_1_CANDLE, EREV2 | MINOR_HOLIDAY2 | CHANUKAH_CANDLES, void 0));
    for (let candles = 2; candles <= 8; candles++) {
      const hd = new HDate(23 + candles, KISLEV3, year);
      addToMap(map, new ChanukahEvent(hd, `Chanukah: ${candles} Candles`, MINOR_HOLIDAY2 | CHANUKAH_CANDLES, candles - 1));
    }
    addToMap(map, new ChanukahEvent(new HDate(32, KISLEV3, year), holidayDesc.CHANUKAH_8TH_DAY, MINOR_HOLIDAY2, 8), new AsaraBTevetEvent(new HDate(10, TEVET3, year), holidayDesc.ASARA_BTEVET, MINOR_FAST));
  }
  function addPesachSeasonHolidays(map, year, pesach) {
    const pesachAbs = pesach.abs();
    const haChodeshAbs = HDate.dayOnOrBefore(SAT, pesachAbs - 14);
    addToMap(map, new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, pesachAbs - 43)), holidayDesc.SHABBAT_SHEKALIM, SPECIAL_SHABBAT), new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, pesachAbs - 30)), holidayDesc.SHABBAT_ZACHOR, SPECIAL_SHABBAT), new HolidayEvent(new HDate(pesachAbs - (pesach.getDay() === TUE ? 33 : 31)), holidayDesc.TAANIT_ESTHER, MINOR_FAST), new HolidayEvent(new HDate(haChodeshAbs - 7), holidayDesc.SHABBAT_PARAH, SPECIAL_SHABBAT), new HolidayEvent(new HDate(haChodeshAbs), holidayDesc.SHABBAT_HACHODESH, SPECIAL_SHABBAT), new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, pesachAbs - 1)), holidayDesc.SHABBAT_HAGADOL, SPECIAL_SHABBAT), new HolidayEvent(
      // if the fast falls on Shabbat, move to Thursday
      pesach.prev().getDay() === SAT ? pesach.onOrBefore(THU) : new HDate(14, NISAN6, year),
      holidayDesc.TAANIT_BECHOROT,
      MINOR_FAST
    ));
  }
  function addLeilSelichot(map, year) {
    addToMap(map, new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, new HDate(1, TISHREI3, year + 1).abs() - 4)), holidayDesc.LEIL_SELICHOT, MINOR_HOLIDAY2, { emoji: "🕍" }));
  }
  function addPurimVariants(map, year, pesach) {
    if (pesach.getDay() === SUN) {
      addToMap(map, new HolidayEvent(new HDate(16, ADAR_II4, year), holidayDesc.PURIM_MESHULASH, MINOR_HOLIDAY2));
    }
    if (isLeapYear(year)) {
      addToMap(map, new HolidayEvent(new HDate(14, ADAR_I3, year), holidayDesc.PURIM_KATAN, MINOR_HOLIDAY2, { emoji: "🎭️" }), new HolidayEvent(new HDate(15, ADAR_I3, year), holidayDesc.SHUSHAN_PURIM_KATAN, MINOR_HOLIDAY2, { emoji: "🎭️" }));
    }
  }
  function addSummerFasts(map, year) {
    let tamuz17 = new HDate(17, TAMUZ3, year);
    let tamuz17attrs;
    if (tamuz17.getDay() === SAT) {
      tamuz17 = new HDate(18, TAMUZ3, year);
      tamuz17attrs = { observed: true };
    }
    addToMap(map, new HolidayEvent(tamuz17, holidayDesc.TZOM_TAMMUZ, MINOR_FAST, tamuz17attrs));
    let av9dt = new HDate(9, AV4, year);
    let av9title = holidayDesc.TISHA_BAV;
    let av9attrs;
    if (av9dt.getDay() === SAT) {
      av9dt = av9dt.next();
      av9attrs = { observed: true };
      av9title += " (observed)";
    }
    const av9abs = av9dt.abs();
    addToMap(map, new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, av9abs)), holidayDesc.SHABBAT_CHAZON, SPECIAL_SHABBAT), new HolidayEvent(av9dt.prev(), holidayDesc.EREV_TISHA_BAV, EREV2 | MAJOR_FAST2, av9attrs), new HolidayEvent(av9dt, av9title, MAJOR_FAST2, av9attrs), new HolidayEvent(new HDate(HDate.dayOnOrBefore(SAT, av9abs + 7)), holidayDesc.SHABBAT_NACHAMU, SPECIAL_SHABBAT));
  }
  function daysInPreviousMonth(month, year) {
    return month === NISAN6 ? daysInMonth(monthsInYear(year - 1), year - 1) : daysInMonth(month - 1, year);
  }
  function addRoshChodesh(map, year) {
    const numMonths = monthsInYear(year);
    for (let month = 1; month <= numMonths; month++) {
      const monthName = getMonthName(month, year);
      if (daysInPreviousMonth(month, year) === 30) {
        addToMap(map, new RoshChodeshEvent(new HDate(1, month, year), monthName));
        addToMap(map, new RoshChodeshEvent(new HDate(30, month - 1, year), monthName));
      } else if (month !== TISHREI3) {
        addToMap(map, new RoshChodeshEvent(new HDate(1, month, year), monthName));
      }
    }
  }
  function addYomKippurKatan(map, year) {
    const numMonths = monthsInYear(year);
    for (let month = IYYAR4; month <= numMonths; month++) {
      const nextMonth = month + 1;
      if (nextMonth === TISHREI3 || nextMonth === CHESHVAN4 || nextMonth === TEVET3) {
        continue;
      }
      let ykk2 = new HDate(29, month, year);
      const dow = ykk2.getDay();
      if (dow === FRI || dow === SAT) {
        ykk2 = ykk2.onOrBefore(THU);
      }
      const nextMonthName = getMonthName(nextMonth, year);
      addToMap(map, new YomKippurKatanEvent(ykk2, nextMonthName));
    }
  }
  function addBehab(map, year) {
    for (const month of [CHESHVAN4, IYYAR4]) {
      const roshChodesh = new HDate(1, month, year);
      let shabbos = new HDate(HDate.dayOnOrBefore(SAT, roshChodesh.abs() + 6));
      if (shabbos.abs() === roshChodesh.abs()) {
        shabbos = new HDate(shabbos.abs() + 7);
      }
      const fastDays = [2, 5, 9].map((offset) => new HDate(shabbos.abs() + offset));
      if (month === IYYAR4 && fastDays[2].getDate() === 14) {
        fastDays[2] = new HDate(17, IYYAR4, year);
      }
      for (const hd of fastDays) {
        addToMap(map, new HolidayEvent(hd, holidayDesc.TAANIT_BEHAB, MINOR_FAST | BEHAB));
      }
    }
  }
  function getHolidaysForYearByRd(year) {
    return getYearEntry(year).map;
  }
  function getHolidaysForYear_(year) {
    const entry = getYearEntry(year);
    let strMap = stringMapCache.get(entry);
    if (strMap === void 0) {
      strMap = /* @__PURE__ */ new Map();
      for (const [abs, events] of entry.map) {
        strMap.set(new HDate(abs).toString(), events);
      }
      stringMapCache.set(entry, strMap);
    }
    return strMap;
  }
  function getYearEntry(year) {
    const last = lastEntry;
    if (last?.year === year) {
      return last;
    }
    const entry = yearCache.get(year) ?? makeYearEntry(year);
    lastEntry = entry;
    return entry;
  }
  function makeYearEntry(year) {
    if (typeof year !== "number") {
      throw new TypeError(`bad Hebrew year: ${year}`);
    }
    if (year < 1 || year > 32658) {
      throw new RangeError(`Hebrew year ${year} out of range 1-32658`);
    }
    const RH2 = new HDate(1, TISHREI3, year);
    const pesach = new HDate(15, NISAN6, year);
    const map = /* @__PURE__ */ new Map();
    addStaticHolidays(map, year);
    addTishreiHolidays(map, year, RH2);
    addChanukahAndTevet(map, year);
    addPesachSeasonHolidays(map, year, pesach);
    addLeilSelichot(map, year);
    addPurimVariants(map, year, pesach);
    addToMap(map, ...modernHolidaysForYear(year));
    addSummerFasts(map, year);
    addRoshChodesh(map, year);
    addYomKippurKatan(map, year);
    addBehab(map, year);
    const sedra = getSedra(year, false);
    const beshalachHd = sedra.find(15);
    if (beshalachHd === null) {
      throw new Error(`Parashat Beshalach not found in year ${year}`);
    }
    addToMap(map, new HolidayEvent(beshalachHd, holidayDesc.SHABBAT_SHIRAH, SPECIAL_SHABBAT));
    const birkatHaChama = getBirkatHaChama(year);
    if (birkatHaChama !== void 0) {
      const hd = new HDate(birkatHaChama);
      addToMap(map, new HolidayEvent(hd, holidayDesc.BIRKAT_HACHAMAH, MINOR_HOLIDAY2, { emoji: "☀️" }));
    }
    for (const arr of map.values()) {
      arr.sort((a, b) => timeOfDay(a) - timeOfDay(b));
    }
    const entry = {
      year,
      map,
      startAbs: RH2.abs(),
      endAbs: hebrew2abs(year + 1, TISHREI3, 1) - 1
    };
    yearCache.set(year, entry);
    return entry;
  }
  var BIRKAT_HACHAMAH_CYCLE_DAYS = 10227;
  var BIRKAT_HACHAMAH_EPOCH_OFFSET = 1373429;
  var BIRKAT_HACHAMAH_REMAINDER = 172;
  function getBirkatHaChama(year) {
    const leap2 = isLeapYear(year);
    const startMonth = leap2 ? ADAR_II4 : NISAN6;
    const startDay = leap2 ? 20 : 1;
    const baseRd = hebrew2abs(year, startMonth, startDay);
    for (let day = 0; day <= 40; day++) {
      const abs = baseRd + day;
      const elapsed = abs + BIRKAT_HACHAMAH_EPOCH_OFFSET;
      if (elapsed % BIRKAT_HACHAMAH_CYCLE_DAYS === BIRKAT_HACHAMAH_REMAINDER) {
        return abs;
      }
    }
    return void 0;
  }
  function getHolidaysForYearArray(year, il) {
    const { map, startAbs, endAbs } = getYearEntry(year);
    const days = [];
    for (const abs of map.keys()) {
      if (abs >= startAbs && abs <= endAbs) {
        days.push(abs);
      }
    }
    days.sort((a, b) => a - b);
    const events = [];
    for (const abs of days) {
      for (const ev of map.get(abs)) {
        if (ev.observedIn(il)) {
          events.push(ev);
        }
      }
    }
    return events;
  }

  // node_modules/@hebcal/core/dist/esm/candles.js
  var { LIGHT_CANDLES: LIGHT_CANDLES2, LIGHT_CANDLES_TZEIS: LIGHT_CANDLES_TZEIS3 } = flags;
  var { FAST_BEGINS, FAST_ENDS } = holidayDesc;
  function makeCandleEvent(ev, hd, options, isFriday, isSaturday) {
    let havdalahTitle = false;
    let useHavdalahOffset = isSaturday;
    let mask = ev ? ev.mask : LIGHT_CANDLES2;
    if (ev !== void 0) {
      if (!isFriday) {
        if (ev.hasAnyFlag("LIGHT_CANDLES_TZEIS", "CHANUKAH_CANDLES")) {
          useHavdalahOffset = true;
        } else if (ev.hasFlag("YOM_TOV_ENDS")) {
          havdalahTitle = true;
          useHavdalahOffset = true;
        }
      }
    } else if (isSaturday) {
      havdalahTitle = true;
      mask = LIGHT_CANDLES_TZEIS3;
    }
    const offset = useHavdalahOffset ? Number(options.havdalahMins) : Number(options.candleLightingMins);
    const location = options.location;
    const useElevation = Boolean(options.useElevation);
    const zmanim = new Zmanim(location, hd, useElevation);
    const time = useHavdalahOffset && !offset ? zmanim.tzeit(options.havdalahDeg) : zmanim.sunsetOffset(offset, true);
    if (Number.isNaN(time.getTime())) {
      return void 0;
    }
    if (havdalahTitle) {
      return new HavdalahEvent(hd, mask, time, location, options.havdalahMins, ev, options);
    } else {
      mask = useHavdalahOffset ? mask & ~LIGHT_CANDLES2 | LIGHT_CANDLES_TZEIS3 : mask & ~LIGHT_CANDLES_TZEIS3 | LIGHT_CANDLES2;
      return new CandleLightingEvent(hd, mask, time, location, ev, options);
    }
  }
  var MINOR_FAST_END_MINUTES_IL = 15;
  function nonzero(val) {
    return typeof val === "number" && Number.isFinite(val) && val !== 0 ? val : void 0;
  }
  function makeFastStartTime(zmanim, options) {
    const fastStartMins = nonzero(options.fastStartMins);
    if (fastStartMins !== void 0) {
      return zmanim.sunriseOffset(-Math.abs(fastStartMins), true);
    }
    const fastStartDeg = nonzero(options.fastStartDeg);
    return zmanim.timeAtAngle(fastStartDeg === void 0 ? DEG_16_POINT_1 : Math.abs(fastStartDeg), true);
  }
  function makeFastEndTime(zmanim, isTishaBav, options) {
    if (isTishaBav) {
      const tishaBavEndMins = nonzero(options.tishaBavEndMins);
      if (tishaBavEndMins !== void 0) {
        return zmanim.sunsetOffset(Math.abs(tishaBavEndMins), true);
      }
      const tishaBavEndDeg = nonzero(options.tishaBavEndDeg);
      return zmanim.tzeit(tishaBavEndDeg === void 0 ? DEG_6_POINT_45 : Math.abs(tishaBavEndDeg));
    }
    const fastEndMins = options.fastEndMins;
    if (typeof fastEndMins === "number" && fastEndMins !== 0) {
      return zmanim.sunsetOffset(Math.abs(fastEndMins), true);
    }
    const fastEndDeg = options.fastEndDeg;
    if (typeof fastEndDeg === "number" && fastEndDeg !== 0) {
      return zmanim.tzeit(Math.abs(fastEndDeg));
    }
    if (options.il) {
      return zmanim.sunsetOffset(MINOR_FAST_END_MINUTES_IL, true);
    }
    return zmanim.tzeit(DEG_7_POINT_083);
  }
  var FastDayEvent = class extends HolidayEvent {
    constructor(linkedEvent, startEvent, endEvent) {
      super(linkedEvent.getDate(), linkedEvent.getDesc(), linkedEvent.mask);
      /** original event */
      __publicField(this, "linkedEvent");
      /** this will be a "Fast begins" event */
      __publicField(this, "startEvent");
      /** this will be a "Fast ends" event */
      __publicField(this, "endEvent");
      this.linkedEvent = linkedEvent;
      this.startEvent = startEvent;
      this.endEvent = endEvent;
    }
    render(locale) {
      return this.linkedEvent.render(locale);
    }
    renderBrief(locale) {
      return this.linkedEvent.renderBrief(locale);
    }
    urlDateSuffix() {
      return this.linkedEvent.urlDateSuffix();
    }
    url() {
      return this.linkedEvent.url();
    }
    getEmoji() {
      return this.linkedEvent.getEmoji();
    }
    getCategories() {
      return this.linkedEvent.getCategories();
    }
  };
  function makeFastStartEnd(ev, options) {
    const desc = ev.getDesc();
    if (desc === "Yom Kippur") {
      throw new RangeError("YK does not require this function");
    }
    const hd = ev.getDate();
    const dt = hd.greg();
    const location = options.location;
    const useElevation = Boolean(options.useElevation);
    const zmanim = new Zmanim(location, dt, useElevation);
    let startEvent;
    let endEvent;
    if (desc === "Erev Tish'a B'Av") {
      const sunset = zmanim.sunset();
      if (!Number.isNaN(sunset.getTime())) {
        startEvent = makeTimedEvent(ev, sunset, FAST_BEGINS, options);
      }
    } else if (desc.startsWith("Tish'a B'Av")) {
      const fastEnd = makeFastEndTime(zmanim, true, options);
      if (!Number.isNaN(fastEnd.getTime())) {
        endEvent = makeTimedEvent(ev, fastEnd, FAST_ENDS, options);
      }
    } else {
      const fastStart = makeFastStartTime(zmanim, options);
      if (!Number.isNaN(fastStart.getTime())) {
        startEvent = makeTimedEvent(ev, fastStart, FAST_BEGINS, options);
      }
      if (dt.getDay() !== 5 && !(hd.getDate() === 14 && hd.getMonth() === months.NISAN)) {
        const fastEnd = makeFastEndTime(zmanim, false, options);
        if (!Number.isNaN(fastEnd.getTime())) {
          endEvent = makeTimedEvent(ev, fastEnd, FAST_ENDS, options);
        }
      }
    }
    const ev2 = new FastDayEvent(ev, startEvent, endEvent);
    Object.assign(ev2, ev);
    return ev2;
  }
  function makeTimedEvent(ev, time, desc, options) {
    const location = options.location;
    const hd = ev.getDate();
    return new TimedEvent(hd, desc, ev.mask, time, location, ev, options);
  }
  var TimedChanukahEvent = class extends ChanukahEvent {
    /**
     * Normally created by {@link calendar} rather than directly.
     * @param ev the untimed Chanukah event this is derived from
     * @param eventTime time at which candles are lit
     * @param location location used to format the time
     */
    constructor(ev, eventTime, location) {
      super(ev.getDate(), ev.getDesc(), ev.mask, ev.chanukahDay);
      /** Time at which candles are lit, rounded to the nearest minute */
      __publicField(this, "eventTime");
      /** {@link eventTime} formatted for the event's location, e.g. `'4:31pm'` */
      __publicField(this, "eventTimeStr");
      /** Location used to calculate {@link eventTime} */
      __publicField(this, "location");
      this.eventTime = Zmanim.roundTime(eventTime);
      const timeFormat = location.getTimeFormatter();
      this.eventTimeStr = Zmanim.formatTime(this.eventTime, timeFormat);
      this.location = location;
      this.emoji = ev.emoji;
    }
  };
  function makeWeekdayChanukahCandleLighting(ev, options) {
    const hd = ev.getDate();
    const location = options.location;
    const useElevation = Boolean(options.useElevation);
    const zmanim = new Zmanim(location, hd.greg(), useElevation);
    const candleLightingTime = zmanim.beinHaShmashos();
    if (Number.isNaN(candleLightingTime.getTime())) {
      return null;
    }
    return new TimedChanukahEvent(ev, candleLightingTime, location);
  }

  // node_modules/@hebcal/core/dist/esm/KiddushLevanaEvent.js
  var LATEST_KIDDUSH_LEVANA = "Latest Kiddush Levana";
  var KiddushLevanaEvent = class extends TimedEvent {
    /**
     * Normally created by {@link calendar} rather than directly.
     * @param date Hebrew date the event occurs
     * @param eventTime latest time for Kiddush Levana, possibly adjusted
     * @param location geographic location used to format the time
     * @param molad the molad of the month
     * @param options optional; `locale` and `hour12` affect the formatted times
     * @param adjustedTo optional; why `eventTime` was moved earlier
     */
    constructor(date, eventTime, location, molad, options, adjustedTo) {
      super(date, LATEST_KIDDUSH_LEVANA, flags.KIDDUSH_LEVANA, eventTime, location, void 0, options);
      /** The molad of the month this event belongs to */
      __publicField(this, "molad");
      /**
       * Why the event time was moved earlier than the Maharil's time,
       * or `undefined` if it was not adjusted (apart from rounding down
       * to the minute).
       */
      __publicField(this, "adjustedTo");
      this.molad = molad;
      this.adjustedTo = adjustedTo;
    }
    getEmoji() {
      return "🌔";
    }
    getCategories() {
      return ["zmanim", "kiddushLevana"];
    }
  };
  function toDate(zdt) {
    return new Date(zdt.epochMilliseconds);
  }
  function toZdt(dt, tzid) {
    const millis = dt.getTime();
    if (Number.isNaN(millis)) {
      return null;
    }
    return Temporal.Instant.fromEpochMilliseconds(millis).toZonedDateTimeISO(tzid);
  }
  function floorMinute(zdt) {
    return zdt.round({ smallestUnit: "minute", roundingMode: "floor" });
  }
  function isShabbatOrChag(hd, il) {
    if (hd.getDay() === 6) {
      return true;
    }
    return isYomTov(hd, il);
  }
  function makeKiddushLevanaEvent(hyear, hmonth, options) {
    const location = options.location;
    const useElevation = Boolean(options.useElevation);
    const il = Boolean(options.il);
    const tzid = location.getTzid();
    for (let dd = 11; dd <= 16; dd++) {
      const hd = new HDate(dd, hmonth, hyear);
      const zmanim = new Zmanim(location, hd, useElevation);
      const unadjusted = zmanim.getSofZmanKidushLevanaBetweenMoldos();
      if (unadjusted === null) {
        continue;
      }
      const alos = toZdt(zmanim.alotHaShachar(), tzid);
      const tzeit = toZdt(zmanim.tzeit(), tzid);
      const zdt = zmanim.getSofZmanKidushLevanaBetweenMoldos(alos, tzeit);
      if (zdt === null) {
        return void 0;
      }
      const molad = new Molad(hyear, hmonth);
      const movedToAlot = zdt.epochMilliseconds !== unadjusted.epochMilliseconds;
      const nightOf = zdt.hour < 12 ? hd : hd.next();
      if (!isShabbatOrChag(nightOf, il)) {
        return new KiddushLevanaEvent(hd, toDate(floorMinute(zdt)), location, molad, options, movedToAlot ? "alot" : void 0);
      }
      let first = nightOf;
      while (isShabbatOrChag(first.prev(), il)) {
        first = first.prev();
      }
      const erev = first.prev();
      const erevZmanim = new Zmanim(location, erev, useElevation);
      const candleLighting = erevZmanim.sunsetOffset(Number(options.candleLightingMins), true);
      if (Number.isNaN(candleLighting.getTime())) {
        return void 0;
      }
      return new KiddushLevanaEvent(erev, candleLighting, location, molad, options, "candleLighting");
    }
    return void 0;
  }

  // node_modules/@hebcal/core/dist/esm/sefira.json.js
  var sefira = {
    "ps67lines": [
      "אֱלֹהִים יְחָנֵּנוּ וִיבָרְכֵנוּ יָאֵר־פָּנָיו אִתָּנוּ סֶלָה",
      "לָדַעַת בָּאָרֶץ דַּרְכֶּךָ בְּכָל־גּוֹיִם יְשׁוּעָתֶךָ",
      "יוֹדוּךָ עַמִּים אֱלֹהִים יוֹדוּךָ עַמִּים כֻּלָּם",
      "יִשְׂמְחוּ וִירַנְּנוּ לְאֻמִּים כִּי־תִשְׁפֹּט עַמִּים מִישׁוֹר וּלְאֻמִּים בָּאָרֶץ תַּנחֵם סֶלָה",
      "יוֹדוּךָ עַמִּים אֱלֹהִים יוֹדוּךָ עַמִּים כֻּלָּם",
      "אֶרֶץ נָתְנָה יְבוּלָהּ יְבָרְכֵנוּ אֱלֹהִים אֱלֹהֵינוּ",
      "יְבָרְכֵנוּ אֱלֹהִים וְיִירְאוּ אוֹתוֹ כָּל־אַפְסֵי־אָרֶץ"
    ],
    "lamnatzeachLetters": "ישמחווירננולאמיםכיתשפוטעמיםמישורולאמיםבארץתנחםסלה",
    "anaBekoach": [
      "אָנָּא",
      "בְּכֹחַ",
      "גְּדֻלַּת",
      "יְמִינְךָ",
      "תַּתִּיר",
      "צְרוּרָה",
      "אב״ג ית״ץ",
      "קַבֵּל",
      "רִנַּת",
      "עַמְּךָ",
      "שַׂגְּבֵנוּ",
      "טַהֲרֵנוּ",
      "נוֹרָא",
      "קר״ע שט״ן",
      "נָא",
      "גִבּוֹר",
      "דּוֹרְשֵׁי",
      "יִחוּדְךָ",
      "כְּבָבַת",
      "שָׁמְרֵם",
      "נג״ד יכ״ש",
      "בָּרְכֵם",
      "טַהֲרֵם",
      "רַחֲמֵי",
      "צִדְקָתְךָ",
      "תָּמִיד",
      "גָּמְלֵם",
      "בט״ר צת״ג",
      "חֲסִין",
      "קָדוֹשׁ",
      "בְּרֹב",
      "טוּבְךָ",
      "נַהֵל",
      "עֲדָתֶךָ",
      "חק״ב תנ״ע",
      "יָחִיד",
      "גֵּאֶה",
      "לְעַמְּךָ",
      "פְּנֵה",
      "זוֹכְרֵי",
      "קְדֻשָּׁתֶךָ",
      "יג״ל פז״ק",
      "שַׁוְעָתֵנוּ",
      "קַבֵּל",
      "וּשְׁמַע",
      "צַעֲקָתֵנוּ",
      "יוֹדֵעַ",
      "תַּעֲלוּמוֹת",
      "שק״ו צי״ת"
    ]
  };

  // node_modules/@hebcal/core/dist/esm/omer.js
  var sefirot = {
    en: {
      infix: "within ",
      infix26: "within ",
      words: [
        "",
        "Lovingkindness",
        "Might",
        "Beauty",
        "Eternity",
        "Splendor",
        "Foundation",
        "Majesty"
      ],
      pfxWords: null
    },
    he: {
      infix: null,
      infix26: null,
      words: ["", "חֶֽסֶד", "גְּבוּרָה", "תִּפְאֶֽרֶת", "נֶּֽצַח", "הוֹד", "יְּסוֹד", "מַלְכוּת"],
      pfxWords: [
        "",
        "שֶׁבְּחֶֽסֶד",
        "שֶׁבִּגְבוּרָה",
        "שֶׁבְּתִפְאֶֽרֶת",
        "שֶׁבְּנֶֽצַח",
        "שֶׁבְּהוֹד",
        "שֶׁבִּיְסוֹד",
        "שֶׁבְּמַלְכוּת"
      ]
    },
    translit: {
      infix: "sheb'",
      infix26: "shebi",
      words: [
        "",
        "Chesed",
        "Gevurah",
        "Tiferet",
        "Netzach",
        "Hod",
        "Yesod",
        "Malkhut"
      ],
      pfxWords: null
    }
  };
  function checkDay(omerDay) {
    if (omerDay < 1 || omerDay > 49) {
      throw new RangeError(`Invalid Omer day ${omerDay}`);
    }
  }
  function getWeeks(omerDay) {
    const weekNum = Math.floor((omerDay - 1) / 7) + 1;
    const daysWithinWeeks = omerDay % 7 || 7;
    return [weekNum, daysWithinWeeks];
  }
  function omerTodayIsEn(omerDay) {
    const [weekNumber, daysWithinWeeks] = getWeeks(omerDay);
    const totalDaysStr = omerDay === 1 ? "day" : "days";
    let str = `Today is ${omerDay} ${totalDaysStr}`;
    if (weekNumber > 1 || omerDay === 7) {
      const day7 = daysWithinWeeks === 7;
      const numWeeks = day7 ? weekNumber : weekNumber - 1;
      const weeksStr = numWeeks === 1 ? "week" : "weeks";
      str += `, which are ${numWeeks} ${weeksStr}`;
      if (!day7) {
        const daysStr = daysWithinWeeks === 1 ? "day" : "days";
        str += ` and ${daysWithinWeeks} ${daysStr}`;
      }
    }
    return `${str} of the Omer`;
  }
  var tens = ["", "עֲשָׂרָה", "עֶשְׂרִים", "שְׁלוֹשִׁים", "אַרְבָּעִים"];
  var ones = [
    "",
    "אֶחָד",
    "שְׁנַיִם",
    "שְׁלוֹשָׁה",
    "אַרְבָּעָה",
    "חֲמִשָּׁה",
    "שִׁשָּׁה",
    "שִׁבְעָה",
    "שְׁמוֹנָה",
    "תִּשְׁעָה"
  ];
  var shnei = "שְׁנֵי";
  var yamim = "יָמִים";
  var shneiYamim = `${shnei} ${yamim}`;
  var shavuot = "שָׁבוּעוֹת";
  var yom = "יוֹם";
  var yomEchad = `${yom} ${ones[1]}`;
  var asar = "עָשָׂר";
  function omerTodayIsHe(omerDay) {
    const ten = Math.floor(omerDay / 10);
    const one = omerDay % 10;
    let str = "הַיּוֹם ";
    if (omerDay === 11) {
      str += `אַחַד ${asar}`;
    } else if (omerDay === 12) {
      str += `שְׁנֵים ${asar}`;
    } else if (12 < omerDay && omerDay < 20) {
      str += `${ones[one]} ${asar}`;
    } else if (omerDay > 9) {
      str += ones[one];
      if (one) {
        str += " ";
        str += ten === 3 ? "וּ" : "וְ";
      }
    }
    if (omerDay > 2) {
      if (omerDay > 20 || omerDay === 10 || omerDay === 20) {
        str += tens[ten];
      }
      if (omerDay < 11) {
        str += `${ones[one]} ${yamim} `;
      } else {
        str += ` ${yom} `;
      }
    } else if (omerDay === 1) {
      str += `${yomEchad} `;
    } else {
      str += `${shneiYamim} `;
    }
    if (omerDay > 6) {
      str = str.trim();
      str += ", שֶׁהֵם ";
      const weeks = Math.floor(omerDay / 7);
      const days = omerDay % 7;
      if (weeks > 2) {
        str += `${ones[weeks]} ${shavuot} `;
      } else if (weeks === 1) {
        str += `שָׁבֽוּעַ ${ones[1]} `;
      } else {
        str += `${shnei} ${shavuot} `;
      }
      if (days) {
        if (days === 2 || days === 3) {
          str += "וּ";
        } else if (days === 5) {
          str += "וַ";
        } else {
          str += "וְ";
        }
        if (days > 2) {
          str += `${ones[days]} ${yamim} `;
        } else if (days === 1) {
          str += `${yomEchad} `;
        } else {
          str += `${shneiYamim} `;
        }
      }
    }
    str += "לָעֽוֹמֶר";
    return str.normalize();
  }
  var anaBekoach = sefira.anaBekoach;
  var ps67lines = sefira.ps67lines;
  var lamnatzeach = ps67lines.flatMap((x) => x.split(/[ ־]/));
  var lamnatzeachLetters = sefira.lamnatzeachLetters.split("");
  var OmerEvent = class extends Event {
    /**
     * Constructs an Omer event for a given day (1–49).
     *
     * Throws `RangeError` if `omerDay` is outside 1–49.
     * @param date Hebrew date this Omer day is counted on (the evening of)
     * @param omerDay day of the Omer, 1 through 49
     */
    constructor(date, omerDay) {
      super(date, `Omer ${omerDay}`, flags.OMER_COUNT);
      __publicField(this, "weekNumber");
      __publicField(this, "daysWithinWeeks");
      __publicField(this, "omer");
      checkDay(omerDay);
      [this.weekNumber, this.daysWithinWeeks] = getWeeks(omerDay);
      this.omer = omerDay;
    }
    /**
     * Returns the Sefirah pairing associated with this Omer day —
     * one of the seven lower Sefirot within another, calculated as
     * `day-within-week` of `week-within-cycle`. For example, on day 8
     * (week 2, day 1):
     *  * חֶֽסֶד שֶׁבִּגְבוּרָה
     *  * Chesed shebiGevurah
     *  * Lovingkindness within Might
     * @example
     * import {OmerEvent, HDate, months} from '@hebcal/core';
     * const day8 = new OmerEvent(new HDate(23, months.NISAN, 5784), 8);
     * day8.sefira('en');        // 'Lovingkindness within Might'
     * day8.sefira('he');        // 'חֶֽסֶד שֶׁבִּגְבוּרָה'
     * day8.sefira('translit');  // 'Chesed shebiGevurah'
     * @param lang `en` (English), `he` (Hebrew with nikud), or `translit` (Hebrew in Sephardic transliteration)
     * @returns a string such as `Lovingkindness within Might` or `חֶֽסֶד שֶׁבִּגְבוּרָה`
     */
    sefira(lang = "en") {
      if (lang !== "he" && lang !== "translit") {
        lang = "en";
      }
      const [weekNum, daysWithinWeeks] = getWeeks(this.omer);
      const config = sefirot[lang];
      const { pfxWords, words } = config;
      const week = pfxWords ? pfxWords[weekNum] : words[weekNum];
      const dayWithinWeek = words[daysWithinWeeks];
      const infix = pfxWords ? "" : weekNum === 2 || weekNum === 6 ? config.infix26 : config.infix;
      return `${dayWithinWeek} ${infix}${week}`.normalize();
    }
    /**
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      const isHebrewLocale = Locale.isHebrewLocale(locale);
      const omer = this.omer;
      const nth = isHebrewLocale ? gematriya(omer) : Locale.ordinal(omer, locale);
      return `${nth} ${Locale.gettext("day of the Omer", locale)}`;
    }
    /**
     * Returns translation of "Omer day 22" without ordinal numbers.
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      return `${Locale.gettext("Omer", locale)} ${Locale.gettext("day", locale)} ${this.omer}`;
    }
    /**
     * Returns an emoji number symbol with a circle, for example `㊲`
     *  from the “Enclosed CJK Letters and Months” block of the Unicode standard
     * @returns a single Unicode character from `①` through `㊾`
     */
    getEmoji() {
      if (typeof this.emoji === "string")
        return this.emoji;
      let codePoint;
      const omerDay = this.omer;
      if (omerDay <= 20) {
        codePoint = 9312 + omerDay - 1;
      } else if (omerDay <= 35) {
        codePoint = 12881 + omerDay - 21;
      } else {
        codePoint = 12977 + omerDay - 36;
      }
      return String.fromCodePoint(codePoint);
    }
    /**
     * Number of *completed* weeks of the Omer. On day 7 this returns `1`; on
     * day 8 it also returns `1`, because the second week is still in progress.
     * Pair with {@link getDaysWithinWeeks} to render "N weeks and M days".
     */
    getWeeks() {
      const day7 = this.daysWithinWeeks === 7;
      return day7 ? this.weekNumber : this.weekNumber - 1;
    }
    /**
     * Day within the current week, from `1` through `7`.
     */
    getDaysWithinWeeks() {
      return this.daysWithinWeeks;
    }
    /**
     * Returns a sentence with that evening's omer count
     * @example
     * import {OmerEvent, HDate, months} from '@hebcal/core';
     * const ev = new OmerEvent(new HDate(25, months.NISAN, 5784), 10);
     * ev.getTodayIs('en');
     * // => 'Today is 10 days, which are 1 week and 3 days of the Omer'
     * ev.getTodayIs('he');
     * // => 'הַיּוֹם עֲשָׂרָה יָמִים, שֶׁהֵם שָׁבֽוּעַ אֶחָד וּשְׁלוֹשָׁה יָמִים לָעֽוֹמֶר'
     * @param locale locale name; Hebrew locales (`he`, `he-x-NoNikud`) produce
     *  the Hebrew formula, anything else produces English. Defaults to `en`
     *  when empty.
     */
    getTodayIs(locale) {
      locale = (locale || "en").toLowerCase();
      const isHebrew = Locale.isHebrewLocale(locale);
      const str = isHebrew ? omerTodayIsHe(this.omer) : omerTodayIsEn(this.omer);
      if (locale === "he-x-nonikud") {
        return Locale.hebrewStripNikkud(str);
      }
      return str;
    }
    /**
     * Returns a `https://www.hebcal.com/omer/...` URL, or `undefined` for Hebrew
     * years outside `[5513, 6260]` (roughly Gregorian 1752–2499).
     */
    url() {
      const year = this.getDate().getFullYear();
      if (year < 5513 || year > 6260) {
        return void 0;
      }
      return `https://www.hebcal.com/omer/${year}/${this.omer}`;
    }
    /**
     * Returns the word from Psalm 67 (לַמְנַצֵּחַ, "Lamnatzeach") corresponding
     * to this Omer day. Psalm 67 contains 49 words (excluding its opening verse),
     * one for each day of the Omer. The words are taken from verses 2–8, split on
     * spaces and maqef (־).
     * @returns a Hebrew word from Psalm 67
     * @example
     * const ev = new OmerEvent(new HDate(16, 'Nisan', 5785), 1);
     * ev.getLamnatzeachWord(); // 'אֱלֹהִים' (day 1, first word of verse 2)
     * @example
     * const ev = new OmerEvent(new HDate(3, 'Sivan', 5785), 49);
     * ev.getLamnatzeachWord(); // 'אָרֶץ' (day 49, last word of verse 8)
     */
    getLamnatzeachWord() {
      return lamnatzeach[this.omer - 1];
    }
    /**
     * Returns the letter from verse 5 of Psalm 67 corresponding to this Omer day.
     * Verse 5 (יִשְׂמְחוּ וִירַנְּנוּ לְאֻמִּים…) contains exactly 49 letters,
     * one for each day of the Omer, and is used as a Kabbalistic meditation during
     * the counting.
     * @returns a single Hebrew letter from verse 5 of Psalm 67
     * @example
     * const ev = new OmerEvent(new HDate(16, 'Nisan', 5785), 1);
     * ev.getLamnatzeachLetter(); // 'י' (day 1, first letter of verse 5)
     * @example
     * const ev = new OmerEvent(new HDate(3, 'Sivan', 5785), 49);
     * ev.getLamnatzeachLetter(); // 'ה' (day 49, last letter of verse 5)
     */
    getLamnatzeachLetter() {
      return lamnatzeachLetters[this.omer - 1];
    }
    /**
     * Returns the word from the Ana BeKoach prayer (אָנָּא בְּכֹחַ) corresponding
     * to this Omer day. Ana BeKoach is a 42-word Kabbalistic prayer whose initial
     * letters spell out the 42-letter name of God. The prayer has 7 verses of
     * 6 words each; the 7th entry of each group is the abbreviation of the acrostic
     * letters for that verse (e.g. `אב״ג ית״ץ` for verse 1). Together the 49
     * entries (7 verses × 7 entries) align with the 49 days of the Omer, connecting
     * each day to one of the lower seven Sefirot within a Sefirah.
     * @returns a Hebrew word or verse-abbreviation string from Ana BeKoach
     * @example
     * const ev = new OmerEvent(new HDate(16, 'Nisan', 5785), 1);
     * ev.getAnaBekoachWord(); // 'אָנָּא' (day 1, first word of verse 1)
     * @example
     * const ev = new OmerEvent(new HDate(22, 'Nisan', 5785), 7);
     * ev.getAnaBekoachWord(); // 'אב״ג ית״ץ' (day 7, acrostic abbreviation for verse 1)
     * @example
     * const ev = new OmerEvent(new HDate(3, 'Sivan', 5785), 49);
     * ev.getAnaBekoachWord(); // 'שק״ו צי״ת' (day 49, acrostic abbreviation for verse 7)
     */
    getAnaBekoachWord() {
      return anaBekoach[this.omer - 1].normalize();
    }
  };

  // node_modules/@hebcal/core/dist/esm/tachanun.js
  function range2(start, end) {
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }
  var NONE = {
    shacharit: false,
    mincha: false,
    allCongs: false
  };
  function tachanun(hdate, il) {
    return tachanun0(hdate, il, true);
  }
  function tachanun0(hdate, il, checkNext) {
    const year = hdate.yy;
    const dates = tachanunYear(year, il);
    const abs = hdate.abs();
    if (dates.none.includes(abs)) {
      return NONE;
    }
    const dow = hdate.getDay();
    const ret = {
      shacharit: false,
      mincha: false,
      allCongs: false
    };
    if (!dates.some.includes(abs)) {
      ret.allCongs = true;
    }
    if (dow !== 6) {
      ret.shacharit = true;
    }
    const tomorrow = abs + 1;
    if (checkNext && !dates.yesPrev.includes(tomorrow)) {
      const tmp = tachanun0(new HDate(tomorrow), il, false);
      ret.mincha = tmp.shacharit;
    } else {
      ret.mincha = dow !== 5;
    }
    if (ret.allCongs && !ret.mincha && !ret.shacharit) {
      return NONE;
    }
    return ret;
  }
  function tachanunYear(year, il) {
    const leap2 = isLeapYear(year);
    const numMonths = monthsInYear(year);
    let av9dt = new HDate(9, months.AV, year);
    if (av9dt.getDay() === 6) {
      av9dt = av9dt.next();
    }
    let shushPurim = new HDate(15, months.ADAR_II, year);
    if (shushPurim.getDay() === 6) {
      shushPurim = shushPurim.next();
    }
    const none = [
      new HDate(2, months.TISHREI, year)
      // Rosh Hashana II
    ].concat(
      // Rosh Chodesh - 1st of every month. Also includes RH day 1 (1 Tishrei)
      range2(1, numMonths).map((month) => new HDate(1, month, year)),
      // Rosh Chodesh - 30th of months that have one
      range2(1, numMonths).filter((month) => daysInMonth(month, year) === 30).map((month) => new HDate(30, month, year)),
      // entire month of Nisan
      range2(1, daysInMonth(months.NISAN, year)).map((mday) => new HDate(mday, months.NISAN, year)),
      new HDate(18, months.IYYAR, year),
      // Lag BaOmer
      // Rosh Chodesh Sivan thru Isru Chag
      range2(1, 8 - (il ? 1 : 0)).map((mday) => new HDate(mday, months.SIVAN, year)),
      av9dt,
      // Tisha B'Av
      new HDate(15, months.AV, year),
      // Tu B'Av
      new HDate(29, months.ELUL, year),
      // Erev Rosh Hashanah
      // Erev Yom Kippur thru Isru Chag
      range2(9, 24 - (il ? 1 : 0)).map((mday) => new HDate(mday, months.TISHREI, year)),
      // Chanukah: 8 days, 25 Kislev thru 2 or 3 Tevet (Kislev 31+ normalizes into Tevet)
      range2(25, 32).map((mday) => new HDate(mday, months.KISLEV, year)),
      new HDate(15, months.SHVAT, year),
      // Tu BiShvat
      new HDate(14, months.ADAR_II, year),
      // Purim
      shushPurim,
      leap2 ? new HDate(14, months.ADAR_I, year) : []
      // Purim Katan
    );
    const some = [
      new HDate(14, months.IYYAR, year)
      // Pesach Sheini
    ].concat(
      // Until 14 Sivan
      range2(1, 13).map((mday) => new HDate(mday, months.SIVAN, year)),
      // Until after Rosh Chodesh Cheshvan
      range2(20, 31).map((mday) => new HDate(mday, months.TISHREI, year)),
      // Yom HaAtzma'ut, which changes based on day of week
      year >= 5708 ? dateYomHaZikaron(year).next() : [],
      // Yom Yerushalayim
      year >= 5727 ? new HDate(28, months.IYYAR, year) : []
    );
    const yesPrev = [
      new HDate(29, months.ELUL, year - 1),
      // Erev Rosh Hashanah
      new HDate(9, months.TISHREI, year),
      // Erev Yom Kippur
      new HDate(14, months.IYYAR, year)
      // Pesach Sheini
    ];
    return {
      none: none.map((hd) => hd.abs()).sort((a, b) => a - b),
      some: some.map((hd) => hd.abs()).sort((a, b) => a - b),
      yesPrev: yesPrev.map((hd) => hd.abs()).sort((a, b) => a - b)
    };
  }

  // node_modules/@hebcal/core/dist/esm/hallel.js
  var NONE2 = 0;
  var HALF = 1;
  var WHOLE = 2;
  function hallel(hdate, il) {
    const mm = hdate.getMonth();
    const dd = hdate.getDate();
    switch (mm) {
      case months.TISHREI:
        if (dd >= 15 && dd <= (il ? 22 : 23)) {
          return WHOLE;
        }
        break;
      case months.KISLEV:
        if (dd >= 25) {
          return WHOLE;
        }
        break;
      case months.TEVET: {
        const lastDay = shortKislev(hdate.getFullYear()) ? 3 : 2;
        if (dd <= lastDay) {
          return WHOLE;
        }
        break;
      }
      case months.NISAN:
        if (dd === 15 || dd === 16 && !il) {
          return WHOLE;
        }
        if (dd >= 16 && dd <= (il ? 21 : 22)) {
          return HALF;
        }
        break;
      case months.IYYAR: {
        const year = hdate.getFullYear();
        if (dd === 28 && year >= 5727) {
          return WHOLE;
        }
        const yomHaZikaron = dateYomHaZikaron(year);
        if (yomHaZikaron !== null && dd === yomHaZikaron.getDate() + 1) {
          return WHOLE;
        }
        break;
      }
      case months.SIVAN:
        if (dd === 6 || dd === 7 && !il) {
          return WHOLE;
        }
        break;
    }
    if (dd === 30 || dd === 1 && mm !== months.TISHREI) {
      return HALF;
    }
    return NONE2;
  }

  // node_modules/@hebcal/core/dist/esm/parshaName.js
  function renderParshaName(parsha, locale) {
    let name = Locale.gettext(parsha[0], locale);
    if (parsha.length === 2) {
      const hyphen = Locale.isHebrewLocale(locale) ? "־" : "-";
      name += hyphen + Locale.gettext(parsha[1], locale);
    }
    name = smartApostrophe(name);
    return `${Locale.gettext("Parashat", locale)} ${name}`.normalize();
  }

  // node_modules/@hebcal/core/dist/esm/ParshaEvent.js
  var ParshaEvent = class extends Event {
    /**
     * Normally created by {@link calendar} (via `options.sedrot`)
     * rather than directly.
     * @param parsha result from {@link Sedra.lookup}
     * @throws {TypeError} if called with anything other than exactly one argument
     * @throws {TypeError} if `parsha` is not a valid {@link SedraResult} — it must
     *   have an `HDate` and one or two parsha names
     */
    constructor(parsha) {
      if (arguments.length !== 1) {
        throw new TypeError(`ParshaEvent constructor takes a single SedraResult argument; got ${arguments.length} arguments`);
      }
      if (typeof parsha !== "object" || parsha === null || !Array.isArray(parsha.parsha) || parsha.parsha.length === 0 || parsha.parsha.length > 2 || !HDate.isHDate(parsha.hdate)) {
        throw new TypeError(`Invalid SedraResult argument: ${JSON.stringify(parsha)}`);
      }
      const desc = `Parashat ${parsha.parsha.join("-")}`;
      super(parsha.hdate, desc, flags.PARSHA_HASHAVUA);
      /** The parsha name(s) and date this event was constructed from */
      __publicField(this, "p");
      this.p = parsha;
    }
    /**
     * @param [locale] Optional locale name (i.e: `'he'`, `'fr'`). Defaults to empty locale.
     */
    render(locale) {
      return renderParshaName(this.p.parsha, locale);
    }
    basename() {
      return this.p.parsha.join("-");
    }
    url() {
      const year = this.greg().getFullYear();
      if (year < 1752 || year > 2499) {
        return void 0;
      }
      const dt = this.urlDateSuffix();
      const url = `https://www.hebcal.com/sedrot/${urlFriendly(this.basename())}-${dt}`;
      return this.p.il ? `${url}?i=on` : url;
    }
    /**
     * The date portion of {@link url}, as `YYYYMMDD` — a parsha name recurs every
     * year, so the full date is needed to identify the reading.
     */
    urlDateSuffix() {
      const isoDate = isoDateString(this.greg());
      return isoDate.replaceAll("-", "");
    }
    /** convenience function for compatibility with previous implementation */
    get parsha() {
      return this.p.parsha;
    }
  };

  // node_modules/@hebcal/core/dist/esm/getStartAndEnd.js
  var { TISHREI: TISHREI4 } = months;
  function getAbs(d2) {
    if (typeof d2 === "number")
      return d2;
    if (isDate(d2))
      return greg2abs(d2);
    if (HDate.isHDate(d2))
      return d2.abs();
    throw new TypeError(`Invalid date type: ${d2}`);
  }
  function getYear(options) {
    if (options.year !== void 0) {
      return Number(options.year);
    }
    return options.isHebrewYear ? new HDate().getFullYear() : (/* @__PURE__ */ new Date()).getFullYear();
  }
  var MAX_NUM_YEARS = 2e3;
  function getStartAndEnd(options) {
    const { start: start0, end: end0 } = options;
    if (start0 === void 0 !== (end0 === void 0)) {
      throw new TypeError("options.start requires options.end");
    }
    if (start0 !== void 0 && end0 !== void 0) {
      const start = getAbs(start0);
      const end = getAbs(end0);
      if (end - start > 365 * MAX_NUM_YEARS) {
        throw new RangeError(`Date range exceeds ${MAX_NUM_YEARS} years`);
      }
      return [start, end];
    }
    const isHebrewYear = Boolean(options.isHebrewYear);
    const theYear = getYear(options);
    if (Number.isNaN(theYear)) {
      throw new RangeError(`Invalid year ${options.year}`);
    }
    if (isHebrewYear && theYear < 1) {
      throw new RangeError(`Invalid Hebrew year ${theYear}`);
    }
    const theMonth = getMonth(options);
    const numYears = Number(options.numYears) || 1;
    if (numYears > MAX_NUM_YEARS) {
      throw new RangeError(`options.numYears exceeds ${MAX_NUM_YEARS}`);
    }
    if (isHebrewYear) {
      return startEndHebrew(theMonth, theYear, numYears);
    } else {
      return startEndGregorian(theMonth, theYear, numYears);
    }
  }
  function getMonth(options) {
    if (options.month) {
      if (options.isHebrewYear) {
        return HDate.monthNum(options.month);
      }
      if (typeof options.month === "number") {
        return options.month;
      }
    }
    return Number.NaN;
  }
  function startEndGregorian(theMonth, theYear, numYears) {
    const gregMonth = theMonth ? theMonth - 1 : 0;
    const startGreg = new Date(theYear, gregMonth, 1);
    if (theYear < 100) {
      startGreg.setFullYear(theYear);
    }
    const startAbs = greg2abs(startGreg);
    let endAbs;
    if (theMonth) {
      endAbs = startAbs + daysInGregMonth(theMonth, theYear) - 1;
    } else {
      const endYear = theYear + numYears;
      const endGreg = new Date(endYear, 0, 1);
      if (endYear < 100) {
        endGreg.setFullYear(endYear);
      }
      endAbs = greg2abs(endGreg) - 1;
    }
    return [startAbs, endAbs];
  }
  function startEndHebrew(theMonth, theYear, numYears) {
    const startDate10 = new HDate(1, theMonth || TISHREI4, theYear);
    let startAbs = startDate10.abs();
    const endAbs = theMonth ? startAbs + startDate10.daysInMonth() : new HDate(1, TISHREI4, theYear + numYears).abs() - 1;
    if (!theMonth && theYear > 1) {
      startAbs--;
    }
    return [startAbs, endAbs];
  }

  // node_modules/@hebcal/core/dist/esm/DailyLearning.js
  var cals = /* @__PURE__ */ new Map();
  var DailyLearning = class {
    /**
     * Registers a new learning calendar.
     *
     * The provided function is called whenever a caller asks for an event
     * from this calendar; if no learning occurs that day (e.g. the date is
     * before the cycle's start) it should return `null`.
     * @example
     * DailyLearning.addCalendar(
     *   'myCalendar',
     *   (hd, il) => new Event(hd, 'Today\'s learning', 0),
     *   new HDate(1, 'Tishrei', 5780),
     * );
     * @param name case insensitive
     * @param calendar a function that returns an `Event` or `null`
     * @param startDate the first date for which this calendar is valid
     */
    static addCalendar(name, calendar2, startDate10) {
      if (typeof calendar2 !== "function") {
        throw new TypeError(`Invalid calendar function: ${calendar2}`);
      }
      cals.set(name.toLowerCase(), { fn: calendar2, startDate: startDate10 });
    }
    /**
     * Returns the learning event for the given date from the named calendar,
     * or `null` if there is no learning that day (or the named calendar is
     * not registered).
     * @example
     * import '@hebcal/learning';
     * import {DailyLearning, HDate, months} from '@hebcal/core';
     * DailyLearning.lookup('dafYomi', new HDate(15, months.CHESHVAN, 5784), false);
     * @param name case insensitive
     * @param hd Hebrew Date
     * @param il true for Israel, false for Diaspora
     */
    static lookup(name, hd, il) {
      const cal = cals.get(name.toLowerCase());
      return cal ? cal.fn(hd, il) : null;
    }
    /**
     * Returns the first Hebrew date for which the named learning calendar
     * is valid (as registered by {@link addCalendar}), or `undefined` if the
     * calendar was not registered with a start date or is not registered at all.
     * @param name case insensitive
     */
    static getStartDate(name) {
      return cals.get(name.toLowerCase())?.startDate;
    }
    /**
     * Returns `true` if a learning calendar with the given name has been
     * registered via {@link addCalendar}.
     * @param name case insensitive
     */
    static has(name) {
      return cals.has(name.toLowerCase());
    }
    /**
     * Returns the (lower-cased) names of all currently-registered learning
     * calendars.
     */
    static getCalendars() {
      return [...cals.keys()];
    }
  };

  // node_modules/@hebcal/core/dist/esm/MevarchimChodeshEvent.js
  var mevarchimChodeshStr = "Shabbat Mevarchim Chodesh";
  var MevarchimChodeshEvent = class extends Event {
    /**
     * Constructs Mevarchim haChodesh event
     * @param date Hebrew date event occurs
     * @param monthName Hebrew month name (not translated)
     * @param memo text for the event memo. When falsy, a memo announcing the
     *   molad of the upcoming month is generated automatically
     * @param locale Optional locale name
     */
    constructor(date, monthName, memo, locale) {
      super(date, `${mevarchimChodeshStr} ${monthName}`, flags.SHABBAT_MEVARCHIM);
      __publicField(this, "monthName");
      this.monthName = Locale.gettext(monthName, locale);
      if (memo) {
        this.memo = memo;
      } else {
        const hyear = date.getFullYear();
        const hmonth = date.getMonth();
        const monNext = hmonth === monthsInYear(hyear) ? months.NISAN : hmonth + 1;
        const molad = new Molad(hyear, monNext);
        this.memo = molad.render("en", { hour12: false });
      }
    }
    basename() {
      return this.getDesc();
    }
    /**
     * Returns (translated) description of this event
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    render(locale) {
      const monthName0 = Locale.gettext(this.monthName, locale);
      const monthName = smartApostrophe(monthName0);
      return `${Locale.gettext(mevarchimChodeshStr, locale)} ${monthName}`;
    }
    /**
     * Returns (translated) description of this event
     * @param [locale] Optional locale name (defaults to empty locale)
     */
    renderBrief(locale) {
      const str = this.render(locale);
      const space = str.indexOf(" ");
      return str.substring(space + 1);
    }
  };

  // node_modules/@hebcal/core/dist/esm/calendar.js
  function calendar(options = {}) {
    return calendarImpl(options);
  }
  function calendarImpl(options, allowSparse) {
    options = { ...options };
    const hasUserMask = typeof options.mask === "number";
    options.mask = getMaskFromOptions(options);
    checkCandleOptions(options);
    const location = options.location = options.location || defaultLocation;
    const il = options.il = options.il || location.getIsrael() || false;
    if (options.locale) {
      const locale = options.locale;
      if (locale && typeof locale !== "string") {
        throw new TypeError(`Invalid options.locale: ${locale}`);
      }
      if (!Locale.hasLocale(locale)) {
        throw new TypeError(`Locale '${locale}' not found; did you forget to import @hebcal/locales?`);
      }
    } else if (options.ashkenazi) {
      options.locale = "ashkenazi";
    } else {
      options.locale = "en";
    }
    const evts = [];
    let sedra;
    let holidaysYear;
    let beginOmer = -1;
    let endOmer = -1;
    let currentYear = -1;
    let yearStartAbs = 0;
    let yearEndAbs = -1;
    let kiddushLevanaMonth = -1;
    let kiddushLevanaEv;
    const startAndEnd = getStartAndEnd(options);
    warnUnrecognizedOptions(options);
    const startAbs = startAndEnd[0];
    const endAbs = startAndEnd[1];
    const startGreg = abs2greg(startAbs);
    const startGregYear = startGreg.getFullYear();
    if (startGregYear < 100 || startGregYear > 9999) {
      options.candlelighting = false;
      options.sedrot = false;
      options.dailyLearning = {};
    }
    const visit = !needsEveryDay(options) ? makeSparseDays(startAbs, endAbs, options) : void 0;
    for (let abs = startAbs; abs <= endAbs; abs++) {
      if (visit !== void 0 && visit[abs - startAbs] === 0) {
        continue;
      }
      const hd = abs >= yearStartAbs && abs <= yearEndAbs && holidaysYear.get(abs)?.[0]?.getDate() || new HDate(abs);
      const hyear = hd.getFullYear();
      if (hyear !== currentYear) {
        currentYear = hyear;
        holidaysYear = getHolidaysForYearByRd(currentYear);
        yearStartAbs = hebrew2abs(hyear, months.TISHREI, 1);
        yearEndAbs = hebrew2abs(hyear + 1, months.TISHREI, 1) - 1;
        if (options.sedrot) {
          sedra = getSedra(currentYear, il);
        }
        if (options.omer) {
          beginOmer = hebrew2abs(currentYear, NISAN7, 16);
          endOmer = hebrew2abs(currentYear, SIVAN4, 5);
        }
      }
      const prevEventsLength = evts.length;
      const dow = hd.getDay();
      const isFriday = dow === FRI2;
      const isSaturday = dow === SAT2;
      let candlesEv;
      const holidays0 = holidaysYear.get(abs) || [];
      const holidays = holidays0.filter((ev) => ev.observedIn(il));
      if (options.sedrot && isSaturday) {
        const parsha0 = sedra.lookup(abs);
        if (!parsha0.chag) {
          evts.push(new ParshaEvent(parsha0));
        }
      }
      if (isSaturday && (options.molad || options.shabbatMevarchim)) {
        evts.push(...makeMoladAndMevarchimChodesh(hd, options));
      }
      for (const ev of holidays) {
        candlesEv = appendHolidayAndRelated(candlesEv, evts, ev, options, isFriday, isSaturday, hasUserMask);
      }
      const mm = hd.getMonth();
      const dd = hd.getDate();
      if (isFriday && options.candlelighting && mm === months.NISAN && dd === 13) {
        const biurEv = makeBiurChametzEvent(hd, options);
        if (biurEv) {
          evts.push(biurEv);
        }
      }
      if (options.yizkor) {
        if (mm === months.TISHREI && (dd === 10 || dd === 22) || mm === NISAN7 && dd === (il ? 21 : 22) || mm === SIVAN4 && dd === (il ? 6 : 7)) {
          const linkedEvent = holidays[0];
          const ev = new Event(hd, holidayDesc.YIZKOR, flags.YIZKOR, {
            emoji: "🕯️",
            linkedEvent
          });
          evts.push(ev);
        }
      }
      const dailyLearning = options.dailyLearning;
      let numDailyLearning = 0;
      if (typeof dailyLearning === "object" && dailyLearning !== null) {
        const events = makeDailyLearning(hd, dailyLearning, il);
        numDailyLearning = events.length;
        if (numDailyLearning) {
          evts.push(...events);
        }
      }
      if (options.omer && abs >= beginOmer && abs <= endOmer) {
        const omer = abs - beginOmer + 1;
        const omerEv = makeOmerEvent(hd, omer, options);
        evts.push(omerEv);
      }
      if (!candlesEv && options.candlelighting && (isFriday || isSaturday)) {
        candlesEv = makeCandleEvent(void 0, hd, options, isFriday, isSaturday);
        if (isFriday && candlesEv && sedra) {
          const parsha = sedra.lookup(abs);
          if (!parsha.chag) {
            const pe = new ParshaEvent(parsha);
            candlesEv.memo = pe.render(options.locale);
          } else {
            candlesEv.memo = Locale.gettext(parsha.parsha[0], options.locale);
          }
        }
      }
      if (candlesEv instanceof HavdalahEvent && (options.havdalahMins === 0 || options.havdalahDeg === 0)) {
        candlesEv = void 0;
      }
      if (candlesEv) {
        evts.push(candlesEv);
      }
      if (options.kiddushLevanaMaharil && dd >= 9 && dd <= 17) {
        const monthKey = hyear * 100 + mm;
        if (monthKey !== kiddushLevanaMonth) {
          kiddushLevanaMonth = monthKey;
          kiddushLevanaEv = makeKiddushLevanaEvent(hyear, mm, options);
        }
        if (kiddushLevanaEv?.getDate().abs() === abs) {
          evts.push(kiddushLevanaEv);
        }
      }
      sortByTimeOfDay(evts, prevEventsLength);
      if (options.addHebrewDates || options.addHebrewDatesForEvents && prevEventsLength !== evts.length - numDailyLearning) {
        const e2 = new HebrewDateEvent(hd);
        if (prevEventsLength === evts.length) {
          evts.push(e2);
        } else {
          evts.splice(prevEventsLength, 0, e2);
        }
      }
    }
    return evts;
  }
  var FRI2 = 5;
  var SAT2 = 6;
  function needsEveryDay(options) {
    if (options.candlelighting || options.sedrot || options.omer || options.addHebrewDates || options.addHebrewDatesForEvents || options.kiddushLevanaMaharil || options.yizkor) {
      return true;
    }
    const dailyLearning = options.dailyLearning;
    return typeof dailyLearning === "object" && dailyLearning !== null && Object.values(dailyLearning).some(Boolean);
  }
  function makeSparseDays(startAbs, endAbs, options) {
    const visit = new Uint8Array(endAbs - startAbs + 1);
    const startYear = new HDate(startAbs).getFullYear();
    const endYear = new HDate(endAbs).getFullYear();
    for (let hy = startYear; hy <= endYear; hy++) {
      const lo = Math.max(startAbs, hebrew2abs(hy, months.TISHREI, 1));
      const hi = Math.min(endAbs, hebrew2abs(hy + 1, months.TISHREI, 1) - 1);
      for (const abs of getHolidaysForYearByRd(hy).keys()) {
        if (abs >= lo && abs <= hi) {
          visit[abs - startAbs] = 1;
        }
      }
    }
    if (options.molad || options.shabbatMevarchim) {
      const firstSat = HDate.dayOnOrBefore(SAT2, startAbs + 6);
      for (let abs = firstSat; abs <= endAbs; abs += 7) {
        visit[abs - startAbs] = 1;
      }
    }
    return visit;
  }
  var { NISAN: NISAN7, SIVAN: SIVAN4, ELUL: ELUL3 } = months;
  var { LIGHT_CANDLES: LIGHT_CANDLES3, YOM_TOV_ENDS: YOM_TOV_ENDS2, CHUL_ONLY: CHUL_ONLY2, IL_ONLY: IL_ONLY3, LIGHT_CANDLES_TZEIS: LIGHT_CANDLES_TZEIS4, CHANUKAH_CANDLES: CHANUKAH_CANDLES2, MINOR_FAST: MINOR_FAST2, SPECIAL_SHABBAT: SPECIAL_SHABBAT2, MODERN_HOLIDAY: MODERN_HOLIDAY2, MAJOR_FAST: MAJOR_FAST3, ROSH_CHODESH, PARSHA_HASHAVUA, DAF_YOMI, MISHNA_YOMI, NACH_YOMI, YERUSHALMI_YOMI, OMER_COUNT, SHABBAT_MEVARCHIM, MINOR_HOLIDAY: MINOR_HOLIDAY3, EREV: EREV3, CHOL_HAMOED: CHOL_HAMOED2, YOM_KIPPUR_KATAN, YIZKOR, BEHAB: BEHAB2, KIDDUSH_LEVANA } = flags;
  var unrecognizedAlreadyWarned = /* @__PURE__ */ new Set();
  var RECOGNIZED_OPTIONS = {
    location: 1,
    year: 1,
    isHebrewYear: 1,
    month: 1,
    numYears: 1,
    start: 1,
    end: 1,
    candlelighting: 1,
    candleLightingMins: 1,
    havdalahMins: 1,
    havdalahDeg: 1,
    fastEndDeg: 1,
    fastEndMins: 1,
    fastStartDeg: 1,
    fastStartMins: 1,
    tishaBavEndDeg: 1,
    tishaBavEndMins: 1,
    sedrot: 1,
    il: 1,
    noMinorFast: 1,
    noModern: 1,
    shabbatMevarchim: 1,
    noRoshChodesh: 1,
    noSpecialShabbat: 1,
    noHolidays: 1,
    omer: 1,
    molad: 1,
    ashkenazi: 1,
    locale: 1,
    addHebrewDates: 1,
    addHebrewDatesForEvents: 1,
    mask: 1,
    yomKippurKatan: 1,
    behab: 1,
    hour12: 1,
    dailyLearning: 1,
    useElevation: 1,
    yizkor: 1,
    kiddushLevanaMaharil: 1
  };
  var recognizedKeys = new Set(Object.keys(RECOGNIZED_OPTIONS));
  function warnUnrecognizedOptions(options) {
    for (const k of Object.keys(options)) {
      if (!recognizedKeys.has(k) && !unrecognizedAlreadyWarned.has(k)) {
        console.warn(`Ignoring unrecognized HebrewCalendar option: ${k}`);
        unrecognizedAlreadyWarned.add(k);
      }
    }
    if (options.dailyLearning) {
      for (const [k, val] of Object.entries(options.dailyLearning)) {
        const name = dailyLearningName(k, val);
        if (!unrecognizedAlreadyWarned.has(k) && !DailyLearning.has(name)) {
          console.warn(`Ignoring unrecognized DailyLearning calendar: ${k}`);
          unrecognizedAlreadyWarned.add(k);
        }
      }
    }
  }
  var israelCityOffset = {
    Jerusalem: 40,
    Haifa: 30,
    "Zikhron Ya'aqov": 30,
    "Zikhron Ya'akov": 30,
    "Zikhron Yaakov": 30,
    "Zichron Ya'akov": 30,
    "Zichron Yaakov": 30
  };
  var geoIdCandleOffset = {
    "281184": 40,
    // Jerusalem
    "294801": 30,
    // Haifa
    "293067": 30
    // Zikhron Yaakov
  };
  function checkCandleOptions(options) {
    if (!options.candlelighting && !options.kiddushLevanaMaharil) {
      return;
    }
    const location = options.location;
    if (location === void 0 || !(location instanceof Location)) {
      const name = options.candlelighting ? "candlelighting" : "kiddushLevanaMaharil";
      throw new TypeError(`options.${name} requires valid options.location`);
    }
    const min0 = options.candleLightingMins;
    let min = typeof min0 === "number" && !Number.isNaN(min0) ? Math.trunc(min0) : 18;
    if (location.getIsrael() && Math.abs(min) === 18) {
      min = overrideIsraelCandleMins(location);
    }
    options.candleLightingMins = -1 * Math.abs(min);
    if (!options.candlelighting) {
      return;
    }
    assertMutuallyExclusive(options, "havdalahMins", "havdalahDeg");
    assertMutuallyExclusive(options, "fastEndDeg", "fastEndMins");
    assertMutuallyExclusive(options, "fastStartDeg", "fastStartMins");
    assertMutuallyExclusive(options, "tishaBavEndDeg", "tishaBavEndMins");
    if (typeof options.havdalahMins === "number") {
      options.havdalahMins = Math.trunc(Math.abs(options.havdalahMins));
    } else if (typeof options.havdalahDeg === "number") {
      options.havdalahDeg = Math.abs(options.havdalahDeg);
    } else {
      options.havdalahDeg = DEG_8_POINT_5;
    }
    if (typeof options.fastEndDeg === "number") {
      options.fastEndDeg = Math.abs(options.fastEndDeg);
    }
    if (typeof options.fastEndMins === "number") {
      options.fastEndMins = Math.trunc(Math.abs(options.fastEndMins));
    }
    if (typeof options.fastStartDeg === "number") {
      options.fastStartDeg = Math.abs(options.fastStartDeg);
    }
    if (typeof options.fastStartMins === "number") {
      options.fastStartMins = Math.trunc(Math.abs(options.fastStartMins));
    }
    if (typeof options.tishaBavEndDeg === "number") {
      options.tishaBavEndDeg = Math.abs(options.tishaBavEndDeg);
    }
    if (typeof options.tishaBavEndMins === "number") {
      options.tishaBavEndMins = Math.trunc(Math.abs(options.tishaBavEndMins));
    }
  }
  function assertMutuallyExclusive(options, a, b) {
    if (typeof options[a] === "number" && typeof options[b] === "number") {
      throw new TypeError(`options.${a} and options.${b} are mutually exclusive`);
    }
  }
  function overrideIsraelCandleMins(location) {
    const geoid = location.getGeoId();
    if (geoid) {
      const offset = geoIdCandleOffset[geoid];
      if (typeof offset === "number") {
        return offset;
      }
    }
    const shortName = location.getShortName();
    if (shortName) {
      const offset = israelCityOffset[shortName];
      if (typeof offset === "number") {
        return offset;
      }
    }
    return 20;
  }
  function getMaskFromOptions(options) {
    if (typeof options.mask === "number") {
      return setOptionsFromMask(options);
    }
    const il = options.il || options.location?.getIsrael() || false;
    let mask = 0;
    if (!options.noHolidays) {
      mask |= ROSH_CHODESH | YOM_TOV_ENDS2 | MINOR_FAST2 | SPECIAL_SHABBAT2 | MODERN_HOLIDAY2 | MAJOR_FAST3 | MINOR_HOLIDAY3 | EREV3 | CHOL_HAMOED2 | LIGHT_CANDLES3 | LIGHT_CANDLES_TZEIS4 | CHANUKAH_CANDLES2;
    }
    if (options.candlelighting) {
      mask |= LIGHT_CANDLES3 | LIGHT_CANDLES_TZEIS4 | YOM_TOV_ENDS2;
    }
    if (options.noRoshChodesh) {
      mask &= ~ROSH_CHODESH;
    }
    if (options.noModern) {
      mask &= ~MODERN_HOLIDAY2;
    }
    if (options.noMinorFast) {
      mask &= ~MINOR_FAST2;
    }
    if (options.noSpecialShabbat) {
      mask &= ~SPECIAL_SHABBAT2;
      mask &= ~SHABBAT_MEVARCHIM;
    }
    if (il) {
      mask |= IL_ONLY3;
    } else {
      mask |= CHUL_ONLY2;
    }
    if (options.sedrot) {
      mask |= PARSHA_HASHAVUA;
    }
    if (options.omer) {
      mask |= OMER_COUNT;
    }
    if (options.shabbatMevarchim) {
      mask |= SHABBAT_MEVARCHIM;
    }
    if (options.yomKippurKatan) {
      mask |= YOM_KIPPUR_KATAN;
    }
    if (options.behab) {
      mask |= BEHAB2;
    }
    if (options.yizkor) {
      mask |= YIZKOR;
    }
    if (options.kiddushLevanaMaharil) {
      mask |= KIDDUSH_LEVANA;
    }
    const dailyLearning = options.dailyLearning;
    if (typeof dailyLearning === "object" && dailyLearning !== null) {
      if (dailyLearning.dafYomi) {
        mask |= DAF_YOMI;
      }
      if (dailyLearning.mishnaYomi) {
        mask |= MISHNA_YOMI;
      }
      if (dailyLearning.nachYomi) {
        mask |= NACH_YOMI;
      }
      if (dailyLearning.yerushalmi) {
        mask |= YERUSHALMI_YOMI;
      }
    }
    return mask;
  }
  var defaultLocation = new Location(0, 0, false, "UTC");
  function setOptionsFromMask(options) {
    const m = options.mask || 0;
    if (m & ROSH_CHODESH)
      delete options.noRoshChodesh;
    if (m & MODERN_HOLIDAY2)
      delete options.noModern;
    if (m & MINOR_FAST2)
      delete options.noMinorFast;
    if (m & SPECIAL_SHABBAT2)
      delete options.noSpecialShabbat;
    if (m & PARSHA_HASHAVUA)
      options.sedrot = true;
    if (m & (DAF_YOMI | MISHNA_YOMI | NACH_YOMI | YERUSHALMI_YOMI)) {
      options.dailyLearning = options.dailyLearning || {};
      if (m & DAF_YOMI) {
        options.dailyLearning.dafYomi = true;
      }
      if (m & MISHNA_YOMI) {
        options.dailyLearning.mishnaYomi = true;
      }
      if (m & NACH_YOMI) {
        options.dailyLearning.nachYomi = true;
      }
      if (m & YERUSHALMI_YOMI) {
        options.dailyLearning.yerushalmi = 1;
      }
    }
    if (m & OMER_COUNT)
      options.omer = true;
    if (m & SHABBAT_MEVARCHIM)
      options.shabbatMevarchim = true;
    if (m & YOM_KIPPUR_KATAN)
      options.yomKippurKatan = true;
    if (m & BEHAB2)
      options.behab = true;
    if (m & YIZKOR)
      options.yizkor = true;
    if (m & KIDDUSH_LEVANA)
      options.kiddushLevanaMaharil = true;
    return m;
  }
  function compareTimeOfDay(a, b) {
    const diff = timeOfDay(a) - timeOfDay(b);
    if (diff !== 0) {
      return diff;
    }
    if (a instanceof TimedEvent && b instanceof TimedEvent) {
      return a.eventTime.getTime() - b.eventTime.getTime();
    }
    return 0;
  }
  function sortByTimeOfDay(events, start) {
    if (events.length - start < 2) {
      return;
    }
    const today = events.splice(start);
    today.sort(compareTimeOfDay);
    events.push(...today);
  }
  function appendHolidayAndRelated(candlesEv, events, ev, options, isFriday, isSaturday, hasUserMask) {
    const il = options.il || false;
    if (!ev.observedIn(il)) {
      return candlesEv;
    }
    const eFlags = ev.mask;
    const isYomKippurKatan = ev.hasFlag("YOM_KIPPUR_KATAN");
    const isBehab = ev.hasFlag("BEHAB");
    if (!options.yomKippurKatan && isYomKippurKatan || !options.behab && isBehab || options.noModern && ev.hasFlag("MODERN_HOLIDAY")) {
      return candlesEv;
    }
    if (options.candlelighting && ev.getDesc() === holidayDesc.EREV_PESACH) {
      const evts = makeErevPesachChametzEvents(ev, options);
      if (evts.length) {
        events.push(...evts);
      }
    }
    const isMajorFast = ev.hasFlag("MAJOR_FAST");
    const isMinorFast = ev.hasFlag("MINOR_FAST");
    const isChanukah = ev.hasFlag("CHANUKAH_CANDLES");
    const hasCandles = ev.hasAnyFlag("LIGHT_CANDLES", "LIGHT_CANDLES_TZEIS", "CHANUKAH_CANDLES", "YOM_TOV_ENDS");
    let fastEv;
    if (options.candlelighting && (isMajorFast || isMinorFast) && ev.getDesc() !== holidayDesc.YOM_KIPPUR) {
      ev = fastEv = makeFastStartEnd(ev, options);
      if (fastEv.startEvent && (isMajorFast || isMinorFast && !options.noMinorFast)) {
        events.push(fastEv.startEvent);
      }
    }
    if (eFlags & Number(options.mask) || !eFlags && !hasUserMask) {
      if (options.candlelighting && hasCandles) {
        const hd = ev.getDate();
        candlesEv = makeCandleEvent(ev, hd, options, isFriday, isSaturday);
        if (isChanukah && candlesEv && !options.noHolidays) {
          const chanukahEv = makeWeekdayChanukahCandleLighting(ev, options);
          if (chanukahEv) {
            if (isFriday || isSaturday) {
              chanukahEv.eventTime = candlesEv.eventTime;
              chanukahEv.eventTimeStr = candlesEv.eventTimeStr;
            }
            ev = chanukahEv;
          }
          candlesEv = void 0;
        }
      }
      if (!options.noHolidays || options.yomKippurKatan && isYomKippurKatan || options.behab && isBehab) {
        events.push(ev);
      }
    }
    if ((isMajorFast || isMinorFast && !options.noMinorFast) && fastEv?.endEvent) {
      events.push(fastEv.endEvent);
    }
    return candlesEv;
  }
  function makeMoladAndMevarchimChodesh(hd, options) {
    const evts = [];
    const hmonth = hd.getMonth();
    const hdate = hd.getDate();
    if (hmonth !== ELUL3 && hdate >= 23 && hdate <= 29) {
      const hyear = hd.getFullYear();
      const monNext = hmonth === monthsInYear(hyear) ? NISAN7 : hmonth + 1;
      if (options.molad) {
        evts.push(new MoladEvent(hd, hyear, monNext, options));
      }
      if (options.shabbatMevarchim) {
        const nextMonthName = getMonthName(monNext, hyear);
        const molad = new Molad(hyear, monNext);
        const memo = molad.render(options.locale, options);
        evts.push(new MevarchimChodeshEvent(hd, nextMonthName, memo, options.locale));
      }
    }
    return evts;
  }
  function dailyLearningName(key, val) {
    if (key === "yerushalmi") {
      return val === 2 ? "yerushalmi-schottenstein" : "yerushalmi-vilna";
    }
    return key;
  }
  function makeDailyLearning(hd, dailyLearning, il) {
    const evts = [];
    for (const [key, val] of Object.entries(dailyLearning)) {
      if (val) {
        const name = dailyLearningName(key, val);
        const learningEv = DailyLearning.lookup(name, hd, il);
        if (learningEv) {
          evts.push(learningEv);
        }
      }
    }
    return evts;
  }
  function makeOmerEvent(hd, omerDay, options) {
    const omerEv = new OmerEvent(hd, omerDay);
    if (options.candlelighting) {
      const location = options.location;
      const zmanim = new Zmanim(location, hd.prev(), false);
      const tzeit = zmanim.tzeit(DEG_7_POINT_083);
      if (!Number.isNaN(tzeit.getTime())) {
        omerEv.alarm = tzeit;
      }
    }
    return omerEv;
  }
  function makeErevPesachChametzEvents(erevPesachEv, options) {
    const evts = [];
    const location = options.location;
    const useElevation = Boolean(options.useElevation);
    const hd = erevPesachEv.getDate();
    const zmanim = new Zmanim(location, hd, useElevation);
    const zmanAchilas = zmanim.sofZmanTfilla();
    if (Number.isNaN(zmanAchilas.getTime())) {
      return [];
    }
    const zmanAchilasEv = new TimedEvent(hd, holidayDesc.SOF_ZMAN_ACHILAT_CHAMETZ, 0, zmanAchilas, location, void 0, options);
    zmanAchilasEv.emoji = "🍞";
    evts.push(zmanAchilasEv);
    if (hd.getDay() !== SAT2) {
      const biurEv = makeBiurChametzEvent(hd, options);
      if (biurEv) {
        evts.push(biurEv);
      }
    }
    return evts;
  }
  function makeBiurChametzEvent(hd, options) {
    const location = options.location;
    const useElevation = Boolean(options.useElevation);
    const zmanim = new Zmanim(location, hd, useElevation);
    const time = zmanim.sofZmanBiurChametzGRA();
    if (Number.isNaN(time.getTime())) {
      return void 0;
    }
    const biurChametzEv = new TimedEvent(hd, holidayDesc.BIUR_CHAMETZ, 0, time, location, void 0, options);
    biurChametzEv.emoji = "🔥";
    return biurChametzEv;
  }

  // node_modules/@hebcal/core/dist/esm/hebcal.js
  var HebrewCalendar = class {
    constructor() {
    }
    /**
     * Calculates holidays and other Hebrew calendar events based on {@link CalOptions}.
     *
     * Each holiday is represented by an {@link Event} object which includes a date,
     * a description, flags and optional attributes.
     * If given no options, returns holidays for the Diaspora for the current Gregorian year.
     *
     * This is a convenience wrapper around the standalone {@link calendar} function.
     * See {@link calendar} for the complete list of supported options, the
     * candle-lighting and Havdalah defaults, and notes on locales.
     *
     * @example
     * import {HebrewCalendar, Location} from '@hebcal/core';
     * const options: CalOptions = {
     *   year: 1981,
     *   isHebrewYear: false,
     *   candlelighting: true,
     *   location: Location.lookup('San Francisco'),
     *   sedrot: true,
     *   omer: true,
     * };
     * const events = HebrewCalendar.calendar(options);
     * for (const ev of events) {
     *   const hd = ev.getDate();
     *   const date = hd.greg();
     *   console.log(date.toLocaleDateString(), ev.render('en'), hd.toString());
     * }
     */
    static calendar(options = {}) {
      return calendar(options);
    }
    /**
     * Calculates a birthday or anniversary (non-yahrzeit).
     * Returns `undefined` when `hyear` precedes the original year of `gdate`.
     *
     * When `hyear` is the original year, the original date is returned unchanged —
     * a "0th birthday" is a meaningful thing to ask for. This differs from
     * {@link getYahrzeit}, which returns `undefined` for the original year,
     * because a yahrzeit only has meaning from the first anniversary onward.
     *
     * Hebcal uses the algorithm defined in "Calendrical Calculations"
     * by Edward M. Reingold and Nachum Dershowitz.
     *
     * The birthday of someone born in Adar of an ordinary year or Adar II of
     * a leap year is also always in the last month of the year, be that Adar
     * or Adar II. The birthday in an ordinary year of someone born during the
     * first 29 days of Adar I in a leap year is on the corresponding day of Adar;
     * in a leap year, the birthday occurs in Adar I, as expected.
     *
     * Someone born on the thirtieth day of Marcheshvan, Kislev, or Adar I
     * has his birthday postponed until the first of the following month in
     * years where that day does not occur. [Calendrical Calculations p. 111]
     * @example
     * import {HebrewCalendar} from '@hebcal/core';
     * const dt = new Date(2014, 2, 2); // '2014-03-02' == '30 Adar I 5774'
     * const hd = HebrewCalendar.getBirthdayOrAnniversary(5780, dt); // '1 Nisan 5780'
     * console.log(hd.greg().toLocaleDateString('en-US')); // '3/26/2020'
     * @param hyear Hebrew year
     * @param gdate Gregorian or Hebrew date of event
     * @returns anniversary occurring in `hyear`
     */
    static getBirthdayOrAnniversary(hyear, gdate) {
      return birthdayOrAnniversary(hyear, gdate);
    }
    /**
     * Calculates yahrzeit.
     * `hyear` must be after original `gdate` of death.
     * Returns `undefined` when requested year preceeds or is same as original year.
     *
     * Hebcal uses the algorithm defined in "Calendrical Calculations"
     * by Edward M. Reingold and Nachum Dershowitz.
     *
     * The customary anniversary date of a death is more complicated and depends
     * also on the character of the year in which the first anniversary occurs.
     * There are several cases:
     *
     * * If the date of death is Marcheshvan 30, the anniversary in general depends
     *   on the first anniversary; if that first anniversary was not Marcheshvan 30,
     *   use the day before Kislev 1.
     * * If the date of death is Kislev 30, the anniversary in general again depends
     *   on the first anniversary — if that was not Kislev 30, use the day before
     *   Tevet 1.
     * * If the date of death is Adar II, the anniversary is the same day in the
     *   last month of the Hebrew year (Adar or Adar II).
     * * If the date of death is Adar I 30, the anniversary in a Hebrew year that
     *   is not a leap year (in which Adar only has 29 days) is the last day in
     *   Shevat.
     * * In all other cases, use the normal (that is, same month number) anniversary
     *   of the date of death. [Calendrical Calculations p. 113]
     * @example
     * import {HebrewCalendar} from '@hebcal/core';
     * const dt = new Date(2014, 2, 2); // '2014-03-02' == '30 Adar I 5774'
     * const hd = HebrewCalendar.getYahrzeit(5780, dt); // '30 Sh\'vat 5780'
     * console.log(hd.greg().toLocaleDateString('en-US')); // '2/25/2020'
     * @param hyear Hebrew year
     * @param gdate Gregorian or Hebrew date of death
     * @returns anniversary occurring in hyear
     */
    static getYahrzeit(hyear, gdate) {
      return yahrzeit(hyear, gdate);
    }
    /**
     * Lower-level holidays interface, which returns a `Map` of `Event`s indexed by
     * `HDate.toString()`. These events are not filtered by Israel vs. Diaspora
     * holiday scheme; use {@link Event.observedIn} to do that.
     *
     * Includes Rosh Chodesh, fasts, Yom Kippur Katan, Special Shabbatot, etc.,
     * but does not generate candle-lighting times, Torah readings, or Omer days.
     * The result is cached in an internal LRU.
     * @example
     * import {HebrewCalendar} from '@hebcal/core';
     * const map = HebrewCalendar.getHolidaysForYear(5784);
     * for (const [hdStr, events] of map.entries()) {
     *   for (const ev of events) {
     *     console.log(hdStr, ev.getDesc());
     *   }
     * }
     * @param year Hebrew year
     */
    static getHolidaysForYear(year) {
      return getHolidaysForYear_(year);
    }
    /**
     * Returns a sorted array of holidays observed during the given Hebrew year.
     *
     * Events are pre-filtered by Israel vs. Diaspora schedule, so callers do not
     * need to inspect `flags.IL_ONLY` / `flags.CHUL_ONLY` themselves.
     * Includes Rosh Chodesh, fasts, modern holidays, special Shabbatot, etc.,
     * but does not generate candle-lighting times, Torah readings, or Omer days.
     * @example
     * import {HebrewCalendar} from '@hebcal/core';
     * const events = HebrewCalendar.getHolidaysForYearArray(5784, false);
     * console.log(events[0].getDesc()); // 'Rosh Hashana 5784'
     * @param year Hebrew year
     * @param il use the Israeli schedule for holidays
     */
    static getHolidaysForYearArray(year, il) {
      return getHolidaysForYearArray(year, il);
    }
    /**
     * Returns an array of holiday Events that occur on the given date,
     * or `undefined` if no holidays occur that day.
     *
     * When `il` is omitted, both Diaspora-only and Israel-only events are
     * returned; pass `true` or `false` to filter to a single schedule.
     * @example
     * import {HebrewCalendar, HDate, months} from '@hebcal/core';
     * const hd = new HDate(15, months.NISAN, 5784);
     * const events = HebrewCalendar.getHolidaysOnDate(hd, false);
     * console.log(events?.map(ev => ev.getDesc())); // ['Pesach I']
     * @param date Hebrew Date, Gregorian date, or absolute R.D. day number
     * @param [il] use the Israeli schedule for holidays
     */
    static getHolidaysOnDate(date, il) {
      return getHolidaysOnDate(date, il);
    }
    /**
     * Returns `true` if Eruv Tavshilin should be prepared on the given date.
     *
     * Eruv Tavshilin is prepared when a Yom Tov falls on Friday (so cooking
     * for Shabbat that begins Friday night may continue from Yom Tov into
     * Shabbat). This requires the day before to be a weekday (Wednesday or
     * Thursday), the following Friday to be Yom Tov, and the day after Friday
     * (Shabbat) to also be a sacred day.
     * @example
     * import {HebrewCalendar} from '@hebcal/core';
     * // Wednesday October 16, 2024 is Erev Sukkot 5785. In the Diaspora,
     * // Sukkot I falls on Thursday and Sukkot II on Friday, so Eruv
     * // Tavshilin is prepared on Wednesday:
     * HebrewCalendar.eruvTavshilin(new Date(2024, 9, 16), false); // true
     * // In Israel there is only one day of Yom Tov, so Friday is a weekday:
     * HebrewCalendar.eruvTavshilin(new Date(2024, 9, 16), true); // false
     * @param date Gregorian or Hebrew date to test
     * @param il use the Israeli holiday schedule
     */
    static eruvTavshilin(date, il) {
      const dow = date.getDay();
      if (dow < 3 || dow > 4) {
        return false;
      }
      const today = new HDate(date);
      const friday = today.after(5);
      const tomorrow = today.next();
      return isYomTov(friday, il) && !isYomTov(today, il) && isYomTov(tomorrow, il);
    }
    /**
     * Helper function to format a 24-hour (00:00-23:59) time string in either
     * 12-hour US format (e.g. `"8:13pm"`) or keep it in 24-hour format (e.g.
     * `"20:13"`) for any other locale or country.
     *
     * The locale (and therefore default behavior) is derived from
     * `options.location` / `options.locale`. The `options.hour12` override
     * takes precedence: if `false`, locale is ignored and the result is always
     * 24-hour; if `true`, locale is ignored and the result is always 12-hour.
     * @example
     * import {HebrewCalendar, Location} from '@hebcal/core';
     * const opts = {location: Location.lookup('Chicago')};
     * HebrewCalendar.reformatTimeStr('20:30', 'pm', opts);          // '8:30pm'
     * HebrewCalendar.reformatTimeStr('20:30', 'pm', {hour12: false}); // '20:30'
     * @param timeStr - original time like "20:30"
     * @param suffix - "p" or "pm" or " P.M.". Add leading space if you want it
     * @param options optional; `location`, `locale` and `hour12` are consulted
     */
    static reformatTimeStr(timeStr, suffix, options) {
      return reformatTimeStr(timeStr, suffix, options);
    }
    /**
     * Returns the semantic version string of the `@hebcal/core` package
     * (e.g. `"6.8.2"`). Useful for logging or feature detection.
     */
    static version() {
      return version;
    }
    /**
     * Convenience function to create an instance of {@link Sedra} or reuse a
     * previously created and cached instance for the same year + schedule.
     *
     * Use this in preference to `new Sedra(...)` when calling repeatedly,
     * since an internal LRU cache (~120 entries) avoids recomputing the
     * keviyah-specific reading pattern.
     * @example
     * import {HebrewCalendar, HDate} from '@hebcal/core';
     * const sedra = HebrewCalendar.getSedra(5784, false);
     * const result = sedra.lookup(new HDate(15, 'Cheshvan', 5784));
     * console.log(result.parsha); // ['Vayera']
     * @param hyear Hebrew year
     * @param il Use Israel sedra schedule (`false` for Diaspora)
     */
    static getSedra(hyear, il) {
      return getSedra(hyear, il);
    }
    /**
     * Determines which form of Hallel (if any) is recited on a given Hebrew date:
     * 0 (none), 1 (half Hallel), or 2 (whole Hallel).
     * See {@link hallel} for details.
     * @example
     * import {HebrewCalendar, HDate, months} from '@hebcal/core';
     * HebrewCalendar.hallel(new HDate(25, months.KISLEV, 5784), false); // 2 (Chanukah)
     * HebrewCalendar.hallel(new HDate(1, months.SHVAT, 5784), false);   // 1 (Rosh Chodesh)
     * HebrewCalendar.hallel(new HDate(2, months.SHVAT, 5784), false);   // 0
     * @param hdate Hebrew date to test
     * @param il use the Israeli holiday schedule
     * @returns 0 for no Hallel, 1 for half Hallel, 2 for whole Hallel
     */
    static hallel(hdate, il) {
      return hallel(hdate, il);
    }
    /**
     * Return details on what Tachanun (or Tzidchatcha on Shabbat) is said on `hdate`.
     *
     * Tachanun is not said on Rosh Chodesh, the month of Nisan, Lag Baomer,
     * Rosh Chodesh Sivan until Isru Chag, Tisha B'av, 15 Av, Erev Rosh Hashanah,
     * Rosh Hashanah, Erev Yom Kippur until after Simchat Torah, Chanukah,
     * Tu B'shvat, Purim and Shushan Purim, and Purim and Shushan Purim Katan.
     *
     * In some congregations Tachanun is not said until from Rosh Chodesh Sivan
     * until 14th Sivan, Sukkot until after Rosh Chodesh Cheshvan, Pesach Sheini,
     * Yom Ha'atzmaut, and Yom Yerushalayim.
     *
     * Tachanun is not said at Mincha on days before it is not said at Shacharit.
     *
     * Tachanun is not said at Shacharit on Shabbat, but is at Mincha, usually.
     * @example
     * import {HebrewCalendar, HDate, months} from '@hebcal/core';
     * // Regular weekday — Tachanun is said at both services
     * HebrewCalendar.tachanun(new HDate(4, months.SHVAT, 5784), false);
     * // => { shacharit: true, mincha: true, allCongs: true }
     *
     * // Friday 2 Sh'vat — said at Shacharit, but not at Mincha (erev Shabbat)
     * HebrewCalendar.tachanun(new HDate(2, months.SHVAT, 5784), false);
     * // => { shacharit: true, mincha: false, allCongs: true }
     *
     * // Rosh Chodesh — no Tachanun
     * HebrewCalendar.tachanun(new HDate(1, months.SHVAT, 5784), false);
     * // => { shacharit: false, mincha: false, allCongs: false }
     * @param hdate Hebrew date to test
     * @param il use the Israeli holiday schedule
     */
    static tachanun(hdate, il) {
      return tachanun(hdate, il);
    }
  };

  // node_modules/@hebcal/learning/dist/esm/wrapSchedule.js
  function wrapSchedule(name, startAbs, compute) {
    const calendar2 = (hd, il) => {
      if (startAbs !== void 0 && hd.abs() < startAbs) {
        return null;
      }
      return compute(hd, il);
    };
    DailyLearning.addCalendar(name, calendar2, startAbs !== void 0 ? new HDate(startAbs) : void 0);
  }

  // node_modules/@hebcal/learning/dist/esm/common.js
  function getAbsDate(date) {
    let abs;
    if (typeof date === "number") {
      abs = date;
    } else if (isDate(date)) {
      abs = greg2abs(date);
    } else if (HDate.isHDate(date)) {
      abs = date.abs();
    } else {
      abs = Number.NaN;
    }
    if (Number.isNaN(abs)) {
      throw new TypeError(`Invalid date: ${date}`);
    }
    return abs;
  }
  function checkTooEarly(abs, startAbs, name) {
    if (abs < startAbs) {
      const dt = abs2greg(abs);
      const dateStr = dt.toISOString().substring(0, 10);
      const startDt = abs2greg(startAbs);
      const startDateStr = startDt.toISOString().substring(0, 10);
      throw new RangeError(`Date ${dateStr} too early; ${name} cycle began on ${startDateStr}`);
    }
  }
  function formatBeginEndRange(begin, end) {
    const p1 = begin.split(":");
    const p2 = end.split(":");
    const verse2 = p1[0] === p2[0] ? p2[1] : p2.join(":");
    return begin + "-" + verse2;
  }
  function gematriyaNN(num) {
    const s = gematriya(num);
    return s.replaceAll(/[׳״]/g, "");
  }
  function sefariaUrl(book, chapter) {
    const slug = book.replaceAll(" ", "_").replaceAll(",", "%2C");
    return `https://www.sefaria.org/${slug}.${chapter}?lang=bi`;
  }

  // node_modules/@hebcal/learning/dist/esm/arukhHaShulchanYomi.json.js
  var arukhHaShulchanYomi_json_default = [
    [1, "1.1-8"],
    [1, "1.9-16"],
    [1, "1.17-22"],
    [1, "1.23-29"],
    [1, "2.1-8"],
    [1, "2.9-3.5"],
    [1, "3.6-13"],
    [1, "4.1-8"],
    [1, "4.9-15"],
    [1, "4.16-5.4"],
    [1, "6.1-8"],
    [1, "6.9-7.1"],
    [1, "7.2-8.4"],
    [1, "8.5-12"],
    [1, "8.13-19"],
    [1, "8.20-9.4"],
    [1, "9.5-14"],
    [1, "9.15-23"],
    [1, "9.24-10.3"],
    [1, "10.4-9"],
    [1, "10.10-16"],
    [1, "10.17-11.1"],
    [1, "11.2-10"],
    [1, "11.11-18"],
    [1, "11.19-24"],
    [1, "11.25-12.6"],
    [1, "12.7-13.1"],
    [1, "13.2-14.1"],
    [1, "14.2-9"],
    [1, "14.10-15.3"],
    [1, "15.4-12"],
    [1, "15.13-16.2"],
    [1, "16.3-18.1"],
    [1, "18.2-7"],
    [1, "18.8-20.3"],
    [1, "20.4-22.2"],
    [1, "22.3-25.1"],
    [1, "25.2-9"],
    [1, "25.10-15"],
    [1, "25.16-22"],
    [1, "25.23-26.1"],
    [1, "26.2-27.5"],
    [1, "27.6-12"],
    [1, "27.13-20"],
    [1, "27.21-28.6"],
    [1, "28.7-30.2"],
    [1, "30.3-31.2"],
    [1, "31.3-32.3"],
    [1, "32.4-12"],
    [1, "32.13-20"],
    [1, "32.21-27"],
    [1, "32.28-34"],
    [1, "32.35-41"],
    [1, "32.42-49"],
    [1, "32.50-56"],
    [1, "32.57-63"],
    [1, "32.64-72"],
    [1, "32.73-79"],
    [1, "32.80-86"],
    [1, "32.87-33.2"],
    [1, "33.3-34.2"],
    [1, "34.3-35.1"],
    [1, "35.2-36.8"],
    [1, "36.9-18"],
    [1, "36.19-37.1"],
    [1, "37.2-38.4"],
    [1, "38.5-12"],
    [1, "38.13-39.6"],
    [1, "40.1-41.3"],
    [1, "41.4-42.8"],
    [1, "42.9-43.4"],
    [1, "43.5-9"],
    [1, "43.10-44.3"],
    [1, "45.1-46.4"],
    [1, "46.5-12"],
    [1, "46.13-47.3"],
    [1, "47.4-11"],
    [1, "47.12-20"],
    [1, "47.21-48.1"],
    [1, "48.2-50.4"],
    [1, "51.1-7"],
    [1, "51.8-52.5"],
    [1, "52.6-53.5"],
    [1, "53.6-13"],
    [1, "53.14-21"],
    [1, "53.22-30"],
    [1, "53.31-55.3"],
    [1, "55.4-11"],
    [1, "55.12-19"],
    [1, "55.20-56.2"],
    [1, "56.3-9"],
    [1, "57.1-58.5"],
    [1, "58.6-12"],
    [1, "58.13-18"],
    [1, "58.19-59.6"],
    [1, "59.7-13"],
    [1, "59.14-60.5"],
    [1, "60.6-61.4"],
    [1, "61.5-12"],
    [1, "61.13-62.6"],
    [1, "62.7-63.6"],
    [1, "63.7-65.1"],
    [1, "65.2-66.3"],
    [1, "66.4-9"],
    [1, "66.10-16"],
    [1, "66.17-68.1"],
    [1, "68.2-69.4"],
    [1, "69.5-14"],
    [1, "69.15-70.7"],
    [1, "70.8-72.4"],
    [1, "73.1-74.4"],
    [1, "74.5-12"],
    [1, "74.13-75.6"],
    [1, "75.7-76.7"],
    [1, "76.8-18"],
    [1, "76.19-78.5"],
    [1, "79.1-9"],
    [1, "79.10-80.3"],
    [1, "80.4-82.2"],
    [1, "82.3-83.7"],
    [1, "83.8-86.1"],
    [1, "86.2-88.1"],
    [1, "88.2-89.6"],
    [1, "89.7-15"],
    [1, "89.16-22"],
    [1, "89.23-29"],
    [1, "89.30-90.6"],
    [1, "90.7-13"],
    [1, "90.14-19"],
    [1, "90.20-29"],
    [1, "90.30-91.6"],
    [1, "91.7-92.8"],
    [1, "92.9-93.5"],
    [1, "93.6-94.5"],
    [1, "94.6-13"],
    [1, "94.14-95.2"],
    [1, "95.3-97.2"],
    [1, "97.3-98.3"],
    [1, "98.4-99.6"],
    [1, "99.7-101.3"],
    [1, "101.4-102.1"],
    [1, "102.2-11"],
    [1, "102.12-104.3"],
    [1, "104.4-11"],
    [1, "104.12-106.3"],
    [1, "106.4-11"],
    [1, "106.12-107.7"],
    [1, "107.8-108.3"],
    [1, "108.4-11"],
    [1, "108.12-19"],
    [1, "108.20-109.5"],
    [1, "109.6-11"],
    [1, "109.12-110.6"],
    [1, "110.7-13"],
    [1, "110.14-112.3"],
    [1, "112.4-113.5"],
    [1, "113.6-114.5"],
    [1, "114.6-11"],
    [1, "114.12-117.2"],
    [1, "117.3-9"],
    [1, "118.1-119.3"],
    [1, "119.4-121.3"],
    [1, "122.1-7"],
    [1, "122.8-123.7"],
    [1, "123.8-124.7"],
    [1, "124.8-15"],
    [1, "124.16-125.4"],
    [1, "126.1-7"],
    [1, "127.1-128.4"],
    [1, "128.5-11"],
    [1, "128.12-17"],
    [1, "128.18-25"],
    [1, "128.26-32"],
    [1, "128.33-40"],
    [1, "128.41-46"],
    [1, "128.47-53"],
    [1, "128.54-61"],
    [1, "128.62-67"],
    [1, "128.68-130.1"],
    [1, "130.2-131.6"],
    [1, "131.7-12"],
    [1, "131.13-132.1"],
    [1, "132.2-7"],
    [1, "132.8-134.2"],
    [1, "134.3-135.5"],
    [1, "135.6-11"],
    [1, "135.12-19"],
    [1, "135.20-26"],
    [1, "135.27-136.3"],
    [1, "137.1-5"],
    [1, "137.6-138.3"],
    [1, "138.4-139.7"],
    [1, "139.8-14"],
    [1, "139.15-140.6"],
    [1, "140.7-141.5"],
    [1, "141.6-142.4"],
    [1, "142.5-143.6"],
    [1, "143.7-144.6"],
    [1, "144.7-146.6"],
    [1, "146.7-147.6"],
    [1, "147.7-14"],
    [1, "147.15-149.3"],
    [1, "150.1-7"],
    [1, "150.8-151.8"],
    [1, "151.9-16"],
    [1, "151.17-153.2"],
    [1, "153.3-8"],
    [1, "153.9-16"],
    [1, "153.17-24"],
    [1, "153.25-30"],
    [1, "153.31-35"],
    [1, "153.36-42"],
    [1, "153.43-154.3"],
    [1, "154.4-10"],
    [1, "154.11-17"],
    [1, "154.18-156.5"],
    [1, "156.6-13"],
    [1, "156.14-158.2"],
    [1, "158.3-8"],
    [1, "158.9-15"],
    [1, "158.16-159.3"],
    [1, "159.4-11"],
    [1, "159.12-19"],
    [1, "159.20-26"],
    [1, "159.27-34"],
    [1, "159.35-160.4"],
    [1, "160.5-12"],
    [1, "160.13-19"],
    [1, "160.20-161.2"],
    [1, "161.3-162.2"],
    [1, "162.3-10"],
    [1, "162.11-19"],
    [1, "162.20-27"],
    [1, "162.28-164.3"],
    [1, "164.4-165.4"],
    [1, "166.1-167.6"],
    [1, "167.7-11"],
    [1, "167.12-20"],
    [1, "167.21-28"],
    [1, "167.29-168.3"],
    [1, "168.4-12"],
    [1, "168.13-17"],
    [1, "168.18-25"],
    [1, "168.26-34"],
    [1, "168.35-40"],
    [1, "168.41-49"],
    [1, "168.50-169.4"],
    [1, "170.1-8"],
    [1, "170.9-19"],
    [1, "171.1-173.1"],
    [1, "173.2-174.6"],
    [1, "174.7-13"],
    [1, "174.14-175.2"],
    [1, "175.3-10"],
    [1, "175.11-176.7"],
    [1, "176.8-177.5"],
    [1, "177.6-178.1"],
    [1, "178.2-8"],
    [1, "178.9-14"],
    [1, "178.15-179.5"],
    [1, "179.6-180.3"],
    [1, "180.4-181.6"],
    [1, "181.7-182.4"],
    [1, "182.5-183.1"],
    [1, "183.2-7"],
    [1, "183.8-184.7"],
    [1, "184.8-185.6"],
    [1, "185.7-13"],
    [1, "185.14-187.2"],
    [1, "187.3-9"],
    [1, "188.1-6"],
    [1, "188.7-15"],
    [1, "188.16-22"],
    [1, "188.23-189.7"],
    [1, "189.8-190.5"],
    [1, "190.6-192.2"],
    [1, "192.3-193.4"],
    [1, "193.5-12"],
    [1, "193.13-194.1"],
    [1, "194.2-196.1"],
    [1, "196.2-9"],
    [1, "197.1-7"],
    [1, "197.8-199.3"],
    [1, "199.4-201.1"],
    [1, "201.2-202.5"],
    [1, "202.6-12"],
    [1, "202.13-20"],
    [1, "202.21-28"],
    [1, "202.29-36"],
    [1, "202.37-43"],
    [1, "202.44-203.5"],
    [1, "203.6-204.6"],
    [1, "204.7-15"],
    [1, "204.16-22"],
    [1, "204.23-205.1"],
    [1, "205.2-206.2"],
    [1, "206.3-11"],
    [1, "206.12-207.4"],
    [1, "208.1-8"],
    [1, "208.9-16"],
    [1, "208.17-23"],
    [1, "208.24-209.1"],
    [1, "209.2-9"],
    [1, "209.10-210.3"],
    [1, "210.4-211.4"],
    [1, "211.5-12"],
    [1, "211.13-212.3"],
    [1, "212.4-213.4"],
    [1, "213.5-215.3"],
    [1, "215.4-216.7"],
    [1, "216.8-217.1"],
    [1, "217.2-218.5"],
    [1, "218.6-219.5"],
    [1, "219.6-220.1"],
    [1, "220.2-8"],
    [1, "221.1-223.1"],
    [1, "223.2-8"],
    [1, "223.9-225.1"],
    [1, "225.2-10"],
    [1, "225.11-227.2"],
    [1, "227.3-230.2"],
    [1, "230.3-231.6"],
    [1, "231.7-232.7"],
    [1, "232.8-15"],
    [1, "232.16-233.3"],
    [1, "233.4-11"],
    [1, "233.12-234.6"],
    [1, "234.7-235.8"],
    [1, "235.9-14"],
    [1, "235.15-236.3"],
    [1, "236.4-11"],
    [1, "236.12-238.3"],
    [1, "239.1-5"],
    [1, "239.6-240.7"],
    [1, "240.8-16"],
    [1, "240.17-242.4"],
    [1, "242.5-13"],
    [1, "242.14-20"],
    [1, "242.21-27"],
    [1, "242.28-34"],
    [1, "242.35-41"],
    [1, "242.42-243.3"],
    [1, "243.4-11"],
    [1, "243.12-244.2"],
    [1, "244.3-9"],
    [1, "244.10-16"],
    [1, "244.17-23"],
    [1, "244.24-245.6"],
    [1, "245.7-12"],
    [1, "245.13-246.2"],
    [1, "246.3-10"],
    [1, "246.11-17"],
    [1, "246.18-24"],
    [1, "247.1-8"],
    [1, "247.9-248.1"],
    [1, "248.2-9"],
    [1, "248.10-249.1"],
    [1, "249.2-9"],
    [1, "249.10-251.1"],
    [1, "251.2-252.5"],
    [1, "252.6-13"],
    [1, "252.14-253.1"],
    [1, "253.2-8"],
    [1, "253.9-18"],
    [1, "253.19-25"],
    [1, "253.26-32"],
    [1, "253.33-39"],
    [1, "254.1-8"],
    [1, "254.9-15"],
    [1, "254.16-255.2"],
    [1, "255.3-257.4"],
    [1, "257.5-11"],
    [1, "257.12-19"],
    [1, "257.20-259.2"],
    [1, "259.3-11"],
    [1, "259.12-260.5"],
    [1, "260.6-261.6"],
    [1, "261.7-14"],
    [1, "261.15-262.5"],
    [1, "263.1-7"],
    [1, "263.8-15"],
    [1, "263.16-22"],
    [1, "263.23-264.2"],
    [1, "264.3-9"],
    [1, "264.10-265.6"],
    [1, "265.7-12"],
    [1, "265.13-266.7"],
    [1, "266.8-15"],
    [1, "266.16-23"],
    [1, "266.24-267.2"],
    [1, "267.3-268.1"],
    [1, "268.2-8"],
    [1, "268.9-16"],
    [1, "268.17-270.1"],
    [1, "270.2-271.5"],
    [1, "271.6-12"],
    [1, "271.13-19"],
    [1, "271.20-26"],
    [1, "271.27-31"],
    [1, "271.32-38"],
    [1, "271.39-272.4"],
    [1, "272.5-11"],
    [1, "272.12-273.1"],
    [1, "273.2-8"],
    [1, "273.9-274.5"],
    [1, "274.6-275.6"],
    [1, "275.7-14"],
    [1, "275.15-276.5"],
    [1, "276.6-12"],
    [1, "276.13-277.2"],
    [1, "277.3-8"],
    [1, "277.9-279.1"],
    [1, "279.2-8"],
    [1, "279.9-280.2"],
    [1, "280.3-281.7"],
    [1, "281.8-282.6"],
    [1, "282.7-12"],
    [1, "282.13-283.3"],
    [1, "284.1-6"],
    [1, "284.7-13"],
    [1, "284.14-285.6"],
    [1, "285.7-286.1"],
    [1, "286.2-8"],
    [1, "286.9-14"],
    [1, "286.15-288.3"],
    [1, "288.4-11"],
    [1, "288.12-289.3"],
    [1, "289.4-291.4"],
    [1, "291.5-12"],
    [1, "292.1-293.2"],
    [1, "293.3-294.8"],
    [1, "294.9-296.1"],
    [1, "296.2-9"],
    [1, "296.10-16"],
    [1, "296.17-297.7"],
    [1, "298.1-8"],
    [1, "298.9-15"],
    [1, "298.16-299.6"],
    [1, "299.7-12"],
    [1, "299.13-20"],
    [1, "299.21-301.3"],
    [1, "301.4-10"],
    [1, "301.11-17"],
    [1, "301.18-23"],
    [1, "301.24-31"],
    [1, "301.32-40"],
    [1, "301.41-47"],
    [1, "301.48-54"],
    [1, "301.55-59"],
    [1, "301.60-66"],
    [1, "301.67-74"],
    [1, "301.75-84"],
    [1, "301.85-91"],
    [1, "301.92-99"],
    [1, "301.100-106"],
    [1, "301.107-114"],
    [1, "301.115-302.1"],
    [1, "302.2-11"],
    [1, "302.12-18"],
    [1, "302.19-303.4"],
    [1, "303.5-13"],
    [1, "303.14-20"],
    [1, "303.21-29"],
    [1, "303.30-304.5"],
    [1, "304.6-305.4"],
    [1, "305.5-12"],
    [1, "305.13-18"],
    [1, "305.19-306.2"],
    [1, "306.3-9"],
    [1, "306.10-16"],
    [1, "306.17-23"],
    [1, "306.24-307.5"],
    [1, "307.6-11"],
    [1, "307.12-17"],
    [1, "307.18-25"],
    [1, "307.26-32"],
    [1, "307.33-308.6"],
    [1, "308.7-13"],
    [1, "308.14-20"],
    [1, "308.21-27"],
    [1, "308.28-36"],
    [1, "308.37-42"],
    [1, "308.43-50"],
    [1, "308.51-59"],
    [1, "308.60-68"],
    [1, "308.69-309.3"],
    [1, "309.4-12"],
    [1, "309.13-310.6"],
    [1, "310.7-12"],
    [1, "310.13-311.2"],
    [1, "311.3-8"],
    [1, "311.9-14"],
    [1, "311.15-22"],
    [1, "312.1-7"],
    [1, "312.8-313.4"],
    [1, "313.5-13"],
    [1, "313.14-21"],
    [1, "313.22-29"],
    [1, "313.30-314.3"],
    [1, "314.4-12"],
    [1, "314.13-19"],
    [1, "314.20-26"],
    [1, "315.1-7"],
    [1, "315.8-15"],
    [1, "315.16-316.4"],
    [1, "316.5-10"],
    [1, "316.11-18"],
    [1, "316.19-24"],
    [1, "316.25-31"],
    [1, "316.32-317.1"],
    [1, "317.2-10"],
    [1, "317.11-18"],
    [1, "317.19-27"],
    [1, "317.28-318.6"],
    [1, "318.7-12"],
    [1, "318.13-18"],
    [1, "318.19-25"],
    [1, "318.26-31"],
    [1, "318.32-40"],
    [1, "318.41-46"],
    [1, "318.47-54"],
    [1, "318.55-319.2"],
    [1, "319.3-10"],
    [1, "319.11-17"],
    [1, "319.18-25"],
    [1, "319.26-32"],
    [1, "319.33-42"],
    [1, "320.1-10"],
    [1, "320.11-15"],
    [1, "320.16-23"],
    [1, "320.24-32"],
    [1, "320.33-321.4"],
    [1, "321.5-13"],
    [1, "321.14-22"],
    [1, "321.23-31"],
    [1, "321.32-38"],
    [1, "321.39-322.3"],
    [1, "322.4-323.2"],
    [1, "323.3-9"],
    [1, "323.10-324.5"],
    [1, "324.6-325.2"],
    [1, "325.3-9"],
    [1, "325.10-16"],
    [1, "325.17-24"],
    [1, "325.25-31"],
    [1, "325.32-326.7"],
    [1, "326.8-327.2"],
    [1, "327.3-328.6"],
    [1, "328.7-12"],
    [1, "328.13-20"],
    [1, "328.21-29"],
    [1, "328.30-37"],
    [1, "328.38-45"],
    [1, "328.46-54"],
    [1, "328.55-329.4"],
    [1, "329.5-330.1"],
    [1, "330.2-9"],
    [1, "330.10-331.2"],
    [1, "331.3-9"],
    [1, "331.10-333.1"],
    [1, "333.2-334.3"],
    [1, "334.4-12"],
    [1, "334.13-19"],
    [1, "334.20-28"],
    [1, "334.29-36"],
    [1, "334.37-335.1"],
    [1, "335.2-336.1"],
    [1, "336.2-10"],
    [1, "336.11-18"],
    [1, "336.19-28"],
    [1, "336.29-35"],
    [1, "336.36-337.7"],
    [1, "337.8-338.7"],
    [1, "338.8-14"],
    [1, "338.15-339.8"],
    [1, "339.9-14"],
    [1, "339.15-22"],
    [1, "340.1-9"],
    [1, "340.10-18"],
    [1, "340.19-26"],
    [1, "340.27-341.1"],
    [1, "341.2-343.3"],
    [1, "343.4-345.1"],
    [1, "345.2-8"],
    [1, "345.9-15"],
    [1, "345.16-23"],
    [1, "345.24-30"],
    [1, "345.31-37"],
    [1, "345.38-44"],
    [1, "345.45-346.5"],
    [1, "346.6-12"],
    [1, "347.1-8"],
    [1, "347.9-17"],
    [1, "347.18-348.6"],
    [1, "349.1-7"],
    [1, "350.1-7"],
    [1, "351.1-352.2"],
    [1, "352.3-353.6"],
    [1, "354.1-355.5"],
    [1, "355.6-12"],
    [1, "355.13-20"],
    [1, "355.21-357.1"],
    [1, "357.2-7"],
    [1, "357.8-358.8"],
    [1, "358.9-15"],
    [1, "358.16-22"],
    [1, "358.23-360.2"],
    [1, "360.3-9"],
    [1, "360.10-361.4"],
    [1, "361.5-362.6"],
    [1, "362.7-13"],
    [1, "362.14-21"],
    [1, "362.22-28"],
    [1, "362.29-35"],
    [1, "362.36-363.6"],
    [1, "363.7-15"],
    [1, "363.16-24"],
    [1, "363.25-33"],
    [1, "363.34-39"],
    [1, "363.40-46"],
    [1, "363.47-52"],
    [1, "363.53-60"],
    [1, "363.61-364.3"],
    [1, "364.4-365.1"],
    [1, "365.2-10"],
    [1, "365.11-17"],
    [1, "365.18-366.3"],
    [1, "366.4-10"],
    [1, "366.11-17"],
    [1, "366.18-24"],
    [1, "366.25-367.6"],
    [1, "367.7-368.4"],
    [1, "368.5-370.1"],
    [1, "370.2-10"],
    [1, "370.11-18"],
    [1, "370.19-371.4"],
    [1, "371.5-372.4"],
    [1, "372.5-12"],
    [1, "372.13-20"],
    [1, "372.21-28"],
    [1, "372.29-373.3"],
    [1, "373.4-374.7"],
    [1, "375.1-8"],
    [1, "376.1-7"],
    [1, "376.8-377.7"],
    [1, "378.1-379.1"],
    [1, "379.2-380.5"],
    [1, "380.6-381.2"],
    [1, "381.3-10"],
    [1, "381.11-382.7"],
    [1, "382.8-15"],
    [1, "382.16-25"],
    [1, "382.26-383.1"],
    [1, "383.2-386.3"],
    [1, "386.4-10"],
    [1, "386.11-387.2"],
    [1, "387.3-388.3"],
    [1, "388.4-390.3"],
    [1, "391.1-392.2"],
    [1, "392.3-10"],
    [1, "392.11-393.4"],
    [1, "393.5-396.2"],
    [1, "396.3-397.10"],
    [1, "397.11-398.1"],
    [1, "398.2-10"],
    [1, "398.11-17"],
    [1, "398.18-399.3"],
    [1, "399.4-12"],
    [1, "399.13-401.2"],
    [1, "401.3-404.2"],
    [1, "404.3-405.3"],
    [1, "405.4-12"],
    [1, "405.13-408.4"],
    [1, "408.5-409.4"],
    [1, "409.5-12"],
    [1, "409.13-410.4"],
    [1, "410.5-414.3"],
    [1, "415.1-416.7"],
    [1, "416.8-417.7"],
    [1, "417.8-419.2"],
    [1, "420.1-422.7"],
    [1, "422.8-423.3"],
    [1, "423.4-425.2"],
    [1, "425.3-426.6"],
    [1, "426.7-12"],
    [1, "426.13-428.6"],
    [1, "428.7-429.7"],
    [1, "429.8-431.3"],
    [1, "431.4-10"],
    [1, "431.11-18"],
    [1, "431.19-25"],
    [1, "431.26-432.3"],
    [1, "432.4-433.5"],
    [1, "433.6-14"],
    [1, "434.1-7"],
    [1, "434.8-436.1"],
    [1, "436.2-8"],
    [1, "436.9-437.2"],
    [1, "437.3-438.4"],
    [1, "438.5-439.5"],
    [1, "439.6-12"],
    [1, "440.1-7"],
    [1, "440.8-14"],
    [1, "440.15-441.2"],
    [1, "441.3-11"],
    [1, "442.1-5"],
    [1, "442.6-13"],
    [1, "442.14-21"],
    [1, "442.22-30"],
    [1, "442.31-443.6"],
    [1, "443.7-444.5"],
    [1, "444.6-13"],
    [1, "444.14-445.5"],
    [1, "445.6-446.3"],
    [1, "446.4-11"],
    [1, "446.12-447.6"],
    [1, "447.7-14"],
    [1, "447.15-19"],
    [1, "447.20-26"],
    [1, "447.27-32"],
    [1, "447.33-40"],
    [1, "447.41-448.3"],
    [1, "448.4-10"],
    [1, "448.11-19"],
    [1, "448.20-26"],
    [1, "448.27-450.1"],
    [1, "450.2-8"],
    [1, "450.9-451.1"],
    [1, "451.2-9"],
    [1, "451.10-17"],
    [1, "451.18-26"],
    [1, "451.27-34"],
    [1, "451.35-42"],
    [1, "451.43-52"],
    [1, "452.1-7"],
    [1, "452.8-17"],
    [1, "452.18-453.5"],
    [1, "453.6-13"],
    [1, "453.14-21"],
    [1, "453.22-29"],
    [1, "454.1-9"],
    [1, "454.10-455.6"],
    [1, "455.7-456.2"],
    [1, "456.3-457.8"],
    [1, "457.9-458.3"],
    [1, "458.4-459.8"],
    [1, "459.9-460.2"],
    [1, "460.3-461.4"],
    [1, "461.5-13"],
    [1, "462.1-7"],
    [1, "462.8-15"],
    [1, "463.1-465.5"],
    [1, "466.1-9"],
    [1, "466.10-18"],
    [1, "467.1-7"],
    [1, "467.8-15"],
    [1, "467.16-24"],
    [1, "467.25-33"],
    [1, "467.34-41"],
    [1, "467.42-46"],
    [1, "467.47-468.5"],
    [1, "468.6-469.4"],
    [1, "469.5-471.3"],
    [1, "471.4-472.5"],
    [1, "472.6-12"],
    [1, "472.13-473.4"],
    [1, "473.5-11"],
    [1, "473.12-18"],
    [1, "473.19-26"],
    [1, "474.1-475.4"],
    [1, "475.5-11"],
    [1, "475.12-476.1"],
    [1, "476.2-477.5"],
    [1, "477.6-479.3"],
    [1, "480.1-483.1"],
    [1, "483.2-486.1"],
    [1, "486.2-488.1"],
    [1, "488.2-489.6"],
    [1, "489.7-14"],
    [1, "489.15-490.5"],
    [1, "491.1-493.7"],
    [1, "493.8-494.6"],
    [1, "494.7-495.9"],
    [1, "495.10-14"],
    [1, "495.15-21"],
    [1, "495.22-27"],
    [1, "495.28-35"],
    [1, "495.36-496.4"],
    [1, "496.5-497.9"],
    [1, "497.10-18"],
    [1, "497.19-498.2"],
    [1, "498.3-8"],
    [1, "498.9-17"],
    [1, "498.18-22"],
    [1, "498.23-29"],
    [1, "498.30-37"],
    [1, "498.38-499.7"],
    [1, "499.8-500.7"],
    [1, "500.8-501.2"],
    [1, "501.3-11"],
    [1, "501.12-502.3"],
    [1, "502.4-11"],
    [1, "502.12-18"],
    [1, "503.1-504.1"],
    [1, "504.2-505.4"],
    [1, "505.5-506.4"],
    [1, "506.5-507.5"],
    [1, "507.6-12"],
    [1, "507.13-509.1"],
    [1, "509.2-8"],
    [1, "509.9-16"],
    [1, "509.17-510.7"],
    [1, "510.8-14"],
    [1, "511.1-10"],
    [1, "511.11-512.5"],
    [1, "512.6-513.3"],
    [1, "513.4-11"],
    [1, "513.12-514.8"],
    [1, "514.9-15"],
    [1, "514.16-515.3"],
    [1, "515.4-10"],
    [1, "515.11-516.1"],
    [1, "516.2-518.3"],
    [1, "518.4-9"],
    [1, "518.10-16"],
    [1, "518.17-520.1"],
    [1, "521.1-525.3"],
    [1, "526.1-8"],
    [1, "526.9-14"],
    [1, "526.15-527.1"],
    [1, "527.2-8"],
    [1, "527.9-16"],
    [1, "527.17-25"],
    [1, "527.26-33"],
    [1, "527.34-529.1"],
    [1, "529.2-530.1"],
    [1, "530.2-531.8"],
    [1, "532.1-533.6"],
    [1, "533.7-534.9"],
    [1, "535.1-537.2"],
    [1, "537.3-11"],
    [1, "537.12-539.2"],
    [1, "539.3-12"],
    [1, "539.13-540.1"],
    [1, "540.2-541.2"],
    [1, "541.3-544.1"],
    [1, "544.2-545.3"],
    [1, "545.4-10"],
    [1, "545.11-17"],
    [1, "545.18-546.5"],
    [1, "546.6-547.7"],
    [1, "547.8-548.8"],
    [1, "548.9-549.3"],
    [1, "549.4-551.2"],
    [1, "551.3-9"],
    [1, "551.10-17"],
    [1, "551.18-24"],
    [1, "551.25-33"],
    [1, "551.34-552.4"],
    [1, "552.5-12"],
    [1, "552.13-554.4"],
    [1, "554.5-12"],
    [1, "554.13-21"],
    [1, "554.22-558.1"],
    [1, "558.2-559.8"],
    [1, "559.9-560.8"],
    [1, "561.1-562.5"],
    [1, "562.6-13"],
    [1, "562.14-19"],
    [1, "562.20-27"],
    [1, "562.28-564.1"],
    [1, "564.2-566.2"],
    [1, "566.3-12"],
    [1, "567.1-568.4"],
    [1, "568.5-13"],
    [1, "568.14-570.1"],
    [1, "570.2-572.5"],
    [1, "573.1-575.3"],
    [1, "575.4-13"],
    [1, "575.14-576.7"],
    [1, "576.8-18"],
    [1, "576.19-578.2"],
    [1, "579.1-10"],
    [1, "579.11-581.2"],
    [1, "581.3-10"],
    [1, "581.11-582.8"],
    [1, "582.9-583.4"],
    [1, "584.1-585.7"],
    [1, "585.8-586.4"],
    [1, "586.5-11"],
    [1, "586.12-19"],
    [1, "586.20-25"],
    [1, "586.26-33"],
    [1, "586.34-587.5"],
    [1, "587.6-588.7"],
    [1, "588.8-589.7"],
    [1, "589.8-14"],
    [1, "590.1-8"],
    [1, "590.9-16"],
    [1, "590.17-591.1"],
    [1, "591.2-10"],
    [1, "591.11-592.7"],
    [1, "592.8-597.1"],
    [1, "597.2-600.3"],
    [1, "600.4-602.7"],
    [1, "602.8-17"],
    [1, "602.18-604.6"],
    [1, "604.7-605.5"],
    [1, "606.1-607.2"],
    [1, "607.3-608.1"],
    [1, "608.2-9"],
    [1, "609.1-611.2"],
    [1, "611.3-612.5"],
    [1, "612.6-613.2"],
    [1, "613.3-10"],
    [1, "613.11-614.3"],
    [1, "614.4-616.4"],
    [1, "616.5-618.2"],
    [1, "618.3-11"],
    [1, "618.12-619.4"],
    [1, "619.5-621.2"],
    [1, "621.3-623.4"],
    [1, "623.5-624.4"],
    [1, "624.5-625.4"],
    [1, "625.5-626.6"],
    [1, "626.7-14"],
    [1, "626.15-21"],
    [1, "626.22-627.4"],
    [1, "627.5-629.3"],
    [1, "629.4-12"],
    [1, "629.13-19"],
    [1, "629.20-28"],
    [1, "629.29-630.2"],
    [1, "630.3-9"],
    [1, "630.10-18"],
    [1, "630.19-25"],
    [1, "630.26-33"],
    [1, "630.34-631.5"],
    [1, "631.6-14"],
    [1, "631.15-632.4"],
    [1, "632.5-12"],
    [1, "632.13-633.9"],
    [1, "633.10-635.1"],
    [1, "635.2-637.2"],
    [1, "637.3-638.6"],
    [1, "638.7-639.2"],
    [1, "639.3-10"],
    [1, "639.11-17"],
    [1, "639.18-25"],
    [1, "639.26-640.4"],
    [1, "640.5-12"],
    [1, "640.13-19"],
    [1, "640.20-643.2"],
    [1, "643.3-645.4"],
    [1, "645.5-12"],
    [1, "645.13-21"],
    [1, "646.1-9"],
    [1, "646.10-647.3"],
    [1, "647.4-648.4"],
    [1, "648.5-12"],
    [1, "648.13-20"],
    [1, "648.21-28"],
    [1, "648.29-37"],
    [1, "648.38-649.2"],
    [1, "649.3-12"],
    [1, "649.13-19"],
    [1, "649.20-651.1"],
    [1, "651.2-9"],
    [1, "651.10-17"],
    [1, "651.18-24"],
    [1, "651.25-652.3"],
    [1, "652.4-655.2"],
    [1, "655.3-657.1"],
    [1, "657.2-658.7"],
    [1, "658.8-15"],
    [1, "658.16-659.1"],
    [1, "659.2-663.2"],
    [1, "663.3-664.9"],
    [1, "664.10-666.4"],
    [1, "666.5-668.5"],
    [1, "668.6-670.4"],
    [1, "670.5-671.5"],
    [1, "671.6-14"],
    [1, "671.15-21"],
    [1, "671.22-28"],
    [1, "672.1-673.1"],
    [1, "673.2-9"],
    [1, "673.10-16"],
    [1, "673.17-675.4"],
    [1, "675.5-676.6"],
    [1, "676.7-13"],
    [1, "676.14-677.5"],
    [1, "677.6-679.4"],
    [1, "680.1-684.2"],
    [1, "684.3-685.5"],
    [1, "685.6-686.1"],
    [1, "686.2-687.3"],
    [1, "687.4-688.1"],
    [1, "688.2-10"],
    [1, "688.11-17"],
    [1, "688.18-689.5"],
    [1, "689.6-690.7"],
    [1, "690.8-13"],
    [1, "690.14-21"],
    [1, "690.22-691.5"],
    [1, "691.6-11"],
    [1, "691.12-692.5"],
    [1, "692.6-693.5"],
    [1, "694.1-8"],
    [1, "695.1-11"],
    [1, "695.12-696.2"],
    [1, "696.3-11"],
    [1, "696.12-697.2"],
    [2, "63.1-8"],
    [2, "63.9-17"],
    [2, "83.5-9"],
    [2, "83.10-19"],
    [2, "83.20-27"],
    [2, "83.28-36"],
    [2, "83.37-44"],
    [2, "83.45-51"],
    [2, "83.52-84.9"],
    [2, "84.10-15"],
    [2, "84.16-24"],
    [2, "84.25-32"],
    [2, "84.33-42"],
    [2, "84.43-51"],
    [2, "84.52-61"],
    [2, "84.62-69"],
    [2, "84.70-77"],
    [2, "84.78-84"],
    [2, "84.85-92"],
    [2, "84.93-85.7"],
    [2, "85.8-14"],
    [2, "85.15-22"],
    [2, "85.23-29"],
    [2, "85.30-36"],
    [2, "85.37-44"],
    [2, "85.45-86.6"],
    [2, "86.7-12"],
    [2, "86.13-23"],
    [2, "86.24-30"],
    [2, "86.31-87.6"],
    [2, "87.7-12"],
    [2, "87.13-18"],
    [2, "87.19-27"],
    [2, "87.28-34"],
    [2, "87.35-42"],
    [2, "87.43-88.8"],
    [2, "88.9-89.4"],
    [2, "89.5-13"],
    [2, "89.14-90.3"],
    [2, "90.4-11"],
    [2, "90.12-17"],
    [2, "90.18-91.5"],
    [2, "91.6-14"],
    [2, "91.15-21"],
    [2, "91.22-28"],
    [2, "91.29-35"],
    [2, "91.36-92.5"],
    [2, "92.6-11"],
    [2, "92.12-18"],
    [2, "92.19-24"],
    [2, "92.25-31"],
    [2, "92.32-38"],
    [2, "92.39-47"],
    [2, "92.48-53"],
    [2, "92.54-93.3"],
    [2, "93.4-10"],
    [2, "93.11-18"],
    [2, "94.1-8"],
    [2, "94.9-16"],
    [2, "94.17-23"],
    [2, "94.24-29"],
    [2, "94.30-35"],
    [2, "95.1-8"],
    [2, "95.9-17"],
    [2, "95.18-24"],
    [2, "95.25-96.7"],
    [2, "96.8-13"],
    [2, "96.14-20"],
    [2, "96.21-97.8"],
    [2, "97.9-98.4"],
    [2, "98.5-12"],
    [2, "98.13-21"],
    [2, "98.22-28"],
    [2, "98.29-36"],
    [2, "98.37-44"],
    [2, "98.45-51"],
    [2, "98.52-59"],
    [2, "98.60-65"],
    [2, "98.66-74"],
    [2, "98.75-83"],
    [2, "98.84-99.9"],
    [2, "99.10-18"],
    [2, "99.19-27"],
    [2, "99.28-35"],
    [2, "99.36-43"],
    [2, "99.44-100.3"],
    [2, "100.4-13"],
    [2, "100.14-101.2"],
    [2, "101.3-10"],
    [2, "101.11-18"],
    [2, "101.19-25"],
    [2, "101.26-102.6"],
    [2, "102.7-15"],
    [2, "102.16-23"],
    [2, "102.24-103.3"],
    [2, "103.4-10"],
    [2, "103.11-20"],
    [2, "103.21-104.2"],
    [2, "104.3-9"],
    [2, "104.10-15"],
    [2, "104.16-105.7"],
    [2, "105.8-14"],
    [2, "105.15-20"],
    [2, "105.21-27"],
    [2, "105.28-35"],
    [2, "105.36-43"],
    [2, "105.44-49"],
    [2, "105.50-58"],
    [2, "105.59-66"],
    [2, "105.67-106.3"],
    [2, "106.4-11"],
    [2, "106.12-107.3"],
    [2, "107.4-11"],
    [2, "107.12-108.2"],
    [2, "108.3-10"],
    [2, "108.11-18"],
    [2, "108.19-109.2"],
    [2, "109.3-9"],
    [2, "109.10-16"],
    [2, "109.17-23"],
    [2, "109.24-110.3"],
    [2, "110.4-9"],
    [2, "110.10-18"],
    [2, "110.19-26"],
    [2, "110.27-32"],
    [2, "110.33-40"],
    [2, "110.41-48"],
    [2, "110.49-53"],
    [2, "110.54-62"],
    [2, "110.63-70"],
    [2, "110.71-76"],
    [2, "110.77-84"],
    [2, "110.85-92"],
    [2, "110.93-100"],
    [2, "110.101-107"],
    [2, "110.108-115"],
    [2, "110.116-121"],
    [2, "110.122-131"],
    [2, "110.132-111.5"],
    [2, "111.6-11"],
    [2, "111.12-17"],
    [2, "111.18-25"],
    [2, "112.1-9"],
    [2, "112.10-17"],
    [2, "112.18-25"],
    [2, "112.26-113.3"],
    [2, "113.4-11"],
    [2, "113.12-20"],
    [2, "113.21-29"],
    [2, "113.30-38"],
    [2, "113.39-49"],
    [2, "113.50-114.4"],
    [2, "114.5-12"],
    [2, "114.13-20"],
    [2, "114.21-115.2"],
    [2, "115.3-8"],
    [2, "115.9-18"],
    [2, "115.19-25"],
    [2, "115.26-116.4"],
    [2, "116.5-11"],
    [2, "116.12-19"],
    [2, "116.20-117.2"],
    [2, "117.3-9"],
    [2, "117.10-16"],
    [2, "117.17-26"],
    [2, "117.27-118.4"],
    [2, "118.5-12"],
    [2, "118.13-20"],
    [2, "118.21-28"],
    [2, "118.29-34"],
    [2, "118.35-40"],
    [2, "119.1-7"],
    [2, "119.8-14"],
    [2, "119.15-19"],
    [2, "119.20-26"],
    [2, "119.27-34"],
    [2, "119.35-40"],
    [2, "119.41-47"],
    [2, "119.48-54"],
    [2, "119.55-120.6"],
    [2, "120.7-14"],
    [2, "120.15-20"],
    [2, "120.21-27"],
    [2, "120.28-34"],
    [2, "120.35-41"],
    [2, "120.42-48"],
    [2, "120.49-56"],
    [2, "120.57-121.3"],
    [2, "121.4-10"],
    [2, "121.11-17"],
    [2, "121.18-24"],
    [2, "121.25-31"],
    [2, "121.32-122.5"],
    [2, "122.6-11"],
    [2, "122.12-20"],
    [2, "122.21-183.6"],
    [2, "183.7-12"],
    [2, "183.13-21"],
    [2, "183.22-29"],
    [2, "183.30-35"],
    [2, "183.36-43"],
    [2, "183.44-49"],
    [2, "183.50-56"],
    [2, "183.57-65"],
    [2, "183.66-184.5"],
    [2, "184.6-14"],
    [2, "184.15-22"],
    [2, "184.23-28"],
    [2, "184.29-37"],
    [2, "184.38-45"],
    [2, "184.46-52"],
    [2, "185.1-9"],
    [2, "185.10-18"],
    [2, "185.19-27"],
    [2, "185.28-186.1"],
    [2, "186.2-7"],
    [2, "186.8-15"],
    [2, "186.16-187.4"],
    [2, "187.5-13"],
    [2, "187.14-21"],
    [2, "187.22-30"],
    [2, "187.31-37"],
    [2, "187.38-45"],
    [2, "187.46-54"],
    [2, "187.55-60"],
    [2, "187.61-66"],
    [2, "187.67-75"],
    [2, "187.76-82"],
    [2, "187.83-91"],
    [2, "187.92-188.6"],
    [2, "188.7-16"],
    [2, "188.17-26"],
    [2, "188.27-36"],
    [2, "188.37-44"],
    [2, "188.45-51"],
    [2, "188.52-61"],
    [2, "188.62-70"],
    [2, "188.71-189.1"],
    [2, "189.2-9"],
    [2, "189.10-16"],
    [2, "189.17-23"],
    [2, "189.24-32"],
    [2, "189.33-38"],
    [2, "189.39-47"],
    [2, "189.48-56"],
    [2, "189.57-65"],
    [2, "189.66-75"],
    [2, "189.76-84"],
    [2, "189.85-190.7"],
    [2, "190.8-15"],
    [2, "190.16-25"],
    [2, "190.26-34"],
    [2, "190.35-43"],
    [2, "190.44-52"],
    [2, "190.53-62"],
    [2, "190.63-71"],
    [2, "190.72-79"],
    [2, "190.80-87"],
    [2, "190.88-95"],
    [2, "190.96-103"],
    [2, "190.104-111"],
    [2, "190.112-119"],
    [2, "190.120-128"],
    [2, "190.129-138"],
    [2, "190.139-191.6"],
    [2, "191.7-15"],
    [2, "191.16-22"],
    [2, "191.23-30"],
    [2, "191.31-37"],
    [2, "192.1-8"],
    [2, "192.9-18"],
    [2, "193.1-194.3"],
    [2, "194.4-11"],
    [2, "194.12-20"],
    [2, "194.21-29"],
    [2, "194.30-38"],
    [2, "194.39-46"],
    [2, "194.47-55"],
    [2, "194.56-195.7"],
    [2, "195.8-15"],
    [2, "195.16-26"],
    [2, "195.27-196.7"],
    [2, "196.8-16"],
    [2, "196.17-24"],
    [2, "196.25-34"],
    [2, "196.35-41"],
    [2, "196.42-197.8"],
    [2, "197.9-16"],
    [2, "197.17-198.8"],
    [2, "198.9-17"],
    [2, "198.18-25"],
    [2, "198.26-34"],
    [2, "198.35-44"],
    [2, "198.45-52"],
    [2, "198.53-62"],
    [2, "198.63-69"],
    [2, "198.70-78"],
    [2, "198.79-86"],
    [2, "198.87-199.1"],
    [2, "199.2-11"],
    [2, "199.12-20"],
    [2, "199.21-200.3"],
    [2, "200.4-201.9"],
    [2, "201.10-17"],
    [2, "201.18-26"],
    [2, "201.27-34"],
    [2, "201.35-41"],
    [2, "201.42-50"],
    [2, "201.51-59"],
    [2, "201.60-67"],
    [2, "201.68-74"],
    [2, "201.75-82"],
    [2, "201.83-91"],
    [2, "201.92-100"],
    [2, "201.101-107"],
    [2, "201.108-114"],
    [2, "201.115-121"],
    [2, "201.122-128"],
    [2, "201.129-136"],
    [2, "201.137-143"],
    [2, "201.144-150"],
    [2, "201.151-157"],
    [2, "201.158-165"],
    [2, "201.166-171"],
    [2, "201.172-179"],
    [2, "201.180-187"],
    [2, "201.188-194"],
    [2, "201.195-202"],
    [2, "201.203-209"],
    [2, "201.210-216"],
    [2, "201.217-202.5"],
    [2, "202.6-11"],
    [2, "202.12-240.7"],
    [2, "240.8-15"],
    [2, "240.16-21"],
    [2, "240.22-28"],
    [2, "240.29-36"],
    [2, "240.37-43"],
    [2, "240.44-241.7"],
    [2, "241.8-242.5"],
    [2, "242.6-13"],
    [2, "242.14-18"],
    [2, "242.19-25"],
    [2, "242.26-32"],
    [2, "242.33-41"],
    [2, "242.42-47"],
    [2, "242.48-54"],
    [2, "242.55-60"],
    [2, "242.61-68"],
    [2, "243.1-6"],
    [2, "243.7-244.5"],
    [2, "244.6-11"],
    [2, "244.12-245.1"],
    [2, "245.2-8"],
    [2, "245.9-17"],
    [2, "245.18-25"],
    [2, "245.26-246.3"],
    [2, "246.4-10"],
    [2, "246.11-18"],
    [2, "246.19-24"],
    [2, "246.25-31"],
    [2, "246.32-38"],
    [2, "246.39-45"],
    [2, "247.1-248.1"],
    [2, "248.2-8"],
    [2, "248.9-14"],
    [2, "248.15-249.6"],
    [2, "249.7-12"],
    [2, "249.13-19"],
    [2, "249.20-250.7"],
    [2, "250.8-251.2"],
    [2, "251.3-10"],
    [2, "251.11-15"],
    [2, "251.16-252.2"],
    [2, "252.3-9"],
    [2, "252.10-253.4"],
    [2, "253.5-10"],
    [2, "253.11-17"],
    [2, "253.18-256.1"],
    [2, "256.2-7"],
    [2, "256.8-14"],
    [2, "256.15-257.3"],
    [2, "257.4-10"],
    [2, "257.11-16"],
    [2, "257.17-258.6"],
    [2, "258.7-15"],
    [2, "258.16-21"],
    [2, "258.22-27"],
    [2, "258.28-33"],
    [2, "258.34-39"],
    [2, "259.1-8"],
    [2, "259.9-14"],
    [2, "259.15-260.4"],
    [2, "261.1-5"],
    [2, "261.6-262.6"],
    [2, "262.7-15"],
    [2, "262.16-263.3"],
    [2, "263.4-10"],
    [2, "263.11-17"],
    [2, "263.18-264.6"],
    [2, "264.7-15"],
    [2, "264.16-23"],
    [2, "264.24-265.4"],
    [2, "265.5-11"],
    [2, "265.12-18"],
    [2, "265.19-24"],
    [2, "265.25-31"],
    [2, "265.32-37"],
    [2, "265.38-266.7"],
    [2, "266.8-12"],
    [2, "266.13-20"],
    [2, "266.21-267.1"],
    [2, "267.2-8"],
    [2, "267.9-16"],
    [2, "267.17-22"],
    [2, "267.23-30"],
    [2, "267.31-36"],
    [2, "267.37-43"],
    [2, "267.44-49"],
    [2, "267.50-56"],
    [2, "267.57-61"],
    [2, "267.62-70"],
    [2, "267.71-76"],
    [2, "267.77-83"],
    [2, "267.84-88"],
    [2, "267.89-93"],
    [2, "267.94-101"],
    [2, "267.102-109"],
    [2, "267.110-116"],
    [2, "267.117-122"],
    [2, "267.123-129"],
    [2, "267.130-136"],
    [2, "267.137-143"],
    [2, "267.144-150"],
    [2, "267.151-157"],
    [2, "267.158-164"],
    [2, "267.165-172"],
    [2, "267.173-268.1"],
    [2, "268.2-8"],
    [2, "268.9-269.1"],
    [2, "269.2-8"],
    [2, "270.1-8"],
    [2, "270.9-14"],
    [2, "270.15-271.4"],
    [2, "271.5-11"],
    [2, "271.12-18"],
    [2, "271.19-26"],
    [2, "271.27-34"],
    [2, "271.35-272.4"],
    [2, "272.5-12"],
    [2, "273.1-7"],
    [2, "273.8-14"],
    [2, "273.15-22"],
    [2, "273.23-274.1"],
    [2, "274.2-9"],
    [2, "274.10-275.2"],
    [2, "275.3-10"],
    [2, "275.11-15"],
    [2, "275.16-22"],
    [2, "275.23-276.5"],
    [2, "276.6-13"],
    [2, "276.14-20"],
    [2, "276.21-28"],
    [2, "276.29-36"],
    [2, "276.37-278.3"],
    [2, "278.4-10"],
    [2, "278.11-279.4"],
    [2, "279.5-13"],
    [2, "279.14-280.4"],
    [2, "280.5-11"],
    [2, "280.12-281.4"],
    [2, "281.5-13"],
    [2, "281.14-282.7"],
    [2, "282.8-14"],
    [2, "282.15-23"],
    [2, "283.1-7"],
    [2, "283.8-284.2"],
    [2, "284.3-285.5"],
    [2, "286.1-7"],
    [2, "286.8-16"],
    [2, "286.17-24"],
    [2, "286.25-33"],
    [2, "286.34-40"],
    [2, "286.41-49"],
    [2, "287.1-7"],
    [2, "287.8-288.3"],
    [2, "288.4-12"],
    [2, "289.1-9"],
    [2, "289.10-16"],
    [2, "289.17-290.4"],
    [2, "290.5-292.2"],
    [2, "292.3-11"],
    [2, "292.12-21"],
    [2, "293.1-5"],
    [2, "293.6-12"],
    [2, "293.13-20"],
    [2, "293.21-27"],
    [2, "293.28-294.6"],
    [2, "294.7-14"],
    [2, "294.15-21"],
    [2, "294.22-30"],
    [2, "294.31-40"],
    [2, "294.41-295.5"],
    [2, "295.6-13"],
    [2, "295.14-296.1"],
    [2, "296.2-8"],
    [2, "296.9-17"],
    [2, "296.18-24"],
    [2, "296.25-33"],
    [2, "296.34-42"],
    [2, "296.43-51"],
    [2, "296.52-61"],
    [2, "296.62-70"],
    [2, "296.71-79"],
    [2, "296.80-89"],
    [2, "297.1-8"],
    [2, "297.9-16"],
    [2, "297.17-24"],
    [2, "297.25-33"],
    [2, "297.34-41"],
    [2, "297.42-49"],
    [2, "297.50-58"],
    [2, "297.59-66"],
    [2, "297.67-74"],
    [2, "297.75-82"],
    [2, "297.83-299.3"],
    [2, "299.4-300.1"],
    [2, "300.2-9"],
    [2, "300.10-16"],
    [2, "300.17-24"],
    [2, "300.25-301.6"],
    [2, "301.7-13"],
    [2, "301.14-21"],
    [2, "301.22-302.2"],
    [2, "302.3-10"],
    [2, "302.11-305.2"],
    [2, "305.3-9"],
    [2, "305.10-15"],
    [2, "305.16-24"],
    [2, "305.25-32"],
    [2, "305.33-42"],
    [2, "305.43-50"],
    [2, "305.51-60"],
    [2, "305.61-70"],
    [2, "305.71-306.5"],
    [2, "306.6-13"],
    [2, "306.14-21"],
    [2, "306.22-308.3"],
    [2, "308.4-309.2"],
    [2, "309.3-10"],
    [2, "309.11-18"],
    [2, "310.1-312.4"],
    [2, "312.5-313.5"],
    [2, "313.6-16"],
    [2, "313.17-314.6"],
    [2, "314.7-315.4"],
    [2, "315.5-12"],
    [2, "315.13-316.7"],
    [2, "316.8-17"],
    [2, "317.1-318.3"],
    [2, "319.1-320.5"],
    [2, "320.6-13"],
    [2, "320.14-21"],
    [2, "320.22-321.10"],
    [2, "321.11-18"],
    [2, "321.19-322.2"],
    [2, "322.3-9"],
    [2, "322.10-16"],
    [2, "322.17-323.1"],
    [2, "323.2-10"],
    [2, "323.11-324.2"],
    [2, "324.3-10"],
    [2, "324.11-17"],
    [2, "324.18-24"],
    [2, "324.25-31"],
    [2, "324.32-38"],
    [2, "324.39-325.6"],
    [2, "325.7-326.6"],
    [2, "326.7-12"],
    [2, "326.13-327.5"],
    [2, "328.1-329.2"],
    [2, "329.3-9"],
    [2, "329.10-18"],
    [2, "330.1-9"],
    [2, "330.10-333.4"],
    [2, "333.5-12"],
    [2, "333.13-334.5"],
    [2, "334.6-14"],
    [2, "334.15-21"],
    [2, "334.22-29"],
    [2, "334.30-37"],
    [2, "334.38-335.3"],
    [2, "335.4-336.2"],
    [2, "336.3-339.2"],
    [2, "339.3-340.3"],
    [2, "340.4-11"],
    [2, "340.12-19"],
    [2, "340.20-28"],
    [2, "340.29-35"],
    [2, "340.36-341.4"],
    [2, "341.5-12"],
    [2, "341.13-19"],
    [2, "341.20-26"],
    [2, "341.27-342.6"],
    [2, "342.7-344.2"],
    [2, "344.3-10"],
    [2, "344.11-345.5"],
    [2, "345.6-347.5"],
    [2, "348.1-349.6"],
    [2, "349.7-352.3"],
    [2, "352.4-357.1"],
    [2, "357.2-360.1"],
    [2, "360.2-362.3"],
    [2, "362.4-363.2"],
    [2, "363.3-364.2"],
    [2, "364.3-9"],
    [2, "364.10-365.3"],
    [2, "366.1-368.1"],
    [2, "368.2-369.3"],
    [2, "369.4-10"],
    [2, "369.11-371.3"],
    [2, "371.4-10"],
    [2, "371.11-19"],
    [2, "371.20-26"],
    [2, "371.27-373.1"],
    [2, "373.2-8"],
    [2, "373.9-374.5"],
    [2, "374.6-14"],
    [2, "374.15-375.2"],
    [2, "375.3-9"],
    [2, "375.10-15"],
    [2, "375.16-376.4"],
    [2, "376.5-12"],
    [2, "376.13-378.2"],
    [2, "378.3-12"],
    [2, "378.13-380.5"],
    [2, "380.6-13"],
    [2, "380.14-22"],
    [2, "380.23-31"],
    [2, "380.32-381.6"],
    [2, "381.7-384.1"],
    [2, "384.2-9"],
    [2, "385.1-388.1"],
    [2, "388.2-389.7"],
    [2, "389.8-390.4"],
    [2, "390.5-391.5"],
    [2, "391.6-13"],
    [2, "391.14-392.8"],
    [2, "392.9-393.4"],
    [2, "393.5-12"],
    [2, "393.13-395.5"],
    [2, "396.1-397.2"],
    [2, "397.3-399.6"],
    [2, "399.7-13"],
    [2, "399.14-19"],
    [2, "399.20-400.5"],
    [2, "400.6-401.3"],
    [2, "401.4-402.7"],
    [2, "402.8-16"],
    [2, "402.17-403.8"],
    [3, "1.1-3"],
    [3, "1.4-8"],
    [3, "1.9-15"],
    [3, "1.16-22"],
    [3, "1.23-28"],
    [3, "1.29-2.7"],
    [3, "2.8-13"],
    [3, "2.14-17"],
    [3, "2.18-25"],
    [3, "2.26-26"],
    [3, "21.8-22.3"],
    [3, "22.4-15"],
    [3, "22.16-23.7"],
    [3, "23.8-9"],
    [4, "259.1-9"],
    [4, "259.10-260.3"],
    [4, "260.4-10"],
    [4, "260.11-16"],
    [4, "260.17-23"],
    [4, "261.1-262.5"],
    [4, "262.6-15"],
    [4, "262.16-22"],
    [4, "262.23-263.4"],
    [4, "264.1-8"],
    [4, "264.9-16"],
    [4, "264.17-265.2"],
    [4, "265.3-267.4"],
    [4, "267.5-14"],
    [4, "267.15-268.2"],
    [4, "268.3-12"],
    [4, "268.13-269.5"],
    [4, "269.6-270.7"],
    [4, "271.1-5"],
    [4, "359.9-14"],
    [4, "365.6-367.2"],
    [4, "367.3-10"],
    [4, "367.11-19"],
    [4, "367.20-28"],
    [4, "368.1-369.7"],
    [4, "369.8-17"],
    [4, "370.1-9"],
    [4, "377.2-378.5"],
    [4, "378.6-15"],
    [4, "378.16-21"],
    [4, "426.3-427.9"],
    [4, "427.10-11"]
  ];

  // node_modules/@hebcal/learning/dist/esm/arukhHaShulchanYomiBase.js
  var ahsyTable = arukhHaShulchanYomi_json_default;
  var cycleLen = ahsyTable.length;
  var cycleStartDate = new Date(2020, 4, 29);
  var ahsyStart = greg2abs(cycleStartDate);
  var sections = ["", "Orach Chaim", "Yoreh De'ah", "Even HaEzer", "Choshen Mishpat"];
  function arukhHaShulchanYomi(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, ahsyStart, "Arukh HaShulchan Yomi");
    const dayNum = (cday - ahsyStart) % cycleLen;
    const [s, v] = ahsyTable[dayNum];
    return { k: sections[s], v };
  }

  // node_modules/@hebcal/learning/dist/esm/DailyLearningEvent.js
  var DailyLearningEvent = class extends Event {
    constructor(date, desc, mask = flags.DAILY_LEARNING) {
      super(date, desc, mask);
      this.alarm = false;
    }
    /**
     * Category name used as the location field in iCalendar event feeds.
     * Subclasses override this with their calendar's display name
     * (e.g. "Daf Yomi", "Daily Rambam", "929").
     */
    get category() {
      return void 0;
    }
  };

  // node_modules/@hebcal/learning/dist/esm/ashkenazi.po.js
  var ashkenazi_po_default2 = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "und-x-ashkenaz" }, "contexts": { "": { "Berachot": ["Berachos"], "Taanit": ["Taanis"], "Yevamot": ["Yevamos"], "Ketubot": ["Kesubos"], "Baba Batra": ["Baba Basra"], "Makkot": ["Makkos"], "Shevuot": ["Shevuos"], "Horayot": ["Horayos"], "Menachot": ["Menachos"], "Bechorot": ["Bechoros"], "Keritot": ["Kerisos"], "Midot": ["Midos"], "Berakhot": ["Berakhos"], "Sheviit": ["Sheviis"], "Terumot": ["Terumos"], "Maasrot": ["Maasros"], "Eduyot": ["Eduyos"], "Avot": ["Avos"], "Bekhorot": ["Bekhoros"], "Middot": ["Middos"], "Oholot": ["Oholos"], "Tahorot": ["Tahoros"], "Mikvaot": ["Mikvaos"], "Mishnah Berurah": ["Mishnah Berurah"], "Chazarah": ["Chazarah"], "Iggeret HaTeshuvah": ["Iggeres HaTeshuvah"], "Iggeret HaKodesh": ["Iggeres HaKodesh"] } } };

  // node_modules/@hebcal/learning/dist/esm/he.po.js
  var he_po_default2 = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "he_IL" }, "contexts": { "": { "Berachot": ["ברכות"], "Eruvin": ["עירובין"], "Pesachim": ["פסחים"], "Shekalim": ["שקלים"], "Yoma": ["יומא"], "Sukkah": ["סוכה"], "Beitzah": ["ביצה"], "Taanit": ["תענית"], "Megillah": ["מגילה"], "Moed Katan": ["מועד קטן"], "Chagigah": ["חגיגה"], "Yevamot": ["יבמות"], "Ketubot": ["כתובות"], "Nedarim": ["נדרים"], "Nazir": ["נזיר"], "Sotah": ["סוטה"], "Gitin": ["גיטין"], "Kiddushin": ["קידושין"], "Baba Kamma": ["בבא קמא"], "Baba Metzia": ["בבא מציעא"], "Baba Batra": ["בבא בתרא"], "Sanhedrin": ["סנהדרין"], "Makkot": ["מכות"], "Shevuot": ["שבועות"], "Avodah Zarah": ["עבודה זרה"], "Horayot": ["הוריות"], "Zevachim": ["זבחים"], "Menachot": ["מנחות"], "Chullin": ["חולין"], "Bechorot": ["בכורות"], "Arachin": ["ערכין"], "Temurah": ["תמורה"], "Keritot": ["כריתות"], "Meilah": ["מעילה"], "Kinnim": ["קינים"], "Tamid": ["תמיד"], "Midot": ["מדות"], "Niddah": ["נדה"], "Berakhot": ["ברכות"], "Peah": ["פאה"], "Demai": ["דמאי"], "Kilayim": ["כלאים"], "Sheviit": ["שביעית"], "Terumot": ["תרומות"], "Maasrot": ["מעשרות"], "Maaser Sheni": ["מעשר שני"], "Challah": ["חלה"], "Orlah": ["ערלה"], "Bikkurim": ["ביכורים"], "Rosh Hashanah": ["ראש השנה"], "Gittin": ["גיטין"], "Bava Kamma": ["בבא קמא"], "Bava Metzia": ["בבא מציעא"], "Bava Batra": ["בבא בתרא"], "Eduyot": ["עדיות"], "Avot": ["אבות"], "Bekhorot": ["בכורות"], "Arakhin": ["ערכין"], "Middot": ["מדות"], "Kelim": ["כלים"], "Oholot": ["אהלות"], "Negaim": ["נגעים"], "Parah": ["פרה"], "Tahorot": ["טהרות"], "Mikvaot": ["מקוואות"], "Makhshirin": ["מכשירין"], "Zavim": ["זבים"], "Tevul Yom": ["טבול יום"], "Yadayim": ["ידים"], "Oktzin": ["עוקצים"], "Transmission of the Oral Law": ["מסירת תורה שבעל פה"], "Positive Mitzvot": ["מצוות עשה"], "Negative Mitzvot": ["מצוות לא תעשה"], "Overview of Mishneh Torah Contents": ["תוכן החיבור"], "Foundations of the Torah": ["הלכות יסודי התורה"], "Human Dispositions": ["הלכות דעות"], "Torah Study": ["הלכות תלמוד תורה"], "Foreign Worship and Customs of the Nations": ["הלכות עבודה זרה וחוקות הגויים"], "Repentance": ["הלכות תשובה"], "Reading the Shema": ["הלכות קריאת שמע"], "Prayer and the Priestly Blessing": ["הלכות תפילה וברכת כהנים"], "Tefillin, Mezuzah and the Torah Scroll": ["הלכות תפילין ומזוזה וספר תורה"], "Fringes": ["הלכות ציצית"], "Blessings": ["הלכות ברכות"], "Circumcision": ["הלכות מילה"], "The Order of Prayer": ["סדר התפילה"], "Sabbath": ["הלכות שבת"], "Rest on the Tenth of Tishrei": ["הלכות שביתת עשור"], "Rest on a Holiday": ["הלכות שביתת יום טוב"], "Leavened and Unleavened Bread": ["הלכות חמץ ומצה"], "Shofar, Sukkah and Lulav": ["הלכות שופר וסוכה ולולב"], "Sheqel Dues": ["הלכות שקלים"], "Sanctification of the New Month": ["הלכות קידוש החודש"], "Fasts": ["הלכות תעניות"], "Scroll of Esther and Hanukkah": ["הלכות מגילה וחנוכה"], "Marriage": ["הלכות אישות"], "Divorce": ["הלכות גירושין"], "Levirate Marriage and Release": ["הלכות יבום וחליצה"], "Virgin Maiden": ["הלכות נערה בתולה"], "Woman Suspected of Infidelity": ["הלכות סוטה"], "Forbidden Intercourse": ["הלכות איסורי ביאה"], "Forbidden Foods": ["הלכות מאכלות אסורות"], "Ritual Slaughter": ["הלכות שחיטה"], "Oaths": ["הלכות שבועות"], "Vows": ["הלכות נדרים"], "Nazariteship": ["הלכות נזירות"], "Appraisals and Devoted Property": ["הלכות ערכים וחרמין"], "Diverse Species": ["הלכות כלאים"], "Gifts to the Poor": ["הלכות מתנות עניים"], "Heave Offerings": ["הלכות תרומות"], "Tithes": ["הלכות מעשרות"], "Second Tithes and Fourth Year's Fruit": ["הלכות מעשר שני ונטע רבעי"], "First Fruits and other Gifts to Priests Outside the Sanctuary": ["הלכות ביכורים ושאר מתנות כהונה שבגבולין"], "Sabbatical Year and the Jubilee": ["הלכות שמיטה ויובל"], "The Chosen Temple": ["הלכות בית הבחירה"], "Vessels of the Sanctuary and Those who Serve Therein": ["הלכות כלי המקדש והעובדין בו"], "Admission into the Sanctuary": ["הלכות ביאת מקדש"], "Things Forbidden on the Altar": ["הלכות איסורי המזבח"], "Sacrificial Procedure": ["הלכות מעשה הקרבנות"], "Daily Offerings and Additional Offerings": ["הלכות תמידים ומוספין"], "Sacrifices Rendered Unfit": ["הלכות פסולי המוקדשין"], "Service on the Day of Atonement": ["הלכות עבודת יום הכפורים"], "Trespass": ["הלכות מעילה"], "Paschal Offering": ["הלכות קרבן פסח"], "Festival Offering": ["הלכות חגיגה"], "Firstlings": ["הלכות בכורות"], "Offerings for Unintentional Transgressions": ["הלכות שגגות"], "Offerings for Those with Incomplete Atonement": ["הלכות מחוסרי כפרה"], "Substitution": ["הלכות תמורה"], "Defilement by a Corpse": ["הלכות טומאת מת"], "Red Heifer": ["הלכות פרה אדומה"], "Defilement by Leprosy": ["הלכות טומאת צרעת"], "Those Who Defile Bed or Seat": ["הלכות מטמאי משכב ומושב"], "Other Sources of Defilement": ["הלכות שאר אבות הטומאות"], "Defilement of Foods": ["הלכות טומאת אוכלים"], "Vessels": ["הלכות כלים"], "Immersion Pools": ["הלכות מקואות"], "Damages to Property": ["הלכות נזקי ממון"], "Theft": ["הלכות גניבה"], "Robbery and Lost Property": ["הלכות גזילה ואבידה"], "One Who Injures a Person or Property": ["הלכות חובל ומזיק"], "Murderer and the Preservation of Life": ["הלכות רוצח ושמירת נפש"], "Sales": ["הלכות מכירה"], "Ownerless Property and Gifts": ["הלכות זכייה ומתנה"], "Neighbors": ["הלכות שכנים"], "Agents and Partners": ["הלכות שלוחין ושותפין"], "Slaves": ["הלכות עבדים"], "Hiring": ["הלכות שכירות"], "Borrowing and Deposit": ["הלכות שאלה ופיקדון"], "Creditor and Debtor": ["הלכות מלווה ולווה"], "Plaintiff and Defendant": ["הלכות טוען ונטען"], "Inheritances": ["הלכות נחלות"], "The Sanhedrin and the Penalties within their Jurisdiction": ["הלכות סנהדרין והעונשין המסורין להם"], "Testimony": ["הלכות עדות"], "Rebels": ["הלכות ממרים"], "Mourning": ["הלכות אבל"], "Kings and Wars": ["הלכות מלכים ומלחמות"], "Hakdamah": ["הקדמה"], "Psichah": ["פתיחה"], "Lavin": ["לאווין"], "Asin": ["עשיין"], "Arurin": ["ארורין"], "Hilchos LH": ["הלכות לשון הרע"], "Hilchos Rechilus": ["הלכות רכילות"], "Tziyurim": ["ציורים"], "Shar Hazechira": ["שער הזכירה"], "Shar Hatvuna": ["שער התבונה"], "Shar Hatorah": ["שער התורה"], "Chasimas Hasefer": ["חתימת הספר"], "Kings": ["מְלָכִים"], "Minor Prophets": ["תְּרֵי עֲשַׂר"], "Ezra and Nehemiah": ["עֶזְרָא וְנְחֶמְיָה"], "Chronicles": ["דִברֵי הַיָמִים"], "Samuel": ["שְׁמוּאֵל"], "Chofetz Chaim": ["חָפֵץ חַיִּים"], "Daf Weekly": ["דַף שְׁבוּעִי"], "Daily Rambam": ["רמב״ם יוֹמִי"], "Mishna Yomi": ["מִשְׁנָה יוֹמִי"], "Nach Yomi": ["נ״ך יוֹמִי"], "Tanakh Yomi": ["תנ״ך יוֹמִי"], "Shemirat HaLashon": ["שְׁמִירַת הַלָּשׁוֹן"], "Yerushalmi Yomi": ["יְרוּשַׁלְמִי יוֹמִי"], "Klalim": ["כללים"], "Hilchot Shmita v'Terumah": ["הלכות שמיטה ותרו״מ"], "Hilchot Brachot v'Tefilah": ["הלכות ברכות ותפלה"], "Arukh HaShulchan": ["ערוך השולחן"], "Orach Chaim": ["אורח חיים"], "Yoreh De'ah": ["יורה דעה"], "Even HaEzer": ["אבן העזר"], "Choshen Mishpat": ["חושן משפט"], "Daf Yomi": ["דַּף יוֹמִי"], "Yerushalmi": ["יְרוּשַׁלְמִי"], "Pirkei Avot": ["פִּרְקֵי אָבוֹת"], "Genesis": ["בְּרֵאשִׁית"], "Exodus": ["שְׁמוֹת"], "Leviticus": ["וַיִּקְרָא"], "Numbers": ["בְּמִדְבַּר"], "Deuteronomy": ["דְּבָרִים"], "Joshua": ["יְהוֹשֻׁעַ"], "Judges": ["שׁוֹפְטִים"], "I Samuel": ["שְׁמוּאֵל א׳"], "II Samuel": ["שְׁמוּאֵל ב׳"], "I Kings": ["מְלָכִים א׳"], "II Kings": ["מְלָכִים ב׳"], "Isaiah": ["יְשַׁעְיָהוּ"], "Jeremiah": ["יִרְמְיָהוּ"], "Ezekiel": ["יְחֶזְקֵאל"], "Hosea": ["הוֹשֵׁעַ"], "Joel": ["יוֹאֵל"], "Amos": ["עָמוּס"], "Obadiah": ["עוֹבַדְיָה"], "Jonah": ["יוֹנָה"], "Micah": ["מִיכָה"], "Nahum": ["נַחוּם"], "Nachum": ["נַחוּם"], "Habakkuk": ["חֲבַקּוּק"], "Zephaniah": ["צְפַנְיָה"], "Haggai": ["חַגַּי"], "Zechariah": ["זְכַרְיָה"], "Malachi": ["מַלְאָכִי"], "Psalms": ["תְּהִלִּים"], "Proverbs": ["מִשְׁלֵי"], "Job": ["אִיּוֹב"], "Song of Songs": ["שִׁיר הַשִּׁירִים"], "Ruth": ["רוּת"], "Lamentations": ["אֵיכָה"], "Ecclesiastes": ["קֹהֶלֶת"], "Esther": ["אֶסְתֵּר"], "Daniel": ["דָּנִיֵּאל"], "Ezra": ["עֶזְרָא"], "Nehemiah": ["נְחֶמְיָה"], "I Chronicles": ["דִברֵי הַיָמִים א׳"], "II Chronicles": ["דִברֵי הַיָמִים ב׳"], "Daf HaYomi B'Halacha": ["דַף הַיוֹמִי בַּהֲלָכָה"], "Mishnah Berurah": ["מִשְׁנָה בְּרוּרָה"], "Chazarah": ["חֲזָרָה"], "Tanya Yomi": ["תַּנְיָא יוֹמִי"], "Tanya": ["תַּנְיָא"], "Likkutei Amarim": ["לִקּוּטֵי אֲמָרִים"], "Shaar HaYichud VehaEmunah": ["שַׁעַר הַיִּחוּד וְהָאֱמוּנָה"], "Iggeret HaTeshuvah": ["אִגֶּרֶת הַתְּשׁוּבָה"], "Iggeret HaKodesh": ["אִגֶּרֶת הַקֹּדֶשׁ"], "Kuntres Acharon": ["קוּנְטְרֵס אַחֲרוֹן"], "Title Page": ["שַׁעַר הַסֵּפֶר"], "Approbation": ["הַסְכָּמָה"], "Compiler's Foreword": ["הַקְדָּמַת הַמְלַקֵּט"], "Chinukh Katan": ["חִנּוּךְ קָטָן"] } } };

  // node_modules/@hebcal/learning/dist/esm/locale.js
  Locale.addTranslations("he", he_po_default2);
  Locale.addTranslations("ashkenazi", ashkenazi_po_default2);
  var poHeNoNikud3 = Locale.copyLocaleNoNikud(he_po_default2);
  Locale.addTranslations("he-x-NoNikud", poHeNoNikud3);

  // node_modules/@hebcal/learning/dist/esm/ArukhHaShulchanYomiEvent.js
  var ArukhHaShulchanYomiEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      super(date, `${reading.k} ${reading.v}`);
      __publicField(this, "reading");
      this.reading = reading;
    }
    get category() {
      return "Arukh HaShulchan Yomi";
    }
    render(locale) {
      const reading = this.reading;
      const name = Locale.gettext(reading.k, locale);
      if (Locale.isHebrewLocale(locale)) {
        const parts = reading.v.split("-");
        const beginEnd = parts.map((x) => x.split(/\./).map(gematriyaNN).join(":"));
        return name + " " + beginEnd.join("-");
      }
      return name + " " + reading.v.replaceAll(".", ":");
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const reading = this.reading;
      return sefariaUrl("Arukh HaShulchan, " + reading.k, reading.v);
    }
    getCategories() {
      return ["arukhHaShulchanYomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/arukhHaShulchanYomi.js
  wrapSchedule("arukhHaShulchanYomi", ahsyStart, (hd) => new ArukhHaShulchanYomiEvent(hd, arukhHaShulchanYomi(hd)));

  // node_modules/@hebcal/learning/dist/esm/amudim.json.js
  var amudim_json_default = {
    "Berachot": 125,
    "Shabbat": 312,
    "Eruvin": 207,
    "Pesachim": 240,
    "Shekalim": 42,
    "Yoma": 173,
    "Sukkah": 110,
    "Beitzah": 78,
    "Rosh Hashana": 67,
    "Taanit": 59,
    "Megillah": 61,
    "Moed Katan": 55,
    "Chagigah": 51,
    "Yevamot": 242,
    "Ketubot": 222,
    "Nedarim": 180,
    "Nazir": 130,
    "Sotah": 96,
    "Gitin": 178,
    "Kiddushin": 162,
    "Baba Kamma": 236,
    "Baba Metzia": 235,
    "Baba Batra": 350,
    "Sanhedrin": 224,
    "Makkot": 46,
    "Shevuot": 96,
    "Avodah Zarah": 150,
    "Horayot": 25,
    "Zevachim": 238,
    "Menachot": 217,
    "Chullin": 281,
    "Bechorot": 119,
    "Arachin": 65,
    "Temurah": 65,
    "Keritot": 54,
    "Meilah": 41,
    "Kinnim": 6,
    "Tamid": 17,
    "Midot": 8,
    "Niddah": 143
  };

  // node_modules/@hebcal/learning/dist/esm/dirshuAmudYomiBase.js
  var startDate = new Date(2023, 9, 16);
  var dirshuAmudYomiStart = greg2abs(startDate);
  var shas = Object.entries(amudim_json_default).map(([name, amudim]) => ({ name, amudim }));
  var totalAmudim = shas.reduce((s, a) => s + a.amudim, 0);
  function calculateDirshuAmud(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, dirshuAmudYomiStart, "Dirshu Amud HaYomi");
    const dno = (cday - dirshuAmudYomiStart) % totalAmudim;
    let total = 0;
    for (const tractate of shas) {
      if (dno < total + tractate.amudim) {
        const idx = dno - total;
        const amud = 2 + Math.floor(idx / 2);
        const side = idx % 2 === 0 ? "a" : "b";
        return { name: tractate.name, amud, side };
      }
      total += tractate.amudim;
    }
    throw new Error("Internal error: Dirshu Amud HaYomi calculation failed");
  }

  // node_modules/@hebcal/learning/dist/esm/shekalimDafYomiMap.json.js
  var shekalimDafYomiMap_json_default = {
    "2a": "1:1:1-5",
    "2b": "1:1:5-10",
    "3a": "1:1:10-2:5",
    "3b": "1:2:5-4:1",
    "4a": "1:4:1-5",
    "4b": "1:4:5-9",
    "5a": "1:4:9-2:1:4",
    "5b": "2:1:4-3:1",
    "6a": "2:3:1-4:1",
    "6b": "2:4:1-5",
    "7a": "2:4:5-5:4",
    "7b": "2:5:4-3:1:3",
    "8a": "3:1:3-2:2",
    "8b": "3:2:2-8",
    "9a": "3:2:8-3:1",
    "9b": "3:3:1-4:1:1",
    "10a": "4:1:1-2:1",
    "10b": "4:2:1-4",
    "11a": "4:2:4-3:2",
    "11b": "4:3:2-4:1",
    "12a": "4:4:1-5",
    "12b": "4:4:5-9",
    "13a": "4:4:9-5:1:3",
    "13b": "5:1:3-12",
    "14a": "5:1:12-21",
    "14b": "5:1:21-3:2",
    "15a": "5:3:2-4:10",
    "15b": "5:4:10-6:1:5",
    "16a": "6:1:5-11",
    "16b": "6:1:11-2:1",
    "17a": "6:2:1-7",
    "17b": "6:2:7-3:3",
    "18a": "6:3:3-4:2",
    "18b": "6:4:2-7",
    "19a": "6:4:7-7:2:1",
    "19b": "7:2:1-7",
    "20a": "7:2:7-3:2",
    "20b": "7:3:2-7",
    "21a": "7:3:7-8:1:1",
    "21b": "8:1:1-3:1",
    "22a": "8:3:1-4:4",
    "22b": "8:4:4"
  };

  // node_modules/@hebcal/learning/dist/esm/DafPageEvent.js
  var shekalimDafYomiMap = shekalimDafYomiMap_json_default;
  var dafYomiSefaria = {
    Berachot: "Berakhot",
    "Rosh Hashana": "Rosh Hashanah",
    Gitin: "Gittin",
    "Baba Kamma": "Bava Kamma",
    "Baba Metzia": "Bava Metzia",
    "Baba Batra": "Bava Batra",
    Bechorot: "Bekhorot",
    Arachin: "Arakhin",
    Midot: "Middot",
    Shekalim: "Jerusalem_Talmud_Shekalim"
  };
  var DafPageEvent = class extends DailyLearningEvent {
    constructor(date, daf, mask) {
      super(date, daf.render("en"), mask);
      __publicField(this, "daf");
      this.daf = daf;
    }
    /**
     * Returns Daf Yomi name including the 'Daf Yomi: ' prefix (e.g. "Daf Yomi: Pesachim 107").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return this.daf.render(locale);
    }
    /**
     * Returns Daf Yomi name without the 'Daf Yomi: ' prefix (e.g. "Pesachim 107").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      return this.daf.render(locale);
    }
    /**
     * Returns a link to sefaria.org or dafyomi.org
     */
    url() {
      const daf = this.daf;
      const tractate = daf.getName();
      const blatt = daf.getBlatt();
      if (tractate === "Kinnim" || tractate === "Midot") {
        return `https://www.dafyomi.org/index.php?masechta=meilah&daf=${blatt}a`;
      } else if (tractate === "Shekalim") {
        const aEntry = shekalimDafYomiMap[`${blatt}a`];
        const bEntry = shekalimDafYomiMap[`${blatt}b`];
        const aStart = aEntry.split("-")[0];
        const bEnd = bEntry.includes("-") ? bEntry.split("-")[1] : bEntry;
        const ref = `${aStart}-${bEnd}`.replaceAll(":", ".");
        return sefariaUrl("Jerusalem Talmud Shekalim", ref);
      } else {
        const name0 = dafYomiSefaria[tractate] || tractate;
        return sefariaUrl(name0, `${blatt}a`);
      }
    }
  };

  // node_modules/@hebcal/learning/dist/esm/DirshuAmudYomiEvent.js
  var DirshuAmudYomiEvent = class extends DailyLearningEvent {
    constructor(date) {
      const amud = calculateDirshuAmud(date);
      super(date, `${amud.name} ${amud.amud}${amud.side}`);
      __publicField(this, "amud");
      this.amud = amud;
    }
    get category() {
      return "Dirshu Amud HaYomi";
    }
    /**
     * Returns the name with "Dirshu Amud HaYomi: " prefix (e.g. "Dirshu Amud HaYomi: Shekalim 4b").
     * In Hebrew, uses full amud notation with "דף" and "ע״א"/"ע״ב" (e.g. "פסחים דף פ״ד ע״ב").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const prefix = Locale.gettext("Dirshu Amud HaYomi", locale);
      const amud = this.amud;
      const name = Locale.gettext(amud.name, locale);
      let amudStr;
      if (Locale.isHebrewLocale(locale)) {
        const sideStr = amud.side === "a" ? "ע״א" : "ע״ב";
        amudStr = name + " דף " + gematriya(amud.amud) + " " + sideStr;
      } else {
        amudStr = name + " " + amud.amud + amud.side;
      }
      return prefix + ": " + amudStr;
    }
    /**
     * Returns name of tractate and amud (e.g. "Shekalim 4b").
     * In Hebrew, uses short notation without "דף" and with plain "א"/"ב" (e.g. "פסחים פ״ד ב").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      const amud = this.amud;
      const name = Locale.gettext(amud.name, locale);
      if (Locale.isHebrewLocale(locale)) {
        const sideStr = amud.side === "a" ? "א" : "ב";
        return name + " " + gematriya(amud.amud) + " " + sideStr;
      }
      return name + " " + amud.amud + amud.side;
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const amud = this.amud;
      const tractate = amud.name;
      if (tractate === "Shekalim") {
        const entry = shekalimDafYomiMap[`${amud.amud}${amud.side}`];
        const ref = entry.replaceAll(":", ".");
        return sefariaUrl("Jerusalem Talmud Shekalim", ref);
      }
      const name0 = dafYomiSefaria[tractate] || tractate;
      return sefariaUrl(name0, `${amud.amud}${amud.side}`);
    }
    getCategories() {
      return ["dirshuAmudYomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/dirshuAmudYomi.js
  wrapSchedule("dirshuAmudYomi", dirshuAmudYomiStart, (hd) => new DirshuAmudYomiEvent(hd));

  // node_modules/@hebcal/learning/dist/esm/dirshuDafHalacha.json.js
  var dirshuDafHalacha_json_default = {
    "amud": { "from": 602, "volumes": [602, 1179], "extra": { "1235": 2 } },
    "readings": [
      "1:1",
      "1:1-1:2",
      "1:3-1:5",
      "1:5-1:9",
      "2:1-2:5",
      "2:6",
      "3:1-3:6",
      "3:7-3:12",
      "3:13-4:1",
      "4:1",
      "4:2-4:7",
      "4:8-4:13",
      "4:14-4:17",
      "4:18-4:21",
      "4:22-5",
      "6:1",
      "6:2",
      "6:3-6:4",
      "7-8:1",
      "8:2-8:5",
      "8:6-8:9",
      "8:10-8:12",
      "8:12-8:13",
      "8:13-8:14",
      "8:15-8:17",
      "9:1",
      "9:2-9:6",
      "10:1-10:5",
      "10:6",
      "10:7-10:10",
      "10:11-10:12",
      "11:1-11:2",
      "11:2-11:3",
      "11:4-11:5",
      "11:6-11:7",
      "11:8-11:9",
      "11:10-11:11",
      "11:12-11:14",
      "11:14-11:15",
      "12:1",
      "12:1-12:3",
      "13:1-13:3",
      "13:3",
      "14:1-14:2",
      "14:3",
      "14:4-14:5",
      "15:1-15:3",
      "15:4",
      "15:5-15:6",
      "16",
      "17:1-17:2",
      "17:3-18",
      "19-20",
      "21:1-21:2",
      "21:3-22",
      "23-24:4",
      "24:5-25:1",
      "25:2-25:4",
      "25:5",
      "25:6-25:9",
      "25:10-25:11",
      "25:11-25:12",
      "25:12-25:13",
      "25:13",
      "26-27:1",
      "27:1-27:3",
      "27:4-27:5",
      "27:6-27:8",
      "27:9",
      "27:10-27:11",
      "28",
      "29-30:2",
      "30:3-30:5",
      "31",
      "32:1-32:2",
      "32:3",
      "32:4-32:5",
      "32:6-32:8",
      "32:8-32:9",
      "32:9-32:12",
      "32:13-32:15",
      "32:15",
      "32:16",
      "32:16",
      "32:17",
      "32:17-32:18",
      "32:18",
      "32:18",
      "32:19",
      "32:20-32:23",
      "32:23-32:25",
      "32:25",
      "32:26-32:27",
      "32:28-32:32",
      "32:33-32:35",
      "32:36",
      "32:36",
      "32:36",
      "32:37",
      "32:38-32:39",
      "32:39-32:40",
      "32:41-32:42",
      "32:43-32:44",
      "32:45-32:49",
      "32:50-32:52",
      "33:1",
      "33:2-33:3",
      "33:3-33:4",
      "33:5",
      "34:1-34:2",
      "34:2",
      "34:2-34:3",
      "34:4-35",
      "36:1-36:3",
      "36:3",
      "36:3",
      "36:3",
      "36:3",
      "36:3",
      "36:3",
      "36:3",
      "36:3",
      "37:1-37:2",
      "37:3-38:3",
      "38:4-38:7",
      "38:8-38:11",
      "38:12-39:1",
      "39:1-39:2",
      "39:3-39:6",
      "39:7-39:10",
      "40:1-40:2",
      "40:3-40:8",
      "41",
      "42:1",
      "42:2-42:3",
      "42:3",
      "42:3-43:1",
      "43:1-43:4",
      "43:5-43:9",
      "44-45:1",
      "45:2-46:1",
      "46:1-46:4",
      "46:4-46:8",
      "46:9",
      "47:1-47:3",
      "47:4-47:8",
      "47:9-47:12",
      "47:13-47:14",
      "48-49",
      "50-51:3",
      "51:4-51:5",
      "51:6-51:9",
      "52:1",
      "52:1-53:2",
      "53:3-53:4",
      "53:4-53:5",
      "53:6-53:10",
      "53:11-53:15",
      "53:16-53:19",
      "53:19-53:21",
      "53:22-53:24",
      "53:25",
      "53:26-54:3",
      "54:3-55:1",
      "55:1-55:3",
      "55:3-55:5",
      "55:6-55:9",
      "55:10-55:12",
      "55:13-55:16",
      "55:17-55:21",
      "55:22-56:1",
      "56:1",
      "56:2-57",
      "58:1",
      "58:2-58:3",
      "58:4-58:7",
      "59:1-59:2",
      "59:3-59:4",
      "59:4-60:1",
      "60:2-60:4",
      "60:4-61:1",
      "61:2-61:5",
      "61:6-61:11",
      "61:12-61:20",
      "61:21-62:1",
      "62:2-62:5",
      "63:1-63:3",
      "63:4-63:9",
      "64",
      "65:1",
      "65:2-65:3",
      "66:1",
      "66:2-66:3",
      "66:4-66:5",
      "66:6-66:8",
      "66:8",
      "67",
      "68",
      "69:1",
      "69:1-69:2",
      "70:1-70:3",
      "70:4-70:5",
      "71:1",
      "71:2",
      "72",
      "73",
      "74:1",
      "74:2-74:4",
      "74:5-75:1",
      "75:1-75:2",
      "75:3-75:5",
      "75:6-76:3",
      "76:4-76:6",
      "76:7-76:8",
      "77-78",
      "79:1",
      "79:1",
      "79:2-79:3",
      "79:4-79:7",
      "79:8-80",
      "81",
      "82-83:1",
      "83:1-83:3",
      "83:4-83:5",
      "84",
      "85:1-85:2",
      "85:2-87:1",
      "87:1-87:3",
      "88:1",
      "88:1",
      "89:1",
      "89:1-89:2",
      "89:3-89:4",
      "89:5-89:7",
      "89:8-90:3",
      "90:4-90:7",
      "90:8-90:9",
      "90:10-90:12",
      "90:13-90:18",
      "90:19-90:22",
      "90:23-90:27",
      "91",
      "92:1-92:2",
      "92:2-92:3",
      "92:4-92:7",
      "92:8-93",
      "94:1-94:2",
      "94:3-94:8",
      "94:9-95:3",
      "95:4-97:1",
      "97:2-97:5",
      "98",
      "99",
      "100-101:2",
      "101:3-101:4",
      "102:1-102:3",
      "102:4-103",
      "104:1-104:4",
      "104:5-104:6",
      "104:7-106:1",
      "106:2-106:3",
      "107:1-107:2",
      "107:3-108:1",
      "108:2-108:4",
      "108:5-108:8",
      "108:9-108:10",
      "108:11-108:12",
      "109:1",
      "109:1-109:3",
      "110:1-110:3",
      "110:4-110:6",
      "110:7-110:8",
      "111-112",
      "113:1-113:7",
      "113:8-114:2",
      "114:2-114:4",
      "114:5-114:6",
      "114:7-114:8",
      "114:9-115",
      "116-117:1",
      "117:2-117:3",
      "117:4-118",
      "119:1-119:2",
      "119:3-120",
      "121-122:1",
      "122:1-123:2",
      "123:2-123:4",
      "123:5-124:2",
      "124:3-124:4",
      "124:5-124:8",
      "124:8",
      "124:9-124:12",
      "125:1-125:2",
      "125:2-126:2",
      "126:2-126:4",
      "127",
      "128:1",
      "128:2-128:4",
      "128:5-128:6",
      "128:6-128:8",
      "128:9-128:10",
      "128:11-128:13",
      "128:14-128:18",
      "128:18-128:20",
      "128:20-128:23",
      "128:24-128:25",
      "128:26-128:28",
      "128:29-128:32",
      "128:33-128:35",
      "128:36-128:37",
      "128:38-128:40",
      "128:41-128:44",
      "128:44-128:45",
      "128:45-129:1",
      "129:2-130",
      "131:1",
      "131:2-131:4",
      "131:4",
      "131:5-131:8",
      "131:8-132:1",
      "132:2",
      "132:2",
      "132:2",
      "132:2-134:1",
      "134:2",
      "135:1-135:2",
      "135:3-135:5",
      "135:6-135:9",
      "135:10-135:11",
      "135:12-135:14",
      "136-137:1",
      "137:2-137:3",
      "137:3-137:4",
      "137:4-137:6",
      "138",
      "139:1-139:3",
      "139:4-139:5",
      "139:6-139:11",
      "140",
      "141:1-141:3",
      "141:4-141:7",
      "141:8-142:1",
      "142:2-143:3",
      "143:4",
      "143:4",
      "143:4",
      "143:4-143:5",
      "144:1-144:3",
      "144:4-146:1",
      "146:2",
      "146:2-147:1",
      "147:1",
      "147:2-147:8",
      "148-149",
      "150:1-150:3",
      "150:4-150:5",
      "151:1",
      "151:1-151:5",
      "151:6-151:10",
      "151:11-151:12",
      "152:1",
      "152:1",
      "153:1-153:4",
      "153:5",
      "153:6-153:7",
      "153:7",
      "153:7",
      "153:7-153:8",
      "153:8-153:9",
      "153:10-153:11",
      "153:11-153:13",
      "153:14-153:17",
      "153:18-153:20",
      "153:21-153:22",
      "154:1-154:2",
      "154:3",
      "154:3-154:6",
      "154:6-154:8",
      "154:9-154:11",
      "154:11-154:14",
      "154:15",
      "155:1",
      "155:2-156:1",
      "156:1",
      "157-158:1",
      "158:2-158:4",
      "158:4-158:5",
      "158:6-158:10",
      "158:11-158:13",
      "159:1-159:2",
      "159:2-159:3",
      "159:4-159:5",
      "159:6-159:7",
      "159:7",
      "159:8-159:9",
      "159:10-159:13",
      "159:14-159:20",
      "160:1-160:2",
      "160:2-160:6",
      "160:7-160:10",
      "160:11-160:12",
      "160:12-160:13",
      "160:13-160:15",
      "161:1",
      "161:2-161:4",
      "162:1",
      "162:1",
      "162:2",
      "162:3-162:4",
      "162:4-162:6",
      "162:7-162:8",
      "162:9-162:10",
      "163",
      "164:1",
      "164:2-165:1",
      "165:1-165:2",
      "166-167:1",
      "167:1-167:3",
      "167:4-167:5",
      "167:6",
      "167:7-167:10",
      "167:11-167:12",
      "167:13-167:15",
      "167:16-167:20",
      "168:1-168:4",
      "168:5",
      "168:6-168:7",
      "168:7-168:8",
      "168:8-168:9",
      "168:10",
      "168:11-168:12",
      "168:13",
      "168:13-168:14",
      "168:15-168:17",
      "169:1",
      "169:2-170:1",
      "170:1-170:7",
      "170:8-170:16",
      "170:17-170:21",
      "170:22-171:1",
      "171:1-171:5",
      "172-173",
      "174:1-174:3",
      "174:4-174:5",
      "174:6-174:7",
      "174:7",
      "174:8",
      "175:1-175:2",
      "175:3-175:6",
      "176",
      "177:1",
      "177:1-177:2",
      "177:3-177:5",
      "178:1",
      "178:1-178:2",
      "178:2",
      "178:2",
      "178:3",
      "178:4-178:7",
      "179:1",
      "179:2-179:4",
      "179:5-180:3",
      "180:4-181:1",
      "181:2-181:6",
      "181:7-182:1",
      "182:2",
      "182:3-183:1",
      "183:2-183:4",
      "183:5-183:6",
      "183:7-183:12",
      "184:1-184:4",
      "184:5-184:6",
      "185:1-185:4",
      "185:5",
      "186-187:1",
      "187:2-188:2",
      "188:3-188:5",
      "188:6",
      "188:7",
      "188:7-188:10",
      "189:1",
      "189:2-190:2",
      "190:3-190:4",
      "190:5-191",
      "192:1",
      "192:2-193:1",
      "193:1-193:2",
      "193:3-193:4",
      "193:5-193:6",
      "194",
      "195:1-195:2",
      "195:3-196:1",
      "196:2-196:4",
      "197:1-197:2",
      "197:3-197:4",
      "197:4-198",
      "199:1-199:4",
      "199:5-199:9",
      "199:10-199:11",
      "200:1",
      "200:2-201:1",
      "201:1-201:4",
      "202:1",
      "202:2",
      "202:3-202:4",
      "202:4-202:6",
      "202:7-202:8",
      "202:9-202:10",
      "202:11",
      "202:12-202:14",
      "202:15-202:17",
      "202:18-203:2",
      "203:3-203:7",
      "203:8-204:1",
      "204:1-204:2",
      "204:3-204:5",
      "204:6-204:7",
      "204:8-204:10",
      "204:11-204:13",
      "205:1",
      "205:2",
      "205:3-206:1",
      "206:2-206:3",
      "206:4-206:5",
      "206:6-207",
      "208:1-208:2",
      "208:3-208:5",
      "208:6-208:7",
      "208:8",
      "208:9",
      "208:10",
      "208:11-208:15",
      "208:16-208:17",
      "208:18-209:1",
      "209:2",
      "209:3-210:1",
      "210:1",
      "210:2",
      "211:1",
      "211:1-211:2",
      "211:3-211:4",
      "211:5",
      "211:6",
      "212:1",
      "212:1-212:2",
      "213:1",
      "213:1-213:3",
      "214-215:1",
      "215:2",
      "215:3-215:4",
      "216:1-216:2",
      "216:2",
      "216:3-216:5",
      "216:6-216:9",
      "216:10-216:11",
      "216:12-216:14",
      "217:1",
      "217:2-217:3",
      "217:4-217:8",
      "218:1-218:3",
      "218:4-218:6",
      "218:7-218:8",
      "218:9",
      "219:1-219:2",
      "219:3-219:4",
      "219:4-219:7",
      "219:8-220:1",
      "220:2-221:1",
      "221:2-222:3",
      "222:4-223:1",
      "223:2-223:3",
      "223:4-223:5",
      "223:6-224:5",
      "224:6-224:13",
      "225:1-225:2",
      "225:3-225:4",
      "225:5-225:7",
      "225:8-225:10",
      "226-227:1",
      "227:2-228",
      "229",
      "230",
      "231",
      "232:1-232:2",
      "232:2",
      "232:2-232:3",
      "233:1",
      "233:1",
      "233:2-234:1",
      "234:1-235:1",
      "235:1",
      "235:2",
      "235:3-235:4",
      "236:1-236:2",
      "236:3-238:1",
      "238:2-239:1",
      "239:1-239:2",
      "240:1-240:2",
      "240:3-240:6",
      "240:6-240:10",
      "240:11-240:14",
      "240:15-241",
      "242:1",
      "242:1",
      "243:1",
      "243:1-243:2",
      "244:1",
      "244:1",
      "244:2",
      "244:3-244:5",
      "244:5-244:6",
      "244:6",
      "245:1",
      "245:1-245:2",
      "245:3-245:5",
      "245:6-246:1",
      "246:2-246:3",
      "246:3",
      "246:4-246:5",
      "246:5",
      "247:1",
      "247:2-247:6",
      "248:1",
      "248:2-248:3",
      "248:4",
      "248:4-249:1",
      "249:2",
      "249:2-249:3",
      "249:4",
      "250:1",
      "250:1-250:2",
      "251:1-251:2",
      "251:2-252:1",
      "252:1-252:2",
      "252:2-252:3",
      "252:4",
      "252:5",
      "252:5-252:7",
      "253:1",
      "253:1",
      "253:1",
      "253:1",
      "253:2",
      "253:2",
      "253:3-253:4",
      "253:5",
      "253:5",
      "253:5-254:1",
      "254:1-254:2",
      "254:3-254:5",
      "254:5-254:6",
      "254:7-254:9",
      "255",
      "256-257:1",
      "257:1-257:3",
      "257:4-257:7",
      "257:8",
      "257:8-258",
      "259:1",
      "259:2-259:7",
      "259:7",
      "260:1",
      "260:2-261:1",
      "261:1",
      "261:2",
      "261:2",
      "261:3-261:4",
      "262:1-262:3",
      "262:3-263:1",
      "263:2-263:3",
      "263:4",
      "263:5",
      "263:6-263:9",
      "263:10-263:13",
      "263:14-263:17",
      "264:1-264:2",
      "264:3-264:6",
      "264:7-265:3",
      "265:4",
      "266:1",
      "266:2-266:6",
      "266:7-266:8",
      "266:9-266:11",
      "266:12-267:1",
      "267:2-268:1",
      "268:2-268:4",
      "268:5-268:11",
      "268:12-269",
      "270",
      "271:1",
      "271:2-271:3",
      "271:4-271:5",
      "271:6",
      "271:7-271:10",
      "271:11-271:12",
      "271:13",
      "271:14",
      "271:15-271:17",
      "272:1-272:3",
      "272:4-272:8",
      "272:9",
      "272:10-273:1",
      "273:2-273:3",
      "273:4",
      "273:5-273:6",
      "273:7-274:3",
      "274:4-275:1",
      "275:2-275:5",
      "275:6-275:12",
      "276:1",
      "276:2",
      "276:3",
      "276:4-276:5",
      "277:1-277:2",
      "277:3",
      "277:4-278",
      "279:1-279:2",
      "279:3-279:5",
      "279:6-280",
      "281",
      "282:1-282:3",
      "282:4",
      "282:5-283",
      "284:1-284:4",
      "284:5-284:7",
      "285:1-285:3",
      "285:4-285:7",
      "286:1-286:3",
      "286:4-288:1",
      "288:2-288:4",
      "288:5-288:8",
      "288:9-289",
      "290",
      "291:1-291:2",
      "291:3-291:4",
      "291:5-292:1",
      "292:2-293:1",
      "293:2-293:3",
      "294",
      "295-296:1",
      "296:2",
      "296:3-296:7",
      "296:8-297:2",
      "297:3-297:5",
      "298:1-298:3",
      "298:4-298:6",
      "298:7-298:14",
      "298:15",
      "299:1-299:2",
      "299:3-299:5",
      "299:6-299:7",
      "299:8-299:10",
      "300",
      "301:1-301:6",
      "301:7",
      "301:8-301:10",
      "301:11-301:12",
      "301:13-301:16",
      "301:17-301:20",
      "301:21-301:22",
      "301:23-301:24",
      "301:25",
      "301:26-301:29",
      "301:30-301:31",
      "301:32-301:35",
      "301:36-301:38",
      "301:39-301:40",
      "301:41-301:43",
      "301:44-301:47",
      "301:48-301:51",
      "302:1",
      "302:2-302:3",
      "302:4-302:6",
      "302:7-302:8",
      "302:9",
      "302:9",
      "302:10",
      "302:11-302:12",
      "302:13-303:2",
      "303:3-303:9",
      "303:10-303:14",
      "303:15-303:16",
      "303:17-303:18",
      "303:19-303:24",
      "303:25-303:27",
      "304:1",
      "304:1-304:2",
      "304:3-305:1",
      "305:1-305:7",
      "305:8-305:11",
      "305:12-305:17",
      "305:18-305:19",
      "305:20-305:22",
      "305:23-306:1",
      "306:2-306:4",
      "306:4-306:6",
      "306:6-306:7",
      "306:8-306:11",
      "306:12-306:13",
      "306:14",
      "307:1-307:3",
      "307:4-307:5",
      "307:6-307:8",
      "307:9-307:11",
      "307:12-307:15",
      "307:16-307:19",
      "307:20-307:22",
      "308:1",
      "308:2-308:3",
      "308:4-308:6",
      "308:7-308:8",
      "308:9-308:10",
      "308:11-308:14",
      "308:15-308:17",
      "308:18-308:20",
      "308:21-308:26",
      "308:27-308:30",
      "308:31-308:35",
      "308:36-308:40",
      "308:41-308:45",
      "308:46-308:52",
      "309:1-309:3",
      "309:4",
      "309:4-310:2",
      "310:2-310:5",
      "310:6-310:7",
      "310:7-310:8",
      "310:9-311:1",
      "311:2",
      "311:3-311:7",
      "311:8",
      "311:9-312:1",
      "312:2-312:8",
      "312:9-313:1",
      "313:1-313:2",
      "313:3-313:4",
      "313:5-313:7",
      "313:8-314:1",
      "314:1-314:2",
      "314:3-314:6",
      "314:7-314:10",
      "314:11-314:12",
      "315:1",
      "315:2",
      "315:3",
      "315:4-315:6",
      "315:7-315:9",
      "315:10-315:11",
      "315:12-315:13",
      "316:1",
      "316:2",
      "316:3-316:4",
      "316:5-316:6",
      "316:7",
      "316:8",
      "316:9",
      "316:9",
      "316:10-316:11",
      "316:12",
      "316:12",
      "317:1",
      "317:1",
      "317:2-317:3",
      "317:4-317:7",
      "318:1",
      "318:2-318:3",
      "318:4",
      "318:4",
      "318:4",
      "318:5",
      "318:6-318:8",
      "318:9-318:10",
      "318:11-318:12",
      "318:13-318:14",
      "318:15-318:16",
      "318:17-318:18",
      "318:19",
      "319:1",
      "319:2-319:3",
      "319:3",
      "319:4-319:6",
      "319:7-319:9",
      "319:10-319:11",
      "319:12-319:14",
      "319:15-319:16",
      "319:17-320:1",
      "320:1",
      "320:2-320:5",
      "320:6-320:7",
      "320:8-320:13",
      "320:14-320:18",
      "320:18",
      "320:19-321:2",
      "321:3-321:4",
      "321:5-321:7",
      "321:8-321:11",
      "321:12",
      "321:13-321:14",
      "321:14",
      "321:15-321:16",
      "321:16-321:18",
      "321:19",
      "322:1-322:3",
      "322:4-322:5",
      "322:6",
      "323:1-323:4",
      "323:4-323:5",
      "323:6-323:7",
      "323:8-323:10",
      "324:1-324:3",
      "324:4-324:8",
      "324:9-324:14",
      "324:15-325:1",
      "325:2-325:4",
      "325:5-325:7",
      "325:8",
      "325:9-325:10",
      "325:10",
      "325:11-325:13",
      "325:14-325:16",
      "326:1-326:5",
      "326:6-326:8",
      "326:9-326:10",
      "326:11-327:2",
      "327:3-328:2",
      "328:3",
      "328:4-328:7",
      "328:8-328:12",
      "328:13-328:16",
      "328:17-328:18",
      "328:19-328:24",
      "328:25-328:28",
      "328:29-328:34",
      "328:35-328:37",
      "328:38-328:42",
      "328:43-328:47",
      "328:48-328:49",
      "329:1-329:3",
      "329:4-329:9",
      "330:1-330:3",
      "330:4-330:5",
      "330:6-330:7",
      "330:8-331:1",
      "331:2-331:4",
      "331:5-331:6",
      "331:7-331:9",
      "331:10-332",
      "333:1",
      "333:2-334:1",
      "334:2-334:3",
      "334:4-334:9",
      "334:10-334:12",
      "334:13-334:14",
      "334:15-334:21",
      "334:22-334:25",
      "334:26",
      "334:27-335:1",
      "335:2-335:5",
      "336:1",
      "336:2-336:3",
      "336:4-336:8",
      "336:9-336:11",
      "336:12-336:13",
      "336:13-337:1",
      "337:2",
      "337:3-337:4",
      "338:1",
      "338:2",
      "338:3-338:7",
      "338:8-339:3",
      "339:4",
      "339:4",
      "339:5-339:6",
      "339:7",
      "340:1",
      "340:2-340:3",
      "340:3",
      "340:4",
      "340:4",
      "340:4-340:5",
      "340:6-340:7",
      "340:8-340:12",
      "340:13",
      "340:14",
      "341",
      "342",
      "343:1",
      "343:1",
      "344:1",
      "344:2",
      "345:1-345:3",
      "345:4-345:6",
      "345:7",
      "345:8-345:9",
      "345:10-345:12",
      "345:13-345:14",
      "345:15-345:17",
      "345:18-345:19",
      "346:1-346:3",
      "346:3",
      "346:3",
      "347",
      "348",
      "349:1-349:2",
      "349:3-349:4",
      "349:5-350:1",
      "350:2-351",
      "352:1",
      "352:2-353:1",
      "353:2-353:3",
      "354",
      "355:1",
      "355:1",
      "355:2-355:3",
      "355:4-355:5",
      "356",
      "357:1",
      "357:2-357:3",
      "358:1",
      "358:1",
      "358:2",
      "358:2-358:3",
      "358:4-358:7",
      "358:8-358:9",
      "358:10",
      "358:11",
      "358:12-358:14",
      "359",
      "360:1-360:2",
      "360:3",
      "361",
      "362:1-362:2",
      "362:3-362:4",
      "362:5-362:7",
      "362:8-362:9",
      "362:10-362:12",
      "363:1-363:2",
      "363:3-363:5",
      "363:6-363:7",
      "363:8-363:12",
      "363:13-363:15",
      "363:16-363:22",
      "363:23-363:25",
      "363:26",
      "363:26",
      "363:26-363:27",
      "363:28-363:29",
      "363:30",
      "363:31-363:33",
      "363:34-363:36",
      "364:1",
      "364:2",
      "364:3-364:5",
      "365:1-365:2",
      "365:3",
      "365:3-365:4",
      "365:5-365:8",
      "366:1-366:2",
      "366:2",
      "366:3",
      "366:4-366:5",
      "366:6-366:8",
      "366:9-366:10",
      "366:11-366:14",
      "366:15-367:1",
      "367:1",
      "368:1-368:2",
      "368:3-368:5",
      "369",
      "370:1-370:2",
      "370:3",
      "370:4-370:5",
      "370:6-370:8",
      "370:8-371:1",
      "371:2-371:3",
      "371:4-371:5",
      "371:6-372:1",
      "372:2-372:3",
      "372:4-372:5",
      "372:6-372:7",
      "372:8",
      "372:9-372:12",
      "372:13-372:16",
      "372:17-372:19",
      "373",
      "374:1",
      "374:2-374:4",
      "375:1-375:2",
      "375:3-376:1",
      "376:2-376:4",
      "377",
      "378:1-378:3",
      "378:4-379",
      "380:1-380:3",
      "380:4",
      "381:1-381:3",
      "381:4-381:7",
      "382:1",
      "382:1-382:2",
      "382:3-382:5",
      "382:6-382:9",
      "382:10-382:13",
      "382:14-382:15",
      "382:16-382:18",
      "382:19-382:20",
      "383",
      "384",
      "385",
      "386:1-386:2",
      "386:3-386:5",
      "386:6-386:7",
      "386:8-386:9",
      "387",
      "388-389",
      "390-391:1",
      "391:1",
      "391:2-392:1",
      "392:2-392:4",
      "392:5-392:8",
      "393",
      "394",
      "395-396",
      "397:1-397:4",
      "397:5-397:9",
      "397:10-397:15",
      "397:16-397:18",
      "398:1-398:4",
      "398:5-398:6",
      "398:6-398:7",
      "398:8-398:10",
      "398:11-399:4",
      "399:5-399:8",
      "399:9-399:11",
      "400",
      "401",
      "402",
      "403-404:1",
      "404:1",
      "405:1-405:4",
      "405:5-405:6",
      "405:7-405:8",
      "405:9",
      "406-407",
      "408:1",
      "408:1",
      "408:1-408:2",
      "408:3-409:1",
      "409:2-409:4",
      "409:5-409:6",
      "409:7",
      "409:8-409:10",
      "409:11",
      "409:12-410:1",
      "410:2-410:3",
      "411-412",
      "413",
      "414",
      "415:1-415:2",
      "415:3-416:1",
      "416:2",
      "416:3-416:5",
      "417",
      "418:1-418:2",
      "418:3-419",
      "420-421",
      "422:1",
      "422:2-422:3",
      "422:4-422:7",
      "423",
      "424-425:1",
      "425:2-426:1",
      "426:2",
      "426:2",
      "426:2-426:4",
      "427",
      "428:1-428:3",
      "428:4-428:5",
      "428:6-428:7",
      "428:8",
      "429:1",
      "429:2",
      "430-431:1",
      "431:2",
      "432",
      "433:1-433:3",
      "433:4-433:7",
      "433:8-433:9",
      "433:10-433:11",
      "434:1-434:3",
      "434:4",
      "435-436:1",
      "436:1",
      "436:2-436:3",
      "437:1",
      "437:2-437:4",
      "438",
      "439",
      "440:1",
      "440:2",
      "440:3-440:4",
      "441:1",
      "441:2",
      "442:1",
      "442:2",
      "442:3-442:4",
      "442:5-442:7",
      "442:8-442:9",
      "442:10-442:11",
      "443:1",
      "443:2",
      "443:3",
      "444:1",
      "444:2-444:4",
      "444:5-444:7",
      "444:7-444:8",
      "445:1",
      "445:2",
      "445:3-446:1",
      "446:2-446:4",
      "447:1",
      "447:1",
      "447:2",
      "447:3",
      "447:4",
      "447:5",
      "447:5",
      "447:5",
      "447:5",
      "447:6-447:7",
      "447:8",
      "447:9-447:10",
      "447:11",
      "447:11-447:12",
      "448:1-448:2",
      "448:3",
      "448:3",
      "448:3",
      "448:3",
      "448:3",
      "448:4",
      "448:5",
      "448:6-448:7",
      "449",
      "450:1-450:3",
      "450:4-450:6",
      "450:6",
      "450:7",
      "451:1",
      "451:1-451:2",
      "451:3",
      "451:4-451:5",
      "451:6-451:9",
      "451:10-451:11",
      "451:12",
      "451:13-451:14",
      "451:15-451:16",
      "451:17",
      "451:18",
      "451:19-451:21",
      "451:21",
      "451:22",
      "451:23-451:24",
      "451:25-451:27",
      "452:1",
      "452:1",
      "452:2",
      "452:3-452:7",
      "453:1",
      "453:2-453:3",
      "453:4",
      "453:5",
      "453:6-453:7",
      "453:8-453:9",
      "454:1-454:2",
      "454:3",
      "454:4",
      "455:1",
      "455:1-455:2",
      "455:3",
      "455:4-455:6",
      "456",
      "457:1",
      "457:1",
      "457:2",
      "458",
      "459:1",
      "459:2",
      "459:3-459:4",
      "459:4-459:6",
      "460:1",
      "460:2-460:3",
      "460:4-460:5",
      "460:6-460:7",
      "461:1",
      "461:2",
      "461:3",
      "461:4-461:5",
      "461:5",
      "461:5",
      "462:1-462:2",
      "462:3",
      "462:4-462:5",
      "462:6",
      "462:7-463:1",
      "463:2-464",
      "465:1-465:2",
      "465:3",
      "466:1-466:2",
      "466:3-466:4",
      "466:4",
      "466:4-466:5",
      "466:6-467:1",
      "467:2",
      "467:3-467:4",
      "467:5-467:8",
      "467:8",
      "467:8-467:9",
      "467:10",
      "467:11",
      "467:12",
      "467:12",
      "467:13",
      "467:14",
      "467:14",
      "467:14",
      "467:15-467:16",
      "468:1-468:3",
      "468:4",
      "468:5-468:10",
      "469",
      "470",
      "471:1",
      "471:2-471:3",
      "472:1-472:4",
      "472:5-472:7",
      "472:8-472:9",
      "472:10-472:16",
      "473:1",
      "473:2-473:3",
      "473:4",
      "473:5",
      "473:5",
      "473:6",
      "473:7-474",
      "475:1",
      "475:1",
      "475:2-475:4",
      "475:5-475:7",
      "476",
      "477",
      "478-479:1",
      "479:1-480:1",
      "480-482",
      "482:1",
      "482:1",
      "483",
      "484-485",
      "486",
      "487:1",
      "487:2-487:4",
      "488",
      "489:1",
      "489:1",
      "489:2",
      "489:3-489:4",
      "489:5-489:7",
      "489:8-489:9",
      "489:10",
      "490:1-490:5",
      "490:6-490:9",
      "491-492",
      "493:1-493:2",
      "493:3-493:4",
      "494:1",
      "494:2-494:3",
      "494:3",
      "495:1",
      "495:2-495:4",
      "495:4",
      "496:1-496:2",
      "496:3",
      "497:1-497:2",
      "497:3-497:5",
      "497:6-497:7",
      "497:8-497:11",
      "497:12-497:15",
      "497:16-497:17",
      "498:1-498:3",
      "498:4-498:5",
      "498:6",
      "498:7-498:8",
      "498:9-498:10",
      "498:11-498:13",
      "498:14-498:15",
      "498:16",
      "498:18",
      "498:19-499:2",
      "499:3-499:4",
      "499:5-500:1",
      "500:2-500:3",
      "500:4-500:5",
      "500:6",
      "501:1-501:3",
      "501:4-501:6",
      "501:7",
      "502:1-502:2",
      "502:3-502:4",
      "503:1",
      "503:1-504:1",
      "504:1-504:2",
      "504:3-504:4",
      "505:1",
      "505:1",
      "506:1-506:2",
      "506:3",
      "506:3-506:4",
      "506:5-506:9",
      "507:1-507:2",
      "507:3-507:4",
      "507:4",
      "507:5-507:6",
      "507:7",
      "508-509:1",
      "509:1-509:2",
      "509:3-509:5",
      "509:6-510:1",
      "510:2-510:3",
      "510:4-510:7",
      "510:8-511:1",
      "511:2",
      "511:2-511:3",
      "511:4",
      "512:1",
      "512:1-512:2",
      "512:3-513:2",
      "513:3-513:5",
      "513:6-513:7",
      "513:8-514:1",
      "514:2",
      "514:3",
      "514:4-514:5",
      "514:6-514:7",
      "514:8-514:11"
    ]
  };

  // node_modules/@hebcal/learning/dist/esm/dirshuDafHalachaBase.js
  var startDate2 = new Date(2022, 1, 20);
  var dirshuDafHalachaStart = greg2abs(startDate2);
  var readings = dirshuDafHalacha_json_default.readings;
  var amudFrom = dirshuDafHalacha_json_default.amud.from;
  var amudVolumes = dirshuDafHalacha_json_default.amud.volumes;
  var amudExtra = Object.entries(dirshuDafHalacha_json_default.amud.extra).map(([idx, n]) => [
    Number(idx),
    n
  ]);
  var week0 = dirshuDafHalachaStart - dirshuDafHalachaStart % 7;
  var startOrdinal = dirshuDafHalachaStart - week0;
  function ordinal(abs) {
    const n = abs - week0;
    const week = Math.floor(n / 7);
    return week * 5 + (n - week * 7);
  }
  function learningDayAbs(n) {
    return week0 + Math.floor(n / 5) * 7 + n % 5;
  }
  var dirshuDafHalachaEnd = learningDayAbs(readings.length - 1 + startOrdinal);
  function splitReading(str) {
    const idx = str.indexOf("-");
    return idx === -1 ? [str, void 0] : [str.substring(0, idx), str.substring(idx + 1)];
  }
  function amudFor(idx) {
    if (idx < amudFrom) {
      return {};
    }
    let volStart = amudVolumes[0];
    for (const v of amudVolumes) {
      if (v > idx)
        break;
      volStart = v;
    }
    let n = idx - volStart;
    for (const [at, count] of amudExtra) {
      if (at >= volStart && at < idx)
        n += count;
    }
    return { daf: 2 + Math.floor(n / 2), side: n % 2 === 0 ? "a" : "b" };
  }
  function dirshuDafHalacha(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, dirshuDafHalachaStart, "Daf HaYomi B'Halacha");
    const dow = cday % 7;
    if (dow < 5) {
      const idx = ordinal(cday) - startOrdinal;
      if (idx >= readings.length) {
        return null;
      }
      const [b2, e2] = splitReading(readings[idx]);
      return { b: b2, e: e2, review: false, ...amudFor(idx) };
    }
    const first = ordinal(cday - dow) - startOrdinal;
    const last = first + 4;
    if (first < 0 || last >= readings.length) {
      return null;
    }
    const [b] = splitReading(readings[first]);
    const [lastB, lastE] = splitReading(readings[last]);
    const e = lastE ?? lastB;
    return { b, e: e === b ? void 0 : e, review: true };
  }

  // node_modules/@hebcal/learning/dist/esm/DirshuDafHalachaEvent.js
  var BOOK_NAME = "Mishnah Berurah";
  var PROGRAM_NAME = "Daf HaYomi B'Halacha";
  var SEFARIA_BOOK = "Shulchan Arukh, Orach Chayim";
  function gematriyaRef(ref) {
    return ref.split(":").map(gematriyaNN).join(":");
  }
  function renderRange(reading, hebrew) {
    const { b, e } = reading;
    if (!hebrew) {
      return e ? formatBeginEndRange(b, e) : b;
    }
    const begin = gematriyaRef(b);
    if (!e) {
      return begin;
    }
    const p1 = b.split(":");
    const p2 = e.split(":");
    const end = p1[0] === p2[0] && p2.length > 1 ? gematriyaNN(p2[1]) : gematriyaRef(e);
    return begin + "-" + end;
  }
  var DirshuDafHalachaEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      const range3 = renderRange(reading, false);
      const chazarah = reading.review ? "Chazarah " : "";
      super(date, `${chazarah}${BOOK_NAME} ${range3}`);
      __publicField(this, "reading");
      this.reading = reading;
    }
    get category() {
      return PROGRAM_NAME;
    }
    /**
     * Returns the name with "Daf HaYomi B'Halacha: " prefix
     * (e.g. "Daf HaYomi B'Halacha: Mishnah Berurah 345:1-3").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return Locale.gettext(PROGRAM_NAME, locale) + ": " + this.renderBrief(locale);
    }
    /**
     * Returns the book name and reference without the program name
     * (e.g. "Mishnah Berurah 345:1-3", or "Chazarah Mishnah Berurah 345:1-346:3"
     * on the Friday and Shabbat review days).
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      const reading = this.reading;
      const prefix = reading.review ? Locale.gettext("Chazarah", locale) + " " : "";
      const book = Locale.gettext(BOOK_NAME, locale);
      return prefix + book + " " + renderRange(reading, Locale.isHebrewLocale(locale));
    }
    /**
     * Returns a link to sefaria.org for the Shulchan Arukh, Orach Chayim
     * siman and se'if covered by this reading.
     */
    url() {
      const { b, e } = this.reading;
      const wholeSiman = b.indexOf(":") === -1 || e && e.indexOf(":") === -1;
      const range3 = e && !wholeSiman ? formatBeginEndRange(b, e) : b;
      return sefariaUrl(SEFARIA_BOOK, range3.replaceAll(":", "."));
    }
    getCategories() {
      return ["dirshuDafHalacha"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/dirshuDafHalacha.js
  wrapSchedule("dirshuDafHalacha", dirshuDafHalachaStart, (hd) => {
    const reading = dirshuDafHalacha(hd);
    return reading === null ? null : new DirshuDafHalachaEvent(hd, reading);
  });

  // node_modules/@hebcal/learning/dist/esm/chofetzChaimBase.js
  var { TISHREI: TISHREI5, CHESHVAN: CHESHVAN5, KISLEV: KISLEV4, TEVET: TEVET4, SHVAT: SHVAT4, ADAR_I: ADAR_I4, ADAR_II: ADAR_II5, NISAN: NISAN8, IYYAR: IYYAR5, SIVAN: SIVAN5, TAMUZ: TAMUZ4, AV: AV5, ELUL: ELUL4 } = months;
  var startDate3 = new HDate(1, TISHREI5, 5634);
  var chofetzChaimStart = startDate3.abs();
  var Hakdamah = "Hakdamah";
  var Psichah = "Psichah";
  var Lavin = "Lavin";
  var Asin = "Asin";
  var Arurin = "Arurin";
  var HilchosLH = "HilchosLH";
  var HilchosRechilus = "HilchosRechilus";
  var Tziyurim = "Tziyurim";
  var intro = "Introduction to the Laws of the Prohibition of Lashon Hara and Rechilut";
  var englishNames = {
    Hakdamah: "Preface",
    Psichah: `${intro}, Opening Comments`,
    Lavin: `${intro}, Negative Commandments`,
    Asin: `${intro}, Positive Commandments`,
    Arurin: `${intro}, Curses`,
    HilchosLH: "Part One, The Prohibition Against Lashon Hara",
    HilchosRechilus: "Part Two, The Prohibition Against Rechilut",
    Tziyurim: "Illustrations"
  };
  var simple = [
    [[1, TISHREI5, 1, SHVAT4, 1, SIVAN5], Hakdamah, 1, 4, "ברוך ד׳", "שכינתו בתוכנו"],
    [[2, TISHREI5, 2, SHVAT4, 2, SIVAN5], Hakdamah, 5, 10, "וכאשר נחפשה", "מגדל העון"],
    [[3, TISHREI5, 3, SHVAT4, 3, SIVAN5], Hakdamah, 11, 16, "ונראה פשוט", "לאין שעור"],
    [[4, TISHREI5, 4, SHVAT4, 4, SIVAN5], Hakdamah, 17, 22, "ואחשבה", "בפנים הספר"],
    [[5, TISHREI5, 5, SHVAT4, 5, SIVAN5], Hakdamah, 23, 27, "על כן", "צד הדי"],
    [[6, TISHREI5, 6, SHVAT4, 6, SIVAN5], Hakdamah, 28, [33, 34], "ואחלה להקורא", "במהרה בימינו אמן"],
    [[7, TISHREI5, 6, SHVAT4, 6, SIVAN5], Hakdamah, 29, 32, "ואל יפלא", "לעון כלל"],
    [[8, TISHREI5, 7, SHVAT4, 7, SIVAN5], Psichah, 1, 4],
    [[9, TISHREI5, 8, SHVAT4, 8, SIVAN5], Psichah, 5, 11],
    [[10, TISHREI5, 9, SHVAT4, 9, SIVAN5], Lavin, 1, 2],
    [[11, TISHREI5, 10, SHVAT4, 10, SIVAN5], Lavin, 3, 4],
    [[12, TISHREI5, 11, SHVAT4, 11, SIVAN5], Lavin, 5, 6],
    [[13, TISHREI5, 12, SHVAT4, 12, SIVAN5], Lavin, 7, 9],
    [[14, TISHREI5, 13, SHVAT4, 13, SIVAN5], Lavin, 10, 11],
    [[15, TISHREI5, 14, SHVAT4, 14, SIVAN5], Lavin, 12, 13],
    [[16, TISHREI5, 15, SHVAT4, 15, SIVAN5], Lavin, 14, 15],
    [[17, TISHREI5, 16, SHVAT4, 16, SIVAN5], Lavin, 16, 17],
    [[18, TISHREI5, 17, SHVAT4, 17, SIVAN5], Asin, 1, 2],
    [[19, TISHREI5, 18, SHVAT4, 18, SIVAN5], Asin, 3, 4],
    [[20, TISHREI5, 19, SHVAT4, 19, SIVAN5], Asin, 5, 6],
    [[21, TISHREI5, 20, SHVAT4, 20, SIVAN5], Asin, 7, 8],
    [[22, TISHREI5, 21, SHVAT4, 21, SIVAN5], Asin, 9, 10],
    [[23, TISHREI5, 22, SHVAT4, 22, SIVAN5], Asin, 11, 12],
    [[24, TISHREI5, 23, SHVAT4, 23, SIVAN5], Asin, 13, 14],
    [[25, TISHREI5, 24, SHVAT4, 24, SIVAN5], Arurin],
    [[26, TISHREI5, 25, SHVAT4, 25, SIVAN5], HilchosLH, 1.1, 1.2],
    [[27, TISHREI5, 26, SHVAT4, 26, SIVAN5], HilchosLH, 1.3, 1.4],
    [[28, TISHREI5, 27, SHVAT4, 27, SIVAN5], HilchosLH, 1.5, 1.6],
    [[29, TISHREI5, 28, SHVAT4, 28, SIVAN5], HilchosLH, 1.7, 1.9],
    [[30, TISHREI5, 29, SHVAT4, 29, SIVAN5], HilchosLH, 2.1, 2.2],
    [[1, CHESHVAN5, 30, SHVAT4, 30, SIVAN5], HilchosLH, 2.3, 2.4],
    [[2, CHESHVAN5, 1, ADAR_I4, 1, TAMUZ4], HilchosLH, 2.5, 2.6],
    [[3, CHESHVAN5, 2, ADAR_I4, 2, TAMUZ4], HilchosLH, 2.7, 2.8],
    [[4, CHESHVAN5, 3, ADAR_I4, 3, TAMUZ4], HilchosLH, 2.9, "2.10"],
    [[5, CHESHVAN5, 4, ADAR_I4, 4, TAMUZ4], HilchosLH, 2.11],
    [[6, CHESHVAN5, 5, ADAR_I4, 5, TAMUZ4], HilchosLH, 2.12, 2.13],
    [[7, CHESHVAN5, 6, ADAR_I4, 6, TAMUZ4], HilchosLH, 3.1, 3.2],
    [[8, CHESHVAN5, 7, ADAR_I4, 7, TAMUZ4], HilchosLH, 3.3, 3.4],
    [[9, CHESHVAN5, 8, ADAR_I4, 8, TAMUZ4], HilchosLH, 3.5, 3.6],
    [[10, CHESHVAN5, 9, ADAR_I4, 9, TAMUZ4], HilchosLH, 3.7, 3.8],
    [[11, CHESHVAN5, 10, ADAR_I4, 10, TAMUZ4], HilchosLH, 4.1, 4.2],
    [[12, CHESHVAN5, 11, ADAR_I4, 11, TAMUZ4], HilchosLH, 4.3, 4.4],
    [[13, CHESHVAN5, 12, ADAR_I4, 12, TAMUZ4], HilchosLH, 4.5, 4.6],
    [[14, CHESHVAN5, 13, ADAR_I4, 13, TAMUZ4], HilchosLH, 4.7, 4.8],
    [[15, CHESHVAN5, 14, ADAR_I4, 14, TAMUZ4], HilchosLH, 4.9, "4.10"],
    [[16, CHESHVAN5, 15, ADAR_I4, 15, TAMUZ4], HilchosLH, 4.11],
    [[17, CHESHVAN5, 16, ADAR_I4, 16, TAMUZ4], HilchosLH, 4.12, 5.1],
    [[18, CHESHVAN5, 17, ADAR_I4, 17, TAMUZ4], HilchosLH, 5.2, 5.4],
    [[19, CHESHVAN5, 18, ADAR_I4, 18, TAMUZ4], HilchosLH, 5.5, 5.6],
    [[20, CHESHVAN5, 19, ADAR_I4, 19, TAMUZ4], HilchosLH, 5.7, 5.8],
    [[21, CHESHVAN5, 20, ADAR_I4, 20, TAMUZ4], HilchosLH, 6.1, 6.2],
    [[22, CHESHVAN5, 21, ADAR_I4, 21, TAMUZ4], HilchosLH, 6.3, 6.4],
    [[23, CHESHVAN5, 22, ADAR_I4, 22, TAMUZ4], HilchosLH, 6.5, 6.6],
    [[24, CHESHVAN5, 23, ADAR_I4, 23, TAMUZ4], HilchosLH, 6.7, 6.8],
    [[25, CHESHVAN5, 24, ADAR_I4, 24, TAMUZ4], HilchosLH, 6.9, "6.10"],
    [[26, CHESHVAN5, 25, ADAR_I4, 25, TAMUZ4], HilchosLH, 6.11, 6.12],
    [[27, CHESHVAN5, 26, ADAR_I4, 26, TAMUZ4], HilchosLH, 7.1, 7.2],
    [[28, CHESHVAN5, 27, ADAR_I4, 27, TAMUZ4], HilchosLH, 7.3, 7.4],
    [[29, CHESHVAN5, 28, ADAR_I4, 28, TAMUZ4], HilchosLH, 7.5, 7.6],
    [[30, CHESHVAN5, 29, ADAR_I4, 29, TAMUZ4], HilchosLH, 7.7, 7.8],
    [[1, KISLEV4, 1, NISAN8, 1, AV5], HilchosLH, 7.9],
    [[2, KISLEV4, 2, NISAN8, 2, AV5], HilchosLH, "7.10", 7.12],
    [[3, KISLEV4, 3, NISAN8, 3, AV5], HilchosLH, 7.13, 7.14],
    [[4, KISLEV4, 4, NISAN8, 4, AV5], HilchosLH, 8.1, 8.2],
    [[5, KISLEV4, 5, NISAN8, 5, AV5], HilchosLH, 8.3, 8.4],
    [[6, KISLEV4, 6, NISAN8, 6, AV5], HilchosLH, 8.5, 8.7],
    [[7, KISLEV4, 7, NISAN8, 7, AV5], HilchosLH, 8.8, 8.9],
    [[8, KISLEV4, 8, NISAN8, 8, AV5], HilchosLH, "8.10", 8.11],
    [[9, KISLEV4, 9, NISAN8, 9, AV5], HilchosLH, 8.12],
    [[10, KISLEV4, 10, NISAN8, 10, AV5], HilchosLH, 8.13, 8.14],
    [[11, KISLEV4, 11, NISAN8, 11, AV5], HilchosLH, 9.1, 9.2],
    [[12, KISLEV4, 12, NISAN8, 12, AV5], HilchosLH, 9.3, 9.4],
    [[13, KISLEV4, 13, NISAN8, 13, AV5], HilchosLH, 9.5, 9.6],
    [[14, KISLEV4, 14, NISAN8, 14, AV5], HilchosLH, 10.1, 10.2],
    [[15, KISLEV4, 15, NISAN8, 15, AV5], HilchosLH, 10.3, 10.4],
    [[16, KISLEV4, 16, NISAN8, 16, AV5], HilchosLH, 10.5, 10.6],
    [[17, KISLEV4, 17, NISAN8, 17, AV5], HilchosLH, 10.7, 10.8],
    [[18, KISLEV4, 18, NISAN8, 18, AV5], HilchosLH, 10.9, "10.10"],
    [[19, KISLEV4, 19, NISAN8, 19, AV5], HilchosLH, 10.11, 10.12],
    [[20, KISLEV4, 20, NISAN8, 20, AV5], HilchosLH, 10.13, 10.14],
    [[21, KISLEV4, 21, NISAN8, 21, AV5], HilchosLH, 10.15, 10.16],
    [[22, KISLEV4, 22, NISAN8, 22, AV5], HilchosLH, 10.17],
    [[23, KISLEV4, 23, NISAN8, 23, AV5], HilchosRechilus, 1.1, 1.3],
    [[24, KISLEV4, 24, NISAN8, 24, AV5], HilchosRechilus, 1.4, 1.5],
    [[25, KISLEV4, 25, NISAN8, 25, AV5], HilchosRechilus, 1.6, 1.7],
    [[26, KISLEV4, 26, NISAN8, 26, AV5], HilchosRechilus, 1.8, 1.9],
    [[27, KISLEV4, 27, NISAN8, 27, AV5], HilchosRechilus, "1.10", 1.11],
    [[28, KISLEV4, 28, NISAN8, 28, AV5], HilchosRechilus, 2.1, 2.2],
    [[29, KISLEV4, 29, NISAN8, 29, AV5], HilchosRechilus, 2.3, 2.4],
    [[30, KISLEV4, 30, NISAN8, 30, AV5], HilchosRechilus, 3.1],
    [[1, TEVET4, 1, IYYAR5, 1, ELUL4], HilchosRechilus, 3.2, 3.4],
    [[2, TEVET4, 2, IYYAR5, 2, ELUL4], HilchosRechilus, 4.1, 4.3],
    [[3, TEVET4, 3, IYYAR5, 3, ELUL4], HilchosRechilus, 5.1, 5.2],
    [[4, TEVET4, 4, IYYAR5, 4, ELUL4], HilchosRechilus, 5.3, 5.4],
    [[5, TEVET4, 5, IYYAR5, 5, ELUL4], HilchosRechilus, 5.5],
    [[6, TEVET4, 6, IYYAR5, 6, ELUL4], HilchosRechilus, 5.6, 5.7],
    [[7, TEVET4, 7, IYYAR5, 7, ELUL4], HilchosRechilus, 6.1, 6.2],
    [[8, TEVET4, 8, IYYAR5, 8, ELUL4], HilchosRechilus, 6.3, 6.4],
    [[9, TEVET4, 9, IYYAR5, 9, ELUL4], HilchosRechilus, 6.5, 6.7],
    [[10, TEVET4, 10, IYYAR5, 10, ELUL4], HilchosRechilus, 6.8, "6.10"],
    [[11, TEVET4, 11, IYYAR5, 11, ELUL4], HilchosRechilus, 7.1],
    [[12, TEVET4, 12, IYYAR5, 12, ELUL4], HilchosRechilus, 7.2],
    [[13, TEVET4, 13, IYYAR5, 13, ELUL4], HilchosRechilus, 7.3, 7.4],
    [[14, TEVET4, 14, IYYAR5, 14, ELUL4], HilchosRechilus, 7.5],
    [[15, TEVET4, 15, IYYAR5, 15, ELUL4], HilchosRechilus, 8.1, 8.3],
    [[16, TEVET4, 16, IYYAR5, 16, ELUL4], HilchosRechilus, 8.4, 8.5],
    [[17, TEVET4, 17, IYYAR5, 17, ELUL4], HilchosRechilus, 9.1, 9.2],
    [[18, TEVET4, 18, IYYAR5, 18, ELUL4], HilchosRechilus, 9.3, 9.4],
    [[19, TEVET4, 19, IYYAR5, 19, ELUL4], HilchosRechilus, 9.5, 9.6],
    [[20, TEVET4, 20, IYYAR5, 20, ELUL4], HilchosRechilus, 9.7, 9.9],
    [[21, TEVET4, 21, IYYAR5, 21, ELUL4], HilchosRechilus, "9.10"],
    [[22, TEVET4, 22, IYYAR5, 22, ELUL4], HilchosRechilus, 9.11, 9.12],
    [[23, TEVET4, 23, IYYAR5, 23, ELUL4], HilchosRechilus, 9.13],
    [[24, TEVET4, 24, IYYAR5, 24, ELUL4], HilchosRechilus, 9.14, 9.15],
    [[25, TEVET4, 25, IYYAR5, 25, ELUL4], Tziyurim, 1, 3],
    [[26, TEVET4, 26, IYYAR5, 26, ELUL4], Tziyurim, 4, 5],
    [[27, TEVET4, 27, IYYAR5, 27, ELUL4], Tziyurim, 6, 7],
    [[28, TEVET4, 28, IYYAR5, 28, ELUL4], Tziyurim, 8, 9],
    [[29, TEVET4, 29, IYYAR5, 29, ELUL4], Tziyurim, 10, 11]
  ];
  var leap = [
    [[1, TISHREI5, 11, SHVAT4, 20, IYYAR5], Hakdamah, 1, 4, "ברוך ד׳", "שכינתו בתוכנו"],
    [[2, TISHREI5, 12, SHVAT4, 21, IYYAR5], Hakdamah, 5, 10, "וכאשר נחפשה", "מגדל העון"],
    [[3, TISHREI5, 13, SHVAT4, 22, IYYAR5], Hakdamah, 11, 16, "ונראה פשוט", "לאין שעור"],
    [[4, TISHREI5, 14, SHVAT4, 23, IYYAR5], Hakdamah, 17, 22, "ואחשבה", "בפנים הספר"],
    [[5, TISHREI5, 15, SHVAT4, 24, IYYAR5], Hakdamah, 23, 27, "על כן", "צד הדי"],
    [[6, TISHREI5, 16, SHVAT4, 25, IYYAR5], Hakdamah, 28, [33, 34], "ואחלה להקורא", "במהרה בימינו אמן"],
    [[7, TISHREI5, 16, SHVAT4, 25, IYYAR5], Hakdamah, 29, 32, "ואל יפלא", "לעון כלל"],
    [[8, TISHREI5, 17, SHVAT4, 26, IYYAR5], Psichah, 1, 4],
    [[9, TISHREI5, 18, SHVAT4, 27, IYYAR5], Psichah, 5, 11],
    [[10, TISHREI5, 19, SHVAT4, 28, IYYAR5], Lavin, 1, 2],
    [[11, TISHREI5, 20, SHVAT4, 29, IYYAR5], Lavin, 3, 4],
    [[12, TISHREI5, 21, SHVAT4, 1, SIVAN5], Lavin, 5, 6],
    [[13, TISHREI5, 22, SHVAT4, 2, SIVAN5], Lavin, 7, 9],
    [[14, TISHREI5, 23, SHVAT4, 3, SIVAN5], Lavin, 10, 11],
    [[15, TISHREI5, 24, SHVAT4, 4, SIVAN5], Lavin, 12, 13],
    [[16, TISHREI5, 25, SHVAT4, 5, SIVAN5], Lavin, 14, 15],
    [[17, TISHREI5, 26, SHVAT4, 6, SIVAN5], Lavin, 16, 17],
    [[18, TISHREI5, 27, SHVAT4, 7, SIVAN5], Asin, 1, 2],
    [[19, TISHREI5, 28, SHVAT4, 8, SIVAN5], Asin, 3, 4],
    [[20, TISHREI5, 29, SHVAT4, 9, SIVAN5], Asin, 5, 6],
    [[21, TISHREI5, 30, SHVAT4, 10, SIVAN5], Asin, 7, 8],
    [[22, TISHREI5, 1, ADAR_I4, 11, SIVAN5], Asin, 9, 10],
    [[23, TISHREI5, 2, ADAR_I4, 12, SIVAN5], Asin, 11, 12],
    [[24, TISHREI5, 3, ADAR_I4, 13, SIVAN5], Asin, 13, 14],
    [[25, TISHREI5, 4, ADAR_I4, 14, SIVAN5], Arurin],
    [[26, TISHREI5, 5, ADAR_I4, 15, SIVAN5], HilchosLH, 1.1, 1.2],
    [[27, TISHREI5, 6, ADAR_I4, 16, SIVAN5], HilchosLH, 1.3, 1.4],
    [[28, TISHREI5, 7, ADAR_I4, 17, SIVAN5], HilchosLH, 1.5, 1.6],
    [[29, TISHREI5, 8, ADAR_I4, 18, SIVAN5], HilchosLH, 1.7, 1.9],
    [[30, TISHREI5, 9, ADAR_I4, 19, SIVAN5], HilchosLH, 2.1, 2.2],
    [[1, CHESHVAN5, 10, ADAR_I4, 20, SIVAN5], HilchosLH, 2.3, 2.4],
    [[2, CHESHVAN5, 11, ADAR_I4, 21, SIVAN5], HilchosLH, 2.5, 2.6],
    [[3, CHESHVAN5, 12, ADAR_I4, 22, SIVAN5], HilchosLH, 2.7, 2.8],
    [[4, CHESHVAN5, 13, ADAR_I4, 23, SIVAN5], HilchosLH, 2.9, "2.10"],
    [[5, CHESHVAN5, 14, ADAR_I4, 24, SIVAN5], HilchosLH, 2.11],
    [[6, CHESHVAN5, 15, ADAR_I4, 25, SIVAN5], HilchosLH, 2.12, 2.13],
    [[7, CHESHVAN5, 16, ADAR_I4, 26, SIVAN5], HilchosLH, 3.1, 3.2],
    [[8, CHESHVAN5, 17, ADAR_I4, 27, SIVAN5], HilchosLH, 3.3, 3.4],
    [[9, CHESHVAN5, 18, ADAR_I4, 28, SIVAN5], HilchosLH, 3.5, 3.6],
    [[10, CHESHVAN5, 19, ADAR_I4, 29, SIVAN5], HilchosLH, 3.7, 3.8],
    [[11, CHESHVAN5, 20, ADAR_I4, 30, SIVAN5], HilchosLH, 4.1, 4.2],
    [[12, CHESHVAN5, 21, ADAR_I4, 1, TAMUZ4], HilchosLH, 4.3, 4.4],
    [[13, CHESHVAN5, 22, ADAR_I4, 2, TAMUZ4], HilchosLH, 4.5, 4.6],
    [[14, CHESHVAN5, 23, ADAR_I4, 3, TAMUZ4], HilchosLH, 4.7, 4.8],
    [[15, CHESHVAN5, 24, ADAR_I4, 4, TAMUZ4], HilchosLH, 4.9, "4.10"],
    [[16, CHESHVAN5, 25, ADAR_I4, 5, TAMUZ4], HilchosLH, 4.11],
    [[17, CHESHVAN5, 26, ADAR_I4, 6, TAMUZ4], HilchosLH, 4.12, 4.12],
    [[18, CHESHVAN5, 27, ADAR_I4, 7, TAMUZ4], HilchosLH, 5.1, 5.1],
    [[19, CHESHVAN5, 28, ADAR_I4, 8, TAMUZ4], HilchosLH, 5.2, 5.2],
    [[20, CHESHVAN5, 29, ADAR_I4, 9, TAMUZ4], HilchosLH, 5.3, 5.4],
    [[21, CHESHVAN5, 30, ADAR_I4, 10, TAMUZ4], HilchosLH, 5.5, 5.6],
    [[22, CHESHVAN5, 1, ADAR_II5, 11, TAMUZ4], HilchosLH, 5.7, 5.8],
    [[23, CHESHVAN5, 2, ADAR_II5, 12, TAMUZ4], HilchosLH, 6.1, 6.2],
    [[24, CHESHVAN5, 3, ADAR_II5, 13, TAMUZ4], HilchosLH, 6.3, 6.4],
    [[25, CHESHVAN5, 4, ADAR_II5, 14, TAMUZ4], HilchosLH, 6.5, 6.6],
    [[26, CHESHVAN5, 5, ADAR_II5, 15, TAMUZ4], HilchosLH, 6.7, 6.8],
    [[27, CHESHVAN5, 6, ADAR_II5, 16, TAMUZ4], HilchosLH, 6.9, "6.10"],
    [[28, CHESHVAN5, 7, ADAR_II5, 17, TAMUZ4], HilchosLH, 6.11, 6.12],
    [[29, CHESHVAN5, 8, ADAR_II5, 18, TAMUZ4], HilchosLH, 7.1, 7.2],
    [[30, CHESHVAN5, 9, ADAR_II5, 19, TAMUZ4], HilchosLH, 7.3, 7.4],
    [[1, KISLEV4, 10, ADAR_II5, 20, TAMUZ4], HilchosLH, 7.5, 7.6],
    [[2, KISLEV4, 11, ADAR_II5, 21, TAMUZ4], HilchosLH, 7.7, 7.8],
    [[3, KISLEV4, 12, ADAR_II5, 22, TAMUZ4], HilchosLH, 7.9],
    [[4, KISLEV4, 13, ADAR_II5, 23, TAMUZ4], HilchosLH, "7.10"],
    [[5, KISLEV4, 14, ADAR_II5, 24, TAMUZ4], HilchosLH, 7.11, 7.12],
    [[6, KISLEV4, 15, ADAR_II5, 25, TAMUZ4], HilchosLH, 7.13, 7.14],
    [[7, KISLEV4, 16, ADAR_II5, 26, TAMUZ4], HilchosLH, 8.1, 8.2],
    [[8, KISLEV4, 17, ADAR_II5, 27, TAMUZ4], HilchosLH, 8.3, 8.4],
    [[9, KISLEV4, 18, ADAR_II5, 28, TAMUZ4], HilchosLH, 8.5, 8.5],
    [[10, KISLEV4, 19, ADAR_II5, 29, TAMUZ4], HilchosLH, 8.6, 8.7],
    [[11, KISLEV4, 20, ADAR_II5, 1, AV5], HilchosLH, 8.8, 8.9],
    [[12, KISLEV4, 21, ADAR_II5, 2, AV5], HilchosLH, "8.10", 8.11],
    [[13, KISLEV4, 22, ADAR_II5, 3, AV5], HilchosLH, 8.12],
    [[14, KISLEV4, 23, ADAR_II5, 4, AV5], HilchosLH, 8.13, 8.14],
    [[15, KISLEV4, 24, ADAR_II5, 5, AV5], HilchosLH, 9.1, 9.2],
    [[16, KISLEV4, 25, ADAR_II5, 6, AV5], HilchosLH, 9.3, 9.4],
    [[17, KISLEV4, 26, ADAR_II5, 7, AV5], HilchosLH, 9.5, 9.6],
    [[18, KISLEV4, 27, ADAR_II5, 8, AV5], HilchosLH, 10.1, 10.2],
    [[19, KISLEV4, 28, ADAR_II5, 9, AV5], HilchosLH, 10.3, 10.3],
    [[20, KISLEV4, 29, ADAR_II5, 10, AV5], HilchosLH, 10.4, 10.4],
    [[21, KISLEV4, 1, NISAN8, 11, AV5], HilchosLH, 10.5, 10.6],
    [[22, KISLEV4, 2, NISAN8, 12, AV5], HilchosLH, 10.7, 10.8],
    [[23, KISLEV4, 3, NISAN8, 13, AV5], HilchosLH, 10.9, "10.10"],
    [[24, KISLEV4, 4, NISAN8, 14, AV5], HilchosLH, 10.11, 10.12],
    [[25, KISLEV4, 5, NISAN8, 15, AV5], HilchosLH, 10.13, 10.13],
    [[26, KISLEV4, 6, NISAN8, 16, AV5], HilchosLH, 10.14, 10.14],
    [[27, KISLEV4, 7, NISAN8, 17, AV5], HilchosLH, 10.15, 10.16],
    [[28, KISLEV4, 8, NISAN8, 18, AV5], HilchosLH, 10.17],
    [[29, KISLEV4, 9, NISAN8, 19, AV5], HilchosRechilus, 1.1, 1.2],
    [[30, KISLEV4, 10, NISAN8, 20, AV5], HilchosRechilus, 1.3, 1.3],
    [[1, TEVET4, 11, NISAN8, 21, AV5], HilchosRechilus, 1.4, 1.5],
    [[2, TEVET4, 12, NISAN8, 22, AV5], HilchosRechilus, 1.6, 1.7],
    [[3, TEVET4, 13, NISAN8, 23, AV5], HilchosRechilus, 1.8, 1.9],
    [[4, TEVET4, 14, NISAN8, 24, AV5], HilchosRechilus, "1.10", 1.11],
    [[5, TEVET4, 15, NISAN8, 25, AV5], HilchosRechilus, 2.1, 2.2],
    [[6, TEVET4, 16, NISAN8, 26, AV5], HilchosRechilus, 2.3, 2.4],
    [[7, TEVET4, 17, NISAN8, 27, AV5], HilchosRechilus, 3.1],
    [[8, TEVET4, 18, NISAN8, 28, AV5], HilchosRechilus, 3.2, 3.4],
    [[9, TEVET4, 19, NISAN8, 29, AV5], HilchosRechilus, 4.1, 4.3],
    [[10, TEVET4, 20, NISAN8, 30, AV5], HilchosRechilus, 5.1, 5.2],
    [[11, TEVET4, 21, NISAN8, 1, ELUL4], HilchosRechilus, 5.3, 5.4],
    [[12, TEVET4, 22, NISAN8, 2, ELUL4], HilchosRechilus, 5.5],
    [[13, TEVET4, 23, NISAN8, 3, ELUL4], HilchosRechilus, 5.6, 5.7],
    [[14, TEVET4, 24, NISAN8, 4, ELUL4], HilchosRechilus, 6.1, 6.2],
    [[15, TEVET4, 25, NISAN8, 5, ELUL4], HilchosRechilus, 6.3, 6.4],
    [[16, TEVET4, 26, NISAN8, 6, ELUL4], HilchosRechilus, 6.5, 6.6],
    [[17, TEVET4, 27, NISAN8, 7, ELUL4], HilchosRechilus, 6.7, 6.7],
    [[18, TEVET4, 28, NISAN8, 8, ELUL4], HilchosRechilus, 6.8, 6.9],
    [[19, TEVET4, 29, NISAN8, 9, ELUL4], HilchosRechilus, "6.10"],
    [[20, TEVET4, 30, NISAN8, 10, ELUL4], HilchosRechilus, 7.1],
    [[21, TEVET4, 1, IYYAR5, 11, ELUL4], HilchosRechilus, 7.2],
    [[22, TEVET4, 2, IYYAR5, 12, ELUL4], HilchosRechilus, 7.3, 7.4],
    [[23, TEVET4, 3, IYYAR5, 13, ELUL4], HilchosRechilus, 7.5],
    [[24, TEVET4, 4, IYYAR5, 14, ELUL4], HilchosRechilus, 8.1, 8.3],
    [[25, TEVET4, 5, IYYAR5, 15, ELUL4], HilchosRechilus, 8.4, 8.5],
    [[26, TEVET4, 6, IYYAR5, 16, ELUL4], HilchosRechilus, 9.1, 9.2],
    [[27, TEVET4, 7, IYYAR5, 17, ELUL4], HilchosRechilus, 9.3, 9.4],
    [[28, TEVET4, 8, IYYAR5, 18, ELUL4], HilchosRechilus, 9.5, 9.6],
    [[29, TEVET4, 9, IYYAR5, 19, ELUL4], HilchosRechilus, 9.7, 9.9],
    [[1, SHVAT4, 10, IYYAR5, 20, ELUL4], HilchosRechilus, "9.10"],
    [[2, SHVAT4, 11, IYYAR5, 21, ELUL4], HilchosRechilus, 9.11, 9.12],
    [[3, SHVAT4, 12, IYYAR5, 22, ELUL4], HilchosRechilus, 9.13],
    [[4, SHVAT4, 13, IYYAR5, 23, ELUL4], HilchosRechilus, 9.14, 9.15],
    [[5, SHVAT4, 14, IYYAR5, 24, ELUL4], Tziyurim, 1, 2],
    [[6, SHVAT4, 15, IYYAR5, 25, ELUL4], Tziyurim, 3, 3],
    [[7, SHVAT4, 16, IYYAR5, 26, ELUL4], Tziyurim, 4, 5],
    [[8, SHVAT4, 17, IYYAR5, 27, ELUL4], Tziyurim, 6, 7],
    [[9, SHVAT4, 18, IYYAR5, 28, ELUL4], Tziyurim, 8, 9],
    [[10, SHVAT4, 19, IYYAR5, 29, ELUL4], Tziyurim, 10, 11]
  ];
  function chofetzChaim(hdate) {
    if (!HDate.isHDate(hdate)) {
      throw new TypeError(`Invalid date: ${hdate}`);
    }
    const cday = hdate.abs();
    if (cday < chofetzChaimStart) {
      throw new RangeError(`Date ${hdate} too early; Sefer Chofetz Chaim cycle began on ${startDate3}`);
    }
    const readings2 = hdate.isLeapYear() ? leap : simple;
    const day = hdate.getDate();
    const month = hdate.getMonth();
    const result = lookupReading(readings2, day, month);
    const year = hdate.getFullYear();
    if (day === 29 && (month === KISLEV4 && shortKislev(year) || month === CHESHVAN5 && !longCheshvan(year))) {
      const extra = lookupReading(readings2, 30, month);
      result.e = extra.e;
    }
    return result;
  }
  function lookupReading(readings2, day, month) {
    let k = "";
    let b = 0;
    let e = 0;
    let textBegin = "";
    let textEnd = "";
    for (const reading of readings2) {
      const dates = reading[0];
      for (let i = 0; i < dates.length; i += 2) {
        const dd = dates[i];
        const mm = dates[i + 1];
        if (dd === day && mm === month) {
          if (!k) {
            k = reading[1];
            b = reading[2];
            if (typeof reading[4] === "string") {
              textBegin = reading[4];
            }
          }
          if (Array.isArray(e)) {
            e = e[e.length - 1];
          } else {
            e = reading[3];
          }
          if (typeof reading[5] === "string") {
            textEnd = reading[5];
          }
        }
      }
    }
    const result = { k, b, e };
    if (textBegin) {
      result.textBegin = textBegin;
    }
    if (textEnd) {
      result.textEnd = textEnd;
    }
    return result;
  }
  function formatReadingPages(reading) {
    let str = "";
    if (reading.b !== void 0) {
      str += " " + reading.b;
      if (Array.isArray(reading.e)) {
        str += ", " + reading.e.join(", ");
      } else if (reading.e !== void 0 && reading.e !== reading.b) {
        str += "-" + reading.e;
      }
    }
    return str;
  }

  // node_modules/@hebcal/learning/dist/esm/ChofetzChaimEvent.js
  var ChofetzChaimEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      const desc = reading.k + formatReadingPages(reading);
      super(date, desc);
      __publicField(this, "reading");
      this.reading = reading;
      this.memo = this.render("memo");
    }
    get category() {
      return "Chofetz Chaim";
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      const reading = this.reading;
      const book = reading.k;
      const book2 = book.replace("Hilchos", "Hilchos ");
      let name = locale === "memo" ? englishNames[book] : Locale.gettext(book2, locale);
      name += formatReadingPages(reading);
      return name;
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const str = this.renderBrief(locale);
      const reading = this.reading;
      if (typeof reading.textBegin === "string") {
        return str + " " + reading.textBegin + " - " + reading.textEnd;
      } else {
        return str;
      }
    }
    /**
     * Returns a link to sefaria.org
     *  e.g. https://www.sefaria.org/Chofetz_Chaim%2C_Part_One%2C_The_Prohibition_Against_Lashon_Hara%2C_Principle_7.7
     */
    url() {
      const reading = this.reading;
      const book = reading.k;
      let name = "Chofetz Chaim, " + englishNames[book];
      let separator = ".";
      if (book === HilchosLH || book === HilchosRechilus) {
        name += ", Principle";
        separator = "_";
      } else if (book === Tziyurim) {
        name += ", Illustration";
        separator = "_";
      }
      if (reading.b !== void 0) {
        name += separator + reading.b;
      }
      const urlName = encodeURIComponent(name.replaceAll(" ", "_"));
      return `https://www.sefaria.org/${urlName}?lang=bi`;
    }
    getCategories() {
      return ["chofetzChaim"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/chofetzChaim.js
  wrapSchedule("chofetzChaim", chofetzChaimStart, (hd) => new ChofetzChaimEvent(hd, chofetzChaim(hd)));

  // node_modules/@hebcal/learning/dist/esm/DafPage.js
  var DafPage = class {
    /**
     * Initializes a daf yomi instance
     */
    constructor(name, blatt, cycle) {
      __publicField(this, "name");
      __publicField(this, "blatt");
      __publicField(this, "cycle");
      this.name = name;
      this.blatt = blatt;
      this.cycle = cycle;
    }
    getBlatt() {
      return this.blatt;
    }
    getName() {
      return this.name;
    }
    /**
     * Formats (with translation) the dafyomi result as a string like "Pesachim 34"
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const { name, blatt } = this;
      if (Locale.isHebrewLocale(locale)) {
        return Locale.gettext(name, locale) + " דף " + gematriya(blatt);
      }
      return Locale.gettext(name, locale) + " " + blatt;
    }
  };

  // node_modules/@hebcal/learning/dist/esm/bavli.json.js
  var bavli_json_default = {
    "Berachot": 64,
    "Shabbat": 157,
    "Eruvin": 105,
    "Pesachim": 121,
    "Shekalim": 22,
    "Yoma": 88,
    "Sukkah": 56,
    "Beitzah": 40,
    "Rosh Hashana": 35,
    "Taanit": 31,
    "Megillah": 32,
    "Moed Katan": 29,
    "Chagigah": 27,
    "Yevamot": 122,
    "Ketubot": 112,
    "Nedarim": 91,
    "Nazir": 66,
    "Sotah": 49,
    "Gitin": 90,
    "Kiddushin": 82,
    "Baba Kamma": 119,
    "Baba Metzia": 119,
    "Baba Batra": 176,
    "Sanhedrin": 113,
    "Makkot": 24,
    "Shevuot": 49,
    "Avodah Zarah": 76,
    "Horayot": 14,
    "Zevachim": 120,
    "Menachot": 110,
    "Chullin": 142,
    "Bechorot": 61,
    "Arachin": 34,
    "Temurah": 34,
    "Keritot": 28,
    "Meilah": 22,
    "Kinnim": 4,
    "Tamid": 9,
    "Midot": 5,
    "Niddah": 73
  };

  // node_modules/@hebcal/learning/dist/esm/dafYomiBase.js
  var TRACTATE_NAMES = Object.keys(bavli_json_default);
  var TRACTATE_LAST_DAF = Object.values(bavli_json_default);
  var TRACTATE_COUNT = TRACTATE_LAST_DAF.length;
  var SHEKALIM_INDEX = 4;
  var SHEKALIM_OLD_LAST_DAF = 13;
  var LAST_DAF_OLD = [...TRACTATE_LAST_DAF];
  LAST_DAF_OLD[SHEKALIM_INDEX] = SHEKALIM_OLD_LAST_DAF;
  var DAF_OFFSETS = {
    36: 21,
    // Kinnim starts at 23
    37: 24,
    // Tamid starts at 26
    38: 32
    // Midos starts at 34
  };
  var oldStart = greg2abs(new Date(1923, 8, 11));
  var newStart = greg2abs(new Date(1975, 5, 24));
  var OLD_CYCLE_LENGTH = 2702;
  var NEW_CYCLE_LENGTH = 2711;
  var FIRST_NEW_CYCLE = 8;
  function calculateDaf(date) {
    const absolute = getAbsDate(date);
    checkTooEarly(absolute, oldStart, "Daf Yomi");
    let cycle;
    let dayInCycle;
    if (absolute >= newStart) {
      const elapsed = absolute - newStart;
      cycle = FIRST_NEW_CYCLE + Math.floor(elapsed / NEW_CYCLE_LENGTH);
      dayInCycle = elapsed % NEW_CYCLE_LENGTH;
    } else {
      const elapsed = absolute - oldStart;
      cycle = 1 + Math.floor(elapsed / OLD_CYCLE_LENGTH);
      dayInCycle = elapsed % OLD_CYCLE_LENGTH;
    }
    const lastDaf = cycle < FIRST_NEW_CYCLE ? LAST_DAF_OLD : TRACTATE_LAST_DAF;
    let daysSoFar = 0;
    for (let index = 0; index < TRACTATE_COUNT; index++) {
      daysSoFar += lastDaf[index] - 1;
      if (dayInCycle < daysSoFar) {
        const daf = lastDaf[index] + 1 - (daysSoFar - dayInCycle) + (DAF_OFFSETS[index] ?? 0);
        const tractate = TRACTATE_NAMES[index];
        return new DafPage(tractate, daf, cycle);
      }
    }
    throw new Error("Daf Yomi calculation fell through; masechta table is inconsistent.");
  }
  var DafYomi = class extends DafPage {
    /**
     * Computes the Daf Yomi for the given date.
     * @param date - Hebrew date, Gregorian `Date`, or absolute (R.D.)
     *   day number.
     */
    constructor(date) {
      const d2 = calculateDaf(date);
      super(d2.name, d2.blatt, d2.cycle);
    }
  };

  // node_modules/@hebcal/learning/dist/esm/dafWeeklyBase.js
  var startDate4 = new Date(2005, 2, 6);
  var dafWeeklyStart = greg2abs(startDate4);
  var numDays = NEW_CYCLE_LENGTH * 7;
  function dafWeekly(date) {
    const abs = getAbsDate(date);
    checkTooEarly(abs, dafWeeklyStart, "Daf-a-Week");
    const dayNum = (abs - dafWeeklyStart) % numDays;
    const weekNum = Math.trunc(dayNum / 7);
    let weeksSoFar = 0;
    for (let index = 0; index < TRACTATE_COUNT; index++) {
      weeksSoFar += TRACTATE_LAST_DAF[index] - 1;
      if (weekNum < weeksSoFar) {
        const daf = TRACTATE_LAST_DAF[index] + 1 - (weeksSoFar - weekNum) + (DAF_OFFSETS[index] ?? 0);
        const tractate = TRACTATE_NAMES[index];
        return new DafPage(tractate, daf);
      }
    }
    throw new Error("dafWeekly calculation fell through; masechta table is inconsistent.");
  }

  // node_modules/@hebcal/learning/dist/esm/DafWeeklyEvent.js
  var DafWeeklyEvent = class extends DafPageEvent {
    get category() {
      return "Daf Weekly";
    }
    constructor(date, daf) {
      super(date, daf, flags.DAILY_LEARNING);
    }
    getCategories() {
      return ["dafWeekly"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/dafWeekly.js
  wrapSchedule("dafWeekly", dafWeeklyStart, (hd) => new DafWeeklyEvent(hd, dafWeekly(hd)));
  wrapSchedule("dafWeeklySunday", dafWeeklyStart, (hd) => hd.getDay() === 0 ? new DafWeeklyEvent(hd, dafWeekly(hd)) : null);

  // node_modules/@hebcal/learning/dist/esm/DafYomiEvent.js
  var DafYomiEvent = class extends DafPageEvent {
    get category() {
      return "Daf Yomi";
    }
    constructor(date) {
      const daf = new DafYomi(date);
      super(date, daf, flags.DAF_YOMI);
    }
    /**
     * Returns Daf Yomi name including the 'Daf Yomi: ' prefix (e.g. "Daf Yomi: Pesachim 107").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return Locale.gettext("Daf Yomi", locale) + ": " + this.daf.render(locale);
    }
    getCategories() {
      return ["dafyomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/dafYomi.js
  wrapSchedule("dafYomi", oldStart, (hd) => new DafYomiEvent(hd));

  // node_modules/@hebcal/learning/dist/esm/kitzurSa.json.js
  var kitzurSa_json_default = {
    "Tishrei": [
      "133:17-133:21",
      "133:22-133:26",
      "133:27-4:1",
      "134:2-134:6",
      "134:7-134:12",
      "134:13-135:2",
      "135:3-135:6",
      "135:7-135:12",
      "135:13-135:E",
      "136:1-136:2",
      "136:3-136:E",
      "137:1-137:7",
      "137:8-138:1",
      "138:2-138:E",
      "98:1-98:7",
      "98:8-98:13",
      "98:14-98:22",
      "98:33-98:32",
      "98:33-99:2",
      "99:3-100:3",
      "100:5-100:10",
      "100:11-100:16",
      "100:17-100:E",
      "1:1-1:4",
      "1:5-2:4",
      "2:5-3:1",
      "3:2-3:E",
      "4:1-5:1",
      "5:2-5:8",
      "5:9-6:16"
    ],
    "Cheshvan": [
      "6:17-6:3",
      "6:4-6:9",
      "6:10-7:E",
      "8:1-8:5",
      "8:6-9:3",
      "9:4-9:9",
      "9:10-9:13",
      "9:14-9:E",
      "10:1-10:3",
      "10:4-10:12",
      "10:13-10:19",
      "10:20-10:E",
      "11:1-11:11",
      "11:12-11:20",
      "11:21-12:4",
      "12:5-12:10",
      "12:11-13:1",
      "13:2-14:3",
      "14:4-14:E",
      "15:1-15:6",
      "15:7-15:E",
      "16:1-16:E",
      "17:1-17:7",
      "17:8-18:2",
      "18:3-18:9",
      "18:10-18:14",
      "18:15-18:E",
      "19:1-19:7",
      "19:8-19:13"
    ],
    "Kislev": [
      "19:14-20:7",
      "20:8-21:2",
      "21:3-21:8",
      "21:9-22:E",
      "23:1-23:9",
      "23:10-23:15",
      "23:16-23:22",
      "23:23-23:E",
      "24:1-24:6",
      "24:7-24:E",
      "25:1-26:2",
      "26:3-26:12",
      "26:13-26:21",
      "26:22-27:E",
      "28:1-28:10",
      "28:10-29:3",
      "29:4-29:10",
      "29:11-29:17",
      "29:18-30:3",
      "30:4-31:1",
      "31:2-32:1",
      "32:2-32:7",
      "32:8-32:18",
      "32:16-32:22",
      "139:1-139:4",
      "139:5-139:11",
      "139:12-139:19",
      "139:20-139:E",
      "32:23-32:E",
      "33:1-33:6"
    ],
    "Tevet": [
      "33:7-33:E",
      "34:1-34:4",
      "34:5-34:13",
      "34:14-35:7",
      "35:8-36:10",
      "36:11-36:26",
      "36:27-37:9",
      "37:10-38:8",
      "38:9-39:1",
      "121:1-121:5",
      "39:2-40:4",
      "40:5-40:13",
      "40:14-40:E",
      "41:1-41:7",
      "41:8-42:5",
      "42:6-42:19",
      "42:20-43:3",
      "43:4-44:4",
      "44:5-44:13",
      "44:14-45:2",
      "45:3-45:8",
      "45:9-45:16",
      "45:17-46:3",
      "46:4-46:16",
      "46:17-46:29",
      "46:30-46:40",
      "46:41-47:7",
      "47:8-47:21",
      "47:22-48:5"
    ],
    "Sh'vat": [
      "48:6-48:E",
      "49:1-49:6",
      "49:7-50:2",
      "50:3-50:10",
      "50:11-51:1",
      "51:2-51:7",
      "51:8-51:E",
      "52:1-52:7",
      "52:8-52:15",
      "52:16-53:2",
      "53:3-54:3",
      "54:4-55:1",
      "55:2-56:5",
      "56:6-57:5",
      "57:6-58:7",
      "58:8-59:1",
      "59:2-59:8",
      "59:9-59:19",
      "59:20-60:5",
      "60:6-60:13",
      "60:14-61:5",
      "61:6-62:3",
      "62:4-62:14",
      "62:15-63:1",
      "63:2-64:E",
      "65:1-65:8",
      "65:9-65:15",
      "65:16-65:22",
      "65:23-65:E",
      "66:1-66:6"
    ],
    "Adar": [
      "66:7-66:10",
      "66:11-67:5",
      "67:6-67:E",
      "68:1-68:7",
      "68:8-69:1",
      "69:2-69:7",
      "69:8-70:E",
      "71:1-71:4",
      "71:5-72:4",
      "72:5-72:10",
      "140:1-141:3",
      "141:4-141:13",
      "141:14-141:21",
      "141:22-142:5",
      "142:6-142:E",
      "72:11-72:19",
      "72:20-73:4",
      "73:5-73:E",
      "74:1-75:3",
      "75:4-75:9",
      "75:10-76:4",
      "76:5-76:13",
      "107:1-108:3",
      "108:4-109:6",
      "109:7-110:5",
      "110:6-110:12",
      "110:13-111:6",
      "111:7-111:13",
      "111:14-112:4"
    ],
    "Nisan": [
      "112:5-113:7",
      "113:8-114:4",
      "114:5-114:12",
      "114:13-115:3",
      "115:4-116:4",
      "116:5-116:14",
      "116:15-117:4",
      "117:5-117:11",
      "117:12-118:4",
      "118:5-118:8",
      "118:9-119:2",
      "119:3-119:5",
      "119:6-119:8",
      "119:9-119:E",
      "120:1-120:E",
      "101:1-102:1",
      "102:2-103:2",
      "103:3-103:11",
      "103:12-104:6",
      "104:7-104:E",
      "104:1-105:E",
      "76:14-76:22",
      "76:23-77:8",
      "77:9-77:15",
      "77:16-77:E",
      "78:1-78:7",
      "78:8-79:1",
      "79:2-79:E",
      "80:1-80:8",
      "80:9-80:17"
    ],
    "Iyyar": [
      "80:17-80:26",
      "80:267-80:35",
      "80:36-80:45",
      "80:46-80:60",
      "80:61-80:67",
      "80:68-80:76",
      "80:77-80:86",
      "80:87-81:2",
      "81:3-82:2",
      "82:3-82:8",
      "82:9-83:2",
      "83:3-84:4",
      "84:5-84:15",
      "84:16-85:3",
      "85:4-86:5",
      "86:6-87:6",
      "87:7-87:17",
      "87:18-88:1",
      "88:2-88:6",
      "88:7-88:14",
      "88:15-89:3",
      "89:4-90:4",
      "90:5-90:14",
      "90:15-91:1",
      "91:2-91:13",
      "91:14-92:2",
      "92:3-92:E",
      "93:1-94:2",
      "94:3-94:8"
    ],
    "Sivan": [
      "94:9-94:19",
      "94:20-95:1",
      "95:2-95:11",
      "95:12-95:E",
      "96:1-96:5",
      "96:6-96:14",
      "96:15-97:9",
      "97:10-97:E",
      "143:1-143:9",
      "143:10-143:18",
      "143:19-144:6",
      "144:7-145:6",
      "145:7-145:20",
      "145:21-146:E",
      "147:1-148:E",
      "149:1-149:11",
      "149:12-150:5",
      "150:6-150:13",
      "150:14-151:5",
      "151:6-152:7",
      "152:8-152:E",
      "153:1-153:9",
      "153:10-154:1",
      "154:2-154:E",
      "155:1-155:6",
      "155:7-155:E",
      "156:1-157:3",
      "157:4-158:E",
      "159:1-159:6",
      "159:7-160:5"
    ],
    "Tamuz": [
      "160:6-161:8",
      "161:9-161:17",
      "161:18-162:5",
      "162:6-162:11",
      "162:12-163:4",
      "163:5-164:4",
      "164:5-165:3",
      "165:4-165:11",
      "165:12-166:3",
      "166:4-167:9",
      "167:10-168:5",
      "168:6-171:1",
      "171:2-173:1",
      "173:2-175:3",
      "175:4-176:7",
      "176:8-177:8",
      "121:6-121:E",
      "177:9-178:3",
      "178:4-179:8",
      "179:9-180:8",
      "180:9-181:4",
      "181:5-181:13",
      "181:14-182:1",
      "182:2-182:11",
      "182:12-183:3",
      "183:4-184:5",
      "184:6-185:4",
      "185:5-187:E",
      "188:1-189:5"
    ],
    "Av": [
      "189:6-191:E",
      "122:1-122:6",
      "122:7-122:11",
      "122:12-123:2",
      "123:3-1234:3",
      "124:4-124:11",
      "124:12-124:20",
      "124:21-125:E",
      "126:1-126:E",
      "127:1-127:10",
      "127:11-127:E",
      "192:1-192:7",
      "192:8-193:5",
      "193:6-193:E",
      "194:1-194:11",
      "194:12-195:7",
      "195:8-196:1",
      "196:2-196:8",
      "196:9-196:19",
      "196:20-197:5",
      "197:6-198:3",
      "198:4-198:14",
      "198:15-199:9",
      "199:10-200:2",
      "200:3-200:9",
      "200:10-202:1",
      "202:2-202:8",
      "202:9-203:2",
      "203:3-204:5",
      "204:6-205:3"
    ],
    "Elul": [
      "205:4-206:6",
      "206:7-207:5",
      "207:6-208:9",
      "208:10-209:6",
      "209:7-210:E",
      "211:1-211:11",
      "211:12-212:E",
      "213:1-214:E",
      "215:1-216:E",
      "217:1-219:1",
      "219:2-219:7",
      "219:8-220:4",
      "220:5-221:2",
      "221:3-221:E",
      "Klalim",
      "128:1-128:4",
      "128:5-128:11",
      "128:12-128:E",
      "129:1-129:7",
      "129:8-129:13",
      "129:14-129:19",
      "129:20-129:E",
      "130:1-130:E",
      "131:1-131:4",
      "131:5-131:9",
      "131:10-131:16",
      "131:17-132:E",
      "133:1-133:8",
      "133:9-133:15"
    ],
    "Adar I": [],
    "Adar II": [],
    "Leap Option A": [
      "1-4",
      "5-9",
      "10-14",
      "15-18",
      "19-23",
      "24-28",
      "29-31",
      "32-34",
      "35-E",
      "Shmita:1-4",
      "5-7",
      "8-12",
      "13-17",
      "18-21",
      "22-24",
      "25-27",
      "28-32",
      "33-34:1",
      "34:2-34:5",
      "34:6-38",
      "39-42",
      "43-46",
      "47-50",
      "51-53",
      "54-46",
      "57-61",
      "62-66",
      "67-70",
      "71-75"
    ],
    "Leap Option B": [
      "6:1-6:4",
      "6:5-6:7",
      "6:8-7:E",
      "14:1-14:8",
      "15:1-15:6",
      "15:7-15:E",
      "16:1-16:E",
      "11:1-17:7",
      "17-8:18-2",
      "18:3-18:9",
      "18:10-18:14",
      "18:15-18:E",
      "19:1-19:7",
      "19:8-19:E",
      "43:1-43:E",
      "44:1-44:11",
      "44:12-44:E",
      "50:1-10",
      "50:11-51:1",
      "51:2-51:7",
      "51:8-51:E",
      "52:1-52:7",
      "52:8-52:15",
      "52:16-53:2",
      "53:3-54:3",
      "54:4-55:1",
      "55:2-56-4",
      "56:5-57:1",
      "57:2-57:E"
    ]
  };

  // node_modules/@hebcal/learning/dist/esm/kitzurShulchanAruchBase.js
  var { CHESHVAN: CHESHVAN6, ADAR_I: ADAR_I5, ADAR_II: ADAR_II6 } = months;
  function getMonthName2(hd, leapOption) {
    const mm = hd.getMonth();
    if (hd.isLeapYear() && mm === ADAR_II6) {
      return `Leap Option ${leapOption}`;
    }
    return mm === ADAR_I5 ? "Adar" : hd.getMonthName();
  }
  function kitzurShulchanAruch(date, leapOption = "A") {
    const hd = new HDate(date);
    const dd = hd.getDate();
    const mm = hd.getMonth();
    if (dd === 30 && (mm === ADAR_I5 || mm === CHESHVAN6)) {
      return void 0;
    }
    const monthName = getMonthName2(hd, leapOption);
    const reading = kitzurSa_json_default[monthName][dd - 1];
    if (!reading) {
      throw new Error(`No reading found for ${hd.toString()}`);
    }
    const [begin, end] = reading.split("-");
    return { b: begin, e: end };
  }

  // node_modules/@hebcal/learning/dist/esm/KitzurShulchanAruchEvent.js
  var BOOK_NAME2 = "Kitzur Shulchan Arukh";
  function gematriyaOrSof(s) {
    return s === "E" ? "סוף" : gematriyaNN(s);
  }
  function renderReading(reading, locale) {
    if (Locale.isHebrewLocale(locale)) {
      if (reading.b === "Klalim") {
        return Locale.gettext(reading.b, locale);
      }
      const cv1 = reading.b.split(":");
      const begin2 = cv1.map((s) => {
        return s === "Shmita" ? "שמיטה" : gematriyaNN(s);
      }).join(":");
      if (reading.e) {
        const end2 = reading.e.split(":");
        const chap = gematriyaOrSof(end2[0]);
        if (!end2[1]) {
          return begin2 + `-${chap}`;
        }
        const verse = gematriyaOrSof(end2[1]);
        const chapColon = end2[0] === cv1[0] ? "" : chap + ":";
        return begin2 + `-${chapColon}${verse}`;
      }
      return begin2;
    }
    const begin = reading.b;
    const end = reading.e;
    if (end) {
      return formatBeginEndRange(begin, end);
    }
    return begin;
  }
  var KitzurShulchanAruchEvent = class extends DailyLearningEvent {
    constructor(date, reading, optionB) {
      let desc = reading.b;
      if (reading.e) {
        desc += "-" + reading.e;
      }
      if (optionB) {
        desc += ` / ${optionB.b}-${optionB.e}`;
      }
      super(date, desc);
      __publicField(this, "reading");
      __publicField(this, "optionB");
      __publicField(this, "leapAdar2");
      this.reading = reading;
      this.optionB = optionB;
      this.leapAdar2 = date.isLeapYear() && date.getMonth() === months.ADAR_II;
    }
    get category() {
      return BOOK_NAME2;
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const prefix = this.leapAdar2 ? "" : Locale.gettext(BOOK_NAME2, locale) + " ";
      return prefix + this.renderBrief(locale);
    }
    /**
     * Returns a brief (translated) description of this event.
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      let str = "";
      if (this.leapAdar2) {
        str += Locale.gettext("Hilchot Shmita v'Terumah", locale) + " ";
      }
      str += renderReading(this.reading, locale);
      if (this.optionB) {
        str += " / " + Locale.gettext("Hilchot Brachot v'Tefilah", locale) + " ";
        str += renderReading(this.optionB, locale);
      }
      return str;
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      if (this.leapAdar2) {
        return void 0;
      }
      const prefix = "https://www.sefaria.org/Kitzur_Shulchan_Arukh";
      const reading = this.reading;
      const cv1 = reading.b;
      if (!reading.e || reading.e.endsWith(":E")) {
        const verse1 = cv1.replace(":", ".");
        return `${prefix}.${verse1}?lang=bi`;
      }
      const range3 = formatBeginEndRange(reading.b, reading.e);
      const rangeDot = range3.replace(":", ".");
      return `${prefix}.${rangeDot}?lang=bi`;
    }
    getCategories() {
      return ["kitzurShulchanAruch"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/kitzurShulchanAruch.js
  wrapSchedule("kitzurShulchanAruch", void 0, (hd) => {
    const reading = kitzurShulchanAruch(hd, "A");
    if (!reading) {
      return null;
    }
    const optionB = hd.isLeapYear() && hd.getMonth() === months.ADAR_II ? kitzurShulchanAruch(hd, "B") : void 0;
    return new KitzurShulchanAruchEvent(hd, reading, optionB);
  });

  // node_modules/@hebcal/learning/dist/esm/mishnayot.json.js
  var mishnayot_json_default = {
    "Berakhot": [5, 8, 6, 7, 5, 8, 5, 8, 5],
    "Peah": [6, 8, 8, 11, 8, 11, 8, 9],
    "Demai": [4, 5, 6, 7, 11, 12, 8],
    "Kilayim": [9, 11, 7, 9, 8, 9, 8, 6, 10],
    "Sheviit": [8, 10, 10, 10, 9, 6, 7, 11, 9, 9],
    "Terumot": [10, 6, 9, 13, 9, 6, 7, 12, 7, 12, 10],
    "Maasrot": [8, 8, 10, 6, 8],
    "Maaser Sheni": [7, 10, 13, 12, 15],
    "Challah": [9, 8, 10, 11],
    "Orlah": [9, 17, 9],
    "Bikkurim": [11, 11, 12, 5],
    "Shabbat": [11, 7, 6, 2, 4, 10, 4, 7, 7, 6, 6, 6, 7, 4, 3, 8, 8, 3, 6, 5, 3, 6, 5, 5],
    "Eruvin": [10, 6, 9, 11, 9, 10, 11, 11, 4, 15],
    "Pesachim": [7, 8, 8, 9, 10, 6, 13, 8, 11, 9],
    "Shekalim": [7, 5, 4, 9, 6, 6, 7, 8],
    "Yoma": [8, 7, 11, 6, 7, 8, 5, 9],
    "Sukkah": [11, 9, 15, 10, 8],
    "Beitzah": [10, 10, 8, 7, 7],
    "Rosh Hashanah": [9, 9, 8, 9],
    "Taanit": [7, 10, 9, 8],
    "Megillah": [11, 6, 6, 10],
    "Moed Katan": [10, 5, 9],
    "Chagigah": [8, 7, 8],
    "Yevamot": [4, 10, 10, 13, 6, 6, 6, 6, 6, 9, 7, 6, 13, 9, 10, 7],
    "Ketubot": [10, 10, 9, 12, 9, 7, 10, 8, 9, 6, 6, 4, 11],
    "Nedarim": [4, 5, 11, 8, 6, 10, 9, 7, 10, 8, 12],
    "Nazir": [7, 10, 7, 7, 7, 11, 4, 2, 5],
    "Sotah": [9, 6, 8, 5, 5, 4, 8, 7, 15],
    "Gittin": [6, 7, 8, 9, 9, 7, 9, 10, 10],
    "Kiddushin": [10, 10, 13, 14],
    "Bava Kamma": [4, 6, 11, 9, 7, 6, 7, 7, 12, 10],
    "Bava Metzia": [8, 11, 12, 12, 11, 8, 11, 9, 13, 6],
    "Bava Batra": [6, 14, 8, 9, 11, 8, 4, 8, 10, 8],
    "Sanhedrin": [6, 5, 8, 5, 5, 6, 11, 7, 6, 6, 6],
    "Makkot": [10, 8, 16],
    "Shevuot": [7, 5, 11, 13, 5, 7, 8, 6],
    "Eduyot": [14, 10, 12, 12, 7, 3, 9, 7],
    "Avodah Zarah": [9, 7, 10, 12, 12],
    "Avot": [18, 16, 18, 22, 23, 11],
    "Horayot": [5, 7, 8],
    "Zevachim": [4, 5, 6, 6, 8, 7, 6, 12, 7, 8, 8, 6, 8, 10],
    "Menachot": [4, 5, 7, 5, 9, 7, 6, 7, 9, 9, 9, 5, 11],
    "Chullin": [7, 10, 7, 7, 5, 7, 6, 6, 8, 4, 2, 5],
    "Bekhorot": [7, 9, 4, 10, 6, 12, 7, 10, 8],
    "Arakhin": [4, 6, 5, 4, 6, 5, 5, 7, 8],
    "Temurah": [6, 3, 5, 4, 6, 5, 6],
    "Keritot": [7, 6, 10, 3, 8, 9],
    "Meilah": [4, 9, 8, 6, 5, 6],
    "Tamid": [4, 5, 9, 3, 6, 3, 4],
    "Middot": [9, 6, 8, 7, 4],
    "Kinnim": [4, 5, 6],
    "Kelim": [9, 8, 8, 4, 11, 4, 6, 11, 8, 8, 9, 8, 8, 8, 6, 8, 17, 9, 10, 7, 3, 10, 5, 17, 9, 9, 12, 10, 8, 4],
    "Oholot": [8, 7, 7, 3, 7, 7, 6, 6, 16, 7, 9, 8, 6, 7, 10, 5, 5, 10],
    "Negaim": [6, 5, 8, 11, 5, 8, 5, 10, 3, 10, 12, 7, 12, 13],
    "Parah": [4, 5, 11, 4, 9, 5, 12, 11, 9, 6, 9, 11],
    "Tahorot": [9, 8, 8, 13, 9, 10, 9, 9, 9, 8],
    "Mikvaot": [8, 10, 4, 5, 6, 11, 7, 5, 7, 8],
    "Niddah": [7, 7, 7, 7, 9, 14, 5, 4, 11, 8],
    "Makhshirin": [6, 11, 8, 10, 11, 8],
    "Zavim": [6, 4, 3, 7, 12],
    "Tevul Yom": [5, 8, 6, 7],
    "Yadayim": [5, 4, 5, 8],
    "Oktzin": [6, 10, 12]
  };

  // node_modules/@hebcal/learning/dist/esm/mishnaYomiBase.js
  var mishnayot = Object.entries(mishnayot_json_default).map(([k, v]) => ({ k, v }));
  var cycleStartDate2 = new Date(1947, 4, 20);
  var mishnaYomiStart = greg2abs(cycleStartDate2);
  var numMishnayot = 4192;
  var numDays2 = numMishnayot / 2;
  var MishnaYomiIndex = class {
    /**
     * Builds the in-memory index of all 2,096 days in the cycle.
     * Construction walks every mishna in the Shisha Sidrei; reuse the
     * same instance across many lookups instead of constructing on each
     * call.
     */
    constructor() {
      __publicField(this, "days");
      const tmp = Array.from({ length: numMishnayot });
      let i = 0;
      for (const tractate of mishnayot) {
        const v = tractate.v;
        for (let chap = 1; chap <= v.length; chap++) {
          const numv = v[chap - 1];
          for (let verse = 1; verse <= numv; verse++) {
            tmp[i++] = { k: tractate.k, v: `${chap}:${verse}` };
          }
        }
      }
      const days = Array.from({ length: numDays2 });
      for (let j = 0; j < numDays2; j++) {
        const k = j * 2;
        days[j] = [tmp[k], tmp[k + 1]];
      }
      this.days = days;
    }
    /**
     * Returns the two mishnayot to study on the given date.
     *
     * @param date - Hebrew date, Gregorian `Date`, or absolute (R.D.)
     *   day number.
     * @returns An array of exactly two {@link MishnaYomi} entries. The
     *   two mishnayot are usually consecutive within the same tractate
     *   but can straddle a tractate boundary on the last day of a
     *   tractate.
     * @throws {RangeError} if `date` is before 20 May 1947.
     * @throws {TypeError} if `date` is not an `HDate`, `Date`, or
     *   finite number.
     */
    lookup(date) {
      const abs = getAbsDate(date);
      checkTooEarly(abs, mishnaYomiStart, "Mishna Yomi");
      const dayNum = (abs - mishnaYomiStart) % numDays2;
      return this.days[dayNum];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/MishnaYomiEvent.js
  function formatMyomi(mishnaYomi, locale) {
    const k1 = mishnaYomi[0].k;
    const cv1 = mishnaYomi[0].v;
    const mishna1 = Locale.gettext(k1, locale) + " " + cv1;
    const k2 = mishnaYomi[1].k;
    const cv2 = mishnaYomi[1].v;
    if (k1 !== k2) {
      return mishna1 + "-" + Locale.gettext(k2, locale) + " " + cv2;
    }
    const p1 = cv1.split(":");
    const p2 = cv2.split(":");
    if (p1[0] === p2[0]) {
      return mishna1 + "-" + p2[1];
    }
    return mishna1 + "-" + cv2;
  }
  var MishnaYomiEvent = class extends DailyLearningEvent {
    constructor(date, mishnaYomi) {
      super(date, formatMyomi(mishnaYomi), flags.MISHNA_YOMI);
      __publicField(this, "mishnaYomi");
      this.mishnaYomi = mishnaYomi;
    }
    get category() {
      return "Mishna Yomi";
    }
    /**
     * Returns Mishna Yomi name (e.g. "Bava Metzia 10:5-6" or "Berakhot 9:5-Peah 1:1").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return formatMyomi(this.mishnaYomi, locale);
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const mishnaYomi = this.mishnaYomi;
      const k1 = mishnaYomi[0].k;
      const mishna = k1 === "Avot" ? "Pirkei" : "Mishnah";
      const name = k1.replaceAll(" ", "_");
      const prefix = `https://www.sefaria.org/${mishna}_${name}`;
      const cv1 = mishnaYomi[0].v;
      if (k1 !== mishnaYomi[1].k) {
        const verse12 = cv1.replace(":", ".");
        return `${prefix}.${verse12}?lang=bi`;
      }
      const cv2 = mishnaYomi[1].v;
      const p1 = cv1.split(":");
      const p2 = cv2.split(":");
      const verse1 = p1.join(".");
      const verse2 = p1[0] === p2[0] ? p2[1] : p2.join(".");
      return `${prefix}.${verse1}-${verse2}?lang=bi`;
    }
    getCategories() {
      return ["mishnayomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/mishnaYomi.js
  var mishnaYomiIndex = new MishnaYomiIndex();
  wrapSchedule("mishnaYomi", mishnaYomiStart, (hd) => new MishnaYomiEvent(hd, mishnaYomiIndex.lookup(hd)));

  // node_modules/@hebcal/learning/dist/esm/DailyChapterEvent.js
  var DailyChapterEvent = class extends DailyLearningEvent {
    constructor(date, k, v, mask) {
      super(date, `${k} ${v}`, mask);
      __publicField(this, "k");
      __publicField(this, "v");
      this.k = k;
      this.v = v;
    }
    /**
     * Returns name of tractate and page (e.g. "Beitzah 21").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const name = Locale.gettext(this.k, locale);
      if (Locale.isHebrewLocale(locale)) {
        return name + " " + gematriya(this.v);
      }
      return name + " " + this.v;
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      return sefariaUrl(this.k, this.v);
    }
    getCategories() {
      return ["unknown"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/NachYomiEvent.js
  var NachYomiEvent = class extends DailyChapterEvent {
    get category() {
      return "Nach Yomi";
    }
    constructor(date, reading) {
      super(date, reading.k, reading.v, flags.NACH_YOMI);
    }
    getCategories() {
      return ["nachyomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/tanakhNumChap.json.js
  var tanakhNumChap_json_default = {
    "Genesis": 50,
    "Exodus": 40,
    "Leviticus": 27,
    "Numbers": 36,
    "Deuteronomy": 34,
    "Joshua": 24,
    "Judges": 21,
    "I Samuel": 31,
    "II Samuel": 24,
    "I Kings": 22,
    "II Kings": 25,
    "Isaiah": 66,
    "Jeremiah": 52,
    "Ezekiel": 48,
    "Hosea": 14,
    "Joel": 4,
    "Amos": 9,
    "Obadiah": 1,
    "Jonah": 4,
    "Micah": 7,
    "Nachum": 3,
    "Habakkuk": 3,
    "Zephaniah": 3,
    "Haggai": 2,
    "Zechariah": 14,
    "Malachi": 3,
    "Psalms": 150,
    "Proverbs": 31,
    "Job": 42,
    "Song of Songs": 8,
    "Ruth": 4,
    "Lamentations": 5,
    "Ecclesiastes": 12,
    "Esther": 10,
    "Daniel": 12,
    "Ezra": 10,
    "Nehemiah": 13,
    "I Chronicles": 29,
    "II Chronicles": 36
  };

  // node_modules/@hebcal/learning/dist/esm/nachYomiBase.js
  var nach = Object.entries(tanakhNumChap_json_default).slice(5);
  var cycleStartDate3 = new Date(2007, 10, 1);
  var nachYomiStart = greg2abs(cycleStartDate3);
  var numChapters = 742;
  var NachYomiIndex = class {
    /**
     * Builds the in-memory index of all 742 chapters in the cycle.
     * Reuse the same instance across many lookups.
     */
    constructor() {
      __publicField(this, "days");
      const days = Array.from({ length: numChapters });
      let i = 0;
      for (const [book, chapters] of nach) {
        for (let chap = 1; chap <= chapters; chap++) {
          days[i++] = { k: book, v: chap };
        }
      }
      this.days = days;
    }
    /**
     * Returns the chapter of Nach to study on the given date.
     *
     * @param date - Hebrew date, Gregorian `Date`, or absolute (R.D.)
     *   day number.
     * @returns A {@link NachYomi} `{k, v}` — book name and chapter
     *   number. Never `null`; the cycle has no skip days.
     * @throws {RangeError} if `date` is before 1 November 2007.
     * @throws {TypeError} if `date` is not an `HDate`, `Date`, or
     *   finite number.
     */
    lookup(date) {
      const abs = getAbsDate(date);
      checkTooEarly(abs, nachYomiStart, "Nach Yomi");
      const dayNum = (abs - nachYomiStart) % numChapters;
      return this.days[dayNum];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/nachYomi.js
  var nachYomiIndex = new NachYomiIndex();
  wrapSchedule("nachYomi", nachYomiStart, (hd) => new NachYomiEvent(hd, nachYomiIndex.lookup(hd)));

  // node_modules/@hebcal/learning/dist/esm/pirkeiAvotBase.js
  function pirkeiAvot(dt, il) {
    const hd = new HDate(dt);
    if (hd.getDay() !== 6) {
      return null;
    }
    const hyear = hd.getFullYear();
    const pesach7 = new HDate(21, months.NISAN, hyear);
    if (hd.abs() <= pesach7.abs()) {
      return null;
    }
    const first = pesach7.after(6);
    let weekDiff = Math.ceil(hd.deltaDays(first) / 7);
    const holidays = [];
    if (!il) {
      holidays.push(pesach7.next(), new HDate(7, months.SIVAN, hyear));
    }
    const av8 = new HDate(8, months.AV, hyear);
    holidays.push(av8, av8.next());
    for (const day of holidays) {
      if (day.isSameDate(hd)) {
        return null;
      }
      if (day.deltaDays(hd) <= 0 && day.getDay() === 6) {
        weekDiff -= 1;
      }
    }
    if (weekDiff < 0) {
      return null;
    } else if (weekDiff < 18) {
      return [weekDiff % 6 + 1];
    }
    const rh = new HDate(1, months.TISHREI, hyear + 1);
    const last = rh.before(6);
    const weeksRemain = Math.ceil(last.deltaDays(hd) / 7);
    switch (weeksRemain) {
      case 0:
        return [5, 6];
      case 1:
        return [3, 4];
      case 2:
        return weekDiff % 6 === 1 ? [2] : [1, 2];
      case 3:
        return [1];
    }
    return null;
  }

  // node_modules/@hebcal/learning/dist/esm/PirkeiAvotSummerEvent.js
  var PIRKEI_AVOT = "Pirkei Avot";
  var PirkeiAvotSummerEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      super(date, PIRKEI_AVOT + " " + reading.join("-"));
      __publicField(this, "reading");
      this.reading = reading;
    }
    get category() {
      return PIRKEI_AVOT;
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const book = Locale.gettext(PIRKEI_AVOT, locale);
      const reading = this.reading;
      if (Locale.isHebrewLocale(locale)) {
        return book + " " + reading.map(gematriya).join("-");
      }
      return book + " " + reading.join("-");
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const chaps = this.reading.join("-");
      return sefariaUrl("Pirkei Avot", chaps);
    }
    getCategories() {
      return ["pirkeiAvotSummer"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/pirkeiAvotSummer.js
  wrapSchedule("pirkeiAvotSummer", void 0, (hd, il) => {
    const reading = pirkeiAvot(hd, il);
    return reading === null ? null : new PirkeiAvotSummerEvent(hd, reading);
  });

  // node_modules/@hebcal/learning/dist/esm/psalmsBase.js
  var schedule = [
    [0, 0],
    [1, 9],
    [10, 17],
    [18, 22],
    [23, 28],
    [29, 34],
    [35, 38],
    [39, 43],
    [44, 48],
    [49, 54],
    [55, 59],
    [60, 65],
    [66, 68],
    [69, 71],
    [72, 76],
    [77, 78],
    [79, 82],
    [83, 87],
    [88, 89],
    [90, 96],
    [97, 103],
    [104, 105],
    [106, 107],
    [108, 112],
    [113, 118],
    ["119:1", "119:96"],
    ["119:97", "119:176"],
    [120, 134],
    [135, 139],
    [140, 144],
    [145, 150]
  ];
  function dailyPsalms(date) {
    const hd = new HDate(date);
    const dd = hd.getDate();
    if (dd === 29 && hd.daysInMonth() === 29) {
      return [140, 150];
    }
    return schedule[dd];
  }

  // node_modules/@hebcal/learning/dist/esm/PsalmsEvent.js
  var PsalmsEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      super(date, `Psalms ${reading[0]}-${reading[1]}`);
      __publicField(this, "reading");
      this.reading = reading;
    }
    get category() {
      return "Psalms";
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const book = Locale.gettext("Psalms", locale);
      const reading = this.reading;
      if (Locale.isHebrewLocale(locale) && typeof reading[0] === "number") {
        return book + " " + gematriya(reading[0]) + "-" + gematriya(reading[1]);
      }
      return book + " " + reading[0] + "-" + reading[1];
    }
    /**
     * Returns a link to sefaria.org
     *  e.g. https://www.sefaria.org/Psalms.1-9?lang=b
     */
    url() {
      const r = this.reading;
      const chapter = `${r[0]}-${r[1]}`.replaceAll(":", ".");
      return sefariaUrl("Psalms", chapter);
    }
    getCategories() {
      return ["dailyPsalms"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/psalms.js
  wrapSchedule("psalms", void 0, (hd) => new PsalmsEvent(hd, dailyPsalms(hd)));

  // node_modules/@hebcal/learning/dist/esm/mishnehTorah.json.js
  var mishnehTorah_json_default = {
    "Transmission of the Oral Law": 3,
    "Positive Mitzvot": 3,
    "Negative Mitzvot": 3,
    "Overview of Mishneh Torah Contents": 3,
    "Foundations of the Torah": 10,
    "Human Dispositions": 7,
    "Torah Study": 7,
    "Foreign Worship and Customs of the Nations": 12,
    "Repentance": 10,
    "Reading the Shema": 4,
    "Prayer and the Priestly Blessing": 15,
    "Tefillin, Mezuzah and the Torah Scroll": 10,
    "Fringes": 3,
    "Blessings": 11,
    "Circumcision": 3,
    "The Order of Prayer": 4,
    "Sabbath": 30,
    "Eruvin": 8,
    "Rest on the Tenth of Tishrei": 3,
    "Rest on a Holiday": 8,
    "Leavened and Unleavened Bread": 9,
    "Shofar, Sukkah and Lulav": 8,
    "Sheqel Dues": 4,
    "Sanctification of the New Month": 19,
    "Fasts": 5,
    "Scroll of Esther and Hanukkah": 4,
    "Marriage": 25,
    "Divorce": 13,
    "Levirate Marriage and Release": 8,
    "Virgin Maiden": 3,
    "Woman Suspected of Infidelity": 4,
    "Forbidden Intercourse": 22,
    "Forbidden Foods": 17,
    "Ritual Slaughter": 14,
    "Oaths": 12,
    "Vows": 13,
    "Nazariteship": 10,
    "Appraisals and Devoted Property": 8,
    "Diverse Species": 10,
    "Gifts to the Poor": 10,
    "Heave Offerings": 15,
    "Tithes": 14,
    "Second Tithes and Fourth Year's Fruit": 11,
    "First Fruits and other Gifts to Priests Outside the Sanctuary": 12,
    "Sabbatical Year and the Jubilee": 13,
    "The Chosen Temple": 8,
    "Vessels of the Sanctuary and Those who Serve Therein": 10,
    "Admission into the Sanctuary": 9,
    "Things Forbidden on the Altar": 7,
    "Sacrificial Procedure": 19,
    "Daily Offerings and Additional Offerings": 10,
    "Sacrifices Rendered Unfit": 19,
    "Service on the Day of Atonement": 5,
    "Trespass": 8,
    "Paschal Offering": 10,
    "Festival Offering": 3,
    "Firstlings": 8,
    "Offerings for Unintentional Transgressions": 15,
    "Offerings for Those with Incomplete Atonement": 5,
    "Substitution": 4,
    "Defilement by a Corpse": 25,
    "Red Heifer": 15,
    "Defilement by Leprosy": 16,
    "Those Who Defile Bed or Seat": 13,
    "Other Sources of Defilement": 20,
    "Defilement of Foods": 16,
    "Vessels": 28,
    "Immersion Pools": 11,
    "Damages to Property": 14,
    "Theft": 9,
    "Robbery and Lost Property": 18,
    "One Who Injures a Person or Property": 8,
    "Murderer and the Preservation of Life": 13,
    "Sales": 30,
    "Ownerless Property and Gifts": 12,
    "Neighbors": 14,
    "Agents and Partners": 10,
    "Slaves": 9,
    "Hiring": 13,
    "Borrowing and Deposit": 8,
    "Creditor and Debtor": 27,
    "Plaintiff and Defendant": 16,
    "Inheritances": 11,
    "The Sanhedrin and the Penalties within their Jurisdiction": 26,
    "Testimony": 22,
    "Rebels": 7,
    "Mourning": 14,
    "Kings and Wars": 12
  };

  // node_modules/@hebcal/learning/dist/esm/rambam1Base.js
  var rambam1cycleLen = 1017;
  var startDate5 = new Date(1984, 3, 29);
  var rambam1Start = greg2abs(startDate5);
  var mishnehTorah1 = Object.entries(mishnehTorah_json_default).map(([name, ch]) => ({
    name,
    ch
  }));
  var first4verses = [
    ["1-21", "22-33", "34-45"],
    // Transmission of the Oral Law
    ["1-83", "84-166", "167-248"],
    // Positive Mitzvot
    ["1-122", "123-245", "246-365"],
    // Negative Mitzvot
    ["1:1-4:8", "5:1-9:9", "10:1-14:10"]
    // Overview of Mishneh Torah Contents
  ];
  function dailyRambam1(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, rambam1Start, "Daily Rambam 1");
    const dno = (cday - rambam1Start) % rambam1cycleLen;
    const reading = getChap(dno, mishnehTorah1);
    if (reading.name === "The Order of Prayer" && reading.perek === 4) {
      reading.perek = "4-5";
    }
    return reading;
  }
  function getChap(idx, mishnehTorah) {
    let total = idx;
    for (let j = 0; j < mishnehTorah.length; j++) {
      if (total < mishnehTorah[j].ch) {
        const chapNum = total + 1;
        const perek = j < 4 ? first4verses[j][chapNum - 1] : chapNum;
        return { name: mishnehTorah[j].name, perek };
      }
      total -= mishnehTorah[j].ch;
    }
    throw new Error("Interal error, this code should be unreachable");
  }

  // node_modules/@hebcal/learning/dist/esm/DailyRambamEvent.js
  var DailyRambamEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      super(date, `${reading.name} ${reading.perek}`);
      __publicField(this, "reading");
      this.reading = reading;
    }
    get category() {
      return "Daily Rambam";
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const reading = this.reading;
      const name = Locale.gettext(reading.name, locale);
      if (Locale.isHebrewLocale(locale)) {
        const perekStr = typeof reading.perek === "number" ? gematriyaNN(reading.perek) : reading.perek;
        return name + " פרק " + perekStr;
      }
      return name + " " + reading.perek;
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const reading = this.reading;
      const name = "Mishneh Torah, " + reading.name + "." + reading.perek;
      const urlName = encodeURIComponent(name.replaceAll(" ", "_").replaceAll(":", "."));
      return `https://www.sefaria.org/${urlName}?lang=bi`;
    }
    getCategories() {
      return ["dailyRambam1"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/rambam1.js
  wrapSchedule("rambam1", rambam1Start, (hd) => new DailyRambamEvent(hd, dailyRambam1(hd)));

  // node_modules/@hebcal/learning/dist/esm/rambam3Base.js
  var rambam3cycleLen = rambam1cycleLen / 3;
  var mishnehTorah3 = structuredClone(mishnehTorah1);
  mishnehTorah3[15].ch = 5;
  mishnehTorah3[20].ch = 8;
  function dailyRambam3(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, rambam1Start, "Daily Rambam 3");
    const dno = (cday - rambam1Start) % rambam3cycleLen;
    const idx = dno * 3;
    const r1 = getChap(idx, mishnehTorah3);
    if (r1.name === "Leavened and Unleavened Bread" && r1.perek === 8) {
      r1.perek = "8-9";
    }
    const r2 = getChap(idx + 1, mishnehTorah3);
    const r3 = getChap(idx + 2, mishnehTorah3);
    return [r1, r2, r3];
  }

  // node_modules/@hebcal/learning/dist/esm/DailyRambam3Event.js
  function combinePair(r1, r2) {
    const { name, perek: perek1 } = r1;
    const perek2 = String(r2.perek);
    const perek = typeof perek1 === "number" ? `${perek1}-${perek2}` : `${perek1.split("-")[0]}-${perek2.split("-")[1]}`;
    return { name, perek };
  }
  function collapseAdjacent(r) {
    if (r[0].name === r[1].name && r[1].name === r[2].name) {
      return [combinePair(r[0], r[2])];
    }
    if (r[0].name === r[1].name) {
      return [combinePair(r[0], r[1]), r[2]];
    }
    if (r[1].name === r[2].name) {
      return [r[0], combinePair(r[1], r[2])];
    }
    return r;
  }
  var DailyRambam3Event = class extends DailyLearningEvent {
    constructor(date, readings2) {
      const collapsed = collapseAdjacent(readings2);
      super(date, collapsed.map((r) => `${r.name} ${r.perek}`).join(", "));
      __publicField(this, "readings");
      __publicField(this, "events");
      this.readings = collapsed;
      this.events = collapsed.map((r) => new DailyRambamEvent(date, r));
      if (collapsed.length > 1) {
        this.memo = this.events.map((ev) => ev.getDesc() + "\n" + ev.url()).join("\n\n");
      }
    }
    get category() {
      return "Daily Rambam";
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return this.events.map((ev) => ev.render(locale)).join(", ");
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      if (this.events.length === 1) {
        return this.events[0].url();
      }
      return void 0;
    }
    getCategories() {
      return ["dailyRambam3"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/rambam3.js
  wrapSchedule("rambam3", rambam1Start, (hd) => new DailyRambam3Event(hd, dailyRambam3(hd)));

  // node_modules/@hebcal/learning/dist/esm/PerekYomiEvent.js
  var PerekYomiEvent = class extends DailyChapterEvent {
    get category() {
      return "Perek Yomi";
    }
    constructor(date, reading) {
      super(date, reading.k, reading.v, flags.DAILY_LEARNING);
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const masechta = this.k;
      const prefix = masechta === "Avot" ? "Pirkei" : "Mishnah";
      const name = masechta.replaceAll(" ", "_");
      return sefariaUrl(`${prefix} ${name}`, this.v);
    }
    getCategories() {
      return ["perekYomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/perekYomiBase.js
  var mishnayot2 = Object.entries(mishnayot_json_default).map(([k, v]) => ({ k, v }));
  var cycleLen2 = 525;
  var startDate6 = new Date(2002, 1, 9);
  var perekYomiStart = greg2abs(startDate6);
  function perekYomi(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, perekYomiStart, "Perek Yomi");
    const dno = (cday - perekYomiStart) % cycleLen2;
    let total = dno;
    for (const tractate of mishnayot2) {
      const numChaps = tractate.v.length;
      if (total < numChaps) {
        return { k: tractate.k, v: total + 1 };
      }
      total -= numChaps;
    }
    throw new Error("Interal error, this code should be unreachable");
  }

  // node_modules/@hebcal/learning/dist/esm/perekYomi.js
  wrapSchedule("perekYomi", perekYomiStart, (hd) => new PerekYomiEvent(hd, perekYomi(hd)));

  // node_modules/@hebcal/learning/dist/esm/seferHaMitzvot.json.js
  var seferHaMitzvot_json_default = [
    "Maimonides’ Introduction to Sefer Hamitzvot",
    "Principle 1-3",
    "Principle 4-9",
    "Principle 10-14",
    "P1, N1, P2",
    "P3, P4, P9",
    "N63, N65, P172",
    "N64, P8, P6, P206",
    "P207, N302, P205, N303",
    "N256, N301, N304, N305",
    "P11",
    "P209",
    "N10, N47, N60, N6, N5, N2, N3, N4, N15, P186, N23, N24",
    "N16, N17, N18, N19, N20, N21, N26, N28, N27, N29, N14, N8, N9, N7",
    "N11, N12, N13, P185, N25, N22, N48, N50, N51, N30, N33, N31, N32",
    "N35, N38, N36, N37, N34, N43, N44, N40, N39, N41, N45, N171",
    "P73",
    "P73",
    "P73",
    "P73, P10",
    "P10, P5",
    "P5",
    "P5",
    "P5",
    "P5",
    "P26, P12",
    "P13",
    "P15, P18",
    "P17",
    "P14",
    "P19",
    "P19",
    "P19",
    "P19, P215",
    "P215, Nusach HaTefila",
    "Nusach HaTefila, Order of Prayer",
    "Nusach HaTefila, Order of Prayer, P154",
    "P154",
    "N320",
    "N320",
    "N322",
    "N322",
    "N321",
    "N321",
    "P155",
    "P155",
    "P155",
    "N320",
    "N321",
    "P165, N329, P164, N196",
    "P159, N323, P160, N324",
    "P162, N325, P163, N326",
    "P166, N327, P167, N328, N199",
    "P156, N197, N198",
    "N200, N201, P158",
    "P157, Text of the Haggadah, P170",
    "P168",
    "P169",
    "P171",
    "P171, P153",
    "P153",
    "P153",
    "P153",
    "P153",
    "P153",
    "P153, P59",
    "P59",
    "P59, Laws of Megillah and Chanukah Chapters 1-2",
    "Laws of Megillah and Chanukah Chapters 3-4, P213",
    "P213",
    "N355",
    "N355",
    "N355",
    "N262",
    "N262",
    "P212",
    "P212",
    "P222",
    "P222",
    "N356",
    "N356",
    "N356, P216",
    "P217",
    "N357",
    "P220, P218, N358, P219, N359",
    "P223, N104",
    "N105, N330, N331, N332, N333, N334",
    "N336, N335, N337, N338, N339",
    "N340, N341, N342, N343, N344, N345",
    "N348, N349, N350, N351",
    "N352, N347, N346",
    "N52, N53, N55, N54, N354, N360, N361",
    "N161, N162, P38, N160, N158, N159",
    "N353, P149",
    "P150, P151, P152, N172, N174",
    "N173, N175, N176, N177, N178",
    "N179, N180, N188",
    "N181, N182, N184, N185, N183",
    "N187, N186, N189, N190, N191, N192",
    "N193, N153, N194, P146",
    "N101",
    "P147",
    "N306",
    "P148",
    "N61",
    "N62",
    "N248, N249",
    "P7",
    "P94",
    "P94",
    "N157",
    "P95",
    "P95, P92, N209",
    "N202, N203, N204",
    "N205, N206, N208, N207",
    "P93, P114",
    "P115, P116, P117",
    "P145, N110",
    "N111, N215",
    "N216",
    "N217, N218",
    "N42, P120, N210",
    "P121, N211, P123, N212",
    "P124, N213, P122, N214",
    "P130, P195, N232",
    "P126, P129",
    "N154",
    "N133, N134",
    "N135, N136",
    "N137",
    "P127",
    "P127",
    "P127",
    "P127",
    "P127, P128, N152",
    "N150, N151",
    "N141, N142, N143",
    "P119",
    "P131, P125",
    "N149, P132",
    "P133, P143, P144",
    "P80, P81",
    "P82, P135, N220, N221, N222",
    "N223, P134, P141, N230, N231",
    "P140, P136, P137, N224, N225, N226",
    "P138, N227, P139",
    "N169, N170, P183, N228, P20",
    "N79, N80",
    "P21",
    "P22, N67, P35, N83, N84",
    "N85, N82, P34, N86",
    "P23, N72, P32, P36",
    "P33, N88, N87, N73, N163, N164",
    "N68, N165, P31, N77, N78",
    "N75, N76, P24, N69, N70, N71",
    "N74, P61, N91, N92, N93",
    "N94, N95, N96, N97, P86",
    "P60, N100, N98, P62, N99",
    "P63, N146, P64",
    "N139, N112, P65",
    "P89, N145, N148",
    "P66, N147, P67, N102, N103, N138",
    "N124, P88, P83, N155",
    "P84, P85, N90",
    "N89, P39, P29, N81, P30",
    "P28, P25, P40, P41, P27, P42",
    "P43, P44, P45, P46, P47, P48, P50, P51",
    "P161, N140",
    "N132",
    "N120",
    "N131",
    "N130, N129",
    "P91",
    "P90",
    "P49",
    "P49, P118",
    "N113",
    "N114",
    "N114, P55, N115, N116",
    "P57, P56, P58",
    "N125, N123, N128, N126, N127, N121, N122",
    "N117, N119, N118, P53, P52",
    "P54, N156, N229, P16, P79",
    "N144, N108",
    "P78",
    "N109, P69",
    "P70",
    "P70",
    "P71",
    "P72",
    "P68, P75, P76",
    "P74, P77",
    "N106, P87",
    "N107, P107",
    "P107",
    "P107",
    "P107",
    "P107",
    "P107",
    "P107",
    "P107",
    "P107, P113",
    "P113",
    "P113",
    "P108",
    "P108",
    "P108, P101",
    "N308, N307",
    "P112",
    "P110",
    "P111",
    "P102, P103",
    "P99",
    "P100",
    "P106",
    "P104",
    "P104, P96",
    "P96",
    "P97",
    "P97",
    "P105",
    "P105",
    "P105",
    "P98",
    "P98",
    "P98",
    "P98",
    "P98",
    "P98",
    "P107",
    "P108",
    "P101",
    "P99",
    "P100",
    "P106",
    "P104",
    "P96",
    "P109",
    "P109",
    "P109",
    "P109",
    "P109, P237",
    "P240",
    "P238",
    "P241",
    "P241",
    "N244, P239",
    "P208, N271, N272",
    "N246, N243",
    "N245",
    "N247",
    "N265",
    "N266",
    "P194",
    "N269, P204",
    "P236",
    "P236",
    "P236, N289, N296",
    "P225, N295, N292",
    "P247, N293, N297, P182",
    "P181, N309, N298, P184",
    "N299, P202, P203, N270",
    "P245",
    "P245",
    "N250",
    "N250",
    "N251",
    "N251",
    "N253",
    "N253",
    "N252",
    "N252",
    "P245",
    "P245",
    "P245",
    "P245",
    "P236",
    "P236",
    "P236",
    "P236",
    "P245",
    "P245",
    "P245",
    "P245",
    "P232, N258, N259, N257, N260",
    "P196, N233, P234, P233, N261",
    "P235, N254, N255",
    "P243",
    "P200, N238",
    "P201",
    "N267, N268",
    "N219, P244",
    "P244",
    "P242",
    "P197, N234",
    "P142",
    "N239",
    "P199, N240",
    "N241, N242",
    "N235",
    "N236",
    "N237",
    "P198",
    "P246",
    "P246",
    "P246",
    "P246",
    "P246",
    "P246, P248",
    "P248",
    "P248",
    "P248",
    "P176, N284, P175",
    "N282, N283, P229, P228",
    "P226, P227, P230, P231, N66",
    "N310, P224, N300",
    "N294, N290",
    "N279, N277, N275, N278, N273",
    "N280, P177, N276, N274",
    "N315, N281, N316",
    "N317, P178",
    "P179",
    "N291",
    "N288",
    "N286",
    "N287",
    "N285",
    "P180",
    "P174, N312, N313, N314",
    "N318, N319, P210, P211",
    "N195, P37",
    "N168",
    "N167",
    "N166",
    "N166",
    "P173, N362, N364, N363, N365",
    "P187, N49, P188, P189, N59",
    "N46, P190, N56, N57, P192, P193",
    "P191, P214, N311, N58, P221, N263, N264"
  ];

  // node_modules/@hebcal/learning/dist/esm/seferHaMitzvotBase.js
  var cycleLen3 = seferHaMitzvot_json_default.length;
  var cycleStartDate4 = new Date(1984, 3, 29);
  var seferHaMitzvotStart = greg2abs(cycleStartDate4);
  var notes = {
    140: [148, 149, 161],
    161: [149, 148, 140],
    258: [296, 295, 259],
    259: [295, 296, 258]
  };
  function getNote(day) {
    const arr = notes[day];
    if (!arr) {
      return void 0;
    }
    const [nm1, nm2, otherDay] = arr;
    return `In some editions of the Sefer Hamitzvot Schedule, today’s Sefer Hamitzvot (Day ${day}) has Negative Mitzvah ${nm1} listed instead of Negative Mitzvah ${nm2} (and Day ${otherDay} has Negative Mitzvah ${nm2} instead of ${nm1})`;
  }
  function seferHaMitzvot(date) {
    const cday = getAbsDate(date);
    checkTooEarly(cday, seferHaMitzvotStart, "Sefer Hamitzvot");
    const day0 = (cday - seferHaMitzvotStart) % cycleLen3;
    const reading = seferHaMitzvot_json_default[day0];
    const day = day0 + 1;
    const note = getNote(day);
    return note ? { day, reading, note } : { day, reading };
  }

  // node_modules/@hebcal/learning/dist/esm/SeferHaMitzvotEvent.js
  function commandmentType(part) {
    if (!/^[PN]\d/.test(part)) {
      return void 0;
    }
    return part[0] === "P" ? "Positive" : "Negative";
  }
  var SeferHaMitzvotEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      const desc = `Day ${reading.day}: ${reading.reading}`;
      super(date, desc);
      __publicField(this, "reading");
      this.reading = reading;
      if (reading.note) {
        this.memo = reading.note;
      }
    }
    get category() {
      return "Sefer Hamitzvot";
    }
    render(_locale) {
      const r = this.reading;
      const parts = r.reading.split(", ");
      let prev;
      let str = "";
      for (const part of parts) {
        const type = commandmentType(part);
        const suffix = part.substring(1);
        if (type && type === prev) {
          str += `, ${suffix}`;
        } else if (type) {
          str += `; ${type} Commandment ${suffix}`;
        } else {
          str += `; ${part}`;
        }
        prev = type;
      }
      if (r.note) {
        str += "; Note About Varying Customs";
      }
      return `Day ${r.day}: ` + str.substring(2);
    }
    renderBrief(_locale) {
      return this.getDesc();
    }
    /**
     * Returns a link to chabad.org
     */
    url() {
      const dt = this.getDate().greg();
      const yy = dt.getFullYear();
      const mm = dt.getMonth() + 1;
      const dd = dt.getDate();
      const dateStr = `${mm}/${dd}/${yy}`;
      return `https://www.chabad.org/dailystudy/seferHamitzvos.asp?tdate=${dateStr}`;
    }
    getCategories() {
      return ["seferHaMitzvot"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/seferHaMitzvot.js
  wrapSchedule("seferHaMitzvot", seferHaMitzvotStart, (hd) => new SeferHaMitzvotEvent(hd, seferHaMitzvot(hd)));

  // node_modules/@hebcal/learning/dist/esm/shemiratHaLashonBase.js
  var { TISHREI: TISHREI6, CHESHVAN: CHESHVAN7, KISLEV: KISLEV5, TEVET: TEVET5, SHVAT: SHVAT5, ADAR_I: ADAR_I6, ADAR_II: ADAR_II7, NISAN: NISAN9, IYYAR: IYYAR6, SIVAN: SIVAN6, TAMUZ: TAMUZ5, AV: AV6, ELUL: ELUL5 } = months;
  var startDate7 = new HDate(21, SHVAT5, 5636);
  var shemiratHaLashonStart = startDate7.abs();
  var Book1 = 1;
  var Book2 = 2;
  var Hakdamah2 = "Hakdamah";
  var Shar_Hazechira = "Shar Hazechira";
  var Shar_Hatorah = "Shar Hatorah";
  var Shar_Hatvuna = "Shar Hatvuna";
  var Epilogue = "Chasimas Hasefer";
  var Chapters = "x";
  var englishNames2 = {
    Hakdamah: "Introduction",
    Shar_Hazechira: "The Gate of Remembering",
    Shar_Hatvuna: "The Gate of Discerning",
    Shar_Hatorah: "The Gate of Torah",
    Chasimas_Hasefer: "Epilogue",
    x: null
  };
  var schedule2 = [
    [[1, TISHREI6], [1, TISHREI6], Book1, Hakdamah2, 1, 2],
    [[2, TISHREI6], [2, TISHREI6], Book1, Hakdamah2, 3, 4],
    [[3, TISHREI6], [3, TISHREI6], Book1, Hakdamah2, 5, 6],
    [[4, TISHREI6], [4, TISHREI6], Book1, Hakdamah2, 7, 13],
    [[5, TISHREI6], [5, TISHREI6], Book1, Hakdamah2, 14, 15],
    [[6, TISHREI6], [6, TISHREI6], Book1, Hakdamah2, 16, void 0],
    [[7, TISHREI6], [7, TISHREI6], Book1, Hakdamah2, 17, void 0],
    [[8, TISHREI6], [8, TISHREI6], Book1, Hakdamah2, 18, 20],
    [[9, TISHREI6], [9, TISHREI6], Book1, Hakdamah2, 21, 22],
    [[10, TISHREI6], [10, TISHREI6], Book1, Hakdamah2, 23, 24],
    [[11, TISHREI6], [11, TISHREI6], Book1, Shar_Hazechira, 1.1, 1.4],
    [[12, TISHREI6], [12, TISHREI6], Book1, Shar_Hazechira, 1.5, 1.6],
    [[13, TISHREI6], [13, TISHREI6], Book1, Shar_Hazechira, 1.7, void 0],
    [[14, TISHREI6], [14, TISHREI6], Book1, Shar_Hazechira, 2.1, 2.5],
    [[15, TISHREI6], [15, TISHREI6], Book1, Shar_Hazechira, 2.6, 2.8],
    [[15, TISHREI6], [16, TISHREI6], Book1, Shar_Hazechira, 2.9, void 0],
    [[16, TISHREI6], [17, TISHREI6], Book1, Shar_Hazechira, "2.10", 2.11],
    [[16, TISHREI6], [18, TISHREI6], Book1, Shar_Hazechira, 2.12, void 0],
    [[17, TISHREI6], [19, TISHREI6], Book1, Shar_Hazechira, 2.13, 2.14],
    [[18, TISHREI6], [20, TISHREI6], Book1, Shar_Hazechira, 3.1, 3.5],
    [[18, TISHREI6], [21, TISHREI6], Book1, Shar_Hazechira, 3.6, void 0],
    [[19, TISHREI6], [22, TISHREI6], Book1, Shar_Hazechira, 3.7, 3.8],
    [[20, TISHREI6], [23, TISHREI6], Book1, Shar_Hazechira, 4.1, 4.2],
    [[20, TISHREI6], [24, TISHREI6], Book1, Shar_Hazechira, 4.3, 4.4],
    [[21, TISHREI6], [25, TISHREI6], Book1, Shar_Hazechira, 4.5, 4.6],
    [[22, TISHREI6], [26, TISHREI6], Book1, Shar_Hazechira, 4.7, 4.9],
    [[23, TISHREI6], [27, TISHREI6], Book1, Shar_Hazechira, "4.10", 4.16],
    [[24, TISHREI6], [28, TISHREI6], Book1, Shar_Hazechira, 4.17, 4.19],
    [[25, TISHREI6], [29, TISHREI6], Book1, Shar_Hazechira, 5.1, 5.4],
    [[26, TISHREI6], [30, TISHREI6], Book1, Shar_Hazechira, 5.5, 5.6],
    [[27, TISHREI6], [1, CHESHVAN7], Book1, Shar_Hazechira, 5.7, void 0],
    [[27, TISHREI6], [2, CHESHVAN7], Book1, Shar_Hazechira, 5.8, "5.10"],
    [[28, TISHREI6], [3, CHESHVAN7], Book1, Shar_Hazechira, 6.1, 6.4],
    [[29, TISHREI6], [4, CHESHVAN7], Book1, Shar_Hazechira, 6.5, 6.6],
    [[29, TISHREI6], [5, CHESHVAN7], Book1, Shar_Hazechira, 6.7, 6.9],
    [[30, TISHREI6], [6, CHESHVAN7], Book1, Shar_Hazechira, "6.10", void 0],
    [[1, CHESHVAN7], [7, CHESHVAN7], Book1, Shar_Hazechira, 7.1, 7.7],
    [[2, CHESHVAN7], [8, CHESHVAN7], Book1, Shar_Hazechira, 7.8, 7.11],
    [[3, CHESHVAN7], [9, CHESHVAN7], Book1, Shar_Hazechira, 7.12, 7.15],
    [[4, CHESHVAN7], [10, CHESHVAN7], Book1, Shar_Hazechira, 7.16, 7.17],
    [[5, CHESHVAN7], [11, CHESHVAN7], Book1, Shar_Hazechira, 7.18, 7.19],
    [[6, CHESHVAN7], [12, CHESHVAN7], Book1, Shar_Hazechira, 8.1, 8.4],
    [[7, CHESHVAN7], [13, CHESHVAN7], Book1, Shar_Hazechira, 8.5, void 0],
    [[7, CHESHVAN7], [14, CHESHVAN7], Book1, Shar_Hazechira, 8.6, void 0],
    [[8, CHESHVAN7], [15, CHESHVAN7], Book1, Shar_Hazechira, 8.7, 8.9],
    [[9, CHESHVAN7], [16, CHESHVAN7], Book1, Shar_Hazechira, "8.10", 8.13],
    [[10, CHESHVAN7], [17, CHESHVAN7], Book1, Shar_Hazechira, 9.1, 9.4],
    [[11, CHESHVAN7], [18, CHESHVAN7], Book1, Shar_Hazechira, 9.5, void 0],
    [[12, CHESHVAN7], [19, CHESHVAN7], Book1, Shar_Hazechira, 9.6, 9.7],
    [[13, CHESHVAN7], [20, CHESHVAN7], Book1, Shar_Hazechira, 10.1, 10.2],
    [[14, CHESHVAN7], [21, CHESHVAN7], Book1, Shar_Hazechira, 10.3, void 0],
    [[15, CHESHVAN7], [22, CHESHVAN7], Book1, Shar_Hazechira, 10.4, 10.6],
    [[16, CHESHVAN7], [23, CHESHVAN7], Book1, Shar_Hazechira, 11.1, 11.2],
    [[16, CHESHVAN7], [24, CHESHVAN7], Book1, Shar_Hazechira, 11.3, 11.6],
    [[17, CHESHVAN7], [25, CHESHVAN7], Book1, Shar_Hazechira, 11.7, 11.9],
    [[18, CHESHVAN7], [26, CHESHVAN7], Book1, Shar_Hazechira, "11.10", void 0],
    [[19, CHESHVAN7], [27, CHESHVAN7], Book1, Shar_Hazechira, 11.11, void 0],
    [[20, CHESHVAN7], [28, CHESHVAN7], Book1, Shar_Hazechira, 11.12, 11.15],
    [[21, CHESHVAN7], [29, CHESHVAN7], Book1, Shar_Hazechira, 12.1, 12.3],
    [[22, CHESHVAN7], [30, CHESHVAN7], Book1, Shar_Hazechira, 12.4, void 0],
    [[23, CHESHVAN7], [1, KISLEV5], Book1, Shar_Hazechira, 12.5, 12.6],
    [[24, CHESHVAN7], [2, KISLEV5], Book1, Shar_Hazechira, 13.1, 13.3],
    [[25, CHESHVAN7], [3, KISLEV5], Book1, Shar_Hazechira, 13.4, void 0],
    [[26, CHESHVAN7], [4, KISLEV5], Book1, Shar_Hazechira, 13.5, void 0],
    [[27, CHESHVAN7], [5, KISLEV5], Book1, Shar_Hazechira, 13.6, 13.7],
    [[28, CHESHVAN7], [6, KISLEV5], Book1, Shar_Hazechira, 14.1, 14.2],
    [[29, CHESHVAN7], [7, KISLEV5], Book1, Shar_Hazechira, 14.3, 14.4],
    [[30, CHESHVAN7], [8, KISLEV5], Book1, Shar_Hazechira, 14.5, void 0],
    [[1, KISLEV5], [9, KISLEV5], Book1, Shar_Hazechira, 15.1, 15.3],
    [[2, KISLEV5], [10, KISLEV5], Book1, Shar_Hazechira, 15.4, 15.7],
    [[3, KISLEV5], [11, KISLEV5], Book1, Shar_Hazechira, 15.8, "15.10"],
    [[3, KISLEV5], [12, KISLEV5], Book1, Shar_Hazechira, 15.11, void 0],
    [[4, KISLEV5], [13, KISLEV5], Book1, Shar_Hazechira, 15.12, 15.15],
    [[5, KISLEV5], [14, KISLEV5], Book1, Shar_Hazechira, 16.1, 16.2],
    [[6, KISLEV5], [15, KISLEV5], Book1, Shar_Hazechira, 16.3, 16.4],
    [[7, KISLEV5], [16, KISLEV5], Book1, Shar_Hazechira, 16.5, void 0],
    [[8, KISLEV5], [17, KISLEV5], Book1, Shar_Hazechira, 16.6, void 0],
    [[9, KISLEV5], [18, KISLEV5], Book1, Shar_Hazechira, 16.7, void 0],
    [[10, KISLEV5], [19, KISLEV5], Book1, Shar_Hazechira, 17.1, 17.2],
    [[10, KISLEV5], [20, KISLEV5], Book1, Shar_Hazechira, 17.3, void 0],
    [[11, KISLEV5], [21, KISLEV5], Book1, Shar_Hazechira, 17.4, 17.6],
    [[12, KISLEV5], [22, KISLEV5], Book1, Shar_Hazechira, 17.7, void 0],
    [[13, KISLEV5], [23, KISLEV5], Book1, Shar_Hatvuna, 1.1, 1.2],
    [[14, KISLEV5], [24, KISLEV5], Book1, Shar_Hatvuna, 1.3, void 0],
    [[15, KISLEV5], [25, KISLEV5], Book1, Shar_Hatvuna, 1.4, void 0],
    [[16, KISLEV5], [26, KISLEV5], Book1, Shar_Hatvuna, 2.1, 2.2],
    [[17, KISLEV5], [27, KISLEV5], Book1, Shar_Hatvuna, 2.3, void 0],
    [[18, KISLEV5], [28, KISLEV5], Book1, Shar_Hatvuna, 2.4, void 0],
    [[19, KISLEV5], [29, KISLEV5], Book1, Shar_Hatvuna, 2.5, void 0],
    [[20, KISLEV5], [30, KISLEV5], Book1, Shar_Hatvuna, 2.6, "2.10"],
    [[21, KISLEV5], [1, TEVET5], Book1, Shar_Hatvuna, 3.1, 3.2],
    [[22, KISLEV5], [2, TEVET5], Book1, Shar_Hatvuna, 3.3, void 0],
    [[23, KISLEV5], [3, TEVET5], Book1, Shar_Hatvuna, 3.4, 3.5],
    [[24, KISLEV5], [4, TEVET5], Book1, Shar_Hatvuna, 3.6, void 0],
    [[25, KISLEV5], [5, TEVET5], Book1, Shar_Hatvuna, 3.7, 3.8],
    [[26, KISLEV5], [6, TEVET5], Book1, Shar_Hatvuna, 4.1, 4.3],
    [[27, KISLEV5], [7, TEVET5], Book1, Shar_Hatvuna, 4.4, void 0],
    [[28, KISLEV5], [8, TEVET5], Book1, Shar_Hatvuna, 4.5, 4.6],
    [[29, KISLEV5], [9, TEVET5], Book1, Shar_Hatvuna, 5.1, 5.2],
    [[30, KISLEV5], [10, TEVET5], Book1, Shar_Hatvuna, 5.3, 5.4],
    [[1, TEVET5], [11, TEVET5], Book1, Shar_Hatvuna, 5.5, 5.6],
    [[2, TEVET5], [12, TEVET5], Book1, Shar_Hatvuna, 6.1, 6.5],
    [[3, TEVET5], [13, TEVET5], Book1, Shar_Hatvuna, 6.6, void 0],
    [[4, TEVET5], [14, TEVET5], Book1, Shar_Hatvuna, 6.7, 6.8],
    [[5, TEVET5], [15, TEVET5], Book1, Shar_Hatvuna, 6.9, 6.13],
    [[6, TEVET5], [16, TEVET5], Book1, Shar_Hatvuna, 7.1, 7.2],
    [[7, TEVET5], [17, TEVET5], Book1, Shar_Hatvuna, 7.3, 7.5],
    [[8, TEVET5], [18, TEVET5], Book1, Shar_Hatvuna, 7.6, 7.9],
    [[9, TEVET5], [19, TEVET5], Book1, Shar_Hatvuna, "7.10", 7.11],
    [[10, TEVET5], [20, TEVET5], Book1, Shar_Hatvuna, 7.12, void 0],
    [[11, TEVET5], [21, TEVET5], Book1, Shar_Hatvuna, 8.1, 8.3],
    [[12, TEVET5], [22, TEVET5], Book1, Shar_Hatvuna, 8.4, 8.5],
    [[13, TEVET5], [23, TEVET5], Book1, Shar_Hatvuna, 8.6, 8.7],
    [[14, TEVET5], [24, TEVET5], Book1, Shar_Hatvuna, 8.8, 8.9],
    [[15, TEVET5], [25, TEVET5], Book1, Shar_Hatvuna, "8.10", 8.12],
    [[16, TEVET5], [26, TEVET5], Book1, Shar_Hatvuna, 8.13, void 0],
    [[17, TEVET5], [27, TEVET5], Book1, Shar_Hatvuna, 9.1, 9.2],
    [[18, TEVET5], [28, TEVET5], Book1, Shar_Hatvuna, 9.3, void 0],
    [[19, TEVET5], [29, TEVET5], Book1, Shar_Hatvuna, 9.4, void 0],
    [[20, TEVET5], [1, SHVAT5], Book1, Shar_Hatvuna, 9.5, 9.6],
    [[21, TEVET5], [2, SHVAT5], Book1, Shar_Hatvuna, 10.1, 10.3],
    [[22, TEVET5], [3, SHVAT5], Book1, Shar_Hatvuna, 10.4, void 0],
    [[23, TEVET5], [4, SHVAT5], Book1, Shar_Hatvuna, 10.5, void 0],
    [[24, TEVET5], [5, SHVAT5], Book1, Shar_Hatvuna, 10.6, void 0],
    [[25, TEVET5], [6, SHVAT5], Book1, Shar_Hatvuna, 11.1, 11.2],
    [[26, TEVET5], [7, SHVAT5], Book1, Shar_Hatvuna, 11.3, 11.4],
    [[27, TEVET5], [8, SHVAT5], Book1, Shar_Hatvuna, 11.5, 11.7],
    [[28, TEVET5], [9, SHVAT5], Book1, Shar_Hatvuna, 12.1, 12.2],
    [[29, TEVET5], [10, SHVAT5], Book1, Shar_Hatvuna, 12.3, void 0],
    [[1, SHVAT5], [11, SHVAT5], Book1, Shar_Hatvuna, 12.4, void 0],
    [[2, SHVAT5], [12, SHVAT5], Book1, Shar_Hatvuna, 12.5, 12.6],
    [[3, SHVAT5], [13, SHVAT5], Book1, Shar_Hatvuna, 13.1, 13.2],
    [[4, SHVAT5], [14, SHVAT5], Book1, Shar_Hatvuna, 13.3, 13.4],
    [[5, SHVAT5], [15, SHVAT5], Book1, Shar_Hatvuna, 13.5, void 0],
    [[5, SHVAT5], [16, SHVAT5], Book1, Shar_Hatvuna, 13.6, void 0],
    [[6, SHVAT5], [17, SHVAT5], Book1, Shar_Hatvuna, 13.7, 13.8],
    [[7, SHVAT5], [18, SHVAT5], Book1, Shar_Hatvuna, 13.9, void 0],
    [[8, SHVAT5], [19, SHVAT5], Book1, Shar_Hatvuna, "13.10", void 0],
    [[9, SHVAT5], [20, SHVAT5], Book1, Shar_Hatvuna, 13.11, 13.13],
    [[10, SHVAT5], [21, SHVAT5], Book1, Shar_Hatvuna, 14.1, 14.3],
    [[11, SHVAT5], [22, SHVAT5], Book1, Shar_Hatvuna, 14.4, void 0],
    [[12, SHVAT5], [23, SHVAT5], Book1, Shar_Hatvuna, 14.5, 14.6],
    [[13, SHVAT5], [24, SHVAT5], Book1, Shar_Hatvuna, 14.7, 14.8],
    [[14, SHVAT5], [25, SHVAT5], Book1, Shar_Hatvuna, 15.1, 15.3],
    [[15, SHVAT5], [26, SHVAT5], Book1, Shar_Hatvuna, 15.4, 15.5],
    [[16, SHVAT5], [27, SHVAT5], Book1, Shar_Hatvuna, 15.6, void 0],
    [[17, SHVAT5], [28, SHVAT5], Book1, Shar_Hatvuna, 16.1, 16.3],
    [[18, SHVAT5], [29, SHVAT5], Book1, Shar_Hatvuna, 16.4, 16.8],
    [[19, SHVAT5], [30, SHVAT5], Book1, Shar_Hatvuna, 16.9, 16.11],
    [[20, SHVAT5], [1, ADAR_I6], Book1, Shar_Hatvuna, 16.12, void 0],
    [[21, SHVAT5], [2, ADAR_I6], Book1, Shar_Hatvuna, 16.13, void 0],
    [[22, SHVAT5], [3, ADAR_I6], Book1, Shar_Hatvuna, 16.14, 16.15],
    [[23, SHVAT5], [4, ADAR_I6], Book1, Shar_Hatvuna, 17.1, 17.4],
    [[23, SHVAT5], [5, ADAR_I6], Book1, Shar_Hatvuna, 17.5, 17.6],
    [[24, SHVAT5], [6, ADAR_I6], Book1, Shar_Hatvuna, 17.7, 17.9],
    [[25, SHVAT5], [7, ADAR_I6], Book1, Shar_Hatvuna, "17.10", void 0],
    [[26, SHVAT5], [8, ADAR_I6], Book1, Shar_Hatvuna, 17.11, 17.12],
    [[27, SHVAT5], [9, ADAR_I6], Book1, Shar_Hatorah, 1.1, 1.3],
    [[28, SHVAT5], [10, ADAR_I6], Book1, Shar_Hatorah, 1.4, void 0],
    [[29, SHVAT5], [11, ADAR_I6], Book1, Shar_Hatorah, 1.5, 1.7],
    [[30, SHVAT5], [12, ADAR_I6], Book1, Shar_Hatorah, 1.8, 1.9],
    [[1, ADAR_I6], [13, ADAR_I6], Book1, Shar_Hatorah, "1.10", void 0],
    [[2, ADAR_I6], [14, ADAR_I6], Book1, Shar_Hatorah, 1.11, 1.12],
    [[3, ADAR_I6], [15, ADAR_I6], Book1, Shar_Hatorah, 1.13, void 0],
    [[4, ADAR_I6], [16, ADAR_I6], Book1, Shar_Hatorah, 1.14, 1.16],
    [[5, ADAR_I6], [17, ADAR_I6], Book1, Shar_Hatorah, 2.1, 2.3],
    [[6, ADAR_I6], [18, ADAR_I6], Book1, Shar_Hatorah, 2.4, 2.9],
    [[7, ADAR_I6], [19, ADAR_I6], Book1, Shar_Hatorah, "2.10", void 0],
    [[8, ADAR_I6], [20, ADAR_I6], Book1, Shar_Hatorah, 2.11, void 0],
    [[9, ADAR_I6], [21, ADAR_I6], Book1, Shar_Hatorah, 2.12, 2.16],
    [[10, ADAR_I6], [22, ADAR_I6], Book1, Shar_Hatorah, 2.17, 2.19],
    [[10, ADAR_I6], [23, ADAR_I6], Book1, Shar_Hatorah, "2.20", 2.23],
    [[11, ADAR_I6], [24, ADAR_I6], Book1, Shar_Hatorah, 2.24, 2.25],
    [[11, ADAR_I6], [25, ADAR_I6], Book1, Shar_Hatorah, 2.26, 2.27],
    [[12, ADAR_I6], [26, ADAR_I6], Book1, Shar_Hatorah, 3.1, 3.3],
    [[13, ADAR_I6], [27, ADAR_I6], Book1, Shar_Hatorah, 3.4, 3.6],
    [[13, ADAR_I6], [28, ADAR_I6], Book1, Shar_Hatorah, 3.7, void 0],
    [[14, ADAR_I6], [29, ADAR_I6], Book1, Shar_Hatorah, 3.8, void 0],
    [[15, ADAR_I6], [30, ADAR_I6], Book1, Shar_Hatorah, 3.9, 3.12],
    [[16, ADAR_I6], [1, ADAR_II7], Book1, Shar_Hatorah, 3.13, 3.14],
    [[17, ADAR_I6], [2, ADAR_II7], Book1, Shar_Hatorah, 3.15, void 0],
    [[18, ADAR_I6], [3, ADAR_II7], Book1, Shar_Hatorah, 3.16, 3.19],
    [[19, ADAR_I6], [4, ADAR_II7], Book1, Shar_Hatorah, 4.1, 4.3],
    [[20, ADAR_I6], [5, ADAR_II7], Book1, Shar_Hatorah, 4.4, 4.5],
    [[21, ADAR_I6], [6, ADAR_II7], Book1, Shar_Hatorah, 4.6, 4.7],
    [[22, ADAR_I6], [7, ADAR_II7], Book1, Shar_Hatorah, 4.8, 4.11],
    [[23, ADAR_I6], [8, ADAR_II7], Book1, Shar_Hatorah, 4.12, 4.16],
    [[24, ADAR_I6], [9, ADAR_II7], Book1, Shar_Hatorah, 4.17, 4.19],
    [[25, ADAR_I6], [10, ADAR_II7], Book1, Shar_Hatorah, "4.20", 4.25],
    [[26, ADAR_I6], [11, ADAR_II7], Book1, Shar_Hatorah, 4.26, void 0],
    [[27, ADAR_I6], [12, ADAR_II7], Book1, Shar_Hatorah, 4.27, 4.29],
    [[28, ADAR_I6], [13, ADAR_II7], Book1, Shar_Hatorah, 5.1, 5.2],
    [[29, ADAR_I6], [14, ADAR_II7], Book1, Shar_Hatorah, 5.3, 5.4],
    [[1, NISAN9], [15, ADAR_II7], Book1, Shar_Hatorah, 5.5, void 0],
    [[2, NISAN9], [16, ADAR_II7], Book1, Shar_Hatorah, 5.6, 5.8],
    [[3, NISAN9], [17, ADAR_II7], Book1, Shar_Hatorah, 5.9, 5.11],
    [[4, NISAN9], [18, ADAR_II7], Book1, Shar_Hatorah, 5.12, 5.13],
    [[5, NISAN9], [19, ADAR_II7], Book1, Shar_Hatorah, 5.14, 5.15],
    [[6, NISAN9], [20, ADAR_II7], Book1, Shar_Hatorah, 5.16, 5.17],
    [[7, NISAN9], [21, ADAR_II7], Book1, Shar_Hatorah, 6.1, 6.3],
    [[8, NISAN9], [22, ADAR_II7], Book1, Shar_Hatorah, 6.4, 6.5],
    [[9, NISAN9], [23, ADAR_II7], Book1, Shar_Hatorah, 6.6, 6.9],
    [[10, NISAN9], [24, ADAR_II7], Book1, Shar_Hatorah, "6.10", 6.14],
    [[11, NISAN9], [25, ADAR_II7], Book1, Shar_Hatorah, 6.15, 6.16],
    [[12, NISAN9], [26, ADAR_II7], Book1, Shar_Hatorah, 7.1, 7.2],
    [[13, NISAN9], [27, ADAR_II7], Book1, Shar_Hatorah, 7.3, 7.4],
    [[14, NISAN9], [28, ADAR_II7], Book1, Shar_Hatorah, 7.5, 7.6],
    [[15, NISAN9], [29, ADAR_II7], Book1, Shar_Hatorah, 7.7, 7.8],
    [[16, NISAN9], [1, NISAN9], Book1, Shar_Hatorah, 7.9, void 0],
    [[17, NISAN9], [2, NISAN9], Book1, Shar_Hatorah, "7.10", 7.11],
    [[18, NISAN9], [3, NISAN9], Book1, Shar_Hatorah, 7.12, 7.14],
    [[19, NISAN9], [4, NISAN9], Book1, Shar_Hatorah, 7.15, 7.17],
    [[20, NISAN9], [5, NISAN9], Book1, Shar_Hatorah, 7.18, void 0],
    [[21, NISAN9], [6, NISAN9], Book1, Shar_Hatorah, 7.19, void 0],
    [[22, NISAN9], [7, NISAN9], Book1, Shar_Hatorah, 8.1, 8.3],
    [[23, NISAN9], [8, NISAN9], Book1, Shar_Hatorah, 8.4, void 0],
    [[24, NISAN9], [9, NISAN9], Book1, Shar_Hatorah, 8.5, 8.6],
    [[25, NISAN9], [10, NISAN9], Book1, Shar_Hatorah, 8.7, void 0],
    [[26, NISAN9], [11, NISAN9], Book1, Shar_Hatorah, 8.8, void 0],
    [[27, NISAN9], [12, NISAN9], Book1, Shar_Hatorah, 8.9, "8.10"],
    [[28, NISAN9], [13, NISAN9], Book1, Shar_Hatorah, 9.1, 9.5],
    [[29, NISAN9], [14, NISAN9], Book1, Shar_Hatorah, 9.6, 9.7],
    [[30, NISAN9], [15, NISAN9], Book1, Shar_Hatorah, 9.8, 9.11],
    [[1, IYYAR6], [16, NISAN9], Book1, Shar_Hatorah, 9.12, void 0],
    [[2, IYYAR6], [17, NISAN9], Book1, Shar_Hatorah, 9.13, 9.14],
    [[3, IYYAR6], [18, NISAN9], Book1, Shar_Hatorah, 9.15, 9.17],
    [[4, IYYAR6], [19, NISAN9], Book1, Shar_Hatorah, 10.1, 10.4],
    [[5, IYYAR6], [20, NISAN9], Book1, Shar_Hatorah, 10.5, 10.7],
    [[6, IYYAR6], [21, NISAN9], Book1, Shar_Hatorah, 10.8, 10.9],
    [[7, IYYAR6], [22, NISAN9], Book1, Shar_Hatorah, "10.10", 10.11],
    [[8, IYYAR6], [23, NISAN9], Book1, Epilogue, 1.1, 1.4],
    [[9, IYYAR6], [24, NISAN9], Book1, Epilogue, 1.5, void 0],
    [[10, IYYAR6], [25, NISAN9], Book1, Epilogue, 2.1, 2.4],
    [[11, IYYAR6], [26, NISAN9], Book1, Epilogue, 2.5, void 0],
    [[12, IYYAR6], [27, NISAN9], Book1, Epilogue, 3.1, 3.2],
    [[13, IYYAR6], [28, NISAN9], Book1, Epilogue, 3.3, 3.4],
    [[14, IYYAR6], [29, NISAN9], Book1, Epilogue, 3.5, void 0],
    [[15, IYYAR6], [30, NISAN9], Book1, Epilogue, 3.6, void 0],
    [[16, IYYAR6], [1, IYYAR6], Book1, Epilogue, 4.1, 4.3],
    [[17, IYYAR6], [2, IYYAR6], Book1, Epilogue, 4.4, 4.5],
    [[18, IYYAR6], [3, IYYAR6], Book1, Epilogue, 4.6, 4.8],
    [[19, IYYAR6], [4, IYYAR6], Book1, Epilogue, 5.1, 5.3],
    [[20, IYYAR6], [5, IYYAR6], Book1, Epilogue, 6.1, 6.2],
    [[21, IYYAR6], [6, IYYAR6], Book1, Epilogue, 6.3, 6.4],
    [[22, IYYAR6], [7, IYYAR6], Book1, Epilogue, 6.5, 6.6],
    [[23, IYYAR6], [8, IYYAR6], Book1, Epilogue, 6.7, 6.9],
    [[24, IYYAR6], [9, IYYAR6], Book1, Epilogue, "6.10", 6.11],
    [[25, IYYAR6], [10, IYYAR6], Book1, Epilogue, 7.1, 7.5],
    [[26, IYYAR6], [11, IYYAR6], Book1, Epilogue, 7.6, void 0],
    [[27, IYYAR6], [12, IYYAR6], Book1, Epilogue, 7.7, 7.8],
    [[28, IYYAR6], [13, IYYAR6], Book1, Epilogue, 7.9, void 0],
    [[29, IYYAR6], [14, IYYAR6], Book1, Epilogue, "7.10", void 0],
    [[1, SIVAN6], [15, IYYAR6], Book1, Epilogue, 7.11, void 0],
    [[2, SIVAN6], [16, IYYAR6], Book1, Epilogue, 7.12, 7.13],
    [[3, SIVAN6], [17, IYYAR6], Book2, Chapters, 1.1, 1.2],
    [[4, SIVAN6], [18, IYYAR6], Book2, Chapters, 1.3, 1.5],
    [[5, SIVAN6], [19, IYYAR6], Book2, Chapters, 1.6, 1.7],
    [[6, SIVAN6], [20, IYYAR6], Book2, Chapters, 1.8, void 0],
    [[7, SIVAN6], [21, IYYAR6], Book2, Chapters, 2.1, 2.4],
    [[8, SIVAN6], [22, IYYAR6], Book2, Chapters, 2.5, 2.6],
    [[9, SIVAN6], [23, IYYAR6], Book2, Chapters, 2.7, void 0],
    [[10, SIVAN6], [24, IYYAR6], Book2, Chapters, 2.8, void 0],
    [[10, SIVAN6], [25, IYYAR6], Book2, Chapters, 2.9, void 0],
    [[11, SIVAN6], [26, IYYAR6], Book2, Chapters, "2.10", void 0],
    [[12, SIVAN6], [27, IYYAR6], Book2, Chapters, 2.11, void 0],
    [[13, SIVAN6], [28, IYYAR6], Book2, Chapters, 3.1, 3.2],
    [[14, SIVAN6], [29, IYYAR6], Book2, Chapters, 3.3, 3.4],
    [[15, SIVAN6], [1, SIVAN6], Book2, Chapters, 3.5, 3.6],
    [[16, SIVAN6], [2, SIVAN6], Book2, Chapters, 3.7, void 0],
    [[17, SIVAN6], [3, SIVAN6], Book2, Chapters, 4.1, 4.5],
    [[18, SIVAN6], [4, SIVAN6], Book2, Chapters, 4.6, 4.7],
    [[19, SIVAN6], [5, SIVAN6], Book2, Chapters, 5.1, 5.3],
    [[20, SIVAN6], [6, SIVAN6], Book2, Chapters, 5.4, 5.5],
    [[21, SIVAN6], [7, SIVAN6], Book2, Chapters, 5.6, 5.7],
    [[22, SIVAN6], [8, SIVAN6], Book2, Chapters, 6.1, 6.3],
    [[23, SIVAN6], [9, SIVAN6], Book2, Chapters, 6.4, 6.5],
    [[24, SIVAN6], [10, SIVAN6], Book2, Chapters, 7.1, 7.3],
    [[25, SIVAN6], [11, SIVAN6], Book2, Chapters, 7.4, void 0],
    [[25, SIVAN6], [12, SIVAN6], Book2, Chapters, 7.5, 7.6],
    [[26, SIVAN6], [13, SIVAN6], Book2, Chapters, 7.7, 7.9],
    [[27, SIVAN6], [14, SIVAN6], Book2, Chapters, 8.1, 8.3],
    [[28, SIVAN6], [15, SIVAN6], Book2, Chapters, 8.4, 8.5],
    [[29, SIVAN6], [16, SIVAN6], Book2, Chapters, 8.6, 8.7],
    [[30, SIVAN6], [17, SIVAN6], Book2, Chapters, 8.8, void 0],
    [[1, TAMUZ5], [18, SIVAN6], Book2, Chapters, 9.1, 9.5],
    [[2, TAMUZ5], [19, SIVAN6], Book2, Chapters, 9.6, 9.7],
    [[3, TAMUZ5], [20, SIVAN6], Book2, Chapters, 9.8, "9.10"],
    [[4, TAMUZ5], [21, SIVAN6], Book2, Chapters, 10.1, 10.4],
    [[5, TAMUZ5], [22, SIVAN6], Book2, Chapters, 11.1, 11.3],
    [[5, TAMUZ5], [23, SIVAN6], Book2, Chapters, 11.4, 11.6],
    [[6, TAMUZ5], [24, SIVAN6], Book2, Chapters, 11.7, 11.8],
    [[7, TAMUZ5], [25, SIVAN6], Book2, Chapters, 11.9, "11.10"],
    [[8, TAMUZ5], [26, SIVAN6], Book2, Chapters, 11.11, 11.12],
    [[9, TAMUZ5], [27, SIVAN6], Book2, Chapters, 11.13, void 0],
    [[10, TAMUZ5], [28, SIVAN6], Book2, Chapters, 11.14, 11.17],
    [[11, TAMUZ5], [29, SIVAN6], Book2, Chapters, 11.18, 11.19],
    [[12, TAMUZ5], [30, SIVAN6], Book2, Chapters, "11.20", 11.21],
    [[13, TAMUZ5], [1, TAMUZ5], Book2, Chapters, 11.22, 11.25],
    [[14, TAMUZ5], [2, TAMUZ5], Book2, Chapters, 12.1, 12.3],
    [[15, TAMUZ5], [3, TAMUZ5], Book2, Chapters, 12.4, void 0],
    [[16, TAMUZ5], [4, TAMUZ5], Book2, Chapters, 12.5, void 0],
    [[17, TAMUZ5], [5, TAMUZ5], Book2, Chapters, 12.6, void 0],
    [[18, TAMUZ5], [6, TAMUZ5], Book2, Chapters, 12.7, void 0],
    [[18, TAMUZ5], [7, TAMUZ5], Book2, Chapters, 12.8, void 0],
    [[19, TAMUZ5], [8, TAMUZ5], Book2, Chapters, 12.9, "12.10"],
    [[19, TAMUZ5], [9, TAMUZ5], Book2, Chapters, 12.11, void 0],
    [[20, TAMUZ5], [10, TAMUZ5], Book2, Chapters, 13.1, 13.4],
    [[21, TAMUZ5], [11, TAMUZ5], Book2, Chapters, 13.5, 13.7],
    [[22, TAMUZ5], [12, TAMUZ5], Book2, Chapters, 13.8, 13.13],
    [[23, TAMUZ5], [13, TAMUZ5], Book2, Chapters, 14.1, 14.4],
    [[24, TAMUZ5], [14, TAMUZ5], Book2, Chapters, 14.5, 14.7],
    [[25, TAMUZ5], [15, TAMUZ5], Book2, Chapters, 15.1, 15.3],
    [[26, TAMUZ5], [16, TAMUZ5], Book2, Chapters, 15.4, 15.6],
    [[27, TAMUZ5], [17, TAMUZ5], Book2, Chapters, 15.7, 15.8],
    [[28, TAMUZ5], [18, TAMUZ5], Book2, Chapters, 16.1, 16.4],
    [[29, TAMUZ5], [19, TAMUZ5], Book2, Chapters, 16.5, void 0],
    [[29, TAMUZ5], [20, TAMUZ5], Book2, Chapters, 16.6, "16.10"],
    [[1, AV6], [21, TAMUZ5], Book2, Chapters, 16.11, 16.12],
    [[2, AV6], [22, TAMUZ5], Book2, Chapters, 16.13, void 0],
    [[3, AV6], [23, TAMUZ5], Book2, Chapters, 16.14, void 0],
    [[3, AV6], [24, TAMUZ5], Book2, Chapters, 16.15, void 0],
    [[4, AV6], [25, TAMUZ5], Book2, Chapters, 17.1, 17.2],
    [[5, AV6], [26, TAMUZ5], Book2, Chapters, 17.3, void 0],
    [[6, AV6], [27, TAMUZ5], Book2, Chapters, 17.4, void 0],
    [[6, AV6], [28, TAMUZ5], Book2, Chapters, 17.5, void 0],
    [[7, AV6], [29, TAMUZ5], Book2, Chapters, 18.1, 18.7],
    [[8, AV6], [1, AV6], Book2, Chapters, 19.1, 19.2],
    [[9, AV6], [2, AV6], Book2, Chapters, 19.3, 19.4],
    [[10, AV6], [3, AV6], Book2, Chapters, 19.5, 19.6],
    [[11, AV6], [4, AV6], Book2, Chapters, 19.7, 19.8],
    [[12, AV6], [5, AV6], Book2, Chapters, 19.9, "19.10"],
    [[13, AV6], [6, AV6], Book2, Chapters, 19.11, 19.12],
    // this footnote is not a separate rule like some of them are. It may be easier if Sefaria adds it as its own rule
    [[14, AV6], [7, AV6], Book2, Chapters, "19.Footnote_in_11", void 0],
    [[15, AV6], [8, AV6], Book2, Chapters, 19.12, 19.14],
    [[15, AV6], [9, AV6], Book2, Chapters, 19.15, void 0],
    [[16, AV6], [10, AV6], Book2, Chapters, 20.1, 20.4],
    [[17, AV6], [11, AV6], Book2, Chapters, 20.5, 20.6],
    [[18, AV6], [12, AV6], Book2, Chapters, 21.1, 21.4],
    [[19, AV6], [13, AV6], Book2, Chapters, 21.5, "21.10"],
    [[20, AV6], [14, AV6], Book2, Chapters, 21.11, 21.13],
    [[21, AV6], [15, AV6], Book2, Chapters, 21.14, void 0],
    [[22, AV6], [16, AV6], Book2, Chapters, 21.15, void 0],
    [[23, AV6], [17, AV6], Book2, Chapters, 22.1, 22.3],
    [[24, AV6], [18, AV6], Book2, Chapters, 22.4, void 0],
    [[25, AV6], [19, AV6], Book2, Chapters, 22.5, 22.6],
    [[26, AV6], [20, AV6], Book2, Chapters, 23.1, 23.2],
    [[27, AV6], [21, AV6], Book2, Chapters, 23.3, void 0],
    [[27, AV6], [22, AV6], Book2, Chapters, 23.4, 23.5],
    [[28, AV6], [23, AV6], Book2, Chapters, 24.1, 24.3],
    [[29, AV6], [24, AV6], Book2, Chapters, 25.1, 25.3],
    [[30, AV6], [25, AV6], Book2, Chapters, 26.1, 26.4],
    [[1, ELUL5], [26, AV6], Book2, Chapters, 26.5, void 0],
    [[2, ELUL5], [27, AV6], Book2, Chapters, 26.6, 26.11],
    [[3, ELUL5], [28, AV6], Book2, Chapters, 27.1, 27.2],
    [[4, ELUL5], [29, AV6], Book2, Chapters, 27.3, void 0],
    [[4, ELUL5], [30, AV6], Book2, Chapters, 27.4, void 0],
    [[5, ELUL5], [1, ELUL5], Book2, Chapters, 27.5, void 0],
    [[6, ELUL5], [2, ELUL5], Book2, Chapters, 27.6, 27.7],
    [[7, ELUL5], [3, ELUL5], Book2, Chapters, 28.1, 28.2],
    [[8, ELUL5], [4, ELUL5], Book2, Chapters, 28.3, void 0],
    [[9, ELUL5], [5, ELUL5], Book2, Chapters, 29.1, 29.8],
    [[10, ELUL5], [6, ELUL5], Book2, Chapters, 29.9, 29.13],
    [[11, ELUL5], [7, ELUL5], Book2, Chapters, 29.14, 29.16],
    [[12, ELUL5], [8, ELUL5], Book2, Chapters, 29.17, void 0],
    [[13, ELUL5], [9, ELUL5], Book2, Chapters, 29.18, "29.20"],
    [[14, ELUL5], [10, ELUL5], Book2, Chapters, 30.1, 30.5],
    [[15, ELUL5], [11, ELUL5], Book2, Chapters, 30.6, 30.9],
    [[16, ELUL5], [12, ELUL5], Book2, Chapters, "30.10", 30.12],
    [[17, ELUL5], [13, ELUL5], Book2, Chapters, 30.13, 30.14],
    [[18, ELUL5], [14, ELUL5], Book2, Chapters, 30.15, 30.16],
    [[19, ELUL5], [15, ELUL5], Book2, Chapters, 30.17, void 0],
    [[19, ELUL5], [16, ELUL5], Book2, Chapters, 30.18, "30.20"],
    [[20, ELUL5], [17, ELUL5], Book2, Epilogue, 1.1, 1.2],
    [[21, ELUL5], [18, ELUL5], Book2, Epilogue, 1.3, void 0],
    [[22, ELUL5], [19, ELUL5], Book2, Epilogue, 1.4, 1.6],
    [[23, ELUL5], [20, ELUL5], Book2, Epilogue, 1.7, void 0],
    [[23, ELUL5], [21, ELUL5], Book2, Epilogue, 1.8, void 0],
    [[24, ELUL5], [22, ELUL5], Book2, Epilogue, 1.9, 1.12],
    [[25, ELUL5], [23, ELUL5], Book2, Epilogue, 1.13, 1.16],
    [[26, ELUL5], [24, ELUL5], Book2, Epilogue, 1.17, void 0],
    [[26, ELUL5], [25, ELUL5], Book2, Epilogue, 1.18, void 0],
    [[26, ELUL5], [26, ELUL5], Book2, Epilogue, 1.19, void 0],
    [[27, ELUL5], [27, ELUL5], Book2, Epilogue, 2.1, 2.2],
    [[28, ELUL5], [28, ELUL5], Book2, Epilogue, 3.1, 3.4],
    // 3 and on was written as an additive for previous discussions in Sefer Chofetz Chaim and Shmiras Halashon
    [[29, ELUL5], [29, ELUL5], Book2, Epilogue, 4.1, 4.2]
  ];
  function shemiratHaLashon(hdate) {
    if (!HDate.isHDate(hdate)) {
      throw new TypeError(`Invalid date: ${hdate}`);
    }
    const cday = hdate.abs();
    if (cday < shemiratHaLashonStart) {
      throw new RangeError(`Date ${hdate} too early; Sefer Shemirat HaLashon cycle began on ${startDate7}`);
    }
    const day = hdate.getDate();
    const month = hdate.getMonth();
    const isLeapYear2 = hdate.isLeapYear();
    const result = lookupReading2(day, month, isLeapYear2);
    const year = hdate.getFullYear();
    if (day === 29 && (month === KISLEV5 && shortKislev(year) || month === CHESHVAN7 && !longCheshvan(year))) {
      const extra = lookupReading2(30, month, isLeapYear2);
      result.e = extra.e;
    }
    return result;
  }
  function lookupReading2(day, month, isLeapYear2) {
    let bk = 0;
    let k = "";
    let b = 0;
    let e = 0;
    for (const reading of schedule2) {
      const dates = reading[isLeapYear2 ? 1 : 0];
      const dd = dates[0];
      const mm = dates[1];
      if (dd === day && mm === month) {
        if (!k) {
          bk = reading[2];
          k = reading[3];
          b = reading[4];
        }
        e = reading[5] || reading[4];
      }
    }
    return { bk, k, b, e };
  }

  // node_modules/@hebcal/learning/dist/esm/ShemiratHaLashonEvent.js
  var ShemiratHaLashonEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      const book = reading.bk === 1 ? "Book I" : "Book II";
      const section = reading.k === Chapters ? "" : `, ${reading.k}`;
      const desc = book + section + formatReadingPages(reading);
      super(date, desc);
      __publicField(this, "reading");
      this.reading = reading;
      this.memo = this.render("memo");
    }
    get category() {
      return "Shemirat HaLashon";
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const prefix = this.renderPrefix(locale);
      return prefix + formatReadingPages(this.reading);
    }
    /**
     * @private
     * @param locale
     */
    renderPrefix(locale) {
      const reading = this.reading;
      const book = reading.bk === 1 ? "Book I" : "Book II";
      const section0 = reading.k.replaceAll(" ", "_");
      const section = locale === "memo" ? englishNames2[section0] : reading.k === Chapters ? null : Locale.gettext(reading.k, locale);
      return section ? `${book}, ${section}` : book;
    }
    /**
     * Returns a link to sefaria.org
     *  e.g. https://www.sefaria.org/Shemirat_HaLashon%2C_Book_I%2C_The_Gate_of_Torah.4.2?lang=b
     */
    url() {
      return sefariaUrl("Shemirat HaLashon, " + this.renderPrefix("memo"), this.reading.b);
    }
    getCategories() {
      return ["shemiratHaLashon"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/shemiratHaLashon.js
  wrapSchedule("shemiratHaLashon", shemiratHaLashonStart, (hd) => new ShemiratHaLashonEvent(hd, shemiratHaLashon(hd)));

  // node_modules/@hebcal/learning/dist/esm/masoretic.json.js
  var masoretic_json_default = {
    "split": {
      "Joshua": {
        "4.1": "6:27-7:26",
        "4.2": "8:1-32"
      },
      "Jeremiah": {
        "9.1": "17:7-25",
        "9.2": "17:26-18:18"
      },
      "Song of Songs": {
        "1.1": "1:1-5:1",
        "1.2": "5:2-8:14"
      },
      "Ruth": {
        "1.1": "1:1-2:11",
        "1.2": "2:12-4:22"
      }
    },
    "regular": {
      "Joshua": [
        "1:1-3:6",
        "3:7-4:23",
        "4:24-6:26",
        "6:27-8:32",
        "8:33-10:7",
        "10:8-41",
        "10:42-12:24",
        "13:1-14:14",
        "14:15-17:3",
        "17:4-18:27",
        "18:28-19:50",
        "19:51-21:40",
        "21:41-22:33",
        "22:34-24:33"
      ],
      "Judges": [
        "1:1-2:6",
        "2:7-3:30",
        "3:31-5:30",
        "5:31-6:39",
        "6:40-8:2",
        "8:3-9:6",
        "9:7-57",
        "10:1-11:31",
        "11:32-13:23",
        "13:24-16:2",
        "16:3-18:5",
        "18:6-19:19",
        "19:20-20:26",
        "20:27-21:25"
      ],
      "Samuel": [
        "I Samuel 1:1-2:9",
        "I Samuel 2:10-3:19",
        "I Samuel 3:20-6:13",
        "I Samuel 6:14-9:1",
        "I Samuel 9:2-10:23",
        "I Samuel 10:24-12:21",
        "I Samuel 12:22-14:22",
        "I Samuel 14:23-15:16",
        "I Samuel 15:17-16:17",
        "I Samuel 16:18-17:36",
        "I Samuel 17:37-18:13",
        "I Samuel 18:14-20:3",
        "I Samuel 20:4-41",
        "I Samuel 20:42-23:3",
        "I Samuel 23:4-24:19",
        "I Samuel 24:20-25:32",
        "I Samuel 25:33-26:24",
        "I Samuel 26:25-28:23",
        "I Samuel 28:24-30:24",
        "I Samuel 30:25-II Samuel 2:6",
        "II Samuel 2:7-3:20",
        "II Samuel 3:21-5:9",
        "II Samuel 5:10-7:15",
        "II Samuel 7:16-10:11",
        "II Samuel 10:12-12:12",
        "II Samuel 12:13-13:24",
        "II Samuel 13:25-14:32",
        "II Samuel 14:33-15:36",
        "II Samuel 15:37-17:19",
        "II Samuel 17:20-18:26",
        "II Samuel 18:27-19:39",
        "II Samuel 19:40-21:6",
        "II Samuel 21:7-22:50",
        "II Samuel 22:51-24:25"
      ],
      "Song of Songs": ["1:1-8:14"],
      "Ruth": ["1:1-4:22"],
      "Kings": [
        "I Kings 1:1-47",
        "I Kings 1:48-2:44",
        "I Kings 2:45-4:19",
        "I Kings 4:20-6:12",
        "I Kings 6:13-7:20",
        "I Kings 7:21-8:10",
        "I Kings 8:11-57",
        "I Kings 8:58-10:8",
        "I Kings 10:9-11:27",
        "I Kings 11:28-12:23",
        "I Kings 12:24-13:30",
        "I Kings 13:31-15:7",
        "I Kings 15:8-16:14",
        "I Kings 16:15-17:23",
        "I Kings 17:24-18:38",
        "I Kings 18:39-20:12",
        "I Kings 20:13-21:16",
        "I Kings 21:17-22:42",
        "I Kings 22:43-II Kings 2:14",
        "II Kings 2:15-4:25",
        "II Kings 4:26-6:22",
        "II Kings 6:23-7:15",
        "II Kings 7:16-9:12",
        "II Kings 9:13-10:14",
        "II Kings 10:15-12:2",
        "II Kings 12:3-13:22",
        "II Kings 13:23-15:6",
        "II Kings 15:7-16:19",
        "II Kings 16:20-18:5",
        "II Kings 18:6-19:18",
        "II Kings 19:19-20:7",
        "II Kings 20:8-22:1",
        "II Kings 22:2-23:24",
        "II Kings 23:25-24:17",
        "II Kings 24:18-25:30"
      ],
      "Isaiah": [
        "1:1-4:2",
        "4:3-6:2",
        "6:3-9:5",
        "9:6-11:1",
        "11:2-14:1",
        "14:2-16:4",
        "16:5-19:24",
        "19:25-22:22",
        "22:23-24:22",
        "24:23-27:12",
        "27:13-29:22",
        "29:23-32:17",
        "32:18-35:9",
        "35:10-37:19",
        "37:20-39:8",
        "40:1-41:26",
        "41:27-44:5",
        "44:6-45:16",
        "45:17-48:1",
        "48:2-49:25",
        "49:26-52:6",
        "52:7-55:12",
        "55:13-58:13",
        "58:14-61:8",
        "61:9-65:8",
        "65:9-66:24"
      ],
      "Jeremiah": [
        "1:1-3:3",
        "3:4-4:31",
        "5:1-6:1",
        "6:2-7:22",
        "7:23-9:22",
        "9:23-12:14",
        "12:15-14:21",
        "14:22-17:6",
        "17:7-18:18",
        "18:19-20:12",
        "20:13-23:5",
        "23:6-24:6",
        "24:7-25:38",
        "26:1-27:4",
        "27:5-29:6",
        "29:7-30:8",
        "30:9-31:31",
        "31:32-32:21",
        "32:22-33:15",
        "33:16-35:9",
        "35:10-36:25",
        "36:26-38:7",
        "38:8-39:17",
        "39:18-42:11",
        "42:12-44:19",
        "44:20-46:26",
        "46:27-49:1",
        "49:2-50:4",
        "50:5-51:9",
        "51:10-58",
        "51:59-52:34"
      ],
      "Ezekiel": [
        "1:1-3:11",
        "3:12-5:17",
        "6:1-7:27",
        "8:1-9:11",
        "10:1-11:19",
        "11:20-13:23",
        "14:1-16:13",
        "16:14-59",
        "16:60-18:8",
        "18:9-19:14",
        "20:1-40",
        "20:41-22:15",
        "22:16-23:26",
        "23:27-24:23",
        "24:24-26:19",
        "26:20-28:12",
        "28:13-29:20",
        "29:21-31:18",
        "32:1-33:15",
        "33:16-34:25",
        "34:26-36:24",
        "36:25-37:27",
        "37:28-39:21",
        "39:22-40:44",
        "40:45-42:12",
        "42:13-43:26",
        "43:27-45:14",
        "45:15-47:11",
        "47:12-48:35"
      ],
      "Minor Prophets": [
        "Hosea 1:1-6:1",
        "Hosea 6:2-10:11",
        "Hosea 10:12-14:5",
        "Hosea 14:6-Joel 2:26",
        "Joel 2:27-Amos 2:9",
        "Amos 2:10-5:13",
        "Amos 5:14-7:14",
        "Amos 7:15-Obadiah 1:20",
        "Obadiah 1:21-Jonah 4:11",
        "Micah 1:1-4:4",
        "Micah 4:5-7:19",
        "Micah 7:20-Nahum 3:19",
        "Habakkuk 1:1-3:19",
        "Zephaniah 1:1-3:19",
        "Zephaniah 3:20-Haggai 2:22",
        "Haggai 2:23-Zechariah 4:1",
        "Zechariah 4:2-6:13",
        "Zechariah 6:14-8:22",
        "Zechariah 8:23-11:17",
        "Zechariah 12:1-14:20",
        "Zechariah 14:21-Malachi 3:24"
      ],
      "Psalms": [
        "1:1-11:6",
        "11:7-20:9",
        "20:10-29:10",
        "29:11-35:27",
        "35:28-41:13",
        "41:14-49:18",
        "49:19-57:11",
        "57:12-67:7",
        "67:8-72:19",
        "72:20-78:37",
        "78:38-84:12",
        "84:13-90:16",
        "90:17-100:5",
        "101:1-105:44",
        "105:45-111:9",
        "111:10-119:71",
        "119:72-128:5",
        "128:6-140:13",
        "140:14-150:6"
      ],
      "Proverbs": [
        "1:1-5:17",
        "5:18-9:10",
        "9:11-14:3",
        "14:4-18:9",
        "18:10-22:20",
        "22:21-25:12",
        "25:13-28:15",
        "28:16-31:31"
      ],
      "Job": [
        "1:1-5:26",
        "5:27-11:18",
        "11:19-17:8",
        "17:9-22:29",
        "22:30-29:13",
        "29:14-33:32",
        "33:33-38:34",
        "38:35-42:17"
      ],
      "Lamentations": ["1:1-5:22"],
      "Ecclesiastes": [
        "1:1-3:12",
        "3:13-6:12",
        "7:1-9:6",
        "9:7-12:14"
      ],
      "Esther": [
        "1:1-2:4",
        "2:5-3:7",
        "3:8-6:10",
        "6:11-8:15",
        "8:16-10:3"
      ],
      "Daniel": [
        "1:1-2:34",
        "2:35-3:29",
        "3:30-5:11",
        "5:12-6:10",
        "6:11-9:3",
        "9:4-10:20",
        "10:21-12:13"
      ],
      "Ezra and Nehemiah": [
        "Ezra 1:1-3:12",
        "Ezra 3:13-6:17",
        "Ezra 6:18-8:34",
        "Ezra 8:35-Nehemiah 1:10",
        "Nehemiah 1:11-3:37",
        "Nehemiah 3:38-6:14",
        "Nehemiah 6:15-8:9",
        "Nehemiah 8:10-9:37",
        "Nehemiah 10:1-12:26",
        "Nehemiah 12:27-13:31"
      ],
      "Chronicles": [
        "I Chronicles 1:1-4:9",
        "I Chronicles 4:10-6:33",
        "I Chronicles 6:34-8:39",
        "I Chronicles 8:40-11:8",
        "I Chronicles 11:9-12:40",
        "I Chronicles 12:41-16:35",
        "I Chronicles 16:36-19:12",
        "I Chronicles 19:13-22:18",
        "I Chronicles 22:19-26:4",
        "I Chronicles 26:5-28:9",
        "I Chronicles 28:10-II Chronicles 2:2",
        "II Chronicles 2:3-5:13",
        "II Chronicles 5:14-7:10",
        "II Chronicles 7:11-9:23",
        "II Chronicles 9:24-12:11",
        "II Chronicles 12:12-15:14",
        "II Chronicles 15:15-18:17",
        "II Chronicles 18:18-20:29",
        "II Chronicles 20:30-23:10",
        "II Chronicles 23:11-26:1",
        "II Chronicles 26:2-29:10",
        "II Chronicles 29:11-31:9",
        "II Chronicles 31:10-34:1",
        "II Chronicles 34:2-35:5",
        "II Chronicles 35:6-36:23"
      ]
    }
  };

  // node_modules/@hebcal/learning/dist/esm/tanakhYomiBase.js
  var { TISHREI: TISHREI7, ADAR_I: ADAR_I7, ADAR_II: ADAR_II8, NISAN: NISAN10, IYYAR: IYYAR7, SIVAN: SIVAN7, AV: AV7 } = months;
  var masoretic = masoretic_json_default;
  var startDate8 = new Date(1948, 9, 26);
  var tanakhYomiStart = greg2abs(startDate8);
  var JOSHUA = "Joshua";
  var JEREMIAH = "Jeremiah";
  var RUTH = "Ruth";
  var SHIR_HASHIRIM = "Song of Songs";
  var books = [
    [JOSHUA, 14],
    ["Judges", 14],
    ["Samuel", 34],
    ["Kings", 35],
    ["Isaiah", 26],
    [JEREMIAH, 31],
    ["Ezekiel", 29],
    ["Minor Prophets", 21],
    // תרי עשר
    ["Psalms", 19],
    ["Proverbs", 8],
    ["Job", 8],
    [SHIR_HASHIRIM, 1],
    [RUTH, 1],
    // רות ס' א1, רות ס' א2
    ["Lamentations", 1],
    ["Ecclesiastes", 4],
    ["Esther", 5],
    ["Daniel", 7],
    ["Ezra and Nehemiah", 10],
    ["Chronicles", 25],
    ["Chronicles", 25]
  ].map(([name, blatt]) => ({ name, blatt }));
  function tanakhYomi(date) {
    const hd = HDate.isHDate(date) ? date : new HDate(date);
    if (skipDay(hd)) {
      return null;
    }
    const cday = hd.abs();
    checkTooEarly(cday, tanakhYomiStart, "Tanakh Yomi");
    const hyear = hd.getFullYear();
    const rh = hebrew2abs(hyear, TISHREI7, 1);
    const startAbs = rh + 22;
    if (cday < startAbs) {
      return endOfPreviousCycle(hd, rh);
    }
    let total = countReadingDays(startAbs, cday);
    const readings2 = makeReadingTable(hyear);
    for (const { name, blatt } of readings2.table) {
      if (total < blatt) {
        return new TanakhYomi(name, sederFor(readings2, name, total + 1));
      }
      total -= blatt;
    }
    throw new Error(`Interal error with ${hd.toString()}`);
  }
  function endOfPreviousCycle(hd, rh) {
    const rhDow = rh % 7;
    let blatt = 12;
    if (rhDow === 4) {
      blatt = 11;
    } else if (rhDow === 6) {
      blatt = 10;
    }
    blatt += countReadingDays(rh + 2, hd.abs());
    if (blatt === 26) {
      throw new Error(`${hd.toString()} Chronicles ${blatt}`);
    }
    return new TanakhYomi("Chronicles", blatt);
  }
  function sederFor(readings2, name, day) {
    if (readings2.longShirHaShirim && name === SHIR_HASHIRIM || readings2.longRuth && name === RUTH) {
      return "1." + day;
    }
    if (readings2.longJoshua && name === JOSHUA) {
      return splitSeder(day, 4);
    }
    if (readings2.longJeremiah && name === JEREMIAH) {
      return splitSeder(day, 9);
    }
    return day;
  }
  function splitSeder(day, splitAt) {
    if (day < splitAt) {
      return day;
    } else if (day === splitAt) {
      return `${splitAt}.1`;
    } else if (day === splitAt + 1) {
      return `${splitAt}.2`;
    }
    return day - 1;
  }
  function skipDay(hd) {
    const dow = hd.getDay();
    if (dow === 6) {
      return true;
    }
    const mm = hd.getMonth();
    const dd = hd.getDate();
    switch (mm) {
      case TISHREI7:
        return dd === 1 || dd === 2 || dd === 10 || dd === 15 || dd === 22;
      case NISAN10:
        return dd === 15 || dd === 21;
      case IYYAR7:
        return dd === yomHaAtzmautDay(hd.getFullYear());
      case SIVAN7:
        return dd === 6;
      case AV7:
        return dd === 9 || dd === 10 && dow === 0;
      case ADAR_I7:
        return dd === 14 && !isLeapYear(hd.getFullYear());
      case ADAR_II8:
        return dd === 14;
      default:
        return false;
    }
  }
  function yomHaAtzmautDay(year) {
    const pdow = hebrew2abs(year, NISAN10, 15) % 7;
    if (pdow === 0) {
      return 3;
    } else if (pdow === 6) {
      return 4;
    } else if (year >= 5764 && pdow === 2) {
      return 6;
    }
    return 5;
  }
  var MAX_CACHED_YEARS = 64;
  var yearCache2 = new QuickLRU({ maxSize: MAX_CACHED_YEARS });
  function getYearReadingDays(year) {
    const cached = yearCache2.get(year);
    if (cached) {
      return cached;
    }
    const rh = hebrew2abs(year, TISHREI7, 1);
    const len = hebrew2abs(year + 1, TISHREI7, 1) - rh;
    const prefix = new Int32Array(len + 1);
    let count = 0;
    for (let i = 0; i < len; i++) {
      prefix[i] = count;
      if (!skipDay(new HDate(rh + i))) {
        count++;
      }
    }
    prefix[len] = count;
    const info = { rh, len, prefix };
    yearCache2.set(year, info);
    return info;
  }
  function countReadingDays(startAbs, endAbs) {
    let count = 0;
    let abs = startAbs;
    while (abs < endAbs) {
      const info = getYearReadingDays(new HDate(abs).getFullYear());
      const stop = Math.min(endAbs, info.rh + info.len);
      count += info.prefix[stop - info.rh] - info.prefix[abs - info.rh];
      abs = stop;
    }
    return count;
  }
  function calculateNumDaysToRead(year) {
    const startAbs = hebrew2abs(year, TISHREI7, 23);
    const endAbs = hebrew2abs(year + 1, TISHREI7, 22);
    return countReadingDays(startAbs, endAbs + 1);
  }
  var readingTableCache = new QuickLRU({ maxSize: MAX_CACHED_YEARS });
  function makeReadingTable(year) {
    const cached = readingTableCache.get(year);
    if (cached) {
      return cached;
    }
    const result = buildReadingTable(year);
    readingTableCache.set(year, result);
    return result;
  }
  function buildReadingTable(year) {
    const numDays3 = calculateNumDaysToRead(year);
    const count = isLeapYear(year) ? numDays3 - 25 : numDays3;
    const extra = count - 293;
    const table = books.slice();
    const result = {
      numDays: numDays3,
      table,
      longRuth: false,
      longShirHaShirim: false,
      longJeremiah: false,
      longJoshua: false
    };
    switch (extra) {
      case 0:
        return result;
      case 4:
        table[0] = { name: JOSHUA, blatt: 15 };
        result.longJoshua = true;
      /* FALLTHROUGH */
      case 3:
        table[5] = { name: JEREMIAH, blatt: 32 };
        result.longJeremiah = true;
      /* FALLTHROUGH */
      case 2:
        table[11] = { name: SHIR_HASHIRIM, blatt: 2 };
        result.longShirHaShirim = true;
      /* FALLTHROUGH */
      case 1:
        table[12] = { name: RUTH, blatt: 2 };
        result.longRuth = true;
        break;
      default:
        throw new Error(`${year} => ${numDays3} ${count} ${extra}`);
    }
    return result;
  }
  function masoreticVerses(name, blatt) {
    if (typeof blatt === "number") {
      return masoretic.regular[name][blatt - 1];
    }
    return masoretic.split[name][blatt];
  }
  var TanakhYomi = class extends DafPage {
    /**
     * Builds a TanakhYomi for the given book and seder number.
     * Throws if `(name, blatt)` is not a valid seder in the Masoretic
     * table — call {@link tanakhYomi} to compute the right values from
     * a date instead of constructing directly.
     */
    constructor(name, blatt) {
      super(name, blatt);
      __publicField(this, "verses");
      const verses = masoreticVerses(name, blatt);
      if (!verses) {
        throw new Error(`${name} ${blatt}`);
      }
      const ch = verses.codePointAt(0);
      this.verses = ch >= 48 && ch <= 57 ? `${name} ${verses}` : verses;
    }
    /**
     * Formats (with translation) the dafyomi result as a string like "Pesachim 34"
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const name = Locale.gettext(this.name, locale);
      const blatt = this.blatt;
      if (Locale.isHebrewLocale(locale)) {
        const prefix = name + " ס׳ ";
        if (typeof blatt === "string") {
          const major = blatt[0];
          const minor = blatt[2];
          return prefix + gematriyaNN(+major) + minor;
        }
        return prefix + gematriyaNN(blatt);
      }
      return name + " Seder " + blatt;
    }
  };

  // node_modules/@hebcal/learning/dist/esm/TanakhYomiEvent.js
  var RANGE_RE = /^(.+?) (\d+:\d+)(?:-(?:(.+?) )?(\d+(?::\d+)?))?$/;
  function parseVerses(verses) {
    const m = RANGE_RE.exec(verses);
    if (m === null) {
      throw new Error(`Unparseable Tanakh Yomi verses: ${verses}`);
    }
    return { book: m[1], start: m[2], endBook: m[3], end: m[4] };
  }
  var lastVerse = {
    "I Samuel": "31:13",
    "I Kings": "22:54",
    Hosea: "14:10",
    Joel: "4:21",
    Amos: "9:15",
    Obadiah: "1:21",
    Micah: "7:20",
    Zephaniah: "3:20",
    Haggai: "2:23",
    Zechariah: "14:21",
    Ezra: "10:44",
    "I Chronicles": "29:30"
  };
  var TanakhYomiEvent = class extends DafPageEvent {
    get category() {
      return "Tanakh Yomi";
    }
    constructor(date, daf) {
      super(date, daf, flags.DAILY_LEARNING);
      this.memo = daf.verses;
    }
    /**
     * Returns the seder followed by its verse range, e.g.
     * "Joshua Seder 9 (14:15-17:3)" or "Kings Seder 6 (I Kings 7:21-8:10)".
     * The book is named in the range only when it differs from the seder's
     * book, so a printed calendar shows what to read without a lookup.
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return this.daf.render(locale) + " (" + this.renderVerses(locale) + ")";
    }
    /**
     * Same as {@link render}: the verse range is the reading itself, not
     * supplementary detail.
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      const str = this.render(locale);
      return str.replace(" Seder ", " S");
    }
    /**
     * Renders just the verse range, e.g. "14:15-17:3" or
     * "Hosea 14:6-Joel 2:26". Hebrew locales use Hebrew book names and
     * numerals ("יד:טו-יז:ג").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderVerses(locale) {
      const r = parseVerses(this.memo);
      const isHebrew = Locale.isHebrewLocale(locale);
      const num = (s) => isHebrew ? s.split(":").map(gematriyaNN).join(":") : s;
      const book = (s) => Locale.gettext(s, locale) + " ";
      let str = (r.book === this.daf.getName() ? "" : book(r.book)) + num(r.start);
      if (r.end) {
        str += "-" + (r.endBook ? book(r.endBook) : "") + num(r.end);
      }
      return str;
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const r = parseVerses(this.memo);
      let end = r.end;
      if (r.endBook) {
        end = lastVerse[r.book];
      }
      let verses = r.start;
      if (end && end !== r.start) {
        verses += "-" + end;
      }
      return sefariaUrl(r.book, verses.replaceAll(":", "."));
    }
    getCategories() {
      return ["tanakhYomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/tanakhYomi.js
  wrapSchedule("tanakhYomi", tanakhYomiStart, (hd) => {
    const daf = tanakhYomi(hd);
    return daf === null ? null : new TanakhYomiEvent(hd, daf);
  });

  // node_modules/@hebcal/learning/dist/esm/tanyaYomi.json.js
  var tanyaYomi_json_default = {
    "regular": {
      "Tishrei": [
        "IK 19:4",
        "IK 19:11",
        "IK 19:16",
        "IK 20:1",
        "IK 20:5",
        "IK 20:7",
        "IK 20:8",
        "IK 20:13",
        "IK 20:17",
        "IK 20:20",
        "IK 20:25",
        "IK 20:34",
        "IK 21:1",
        "IK 21:5",
        "IK 22:1",
        "IK 22:5",
        "IK 22:10",
        "IK 22:13",
        "IK 22:17",
        "IK 23:1",
        "IK 23:4",
        "IK 23:8",
        "IK 23:10",
        "IK 24:1",
        "IK 25:1",
        "IK 25:6",
        "IK 25:11",
        "IK 25:17",
        "IK 25:23",
        "IK 25:26"
      ],
      "Cheshvan": [
        "IK 25:27",
        "IK 25:30",
        "IK 25:36",
        "IK 26:1",
        "IK 26:11",
        "IK 26:15",
        "IK 26:20",
        "IK 26:22",
        "IK 26:25",
        "IK 26:26",
        "IK 26:30",
        "IK 27:2",
        "IK 27:6",
        "IK 27:8",
        "IK 27:13",
        "IK 27:17",
        "IK 28:1",
        "IK 28:6",
        "IK 29:1",
        "IK 29:9",
        "IK 29:14",
        "IK 29:19",
        "IK 29:22",
        "IK 30:1",
        "IK 31:1",
        "IK 32:1",
        "KA 1:1",
        "KA 2:1",
        "KA 3:1",
        "KA 3:2"
      ],
      "Kislev": [
        "KA 3:4",
        "KA 4:1",
        "KA 4:10",
        "KA 4:14",
        "KA 4:18",
        "KA 4:25",
        "KA 4:28",
        "KA 4:35",
        "KA 4:40",
        "KA 4:44",
        "KA 4:50",
        "KA 4:54",
        "KA 5:1",
        "KA 6:1",
        "KA 6:8",
        "KA 7:1",
        "KA 8:1",
        "KA 9:1",
        "LA, Title Page 1",
        "LA, Compiler's Foreword 1",
        "LA, Compiler's Foreword 9",
        "LA 1:1",
        "LA 1:13",
        "LA 2:1",
        "LA 3:1",
        "LA 3:8",
        "LA 4:1",
        "LA 4:5",
        "LA 4:11",
        "LA 5:1"
      ],
      "Tevet": [
        "LA 5:7",
        "LA 6:1",
        "LA 6:7",
        "LA 7:1",
        "LA 7:6",
        "LA 7:12",
        "LA 8:1",
        "LA 8:5",
        "LA 9:1",
        "LA 9:5",
        "LA 10:1",
        "LA 10:5",
        "LA 11:1",
        "LA 12:1",
        "LA 12:5",
        "LA 12:7",
        "LA 12:10",
        "LA 13:1",
        "LA 13:6",
        "LA 13:11",
        "LA 14:1",
        "LA 14:4",
        "LA 15:1",
        "LA 15:9",
        "LA 16:1",
        "LA 16:7",
        "LA 17:1",
        "LA 17:5",
        "LA 18:1"
      ],
      "Sh'vat": [
        "LA 18:9",
        "LA 19:1",
        "LA 19:7",
        "LA 19:10",
        "LA 20:1",
        "LA 20:5",
        "LA 21:1",
        "LA 21:6",
        "LA 22:1",
        "LA 22:6",
        "LA 23:1",
        "LA 23:8",
        "LA 23:12",
        "LA 24:1",
        "LA 24:8",
        "LA 24:12",
        "LA 25:1",
        "LA 25:6",
        "LA 25:11",
        "LA 26:1",
        "LA 26:5",
        "LA 26:7",
        "LA 27:1",
        "LA 27:6",
        "LA 27:11",
        "LA 28:1",
        "LA 28:5",
        "LA 29:1",
        "LA 29:9",
        "LA 29:15"
      ],
      "Adar": [
        "LA 29:18",
        "LA 29:21",
        "LA 30:1",
        "LA 30:8",
        "LA 31:1",
        "LA 31:9",
        "LA 31:11",
        "LA 31:17",
        "LA 32:1",
        "LA 32:4",
        "LA 33:1",
        "LA 33:6",
        "LA 33:9",
        "LA 34:1",
        "LA 34:6",
        "LA 35:1",
        "LA 35:4",
        "LA 35:5",
        "LA 35:8",
        "LA 35:11",
        "LA 36:1",
        "LA 36:9",
        "LA 37:1",
        "LA 37:9",
        "LA 37:12",
        "LA 37:17",
        "LA 37:19",
        "LA 37:22",
        "LA 37:26"
      ],
      "Nisan": [
        "LA 37:28",
        "LA 38:1",
        "LA 38:4",
        "LA 38:6",
        "LA 38:10",
        "LA 38:14",
        "LA 39:1",
        "LA 39:6",
        "LA 39:10",
        "LA 39:15",
        "LA 39:17",
        "LA 39:19",
        "LA 40:1",
        "LA 40:5",
        "LA 40:7",
        "LA 40:14",
        "LA 41:1",
        "LA 41:5",
        "LA 41:11",
        "LA 41:16",
        "LA 41:20",
        "LA 41:22",
        "LA 41:25",
        "LA 42:1",
        "LA 42:5",
        "LA 42:10",
        "LA 42:14",
        "LA 42:16",
        "LA 43:1",
        "LA 43:6"
      ],
      "Iyyar": [
        "LA 43:9",
        "LA 44:1",
        "LA 44:6",
        "LA 44:9",
        "LA 44:13",
        "LA 44:17",
        "LA 45:1",
        "LA 45:3",
        "LA 46:1",
        "LA 46:4",
        "LA 46:8",
        "LA 46:11",
        "LA 47:1",
        "LA 48:1",
        "LA 48:3",
        "LA 48:7",
        "LA 48:10",
        "LA 49:1",
        "LA 49:6",
        "LA 49:12",
        "LA 50:1",
        "LA 50:6",
        "LA 51:1",
        "LA 51:4",
        "LA 51:5",
        "LA 52:1",
        "LA 52:5",
        "LA 52:7",
        "LA 52:9"
      ],
      "Sivan": [
        "LA 53:1",
        "LA 53:3",
        "LA 53:6",
        "SY, Chinukh Katan 1",
        "SY, Chinukh Katan 10",
        "SY, Chinukh Katan 12",
        "SY 1:1",
        "SY 1:6",
        "SY 2:1",
        "SY 3:1",
        "SY 3:3",
        "SY 4:1",
        "SY 4:4",
        "SY 4:8",
        "SY 5:1",
        "SY 6:1",
        "SY 6:3",
        "SY 6:6",
        "SY 7:1",
        "SY 7:4",
        "SY 7:8",
        "SY 7:10",
        "SY 7:15",
        "SY 7:19",
        "SY 7:22",
        "SY 8:1",
        "SY 8:3",
        "SY 9:1",
        "SY 9:3",
        "SY 9:6"
      ],
      "Tamuz": [
        "SY 10:1",
        "SY 10:4",
        "SY 11:1",
        "SY 11:6",
        "SY 12:1",
        "SY 12:5",
        "IT 1:1",
        "IT 1:7",
        "IT 2:1",
        "IT 3:1",
        "IT 3:4",
        "IT 3:8",
        "IT 4:1",
        "IT 4:4",
        "IT 4:9",
        "IT 4:16",
        "IT 5:1",
        "IT 6:1",
        "IT 6:7",
        "IT 7:1",
        "IT 7:8",
        "IT 7:11",
        "IT 8:1",
        "IT 8:4",
        "IT 9:1",
        "IT 10:1",
        "IT 10:5",
        "IT 11:1",
        "IT 11:6"
      ],
      "Av": [
        "IT 11:12",
        "IT 12:1",
        "IK 1:1",
        "IK 1:6",
        "IK 1:9",
        "IK 2:1",
        "IK 3:1",
        "IK 3:9",
        "IK 4:1",
        "IK 4:5",
        "IK 4:10",
        "IK 4:13",
        "IK 5:1",
        "IK 5:6",
        "IK 5:7",
        "IK 5:10",
        "IK 5:15",
        "IK 5:20",
        "IK 6:1",
        "IK 6:9",
        "IK 7:1",
        "IK 7:6",
        "IK 7:9",
        "IK 7:12",
        "IK 8:1",
        "IK 8:4",
        "IK 8:6",
        "IK 8:8",
        "IK 9:1",
        "IK 9:3"
      ],
      "Elul": [
        "IK 10:1",
        "IK 10:5",
        "IK 10:8",
        "IK 10:9",
        "IK 10:13",
        "IK 11:1",
        "IK 11:4",
        "IK 12:1",
        "IK 12:6",
        "IK 12:13",
        "IK 12:16",
        "IK 13:1",
        "IK 13:6",
        "IK 13:10",
        "IK 14:1",
        "IK 14:8",
        "IK 15:1",
        "IK 15:4",
        "IK 15:9",
        "IK 15:21",
        "IK 15:30",
        "IK 16:1",
        "IK 16:5",
        "IK 17:1",
        "IK 17:7",
        "IK 17:10",
        "IK 18:1",
        "IK 18:5",
        "IK 19:1"
      ]
    },
    "leap": {
      "Tishrei": [
        "IK 20:1",
        "IK 20:5",
        "IK 20:8",
        "IK 20:13",
        "IK 20:17",
        "IK 20:20",
        "IK 20:22",
        "IK 20:25",
        "IK 20:29",
        "IK 20:34",
        "IK 21:1",
        "IK 21:5",
        "IK 22:1",
        "IK 22:5",
        "IK 22:6",
        "IK 22:13",
        "IK 23:1",
        "IK 23:4",
        "IK 23:5",
        "IK 23:8",
        "IK 23:10",
        "IK 23:12",
        "IK 24:1",
        "IK 24:6",
        "IK 25:1",
        "IK 25:5",
        "IK 25:11",
        "IK 25:17",
        "IK 25:23",
        "IK 25:26"
      ],
      "Cheshvan": [
        "IK 25:27",
        "IK 25:30",
        "IK 25:36",
        "IK 26:1",
        "IK 26:4",
        "IK 26:11",
        "IK 26:15",
        "IK 26:20",
        "IK 26:22",
        "IK 26:30",
        "IK 27:2",
        "IK 27:6",
        "IK 27:8",
        "IK 27:13",
        "IK 27:17",
        "IK 28:1",
        "IK 28:6",
        "IK 29:1",
        "IK 29:9",
        "IK 29:14",
        "IK 29:19",
        "IK 29:22",
        "IK 30:1",
        "IK 31:1",
        "IK 32:1",
        "KA 1:1",
        "KA 2:1",
        "KA 3:1",
        "KA 3:4",
        "KA 3:7"
      ],
      "Kislev": [
        "KA 4:1",
        "KA 4:10",
        "KA 4:14",
        "KA 4:18",
        "KA 4:24",
        "KA 4:28",
        "KA 4:35",
        "KA 4:40",
        "KA 4:44",
        "KA 4:46",
        "KA 4:50",
        "KA 4:54",
        "KA 5:1",
        "KA 6:1",
        "KA 6:8",
        "KA 7:1",
        "KA 8:1",
        "KA 9:1",
        "LA, Title Page 1",
        "LA, Approbation 3:1",
        "LA, Compiler's Foreword 1",
        "LA, Compiler's Foreword 9",
        "LA, Compiler's Foreword 13",
        "LA 1:1",
        "LA 1:13",
        "LA 2:1",
        "LA 3:1",
        "LA 3:8",
        "LA 4:1",
        "LA 4:2"
      ],
      "Tevet": [
        "LA 4:5",
        "LA 4:9",
        "LA 4:12",
        "LA 5:1",
        "LA 6:1",
        "LA 6:4",
        "LA 6:8",
        "LA 7:1",
        "LA 7:6",
        "LA 7:12",
        "LA 8:1",
        "LA 9:1",
        "LA 9:5",
        "LA 9:6",
        "LA 10:1",
        "LA 10:3",
        "LA 10:7",
        "LA 11:1",
        "LA 12:1",
        "LA 12:3",
        "LA 12:5",
        "LA 12:7",
        "LA 12:10",
        "LA 13:1",
        "LA 13:5",
        "LA 14:1",
        "LA 14:2",
        "LA 14:4",
        "LA 15:1"
      ],
      "Sh'vat": [
        "LA 15:4",
        "LA 15:9",
        "LA 16:1",
        "LA 17:1",
        "LA 17:4",
        "LA 17:7",
        "LA 18:1",
        "LA 18:4",
        "LA 18:9",
        "LA 19:1",
        "LA 20:1",
        "LA 20:4",
        "LA 20:6",
        "LA 21:1",
        "LA 21:5",
        "LA 21:7",
        "LA 22:1",
        "LA 23:1",
        "LA 23:4",
        "LA 23:5",
        "LA 23:8",
        "LA 23:10",
        "LA 23:13",
        "LA 24:1",
        "LA 25:1",
        "LA 25:4",
        "LA 25:6",
        "LA 25:7",
        "LA 25:10",
        "LA 25:15"
      ],
      "Adar I": [
        "LA 26:1",
        "LA 27:1",
        "LA 27:3",
        "LA 27:4",
        "LA 27:8",
        "LA 27:11",
        "LA 27:12",
        "LA 28:1",
        "LA 29:1",
        "LA 29:5",
        "LA 29:8",
        "LA 29:9",
        "LA 29:12",
        "LA 29:15",
        "LA 29:17",
        "LA 30:1",
        "LA 30:4",
        "LA 30:6",
        "LA 30:8",
        "LA 30:14",
        "LA 30:17",
        "LA 31:1",
        "LA 32:1",
        "LA 32:2",
        "LA 32:3",
        "LA 32:4",
        "LA 32:5",
        "LA 32:6",
        "LA 33:1",
        "LA 34:1"
      ],
      "Adar II": [
        "LA 34:4",
        "LA 34:6",
        "LA 34:8",
        "LA 35:1",
        "LA 35:3",
        "LA 35:4",
        "LA 36:1",
        "LA 36:5",
        "LA 36:6",
        "LA 36:9",
        "LA 36:11",
        "LA 37:1",
        "LA 37:4",
        "LA 37:9",
        "LA 37:10",
        "LA 37:12",
        "LA 37:14",
        "LA 37:15",
        "LA 37:17",
        "LA 37:19",
        "LA 38:1",
        "LA 38:3",
        "LA 38:4",
        "LA 38:6",
        "LA 38:10",
        "LA 38:14",
        "LA 39:1",
        "LA 39:10",
        "LA 39:11"
      ],
      "Nisan": [
        "LA 39:14",
        "LA 39:15",
        "LA 39:17",
        "LA 39:19",
        "LA 40:1",
        "LA 40:9",
        "LA 40:10",
        "LA 40:12",
        "LA 40:14",
        "LA 41:1",
        "LA 41:3",
        "LA 41:5",
        "LA 41:7",
        "LA 41:9",
        "LA 41:11",
        "LA 41:16",
        "LA 41:25",
        "LA 41:27",
        "LA 42:1",
        "LA 42:5",
        "LA 42:6",
        "LA 42:10",
        "LA 42:14",
        "LA 42:16",
        "LA 42:20",
        "LA 43:1",
        "LA 43:9",
        "LA 44:1",
        "LA 44:6",
        "LA 44:9"
      ],
      "Iyyar": [
        "LA 44:13",
        "LA 44:17",
        "LA 45:1",
        "LA 46:1",
        "LA 46:3",
        "LA 46:4",
        "LA 46:5",
        "LA 46:7",
        "LA 46:11",
        "LA 47:1",
        "LA 48:1",
        "LA 48:3",
        "LA 48:4",
        "LA 48:7",
        "LA 48:9",
        "LA 48:11",
        "LA 49:1",
        "LA 49:8",
        "LA 49:10",
        "LA 49:12",
        "LA 49:13",
        "LA 50:1",
        "LA 50:6",
        "LA 51:1",
        "LA 51:5",
        "LA 51:7",
        "LA 51:9",
        "LA 52:1",
        "LA 52:5"
      ],
      "Sivan": [
        "LA 52:6",
        "LA 52:7",
        "LA 53:1",
        "LA 53:3",
        "LA 53:6",
        "SY, Chinukh Katan 1",
        "SY 1:1",
        "SY 2:1",
        "SY 2:4",
        "SY 3:1",
        "SY 3:3",
        "SY 3:4",
        "SY 4:1",
        "SY 4:4",
        "SY 4:8",
        "SY 5:1",
        "SY 6:1",
        "SY 6:3",
        "SY 6:6",
        "SY 7:1",
        "SY 7:4",
        "SY 7:8",
        "SY 7:10",
        "SY 7:15",
        "SY 7:17",
        "SY 7:19",
        "SY 7:20",
        "SY 7:22",
        "SY 7:23",
        "SY 8:1"
      ],
      "Tamuz": [
        "SY 9:1",
        "SY 9:3",
        "SY 9:6",
        "SY 10:1",
        "SY 10:3",
        "SY 10:4",
        "SY 11:1",
        "SY 11:6",
        "SY 12:1",
        "SY 12:5",
        "IT 1:1",
        "IT 1:7",
        "IT 2:1",
        "IT 3:1",
        "IT 3:4",
        "IT 3:8",
        "IT 3:11",
        "IT 4:1",
        "IT 4:4",
        "IT 4:6",
        "IT 4:9",
        "IT 5:1",
        "IT 6:1",
        "IT 6:7",
        "IT 7:1",
        "IT 7:8",
        "IT 7:11",
        "IT 8:1",
        "IT 9:1"
      ],
      "Av": [
        "IT 10:1",
        "IT 10:5",
        "IT 11:1",
        "IT 11:6",
        "IT 11:12",
        "IT 12:1",
        "IK 1:1",
        "IK 1:6",
        "IK 1:9",
        "IK 2:1",
        "IK 3:1",
        "IK 3:9",
        "IK 4:1",
        "IK 4:13",
        "IK 5:1",
        "IK 5:6",
        "IK 5:10",
        "IK 5:13",
        "IK 5:15",
        "IK 5:17",
        "IK 6:1",
        "IK 6:9",
        "IK 7:1",
        "IK 7:6",
        "IK 7:9",
        "IK 7:12",
        "IK 8:1",
        "IK 9:1",
        "IK 9:3",
        "IK 10:1"
      ],
      "Elul": [
        "IK 10:5",
        "IK 10:9",
        "IK 10:13",
        "IK 11:1",
        "IK 12:1",
        "IK 12:3",
        "IK 12:6",
        "IK 12:10",
        "IK 12:13",
        "IK 12:16",
        "IK 13:1",
        "IK 14:1",
        "IK 14:5",
        "IK 15:1",
        "IK 15:4",
        "IK 15:9",
        "IK 15:17",
        "IK 15:21",
        "IK 16:1",
        "IK 16:5",
        "IK 17:1",
        "IK 17:7",
        "IK 18:1",
        "IK 18:5",
        "IK 19:1",
        "IK 19:4",
        "IK 19:11",
        "IK 19:14",
        "IK 19:16"
      ]
    }
  };

  // node_modules/@hebcal/learning/dist/esm/tanyaYomiBase.js
  var PARTS = {
    "Likkutei Amarim": "Part I",
    "Shaar HaYichud VehaEmunah": "Part II",
    "Iggeret HaTeshuvah": "Part III",
    "Iggeret HaKodesh": "Part IV",
    "Kuntres Acharon": "Part V"
  };
  var BOOKS = {
    LA: "Likkutei Amarim",
    SY: "Shaar HaYichud VehaEmunah",
    IT: "Iggeret HaTeshuvah",
    IK: "Iggeret HaKodesh",
    KA: "Kuntres Acharon"
  };
  var tables = tanyaYomi_json_default;
  var CYCLE_START_KISLEV = 19;
  function cycleYear(hd) {
    const mm = hd.getMonth();
    const year = hd.getFullYear();
    if (mm === months.TISHREI || mm === months.CHESHVAN || mm === months.KISLEV && hd.getDate() < CYCLE_START_KISLEV) {
      return year - 1;
    }
    return year;
  }
  function parseRef(ref) {
    const m = /^([^,]+?)(?:, ([^\d]+?))? (\d+)(?::(\d+))?$/.exec(ref);
    if (!m) {
      throw new Error(`Unparseable Tanya ref: ${ref}`);
    }
    const [, abbr, section, n1, n2] = m;
    const book = BOOKS[abbr];
    const reading = n2 === void 0 ? { book, verse: Number(n1) } : { book, chap: Number(n1), verse: Number(n2) };
    if (section) {
      reading.section = section;
    }
    return reading;
  }
  function tanyaYomiSefariaRef(reading) {
    let ref = `Tanya, ${PARTS[reading.book]}; ${reading.book}`;
    if (reading.section) {
      ref += `, ${reading.section}`;
    }
    ref += " ";
    if (reading.chap !== void 0) {
      ref += `${reading.chap}:`;
    }
    return ref + reading.verse;
  }
  function tanyaYomi(date) {
    const hd = new HDate(date);
    const table = isLeapYear(cycleYear(hd)) ? tables.leap : tables.regular;
    const ref = table[hd.getMonthName()]?.[hd.getDate() - 1];
    if (!ref) {
      throw new Error(`No Tanya Yomi reading found for ${hd.toString()}`);
    }
    return parseRef(ref);
  }

  // node_modules/@hebcal/learning/dist/esm/TanyaYomiEvent.js
  function renderReading2(reading, locale) {
    const book = Locale.gettext(reading.book, locale);
    if (reading.section) {
      return book + ", " + Locale.gettext(reading.section, locale);
    }
    const chap = reading.chap;
    const num = Locale.isHebrewLocale(locale) ? gematriyaNN(chap) : String(chap);
    return book + " " + num;
  }
  var TanyaYomiEvent = class extends DailyLearningEvent {
    constructor(date, reading) {
      super(date, tanyaYomiSefariaRef(reading).replace(/^Tanya, Part [IV]+; /, ""));
      __publicField(this, "reading");
      this.reading = reading;
    }
    get category() {
      return "Tanya Yomi";
    }
    /**
     * Returns name of reading
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return Locale.gettext("Tanya", locale) + ": " + this.renderBrief(locale);
    }
    /**
     * Returns a brief (translated) description of this event.
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      return renderReading2(this.reading, locale);
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const ref = tanyaYomiSefariaRef(this.reading).replaceAll(" ", "_").replaceAll(",", "%2C").replaceAll(";", "%3B").replace(/_(\d+):(\d+)$/, ".$1.$2").replace(/_(\d+)$/, ".$1");
      return `https://www.sefaria.org/${ref}?lang=bi`;
    }
    getCategories() {
      return ["tanyaYomi"];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/tanyaYomi.js
  wrapSchedule("tanyaYomi", void 0, (hd) => new TanyaYomiEvent(hd, tanyaYomi(hd)));

  // node_modules/@hebcal/learning/dist/esm/yerushalmiBase.js
  var vilnaStartDate = new Date(1980, 1, 2);
  var vilna = {
    ed: "vilna",
    startDate: vilnaStartDate,
    startAbs: greg2abs(vilnaStartDate),
    skipYK9Av: true,
    shas: [
      ["Berakhot", 68],
      ["Peah", 37],
      ["Demai", 34],
      ["Kilayim", 44],
      ["Sheviit", 31],
      ["Terumot", 59],
      ["Maasrot", 26],
      ["Maaser Sheni", 33],
      ["Challah", 28],
      ["Orlah", 20],
      ["Bikkurim", 13],
      ["Shabbat", 92],
      ["Eruvin", 65],
      ["Pesachim", 71],
      ["Beitzah", 22],
      ["Rosh Hashanah", 22],
      ["Yoma", 42],
      ["Sukkah", 26],
      ["Taanit", 26],
      ["Shekalim", 33],
      ["Megillah", 34],
      ["Chagigah", 22],
      ["Moed Katan", 19],
      ["Yevamot", 85],
      ["Ketubot", 72],
      ["Sotah", 47],
      ["Nedarim", 40],
      ["Nazir", 47],
      ["Gittin", 54],
      ["Kiddushin", 48],
      ["Bava Kamma", 44],
      ["Bava Metzia", 37],
      ["Bava Batra", 34],
      ["Shevuot", 44],
      ["Makkot", 9],
      ["Sanhedrin", 57],
      ["Avodah Zarah", 37],
      ["Horayot", 19],
      ["Niddah", 13]
    ],
    numDapim: 0
  };
  var schottensteinStartDate = new Date(2022, 10, 14);
  var schottenstein = {
    ed: "schottenstein",
    startDate: schottensteinStartDate,
    startAbs: greg2abs(schottensteinStartDate),
    skipYK9Av: false,
    shas: [
      ["Berakhot", 94],
      ["Peah", 73],
      ["Demai", 77],
      ["Kilayim", 84],
      ["Sheviit", 87],
      ["Terumot", 107],
      ["Maasrot", 46],
      ["Maaser Sheni", 59],
      ["Challah", 49],
      ["Orlah", 42],
      ["Bikkurim", 26],
      ["Shabbat", 113],
      ["Eruvin", 71],
      ["Pesachim", 86],
      ["Shekalim", 61],
      ["Yoma", 57],
      ["Sukkah", 33],
      ["Beitzah", 49],
      ["Rosh Hashanah", 27],
      ["Taanit", 31],
      ["Megillah", 41],
      ["Chagigah", 28],
      ["Moed Katan", 23],
      ["Yevamot", 88],
      ["Ketubot", 77],
      ["Nedarim", 42],
      ["Nazir", 53],
      ["Sotah", 52],
      ["Gittin", 53],
      ["Kiddushin", 53],
      ["Bava Kamma", 40],
      ["Bava Metzia", 35],
      ["Bava Batra", 39],
      ["Sanhedrin", 75],
      ["Shevuot", 49],
      ["Avodah Zarah", 34],
      ["Makkot", 11],
      ["Horayot", 18],
      ["Niddah", 11]
    ],
    numDapim: 0
  };
  var SUN2 = 0;
  var SAT3 = 6;
  function countDapim(config) {
    if (config.numDapim) {
      return config.numDapim;
    }
    const shas2 = config.shas;
    let numDapim = 0;
    for (const masechet of shas2) {
      numDapim += masechet[1];
    }
    config.numDapim = numDapim;
    return numDapim;
  }
  function yomKippurAbs(year) {
    return hebrew2abs(year, months.TISHREI, 10);
  }
  function tishaBavObservedAbs(year) {
    let av9dt = new HDate(9, months.AV, year);
    if (av9dt.getDay() === SAT3) {
      av9dt = av9dt.next();
    }
    return av9dt.abs();
  }
  function skippedDaysBefore(abs) {
    const year = new HDate(abs).getFullYear();
    let n = 2 * year;
    if (yomKippurAbs(year) < abs) {
      n++;
    }
    if (tishaBavObservedAbs(year) < abs) {
      n++;
    }
    return n;
  }
  function readingsBefore(config, cday) {
    const elapsed = cday - config.startAbs;
    if (!config.skipYK9Av) {
      return elapsed;
    }
    return elapsed - (skippedDaysBefore(cday) - skippedDaysBefore(config.startAbs));
  }
  function yerushalmiYomi(date, config) {
    if (typeof config !== "object" || !Array.isArray(config.shas)) {
      throw new RangeError("invalid yerushalmi config");
    }
    const cday = getAbsDate(date);
    const startAbs = config.startAbs;
    checkTooEarly(cday, startAbs, "Yerushalmi Yomi");
    if (config.skipYK9Av && skipDay2(new HDate(cday))) {
      return null;
    }
    const shas2 = config.shas;
    let total = readingsBefore(config, cday) % countDapim(config);
    for (const masechet of shas2) {
      if (total < masechet[1]) {
        return { name: masechet[0], blatt: total + 1, ed: config.ed };
      }
      total -= masechet[1];
    }
    throw new Error("Interal error, this code should be unreachable");
  }
  function skipDay2(hd) {
    if (hd.getMonth() === months.TISHREI && hd.getDate() === 10 || hd.getMonth() === months.AV && (hd.getDate() === 9 && hd.getDay() !== SAT3 || hd.getDate() === 10 && hd.getDay() === SUN2)) {
      return true;
    }
    return false;
  }

  // node_modules/@hebcal/learning/dist/esm/yerushalmiVilnaMap.json.js
  var yerushalmiVilnaMap_json_default = {
    "Berakhot": ["1:1:1-2", "1:1:7-11", "1:1:12-15", "1:1:16-19", "1:1:23-27", "1:1:29-31", "1:1:36-2:2", "1:2:8-9", "1:4:3-5:3", "1:5:9-14", "1:5:18-6:3", "2:1:1-4", "2:1:14-19", "2:3:4-7", "2:3:10-14", "2:4:1-3", "2:4:8-12", "2:5:1-8", "2:6:3-7:2", "2:8:2-7", "2:9:1-4", "3:1:4-7", "3:1:12-18", "3:1:23-2:3", "3:2:5-3:8", "3:3:11-4:5", "3:4:15-5:6", "3:5:13-6:1", "4:1:1-2", "4:1:10-16", "4:1:21-25", "4:1:28-31", "4:1:33-3:2", "4:3:11-4:2", "4:4:9-5:5", "4:6:3-7", "5:1:3-11", "5:1:18-2:3", "5:2:6-10", "5:3:2-7", "6:1:1-2", "6:1:4-6", "6:1:8-9", "6:1:11-15", "6:1:17-23", "6:2:1-4", "6:4:2-4", "6:5:3-5", "6:6:3-4", "6:6:6-8:2", "7:1:1-3", "7:1:5-6", "7:1:7-2:2", "7:2:7-3:1", "7:3:4-4:3", "7:5:5-11", "8:1:6-7", "8:2:2-6", "8:2:12-3:3", "8:4:1-5:6", "8:6:4-11", "9:1:1-4", "9:1:13-22", "9:1:33-2:6", "9:2:12-20", "9:3:3-7", "9:5:1-7", "9:5:16-22"],
    "Peah": ["1:1:1-3", "1:1:6-11", "1:1:15-22", "1:1:31-39", "1:1:47-56", "1:3:1-3", "1:3:5-4:1", "1:4:3-7", "1:5:1-2", null, "2:1:4-9", "2:1:11-3:2", "2:4:3-5:1", "3:1:1-7", "3:1:10-2:4", "3:4:3-5:4", "3:7:1-3", "3:7:7-13", "3:7:18", "4:1:1-3", "4:2:1-5", "4:2:7-5:3", "4:6:6-9", "4:7:1-5", "5:1:3-2:2", "5:2:5-7", "5:3:5-5:3", "6:1:1-7", "6:2:1-3:1", "6:3:4-5:3", "6:6:7-8:4", "7:2:1-6", "7:3:5-4:2", "7:5:3-11", "8:1:1-2:1", "8:3:2-5:4", "8:7:1-8:5"],
    "Demai": ["1:1:1-5", "1:1:10-2:1", "1:2:4-5", "1:3:6-16", "1:3:21-4:1", "1:4:7-8", "2:1:1-3", "2:1:6-12", "2:1:19-2:4", "2:3:4-4:2", "2:4:4-5:4", "3:1:5-7", "3:2:1-4", "3:3:5-4:3", "3:4:5-7", "3:4:9-5:1", "4:1:4-8", "4:2:2-3:4", "4:3:8-5:4", "5:1:2-2:1", "5:2:5-8", "5:3:3-5:1", "5:6:2-8:4", "5:8:8-11", "6:1:1-6", "6:1:9-2:5", "6:2:9-3:1", "6:5:3-6", "6:8:1-7", "7:1:4-2:4", "7:4:2-4", "7:4:5-6:1", "7:6:6-7:1", "7:8:1-3"],
    "Kilayim": ["1:1:1-4", "1:2:1-4:3", "1:6:3-7:3", "1:7:6-9:2", "1:9:4-5", "2:1:1-5", "2:1:9-11", "2:3:2-4", "2:3:4-4:3", "2:5:3-6:2", "2:6:5-7:1", "2:8:2-7", "3:1:1-2", "3:1:2-3", "3:1:6-2:3", "3:3:1-4:1", "3:4:3-5:1", "3:6:1-6", "4:1:2-5", "4:1:7-8", "4:2:4-9", "4:3:2-5:1", "4:6:3-5", "5:1:4-5", "5:1:5-2:2", "5:3:1-4:1", "5:5:2-6:3", "6:1:1-3", "6:1:4-2:2", "6:2:5-3:4", "6:4:4-9", "7:1:3-2:3", "7:2:6-3:2", "7:3:4-4:2", "7:6:2-5", "8:1:3-4", "8:1:6-8", "8:2:1-3:2", "8:3:6-4:5", "9:1:2-7", "9:1:12-2:5", "9:3:3-8", "9:3:13-4:5", "9:5:2-6:3"],
    "Sheviit": ["1:1:1-2:2", "1:2:4-3:6", "2:1:1-2", "2:2:2-3:2", "2:4:6-5:3", "2:5:8-7:6", "3:1:3-2:3", "3:3:4-4:5", "3:6:2-7:4", "4:1:6-2:4", "4:2:10-4:4", "4:6:3-7:1", "5:1:1-4", "5:2:3-9", "5:3:3-4:3", "6:1:4-10", "6:1:17-2:4", "6:4:1-7", "7:1:9-15", "7:2:3-5", "7:2:5-7", "8:1:4-2:3", "8:4:3-5:3", "8:7:1-8:4", "9:1:5-12", "9:2:9-5:1", "9:6:1-5", "10:1:5-9", "10:1:16-2:1", "10:3:2-10", "10:4:6"],
    "Terumot": ["1:1:1-4", "1:1:8-12", "1:1:15-16", "1:1:19-21", "1:1:23-2:3", "1:3:1-4:3", "1:5:1-3", "1:5:5-9", "2:1:3-9", "2:1:12-13", "2:1:15-17", "2:1:19-21", "2:2:2-4", "2:3:2-6", "3:1:4-2:2", "3:2:3-8", "3:3:5-11", "4:1:1-2", "4:1:4-2:3", "4:3:3-7", "4:4:3-6", "4:5:2-7:3", "4:7:6-10", "4:8:1-4", "5:1:1-2", "5:1:4-8", "5:1:10-12", "5:1:14-2:3", "5:2:3-4", "5:2:6-3:2", "6:1:1-5", "6:1:10", "6:2:2", "6:2:5-3:3", "7:1:3-7", "7:1:10-12", "7:2:2-6", "7:3:4-6", "8:1:2", "8:1:3", "8:1:6-9", "8:2:2-3:6", "8:3:15-21", "8:3:29-36", "8:4:3-4", "8:4:6-7", "8:4:11-15", "9:1:11-14", "9:2:1-3", "9:2:7-3:4", "10:1:6-2:2", "10:2:6-4:2", "10:5:2-6:1", "10:6:4-12", "11:1:6-2:4", "11:2:7-3:3", "11:4:5-9", "11:5:2-5", "11:5:12-13"],
    "Maasrot": ["1:1:1-3", "1:1:5-9", "1:2:5-13", "1:3:4-4:2", "1:4:6-7", "1:4:10-5:3", "2:1:1-4", "2:1:6-8", "2:1:9-2:2", "2:3:2-4", "2:3:8-4:5", "2:4:10-14", "3:1:3-4", "3:1:6-10", "3:1:12-2:1", "3:2:4-3:2", "3:4:1-7", "3:4:10-14", "4:1:5-2:3", "4:3:1-4:4", "5:1:1-3", "5:1:5-7", "5:2:1-5", "5:2:6-3:1", "5:3:4", "5:3:8-11"],
    "Maaser Sheni": ["1:1:1-3", "1:1:5-10", "1:1:13-16", "1:1:19-20", "1:2:2-5", "1:2:8-3:1", "1:3:2-4", "2:1:1-2", "2:1:8-10", "2:1:14-16", "2:2:3-6", "2:3:2-6", "2:3:9-4:1", "3:1:1-4", "3:2:2-5", "3:2:6-3:1", "3:3:7-9", "3:4:3-5:3", "3:5:7-6:4", "3:6:5-9", "4:1:4-7", "4:1:10-2:3", "4:2:7-3:4", "4:3:8-4:2", "4:4:6-5:1", "4:5:2-6:1", "4:6:5-9", "5:1:1-4", "5:1:10-2:1", "5:2:9-3:1", "5:3:5-9", "5:4:5-5:1", "5:5:8-12"],
    "Challah": ["1:1:1-3", "1:1:9-13", "1:1:16-20", "1:1:21-25", "1:1:27-2:2", "1:3:4-7", "1:3:12-16", "1:4:2-5:1", "1:5:6-6:1", "2:1:1-3", "2:1:5-7", "2:1:8-12", "2:2:1-3:2", "2:3:4-7", "3:1:2-5", "3:1:8", "3:2:2-4:2", "3:4:6-7", "3:5:2-3", "3:5:4-5", "3:5:8-9", "3:5:11-13", "4:1:4-2:2", "4:2:5-3:2", "4:3:4-4:1", "4:4:5-6", "4:4:9-15", "4:5:1-7"],
    "Orlah": ["1:1:1-6", "1:1:10-14", "1:1:18-2:2", "1:2:7-9", "1:3:3-6", "1:3:9-13", "1:4:1-6", "1:5:2-9", "2:1:4-6", "2:1:10-14", "2:1:19-21", "2:2:2", "2:3:5-4:2", "2:4:5-5:4", "2:6:2-7:4", "2:9:1-4", "3:1:6-12", "3:1:16-2:3", "3:3:1-5:2", "3:6:4-7:7"],
    "Bikkurim": ["1:1:1-4", "1:2:2-3", "1:3:6-4:3", "1:5:5-8", "1:6:4-7:1", "1:8:1-9:3", "2:1:9-15", "2:2:2-8", "2:2:10-3:2", "2:4:2-6:2", "3:1:4-3:8", "3:3:20-4:10", "3:6:1-4"],
    "Shabbat": ["1:1:1-2", "1:1:3-7", "1:1:9-10", "1:1:14-17", "1:1:20-23", "1:1:26-2:2", "1:2:6-11", "1:3:3-7", "1:3:11-4:4", "1:4:6-9", "1:4:15-5:1", "1:5:4-7:3", "1:8:3-10:2", "1:11:2-8", "2:1:9-13", "2:1:17-2:1", "2:3:3-6", "2:5:1-6", "2:5:8-6:1", "2:6:9-7:3", "3:1:1-8", "3:1:10-13", "3:3:2-6", "3:3:8-14", "3:4:4-6:2", "3:7:2-6", "3:7:9-13", "4:1:1-2", "4:1:3-7", "4:2:4-9", "5:1:1-7", "5:2:5-4:2", "6:1:1-2", "6:1:7-10", "6:2:2-8", "6:2:11-3:2", "6:4:4-5:3", "6:6:2-8:2", "6:9:6-14", "7:1:1-3", "7:1:4-6", "7:1:7-9", "7:1:12-15", "7:2:1-6", "7:2:9-12", "7:2:14-16", "7:2:17-19", "7:2:20-22", "7:2:27-32", "7:2:35-37", "7:2:41-45", "7:2:49-54", "7:2:59-4:2", "8:1:1-5", "8:1:9-2:3", "8:3:5-6:1", "9:1:1-2", "9:1:4", "9:2:3-3:2", "9:3:4-4:2", "9:6:2-7:7", "10:2:1-3", "10:4:2-5:2", "10:5:4-6:2", "11:1:3-7", "11:2:3-3:2", "11:5:2-6", "12:1:1-4", "12:1:7-3:2", "12:3:5-4:3", "13:1:1-2", "13:1:4-3:3", "13:5:1-3", "14:1:1-2", "14:2:3-3:5", "14:4:2-6", "15:1:1-2", "15:2:3-3:3", "16:1:2-4", "16:1:9-3:3", "16:5:1-7:2", "17:1:1-6", "17:2:4-5:1", "18:1:1-5", "18:1:6-2:1", "19:1:1-3", "19:1:8-2:1", "19:3:1-4:2", "19:4:2-5:2", "19:5:2-6:3", "20:1:4-3:2", "23:1:1"],
    "Eruvin": ["1:1:1-2", "1:1:2-4", "1:1:7-9", "1:1:12-13", "1:1:14-18", "1:1:22-26", "1:2:3-3:4", "1:4:4-5:4", "1:6:3-6", "1:7:4-8:3", "1:9:3-5", "1:10:2-3", "1:10:5-6", "2:1:3-4", "2:1:6-8", "2:2:2-4:2", "2:5:2-6:1", "3:1:1-2", "3:1:5-7", "3:1:10-2:3", "3:3:1-2", "3:3:4-4:1", "3:4:4-5", "3:5:2-4", "3:7:1-3", "3:8:3-9:3", "4:1:2-4", "4:1:7-3:3", "4:5:3-7:1", "4:9:2-10:2", "5:1:4-5", "5:1:10-13", "5:1:15-17", "5:2:1-3", "5:3:3-4:2", "5:5:2-7:1", "5:7:4-8:2", "6:1:1-2:2", "6:2:5-3:2", "6:4:1-4", "6:5:2-6:3", "6:7:2-3", "6:8:2-6", "6:8:8-10:1", "7:1:1-3", "7:1:5-2:1", "7:2:4-3:1", "7:5:1-6:1", "7:6:3-7:2", "7:10:1-4", "8:1:2-2:3", "8:3:3-7", "8:4:3-6:4", "8:8:1-3", "8:8:6-9:2", "9:1:1-3", "9:1:8-3:2", "9:4:4-5:3", "10:1:3-6", "10:2:1-3:2", "10:5:1-6:2", "10:7:1-8:4", "10:9:2-10:3", "10:12:2-13:3", "10:14:2-5"],
    "Pesachim": ["1:1:1-4", "1:1:9-12", "1:1:17-2:2", "1:3:4-4:4", "1:4:6-5:2", "1:5:5-6:2", "1:7:2-8:2", "1:8:3-6", "1:8:7-9", "1:8:12-13", "2:1:4-7", "2:1:11-16", "2:2:2-9", "2:2:12-13", "2:2:16-3:1", "2:3:4-6", "2:4:4-9", "2:4:10-5:4", "2:7:3-6", "3:1:11-12", "3:2:3-3:2", "3:3:5-9", "3:4:3-6:3", "3:7:4-8:3", "4:1:1-4", "4:1:10-13", "4:3:2-5", "4:4:1-4", "4:8:1-9:1", "4:9:5-9", "5:1:2-6", "5:2:1-6", "5:2:8-10", "5:3:1-3", "5:3:7-4:1", "5:4:5-9", "5:4:12-6:1", "5:7:2-8:3", "6:1:1-4", "6:1:8-13", "6:1:15-19", "6:2:2-3:3", "6:4:4-5:2", "6:5:4-5", "6:5:5-6:2", "7:1:1-5", "7:1:7-2:3", "7:2:8-4:3", "7:5:4-6", "7:6:2", "7:6:5-7:4", "7:7:5-8", "7:8:2-9:3", "7:10:1-2", "7:11:2-5", "7:12:2-13:2", "7:13:4-7", "8:1:2-5", "8:1:7-10", "8:3:2-3", "8:4:3-5:2", "8:6:4-8:3", "8:8:6-9", "9:1:4-2:1", "9:3:2-4:3", "9:6:1-6", "9:7:1-9:1", "10:1:1-2", "10:1:7-14", "10:3:1-4:1", "10:5:4-7:1"],
    "Beitzah": ["1:1:1-3", "1:1:5-7", "1:1:9-11", "1:3:2-3", "1:3:5-4:2", "1:5:1-4", "1:6:3-8:1", "1:9:3-10:3", "1:11:2-12:4", "2:1:3-7", "2:3:2-4:5", "2:6:1-8:1", "3:1:1-2", "3:3:1-4:2", "3:5:1-6:3", "4:1:1-2", "4:1:6-3:1", "4:3:10-4:5", "5:1:1-6", "5:2:2-7", "5:2:12-16", "5:4:3-7:2"],
    "Rosh Hashanah": ["1:1:1-2", "1:1:3-5", "1:1:8", "1:1:10-11", "1:1:12-15", "1:2:1-4", "1:2:6-3:4", "1:3:6-4:3", "1:7:1-6", "1:8:4", "2:1:3-7", "2:1:8-4:1", "2:4:6-5:3", "2:6:1-8:4", "3:1:3-5", "3:1:10-3:4", "3:5:4-6:2", "4:1:1-2", "4:2:2-4:2", "4:6:3-7:3", "4:8:3-10:2", "4:10:5"],
    "Yoma": ["1:1:1-4", "1:1:5-8", "1:1:11-13", "1:1:13-16", "1:1:20-25", "1:2:2-5", "1:4:1-5:5", "2:1:1-3", "2:1:5-8", "2:1:10-16", "2:2:2-3", "2:2:4-8", "2:4:1-4", "3:2:1-3:1", "3:3:4-4:3", "3:5:3-6:2", "3:6:4-6", "3:7:1-5", "3:8:3-9", "4:1:1-4", "4:1:7-9", "4:2:1-3:4", "4:4:9-5:5", "4:6:3-6", "5:1:3-5", "5:1:7-9", "5:2:2-4:1", "5:4:5-8", "5:5:1-2", "5:6:3-7", "5:6:9-7:2", "6:1:1-7", "6:1:13-3:2", "6:4:1-5:2", "6:6:3-5", "6:6:7-7:1", "7:1:4-2:3", "7:3:2-6", "8:1:3-9", "8:3:2-11", "8:3:15-5:2", "8:6:3-7:4"],
    "Sukkah": ["1:1:1-2", "1:1:4-5", "1:1:7-10", "1:1:14-2:1", "1:3:2-4:3", "1:5:4-7:2", "1:8:2-10:2", "2:1:1-2", "2:2:2-4:2", "2:4:5-5:6", "2:7:2-8:3", "3:1:1-4", "3:1:8-3:2", "3:4:2-3", "3:6:2-7:2", "3:9:2-10:4", "3:11:2-12:1", "4:1:2-2:2", "4:3:4-4:2", "4:5:4-6:2", "4:6:5-6", "5:1:1-2", "5:1:3-2:2", "5:3:4-5:1", "5:6:2-7:1", "5:8:1-6"],
    "Taanit": ["1:1:1-2", "1:1:5-9", "1:1:13-17", "1:2:4-3:3", "1:3:8-4:6", "1:5:1-6:4", "1:6:9-8:2", "2:1:2-8", "2:1:13-2:3", "2:2:11-3:2", "2:6:2-10:1", "2:11:4-12:3", "2:13:2-14:2", "3:1:3-3:1", "3:4:3-5:2", "3:7:1-9:3", "3:10:3-11:4", "4:1:2-6", "4:1:10-15", "4:2:3-8", "4:2:14-3:2", "4:3:4-4:2", "4:5:2-6", "4:5:9-13", "4:5:16-22", "4:6:4-7:2"],
    "Shekalim": ["1:1:1-4", "1:1:6-8", "1:1:14-2:3", "1:3:1-4", "1:4:1-4", "1:4:5-7", "1:4:7", "2:1:3-2:1", "2:2:4-3:2", "2:4:1-3", "2:5:3-6", "3:1:3-4", "3:2:2-6", "3:2:10-3:4", "4:1:1-3", "4:2:1-3", "4:2:6-3:1", "4:3:3-4:1", "4:4:2-5", "4:4:6-10", "5:1:1-6", "5:1:12-21", "5:3:1-4:1", "6:1:1-5", "6:1:9-14", "6:2:3-7", "6:3:3-4:2", "6:4:5-7", "7:1:3-2:6", "7:3:1-3", "7:3:8-10", "8:1:2-2:1", "8:3:2-4:4"],
    "Megillah": ["1:1:1-2", "1:1:4", "1:1:8-10", "1:3:2-3", "1:4:2-6", "1:4:9-12", "1:5:3-7", "1:6:3-5", "1:7:3-8:3", "1:8:4-9:4", "1:9:6-9", "1:9:10-12", "1:9:17-10:1", "1:10:4-8", "1:11:3-5", "1:11:6-7", "1:12:3-4", "2:1:1-3", "2:2:1-6", "2:3:2-4:4", "2:5:2-6:1", "2:7:2-5", "3:1:3-5", "3:1:10-2:5", "3:3:1-4:3", "3:5:3-7:1", "3:7:3-6", "4:1:4-8", "4:1:11-13", "4:2:2-4:1", "4:4:6-5:2", "4:5:6-7:2", "4:10:3-11:2", "4:12:3-6"],
    "Chagigah": ["1:1:1-3", "1:1:8-9", "1:1:9-18", "1:1:20-2:3", "1:2:4-4:2", "1:6:2-7:3", "1:8:4-10", "2:1:1-2", "2:1:6-9", "2:1:11-15", "2:2:4-6", "2:3:3-4:3", "2:5:2-5", "2:6:3-7:3", "3:1:1-3", "3:1:4-7", "3:2:4-5", "3:2:7", "3:2:10-3:3", "3:4:1-3", "3:5:1-7:1", "3:8:2-4"],
    "Moed Katan": ["1:1:1-2", "1:1:4-2:2", "1:2:3-3:1", "1:4:4-5:2", "1:5:2-4", "1:7:2-8:1", "1:9:2-10:5", "2:1:5-2:3", "2:3:3-4:3", "3:1:1-6", "3:1:10-14", "3:1:16-3:1", "3:5:1-4", "3:5:6-10", "3:5:14-16", "3:5:19-23", "3:6:1-7:5", "3:7:12-17", "3:8:3-9:2"],
    "Yevamot": ["1:1:1-6", "1:1:7-10", "1:1:14-17", "1:1:18-20", "1:1:21-24", "1:2:2-5", "1:2:10-5:2", "1:6:2-5", "1:6:8-9", "2:1:6-2:3", "2:2:4-3:1", "2:4:2-7", "2:4:10-6:5", "2:8:3-10:3", "2:11:2-12:2", "3:1:3-4", "3:1:5-6", "3:1:8-10", "3:2:1-3:2", "3:3:4-4:3", "3:8:2-9:4", "4:1:1-2", "4:1:4-6", "4:2:3-4", "4:2:7-4:2", "4:7:3-8:3", "4:11:1-4", "4:11:6-8", "4:12:3-15:3", "5:1:1-5", "5:1:7-10", "5:2:3-4:1", "5:4:3-6:1", "5:8:1-2", "6:1:3-7", "6:3:1-2", "6:4:5-5:2", "6:6:3-6", "7:1:3-4", "7:1:8-3:2", "7:3:3-5", "7:4:2-5:4", "8:1:1-2", "8:1:6-8", "8:1:12-15", "8:1:18-2:2", "8:2:4-6", "8:2:9-12", "8:3:5-8", "8:4:1-6:2", "9:1:1-2:2", "9:4:4-5:1", "10:1:1-2", "10:1:5-11", "10:1:12-2:2", "10:3:2-4", "10:5:3-6:4", "10:6:7-7:3", "10:7:6-8", "11:1:1-2", "11:1:5-7", "11:1:11-2:2", "11:2:6-3:1", "11:5:5-6:3", "11:7:3-8", "12:1:8-14", "12:1:17-2:4", "12:2:6-4:2", "12:6:1-6", "13:1:2-6", "13:1:13-2:6", "13:2:8-9", "13:6:1-4", "13:7:3-8:2", "13:14:1-3", "14:1:4-2:3", "15:1:1-4", "15:2:2-3:7", "15:3:9-4:4", "15:5:2-4", "15:8:2-9:3", "16:1:2-2:3", "16:3:5-4:2", "16:5:5-6:4", "16:9:2"],
    "Ketubot": ["1:1:1-4", "1:1:6-9", "1:1:14-17", "1:2:5-3:1", "1:3:5-4:5", "1:5:3-6:3", "1:8:2-9:3", "1:10:3-4", "2:1:1-4", "2:2:1-4", "2:2:4-3:3", "2:4:5-6", "2:5:4-7:2", "2:7:4-9:4", "2:10:3-8", "3:1:4-7", "3:1:12-13", "3:1:16-18", "3:3:3-5:1", "3:5:4-6:2", "3:6:3-7:2", "3:8:1-9:3", "4:1:1-4", "4:1:6-2:1", "4:2:3-3:2", "4:4:3-7", "4:4:8-9", "4:4:12-7:1", "4:8:4-12", "4:9:1-11:3", "4:12:2-14:3", "5:1:3-4", "5:1:6-2:2", "5:3:1-4:1", "5:5:2-3", "5:5:4-6:3", "5:6:5-7:5", "5:8:3-10:1", "6:1:2-3", "6:3:2-4:2", "6:5:2-6:3", "6:7:1-4", "7:1:1-3", "7:2:1-5:1", "7:6:6-7", "7:7:3-5", "7:8:2-9:3", "8:2:2-4:2", "8:6:2-9:1", "8:10:3", "9:1:1-2", "9:1:5-7", "9:1:12", "9:3:1-4:2", "9:5:3-6:2", "9:7:6-8:1", "9:9:1-10:1", "10:1:1-6", "10:2:3-4:1", "10:4:4-5:2", "11:1:1-5", "11:2:4-3:2", "11:4:2-6:2", "11:7:1-8", "12:2:2-3:3", "12:3:8-10", "12:3:14-5:2", "13:1:2-5", "13:2:3-3:1", "13:3:4-4:3", "13:7:1-8:2", "13:10:2-11:3"],
    "Sotah": ["1:1:1-6", "1:1:9-10", "1:2:1-5", "1:2:7-10", "1:3:2-4:3", "1:5:1-6:1", "1:7:4-8:5", "1:8:11-10:4", "2:1:2-4", "2:1:9-2:5", "2:2:9-4:1", "2:5:1-5", "2:5:6-6:1", "3:1:4-2:1", "3:3:2-4:1", "3:4:6-11", "3:5:3-6:5", "3:6:6-8:2", "4:1:3-2:2", "4:4:1-5:3", "5:1:5", "5:2:3-5", "5:2:6-8", "5:2:11-3:2", "5:4:3-5:6", "6:1:1-2", "6:2:4-3:1", "6:3:2-4:4", "7:1:1-5", "7:2:2-3:2", "7:4:4-7", "7:4:9-5:3", "7:5:6-6:3", "8:1:1-2", "8:2:2-3:3", "8:3:6-9", "8:3:12-4:3", "8:5:5-8:1", "8:9:2-10:1", "9:1:2-6", "9:2:1-7", "9:4:2-5:4", "9:5:7-6:3", "9:8:1-11:2", "9:11:8-13:2", "9:14:1-15:6", "9:16:1-4"],
    "Nedarim": ["1:1:1-3", "1:1:7-10", "1:1:14-2:2", "1:3:1-9", "2:1:1-2", "2:2:2-3:2", "2:4:2-4", "3:1:2-4", "3:2:1-5", "3:2:9-3:2", "3:4:3-5:3", "3:7:1-9:1", "4:1:1-3", "4:2:4-3:3", "4:5:2-7:2", "4:10:2-3", "5:1:1-2", "5:1:5-3:3", "5:5:1-6:1", "6:1:2-2:2", "6:4:2-3", "6:8:1-6", "6:8:10-14", "7:1:1-5", "7:3:2-6:2", "8:1:1-5", "8:2:2-4:2", "8:6:1-7:3", "9:1:2-6", "9:2:3-4:2", "9:5:2-8:1", "10:1:3-4", "10:2:3-4:2", "10:6:1-7:2", "10:8:4-9", "11:1:2-4", "11:1:8-2:3", "11:3:5-4:3", "11:7:1-11:1", "11:12:6"],
    "Nazir": ["1:1:1-3", "1:1:7-9", "1:2:5-7", "1:2:9-3:2", "2:1:1-2", "2:1:4-2:2", "2:4:1-5:1", "2:5:3-7:2", "2:9:1-2", "2:10:2-3", "3:1:1-3", "3:2:2", "3:4:1-2", "3:5:3-5", "3:5:7-6:1", "4:1:1-2", "4:2:2-3:5", "4:4:3-7", "4:5:1-6:1", "5:1:1-3", "5:1:6-7", "5:1:9-12", "5:2:3-3:3", "6:1:1-2", "6:1:4-6", "6:1:7-9", "6:1:11-14", "6:2:5-3:2", "6:3:5-4:3", "6:6:2-7:2", "6:9:1-5", "6:9:9-11:2", "7:1:2-6", "7:1:11-20", "7:2:1-4", "7:2:7-11", "7:3:4-6", "7:4:2-3", "8:1:2-3", "8:1:5-9", "8:2:2-8", "9:1:1-3", "9:1:4-6", "9:2:3-6", "9:2:10-3:2", "9:3:7-4:2", "9:5:2-6:1"],
    "Gittin": ["1:1:1-3", "1:1:3-4", "1:1:5-6", "1:1:7-8", "1:2:2-5", "1:3:2-4:1", "1:4:3-5", "1:5:2-4", "2:1:1-2", "2:1:4-6", "2:2:2-3:1", "2:3:3-7", "2:3:8-4:3", "2:6:1-7:3", "3:1:3-6", "3:2:2-3:1", "3:4:1-5:3", "3:6:3-7:2", "3:8:1-4", "4:1:2-2:3", "4:2:5-3:1", "4:3:4-4:2", "4:4:5-6", "4:4:7-6:2", "4:7:1-8:3", "5:1:1-5", "5:1:7-11", "5:3:3-6", "5:4:1-4", "5:5:2-4", "5:6:4-7:2", "5:7:5-9:2", "5:9:6-10:3", "6:1:1-5", "6:1:6-9", "6:2:3-4", "6:4:2-5:4", "6:6:2-7:2", "7:1:3-7", "7:1:10-3:2", "7:3:4-6", "7:4:2-5", "7:5:1-6:3", "8:1:1-3", "8:1:3-2:1", "8:3:3-9", "8:4:3-6:2", "8:8:2-10:2", "8:10:4-6", "9:1:4-6", "9:3:2-5", "9:5:2-6:2", "9:7:2-4", "9:8:5-11:1"],
    "Kiddushin": ["1:1:1-7", "1:1:13-18", "1:1:18-19", "1:1:21-25", "1:1:30-2:1", "1:2:3-6", "1:2:7", "1:2:10-13", "1:2:15-20", "1:2:23-24", "1:2:27-29", "1:3:1-6", "1:3:8-11", "1:3:13-4:3", "1:4:6-9", "1:4:11-5:3", "1:5:8-11", "1:5:14-6:3", "1:6:4-7:2", "1:7:4-8", "1:7:14-18", "1:8:2-6", "2:1:1-2", "2:1:5-8", "2:1:10-11", "2:1:14-2:1", "2:4:2-5", "2:5:2-6:3", "2:7:4-7", "2:7:9-8:3", "3:1:1-4", "3:1:6-8", "3:1:11-2:1", "3:2:5-6", "3:3:2-3", "3:4:4-7", "3:5:3-7", "3:6:3-8:1", "3:8:4-10:1", "3:12:1-5", "3:12:9-13:3", "4:1:4-7", "4:1:8-12", "4:2:3-3:3", "4:4:2-5:1", "4:6:3-7:1", "4:8:1-11:1", "4:11:3-12:2"],
    "Bava Kamma": ["1:1:1", "1:1:3-7", "1:1:8", "1:1:10-2:2", "1:2:3-4", "1:2:5-3:1", "2:1:1-2", "2:1:5-2:2", "2:2:2-3:2", "2:4:2-5:3", "2:5:3-6:3", "3:1:2-4", "3:1:7-2:2", "3:3:4-4:4", "3:4:5-5:2", "3:6:2-9:1", "3:10:1-11:2", "4:1:2-5", "4:1:6-2:3", "4:4:3-5", "4:5:2-3", "4:5:3-6:3", "5:1:1-2", "5:2:1-5:1", "5:6:1-7:1", "5:7:6-8:3", "6:1:3-2:4", "6:2:5-4:2", "6:5:2-7:2", "7:1:1-2", "7:2:1-3:2", "7:3:2-4:1", "7:4:3-5:2", "8:1:1-4", "8:2:2-3:3", "8:5:1-6:1", "8:8:1-2", "9:1:3-3:1", "9:5:1-4", "9:5:5-6:2", "9:8:1-9:2", "10:1:1-2", "10:1:5-2:3", "10:6:1-8:2"],
    "Bava Metzia": ["1:1:1-2", "1:1:3-3:2", "1:4:2", "1:5:1-6:2", "1:6:3-7:3", "2:1:1-3", "2:3:2-4:3", "2:5:2-7", "2:8:2-10:2", "3:1:1-2", "3:2:1-3:2", "3:4:2-6:2", "3:7:1-9:3", "4:1:2-5", "4:2:1-4", "4:2:7-3:2", "4:3:4-5:1", "4:6:1-7:2", "5:1:3-7", "5:2:2-3:1", "5:3:7-8", "5:4:7-5:4", "5:5:9-6:2", "5:6:4-7:1", "6:1:1-3", "6:2:2-3:3", "6:4:2-6:2", "7:1:4-3:1", "7:6:1-7:2", "8:2:1-3:2", "8:4:2-7:1", "9:1:1-3:1", "9:5:2-7:2", "9:8:2-10:2", "9:12:2-13:2", "10:2:1-4:1", "10:5:2-6:3"],
    "Bava Batra": ["1:1:1-2", "1:3:2-4:2", "1:5:3-6", "2:1:4-2:2", "2:3:5-4:2", "2:5:2-7:1", "2:10:1-11:2", "3:1:3-5", "3:1:6-3:2", "3:4:1-5:1", "3:5:6-8:1", "3:8:4-10:2", "4:1:1-2:1", "4:4:2-8:1", "4:8:4", "5:1:3-4", "5:1:7-4:1", "6:1:1-2", "6:1:6-2:1", "7:1:1-2", "7:2:2-4:2", "8:1:2-2:1", "8:2:7-4:1", "8:5:2-3", "8:7:1-4", "8:8:3-5", "9:1:4-5", "9:3:1-4:1", "9:5:3-6:3", "9:7:2-9:1", "10:1:6-9", "10:4:1-5:1", "10:6:4-9:2", "10:10:2-4"],
    "Shevuot": ["1:1:1-2", "1:1:3-5", "1:1:5-2:1", "1:2:3-7", "1:3:2-4:2", "1:4:3-5", "1:6:3-8", "1:7:2-3", "2:1:4-7", "2:1:9-11", "2:3:2-5:1", "3:1:2-3", "3:2:2-3:2", "3:4:2-4", "3:4:8-5:2", "3:5:3-7:2", "3:7:7-8:4", "3:8:9-9:5", "4:1:1-20", "4:2:3-3:1", "4:3:4-5:2", "4:7:1-9:2", "5:1:1-2", "5:1:4-2:4", "5:3:4-4:2", "5:4:4", "5:5:1-6:1", "6:1:2-4", "6:1:7-2:4", "6:3:2-4:2", "6:5:1-3", "6:6:3-7:2", "6:8:4", "7:1:3-4", "7:1:6-8", "7:2:4-4:2", "7:5:4-6:2", "7:7:2-4", "7:7:9-8:3", "8:1:2-5", "8:1:9", "8:1:12-2:3", "8:3:2-4", "8:3:5-6"],
    "Makkot": ["1:1:1-4", "1:2:2-4", "1:3:2-4:2", "1:6:2-7:3", "2:1:1-3:1", "2:5:1-6:1", "2:6:7-11", "3:1:1-3:1", "3:7:1-11:1"],
    "Sanhedrin": ["1:1:1-6", "1:1:11-17", "1:1:29-2:1", "1:2:8-13", "1:2:19-26", "1:2:33-38", "1:2:45-3:4", "1:3:7-4:2", "1:4:7-10", "2:1:3-6", "2:2:4-3:7", "2:4:2-5:3", "2:6:4-12", "3:2:1-3:2", "3:4:2-5:4", "3:5:7-11", "3:6:3-7:1", "3:9:1-11", "3:9:19-21", "3:10:2-12:1", "4:1:2-2:2", "4:5:2-7:1", "4:7:6-9:1", "5:1:1-8", "5:2:3-4", "5:3:4-4:2", "6:1:1-2", "6:3:2-5:2", "6:6:5-7:3", "7:1:1-2", "7:1:4-2:4", "7:5:2-3", "7:5:5-6", "7:6:3-5", "7:6:6-7:1", "7:7:4-8:2", "7:8:7-9:3", "7:9:7-10:2", "7:10:4-8", "7:11:2-12:1", "7:13:3-7", "8:2:4-3:4", "8:6:5-7:1", "8:8:3-9:3", "9:1:5-9", "9:1:14-2:1", "9:3:2-3", "9:5:1-6:3", "10:1:1-8", "10:1:13-22", "10:2:3-7", "10:2:15-19", "10:2:23-4:2", "10:6:1-7:2", "11:1:2-3:2", "11:4:3-4", "11:5:4-6:2"],
    "Avodah Zarah": ["1:1:1-3", "1:1:8-11", "1:2:3-9", "1:3:3-4:2", "1:4:3-5:1", "1:6:1-5", "1:7:1-9:1", "1:9:5-10:2", "2:1:2-5", "2:1:11-2:4", "2:2:9-14", "2:3:7-15", "2:3:19-4:3", "2:4:10-7:1", "2:7:3-10", "2:8:4-10", "2:9:2-4", "3:1:1-9", "3:2:2-3:3", "3:4:2-5:3", "3:5:5-8", "3:6:2-4", "3:6:4-7:2", "3:8:4-11:2", "4:1:1-3", "4:1:7-3:1", "4:4:4-9", "4:5:2-7:3", "4:8:3-9:1", "4:10:1-11:2", "5:1:1-3", "5:1:5-3:1", "5:3:5-4:3", "5:4:8-7:1", "5:8:3-10:4", "5:11:4-12:1", "5:13:2-15:1"],
    "Horayot": ["1:1:1-3", "1:1:4-7", "1:1:8-2:1", "1:2:3-5", "1:2:8-3:3", "1:4:2-6:2", "1:6:2-8:2", "2:1:1-2", "2:2:2-4:2", "2:4:2-5:4", "2:7:1-3", "3:1:2-2:3", "3:2:7-11", "3:2:11-13", "3:2:15-19", "3:2:25-30", "3:2:35-3:4", "3:4:3-9", "3:5:7-9"],
    "Niddah": ["1:1:1-4", "1:1:7-2:2", "1:3:4-7", "1:4:5-5:2", "1:5:4-6:2", "2:1:1-5", "2:2:3-4:2", "2:6:1-7:2", "3:1:1-2:1", "3:2:5-9", "3:4:1-5", "3:4:7-5:3"]
  };

  // node_modules/@hebcal/learning/dist/esm/YerushalmiYomiEvent.js
  var vilnaMap = yerushalmiVilnaMap_json_default;
  var YerushalmiYomiEvent = class extends DailyLearningEvent {
    constructor(date, daf) {
      super(date, `${daf.name} ${daf.blatt}`, flags.YERUSHALMI_YOMI);
      __publicField(this, "daf");
      this.daf = daf;
    }
    get category() {
      return "Yerushalmi Yomi";
    }
    /**
     * Returns name of tractate and page (e.g. "Yerushalmi Beitzah 21").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      const prefix = Locale.gettext("Yerushalmi", locale);
      return prefix + " " + this.renderBrief(locale);
    }
    /**
     * Returns name of tractate and page (e.g. "Beitzah 21").
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    renderBrief(locale) {
      const name = Locale.gettext(this.daf.name, locale);
      if (Locale.isHebrewLocale(locale)) {
        return name + " דף " + gematriyaNN(this.daf.blatt);
      }
      return name + " " + this.daf.blatt;
    }
    /**
     * Returns a link to sefaria.org
     */
    url() {
      const daf = this.daf;
      if (daf.ed !== "vilna") {
        return void 0;
      }
      const tractate = daf.name;
      const pageMap = vilnaMap[tractate];
      if (!Array.isArray(pageMap)) {
        return void 0;
      }
      const idx = daf.blatt - 1;
      const verses0 = pageMap[idx];
      if (typeof verses0 !== "string") {
        return void 0;
      }
      const name0 = "Jerusalem Talmud " + tractate;
      const verses = verses0.replaceAll(":", ".");
      return sefariaUrl(name0, verses);
    }
    getCategories() {
      return ["yerushalmi", this.daf.ed];
    }
  };

  // node_modules/@hebcal/learning/dist/esm/yerushalmiYomi.js
  wrapSchedule("yerushalmi-vilna", vilna.startAbs, (hd) => {
    const daf = yerushalmiYomi(hd, vilna);
    return daf === null ? null : new YerushalmiYomiEvent(hd, daf);
  });
  wrapSchedule("yerushalmi-schottenstein", schottenstein.startAbs, (hd) => {
    const daf = yerushalmiYomi(hd, schottenstein);
    return daf === null ? null : new YerushalmiYomiEvent(hd, daf);
  });

  // node_modules/@hebcal/learning/dist/esm/929Base.js
  var tanakhBooks = Object.entries(tanakhNumChap_json_default);
  function chapterToBookAndVerse(chapter) {
    let remaining = chapter;
    for (const [book, numChapters2] of tanakhBooks) {
      if (remaining <= numChapters2) {
        return { book, bookChap: remaining };
      }
      remaining -= numChapters2;
    }
    throw new Error(`Chap ${chapter} out of range (max ${TOTAL_929_CHAPTERS})`);
  }
  var startDate9 = new Date(2014, 11, 21);
  var nine29Start = greg2abs(startDate9);
  var nine29EndCycle1 = greg2abs(new Date(2018, 3, 18));
  var nine29StartCycle2 = greg2abs(new Date(2018, 6, 15));
  var TOTAL_929_CHAPTERS = 929;
  function skipDay3(abs) {
    const dow = abs % 7;
    return dow === 5 || dow === 6;
  }
  var LAST_CHAPTER_OFFSET = 1298;
  var CYCLE_DAYS = LAST_CHAPTER_OFFSET + 4;
  function chaptersInDays(days) {
    return Math.floor(days / 7) * 5 + Math.min(days % 7, 5);
  }
  function calculate929(date) {
    const abs = getAbsDate(date);
    checkTooEarly(abs, nine29Start, "929");
    let cycleNumber;
    let cycleStart;
    if (abs < nine29StartCycle2) {
      cycleNumber = 1;
      cycleStart = nine29Start;
    } else {
      const elapsed = Math.floor((abs - nine29StartCycle2) / CYCLE_DAYS);
      cycleNumber = 2 + elapsed;
      cycleStart = nine29StartCycle2 + elapsed * CYCLE_DAYS;
    }
    if (skipDay3(abs)) {
      return null;
    }
    const effectiveCycleEnd = cycleNumber === 1 ? nine29EndCycle1 : cycleStart + LAST_CHAPTER_OFFSET;
    if (abs > effectiveCycleEnd) {
      return null;
    }
    const chapterNum = chaptersInDays(abs - cycleStart) + 1;
    const { book, bookChap } = chapterToBookAndVerse(chapterNum);
    return {
      cycleChap: chapterNum,
      cycleNum: cycleNumber,
      book,
      bookChap
    };
  }

  // node_modules/@hebcal/learning/dist/esm/929Event.js
  var Nine29Event = class extends DailyLearningEvent {
    constructor(date, reading) {
      super(date, `${reading.book} ${reading.bookChap} (${reading.cycleChap})`);
      __publicField(this, "reading");
      this.reading = reading;
    }
    /**
     * Returns the name of the reading, e.g. "Deuteronomy 34 (187)".
     * In Hebrew the chapter is rendered with gematriya: "דברים ל״ד (187)".
     * @param [locale] Optional locale name (defaults to empty locale).
     */
    render(locale) {
      return `${this.renderBrief(locale)} (${this.reading.cycleChap})`;
    }
    /**
     * Returns a brief description without the day-number suffix,
     * e.g. "Deuteronomy 34".
     */
    renderBrief(locale) {
      const { book, bookChap } = this.reading;
      const bookName = Locale.gettext(book, locale);
      const chapStr = Locale.isHebrewLocale(locale) ? gematriya(bookChap) : String(bookChap);
      return `${bookName} ${chapStr}`;
    }
    /**
     * Returns a link to sefaria.org for the current chapter,
     * e.g. https://www.sefaria.org/Deuteronomy.34?lang=bi
     */
    url() {
      return sefariaUrl(this.reading.book, this.reading.bookChap);
    }
    getCategories() {
      return ["929"];
    }
    /**
     * Category name used as the location field in iCalendar event feeds.
     */
    get category() {
      return "929";
    }
  };

  // node_modules/@hebcal/learning/dist/esm/929.js
  wrapSchedule("929", nine29Start, (hd) => {
    const reading = calculate929(hd);
    return reading === null ? null : new Nine29Event(hd, reading);
  });

  // node_modules/@hebcal/leyning/dist/esm/he.po.js
  var he_po_default3 = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "he_IL" }, "contexts": { "": { "Shabbat Machar Chodesh": ["שַׁבָּת מָחָר חוֹדֶשׁ"], "Shabbat Rosh Chodesh": ["שַׁבָּת רֹאשׁ חוֹדֶשׁ"], "Pesach I (on Shabbat)": ["פֶּסַח יוֹם א׳ (בְּשַׁבָּת)"], "Pesach Chol ha-Moed Day 1": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם א׳"], "Pesach Chol ha-Moed Day 2": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם ב׳"], "Pesach Chol ha-Moed Day 2 on Sunday": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם ב׳ (בְּיוֹם רִאשׁוֹן)"], "Pesach Chol ha-Moed Day 3": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם ג׳"], "Pesach Chol ha-Moed Day 3 on Monday": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם ג׳ (בְּיוֹם שֵׁנִי)"], "Pesach Chol ha-Moed Day 4": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם ד׳"], "Pesach Chol ha-Moed Day 5": ["פֶּסַח חֹל הַמּוֹעֵד יוֹם ה׳"], "Pesach VII (on Shabbat)": ["פֶּסַח ז׳ (בְּשַׁבָּת)"], "Pesach VIII (on Shabbat)": ["פֶּסַח ח׳ (בְּשַׁבָּת)"], "Shavuot II (on Shabbat)": ["שָׁבוּעוֹת יוֹם ב׳ (בְּשַׁבָּת)"], "Fast Day (Morning)": ["תַּעֲנִית (שַׁחֲרִית)"], "Fast Day (Afternoon)": ["תַּעֲנִית (מִנְחָה)"], "Rosh Hashana I (on Shabbat)": ["רֹאשׁ הַשָּׁנָה א׳ (בְּשַׁבָּת)"], "Yom Kippur (on Shabbat)": ["יוֹם כִּפּוּר (בְּשַׁבָּת)"], "Yom Kippur (Mincha, Traditional)": ["יוֹם כִּפּוּר מִנְחָה"], "Yom Kippur (Mincha, Alternate)": ["יוֹם כִּפּוּר מִנְחָה"], "Sukkot I (on Shabbat)": ["סֻכּוֹת יוֹם א׳ (בְּשַׁבָּת)"], "Sukkot Chol ha-Moed Day 1": ["סֻכּוֹת חֹל הַמּוֹעֵד יוֹם א׳"], "Sukkot Chol ha-Moed Day 2": ["סֻכּוֹת חֹל הַמּוֹעֵד יוֹם ב׳"], "Sukkot Chol ha-Moed Day 3": ["סֻכּוֹת חֹל הַמּוֹעֵד יוֹם ג׳"], "Sukkot Chol ha-Moed Day 4": ["סֻכּוֹת חֹל הַמּוֹעֵד יוֹם ד׳"], "Sukkot Chol ha-Moed Day 5": ["סֻכּוֹת חֹל הַמּוֹעֵד יוֹם ה׳"], "Sukkot Final Day (Hoshana Raba)": ["סֻכּוֹת ז׳ (הוֹשַׁעְנָא רַבָּה)"], "Shmini Atzeret (on Shabbat)": ["שְׁמִינִי עֲצֶרֶת (בְּשַׁבָּת)"], "Simchat Torah (on Shabbat)": ["שִׂמְחַת תּוֹרָה (בְּשַׁבָּת)"], "Chanukah Day 1": ["חֲנוּכָּה יוֹם א׳"], "Chanukah Day 2": ["חֲנוּכָּה יוֹם ב׳"], "Chanukah Day 3": ["חֲנוּכָּה יוֹם ג׳"], "Chanukah Day 4": ["חֲנוּכָּה יוֹם ד׳"], "Chanukah Day 5": ["חֲנוּכָּה יוֹם ה׳"], "Chanukah Day 6": ["חֲנוּכָּה יוֹם ו׳"], "Chanukah Day 7": ["חֲנוּכָּה יוֹם ז׳"], "Chanukah Day 7 (on Rosh Chodesh)": ["חֲנוּכָּה יוֹם ז׳ (רֹאשׁ חוֹדֶשׁ)"], "Chanukah Day 8": ["חֲנוּכָּה יוֹם ח׳"], "Chanukah Day 1 (on Shabbat)": ["חֲנוּכָּה יוֹם א׳ (בְּשַׁבָּת)"], "Chanukah Day 2 (on Shabbat)": ["חֲנוּכָּה יוֹם ב׳ (בְּשַׁבָּת)"], "Chanukah Day 3 (on Shabbat)": ["חֲנוּכָּה יוֹם ג׳ (בְּשַׁבָּת)"], "Chanukah Day 4 (on Shabbat)": ["חֲנוּכָּה יוֹם ד׳ (בְּשַׁבָּת)"], "Chanukah Day 5 (on Shabbat)": ["חֲנוּכָּה יוֹם ה׳ (בְּשַׁבָּת)"], "Chanukah Day 7 (on Shabbat)": ["חֲנוּכָּה יוֹם ז׳ (בְּשַׁבָּת)"], "Chanukah Day 8 (on Shabbat)": ["חֲנוּכָּה יוֹם ח׳ (בְּשַׁבָּת)"], "Shabbat Rosh Chodesh Chanukah": ["שַׁבָּת רֹאשׁ חוֹדֶשׁ חֲנוּכָּה"], "Shushan Purim (on Shabbat)": ["שׁוּשַׁן פּוּרִים (בְּשַׁבָּת)"], "Yom Kippur (Mincha)": ["יוֹם כִּפּוּר (מִנְחָה)"], "Tish'a B'Av (Mincha)": ["תִּשְׁעָה בְּאָב (מִנְחָה)"], "Asara B'Tevet (Mincha)": ["עֲשָׂרָה בְּטֵבֵת (מִנְחָה)"], "Ta'anit Bechorot (Mincha)": ["תַּעֲנִית בְּכוֹרוֹת (מִנְחָה)"], "Ta'anit Esther (Mincha)": ["תַּעֲנִית אֶסְתֵּר (מִנְחָה)"], "Tzom Gedaliah (Mincha)": ["צוֹם גְּדַלְיָה (מִנְחָה)"], "Tzom Tammuz (Mincha)": ["צוֹם י״ז בְּתַמּוּז (מִנְחָה)"], "Genesis": ["בְּרֵאשִׁית"], "Exodus": ["שְׁמוֹת"], "Leviticus": ["וַיִּקְרָא"], "Numbers": ["בְּמִדְבַּר"], "Deuteronomy": ["דְּבָרִים"], "Joshua": ["יְהוֹשֻׁעַ"], "Judges": ["שׁוֹפְטִים"], "I Samuel": ["שְׁמוּאֵל א"], "II Samuel": ["שְׁמוּאֵל ב"], "I Kings": ["מְלָכִים א"], "II Kings": ["מְלָכִים ב"], "Isaiah": ["יְשַׁעְיָהוּ"], "Jeremiah": ["יִרְמְיָהוּ"], "Ezekiel": ["יְחֶזְקֵאל"], "Hosea": ["הוֹשֵׁעַ"], "Joel": ["יוֹאֵל"], "Amos": ["עָמוֹס"], "Obadiah": ["עוֹבַדְיָה"], "Jonah": ["יוֹנָה"], "Micah": ["מִיכָה"], "Nachum": ["נַחוּם"], "Habakkuk": ["חֲבַקּוּק"], "Zephaniah": ["צְפַנְיָה"], "Haggai": ["חַגַּי"], "Zechariah": ["זְכַרְיָה"], "Malachi": ["מַלְאָכִי"], "Song of Songs": ["שִׁיר הַשִּׁירִים"], "Ruth": ["רוּת"], "Lamentations": ["אֵיכָה"], "Ecclesiastes": ["קֹהֶלֶת"], "Esther": ["אֶסְתֵּר"], "Pinchas occurring after 17 Tammuz": ["פִּינְחָס מתרחש לאחר יז׳ בְּתַמּוּז"], "Kedoshim following Special Shabbat": ["קְדֹשִׁים לאחר שַׁבָּת מיוחדת"], "Masei on Shabbat Rosh Chodesh": ["מַסְעֵי בְּשַׁבָּת רֹאשׁ חוֹדֶשׁ"], "Matot-Masei on Shabbat Rosh Chodesh": ["מַטּוֹת־מַסְעֵי בְּשַׁבָּת רֹאשׁ חוֹדֶשׁ"], "Ki Teitzei with 3rd Haftarah of Consolation": ["כִּי־תֵצֵא עם הַפְטָרָה שְׁלִישִׁית שֶׁל נֶחָמָה"], "Shabbat HaChodesh (on Rosh Chodesh)": ["שַׁבָּת הַחוֹדֶשׁ (בְּרֹאשׁ חוֹדֶשׁ)"], "Shabbat Shekalim (on Rosh Chodesh)": ["שַׁבָּת שְׁקָלִים (רֹאשׁ חוֹדֶשׁ)"], "Shabbat Shuva (with Vayeilech)": ["שַׁבַּת שׁוּבָה (עם וַיֵּלֶךְ)"], "Shabbat Shuva (with Ha'azinu)": ["שַׁבַּת שׁוּבָה (עם הַאֲזִינוּ)"] } } };

  // node_modules/@hebcal/leyning/dist/esm/ashkenazi.po.js
  var ashkenazi_po_default3 = { "headers": { "plural-forms": "nplurals=2; plural=(n > 1);", "language": "und-x-ashkenaz" }, "contexts": { "": { "Shabbat Machar Chodesh": ["Shabbos Machar Chodesh"], "Shabbat Rosh Chodesh": ["Shabbos Rosh Chodesh"], "Pesach I (on Shabbat)": ["Pesach I (on Shabbos)"], "Pesach Shabbat Chol ha-Moed": ["Pesach Shabbos Chol ha-Moed"], "Pesach VII (on Shabbat)": ["Pesach VII (on Shabbos)"], "Pesach VIII (on Shabbat)": ["Pesach VIII (on Shabbos)"], "Shavuot II (on Shabbat)": ["Shavuos II (on Shabbos)"], "Rosh Hashana I (on Shabbat)": ["Rosh Hashana I (on Shabbos)"], "Yom Kippur (on Shabbat)": ["Yom Kippur (on Shabbos)"], "Sukkot I (on Shabbat)": ["Sukkos I (on Shabbos)"], "Sukkot Chol ha-Moed Day 1": ["Sukkos Chol ha-Moed Day 1"], "Sukkot Chol ha-Moed Day 2": ["Sukkos Chol ha-Moed Day 2"], "Sukkot Chol ha-Moed Day 3": ["Sukkos Chol ha-Moed Day 3"], "Sukkot Chol ha-Moed Day 4": ["Sukkos Chol ha-Moed Day 4"], "Sukkot Chol ha-Moed Day 5": ["Sukkos Chol ha-Moed Day 5"], "Sukkot Shabbat Chol ha-Moed": ["Sukkos Shabbos Chol ha-Moed"], "Sukkot Final Day (Hoshana Raba)": ["Sukkos Final Day (Hoshana Raba)"], "Shmini Atzeret (on Shabbat)": ["Shmini Atzeres (on Shabbos)"], "Chanukah Day 1 (on Shabbat)": ["Chanukah Day 1 (on Shabbos)"], "Chanukah Day 2 (on Shabbat)": ["Chanukah Day 2 (on Shabbos)"], "Chanukah Day 3 (on Shabbat)": ["Chanukah Day 3 (on Shabbos)"], "Chanukah Day 4 (on Shabbat)": ["Chanukah Day 4 (on Shabbos)"], "Chanukah Day 5 (on Shabbat)": ["Chanukah Day 5 (on Shabbos)"], "Chanukah Day 7 (on Shabbat)": ["Chanukah Day 7 (on Shabbos)"], "Chanukah Day 8 (on Shabbat)": ["Chanukah Day 8 (on Shabbos)"], "Shabbat Rosh Chodesh Chanukah": ["Shabbos Rosh Chodesh Chanukah"], "Asara B'Tevet (Mincha)": ["Asara B’Teves (Mincha)"], "Ta'anit Bechorot (Mincha)": ["Ta’anis Bechoros (Mincha)"], "Ta'anit Esther (Mincha)": ["Ta’anis Esther (Mincha)"] } } };

  // node_modules/@hebcal/leyning/dist/esm/he-x-NoNikud.po.js
  var he_x_NoNikud_po_default = { "headers": { "plural-forms": "nplurals=2; plural=(n != 1);", "language": "he-x-NoNikud" }, "contexts": { "": { "Pesach Chol ha-Moed Day 1": ["פסח חול המועד יום א׳"], "Pesach Chol ha-Moed Day 2": ["פסח חול המועד יום ב׳"], "Pesach Chol ha-Moed Day 2 on Sunday": ["פסח חול המועד יום ב׳ (ביום ראשון)"], "Pesach Chol ha-Moed Day 3": ["פסח חול המועד יום ג׳"], "Pesach Chol ha-Moed Day 3 on Monday": ["פסח חול המועד יום ג׳ (ביום שני)"], "Pesach Chol ha-Moed Day 4": ["פסח חול המועד יום ד׳"], "Pesach Chol ha-Moed Day 5": ["פסח חול המועד יום ה׳"], "Sukkot Chol ha-Moed Day 1": ["סוכות חול המועד יום א׳"], "Sukkot Chol ha-Moed Day 2": ["סוכות חול המועד יום ב׳"], "Sukkot Chol ha-Moed Day 3": ["סוכות חול המועד יום ג׳"], "Sukkot Chol ha-Moed Day 4": ["סוכות חול המועד יום ד׳"], "Sukkot Chol ha-Moed Day 5": ["סוכות חול המועד יום ה׳"], "Sukkot I (on Shabbat)": ["סוכות יום א׳ (בשבת)"], "Sukkot Final Day (Hoshana Raba)": ["סוכות ז׳ (הושענא רבה)"], "Yom Kippur (on Shabbat)": ["יום כיפור (בשבת)"], "Yom Kippur (Mincha, Traditional)": ["יום כיפור מנחה"], "Yom Kippur (Mincha, Alternate)": ["יום כיפור מנחה"], "Yom Kippur (Mincha)": ["יום כיפור (מנחה)"] } } };

  // node_modules/@hebcal/leyning/dist/esm/locale.js
  Locale.addTranslations("ashkenazi", ashkenazi_po_default3);
  Locale.addTranslations("he", he_po_default3);
  var poHeNoNikud4 = Locale.copyLocaleNoNikud(he_po_default3);
  Locale.addTranslations("he-x-NoNikud", poHeNoNikud4);
  Locale.addTranslations("he-x-NoNikud", he_x_NoNikud_po_default);

  // src/index.js
  var CITIES = {
    TLV: { name: "תל אביב", lat: 32.0853, lng: 34.7818, tz: "Asia/Jerusalem" },
    JLM: { name: "ירושלים", lat: 31.7683, lng: 35.2137, tz: "Asia/Jerusalem" },
    HFA: { name: "חיפה", lat: 32.794, lng: 34.9896, tz: "Asia/Jerusalem" },
    PTQ: { name: "פתח תקווה", lat: 32.0841, lng: 34.8878, tz: "Asia/Jerusalem" },
    BSH: { name: "באר שבע", lat: 31.2518, lng: 34.7913, tz: "Asia/Jerusalem" },
    ELT: { name: "אילת", lat: 29.5577, lng: 34.9519, tz: "Asia/Jerusalem" },
    ASH: { name: "אשדוד", lat: 31.8014, lng: 34.6435, tz: "Asia/Jerusalem" },
    ASK: { name: "אשקלון", lat: 31.6688, lng: 34.5743, tz: "Asia/Jerusalem" },
    NET: { name: "נתניה", lat: 32.3215, lng: 34.8532, tz: "Asia/Jerusalem" },
    MOD: { name: "מודיעין", lat: 31.8969, lng: 35.0101, tz: "Asia/Jerusalem" },
    HOL: { name: "חולון", lat: 32.0117, lng: 34.7748, tz: "Asia/Jerusalem" },
    RMG: { name: "רמת גן", lat: 32.0833, lng: 34.8167, tz: "Asia/Jerusalem" },
    BNB: { name: "בני ברק", lat: 32.0834, lng: 34.8333, tz: "Asia/Jerusalem" },
    RHV: { name: "רחובות", lat: 31.8928, lng: 34.8113, tz: "Asia/Jerusalem" },
    HRZ: { name: "הרצליה", lat: 32.1629, lng: 34.7915, tz: "Asia/Jerusalem" },
    KSB: { name: "כפר סבא", lat: 32.1751, lng: 34.9077, tz: "Asia/Jerusalem" },
    RAN: { name: "רעננה", lat: 32.1836, lng: 34.8711, tz: "Asia/Jerusalem" },
    GVT: { name: "גבעתיים", lat: 32.07, lng: 34.8107, tz: "Asia/Jerusalem" },
    BYM: { name: "בת ים", lat: 32.0171, lng: 34.7513, tz: "Asia/Jerusalem" },
    RAA: { name: "ראשון לציון", lat: 31.973, lng: 34.7925, tz: "Asia/Jerusalem" },
    TBR: { name: "טבריה", lat: 32.7922, lng: 35.5312, tz: "Asia/Jerusalem" },
    SFD: { name: "צפת", lat: 32.964, lng: 35.4983, tz: "Asia/Jerusalem" },
    AKK: { name: "עכו", lat: 32.9272, lng: 35.0764, tz: "Asia/Jerusalem" },
    KRM: { name: "כרמיאל", lat: 32.9196, lng: 35.296, tz: "Asia/Jerusalem" },
    AFK: { name: "עפולה", lat: 32.6093, lng: 35.2886, tz: "Asia/Jerusalem" },
    LOD: { name: "לוד", lat: 31.9516, lng: 34.8882, tz: "Asia/Jerusalem" },
    YRH: { name: "ירוחם", lat: 30.9876, lng: 34.9299, tz: "Asia/Jerusalem" },
    ARD: { name: "ערד", lat: 31.2561, lng: 35.2124, tz: "Asia/Jerusalem" },
    NYK: { name: "ניו יורק", lat: 40.7128, lng: -74.006, tz: "America/New_York" },
    LDN: { name: "לונדון", lat: 51.5074, lng: -0.1278, tz: "Europe/London" },
    PRS: { name: "פריז", lat: 48.8566, lng: 2.3522, tz: "Europe/Paris" }
  };
  var HAFTAROT = {
    "בראשית": "ישעיהו מ״ב, ה-כא",
    "נח": "ישעיהו נ״ד, א – נ״ה, ה",
    "לך לך": "ישעיהו מ׳, כז – מ״א, טז",
    "וירא": "מלכים ב׳ ד׳, א-לז",
    "חיי שרה": "מלכים א׳ א׳, א-לא",
    "תולדות": "מלאכי א׳, א – ב׳, ז",
    "ויצא": "הושע י״ב, יג – י״ד, י",
    "וישלח": "עובדיה א׳, א-כא",
    "וישב": "עמוס ב׳, ו – ג׳, ח",
    "מקץ": "מלכים א׳ ג׳, טו – ד׳, א",
    "ויגש": "יחזקאל ל״ז, טו-כח",
    "ויחי": "מלכים א׳ ב׳, א-יב",
    "שמות": "ישעיהו א׳, א – ב׳, ג",
    "וארא": "יחזקאל כ״ח, כה – כ״ט, כא",
    "בא": "ירמיהו מ״ו, יג-כח",
    "בשלח": "שופטים ד׳, ד – ה׳, לא",
    "יתרו": "ישעיהו ו׳, א – ז׳, ו",
    "משפטים": "ירמיהו ל״ד, ח-כב",
    "תרומה": "מלכים א׳ ה׳, כו – ו׳, יג",
    "תצוה": "יחזקאל מ״ג, י-כז",
    "כי תשא": "מלכים א׳ י״ח, א-לט",
    "ויקהל": "מלכים א׳ ז׳, מ-נ",
    "פקודי": "מלכים א׳ ז׳, נא – ח׳, כא",
    "ויקהל-פקודי": "מלכים א׳ ז׳, נא – ח׳, כא",
    "ויקרא": "ישעיהו מ״ג, כא – מ״ד, כג",
    "צו": "ירמיהו ז׳, כא – ח׳, ג",
    "שמיני": "שמואל ב׳ ו׳, א – ז׳, יז",
    "תזריע": "מלכים ב׳ ד׳, מב – ה׳, יט",
    "מצורע": "מלכים ב׳ ז׳, ג-כ",
    "תזריע-מצורע": "מלכים ב׳ ז׳, ג-כ",
    "אחרי מות": "יחזקאל כ״ב, א-טז",
    "קדושים": "עמוס ט׳, ז-טו",
    "אחרי מות-קדושים": "עמוס ט׳, ז-טו",
    "אמור": "יחזקאל מ״ד, טו-לא",
    "בהר": "ירמיהו ל״ב, ו-כז",
    "בחקתי": "ירמיהו ט״ז, יט – י״ז, יד",
    "בהר-בחקתי": "ירמיהו ט״ז, יט – י״ז, יד",
    "במדבר": "הושע ב׳, א-כב",
    "נשא": "שופטים י״ג, ב-כה",
    "בהעלותך": "זכריה ב׳, יד – ד׳, ז",
    "שלח": "יהושע ב׳, א-כד",
    "קרח": "שמואל א׳ י״א, יד – י״ב, כב",
    "חקת": "שופטים י״א, א-לג",
    "בלק": "מיכה ה׳, ו – ו׳, ח",
    "חקת-בלק": "מיכה ה׳, ו – ו׳, ח",
    "פינחס": "מלכים א׳ י״ח, מו – י״ט, כא",
    "מטות": "ירמיהו א׳, א – ב׳, ג",
    "מסעי": "ירמיהו ב׳, ד-כח",
    "מטות-מסעי": "ירמיהו ב׳, ד-כח",
    "דברים": "ישעיהו א׳, א-כז",
    "ואתחנן": "ישעיהו מ׳, א-כו",
    "עקב": "ישעיהו מ״ט, יד – נ״א, ג",
    "ראה": "ישעיהו נ״ד, יא – נ״ה, ה",
    "שופטים": "ישעיהו נ״א, יב – נ״ב, יב",
    "כי תצא": "ישעיהו נ״ד, א-י",
    "כי תבוא": "ישעיהו ס׳, א-כב",
    "נצבים": "ישעיהו ס״א, י – ס״ג, ט",
    "וילך": "ישעיהו נ״ה, ו – נ״ו, ח",
    "נצבים-וילך": "ישעיהו ס״א, י – ס״ג, ט",
    "האזינו": "שמואל ב׳ כ״ב, א-נא",
    "וזאת הברכה": "יהושע א׳, א-יח"
  };
  var DAY_NAMES = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
  var DAY_LETTERS = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳", "ו׳", "ש׳"];
  function stripNikud(s) {
    return s.replace(/[֑-ֽֿ-ׇ]/g, "");
  }
  function pad22(n) {
    return String(n).padStart(2, "0");
  }
  function toDate2(d2) {
    if (!d2) return null;
    if (d2 instanceof Date) return d2;
    if (typeof d2.epochMilliseconds === "number") return new Date(d2.epochMilliseconds);
    if (typeof d2.toDate === "function") return d2.toDate();
    return null;
  }
  function fmtTime(d2, tz) {
    d2 = toDate2(d2);
    if (!d2 || isNaN(d2.getTime())) return null;
    if (tz) {
      const p = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit"
      }).formatToParts(d2);
      return `${p.find((x) => x.type === "hour").value}:${p.find((x) => x.type === "minute").value}`;
    }
    return `${pad22(d2.getHours())}:${pad22(d2.getMinutes())}`;
  }
  function dateToMinutesInTz(d2, tz) {
    d2 = toDate2(d2);
    if (!d2 || isNaN(d2.getTime())) return null;
    const p = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit"
    }).formatToParts(d2);
    return parseInt(p.find((x) => x.type === "hour").value) * 60 + parseInt(p.find((x) => x.type === "minute").value);
  }
  function getDateInTz(date, tz) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour12: false,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).formatToParts(date);
    const g = (t) => parseInt(parts.find((p) => p.type === t).value);
    return { year: g("year"), month: g("month"), day: g("day"), hours: g("hour"), minutes: g("minute") };
  }
  function detectCityFromBrowser() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const match = Object.entries(CITIES).find(([, c]) => c.tz === tz);
      return match ? match[0] : null;
    } catch {
      return null;
    }
  }
  function getOmerDay(hd) {
    try {
      const nisan16 = new HDate(16, months.NISAN, hd.getFullYear());
      const diff = hd.abs() - nisan16.abs();
      if (diff >= 0 && diff < 49) return diff + 1;
    } catch {
    }
    return null;
  }
  function formatHoliday(str, compact) {
    str = str.replace(/ראש השנה (\d{4})/, (_, yr) => `ראש השנה ${gematriya(parseInt(yr))}`);
    str = str.replace(/חנוכה: ([א-ת]׳) נר(?:ות)?/, (_, n) => compact ? `🕎🕯️${n}` : `חנוכה: נר ${n}`);
    if (compact) str = str.replace(/חנוכה: יום ([א-ת]׳)/, (_, n) => `🕎${n}`);
    return str;
  }
  var SKIP_DESCS = /* @__PURE__ */ new Set([
    "Leil Selichot",
    "Shabbat Shuva",
    "Shabbat Shirah",
    "Shabbat Shekalim",
    "Shabbat Zachor",
    "Shabbat Parah",
    "Shabbat HaChodesh",
    "Shabbat HaGadol",
    "Shabbat Chazon",
    "Shabbat Nachamu",
    "Shabbat Mevarchim",
    "Chag HaBanot",
    "Rosh Hashana LaBehemot"
  ]);
  function holidayScore(ev) {
    const f = ev.getFlags();
    if (f & flags.CHAG) return 100;
    if (f & flags.MAJOR_FAST) return 90;
    if (f & flags.CHOL_HAMOED) return 80;
    if (f & flags.CHANUKAH_CANDLES) return 70;
    if (f & flags.EREV && !(f & flags.MINOR_HOLIDAY)) return 65;
    if (f & flags.MINOR_FAST) return 60;
    if (f & flags.EREV) return 55;
    if (f & flags.ROSH_CHODESH) return 50;
    if (f & flags.MODERN_HOLIDAY) return 40;
    if (f & flags.MINOR_HOLIDAY) return 30;
    return 10;
  }
  function getInfo(opts = {}) {
    const cityCode = (opts.city || detectCityFromBrowser() || "TLV").toUpperCase();
    const city = CITIES[cityCode] || CITIES.TLV;
    const isIL = city.tz === "Asia/Jerusalem";
    const baseDate = opts.date || /* @__PURE__ */ new Date();
    const local = getDateInTz(baseDate, city.tz);
    const localDate = new Date(local.year, local.month - 1, local.day, 12, 0, 0);
    const geo = new GeoLocation(city.name, city.lat, city.lng, 0, city.tz);
    const zman = new Zmanim(geo, localDate, false);
    const sunsetDate = zman.sunset();
    const sunsetStr = fmtTime(sunsetDate, city.tz);
    const sunsetMinutes = dateToMinutesInTz(sunsetDate, city.tz);
    const currentMinutes = local.hours * 60 + local.minutes;
    const afterSunset = sunsetMinutes != null && currentMinutes >= sunsetMinutes;
    const hd = new HDate(localDate);
    const hebrewDate = afterSunset ? hd.next() : hd;
    const gregDate = `${pad22(local.day)}.${pad22(local.month)}.${local.year}`;
    const dow = new Date(local.year, local.month - 1, local.day).getDay();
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
        candleLightingStr = `${Math.floor(clMin / 60)}:${pad22(Math.floor(clMin % 60))}`;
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
        havdalahStr = `${Math.floor(havMin / 60)}:${pad22(Math.floor(havMin % 60))}`;
      }
    }
    let parsha = null;
    const shabbatDate = new Date(localDate);
    if (dow === 6 && afterSunset) {
      shabbatDate.setDate(shabbatDate.getDate() + 7);
    } else if (dow !== 6) {
      shabbatDate.setDate(shabbatDate.getDate() + (6 - dow));
    }
    const parshaEvents = HebrewCalendar.calendar({
      start: shabbatDate,
      end: shabbatDate,
      sedrot: true,
      il: isIL,
      noHolidays: true
    });
    for (const ev of parshaEvents) {
      if (ev.getDesc().startsWith("Parashat ")) {
        const locale = opts.nikud ? "he" : "he-x-NoNikud";
        parsha = ev.render(locale).replace(/^פָּרָשַׁת\s+|^פרשת\s+/, "");
        break;
      }
    }
    const haftara = parsha ? HAFTAROT[parsha] || null : null;
    let holiday2 = null;
    let holidayCompact = null;
    if (opts.showHoliday !== false) {
      const holidayDate = new Date(local.year, local.month - 1, local.day + (afterSunset ? 1 : 0), 12, 0, 0);
      const hEvents = HebrewCalendar.calendar({
        start: holidayDate,
        end: holidayDate,
        il: isIL
      });
      const locale = opts.nikud ? "he" : "he-x-NoNikud";
      let best = null;
      let bestScore = -1;
      let roshChodesh = null;
      for (const ev of hEvents) {
        const d2 = ev.getDesc();
        if (d2.startsWith("Parashat ") || d2.startsWith("Candle") || d2.startsWith("Havdalah")) continue;
        if (SKIP_DESCS.has(d2)) continue;
        if (ev.getFlags() & flags.ROSH_CHODESH) {
          roshChodesh = ev;
        }
        const s = holidayScore(ev);
        if (s > bestScore) {
          best = ev;
          bestScore = s;
        }
      }
      if (best) {
        holiday2 = formatHoliday(best.render(locale), false);
        holidayCompact = formatHoliday(best.render(locale), true);
        if (roshChodesh && best !== roshChodesh) {
          const rc = roshChodesh.render(locale);
          holiday2 += ` | ${rc}`;
          holidayCompact += ` | ${rc}`;
        }
      }
    }
    let omer = null;
    if (opts.showOmer) {
      omer = getOmerDay(hebrewDate);
    }
    let hebDateStr = hebrewDate.renderGematriya();
    if (!opts.nikud) hebDateStr = stripNikud(hebDateStr);
    const useOrL = opts.orLPrefix !== false && afterSunset;
    const hebDateDisplay = useOrL ? `אור ל${hebDateStr}` : hebDateStr;
    const compact = opts.compact ?? false;
    let dayLabel;
    if (isMotzeiShabbat) {
      dayLabel = compact ? "מוצ״ש" : "מוצאי שבת";
    } else if (isShabbat) {
      dayLabel = compact ? "שבת" : "יום שבת";
    } else if (isErevShabbat) {
      dayLabel = compact ? "ע״ש" : "ערב שבת";
    } else {
      dayLabel = compact ? `יום ${DAY_LETTERS[dow]}` : `יום ${DAY_NAMES[dow]}`;
    }
    const sep = opts.separator || " | ";
    const parts = [dayLabel, hebDateDisplay];
    if (opts.showGregorian !== false) parts.push(gregDate);
    if (opts.showParsha !== false && parsha) {
      parts.push(compact ? parsha : `פרשת: ${parsha}`);
    }
    if (opts.showAftara && haftara) {
      parts.push(`הפטרה: ${haftara}`);
    }
    if (compact && holidayCompact) parts.push(holidayCompact);
    else if (holiday2) parts.push(holiday2);
    const formatted = parts.join(sep);
    const cParts = [
      isMotzeiShabbat ? "מוצ״ש" : isShabbat ? "שבת" : isErevShabbat ? "ע״ש" : `יום ${DAY_LETTERS[dow]}`,
      useOrL ? `אור ל${stripNikud(hebrewDate.renderGematriya())}` : stripNikud(hebrewDate.renderGematriya()),
      gregDate
    ];
    if (parsha) cParts.push(stripNikud(parsha));
    if (holidayCompact) cParts.push(stripNikud(holidayCompact));
    else if (holiday2) cParts.push(stripNikud(holiday2));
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
      holiday: holiday2,
      holidayCompact: holidayCompact || holiday2,
      omer,
      isShabbat,
      isMotzeiShabbat,
      isErevShabbat,
      isNight: afterSunset,
      sunset: sunsetStr,
      candleLighting: candleLightingStr,
      havdalah: havdalahStr,
      city: { code: cityCode, name: city.name }
    };
  }
  function render(target, opts = {}) {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return null;
    function update() {
      const info = getInfo(opts);
      if (el.textContent !== info.formatted) el.textContent = info.formatted;
      return info;
    }
    el.setAttribute("dir", "rtl");
    if (opts.className) el.classList.add(...opts.className.split(/\s+/).filter(Boolean));
    update();
    const timer = setInterval(update, opts.refreshInterval || 6e4);
    return {
      update,
      destroy() {
        clearInterval(timer);
      },
      getInfo() {
        return getInfo(opts);
      }
    };
  }
  var SPECIAL_HAFTAROT_HE = {
    "Shabbat Shekalim": "מלכים ב׳ י״ב, א-יז",
    "Shabbat Zachor": "שמואל א׳ ט״ו, ב-לד",
    "Shabbat Parah": "יחזקאל ל״ו, טז-לח",
    "Shabbat HaChodesh": "יחזקאל מ״ה, טז – מ״ו, יח",
    "Shabbat HaGadol": "מלאכי ג׳, ד-כד",
    "Shabbat Shuva": "הושע י״ד, ב-י; מיכה ז׳, יח-כ"
  };
  function getHaftaraForShabbat(shabbatDate, parsha, isIL) {
    const hd = new HDate(shabbatDate);
    const events = HebrewCalendar.calendar({ start: hd, end: hd, il: isIL });
    for (const ev of events) {
      const d2 = ev.getDesc();
      if (SPECIAL_HAFTAROT_HE[d2]) return SPECIAL_HAFTAROT_HE[d2];
      if (d2 === "Rosh Chodesh" || d2.startsWith("Rosh Chodesh")) {
        if (!events.some((e) => SPECIAL_HAFTAROT_HE[e.getDesc()])) return "ישעיהו ס״ו, א-כד";
      }
    }
    return parsha ? HAFTAROT[parsha] || null : null;
  }
  var ZMANIM_CSS = `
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
    if (typeof document === "undefined") return;
    if (document.getElementById("hdc-zmanim-css")) return;
    const s = document.createElement("style");
    s.id = "hdc-zmanim-css";
    s.textContent = ZMANIM_CSS;
    document.head.appendChild(s);
  }
  function getZmanimTimes(city, date) {
    const local = getDateInTz(date, city.tz);
    const localDate = new Date(local.year, local.month - 1, local.day, 12, 0, 0);
    const geo = new GeoLocation(city.name, city.lat, city.lng, 0, city.tz);
    const z = new Zmanim(geo, localDate, false);
    const f = (d2) => d2 ? fmtTime(d2, city.tz) : "—";
    const toMin = (d2) => d2 ? dateToMinutesInTz(d2, city.tz) : null;
    const times = [
      { label: "עלות השחר (72 ד׳)", date: z.alotHaShachar72() },
      { label: "זמן טלית ותפילין", date: z.misheyakir() },
      { label: "הנץ החמה", date: z.sunrise() },
      { label: "סוף זמן ק״ש (מג״א)", date: z.sofZmanShmaMGA() },
      { label: "סוף זמן ק״ש (גר״א)", date: z.sofZmanShma() },
      { label: "סוף זמן תפילה (מג״א)", date: z.sofZmanTfillaMGA() },
      { label: "סוף זמן תפילה (גר״א)", date: z.sofZmanTfilla() },
      { label: "חצות היום", date: z.chatzot() },
      { label: "מנחה גדולה", date: z.minchaGedola() },
      { label: "מנחה קטנה", date: z.minchaKetana() },
      { label: "פלג המנחה", date: z.plagHaMincha() },
      { label: "שקיעה", date: z.sunset() },
      { label: "צאת הכוכבים", date: z.tzeit() },
      { label: "צאת הכוכבים ר״ת", date: z.tzeit72() },
      { label: "חצות הלילה", date: z.chatzotNight() }
    ];
    return times.map((t) => ({
      label: t.label,
      time: f(t.date),
      minutes: toMin(t.date)
    }));
  }
  var LEARNING_CYCLES = [
    { key: "dafYomi", lookup: "dafyomi", label: "דף יומי בבלי" },
    { key: "yerushalmi", lookup: "yerushalmi-vilna", label: "ירושלמי וילנא" },
    { key: "yerushalmiSch", lookup: "yerushalmi-schottenstein", label: "ירושלמי שוטנשטיין" },
    { key: "rambam", lookup: "rambam1", label: "רמב״ם יומי" },
    { key: "rambam3", lookup: "rambam3", label: "רמב״ם ג׳ פרקים" },
    { key: "mishnaYomit", lookup: "mishnayomi", label: "משנה יומית" },
    { key: "nachYomi", lookup: "nachyomi", label: "נ״ך יומי" },
    { key: "chofetzChaim", lookup: "chofetzchaim", label: "חפץ חיים" },
    { key: "psalms", lookup: "psalms", label: "תהילים יומי" },
    { key: "tanya", lookup: "tanyayomi", label: "תניא יומי" },
    { key: "shemiratHaLashon", lookup: "shemirathalashon", label: "שמירת הלשון" },
    { key: "perekYomi", lookup: "perekyomi", label: "פרק יומי" },
    { key: "dafWeekly", lookup: "dafweekly", label: "דף שבועי" },
    { key: "amudYomi", lookup: "dirshuamudyomi", label: "עמוד יומי דרשו" },
    { key: "dafHalacha", lookup: "dirshudafhalacha", label: "דף הלכה דרשו" },
    { key: "arukhShulchan", lookup: "arukhhashulchanyomi", label: "ערוך השולחן יומי" },
    { key: "kitzur", lookup: "kitzurshulchanaruch", label: "קיצור שולחן ערוך" },
    { key: "seferHaMitzvot", lookup: "seferhamitzvot", label: "ספר המצוות" }
  ];
  function hebrewify(text) {
    return text.replace(/^Kitzur Shulchan Arukh\s*/i, "").replace(/^Dirshu Amud HaYomi:\s*/i, "").replace(/\bBook I\b/g, "ספר א׳").replace(/\bBook II\b/g, "ספר ב׳").replace(/\bDay (\d+):/g, "יום $1:").replace(/\bPositive Commandment\b/g, "מצוות עשה").replace(/\bNegative Commandment\b/g, "מצוות לא תעשה");
  }
  function getDailyLearning(date, opts) {
    const hd = new HDate(date);
    const items = [];
    for (const c of LEARNING_CYCLES) {
      if (c.key === "dafYomi" ? opts.dafYomi !== false : opts[c.key]) {
        try {
          const ev = DailyLearning.lookup(c.lookup, hd);
          if (ev) items.push({ label: c.label, value: hebrewify(ev.render("he")) });
        } catch {
        }
      }
    }
    return items;
  }
  function renderZmanim(target, opts = {}) {
    injectCSS();
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return null;
    const dir = opts.dir || "rtl";
    const themeOf = () => opts.theme === "light" ? "light" : opts.theme === "auto" && window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
    const showNavbar = opts.showNavbar !== false;
    const showZmanim = opts.showZmanim !== false;
    const showShabbat = opts.showShabbat !== false;
    const showAftara = opts.showAftara !== false;
    const showLearning = opts.showLearning !== false;
    const showHighlight = opts.showHighlight !== false;
    let clockTimer, refreshTimer;
    function update() {
      const cityCode = (opts.city || detectCityFromBrowser() || "TLV").toUpperCase();
      const city = CITIES[cityCode] || CITIES.TLV;
      const isIL = city.tz === "Asia/Jerusalem";
      const now = opts.date || /* @__PURE__ */ new Date();
      const local = getDateInTz(now, city.tz);
      const nowMin = local.hours * 60 + local.minutes;
      const info = getInfo({ ...opts, showHoliday: true, showOmer: true, showAftara: true });
      const zmanimTimes = getZmanimTimes(city, now);
      const localDate = new Date(local.year, local.month - 1, local.day, 12, 0, 0);
      const dow = localDate.getDay();
      const shabbatDate = new Date(localDate);
      const afterSunset = info.isNight;
      if (dow === 6 && afterSunset) shabbatDate.setDate(shabbatDate.getDate() + 7);
      else if (dow !== 6) shabbatDate.setDate(shabbatDate.getDate() + (6 - dow));
      const haftara = getHaftaraForShabbat(shabbatDate, info.parsha, isIL);
      const learningItems = showLearning ? getDailyLearning(localDate, opts) : [];
      let html = "";
      if (showNavbar) {
        html += `<div class="hdc-nav" style="direction:${dir}">`;
        html += `<span class="hdc-nav-text">${info.dayLabel} | ${info.hebrewDate} | ${info.gregorianDate}`;
        if (info.parsha) html += ` | ${info.parsha}`;
        if (info.holiday) html += ` | ${info.holiday}`;
        html += `</span>`;
        const n = /* @__PURE__ */ new Date();
        html += `<span class="hdc-clock">${pad22(n.getHours())}:${pad22(n.getMinutes())}:${pad22(n.getSeconds())}</span>`;
        html += `</div>`;
      }
      if (showZmanim) {
        html += `<div class="hdc-sec" style="direction:${dir}">`;
        html += `<div class="hdc-sec-title">זמני היום — ${city.name}</div>`;
        let foundNext = false;
        for (const z of zmanimTimes) {
          let cls = "future";
          if (showHighlight && z.minutes != null) {
            if (z.minutes < nowMin) cls = "passed";
            else if (!foundNext) {
              cls = "next";
              foundNext = true;
            }
          }
          html += `<div class="hdc-row"><span class="hdc-lbl">${z.label}</span><span class="hdc-time ${cls}">${z.time}</span></div>`;
        }
        html += `</div>`;
      }
      if (showShabbat) {
        html += `<div class="hdc-div"></div>`;
        html += `<div class="hdc-sec" style="direction:${dir}">`;
        html += `<div class="hdc-sec-title">השבת הקרובה — ${info.parsha || ""}</div>`;
        const havMin = opts.havdalahMinutes ?? 42;
        const clMin = opts.candleLightingMinutes ?? (isIL ? 20 : 18);
        const fridayDate = new Date(shabbatDate);
        fridayDate.setDate(fridayDate.getDate() - 1);
        const geoFri = new GeoLocation(city.name, city.lat, city.lng, 0, city.tz);
        const zFri = new Zmanim(geoFri, fridayDate, false);
        const friSunset = zFri.sunset();
        const cl = friSunset ? new Date(friSunset.getTime() - clMin * 6e4) : null;
        const zSat = new Zmanim(geoFri, shabbatDate, false);
        const satSunset = zSat.sunset();
        const hav = satSunset ? new Date(satSunset.getTime() + havMin * 6e4) : null;
        html += `<div class="hdc-row"><span class="hdc-lbl">כניסת שבת</span><span class="hdc-time future">${cl ? fmtTime(cl, city.tz) : "—"}</span></div>`;
        html += `<div class="hdc-row"><span class="hdc-lbl">צאת שבת</span><span class="hdc-time future">${hav ? fmtTime(hav, city.tz) : "—"}</span></div>`;
        if (showAftara && haftara) {
          html += `<div class="hdc-row"><span class="hdc-lbl">הפטרה</span><span style="font-size:.82rem">${haftara}</span></div>`;
        }
        html += `</div>`;
      }
      if (showLearning && learningItems.length) {
        html += `<div class="hdc-div"></div>`;
        html += `<div class="hdc-sec" style="direction:${dir}">`;
        html += `<div class="hdc-sec-title">לימוד יומי</div>`;
        for (const item of learningItems) {
          html += `<div class="hdc-learn"><span class="ll">${item.label}</span><span class="lv">${item.value}</span></div>`;
        }
        html += `</div>`;
      }
      const tmp = document.createElement("div");
      tmp.innerHTML = html;
      const next = [...tmp.children];
      if (next.length !== el.children.length || el.children.length !== el.childNodes.length) el.replaceChildren(...next);
      else next.forEach((n, i) => {
        if (!n.isEqualNode(el.children[i])) el.children[i].replaceWith(n);
      });
      const theme = themeOf();
      el.classList.add("hdc-z");
      el.classList.toggle("dark", theme === "dark");
      el.classList.toggle("light", theme === "light");
      el.setAttribute("dir", dir);
    }
    function tickClock() {
      const clock = el.querySelector(".hdc-clock");
      if (clock) {
        const n = /* @__PURE__ */ new Date();
        clock.textContent = `${pad22(n.getHours())}:${pad22(n.getMinutes())}:${pad22(n.getSeconds())}`;
      }
    }
    update();
    clockTimer = setInterval(tickClock, 1e3);
    refreshTimer = setInterval(update, opts.refreshInterval || 6e4);
    return {
      update,
      destroy() {
        clearInterval(clockTimer);
        clearInterval(refreshTimer);
      },
      getInfo() {
        return getInfo(opts);
      }
    };
  }
  function autoInit() {
    if (typeof document === "undefined") return;
    const script = document.currentScript;
    if (!script) return;
    const target = script.getAttribute("data-target");
    if (!target) return;
    const bool = (attr, def) => {
      const v = script.getAttribute(attr);
      return v == null ? def : v === "true";
    };
    const opts = {
      city: script.getAttribute("data-city") || scriptCityFromUrl(script) || void 0,
      compact: bool("data-compact", false),
      nikud: bool("data-nikud", false),
      showParsha: bool("data-parsha", true),
      showGregorian: bool("data-gregorian", true),
      showHoliday: bool("data-holiday", true),
      showOmer: bool("data-omer", false),
      showAftara: bool("data-aftara", false),
      orLPrefix: bool("data-or-l", true),
      separator: script.getAttribute("data-separator") || " | ",
      havdalahMinutes: parseInt(script.getAttribute("data-havdalah")) || 42,
      candleLightingMinutes: parseInt(script.getAttribute("data-candle-lighting")) || void 0,
      refreshInterval: parseInt(script.getAttribute("data-refresh")) || 6e4,
      className: script.getAttribute("data-class") || ""
    };
    const mode = script.getAttribute("data-mode");
    if (mode === "zmanim") {
      const zmOpts = {
        city: opts.city,
        dir: script.getAttribute("data-dir") || "rtl",
        theme: script.getAttribute("data-theme") || "dark",
        showNavbar: bool("data-navbar", true),
        showZmanim: bool("data-zmanim", true),
        showShabbat: bool("data-shabbat", true),
        showAftara: bool("data-aftara", true),
        showLearning: bool("data-learning", true),
        showHighlight: bool("data-highlight", true),
        havdalahMinutes: opts.havdalahMinutes,
        candleLightingMinutes: opts.candleLightingMinutes,
        refreshInterval: opts.refreshInterval,
        // learning cycles (all default false except dafYomi)
        dafYomi: bool("data-daf-yomi", true),
        yerushalmi: bool("data-yerushalmi", false),
        rambam: bool("data-rambam", false),
        mishnaYomit: bool("data-mishna-yomit", false),
        nachYomi: bool("data-nach-yomi", false),
        chofetzChaim: bool("data-chofetz-chaim", false),
        psalms: bool("data-psalms", false),
        tanya: bool("data-tanya", false),
        shemiratHaLashon: bool("data-shemirat-halashon", false),
        perekYomi: bool("data-perek-yomi", false),
        dafWeekly: bool("data-daf-weekly", false),
        yerushalmiSch: bool("data-yerushalmi-sch", false),
        rambam3: bool("data-rambam3", false),
        amudYomi: bool("data-amud-yomi", false),
        dafHalacha: bool("data-daf-halacha", false),
        arukhShulchan: bool("data-arukh-shulchan", false),
        kitzur: bool("data-kitzur", false),
        seferHaMitzvot: bool("data-sefer-hamitzvot", false)
      };
      const go = () => renderZmanim(target, zmOpts);
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", go);
      } else {
        go();
      }
    } else {
      const go = () => render(target, opts);
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", go);
      } else {
        go();
      }
    }
  }
  function scriptCityFromUrl(script) {
    try {
      const url = new URL(script.src);
      return url.searchParams.get("city") || url.hash.slice(1) || null;
    } catch {
      return null;
    }
  }
  var HebrewDateCDN = { getInfo, render, renderZmanim, CITIES, version: "3.0.0" };
  if (typeof window !== "undefined") window.HebrewDateCDN = HebrewDateCDN;
  autoInit();
  var index_default = HebrewDateCDN;
  return __toCommonJS(index_exports);
})();
