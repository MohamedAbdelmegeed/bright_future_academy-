/* ═══════════════════════════════════════════════════════════
   Bright Future Language Center — script.js
   ═══════════════════════════════════════════════════════════ */

/* ── TRANSLATIONS ────────────────────────────────────────── */
const T = {
    en: {
        /* Navbar */
        nav_about: 'About',
        nav_courses: 'Courses',
        nav_reviews: 'Reviews',
        nav_enroll: 'Enroll Now',
        /* Hero */
        badge: 'Language Learning — Reimagined',
        hero_title1: 'Learn Languages',
        hero_title2: 'With Confidence',
        hero_sub: 'Join hundreds of students learning English, German and French through practical courses designed for real-life communication.',
        btn_explore: 'Explore Courses',
        btn_learn: 'Learn More',
        stat_students: 'Students',
        stat_courses: 'Courses',
        stat_trainers: 'Expert Trainers',
        /* About */
        eyebrow_about: 'Why Choose Us',
        about_title: 'A Smarter Way\nto Learn a Language',
        about_p: 'We provide interactive online and offline language courses taught by experienced instructors. Our goal is to help students build confidence and communicate effectively in the real world.',
        f1_title: 'Practical Focus',
        f1_p: 'Lessons built around real-life situations — work, travel, and everyday conversation.',
        f2_title: 'Expert Instructors',
        f2_p: 'Certified teachers with years of experience helping students reach fluency.',
        f3_title: 'Flexible Learning',
        f3_p: 'Attend online or in-person — your schedule, your pace, your progress.',
        chip1: '🏆 Top-Rated Center',
        chip2: '📍 Cairo, Egypt',
        card_sub: 'Students have graduated from our programs and are now communicating confidently in their target language.',
        /* Courses */
        eyebrow_courses: 'Our Programs',
        courses_title: 'Choose Your Language',
        courses_sub: 'Three carefully structured programs to take you from beginner to confident speaker.',
        en_name: 'English Course',
        en_desc: 'Improve speaking, listening and business communication skills. From beginner to advanced — designed for modern professional life.',
        en_level: 'All Levels',
        de_name: 'German Course',
        de_desc: 'Learn German from beginner to intermediate levels with a structured curriculum that makes the language feel natural.',
        de_level: 'A1 – B2',
        fr_name: 'French Course',
        fr_desc: 'Master French conversation and grammar fundamentals. Build vocabulary and confidence to speak fluently in any setting.',
        fr_level: 'Beginner – Inter.',
        /* Testimonials */
        eyebrow_testi: 'Student Stories',
        testi_title: 'What Our Students Say',
        testi_sub: 'Real results from real people who committed to learning with Bright Future.',
        t1_quote: 'The English course helped me get a better job opportunity. I never thought I\'d be presenting in English within six months, but here I am.',
        t1_name: 'Sarah Mohamed',
        t1_role: 'English Course Graduate',
        t2_quote: 'Professional instructors and very practical lessons. The way they structure the material makes everything feel manageable — even German grammar!',
        t2_name: 'Ahmed Khaled',
        t2_role: 'German Course Student',
        /* Contact */
        eyebrow_contact: 'Get in Touch',
        contact_title: 'Start Your Journey Today',
        contact_sub: 'Have questions or ready to enroll? Reach out and our team will guide you to the right course.',
        email_label: 'Email us',
        phone_label: 'Call us',
        addr_label: 'Find us',
        form_title: 'Send us a Message',
        f_name: 'Full Name',
        f_name_ph: 'Your name',
        f_email: 'Email Address',
        f_email_ph: 'you@example.com',
        f_course: 'Interested Course',
        f_course_ph: 'Select a course…',
        f_msg: 'Message',
        f_msg_ph: 'Tell us about yourself or any questions…',
        f_submit: 'Send Message →',
        /* Footer */
        ft_desc: 'Helping students across Egypt communicate with confidence — one language at a time.',
        ft_nav: 'Navigate',
        ft_programs: 'Programs',
        ft_contact: 'Contact',
        ft_home: 'Home',
        ft_about: 'About',
        ft_courses: 'Courses',
        ft_copyright: '© 2025 Bright Future Language Center. All rights reserved.',
        ft_made: 'Developed by M.Abdelmegeed',
        /* Toast */
        toast_ok: '✅ Message sent! We\'ll be in touch soon.',
        toast_err: '⚠️ Please fill in your name and email.',
        toast_opt_err: '⚠️ من فضلك ادخل اسمك وبريدك الإلكتروني.',
    },

    ar: {
        nav_about: 'عن المركز',
        nav_courses: 'الكورسات',
        nav_reviews: 'آراء الطلاب',
        nav_enroll: 'سجّل الآن',
        badge: 'تعلُّم اللغات — بأسلوب جديد',
        hero_title1: 'تعلّم اللغات',
        hero_title2: 'بثقة واحترافية',
        hero_sub: 'انضم لمئات الطلاب الذين يتعلمون الإنجليزية والألمانية والفرنسية من خلال كورسات عملية مصممة للتواصل الحقيقي.',
        btn_explore: 'استكشف الكورسات',
        btn_learn: 'اعرف أكثر',
        stat_students: 'طالب',
        stat_courses: 'كورس',
        stat_trainers: 'مدرب متخصص',
        eyebrow_about: 'لماذا تختارنا؟',
        about_title: 'طريقة أذكى\nلتعلُّم اللغة',
        about_p: 'نقدم كورسات لغات تفاعلية أونلاين وأوفلاين يدرّسها مدربون ذوو خبرة. هدفنا مساعدة الطلاب على بناء الثقة والتواصل الفعّال في الحياة العملية.',
        f1_title: 'تركيز عملي',
        f1_p: 'دروس مبنية على مواقف الحياة الواقعية — العمل والسفر والمحادثة اليومية.',
        f2_title: 'مدربون متميزون',
        f2_p: 'معلمون معتمدون بخبرة سنوات في مساعدة الطلاب على الوصول للطلاقة.',
        f3_title: 'تعلّم مرن',
        f3_p: 'أونلاين أو حضوري — جدولك، وتيرتك، وتقدمك أنت.',
        chip1: '🏆 مركز الأعلى تقييماً',
        chip2: '📍 القاهرة، مصر',
        card_sub: 'تخرّج طلاب من برامجنا وهم الآن يتواصلون بثقة في لغتهم المستهدفة.',
        eyebrow_courses: 'برامجنا',
        courses_title: 'اختر لغتك',
        courses_sub: 'ثلاثة برامج مُهيكلة بعناية تأخذك من المبتدئ إلى المتحدث الواثق.',
        en_name: 'كورس الإنجليزية',
        en_desc: 'حسّن مهارات الكلام والاستماع والتواصل التجاري. من المبتدئ للمتقدم — مصمم للحياة المهنية العصرية.',
        en_level: 'جميع المستويات',
        de_name: 'كورس الألمانية',
        de_desc: 'تعلّم الألمانية من المبتدئ للمتوسط بمنهج منظم يجعل اللغة تبدو طبيعية وسهلة.',
        de_level: 'A1 – B2',
        fr_name: 'كورس الفرنسية',
        fr_desc: 'أتقن أساسيات المحادثة والنحو الفرنسي. ابنِ مفردات وثقة للتحدث بطلاقة في أي مكان.',
        fr_level: 'مبتدئ – متوسط',
        eyebrow_testi: 'قصص طلابنا',
        testi_title: 'ماذا يقول طلابنا؟',
        testi_sub: 'نتائج حقيقية من أشخاص حقيقيين التزموا بالتعلم مع Bright Future.',
        t1_quote: 'كورس الإنجليزية ساعدني في الحصول على فرصة عمل أفضل. لم أكن أتخيل أنني سأقدم عروضاً بالإنجليزية خلال ستة أشهر، لكن ها أنا ذا.',
        t1_name: 'سارة محمد',
        t1_role: 'خريجة كورس الإنجليزية',
        t2_quote: 'مدربون محترفون ودروس عملية جداً. طريقة تنظيم المادة تجعل كل شيء يبدو سهل المنال — حتى قواعد الألمانية!',
        t2_name: 'أحمد خالد',
        t2_role: 'طالب كورس الألمانية',
        eyebrow_contact: 'تواصل معنا',
        contact_title: 'ابدأ رحلتك اليوم',
        contact_sub: 'لديك أسئلة أو مستعد للتسجيل؟ تواصل معنا وسيرشدك فريقنا للكورس المناسب.',
        email_label: 'راسلنا',
        phone_label: 'اتصل بنا',
        addr_label: 'موقعنا',
        form_title: 'أرسل لنا رسالة',
        f_name: 'الاسم بالكامل',
        f_name_ph: 'اسمك',
        f_email: 'البريد الإلكتروني',
        f_email_ph: 'بريدك@مثال.com',
        f_course: 'الكورس المطلوب',
        f_course_ph: 'اختر كورساً…',
        f_msg: 'الرسالة',
        f_msg_ph: 'أخبرنا عن نفسك أو أي أسئلة لديك…',
        f_submit: 'إرسال الرسالة ←',
        ft_desc: 'نساعد الطلاب في جميع أنحاء مصر على التواصل بثقة — لغة واحدة في كل مرة.',
        ft_nav: 'تصفح',
        ft_programs: 'البرامج',
        ft_contact: 'التواصل',
        ft_home: 'الرئيسية',
        ft_about: 'عن المركز',
        ft_courses: 'الكورسات',
        ft_copyright: '© 2025 Bright Future Language Center. جميع الحقوق محفوظة.',
        ft_made: 'Developed by M.Abdelmegeed',
        toast_ok: '✅ تم الإرسال! سنتواصل معك قريباً.',
        toast_err: '⚠️ Please fill in your name and email.',
        toast_opt_err: '⚠️ من فضلك ادخل اسمك وبريدك الإلكتروني.',
    }
};

