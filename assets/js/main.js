(function () {
  'use strict';

  var STORAGE_LANG = 'kimia.lang';
  var STORAGE_SELECTION = 'kimia.selection';
  var STORAGE_LOGO = 'kimia.logo';

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var page = body.getAttribute('data-page') || 'home';

  function $(selector, scope) {
    return (scope || doc).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  }

  function safeRead(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  function safeRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {}
  }

  var I18N = {
    fa: {
      'meta.home': 'گالری کیمیا | خانه‌ای برای هنر در تهران',
      'meta.reception': 'پذیرش | گالری کیمیا',
      'meta.descHome': 'کیمیا، گالری و آتلیه‌ای در تهران برای هنر معاصر ایران. دوره‌ها، نمایشگاه‌ها و پذیرش.',
      'meta.descReception': 'پذیرش گالری و آتلیهٔ کیمیا. رزرو دوره، هماهنگی بازدید و اطلاعات میز پذیرش.',

      'a11y.skip': 'پرش به محتوا',
      'a11y.home': 'کیمیا، صفحهٔ اصلی',
      'a11y.lang': 'انتخاب زبان',
      'a11y.menu': 'باز کردن منو',
      'a11y.closeMenu': 'بستن منو',
      'a11y.close': 'بستن',
      'a11y.selection': 'باز کردن انتخاب شما',
      'a11y.remove': 'حذف از انتخاب',
      'a11y.subscribe': 'عضویت در خبرنامه',
      'a11y.primaryNav': 'ناوبری اصلی',
      'a11y.mobileNav': 'منوی موبایل',
      'a11y.filters': 'فیلتر دوره‌ها',
      'a11y.breadcrumb': 'مسیر صفحه',
      'a11y.scroll': 'به پایین بروید',
      'art.alt': 'اثر چکیده، جای‌نگهدار',

      'brand.sub': 'گالری و آتلیه',
      'nav.programs': 'دوره‌ها',
      'nav.gallery': 'گالری',
      'nav.house': 'درباره',
      'nav.reception': 'پذیرش',

      'hero.kicker': 'تهران <span class="dot"></span> از ۱۳۹۳',
      'hero.title': 'هنر، در <em>آرام‌ترین</em> شکلِ خود.',
      'hero.lede': 'کیمیا گالری و آتلیه‌ای در تهران است. خانه‌ای برای هنر معاصر ایران، و برای آهستگیِ ساختن.',
      'hero.cta': 'دیدن دوره‌ها',
      'hero.cta2': 'هماهنگی بازدید',
      'hero.stat1': 'دوره',
      'hero.stat2': 'هنرمند مقیم',
      'hero.stat3': 'مدرک بین‌المللی',
      'hero.caption1': 'ک / ۰۱',
      'hero.caption2': 'مطالعهٔ بی‌نام، ۱۴۰۵',
      'hero.vertical': 'گالری و آتلیه، تهران',
      'hero.scroll': 'کاوش کنید',

      'marquee.painting': 'نقاشی',
      'marquee.sculpture': 'مجسمه‌سازی',
      'marquee.calligraphy': 'خطاطی',
      'marquee.ceramics': 'سرامیک',
      'marquee.curatorship': 'کیوریتوری',
      'marquee.texture': 'تکسچر',

      'programs.kicker': '۰۱ <span>آتلیه</span>',
      'programs.title': 'دوره‌هایی که <em>با دست</em> شکل می‌گیرند.',
      'programs.lede': 'گروه‌های کوچک، استادانِ در حال کار، و ریتمی که به هنر احترام می‌گذارد. هر دوره با بازبینی مجموعهٔ کار و مدرک بین‌المللی به پایان می‌رسد.',

      'filters.all': 'همه',
      'filters.painting': 'نقاشی',
      'filters.handcraft': 'صنایع دستی',
      'filters.traditional': 'سنتی',
      'filters.curatorship': 'کیوریتوری',

      'level.all': 'همهٔ سطوح',
      'card.add': 'افزودن',
      'card.added': 'افزوده شد',
      'unit.toman': 'تومان',

      'gallery.badge': 'در حال نمایش',
      'gallery.kicker': '۰۲ <span>در حال نمایش</span>',
      'gallery.title': 'وزنِ<br><em>نور</em>',
      'gallery.meta': 'نمایشگاه گروهی <span class="sep"></span> ۲۳ آبان تا ۹ اسفند ۱۴۰۵',
      'gallery.lede': 'هفت نقاش، یک سالنِ طولانی. مطالعه‌ای دربارهٔ نشستن نور بر رنگ، پارچه و سنگ. کیوریتوری: آتلیهٔ کیمیا.',
      'gallery.cta': 'بازدید از گالری',
      'gallery.hours': 'شنبه تا پنجشنبه، ۱۰ تا ۱۹. بازدید با هماهنگی.',

      'house.kicker': '۰۳ <span>خانه</span>',
      'house.title': 'ده سال <em>نگاهِ نزدیک.</em>',
      'house.p1': 'کیمیا در سال ۱۳۹۳ با یک استودیوی کوچک در تهران آغاز شد. امروز گالری و آتلیه‌ای است با سی دوره در نقاشی، صنایع دستی، هنرهای سنتی و کیوریتوری.',
      'house.p2': 'اتاق‌ها را آرام نگه می‌داریم. گروه‌ها را کوچک. باور داریم تکنیک شکلی از مراقبت است، و اثرِ تمام‌شده باید بتواند تنهایی یک اتاق را نگه دارد.',
      'house.v1': 'گروه‌های کوچک، حداکثر دوازده نفر',
      'house.v2': 'استادانی که می‌نمایند و می‌سازند',
      'house.v3': 'یک نمایشگاه تازه در هر فصل',
      'house.v4': 'مدرکی که در بیرون از ایران شناخته می‌شود',
      'house.caption': 'کیمیا<br>از ۱۳۹۳',

      'quote.text': 'هنر تجمل نیست. هنر راهی است که یک فرهنگ خود را به یاد می‌آورد.',
      'quote.credit': 'از یادداشت بنیان‌گذار، ۱۳۹۳',

      'visit.kicker': '۰۴ <span>بازدید</span>',
      'visit.title': 'بیایید و <em>ببینید.</em>',
      'visit.address': 'تهران، فرشته، خیابان خاکزاد، شمارهٔ ۱۸',
      'visit.hours': 'شنبه تا پنجشنبه، ۱۰ تا ۱۹',
      'visit.note': 'بازدید با هماهنگی قبلی. میز پذیرش حداکثر یک روز کاری پاسخ می‌دهد.',
      'visit.cta': 'پذیرش و بازدید',

      'footer.about': 'گالری و آتلیه‌ای برای هنر معاصر ایران، در شمال تهران.',
      'footer.explore': 'کاوش',
      'footer.contact': 'تماس',
      'footer.address': 'تهران، فرشته، خیابان خاکزاد، شمارهٔ ۱۸',
      'footer.hours': 'شنبه تا پنجشنبه، ۱۰ تا ۱۹',
      'footer.newsletter': 'خبرنامه',
      'footer.newsletterNote': 'یک نامهٔ کوتاه در هر فصل. نمایشگاه‌ها، دوره‌های تازه، و هیچ چیز دیگر.',
      'footer.emailLabel': 'نشانی ایمیل',
      'footer.emailPlaceholder': 'نشانی ایمیل شما',
      'footer.subscribed': 'سپاس. این نسخهٔ نمایشی نشانی شما را فقط در همین مرورگر نگه می‌دارد.',
      'footer.invalidEmail': 'یک نشانی ایمیل درست وارد کنید.',
      'footer.logoTitle': 'نشان خود را بگذارید',
      'footer.logoNote': 'لوگوی خود را جایگزین مونوگرام کنید. فقط در همین مرورگر می‌ماند.',
      'footer.logoEmpty': 'لوگوی شما اینجا',
      'footer.logoUpload': 'بارگذاری لوگو',
      'footer.logoReset': 'حذف',
      'footer.name': 'گالری کیمیا',
      'footer.rights': 'همهٔ حقوق محفوظ است.',
      'footer.instagram': 'اینستاگرام',
      'footer.whatsapp': 'واتس‌اپ',
      'footer.location': 'تهران، ایران',

      'drawer.title': 'انتخاب شما',
      'drawer.empty': 'انتخاب شما خالی است. از آتلیه یک دوره بیفزایید.',
      'drawer.total': 'جمع',
      'drawer.cta': 'ادامه در پذیرش',
      'drawer.note': 'جای شما در میز پذیرش نهایی می‌شود، نه آنلاین.',
      'drawer.view': 'دیدن انتخاب',

      'toast.added': 'به انتخاب شما افزوده شد.',
      'toast.removed': 'از انتخاب شما حذف شد.',
      'toast.logo': 'لوگو به‌روز شد.',
      'toast.logoReset': 'لوگو حذف شد.',
      'toast.logoError': 'یک فایل تصویری کمتر از ۵ مگابایت انتخاب کنید.',

      'reception.kicker': 'پذیرش <span class="dot"></span> ثبت‌نام و بازدید',
      'reception.title': 'از <em>میز پذیرش</em> شروع کنید.',
      'reception.lede': 'جای خود را در یک آتلیه رزرو کنید، یا بازدیدی آرام از گالری ترتیب دهید. میز پذیرش تا یک روز کاری پاسخ می‌دهد.',
      'reception.crumbHome': 'خانه',
      'reception.crumb': 'پذیرش',

      'admission.kicker': '۰۱ <span>پذیرش</span>',
      'admission.title': 'بگویید چه می‌خواهید بسازید.',
      'admission.lede': 'این فرم یک نسخهٔ نمایشی است. اطلاعات شما از مرورگر بیرون نمی‌رود.',

      'form.name': 'نام و نام خانوادگی',
      'form.namePh': 'مثلاً نیلوفر امینی',
      'form.phone': 'شمارهٔ تماس',
      'form.phonePh': '+98',
      'form.email': 'ایمیل (اختیاری)',
      'form.emailPh': 'you@example.com',
      'form.program': 'دوره',
      'form.programPh': 'یک دوره را انتخاب کنید',
      'form.level': 'سطح',
      'form.level1': 'پایه',
      'form.level2': 'متوسط',
      'form.level3': 'پیشرفته',
      'form.time': 'زمان ترجیحی',
      'form.time1': 'صبح',
      'form.time2': 'بعد از ظهر',
      'form.time3': 'شب',
      'form.note': 'یادداشتی برای میز پذیرش',
      'form.notePh': 'از تجربهٔ خود بگویید، یا سؤالی که دارید.',
      'form.submit': 'ارسال درخواست',
      'form.required': 'نام، شمارهٔ تماس و دوره را کامل کنید.',
      'form.invalidPhone': 'یک شمارهٔ تماس درست وارد کنید.',
      'form.invalidEmail': 'یک نشانی ایمیل درست وارد کنید.',
      'form.privacy': 'نسخهٔ نمایشی. اطلاعات شما به سرور فرستاده یا ذخیره نمی‌شود.',

      'success.kicker': 'درخواست آماده شد',
      'success.title': 'میز پذیرش یادداشت شما را دارد.',
      'success.body': 'درخواست شما در همین مرورگر آماده شده است. این نسخهٔ نمایشی سرور ندارد، پس چیزی ارسال نشده. شمارهٔ زیر را برای مراجعه همراه داشته باشید.',
      'success.ref': 'شمارهٔ پیگیری',
      'success.new': 'درخواست تازه',

      'summary.kicker': '۰۲ <span>انتخاب شما</span>',
      'summary.title': 'دوره‌های انتخابی.',
      'summary.empty': 'هنوز دوره‌ای انتخاب نشده. آتلیه را ببینید و آنچه برایتان جالب است بیفزایید.',
      'summary.browse': 'دیدن دوره‌ها',
      'summary.note': 'شهریه در میز پذیرش نهایی می‌شود.',

      'desk.kicker': '۰۳ <span>میز پذیرش</span>',
      'desk.title': 'ما را پیدا کنید.',
      'desk.visit': 'بازدید',
      'desk.address': 'تهران، فرشته، خیابان خاکزاد، شمارهٔ ۱۸',
      'desk.appointment': 'با هماهنگی قبلی',
      'desk.hours': 'ساعات',
      'desk.hours1': 'شنبه تا پنجشنبه',
      'desk.hours2': '۱۰ تا ۱۹',
      'desk.hours3': 'جمعه، تعطیل',
      'desk.contact': 'تماس',

      'faq.kicker': '۰۴ <span>پرسش‌ها</span>',
      'faq.title': 'پیش از آمدن.',
      'faq.q1': 'برای شرکت در دوره‌ها به تجربه نیاز دارم؟',
      'faq.a1': 'بیشتر دوره‌ها از سطح پایه آغاز می‌شوند. اگر پیش‌تر کار کرده‌اید، میز پذیرش پس از یک گفت‌وگوی کوتاه شما را در سطح درست قرار می‌دهد.',
      'faq.q2': 'می‌توانم پیش از ثبت‌نام بیایم؟',
      'faq.a2': 'بله. بازدید با هماهنگی قبلی است و می‌توانید پایان یک کلاس را از نزدیک ببینید.',
      'faq.q3': 'برای پارکینگ چه ترتیبی هست؟',
      'faq.a3': 'در خیابان خاکزاد پارکینگ خیابانی هست، و یک پارکینگ کوچک پشت ساختمان.',
      'faq.q4': 'مدرک پایان دوره چه اعتباری دارد؟',
      'faq.a4': 'مدرک کیمیا با همکاری یک نهاد بین‌المللی صادر می‌شود و برای ادامهٔ تحصیل یا کار در بیرون از ایران قابل ارائه است.'
    },

    en: {
      'meta.home': 'Kimia Gallery | A house for art in Tehran',
      'meta.reception': 'Reception | Kimia Gallery',
      'meta.descHome': 'Kimia is a gallery and atelier in Tehran for contemporary Iranian art. Programs, exhibitions and admission.',
      'meta.descReception': 'Reception at Kimia Gallery and Atelier. Reserve a program, plan a visit, or contact the desk.',

      'a11y.skip': 'Skip to content',
      'a11y.home': 'Kimia, home',
      'a11y.lang': 'Choose language',
      'a11y.menu': 'Open menu',
      'a11y.closeMenu': 'Close menu',
      'a11y.close': 'Close',
      'a11y.selection': 'Open your selection',
      'a11y.remove': 'Remove from selection',
      'a11y.subscribe': 'Subscribe to the newsletter',
      'a11y.primaryNav': 'Primary navigation',
      'a11y.mobileNav': 'Mobile navigation',
      'a11y.filters': 'Filter programs',
      'a11y.breadcrumb': 'Breadcrumb',
      'a11y.scroll': 'Scroll down',
      'art.alt': 'Abstract artwork placeholder',

      'brand.sub': 'Gallery & Atelier',
      'nav.programs': 'Programs',
      'nav.gallery': 'Gallery',
      'nav.house': 'The House',
      'nav.reception': 'Reception',

      'hero.kicker': 'Tehran <span class="dot"></span> Since 2014',
      'hero.title': 'Art in its <em>quietest</em> form.',
      'hero.lede': 'Kimia is a gallery and atelier in Tehran. A house for contemporary Iranian art, and for the slow craft of making it.',
      'hero.cta': 'Explore the programs',
      'hero.cta2': 'Plan a visit',
      'hero.stat1': 'ateliers',
      'hero.stat2': 'artists in residence',
      'hero.stat3': 'international certificates',
      'hero.caption1': 'K / 01',
      'hero.caption2': 'Untitled study, 2026',
      'hero.vertical': 'Gallery and atelier, Tehran',
      'hero.scroll': 'Scroll to explore',

      'marquee.painting': 'Painting',
      'marquee.sculpture': 'Sculpture',
      'marquee.calligraphy': 'Calligraphy',
      'marquee.ceramics': 'Ceramics',
      'marquee.curatorship': 'Curatorship',
      'marquee.texture': 'Texture',

      'programs.kicker': '01 <span>The Atelier</span>',
      'programs.title': 'Programs shaped <em>by the hand.</em>',
      'programs.lede': 'Small cohorts, working artists, and a pace that respects the craft. Each program ends with a reviewed body of work and an international certificate.',

      'filters.all': 'All',
      'filters.painting': 'Painting',
      'filters.handcraft': 'Handcraft',
      'filters.traditional': 'Traditional',
      'filters.curatorship': 'Curatorship',

      'level.all': 'All levels',
      'card.add': 'Add',
      'card.added': 'Added',
      'unit.toman': 'Toman',

      'gallery.badge': 'On view',
      'gallery.kicker': '02 <span>On view</span>',
      'gallery.title': 'The Weight<br><em>of Light</em>',
      'gallery.meta': 'Group exhibition <span class="sep"></span> 14 Nov 2026 to 28 Feb 2027',
      'gallery.lede': 'Seven painters, one long room. A study of how light settles on pigment, cloth and stone. Curated by the atelier.',
      'gallery.cta': 'Visit the gallery',
      'gallery.hours': 'Saturday to Thursday, 10:00 to 19:00. Visits by appointment.',

      'house.kicker': '03 <span>The House</span>',
      'house.title': 'Ten years of <em>looking closely.</em>',
      'house.p1': 'Kimia began in 2014 as a single studio in Tehran. Today it is a gallery and an atelier, with thirty programs across painting, handcraft, traditional arts and curatorship.',
      'house.p2': 'We keep the rooms quiet. We keep the groups small. We believe that technique is a form of care, and that a finished work should be able to hold a room on its own.',
      'house.v1': 'Small cohorts, never more than twelve',
      'house.v2': 'Teachers who exhibit and practice',
      'house.v3': 'A new exhibition each season',
      'house.v4': 'Certificates recognised abroad',
      'house.caption': 'KIMIA<br>EST. 2014',

      'quote.text': 'Art is not a luxury. It is how a culture remembers itself.',
      'quote.credit': 'From the founding note, 2014',

      'visit.kicker': '04 <span>Visit</span>',
      'visit.title': 'Come and <em>see.</em>',
      'visit.address': 'No. 18, Khakzad Street, Fereshteh, Tehran',
      'visit.hours': 'Saturday to Thursday, 10:00 to 19:00',
      'visit.note': 'Visits by appointment. The desk answers within one working day.',
      'visit.cta': 'Reception and visits',

      'footer.about': 'A gallery and atelier for contemporary Iranian art, in the north of Tehran.',
      'footer.explore': 'Explore',
      'footer.contact': 'Contact',
      'footer.address': 'No. 18, Khakzad Street, Fereshteh, Tehran',
      'footer.hours': 'Saturday to Thursday, 10:00 to 19:00',
      'footer.newsletter': 'Newsletter',
      'footer.newsletterNote': 'A short letter each season. Exhibitions, new programs, and nothing else.',
      'footer.emailLabel': 'Email address',
      'footer.emailPlaceholder': 'Your email address',
      'footer.subscribed': 'Thank you. This preview keeps your address in this browser only.',
      'footer.invalidEmail': 'Please enter a valid email address.',
      'footer.logoTitle': 'Bring your own mark',
      'footer.logoNote': 'Upload a logo to replace the monogram. It stays in this browser.',
      'footer.logoEmpty': 'Your logo here',
      'footer.logoUpload': 'Upload logo',
      'footer.logoReset': 'Remove',
      'footer.name': 'Kimia Gallery',
      'footer.rights': 'All rights reserved.',
      'footer.instagram': 'Instagram',
      'footer.whatsapp': 'WhatsApp',
      'footer.location': 'Tehran, Iran',

      'drawer.title': 'Your selection',
      'drawer.empty': 'Your selection is empty. Add a program from the atelier.',
      'drawer.total': 'Total',
      'drawer.cta': 'Continue to reception',
      'drawer.note': 'A place is confirmed at the desk, not online.',
      'drawer.view': 'View selection',

      'toast.added': 'Added to your selection.',
      'toast.removed': 'Removed from your selection.',
      'toast.logo': 'Logo updated.',
      'toast.logoReset': 'Logo removed.',
      'toast.logoError': 'Please choose an image file under 5 MB.',

      'reception.kicker': 'Reception <span class="dot"></span> Admission and visits',
      'reception.title': 'Begin at <em>the desk.</em>',
      'reception.lede': 'Reserve a place in an atelier, or arrange a quiet visit to the gallery. The desk replies within one working day.',
      'reception.crumbHome': 'Home',
      'reception.crumb': 'Reception',

      'admission.kicker': '01 <span>Admission</span>',
      'admission.title': 'Tell us what you would like to make.',
      'admission.lede': 'This form is a preview. Nothing leaves your browser.',

      'form.name': 'Full name',
      'form.namePh': 'e.g. Niloofar Amini',
      'form.phone': 'Phone',
      'form.phonePh': '+98',
      'form.email': 'Email (optional)',
      'form.emailPh': 'you@example.com',
      'form.program': 'Program',
      'form.programPh': 'Choose a program',
      'form.level': 'Level',
      'form.level1': 'Foundation',
      'form.level2': 'Intermediate',
      'form.level3': 'Advanced',
      'form.time': 'Preferred time',
      'form.time1': 'Morning',
      'form.time2': 'Afternoon',
      'form.time3': 'Evening',
      'form.note': 'A note for the desk',
      'form.notePh': 'Tell us about your experience, or a question you have.',
      'form.submit': 'Send request',
      'form.required': 'Please complete your name, phone and program.',
      'form.invalidPhone': 'Please enter a valid phone number.',
      'form.invalidEmail': 'Please enter a valid email address.',
      'form.privacy': 'A preview. Your details are not sent or stored on a server.',

      'success.kicker': 'Request prepared',
      'success.title': 'The desk has your note.',
      'success.body': 'Your request is ready in this browser. This preview has no server, so nothing has been sent. Keep the reference below with you at the desk.',
      'success.ref': 'Reference',
      'success.new': 'Start a new request',

      'summary.kicker': '02 <span>Your selection</span>',
      'summary.title': 'Selected programs.',
      'summary.empty': 'No programs selected yet. Browse the atelier and add what interests you.',
      'summary.browse': 'Browse programs',
      'summary.note': 'Tuition is confirmed at the desk.',

      'desk.kicker': '03 <span>The desk</span>',
      'desk.title': 'Find us.',
      'desk.visit': 'Visit',
      'desk.address': 'No. 18, Khakzad Street, Fereshteh, Tehran',
      'desk.appointment': 'By appointment',
      'desk.hours': 'Hours',
      'desk.hours1': 'Saturday to Thursday',
      'desk.hours2': '10:00 to 19:00',
      'desk.hours3': 'Friday, closed',
      'desk.contact': 'Contact',

      'faq.kicker': '04 <span>Questions</span>',
      'faq.title': 'Before you come.',
      'faq.q1': 'Do I need experience to join?',
      'faq.a1': 'Most programs begin at foundation level. If you have worked before, the desk will place you at the right level after a short conversation.',
      'faq.q2': 'Can I visit before enrolling?',
      'faq.a2': 'Yes. Visits are by appointment, and you are welcome to see the end of a class.',
      'faq.q3': 'Is there parking?',
      'faq.a3': 'There is street parking on Khakzad Street, and a small lot behind the building.',
      'faq.q4': 'What is the certificate worth?',
      'faq.a4': 'The Kimia certificate is issued with an international partner, and can be presented for further study or work outside Iran.'
    }
  };

  var PROGRAMS = [
    {
      id: 'oil',
      art: 1,
      cat: 'painting',
      price: 4800000,
      title: { fa: 'نقاشی رنگ روغن', en: 'Oil Painting' },
      duration: { fa: '۱۲ هفته', en: '12 weeks' }
    },
    {
      id: 'texture',
      art: 4,
      cat: 'painting',
      price: 3900000,
      title: { fa: 'نقاشی تکسچر', en: 'Texture and Relief' },
      duration: { fa: '۸ هفته', en: '8 weeks' }
    },
    {
      id: 'calligraphy',
      art: 2,
      cat: 'traditional',
      price: 4200000,
      title: { fa: 'خطاطی و تذهیب', en: 'Calligraphy and Illumination' },
      duration: { fa: '۱۰ هفته', en: '10 weeks' }
    },
    {
      id: 'ceramics',
      art: 5,
      cat: 'handcraft',
      price: 4600000,
      title: { fa: 'سرامیک و مجسمه‌سازی', en: 'Ceramics and Sculpture' },
      duration: { fa: '۱۰ هفته', en: '10 weeks' }
    },
    {
      id: 'watercolor',
      art: 3,
      cat: 'painting',
      price: 3400000,
      title: { fa: 'آبرنگ و گواش', en: 'Watercolor and Gouache' },
      duration: { fa: '۸ هفته', en: '8 weeks' }
    },
    {
      id: 'curatorship',
      art: 6,
      cat: 'curatorship',
      price: 6200000,
      title: { fa: 'کیوریتوری', en: 'Curatorial Practice' },
      duration: { fa: '۶ هفته', en: '6 weeks' }
    }
  ];

  var state = {
    lang: safeRead(STORAGE_LANG, 'fa'),
    filter: 'all',
    selection: readSelection(),
    drawerOpen: false,
    menuOpen: false,
    lastFocus: null,
    toastTimer: null,
    lastRequest: null
  };

  if (state.lang !== 'fa' && state.lang !== 'en') {
    state.lang = 'fa';
  }

  function t(key) {
    var table = I18N[state.lang] || I18N.fa;
    if (typeof table[key] === 'string') {
      return table[key];
    }
    return typeof I18N.fa[key] === 'string' ? I18N.fa[key] : key;
  }

  function readSelection() {
    try {
      var raw = localStorage.getItem(STORAGE_SELECTION);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(function (id) {
        return PROGRAMS.some(function (program) {
          return program.id === id;
        });
      });
    } catch (error) {
      return [];
    }
  }

  function persistSelection() {
    safeWrite(STORAGE_SELECTION, JSON.stringify(state.selection));
  }

  function getProgram(id) {
    for (var i = 0; i < PROGRAMS.length; i += 1) {
      if (PROGRAMS[i].id === id) {
        return PROGRAMS[i];
      }
    }
    return null;
  }

  function localeNumber(value) {
    try {
      return new Intl.NumberFormat(state.lang === 'fa' ? 'fa-IR' : 'en-US').format(value);
    } catch (error) {
      return String(value);
    }
  }

  function digitString(value) {
    var text = String(value);
    if (state.lang !== 'fa') {
      return text;
    }
    return text.replace(/[0-9]/g, function (digit) {
      return '۰۱۲۳۴۵۶۷۸۹'.charAt(Number(digit));
    });
  }

  function priceMarkup(value) {
    return '<span class="price"><span>' + localeNumber(value) + '</span><small>' + t('unit.toman') + '</small></span>';
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  /* ---------- Procedural artwork placeholders ---------- */

  function artLandscape(kind, uid) {
    var filterId = 'grain-' + kind + '-' + uid;
    var defs = '<filter id="' + filterId + '">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/>' +
      '<feColorMatrix type="saturate" values="0"/>' +
      '</filter>';
    var content = '';

    if (kind === 1) {
      content =
        '<rect width="800" height="600" fill="#171410"/>' +
        '<circle cx="656" cy="118" r="228" fill="#221c14"/>' +
        '<path d="M-36 486C142 306 300 566 508 372S770 214 846 330" fill="none" stroke="#b08d56" stroke-width="66" stroke-linecap="round"/>' +
        '<path d="M38 532C182 416 324 548 476 438" fill="none" stroke="#e7d4ab" stroke-width="2.4"/>' +
        '<rect x="92" y="82" width="132" height="188" fill="#0c0a07" opacity="0.6"/>' +
        '<circle cx="158" cy="176" r="4" fill="#e7d4ab"/>' +
        '<path d="M700 420v110" stroke="#7e6440" stroke-width="1"/>';
    } else if (kind === 2) {
      content =
        '<rect width="800" height="600" fill="#ece5d7"/>' +
        '<path d="M112 486C238 362 224 176 386 156c142-18 170 174 316 96" fill="none" stroke="#14120e" stroke-width="46" stroke-linecap="round"/>' +
        '<path d="M136 532C302 470 408 510 528 478" fill="none" stroke="#14120e" stroke-width="4" opacity="0.55"/>' +
        '<circle cx="646" cy="444" r="32" fill="#a3442f"/>' +
        '<path d="M82 96v432" stroke="#b08d56" stroke-width="1"/>' +
        '<circle cx="82" cy="80" r="3" fill="#b08d56"/>';
    } else if (kind === 3) {
      content =
        '<rect width="800" height="600" fill="#163250"/>' +
        '<rect x="78" y="66" width="270" height="470" fill="#1c3d60"/>' +
        '<rect x="422" y="116" width="300" height="386" fill="#0f253d"/>' +
        '<g stroke="#c8a86b" stroke-width="1" opacity="0.75">' +
        '<path d="M146 92v420"/><path d="M206 92v420"/><path d="M266 92v420"/>' +
        '</g>' +
        '<circle cx="544" cy="308" r="112" fill="none" stroke="#d8bf92" stroke-width="1.6"/>' +
        '<circle cx="544" cy="308" r="7" fill="#d8bf92"/>' +
        '<path d="M438 470h212" stroke="#d8bf92" stroke-width="0.8" opacity="0.7"/>';
    } else if (kind === 4) {
      content =
        '<rect width="800" height="600" fill="#b26a4b"/>' +
        '<circle cx="302" cy="300" r="208" fill="#e9d8bf"/>' +
        '<path d="M66 528C258 386 496 566 752 356" fill="none" stroke="#7e3f2b" stroke-width="40" stroke-linecap="round"/>' +
        '<circle cx="638" cy="158" r="62" fill="none" stroke="#f1e6d3" stroke-width="1.4"/>' +
        '<rect x="518" y="384" width="152" height="152" fill="#7e3f2b" opacity="0.86"/>' +
        '<circle cx="180" cy="470" r="4" fill="#7e3f2b"/>';
    } else if (kind === 5) {
      content =
        '<rect width="800" height="600" fill="#7b8371"/>' +
        '<ellipse cx="252" cy="334" rx="192" ry="142" fill="#e9e2d2"/>' +
        '<ellipse cx="548" cy="236" rx="132" ry="172" fill="#d9d0bc"/>' +
        '<path d="M96 486C300 432 484 522 724 432" fill="none" stroke="#2b2e27" stroke-width="2"/>' +
        '<circle cx="642" cy="486" r="7" fill="#b08d56"/>' +
        '<path d="M640 486v92" stroke="#b08d56" stroke-width="0.8" opacity="0.7"/>';
    } else {
      content =
        '<rect width="800" height="600" fill="#35151a"/>' +
        '<g stroke="#b08d56" stroke-width="1" opacity="0.6">' +
        '<path d="M112 76v448"/><path d="M212 76v448"/><path d="M312 76v448"/>' +
        '<path d="M64 156h672"/><path d="M64 286h672"/><path d="M64 416h672"/>' +
        '</g>' +
        '<circle cx="408" cy="300" r="178" fill="none" stroke="#d9c39a" stroke-width="1.6"/>' +
        '<circle cx="408" cy="300" r="118" fill="none" stroke="#d9c39a" stroke-width="1"/>' +
        '<path d="M182 464C288 358 468 402 630 300" fill="none" stroke="#e8d6b0" stroke-width="3"/>' +
        '<rect x="526" y="118" width="92" height="92" fill="#d9c39a" opacity="0.86"/>';
    }

    return '<svg class="art-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' + defs + '</defs>' + content +
      '<rect width="800" height="600" filter="url(#' + filterId + ')" opacity="0.13" style="mix-blend-mode:overlay"/>' +
      '</svg>';
  }

  /* ---------- Language ---------- */

  function applyLanguage(nextLang) {
    state.lang = nextLang === 'en' ? 'en' : 'fa';
    safeWrite(STORAGE_LANG, state.lang);
    root.lang = state.lang;
    root.dir = state.lang === 'fa' ? 'rtl' : 'ltr';

    $$('.lang-btn').forEach(function (button) {
      var active = button.getAttribute('data-lang') === state.lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    $$('[data-i18n]').forEach(function (element) {
      element.innerHTML = t(element.getAttribute('data-i18n'));
    });

    $$('[data-i18n-placeholder]').forEach(function (element) {
      element.setAttribute('placeholder', t(element.getAttribute('data-i18n-placeholder')));
    });

    $$('[data-i18n-aria]').forEach(function (element) {
      element.setAttribute('aria-label', t(element.getAttribute('data-i18n-aria')));
    });

    $$('[data-num]').forEach(function (element) {
      var value = Number(element.getAttribute('data-num'));
      var pad = Number(element.getAttribute('data-pad') || 0);
      var text = pad ? String(value).padStart(pad, '0') : String(value);
      if (state.lang === 'fa') {
        text = digitString(text);
      }
      if (element.hasAttribute('data-plus')) {
        text += '+';
      }
      element.textContent = text;
    });

    $$('.main-nav').forEach(function (nav) {
      nav.setAttribute('aria-label', t('a11y.primaryNav'));
    });
    $$('.mobile-nav').forEach(function (nav) {
      nav.setAttribute('aria-label', t('a11y.mobileNav'));
    });
    $$('.filter-row').forEach(function (row) {
      row.setAttribute('aria-label', t('a11y.filters'));
    });
    $$('.breadcrumb').forEach(function (crumb) {
      crumb.setAttribute('aria-label', t('a11y.breadcrumb'));
    });
    $$('.art-frame-inner svg, .exhibit-frame svg').forEach(function (svg) {
      svg.setAttribute('aria-label', t('art.alt'));
    });

    doc.title = t(page === 'reception' ? 'meta.reception' : 'meta.home');
    var meta = $('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', t(page === 'reception' ? 'meta.descReception' : 'meta.descHome'));
    }

    var menuButton = $('#menuBtn');
    if (menuButton) {
      menuButton.setAttribute('aria-label', state.menuOpen ? t('a11y.closeMenu') : t('a11y.menu'));
    }

    renderPrograms();
    renderProgramSelect();
    renderDrawer();
    renderSummary();
    updateCount();
    applyLogo();
    renderSuccessDetail();

    var newsletterNote = $('#newsletterNote');
    if (newsletterNote) {
      newsletterNote.textContent = '';
      newsletterNote.classList.remove('is-error');
    }

    var formError = $('#formError');
    if (formError) {
      formError.textContent = '';
    }

    hideToast();
  }

  /* ---------- Programs ---------- */

  function renderPrograms() {
    var grid = $('#programGrid');
    if (!grid) {
      return;
    }

    var visible = PROGRAMS.filter(function (program) {
      return state.filter === 'all' || program.cat === state.filter;
    });

    grid.innerHTML = visible.map(function (program, index) {
      var added = state.selection.indexOf(program.id) !== -1;
      var position = String(index + 1);
      if (state.lang === 'fa') {
        position = digitString('0' + position).slice(-2);
      } else {
        position = '0' + position;
        position = position.slice(-2);
      }

      return '<article class="program-card" data-cat="' + program.cat + '">' +
        '<div class="program-art">' +
        artLandscape(program.art, 'grid-' + program.id) +
        '<span class="program-cat">' + t('filters.' + program.cat) + '</span>' +
        '<span class="program-index">' + position + '</span>' +
        '</div>' +
        '<div class="program-body">' +
        '<h3 class="program-title">' + program.title[state.lang] + '</h3>' +
        '<p class="program-meta"><span>' + t('level.all') + '</span><span class="meta-dot"></span><span>' + program.duration[state.lang] + '</span></p>' +
        '<div class="program-foot">' +
        priceMarkup(program.price) +
        '<button class="add-btn' + (added ? ' is-added' : '') + '" type="button" data-id="' + program.id + '" aria-pressed="' + (added ? 'true' : 'false') + '">' +
        (added ? t('card.added') : t('card.add')) +
        ' <span class="add-mark" aria-hidden="true">' + (added ? '✓' : '+') + '</span>' +
        '</button>' +
        '</div>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  function updateAddButtons() {
    $$('.add-btn').forEach(function (button) {
      var id = button.getAttribute('data-id');
      var added = state.selection.indexOf(id) !== -1;
      button.classList.toggle('is-added', added);
      button.setAttribute('aria-pressed', added ? 'true' : 'false');
      button.innerHTML = (added ? t('card.added') : t('card.add')) + ' <span class="add-mark" aria-hidden="true">' + (added ? '✓' : '+') + '</span>';
    });
  }

  function renderProgramSelect() {
    var select = $('#programSelect');
    if (!select) {
      return;
    }
    var current = select.value;
    if (!current && state.selection.length) {
      current = state.selection[0];
    }
    var options = '<option value="">' + t('form.programPh') + '</option>';
    options += PROGRAMS.map(function (program) {
      return '<option value="' + program.id + '">' + program.title[state.lang] + '</option>';
    }).join('');
    select.innerHTML = options;
    if (current && getProgram(current)) {
      select.value = current;
    }
  }

  /* ---------- Selection ---------- */

  function updateCount() {
    var count = $('#selectionCount');
    if (!count) {
      return;
    }
    count.textContent = digitString(state.selection.length);
    count.classList.toggle('has-items', state.selection.length > 0);
  }

  function syncSelection() {
    persistSelection();
    updateCount();

    updateAddButtons();
    renderDrawer();
    renderSummary();
  }

  function toggleSelection(id) {
    var index = state.selection.indexOf(id);
    if (index === -1) {
      state.selection.push(id);
      syncSelection();
      showToast('toast.added', true);
    } else {
      state.selection.splice(index, 1);
      syncSelection();
      showToast('toast.removed', true);
    }
  }

  function removeSelection(id) {
    var index = state.selection.indexOf(id);
    if (index === -1) {
      return;
    }
    state.selection.splice(index, 1);
    syncSelection();
    showToast('toast.removed', true);
  }

  function renderDrawer() {
    var drawerBody = $('#drawerBody');
    var drawerFoot = $('#drawerFoot');
    if (!drawerBody || !drawerFoot) {
      return;
    }

    if (!state.selection.length) {
      drawerBody.innerHTML = '<p class="drawer-empty">' + t('drawer.empty') + '</p>';
      drawerFoot.innerHTML = '';
      return;
    }

    var items = state.selection.map(getProgram).filter(Boolean);
    var total = items.reduce(function (sum, program) {
      return sum + program.price;
    }, 0);

    drawerBody.innerHTML = items.map(function (program) {
      return '<div class="drawer-item">' +
        '<div class="mini-art">' + artLandscape(program.art, 'drawer-' + program.id) + '</div>' +
        '<div>' +
        '<p class="drawer-item-title">' + program.title[state.lang] + '</p>' +
        '<p class="drawer-item-meta">' + program.duration[state.lang] + ' · ' + t('level.all') + '</p>' +
        '<p class="drawer-item-price">' + localeNumber(program.price) + ' ' + t('unit.toman') + '</p>' +
        '</div>' +
        '<button class="drawer-remove" type="button" data-remove="' + program.id + '" aria-label="' + t('a11y.remove') + ': ' + program.title[state.lang] + '">×</button>' +
        '</div>';
    }).join('');

    var target = page === 'reception' ? '#admissionForm' : 'reception.html';
    drawerFoot.innerHTML = '<div class="drawer-total"><span>' + t('drawer.total') + '</span><strong>' + localeNumber(total) + ' ' + t('unit.toman') + '</strong></div>' +
      '<a class="btn btn-solid" href="' + target + '" id="drawerCta"><span>' + t('drawer.cta') + '</span><span class="btn-arrow" aria-hidden="true">→</span></a>' +
      '<p class="drawer-note">' + t('drawer.note') + '</p>';

    var cta = $('#drawerCta');
    if (cta) {
      cta.addEventListener('click', function () {
        closeDrawer();
      });
    }
  }

  function renderSummary() {
    var list = $('#selectionSummary');
    var foot = $('#summaryFoot');
    if (!list || !foot) {
      return;
    }

    if (!state.selection.length) {
      list.innerHTML = '<p class="summary-empty">' + t('summary.empty') + '</p>';
      foot.innerHTML = '';
      return;
    }

    var items = state.selection.map(getProgram).filter(Boolean);
    var total = items.reduce(function (sum, program) {
      return sum + program.price;
    }, 0);

    list.innerHTML = items.map(function (program) {
      return '<div class="summary-item">' +
        '<div class="mini-art">' + artLandscape(program.art, 'summary-' + program.id) + '</div>' +
        '<div>' +
        '<p class="summary-item-title">' + program.title[state.lang] + '</p>' +
        '<p class="summary-item-meta">' + program.duration[state.lang] + '</p>' +
        '<p class="summary-item-price">' + localeNumber(program.price) + ' ' + t('unit.toman') + '</p>' +
        '</div>' +
        '<button class="summary-remove" type="button" data-remove="' + program.id + '" aria-label="' + t('a11y.remove') + ': ' + program.title[state.lang] + '">×</button>' +
        '</div>';
    }).join('');

    foot.innerHTML = '<div class="summary-total"><span>' + t('drawer.total') + '</span><strong>' + localeNumber(total) + ' ' + t('unit.toman') + '</strong></div>';
  }

  /* ---------- Drawer ---------- */

  function openDrawer() {
    var drawer = $('#selectionDrawer');
    var overlay = $('#drawerOverlay');
    var button = $('#selectionBtn');
    if (!drawer || !overlay) {
      return;
    }
    if (state.menuOpen) {
      closeMenu();
    }
    state.lastFocus = doc.activeElement;
    overlay.hidden = false;
    drawer.inert = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    body.classList.add('drawer-open');
    state.drawerOpen = true;
    if (button) {
      button.setAttribute('aria-expanded', 'true');
    }
    window.requestAnimationFrame(function () {
      overlay.classList.add('is-visible');
      var close = $('#drawerClose');
      if (close) {
        close.focus();
      }
    });
  }

  function closeDrawer() {
    var drawer = $('#selectionDrawer');
    var overlay = $('#drawerOverlay');
    var button = $('#selectionBtn');
    if (!drawer || !overlay || !state.drawerOpen) {
      return;
    }
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    overlay.classList.remove('is-visible');
    body.classList.remove('drawer-open');
    state.drawerOpen = false;
    if (button) {
      button.setAttribute('aria-expanded', 'false');
    }
    window.setTimeout(function () {
      overlay.hidden = true;
    }, 420);
    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus();
    }
  }

  /* ---------- Mobile menu ---------- */

  function openMenu() {
    var menu = $('#mobileMenu');
    var menuButton = $('#menuBtn');
    if (!menu || state.menuOpen) {
      return;
    }
    state.menuOpen = true;
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    body.classList.add('menu-open');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', 'true');
      menuButton.setAttribute('aria-label', t('a11y.closeMenu'));
    }
    var firstLink = menu.querySelector('a');
    if (firstLink) {
      firstLink.focus();
    }
  }

  function closeMenu() {
    var menu = $('#mobileMenu');
    var menuButton = $('#menuBtn');
    if (!menu || !state.menuOpen) {
      return;
    }
    state.menuOpen = false;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    body.classList.remove('menu-open');
    if (menuButton) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', t('a11y.menu'));
    }
  }

  /* ---------- Toast ---------- */

  function showToast(key, withAction) {
    var toast = $('#toast');
    var text = $('#toastText');
    var action = $('#toastAction');
    if (!toast || !text) {
      return;
    }
    text.textContent = t(key);
    if (action) {
      action.hidden = !withAction;
    }
    toast.classList.add('is-visible');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(hideToast, 4200);
  }

  function hideToast() {
    var toast = $('#toast');
    if (toast) {
      toast.classList.remove('is-visible');
    }
    window.clearTimeout(state.toastTimer);
  }

  /* ---------- Logo upload ---------- */

  var defaultMark = (function () {
    var mark = $('.brand-mark');
    return mark ? mark.innerHTML : '';
  })();

  function applyLogo() {
    var logo = safeRead(STORAGE_LOGO, '');
    var hasLogo = Boolean(logo);

    $$('.brand-mark').forEach(function (mark) {
      mark.innerHTML = hasLogo ? '<img src="' + logo + '" alt="Kimia logo">' : defaultMark;
    });
    body.classList.toggle('has-logo', hasLogo);

    var preview = $('#logoPreview');
    if (preview) {
      preview.innerHTML = hasLogo ?
        '<img src="' + logo + '" alt="Kimia logo">' :
        '<span class="logo-preview-empty">' + t('footer.logoEmpty') + '</span>';
    }

    var reset = $('#logoResetBtn');
    if (reset) {
      reset.hidden = !hasLogo;
    }
  }

  function handleLogoFile(file) {
    if (!file) {
      return;
    }
    if (!file.type || file.type.indexOf('image/') !== 0 || file.size > 5 * 1024 * 1024) {
      showToast('toast.logoError', false);
      return;
    }

    var reader = new FileReader();
    reader.onload = function () {
      var image = new Image();
      image.onload = function () {
        try {
          var maxWidth = 480;
          var maxHeight = 240;
          var scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
          var canvas = doc.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          var context = canvas.getContext('2d');
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          var dataUrl = canvas.toDataURL('image/png');
          if (!safeWrite(STORAGE_LOGO, dataUrl)) {
            showToast('toast.logoError', false);
            return;
          }
          applyLogo();
          showToast('toast.logo', false);
        } catch (error) {
          showToast('toast.logoError', false);
        }
      };
      image.onerror = function () {
        showToast('toast.logoError', false);
      };
      image.src = reader.result;
    };
    reader.onerror = function () {
      showToast('toast.logoError', false);
    };
    reader.readAsDataURL(file);
  }

  /* ---------- Admission ---------- */

  function clearFieldErrors() {
    $$('.field.has-error').forEach(function (field) {
      field.classList.remove('has-error');
    });
    var error = $('#formError');
    if (error) {
      error.textContent = '';
    }
  }

  function optionLabel(select, value) {
    if (!select) {
      return value;
    }
    for (var i = 0; i < select.options.length; i += 1) {
      if (select.options[i].value === value) {
        return select.options[i].text;
      }
    }
    return value;
  }

  function renderSuccessDetail() {
    var detail = $('#successDetail');
    if (!detail || !state.lastRequest) {
      return;
    }
    var request = state.lastRequest;
    var program = getProgram(request.program);
    if (!program) {
      detail.innerHTML = '';
      return;
    }
    detail.innerHTML =
      t('form.name') + ': <b>' + escapeHTML(request.name) + '</b><br>' +
      t('form.program') + ': <b>' + program.title[state.lang] + '</b><br>' +
      t('form.level') + ': <b>' + optionLabel($('#levelSelect'), request.level) + '</b> · ' +
      t('form.time') + ': <b>' + optionLabel($('#timeSelect'), request.time) + '</b>';
  }

  function handleAdmissionSubmit(event) {
    event.preventDefault();
    var form = $('#admissionForm');
    if (!form) {
      return;
    }
    clearFieldErrors();

    var nameInput = $('#formName');
    var phoneInput = $('#formPhone');
    var emailInput = $('#formEmail');
    var programInput = $('#programSelect');
    var levelInput = $('#levelSelect');
    var timeInput = $('#timeSelect');

    var name = nameInput ? nameInput.value.trim() : '';
    var phone = phoneInput ? phoneInput.value.trim() : '';
    var email = emailInput ? emailInput.value.trim() : '';
    var programId = programInput ? programInput.value : '';
    var digits = phone.replace(/[^\d]/g, '');
    var message = '';

    if (name.length < 2 || digits.length < 7 || !getProgram(programId)) {
      message = t('form.required');
    } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message = t('form.invalidEmail');
    }

    if (message) {
      var error = $('#formError');
      if (error) {
        error.textContent = message;
      }
      if (!name || name.length < 2) {
        markError(nameInput);
      }
      if (!phone || digits.length < 7) {
        markError(phoneInput);
      }
      if (!getProgram(programId)) {
        markError(programInput);
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        markError(emailInput);
      }
      return;
    }

    var reference = 'K-' + String(Date.now()).slice(-6);
    state.lastRequest = {
      name: name,
      program: programId,
      level: levelInput ? levelInput.value : '',
      time: timeInput ? timeInput.value : ''
    };

    var success = $('#formSuccess');
    var ref = $('#successRef');
    if (ref) {
      ref.textContent = reference;
    }
    renderSuccessDetail();

    form.hidden = true;
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function markError(input) {
    if (!input) {
      return;
    }
    var field = input.closest('.field');
    if (field) {
      field.classList.add('has-error');
    }
  }

  function resetAdmission() {
    var form = $('#admissionForm');
    var success = $('#formSuccess');
    if (!form || !success) {
      return;
    }
    form.reset();
    clearFieldErrors();
    var select = $('#programSelect');
    if (select) {
      select.value = '';
    }
    success.hidden = true;
    form.hidden = false;
    state.lastRequest = null;
    var nameInput = $('#formName');
    if (nameInput) {
      nameInput.focus();
    }
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ---------- Newsletter ---------- */

  function handleNewsletter(event) {
    event.preventDefault();
    var input = $('#newsletterEmail');
    var note = $('#newsletterNote');
    if (!input || !note) {
      return;
    }
    var value = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      note.textContent = t('footer.invalidEmail');
      note.classList.add('is-error');
      input.focus();
      return;
    }
    note.classList.remove('is-error');
    note.textContent = t('footer.subscribed');
    input.value = '';
  }

  /* ---------- Init ---------- */

  function initFilters() {
    var row = $('.filter-row');
    if (!row) {
      return;
    }
    row.addEventListener('click', function (event) {
      var button = event.target.closest('.filter');
      if (!button) {
        return;
      }
      state.filter = button.getAttribute('data-filter') || 'all';
      $$('.filter', row).forEach(function (item) {
        item.classList.toggle('is-active', item === button);
      });
      renderPrograms();
    });
  }

  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) {
      return;
    }
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function initHeader() {
    var header = $('#siteHeader');
    if (!header) {
      return;
    }
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initEvents() {
    $$('.lang-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        var lang = button.getAttribute('data-lang');
        if (lang && lang !== state.lang) {
          applyLanguage(lang);
        }
      });
    });

    var selectionBtn = $('#selectionBtn');
    if (selectionBtn) {
      selectionBtn.addEventListener('click', openDrawer);
    }
    var drawerClose = $('#drawerClose');
    if (drawerClose) {
      drawerClose.addEventListener('click', closeDrawer);
    }
    var drawerOverlay = $('#drawerOverlay');
    if (drawerOverlay) {
      drawerOverlay.addEventListener('click', closeDrawer);
    }
    var toastAction = $('#toastAction');
    if (toastAction) {
      toastAction.addEventListener('click', function () {
        hideToast();
        openDrawer();
      });
    }

    var menuBtn = $('#menuBtn');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        if (state.menuOpen) {
          closeMenu();
        } else {
          openMenu();
        }
      });
    }
    var mobileMenu = $('#mobileMenu');
    if (mobileMenu) {
      mobileMenu.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
          closeMenu();
        }
      });
    }

    doc.addEventListener('click', function (event) {
      var add = event.target.closest('.add-btn');
      if (add) {
        toggleSelection(add.getAttribute('data-id'));
        return;
      }
      var remove = event.target.closest('[data-remove]');
      if (remove) {
        removeSelection(remove.getAttribute('data-remove'));
      }
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (state.drawerOpen) {
          closeDrawer();
          return;
        }
        if (state.menuOpen) {
          closeMenu();
          return;
        }
      }

      if (event.key === 'Tab' && state.drawerOpen) {
        var drawer = $('#selectionDrawer');
        if (!drawer) {
          return;
        }
        var focusable = $$('a[href], button:not([disabled])', drawer).filter(function (element) {
          return element.offsetParent !== null;
        });
        if (!focusable.length) {
          return;
        }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000 && state.menuOpen) {
        closeMenu();
      }
    });

    var logoUploadBtn = $('#logoUploadBtn');
    var logoInput = $('#logoInput');
    if (logoUploadBtn && logoInput) {
      logoUploadBtn.addEventListener('click', function () {
        logoInput.click();
      });
      logoInput.addEventListener('change', function () {
        handleLogoFile(logoInput.files && logoInput.files[0]);
        logoInput.value = '';
      });
    }
    var logoReset = $('#logoResetBtn');
    if (logoReset) {
      logoReset.addEventListener('click', function () {
        safeRemove(STORAGE_LOGO);
        applyLogo();
        showToast('toast.logoReset', false);
      });
    }

    var newsletter = $('#newsletterForm');
    if (newsletter) {
      newsletter.addEventListener('submit', handleNewsletter);
    }

    var admission = $('#admissionForm');
    if (admission) {
      admission.addEventListener('submit', handleAdmissionSubmit);
      $$('#admissionForm input, #admissionForm select, #admissionForm textarea').forEach(function (input) {
        input.addEventListener('input', function () {
          var field = input.closest('.field');
          if (field) {
            field.classList.remove('has-error');
          }
        });
      });
    }
    var newRequest = $('#newRequestBtn');
    if (newRequest) {
      newRequest.addEventListener('click', resetAdmission);
    }
  }

  function init() {
    initHeader();
    initFilters();
    initEvents();
    initReveal();
    applyLanguage(state.lang);
    syncSelection();
    applyLogo();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
