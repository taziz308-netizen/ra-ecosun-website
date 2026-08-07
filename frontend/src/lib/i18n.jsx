import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";

const LangCtx = createContext(null);

const dict = {
    en: {
        _dir: "ltr",
        _label: "EN",
        _swap: "العربية",
        meta_strip_1: "N 21°32′ · E 39°10′ — Jeddah, KSA",
        meta_strip_2: "EPC · Solar · Civil · Electrical",
        meta_strip_3: "Est. 2018 — Reg. #RAE-KSA",

        nav_work: "Work",
        nav_services: "Services",
        nav_manifesto: "Manifesto",
        nav_voices: "Voices",
        nav_contact: "Contact",
        nav_cta: "Request a quote",
        nav_open_menu: "Open menu",

        hero_eyebrow: "RA Ecosun / Clean & Green",
        hero_l1: "We build",
        hero_l2_pre: "solar",
        hero_l2_mid: "at",
        hero_l2_post: "scale",
        hero_l3: "across the desert.",
        hero_lede: "Piling, tracker & module installation, HV/MV/LV cable works and dune-sand supply — engineered in Jeddah for utility-scale renewables across the Kingdom.",
        hero_cta_primary: "Start a project",
        hero_cta_secondary: "See the work",
        hero_scroll: "Scroll",

        stat_1: "PV Capacity Installed",
        stat_2: "Cable Laid HV/MV/LV",
        stat_3: "Piles Driven",
        stat_4: "Lost-Time Incidents 2025",

        work_eyebrow: "Selected work",
        work_h_a: "From dune to",
        work_h_b: "energised grid.",

        services_eyebrow: "Capabilities — 06",
        services_h_a: "Six services.",
        services_h_b: "One accountable crew.",
        services_lede: "Full-stack EPC delivery for utility-scale solar plus a dedicated dune-sand supply arm — vertically owned, contractually simple.",
        services_word: "Service",

        manifesto_eyebrow: "Manifesto",
        manifesto_h_a: "Four chapters",
        manifesto_h_b: "that define how we work.",

        voices_eyebrow: "Voices",
        voices_h_a: "The site engineers",
        voices_h_b: "who trust us.",

        contact_eyebrow: "Contact — Jeddah, KSA",
        contact_h_a: "Ready to",
        contact_h_b: "break ground?",
        contact_direct: "Direct — Raees Hussain",
        contact_email_label: "Email",
        contact_hq: "HQ",
        contact_hq_val: "Jeddah, Kingdom of Saudi Arabia",
        contact_coords: "N 21°32′ · E 39°10′",

        form_name: "01 · Name",
        form_email: "02 · Email",
        form_phone: "03 · Phone",
        form_company: "04 · Company",
        form_service: "05 · Service of interest",
        form_message: "06 · Brief",
        form_placeholder: "Site location, capacity, timeline, scope...",
        form_submit: "Send inquiry",
        form_submit_busy: "Transmitting…",
        form_err_required: "Fill in name, email and message.",
        form_ok: "Inquiry sent. Raees will be in touch shortly.",
        form_err_send: "Could not send. Please try phone or email.",

        footer_contact: "Contact",
        footer_navigate: "Navigate",
        footer_rights: "All rights reserved.",
        footer_admin: "Admin",
        footer_brochure: "Download brochure",
        footer_tagline: "Solar EPC contractor and dune-sand supplier headquartered in Jeddah. Building utility-scale renewables across the Kingdom.",

        // Services (mirrors backend content)
        svc_01_title: "Piling Work",
        svc_01_desc: "Ramming, pre-drilling and screw piles calibrated to soil resistance across sabkha, dune and rocky sub-strata.",
        svc_02_title: "Post Alignment",
        svc_02_desc: "Sub-millimetre GPS-guided alignment for torque-tube and fixed-tilt structures. Zero rework tolerance.",
        svc_03_title: "Tracker Installation",
        svc_03_desc: "Single-axis tracker assembly, torque tube stitching, damper install and commissioning.",
        svc_04_title: "Solar Module Installation",
        svc_04_desc: "Bifacial and mono-PERC module handling, clamping torque control and string integrity checks.",
        svc_05_title: "Cable Laying — HV / MV / LV",
        svc_05_desc: "Trenching, cable pulling, jointing and termination to IEC 60502 with megger and hi-pot testing.",
        svc_06_title: "Dune Sand Supply",
        svc_06_desc: "Graded, washed and screened dune sand for civil works and PV foundation beds. Consistent tickets, on-time convoys.",

        // Case study
        cs_back: "Back to work",
        cs_client: "Client",
        cs_location: "Location",
        cs_year: "Year",
        cs_duration: "Duration",
        cs_scope: "Scope of works",
        cs_metrics: "Key metrics",
        cs_challenge: "The challenge",
        cs_solution: "How we delivered",
        cs_gallery: "Site gallery",
        cs_quote_label: "Client voice",
        cs_cta_a: "Have a similar project?",
        cs_cta_b: "Talk to Raees.",
        cs_cta_button: "Start a project",
        cs_loading: "Loading case study…",
        cs_notfound: "Case study not found.",
        cs_read: "Read case study",
    },
    ar: {
        _dir: "rtl",
        _label: "AR",
        _swap: "English",
        meta_strip_1: "٢١°٣٢′ شمالاً · ٣٩°١٠′ شرقاً — جدة، المملكة العربية السعودية",
        meta_strip_2: "المقاولات · الطاقة الشمسية · المدني · الكهربائي",
        meta_strip_3: "تأسست ٢٠١٨ — رقم التسجيل RAE-KSA",

        nav_work: "أعمالنا",
        nav_services: "الخدمات",
        nav_manifesto: "منهجيتنا",
        nav_voices: "شهادات",
        nav_contact: "تواصل",
        nav_cta: "اطلب عرض سعر",
        nav_open_menu: "فتح القائمة",

        hero_eyebrow: "را إيكوصن / نظيف وأخضر",
        hero_l1: "نبني",
        hero_l2_pre: "الطاقة الشمسية",
        hero_l2_mid: "على",
        hero_l2_post: "نطاق واسع",
        hero_l3: "عبر الصحراء.",
        hero_lede: "أعمال الأوتاد وتركيب المتتبعات والوحدات الشمسية، مد الكابلات عالي/متوسط/منخفض الجهد، وتوريد رمل الكثبان — من جدة إلى مشاريع الطاقة المتجددة في المملكة.",
        hero_cta_primary: "ابدأ مشروعك",
        hero_cta_secondary: "شاهد أعمالنا",
        hero_scroll: "مرر",

        stat_1: "قدرة شمسية منفذة",
        stat_2: "كابلات ممدّدة HV/MV/LV",
        stat_3: "أوتاد مركّبة",
        stat_4: "حوادث فقد وقت ٢٠٢٥",

        work_eyebrow: "أعمال مختارة",
        work_h_a: "من الكثبان الرملية",
        work_h_b: "إلى شبكة كهربائية.",

        services_eyebrow: "قدراتنا — ٠٦",
        services_h_a: "ست خدمات.",
        services_h_b: "فريق واحد مسؤول.",
        services_lede: "تنفيذ كامل لمقاولات EPC لمشاريع الطاقة الشمسية بالإضافة إلى ذراع متخصصة لتوريد رمل الكثبان — ملكية رأسية وعقود بسيطة.",
        services_word: "خدمة",

        manifesto_eyebrow: "منهجيتنا",
        manifesto_h_a: "أربعة فصول",
        manifesto_h_b: "تحدد كيف نعمل.",

        voices_eyebrow: "شهادات",
        voices_h_a: "المهندسون في المواقع",
        voices_h_b: "الذين يثقون بنا.",

        contact_eyebrow: "تواصل — جدة، السعودية",
        contact_h_a: "جاهز لبدء",
        contact_h_b: "العمل الميداني؟",
        contact_direct: "مباشرة — رئيس حسين",
        contact_email_label: "البريد الإلكتروني",
        contact_hq: "المقر",
        contact_hq_val: "جدة، المملكة العربية السعودية",
        contact_coords: "٢١°٣٢′ شمالاً · ٣٩°١٠′ شرقاً",

        form_name: "٠١ · الاسم",
        form_email: "٠٢ · البريد الإلكتروني",
        form_phone: "٠٣ · الجوال",
        form_company: "٠٤ · الشركة",
        form_service: "٠٥ · الخدمة المطلوبة",
        form_message: "٠٦ · تفاصيل المشروع",
        form_placeholder: "الموقع، القدرة، الجدول الزمني، النطاق...",
        form_submit: "إرسال الطلب",
        form_submit_busy: "جارِ الإرسال…",
        form_err_required: "الرجاء إدخال الاسم والبريد والرسالة.",
        form_ok: "تم إرسال طلبك. سيتواصل معك رئيس قريباً.",
        form_err_send: "تعذر الإرسال. الرجاء الاتصال بالهاتف أو البريد.",

        footer_contact: "تواصل",
        footer_navigate: "التنقل",
        footer_rights: "جميع الحقوق محفوظة.",
        footer_admin: "لوحة التحكم",
        footer_brochure: "تحميل الكتيّب",
        footer_tagline: "مقاول EPC للطاقة الشمسية ومورّد لرمل الكثبان، مقره جدة. نبني مشاريع الطاقة المتجددة على نطاق واسع في جميع أنحاء المملكة.",

        svc_01_title: "أعمال الأوتاد",
        svc_01_desc: "طرق، حفر مسبق ولوالب معايرة حسب مقاومة التربة عبر السبخة والكثبان والصخور.",
        svc_02_title: "محاذاة القوائم",
        svc_02_desc: "محاذاة موجهة بـ GPS بدقة أقل من ملليمتر لهياكل التربو-تيوب والميل الثابت. لا مجال لإعادة العمل.",
        svc_03_title: "تركيب المتتبعات",
        svc_03_desc: "تجميع متتبعات أحادية المحور، خياطة أنابيب العزم، تركيب المخمدات والتشغيل.",
        svc_04_title: "تركيب الوحدات الشمسية",
        svc_04_desc: "معالجة الوحدات ثنائية الوجه وأحادية PERC مع ضبط عزم الشد وفحص السلامة.",
        svc_05_title: "مد الكابلات — HV / MV / LV",
        svc_05_desc: "الحفر، سحب الكابلات، الوصلات والنهايات وفق IEC 60502 مع اختبارات الميغر والجهد العالي.",
        svc_06_title: "توريد رمل الكثبان",
        svc_06_desc: "رمل كثبان مدرج ومغسول ومنخول للأعمال المدنية وقواعد الأنظمة الشمسية. تذاكر منتظمة وقوافل في الوقت المحدد.",

        cs_back: "عودة إلى الأعمال",
        cs_client: "العميل",
        cs_location: "الموقع",
        cs_year: "السنة",
        cs_duration: "المدة",
        cs_scope: "نطاق الأعمال",
        cs_metrics: "المؤشرات الرئيسية",
        cs_challenge: "التحدي",
        cs_solution: "كيف نفذنا",
        cs_gallery: "معرض الموقع",
        cs_quote_label: "شهادة العميل",
        cs_cta_a: "لديك مشروع مماثل؟",
        cs_cta_b: "تواصل مع رئيس.",
        cs_cta_button: "ابدأ مشروعك",
        cs_loading: "جارٍ التحميل…",
        cs_notfound: "لم يتم العثور على دراسة الحالة.",
        cs_read: "اقرأ دراسة الحالة",
    },
};

export function I18nProvider({ children }) {
    const [lang, setLang] = useState(() => localStorage.getItem("ra_lang") || "en");

    useEffect(() => {
        const d = dict[lang];
        document.documentElement.setAttribute("dir", d._dir);
        document.documentElement.setAttribute("lang", lang);
        localStorage.setItem("ra_lang", lang);
    }, [lang]);

    const t = useCallback((k) => dict[lang]?.[k] ?? dict.en[k] ?? k, [lang]);
    const toggle = useCallback(() => setLang((l) => (l === "en" ? "ar" : "en")), []);
    const value = useMemo(() => ({ lang, t, toggle, dir: dict[lang]._dir }), [lang, t, toggle]);

    return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useI18n() {
    const ctx = useContext(LangCtx);
    if (!ctx) throw new Error("useI18n must be inside I18nProvider");
    return ctx;
}
