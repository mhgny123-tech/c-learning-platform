# Active Theory Inspired Site

מסמך זה כולל שני דברים:

1. תיאור מקצועי מלא של האתר שנבנה
2. `Prompt` מקצועי מוכן להדבקה לכלי כמו `Codex / Claude Code / Antigravity`

המסמך מותאם לפרויקט הקיים:

- שם הפרויקט: `C# التعليمية`
- סוג הפרויקט: `plain HTML + CSS + vanilla JavaScript`
- שפת תוכן: `Arabic RTL` עם מיקרו־קופי טכני באנגלית
- קובץ כניסה ראשי: `index.html`

---

## 1. תיאור מקצועי של האתר שנבנה

### תיאור קצר

האתר הוא פלטפורמת למידה אינטראקטיבית ל־`C#`, שנבנתה כחוויית `immersive learning system` בהשראת אתרי `Active Theory`, אך מותאמת לעולם חינוכי-טכנולוגי.  
במקום אתר ליניארי רגיל, המערכת בנויה כמו `mission-based command interface`:

- דף בית אחד משמש `mission index`
- כל עמוד הוא תחנה ברצף למידה ברור
- קיימת שכבת motion, ambient, cyber, ו־3D שנועדה לתמוך בחוויה ולא להחליף את התוכן

### הרעיון החווייתי

האתר נראה ומתנהג כמו שילוב של:

- `cyber learning command center`
- `future lab interface`
- `interactive academic showcase`

המטרה אינה רק להרשים ויזואלית, אלא גם לייצר תחושת עומק, היררכיה, קצב, ורצף למידה ברור.

### רצף הניווט

רצף המערכת:

`index → unit → ai → lab3d → assess → about`

כל עמוד משרת תפקיד שונה:

- `index.html`  
  שער כניסה ראשי בסגנון `mission dashboard`

- `unit.html`  
  יחידת הלימוד עצמה עם רצף פדגוגי

- `ai.html`  
  עוזר הבנה מבוסס AI, לא כלי "העתקה"

- `lab3d.html`  
  מרחב יישום ותרגול בסגנון sandbox

- `assess.html`  
  הערכה, משוב, ורמזים

- `about.html`  
  דף הסבר על הפרויקט, הצוות והרציונל

### הזהות הוויזואלית

השפה הגרפית בנויה על:

- רקע כהה עמוק
- משטחים שקופים למחצה
- טיפוגרפיה טכנולוגית נקייה
- מונוספייס לאזורים מערכתיים
- `glow` עדין
- micro-interactions מדויקים
- motion קולנועי ולא "משחקי"

### האלמנטים החווייתיים שכבר קיימים

- `boot loader` בכניסה
- מעברי עמודים בסגנון cinematic transition
- `custom cursor`
- `magnetic hover`
- `glitch typography`
- `section telemetry`
- ambient cyber background
- `Three.js` objects ברקע באזורים נבחרים
- `Ambient ON/OFF` toggle
- כיבוי אוטומטי של אפקטים כבדים במובייל או ב־`prefers-reduced-motion`

### מה מבדיל את האתר מאתר לימודי רגיל

- הוא לא מציג רק תוכן, אלא בונה `experience frame`
- הוא לא מסתפק בעיצוב, אלא יוצר תחושת מערכת
- הוא לא בנוי כעמודים מנותקים, אלא כזרימת למידה רציפה
- הוא לא משתמש ב־3D כטריק, אלא כרקע אווירתי מבוקר

---

## 2. ארכיטקטורת הקבצים

### קבצי HTML

```text
index.html
unit.html
ai.html
assess.html
lab3d.html
about.html
```

### קבצי CSS

```text
assets/css/style.css
assets/css/unit.css
assets/css/ai.css
assets/css/assess.css
assets/css/lab3d.css
assets/css/futuristic-theme.css
assets/css/cybersecurity-theme.css
assets/css/immersive-entry.css
assets/css/active-theory-overhaul.css
```

### קבצי JS

```text
assets/js/app.js
assets/js/three-scene.js
assets/js/unit.js
assets/js/ai.js
assets/js/assess.js
assets/js/lab3d.js
assets/js/about.js
assets/js/openai-client.js
assets/js/config.js
assets/js/config.example.js
```

### חלוקת אחריות

- `style.css`  
  שכבת בסיס כללית

- `unit.css / ai.css / assess.css / lab3d.css`  
  שכבות עיצוב ספציפיות לכל עמוד

- `futuristic-theme.css`  
  שכבת future/command visual language

- `cybersecurity-theme.css`  
  שכבת cyber tone, HUD, terminal feel

