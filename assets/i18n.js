// Site translations. French lives in the HTML itself (it is the default and what search
// engines read); this file holds Arabic and English, plus the strings site.js shows.
// Elements opt in with data-i18n (text), data-i18n-html (trusted markup below),
// data-i18n-alt / data-i18n-placeholder (attributes) and data-shot (screenshot name).

const STRINGS = {
  fr: {
    errDigits: 'Chiffres uniquement.',
    errLength: 'Un numéro CCP a 10 chiffres au maximum.',
    copied: 'Copié',
    copyFailed: 'Copie impossible',
    copyRip: 'Copier le RIP',
    copyCcp: 'Copier CCP et clé',
  },

  ar: {
    title: 'مفتاح CCP و RIP: إضافة لمتصفحَي Chrome و Edge',
    termsTitle: 'شروط الاستخدام والخصوصية: مفتاح CCP و RIP',
    metaDesc: 'احسب مفتاح CCP و RIP لأي حساب في بريد الجزائر، وتحقق من RIP قبل التحويل، واحفظ حساباتك. إضافة مجانية، وكل شيء يبقى على حاسوبك.',
    brand: 'مفتاح CCP و RIP',
    navExt: 'الإضافة',
    navInstall: 'التثبيت',
    navData: 'بياناتك',
    navTerms: 'الشروط',
    h1: 'مفتاح CCP و RIP، بدون أخطاء.',
    lead: 'إضافة لمتصفحك تحسب مفتاح CCP و RIP لأي حساب في بريد الجزائر، وتتحقق من RIP قبل أي تحويل، وتُبقي حساباتك على بُعد نقرة.',
    dlBtn: 'تحميل لـ Chrome و Edge <small>ملف zip، ‏170 ك.ب</small>',
    howInstall: 'طريقة التثبيت',
    fine: 'مجانية، الإصدار 0.1.0. تعمل أيضاً على Brave و Opera.',
    demoHead: 'تجربة مباشرة',
    demoLabel: 'رقم حساب CCP',
    copyRip: 'نسخ RIP',
    copyCcp: 'نسخ CCP والمفتاح',
    stampLabel: 'مفتاح CCP',
    demoNote: 'هذا الموقع لا يرسل أي شيء ولا يحفظه.',
    extH2: 'دائماً على بُعد نقرة، في شريط المتصفح',
    extIntro: 'ثلاث علامات تبويب، بالعربية أو الفرنسية أو الإنجليزية.',
    shot1Alt: 'تبويب «حساب»: رقم CCP 12345678 يعطي المفتاح 28 و RIP 007 99999 0012345678 03.',
    shot1Cap: '<strong>حساب</strong>اكتب رقم CCP: يظهر المفتاح و RIP الكامل جاهزَين للنسخ.',
    shot2Alt: 'تبويب «تحقق»: RIP ملصوق يظهر صحيحاً مع رقم CCP ومفتاحه.',
    shot2Cap: '<strong>تحقق</strong>الصق RIP قبل التحويل: يُكتشف أي خطأ في الكتابة فوراً.',
    shot3Alt: 'تبويب «حساباتي»: قائمة حسابات محفوظة مع RIP وزر لنسخه.',
    shot3Cap: '<strong>حساباتي</strong>احفظ حساباتك باسم، وانسخ RIP الخاص بها بنقرة.',
    instH2: 'التثبيت في دقيقتين',
    instIntro: 'الإضافة ليست بعد على متجر Chrome الإلكتروني. إلى ذلك الحين، تُثبَّت يدوياً.',
    step1: '<strong>حمّل ملف ‎.zip</strong><p><a href="downloads/ccp-dz-chrome-0.1.0.zip" download>ccp-dz-chrome-0.1.0.zip</a></p>',
    step2: '<strong>فُكّ ضغطه</strong><p>انقر بالزر الأيمن على الملف، ثم «استخراج الكل». احتفظ بالمجلد الناتج: المتصفح يستعمله.</p>',
    step3: '<strong>افتح صفحة الإضافات</strong><p>اكتب عنوان متصفحك في شريط العنوان (انظر الجدول).</p>',
    step4: '<strong>فعّل «وضع المطوّر»</strong><p>زر تبديل في أعلى صفحة الإضافات في Chrome، وفي القائمة الجانبية في Edge.</p>',
    step5: '<strong>انقر على «تحميل إضافة غير مضغوطة»</strong><p>اختر المجلد الذي فككت ضغطه، ثم ثبّت الإضافة في الشريط عبر أيقونة قطعة الأحجية.</p>',
    browsersTitle: 'عنوان صفحة الإضافات',
    soon: 'قريباً',
    browsersNote: 'قد يعرض المتصفح تنبيهاً بخصوص الإضافات في وضع المطوّر: هذا عادي لإضافة مثبّتة من خارج المتجر.',
    dataH2: 'بياناتك تبقى على حاسوبك',
    data1: 'لا نجمع أي شيء. لا حساب تُنشئه، ولا خادم، ولا إحصائيات.',
    data2: 'الحسابات التي تحفظها تُخزَّن في متصفحك، على جهازك. حذف الإضافة يحذفها أيضاً.',
    dataLink: 'اقرأ شروط الاستخدام',
    dataLi1: 'إذن واحد فقط: التخزين المحلي.',
    dataLi2: 'لا حاجة للإنترنت للحساب أو التحقق.',
    dataLi3: 'لا ملفات تعريف ارتباط، ولا إعلانات، ولا تتبّع.',
    foot: 'مفتاح CCP و RIP غير تابع لبريد الجزائر. تحقق دائماً من RIP قبل أي تحويل.',
    footLink: 'شروط الاستخدام',
    backHome: 'العودة إلى الصفحة الرئيسية',
    errDigits: 'أرقام فقط.',
    errLength: 'رقم CCP لا يتجاوز 10 أرقام.',
    copied: 'تم النسخ',
    copyFailed: 'تعذّر النسخ',
    termsH1: 'شروط الاستخدام والخصوصية',
    termsUpdated: 'آخر تحديث: 10 ديسمبر 2026',
    termsBody: `
      <p>تنطبق هذه الشروط على إضافة المتصفح «مفتاح CCP و RIP» وعلى هذا الموقع. بتثبيتك الإضافة أو استعمالها، فإنك تقبلها.</p>
      <h2>ما تفعله الإضافة</h2>
      <p>تحسب مفتاح CCP و RIP لحساب في بريد الجزائر انطلاقاً من رقمه، وتتحقق من صحة RIP، وتتيح لك حفظ حسابات لنسخ RIP الخاص بها لاحقاً.</p>
      <h2>لا نجمع أي بيانات</h2>
      <ul>
        <li>لا نجمع ولا نرسل ولا نبيع ولا نشارك أي بيانات شخصية.</li>
        <li>لا يوجد حساب مستخدم، ولا خادم، ولا إحصائيات استعمال، ولا إعلانات، ولا تتبّع.</li>
        <li>كل العمليات الحسابية تتم على جهازك، دون اتصال بالإنترنت.</li>
      </ul>
      <h2>أين تُحفظ حساباتك</h2>
      <p>الحسابات التي تختار حفظها (الاسم ورقم CCP) تُخزَّن فقط في مساحة التخزين المحلية لمتصفحك، على حاسوبك. لا تتم مزامنتها ولا نصل إليها أبداً. يمكنك حذفها واحداً تلو الآخر من تبويب «حساباتي». إلغاء تثبيت الإضافة يحذفها كلها.</p>
      <h2>الأذونات</h2>
      <p>لا تطلب الإضافة سوى إذن واحد: <code>storage</code>، لحفظ حساباتك ولغتك على جهازك. لا تقرأ الصفحات التي تزورها.</p>
      <h2>هذا الموقع</h2>
      <p>هذا الموقع مستضاف على GitHub Pages. لا يستعمل ملفات تعريف الارتباط ولا أدوات إحصاء، ولا تحفظ حاسبته أي شيء. يحفظ فقط اختيارك للّغة في متصفحك. قد يحتفظ GitHub بسجلات تقنية، مثل عناوين IP، وفق <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">بيان الخصوصية</a> الخاص به.</p>
      <h2>لا ضمان</h2>
      <p>الإضافة مقدَّمة مجاناً «كما هي». تم التحقق من الصيغ على حسابات حقيقية، لكننا لا نضمن دقة النتائج في كل الحالات. تحقق دائماً من RIP لدى صاحبه أو لدى بريد الجزائر قبل أي تحويل. لسنا مسؤولين عن أي تحويل خاطئ أو خسارة أو ضرر ناتج عن استعمال الإضافة أو هذا الموقع.</p>
      <h2>لا انتماء</h2>
      <p>«مفتاح CCP و RIP» مشروع مستقل. ليس تابعاً لبريد الجزائر ولا معتمداً من طرفها. أسماء بريد الجزائر و CCP و BaridiMob ملك لأصحابها.</p>
      <h2>التوزيع</h2>
      <p>حالياً، تُثبَّت الإضافة يدوياً من هذا الموقع. قد تُنشر لاحقاً على متجر Chrome الإلكتروني أو متاجر أخرى؛ وتنطبق هذه الشروط على تلك النسخ أيضاً.</p>
      <h2>التعديلات</h2>
      <p>قد تتغير هذه الشروط. يشير التاريخ في أعلى هذه الصفحة إلى آخر تحديث.</p>
      <h2>التواصل</h2>
      <p>لأي سؤال أو مشكلة، افتح تذكرة على <a href="https://github.com/nkkb/ccp-dz-site/issues">صفحة الموقع على GitHub</a>.</p>`,
  },

  en: {
    title: 'CCP Key & RIP: extension for Chrome and Edge',
    termsTitle: 'Terms of use and privacy: CCP Key & RIP',
    metaDesc: 'Calculate the CCP key and RIP of an Algérie Poste account, check a RIP before a transfer and keep your accounts. Free extension; everything stays on your computer.',
    brand: 'CCP Key & RIP',
    navExt: 'The extension',
    navInstall: 'Install',
    navData: 'Your data',
    navTerms: 'Terms',
    h1: 'The CCP key and RIP, without mistakes.',
    lead: 'A browser extension that calculates the CCP key and RIP of any Algérie Poste account, checks a RIP before a transfer and keeps your accounts one click away.',
    dlBtn: 'Download for Chrome and Edge <small>.zip, 170 KB</small>',
    howInstall: 'How to install it',
    fine: 'Free, version 0.1.0. Also works on Brave and Opera.',
    demoHead: 'Try it online',
    demoLabel: 'CCP account number',
    copyRip: 'Copy RIP',
    copyCcp: 'Copy CCP and key',
    stampLabel: 'CCP key',
    demoNote: 'This site sends and stores nothing.',
    extH2: 'Always one click away, in your browser bar',
    extIntro: 'Three tabs, in French, Arabic or English.',
    shot1Alt: 'The Calculate tab: CCP number 12345678 gives key 28 and RIP 007 99999 0012345678 03.',
    shot1Cap: '<strong>Calculate</strong>Type the CCP number: the key and the full RIP appear, ready to copy.',
    shot2Alt: 'The Check tab: a pasted RIP is marked valid, with its CCP number and key.',
    shot2Cap: '<strong>Check</strong>Paste a RIP before a transfer: a typo is caught right away.',
    shot3Alt: 'The My accounts tab: a list of saved accounts with their RIP and a button to copy it.',
    shot3Cap: '<strong>My accounts</strong>Save your accounts under a name and copy their RIP in one click.',
    instH2: 'Install in two minutes',
    instIntro: "The extension isn't on the Chrome Web Store yet. Until then, you install it by hand.",
    step1: '<strong>Download the .zip file</strong><p><a href="downloads/ccp-dz-chrome-0.1.0.zip" download>ccp-dz-chrome-0.1.0.zip</a></p>',
    step2: '<strong>Unzip it</strong><p>Right-click the file, then “Extract All”. Keep the folder you get: the browser uses it.</p>',
    step3: '<strong>Open the extensions page</strong><p>Type your browser’s address in the address bar (see the table).</p>',
    step4: '<strong>Turn on Developer mode</strong><p>A switch at the top right in Chrome, on the left in Edge.</p>',
    step5: '<strong>Click “Load unpacked”</strong><p>Pick the unzipped folder. Then pin the extension with the puzzle-piece icon.</p>',
    browsersTitle: 'Extensions page address',
    soon: 'Coming soon',
    browsersNote: 'Your browser may warn about developer-mode extensions: that is normal for an extension installed outside a store.',
    dataH2: 'Your data stays on your computer',
    data1: 'We collect nothing. No account to create, no server, no analytics.',
    data2: 'The accounts you save are stored in your browser, on your device. Removing the extension removes them too.',
    dataLink: 'Read the terms of use',
    dataLi1: 'Only one permission: local storage.',
    dataLi2: 'No internet connection needed to calculate or check.',
    dataLi3: 'No cookies, no ads, no trackers.',
    foot: 'CCP Key & RIP is not affiliated with Algérie Poste. Always double-check a RIP before a transfer.',
    footLink: 'Terms of use',
    backHome: 'Back to the home page',
    errDigits: 'Digits only.',
    errLength: 'A CCP number has at most 10 digits.',
    copied: 'Copied',
    copyFailed: 'Could not copy',
    termsH1: 'Terms of use and privacy',
    termsUpdated: 'Last updated: 10 December 2026',
    termsBody: `
      <p>These terms apply to the “CCP Key & RIP” browser extension and to this site. By installing or using the extension, you accept them.</p>
      <h2>What the extension does</h2>
      <p>It calculates the CCP key and RIP of an Algérie Poste account from its number, checks that a RIP is consistent, and lets you save accounts to copy their RIP later.</p>
      <h2>We collect no data</h2>
      <ul>
        <li>We do not collect, send, sell or share any personal data.</li>
        <li>There is no user account, no server, no usage analytics, no advertising and no tracking.</li>
        <li>All calculations happen on your device, without an internet connection.</li>
      </ul>
      <h2>Where your accounts are saved</h2>
      <p>The accounts you choose to save (name and CCP number) are stored only in your browser’s local storage, on your computer. They are not synced and we never have access to them. You can delete them one by one in the “My accounts” tab. Uninstalling the extension deletes them all.</p>
      <h2>Permissions</h2>
      <p>The extension asks for one permission only: <code>storage</code>, to keep your accounts and your language on your device. It does not read the pages you visit.</p>
      <h2>This site</h2>
      <p>This site is hosted on GitHub Pages. It uses no cookies and no analytics, and its calculator saves nothing. It only keeps your language choice in your browser. GitHub may keep technical logs, such as IP addresses, under its own <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a>.</p>
      <h2>No warranty</h2>
      <p>The extension is provided free of charge and “as is”. The formulas were checked against real accounts, but we do not guarantee the results are correct in every case. Always check a RIP with its owner or with Algérie Poste before a transfer. We are not liable for a mistaken transfer, a loss or any damage resulting from the use of the extension or this site.</p>
      <h2>No affiliation</h2>
      <p>CCP Key & RIP is an independent project. It is neither affiliated with nor endorsed by Algérie Poste. The names Algérie Poste, CCP and BaridiMob belong to their owners.</p>
      <h2>Distribution</h2>
      <p>For now, the extension is installed by hand from this site. It may later be published on the Chrome Web Store or other stores; these terms will apply to those versions too.</p>
      <h2>Changes</h2>
      <p>These terms may change. The date at the top of this page shows the last update.</p>
      <h2>Contact</h2>
      <p>For a question or a problem, open an issue on <a href="https://github.com/nkkb/ccp-dz-site/issues">the site’s GitHub page</a>.</p>`,
  },
};

