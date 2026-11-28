// Language helpers: content, UI strings and URLs for Hebrew (default) and English.
import * as he from './site.js';
import * as en from './site.en.js';

export const content = { he, en };

export const routes = {
  he: {
    home: '/', services: '/#services', industries: '/#industries', about: '/#about', clients: '/#clients',
    contact: '/#contact', careers: '/דרושים/', a11y: '/הצהרת-נגישות/', privacy: '/מדיניות-פרטיות/', thanks: '/תודה/',
    service: (s) => `/${s.slug}/`, industry: (i) => `/תעשיות/${i.slug}/`,
  },
  en: {
    home: '/en/', services: '/en/#services', industries: '/en/#industries', about: '/en/#about', clients: '/en/#clients',
    contact: '/en/#contact', careers: '/en/careers/', a11y: '/en/accessibility/', privacy: '/en/privacy/', thanks: '/en/thank-you/',
    service: (s) => `/en/services/${s.slug}/`, industry: (i) => `/en/industries/${i.slug}/`,
  },
};

// Twin page in the other language, by route key or by shared id.
export const twin = (lang, key, id) => {
  const other = lang === 'he' ? 'en' : 'he';
  if (key === 'service') return routes[other].service(content[other].services.find((s) => s.id === id));
  if (key === 'industry') return routes[other].industry(content[other].industries.find((s) => s.id === id));
  return routes[other][key] || routes[other].home;
};