- `immersive-entry.css`  
  שכבת motion, preloader, transitions, cursor effects

- `active-theory-overhaul.css`  
  שכבת האיחוד הסופית: tokens, typography, buttons, cards, forms, polish

- `app.js`  
  orchestration של theme, transitions, ambient, cursor, telemetry, navigation

- `three-scene.js`  
  שכבת 3D WebGL המופעלת רק אם המכשיר מתאים

---

## 3. תקציר טכני של הקוד

### דוגמת Head בסיסי

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&family=JetBrains+Mono:wght@400;500;700&family=Heebo:wght@300;400;500;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/futuristic-theme.css">
<link rel="stylesheet" href="assets/css/cybersecurity-theme.css">
<link rel="stylesheet" href="assets/css/immersive-entry.css">
<link rel="stylesheet" href="assets/css/active-theory-overhaul.css">
```

### דוגמת Tokens

```css
:root {
  --color-black: #000000;
  --color-neutral-10: #161616;
  --color-neutral-20: #272727;
  --color-neutral-40: #363636;
  --color-neutral-90: #cccccc;
  --color-white: #ffffff;

  --color-accent-50: #1a6dea;
  --color-accent-60: #3787ff;
  --color-accent-80: #79aeff;
  --color-accent-glow: #00ffff;

  --bg-primary: var(--color-black);
  --bg-surface: var(--color-neutral-10);
  --bg-elevated: var(--color-neutral-20);

  --font-primary: "Space Grotesk", "Heebo", "IBM Plex Sans Arabic", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Heebo", "Courier New", monospace;

  --ease-signature: cubic-bezier(0.17, 0.4, 0.02, 0.99);
  --duration-base: 300ms;
  --duration-cinematic: 800ms;
}
```

### דוגמת אתחול JS מרכזי

```js
document.addEventListener('DOMContentLoaded', () => {
  initPageSignature();
  initTheme();
  initAmbientPreferenceControl();
  initImmersiveEntry();
  initAmbientScene();
  init3DExperience();
  initExperientialUI();
  initCyberSecurityUI();
  initNavigation();
  initScrollAnimations();
});
```

### דוגמת Performance Gate ל־Ambient / 3D

```js
function canRenderAmbientExperience() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    && window.innerWidth >= 768
    && ((window.devicePixelRatio || 1) * window.innerWidth * window.innerHeight) <= 8000000
    && localStorage.getItem('ambientPreference') !== 'off';
}
```

---

## 4. תיאור Product-Level להצגה

אפשר להשתמש בפסקה הזו כמו שהיא מול מרצה או ב־README:

> האתר `C# التعليمية` הוא מערכת למידה אינטראקטיבית שנבנתה כחוויית דיגיטל immersive בהשראת Active Theory, אך מותאמת לעולם פדגוגי. במקום אתר עמודים רגיל, נבנה `mission-driven learning interface` שבו דף הבית משמש לוח שליטה, וכל עמוד הוא שכבת התקדמות במסלול הלמידה: הבנה, AI, יישום, הערכה ורפלקציה. השפה החזותית משלבת טיפוגרפיה טכנולוגית, motion קולנועי, שכבת ambient cyber ו־3D מבוקר, תוך שמירה על ביצועים, נגישות ותוכן לימודי מלא.

---

## 5. Prompt מקצועי מוכן להדבקה

הקטע הבא הוא `prompt` מקצועי באנגלית, מוכן להדבקה בכלי AI קודיים.