const SUPPORTED = ['fr', 'ar', 'en'];
let lang = 'fr';

function pickLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (SUPPORTED.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('lang');
    if (SUPPORTED.includes(saved)) return saved;
  } catch {}
  const nav = (navigator.language || 'fr').slice(0, 2);
  return SUPPORTED.includes(nav) ? nav : 'fr';
}

// French is read once from the page, so switching back needs no copy of it here.
function remember(el, key, value) {
  const slot = `fr${key}`;
  if (!(slot in el.dataset)) el.dataset[slot] = value;
  return el.dataset[slot];
}

export function t(key) {
  return STRINGS[lang][key] ?? STRINGS.fr[key] ?? key;
}

export function currentLang() {
  return lang;
}

export function setLang(next) {
  lang = SUPPORTED.includes(next) ? next : 'fr';
  try { localStorage.setItem('lang', lang); } catch {}

  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const pick = (el, key, kind, frValue) => {
    const fr = remember(el, kind, frValue);
    return lang === 'fr' ? fr : (STRINGS[lang][el.dataset[key]] ?? fr);
  };

  for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = pick(el, 'i18n', 'Text', el.textContent);
  for (const el of document.querySelectorAll('[data-i18n-html]')) el.innerHTML = pick(el, 'i18nHtml', 'Html', el.innerHTML);
  for (const el of document.querySelectorAll('[data-i18n-alt]')) el.alt = pick(el, 'i18nAlt', 'Alt', el.alt);
  for (const el of document.querySelectorAll('[data-i18n-content]')) el.content = pick(el, 'i18nContent', 'Content', el.content);
  for (const el of document.querySelectorAll('[data-shot]')) {
    el.src = `assets/shots/${el.dataset.shot}${lang === 'fr' ? '' : `-${lang}`}.png`;
  }

  document.title = pick(document.body, 'titleKey', 'Title', document.title);

  for (const b of document.querySelectorAll('[data-set-lang]')) {
    b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

for (const b of document.querySelectorAll('[data-set-lang]')) {
  b.addEventListener('click', () => setLang(b.dataset.setLang));
}

setLang(pickLang());
