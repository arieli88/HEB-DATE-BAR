# hebrew-date-cdn

ספריית JavaScript עצמאית להצגת תאריך עברי עם מודעות לשקיעה, שבת, חגים, פרשת שבוע וספירת העומר.
כל הקוד (כולל `@hebcal/core` + `Zmanim`) מובנה בקובץ אחד — **ללא תלות חיצונית, עובד אופליין.**

## CDN — שימוש מיידי

```html
<div id="heb-date"></div>
<script src="https://cdn.jsdelivr.net/gh/arieli88/HEB-DATE-BAR@main/dist/hebrew-date.min.js"
        data-target="#heb-date"
        data-city="TLV">
</script>
```

**תוצאה:** `יום ראשון | ג׳ טבת תשפ״ז | 13.12.2026 | פרשת: ויגש`

> לחלופין, הורד את `dist/hebrew-date.min.js` ואחסן מקומית — הכל עובד בלי רשת.

## שימוש מהיר

```html
<!-- מצב מקוצר עם ניקוד וחגים -->
<div id="heb"></div>
<script src="hebrew-date.min.js"
        data-target="#heb"
        data-city="JLM"
        data-compact="true"
        data-nikud="true"
        data-holiday="true"
        data-omer="true"
        data-separator=" • ">
</script>
```

## בחירת עיר

העיר נקבעת לפי עדיפות:
1. `data-city="TLV"` על תג ה-script
2. Query param: `hebrew-date.min.js?city=TLV`
3. Hash: `hebrew-date.min.js#TLV`
4. ברירת מחדל: `TLV`

### קודי ערים

| קוד | עיר | קוד | עיר | קוד | עיר |
|-----|------|-----|------|-----|------|
| TLV | תל אביב | JLM | ירושלים | HFA | חיפה |
| PTQ | פתח תקווה | BSH | באר שבע | ELT | אילת |
| ASH | אשדוד | ASK | אשקלון | NET | נתניה |
| MOD | מודיעין | HOL | חולון | RMG | רמת גן |
| BNB | בני ברק | RHV | רחובות | HRZ | הרצליה |
| KSB | כפר סבא | RAN | רעננה | GVT | גבעתיים |
| BYM | בת ים | RAA | ראשון לציון | TBR | טבריה |
| SFD | צפת | AKK | עכו | KRM | כרמיאל |
| AFK | עפולה | LOD | לוד | YRH | ירוחם |
| ARD | ערד | NYK | ניו יורק | LDN | לונדון |
| PRS | פריז | | | | |

## הגדרות (data attributes)

| Attribute | ברירת מחדל | תיאור |
|-----------|-----------|--------|
| `data-city` | `TLV` | קוד עיר |
| `data-target` | — | CSS selector של אלמנט היעד |
| `data-compact` | `false` | מצב מקוצר (מוצ״ש, ע״ש, יום א׳) |
| `data-nikud` | `false` | הצגה עם ניקוד (טֵבֵת, וַיִּגַּשׁ) |
| `data-parsha` | `true` | הצג פרשת השבוע |
| `data-gregorian` | `true` | הצג תאריך לועזי |
| `data-holiday` | `true` | הצג שם חג |
| `data-omer` | `false` | הצג ספירת העומר |
| `data-or-l` | `true` | הצג "אור ל" בלילה |
| `data-separator` | ` \| ` | תו מפריד |
| `data-havdalah` | `42` | דקות אחרי שקיעה להבדלה |
| `data-candle-lighting` | `20` / `18` | דקות לפני שקיעה (ישראל / חו״ל) |
| `data-refresh` | `60000` | רענון אוטומטי (ms) |
| `data-class` | — | CSS class לאלמנט |

## API תכנותי

```html
<script src="hebrew-date.min.js"></script>
<script>
  // קריאה חד-פעמית
  const info = HebrewDateCDN.getInfo({ city: 'TLV', nikud: true });

  info.formatted          // "יום ראשון | ג׳ טֵבֵת תשפ״ז | 13.12.2026 | פרשת: וַיִּגַּשׁ"
  info.formattedCompact   // "יום א׳ | ג׳ טבת תשפ״ז | 13.12.2026 | ויגש"
  info.dayLabel           // "יום ראשון" / "שבת" / "מוצאי שבת" / "ערב שבת"
  info.hebrewDate         // "ג׳ טֵבֵת תשפ״ז"
  info.hebrewDateDisplay  // "אור לג׳ טֵבֵת תשפ״ז" (בלילה)
  info.gregorianDate      // "13.12.2026"
  info.parsha             // "וַיִּגַּשׁ"
  info.holiday            // "חנוכה: יום ח׳" | null
  info.omer               // 15 | null
  info.isShabbat          // true/false
  info.isMotzeiShabbat    // true/false
  info.isErevShabbat      // true/false
  info.isNight            // true/false (אחרי שקיעה)
  info.sunset             // "16:37"
  info.candleLighting     // "16:17" (בערב שבת) | null
  info.havdalah           // "17:19" (במוצ"ש) | null
  info.city               // { code: "TLV", name: "תל אביב" }

  // רינדור עם רענון אוטומטי (כל 60 שניות)
  const widget = HebrewDateCDN.render('#my-element', {
    city: 'JLM',
    compact: true
  });
</script>
```

## SPA — רענון ו-destroy

`render()` מריץ `setInterval` שמעדכן כל 60 שניות אוטומטית — **לא צריך רענון דף.**

באפליקציית SPA, כשהקומפוננטה נהרסת (ניווט לעמוד אחר), קרא ל-`destroy()` כדי לנקות את הטיימר:

```javascript
const widget = HebrewDateCDN.render('#hebrew-date', { city: 'JLM' });

// כשעוזבים את העמוד / הקומפוננטה:
widget.destroy();
```

**React:**
```jsx
useEffect(() => {
  const widget = HebrewDateCDN.render('#heb-date', { city: 'TLV' });
  return () => widget.destroy();
}, []);
```

**Vue:**
```javascript
mounted() {
  this.widget = HebrewDateCDN.render('#heb-date', { city: 'TLV' });
},
beforeUnmount() {
  this.widget.destroy();
}
```

> **הערה:** אם לא קוראים ל-`destroy()`, הטיימר ממשיך ברקע אבל לא קורס — סתם עבודה מיותרת.

## דסקטופ + מובייל

```html
<p class="desktop-only" id="hd-full"></p>
<p class="mobile-only" id="hd-compact"></p>

<script src="hebrew-date.min.js"></script>
<script>
  HebrewDateCDN.render('#hd-full', { city: 'TLV' });
  HebrewDateCDN.render('#hd-compact', { city: 'TLV', compact: true });
</script>
```

## בנייה מחדש

```bash
npm install
node build.js
# → dist/hebrew-date.min.js (175KB)
# → dist/hebrew-date.js (unminified)
```

## מבוסס על

- [`@hebcal/core`](https://github.com/hebcal/hebcal-es6) — חישובי לוח עברי, שקיעה (Zmanim), פרשיות וחגים
- כל החישובים ההלכתיים (תאריך עברי, שקיעה אסטרונומית, ספירת העומר) מגיעים מ-hebcal — אותה ספרייה שמפעילה את hebcal.com

## רישיון

MIT