```text
You are a senior creative frontend engineer and immersive web designer.

Your task is to build or continue refining an existing educational website called:
"C# التعليمية"

The project is a plain HTML + CSS + vanilla JavaScript website.
The main entry file is: index.html
The primary language is Arabic RTL, with some English technical labels.

Your mission is to create a content-preserving, premium visual system inspired by Active Theory, while keeping the site usable as a real learning product.

NON-NEGOTIABLE RULES
- Do not change the textual content.
- Do not translate, rewrite, shorten, or improve any copy.
- Do not change routes or file names that affect navigation.
- Do not change the semantic document structure unless a purely visual wrapper is required.
- Do not remove learning flow pages.
- Do not break RTL support.

PROJECT GOAL
Turn the website into an immersive cyber-learning experience that feels like:
- a future command center
- a cinematic academic interface
- a premium interactive learning product

The site must feel inspired by Active Theory in atmosphere, motion, hierarchy, and immersion, but it must still remain:
- readable
- performant
- pedagogically structured
- not visually noisy

CORE EXPERIENCE
The site structure is:
- index.html = mission dashboard / single entry point
- unit.html = guided learning unit
- ai.html = AI understanding console
- lab3d.html = sandbox / applied coding lab
- assess.html = smart assessment layer
- about.html = project dossier

VISUAL DIRECTION
Use the following identity:
- dark cinematic background
- subtle neon blue / cyan accent system
- premium glass panels
- strong typography hierarchy
- mono labels for system/UI signals
- cinematic transitions
- subtle glow, not gamer neon overload
- custom cursor
- magnetic hover
- glitch typography only on key hero titles
- ambient background layer only when device performance allows

TYPOGRAPHY
Use:
- Space Grotesk for primary UI and headlines
- JetBrains Mono for technical UI, code, labels
- Heebo and IBM Plex Sans Arabic as RTL-capable fallbacks

DESIGN SYSTEM REQUIREMENTS
Create or preserve a single final token layer that defines:
- colors
- typography
- spacing
- radius
- borders
- shadows
- motion timing
- easing curve

Use a signature easing:
cubic-bezier(0.17, 0.4, 0.02, 0.99)

UI COMPONENT RULES
Restyle the following without changing their meaning:
- top navigation
- hero sections
- mission cards
- dashboard panels
- buttons
- forms
- code blocks
- assessment cards
- AI chat surfaces
- lab UI panels
- footer sections

Buttons should feel like premium system controls:
- pill shape
- mono labels
- subtle border
- hover glow

Cards should feel like:
- glass command panels
- elevated surfaces
- subtle border and depth

MOTION
Apply two motion families:
- interface motion: 120–300ms, precise
- cinematic motion: 400–800ms, signature easing

Respect prefers-reduced-motion.

AMBIENT / 3D LAYER
You may use ambient background visuals and WebGL/Three.js only if:
- screen width >= 768px
- prefers-reduced-motion is off
- device pixel load is not too high
- user did not disable ambient mode

All ambient layers must:
- be behind content
- never block reading
- never reduce contrast
- be toggleable with a single ON/OFF control

PERFORMANCE CONSTRAINTS
- No heavy effect should run on mobile by default
- No effect should block initial render
- All animations should degrade gracefully
- Keep console clean except harmless third-party warnings if unavoidable

ACCESSIBILITY
- Preserve keyboard navigation
- Preserve visible focus states
- Preserve skip link
- Preserve heading hierarchy
- Preserve RTL behavior
- Never uppercase Arabic or Hebrew content

DELIVERABLES
1. A final visual system that unifies the whole site
2. Clean token-based CSS architecture
3. Strong, cinematic homepage
4. Consistent headers and panels across all pages
5. Performance-gated ambient/3D layer
6. Clean typography and code styling
7. A concise summary of changed files and what was improved

EXECUTION STYLE
- Work directly in the existing project
- Prefer adding one final override layer instead of rewriting everything blindly
- Reuse existing content and structure
- Preserve current routes and functionality
- Avoid unnecessary dependencies unless there is a clear payoff

When finished, report:
- files changed
- what was visually improved
- what interaction systems were added or refined
- what performance safeguards were implemented
```

---

## 6. Prompt נוסף אם רוצים לבנות מאפס

אם רוצים לא רק לשפר את האתר אלא לבנות אותו מחדש מהתחלה, אפשר להשתמש בגרסה הקצרה הזו:

```text
Build a premium immersive educational website for learning C# in Arabic RTL.

The site should have:
- a single cinematic homepage as a mission dashboard
- a guided learning unit page
- an AI explanation page
- a coding sandbox page
- an assessment page
- a project/about page

The visual direction should be inspired by Active Theory:
- dark cinematic interface
- premium glass surfaces
- large typographic hierarchy
- custom cursor
- magnetic hover
- subtle glitch headings
- ambient cyber background
- optional 3D only on capable devices

Do not make it look like a gaming site.
It must feel:
- scientific
- premium
- controlled
- educational
- futuristic

Typography:
- Space Grotesk
- JetBrains Mono
- Heebo / IBM Plex Sans Arabic as fallback

Tech:
- plain HTML + CSS + vanilla JavaScript
- performance-first
- responsive
- RTL-safe
- accessible

Preserve the learning flow:
index → unit → ai → lab → assess → about
```

---

## 7. סיכום קצר

אם אתה צריך עכשיו משהו אחד בלבד, השתמש בזה:

- אם אתה רוצה להציג את הפרויקט: קח את סעיפים `1` ו־`4`
- אם אתה רוצה להמשיך לפתח עם AI: קח את סעיף `5`
- אם אתה רוצה rebuild: קח את סעיף `6`