/* ── STATE ──────────────────────────────────────────────── */
let lang = 'en';

/* ── APPLY TRANSLATIONS ─────────────────────────────────── */
function applyLang(l) {
    lang = l;
    const t = T[l];
    document.documentElement.lang = l;
    document.body.classList.toggle('ar', l === 'ar');

    // Update every [data-i18n] element
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (!t[key]) return;
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = t[key];
        } else if (el.tagName === 'OPTION' && el.value === '') {
            el.textContent = t[key];
        } else {
            // Support \n for line breaks in titles
            el.innerHTML = t[key].replace(/\n/g, '<br>');
        }
    });

    // Active button
    document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === l);
    });

    // Save preference
    try { localStorage.setItem('bflc_lang', l); } catch (e) {}
}

/* ── DOM READY ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

    // Load saved lang
    let saved = 'en';
    try { saved = localStorage.getItem('bflc_lang') || 'en'; } catch (e) {}
    applyLang(saved);

    // Lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    /* ── NAVBAR SCROLL ──────────────────────────── */
    const navbar = document.getElementById('navbar');
    const backTop = document.getElementById('back-top');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 60;
        navbar.classList.toggle('scrolled', scrolled);
        backTop.classList.toggle('show', scrolled);
    }, { passive: true });

    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* ── HAMBURGER ──────────────────────────────── */
    const hamburger = document.getElementById('hamburger');
    const drawer = document.getElementById('drawer');
    hamburger.addEventListener('click', () => {
        const open = drawer.classList.toggle('open');
        hamburger.classList.toggle('open', open);
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        drawer.classList.remove('open');
        hamburger.classList.remove('open');
    }));

    /* ── SCROLL REVEAL ──────────────────────────── */
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('in');
                io.unobserve(e.target); }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => io.observe(el));

    /* ── COUNTER ANIMATION ──────────────────────── */
    const statsEl = document.querySelector('.hero-stats');
    if (statsEl) {
        const cio = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.stat-n[data-target]').forEach(runCounter);
                cio.disconnect();
            }
        }, { threshold: 0.6 });
        cio.observe(statsEl);
    }

    function runCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = target >= 10 ? '+' : '';
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 55));
        const id = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = cur + suffix;
            if (cur >= target) clearInterval(id);
        }, 22);
    }

    /* ── FORM SUBMIT ────────────────────────────── */
    document.getElementById('form-submit').addEventListener('click', () => {
        const name = document.getElementById('f-name').value.trim();
        const email = document.getElementById('f-email').value.trim();
        const t = T[lang];
        if (!name || !email) { showToast(lang === 'ar' ? t.toast_opt_err : t.toast_err); return; }
        showToast(t.toast_ok);
        ['f-name', 'f-email', 'f-course', 'f-msg'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
    });

    /* ── TOAST ──────────────────────────────────── */
    function showToast(msg) {
        const el = document.getElementById('toast');
        el.textContent = msg;
        el.classList.add('show');
        setTimeout(() => el.classList.remove('show'), 3600);
    }

});