export const ui = {
  he: {
    dir: 'rtl', locale: 'he_IL', back: '→', fwd: '←', skip: 'דילוג לתוכן', menu: 'תפריט', closeMenu: 'סגירה', mCall: 'חייגו', mWa: 'וואטסאפ', mMail: 'מייל', mLang: 'English', mainNav: 'ניווט ראשי', crumbs: 'פירורי לחם',
    home: 'דף הבית', cta: 'לשיחת היכרות', otherLang: 'EN', otherLangName: 'English', toTop: 'למעלה', toTopLabel: 'חזרה לראש העמוד',
    siteTitle: 'Enginity | ניהול פרויקטים ותכנון הנדסי למעבדות וחדרים נקיים',
    acc: { btn: 'תפריט נגישות', title: 'נגישות', size: 'גודל טקסט', smaller: 'הקטנת טקסט', bigger: 'הגדלת טקסט', contrast: 'ניגודיות גבוהה', mono: 'גווני אפור', links: 'הדגשת קישורים', font: 'גופן קריא', spacing: 'ריווח טקסט', still: 'עצירת אנימציות', cursor: 'סמן גדול', focus: 'הדגשת פוקוס', reset: 'איפוס הגדרות', statement: 'הצהרת נגישות', close: 'סגירה' },
    nav: { about: 'מי אנחנו', disciplines: 'כל המקצועות', services: 'מה אנחנו נותנים', industries: 'תעשיות', clients: 'לקוחות', contact: 'צור קשר' },
    rail: { top: 'פתיחה', about: 'מי אנחנו', disciplines: 'כל המקצועות', services: 'מה אנחנו נותנים', industries: 'תעשיות', clients: 'לקוחות', contact: 'צור קשר' },
    railLabel: 'ניווט מהיר בין חלקי הדף',
    heroEyebrow: 'ניהול פרויקטים · תכנון הנדסי · ולידציה',
    heroTitle: ['מביאים פרויקטים מורכבים ', 'לקו הסיום', 'בדיוק, באחריות ובשקיפות.'],
    heroLead: 'ניהול פרויקטים ותכנון הנדסי למעבדות, חדרים נקיים, מפעלי פיילוט, מתחמי ייצור ומרכזים לוגיסטיים. כל המקצועות, כתובת אחת — מהשטח הריק ועד המסירה.',
    heroBtn: 'מי אנחנו', heroBtn2: 'דברו איתנו', scroll: 'גללו',
    s1: '02 — כל המקצועות', statement: 'הקמת מעבדה או חדר נקי נוגעת בעשרות מקצועות. בשלב התכנון אנחנו מרכזים את כולם תחתינו — כתובת אחת, ניהול אחד, ומתקן שעובד מהיום הראשון.', hl: 'כתובת אחת', discLabel: 'המקצועות שאנחנו מנהלים',
    stats: [['שנות ניסיון', 20, '+'], ['לקוחות ושותפים', 60, '+'], ['תעשיות', 8, ''], ['כתובת אחת לכל המקצועות', 1, '']],
    s2: '03 — מה אנחנו נותנים', svcTitle: 'מה אנחנו נותנים.', svcLead: 'ליווי מלא לאורך כל הפרויקט — או רק בשלב שבו צריך אותנו.', details: 'לפרטים',
    s3: '01 — מי אנחנו', aboutTitle: 'יותר מ-20 שנה של פרויקטים שעובדים מהיום הראשון.',
    aboutText: 'ניהול פרויקטים הנדסיים, הובלת צוותים, ולידציות, הקמה והתאמה של מעבדות — ביולוגיות, כימיות ואלקטרוניקה — מתחמי ייצור, חדרים נקיים ומשרדים. מאפיון ותכנון, דרך רכש ציוד ומערכות תומכות, ועד הפעלות, בדיקות והתאמה לרגולציה: מקומית, GMP ו-FDA.',
    values: ['שותפות', 'מקצועיות', 'יושרה', 'אמינות'],
    why: [['מקשיבים', 'כדי לממש את הציפיות והדרישות שלכם — ולבנות שותפות שמובילה להצלחה.'], ['מצוינות בלי פשרות', 'כל עשייה שלנו באיכות הגבוהה ביותר.'], ['היכרות עם קלינטק', 'היכרות מעמיקה עם עולם הקלינטק על כל גווניו.'], ['תשתיות וציוד תהליכי', 'ניסיון רב במערכות תומכות ובציוד תהליכי.']],
    s4: '04 — תעשיות', indTitle: 'תעשיות שבהן אין מקום לטעות.', indLead: 'סביבות מבוקרות, רגולציה מחמירה וציוד תהליכי מורכב. זה המגרש שלנו.', indGo: 'לעמוד התעשייה',
    s5: '05 — לקוחות', clTitle: 'סומכים עלינו.', clLead: 'מסטארט־אפים בשלב הפיילוט ועד חברות ציבוריות, מוסדות אקדמיים ומשרד הביטחון.', pause: 'עצירה', play: 'הפעלה', clCount: 'חברות וארגונים שעבדנו איתם', clMore: 'הצגת כל הלקוחות', clLess: 'הצגת פחות',
    contactEyebrow: 'צור קשר', contactTitle: ['יש לכם פרויקט על השולחן?', 'בואו נדבר.'], contactLead: 'ספרו לנו בקצרה על המתקן, לוחות הזמנים והאתגר, ונחזור אליכם.',
    f: { name: 'שם מלא', company: 'חברה', phone: 'טלפון', email: 'אימייל', msg: 'על הפרויקט', send: 'שליחה', honeypot: 'אל תמלאו שדה זה' },
    dl: { tel: 'טלפון', wa: 'וואטסאפ', waText: 'שלחו לנו הודעה', mail: 'מייל', addr: 'כתובת' },
    ctaBand: 'יש לכם פרויקט על השולחן? בואו נדבר.',
    footTag: 'ניהול פרויקטים ותכנון הנדסי למעבדות, חדרים נקיים ומתחמי ייצור.', rights: 'כל הזכויות שמורות.', a11y: 'הצהרת נגישות', privacy: 'מדיניות פרטיות',
    foot: { social: 'רשתות חברתיות', careers: 'דרושים', legal: 'מידע משפטי' },
    careers: { title: 'בואו לבנות איתנו.', lead: 'אנחנו תמיד שמחים להכיר מהנדסים ומנהלי פרויקטים שאוהבים פרויקטים מורכבים — מעבדות, חדרים נקיים ומתקני ייצור. השאירו פרטים ונחזור אליכם.', role: 'תחום / תפקיד מבוקש', years: 'שנות ניסיון', linkedin: 'קישור לפרופיל LinkedIn', about: 'ספרו לנו על עצמכם', send: 'שליחת פרטים', roles: ['ניהול פרויקטים', 'הנדסה', 'ולידציה', 'תיעוד', 'אחר'], pick: 'בחרו…' },
    svc: { eyebrow: 'שירות', why: 'למה זה חשוב.', deliverEyebrow: 'מה מקבלים', deliver: 'מה כולל השירות.', faq: 'שאלות נפוצות.', related: 'שירותים נוספים', backAll: 'חזרה לכל השירותים', crumb: 'מה אנחנו נותנים' },
    ind: { eyebrow: 'תעשייה', diffEyebrow: 'מה מיוחד בתחום', diff: 'מה חשוב בתחום.', diffLead: 'הדרישות האלה נקבעות כבר באפיון. מי שמגלה אותן בשלב הביצוע — משלם כפול.', helpEyebrow: 'איך אנחנו עוזרים', help: 'השירותים שלנו, בהקשר שלכם.', backAll: 'חזרה לכל התעשיות', crumb: 'תעשיות', cta: (t) => `מתכננים מתקן ל${t}? נתחיל מהדרישות.` },
  },
  en: {
    dir: 'ltr', locale: 'en_US', back: '←', fwd: '→', skip: 'Skip to content', menu: 'Menu', closeMenu: 'Close', mCall: 'Call', mWa: 'WhatsApp', mMail: 'Email', mLang: 'עברית', mainNav: 'Main navigation', crumbs: 'Breadcrumbs',
    home: 'Home', cta: 'Book an intro call', otherLang: 'עב', otherLangName: 'עברית', toTop: 'Top', toTopLabel: 'Back to top',
    siteTitle: 'Enginity | Engineering Project Management for Labs & Cleanrooms',
    acc: { btn: 'Accessibility menu', title: 'Accessibility', size: 'Text size', smaller: 'Smaller text', bigger: 'Larger text', contrast: 'High contrast', mono: 'Grayscale', links: 'Highlight links', font: 'Readable font', spacing: 'Text spacing', still: 'Stop animations', cursor: 'Large cursor', focus: 'Focus highlight', reset: 'Reset settings', statement: 'Accessibility statement', close: 'Close' },
    nav: { about: 'Who we are', disciplines: 'All disciplines', services: 'What we do', industries: 'Industries', clients: 'Clients', contact: 'Contact' },
    rail: { top: 'Intro', about: 'Who we are', disciplines: 'All disciplines', services: 'What we do', industries: 'Industries', clients: 'Clients', contact: 'Contact' },
    railLabel: 'Quick section navigation',
    heroEyebrow: 'Project management · Engineering design · Validation',
    heroTitle: ['We bring complex projects to the ', 'finish line', 'with precision, accountability and transparency.'],
    heroLead: 'Project management and engineering design for labs, cleanrooms, pilot plants, production facilities and logistics centers. Every discipline, one address — from empty shell to handover.',
    heroBtn: 'Who we are', heroBtn2: 'Talk to us', scroll: 'Scroll',
    s1: '02 — All disciplines', statement: 'Building a lab or cleanroom involves dozens of disciplines. In the design phase we bring them all under our roof — one address, one management, and a facility that works from day one.', hl: 'one address', discLabel: 'The disciplines we manage',
    stats: [['Years of experience', 20, '+'], ['Clients & partners', 60, '+'], ['Industries', 8, ''], ['Address for every discipline', 1, '']],
    s2: '03 — What we do', svcTitle: 'What we do.', svcLead: 'Full support across the whole project — or just at the stage where you need us.', details: 'Details',
    s3: '01 — Who we are', aboutTitle: 'Over 20 years of projects that work from day one.',
    aboutText: 'Engineering project management, team leadership, validation, building and adapting labs — biological, chemical and electronics — production facilities, cleanrooms and offices. From definition and design, through procurement of equipment and support systems, to commissioning, testing and regulatory compliance: local, GMP and FDA.',
    values: ['Partnership', 'Professionalism', 'Integrity', 'Reliability'],
    why: [['We listen', 'To deliver on your expectations and requirements — and build a partnership that leads to success.'], ['Excellence, no compromise', 'Everything we do is to the highest quality.'], ['Clean-tech know-how', 'Deep familiarity with clean-tech in all its forms.'], ['Infrastructure & process equipment', 'Extensive experience with support systems and process equipment.']],
    s4: '04 — Industries', indTitle: 'Industries with no room for error.', indLead: 'Controlled environments, strict regulation and complex process equipment. This is our field.', indGo: 'Industry page',
    s5: '05 — Clients', clTitle: 'Trusted by.', clLead: 'From start-ups at pilot stage to public companies, academic institutions and the Ministry of Defense.', pause: 'Pause', play: 'Play', clCount: 'companies and organisations we have worked with', clMore: 'Show all clients', clLess: 'Show fewer',
    contactEyebrow: 'Contact', contactTitle: ['Have a project on the table?', 'Let’s talk.'], contactLead: 'Tell us briefly about the facility, the timeline and the challenge, and we’ll get back to you.',
    f: { name: 'Full name', company: 'Company', phone: 'Phone', email: 'Email', msg: 'About the project', send: 'Send', honeypot: 'Leave this field empty' },
    dl: { tel: 'Phone', wa: 'WhatsApp', waText: 'Send us a message', mail: 'Email', addr: 'Address' },
    ctaBand: 'Have a project on the table? Let’s talk.',
    footTag: 'Project management and engineering design for labs, cleanrooms and production facilities.', rights: 'All rights reserved.', a11y: 'Accessibility', privacy: 'Privacy policy',
    foot: { social: 'Social', careers: 'Careers', legal: 'Legal' },
    careers: { title: 'Build with us.', lead: 'We are always glad to meet engineers and project managers who love complex projects — labs, cleanrooms and production facilities. Leave your details and we’ll be in touch.', role: 'Area / role of interest', years: 'Years of experience', linkedin: 'LinkedIn profile link', about: 'Tell us about yourself', send: 'Send details', roles: ['Project management', 'Engineering', 'Validation', 'Documentation', 'Other'], pick: 'Choose…' },
    svc: { eyebrow: 'Service', why: 'Why it matters.', deliverEyebrow: 'What you get', deliver: 'What’s included.', faq: 'FAQ.', related: 'More services', backAll: 'Back to all services', crumb: 'What we do' },
    ind: { eyebrow: 'Industry', diffEyebrow: 'What makes it different', diff: 'What matters in this field.', diffLead: 'These requirements are set at definition. Discover them during construction — and you pay twice.', helpEyebrow: 'How we help', help: 'Our services, in your context.', backAll: 'Back to all industries', crumb: 'Industries', cta: (t) => `Planning a ${t.toLowerCase()} facility? Let’s start with the requirements.` },
  },
};

export const companyAddress = { he: 'דרך הכרמים 4, בני עטרות', en: '4 Derech HaKramim, Bnei Atarot, Israel' };
