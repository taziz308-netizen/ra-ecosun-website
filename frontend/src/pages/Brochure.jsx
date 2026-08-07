import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import Logo from "@/components/site/Logo";

const CONTENT = {
    en: {
        dir: "ltr",
        brand_line: "Clean & Green · Est. 2018",
        title: "RA Ecosun Company",
        subtitle: "Solar EPC Contractor & Dune Sand Supplier — Jeddah, Kingdom of Saudi Arabia",
        section_about: "About",
        about: "RA Ecosun is a Jeddah-headquartered EPC contractor delivering utility-scale solar projects across the Kingdom. We own the full chain — piling, structures, trackers, modules, HV/MV/LV cabling — and operate a dedicated dune-sand supply arm.",
        section_services: "Capabilities",
        services: [
            ["01 · Piling Work", "Ramming, pre-drilling and screw piles calibrated to soil resistance."],
            ["02 · Post Alignment", "GPS-guided sub-millimetre alignment for torque-tube structures."],
            ["03 · Tracker Installation", "Single-axis tracker assembly and full commissioning."],
            ["04 · Module Installation", "Bifacial & mono-PERC handling with clamping torque control."],
            ["05 · HV / MV / LV Cabling", "Trenching, pulling, jointing and termination to IEC 60502."],
            ["06 · Dune Sand Supply", "Graded, washed, screened sand for civil & PV foundations."],
        ],
        section_stats: "Track record",
        stats: [
            ["1.4 GW", "PV Capacity Installed"],
            ["620 km", "Cable Laid HV/MV/LV"],
            ["96k+", "Piles Driven"],
            ["0", "Lost-Time Incidents 2025"],
        ],
        section_contact: "Contact",
        contact_person: "Raees Hussain — Managing Director",
        contact_phone: "+966 50 698 1154",
        contact_email: "raees.h@raecosun.com",
        contact_web: "raecosun.com",
        contact_addr: "Jeddah, Kingdom of Saudi Arabia",
        footer_note: "This brochure is a summary. For a project-specific proposal, please contact us directly.",
        download: "Download / Print PDF",
        back: "← Back to site",
    },
    ar: {
        dir: "rtl",
        brand_line: "نظيف وأخضر · تأسست ٢٠١٨",
        title: "شركة RA Ecosun",
        subtitle: "مقاول EPC للطاقة الشمسية ومورّد رمل الكثبان — جدة، المملكة العربية السعودية",
        section_about: "من نحن",
        about: "شركة RA Ecosun مقرها جدة، متخصصة في تنفيذ مشاريع الطاقة الشمسية بنطاق واسع في جميع أنحاء المملكة. نمتلك السلسلة الكاملة — أوتاد، هياكل، متتبعات، وحدات شمسية، كابلات HV/MV/LV — بالإضافة إلى ذراع مخصص لتوريد رمل الكثبان.",
        section_services: "قدراتنا",
        services: [
            ["٠١ · أعمال الأوتاد", "طرق، حفر مسبق، ولوالب معايرة حسب مقاومة التربة."],
            ["٠٢ · محاذاة القوائم", "محاذاة موجّهة بـ GPS بدقة تحت الملليمتر."],
            ["٠٣ · تركيب المتتبعات", "تجميع متتبعات أحادية المحور وتشغيل كامل."],
            ["٠٤ · تركيب الوحدات", "معالجة وحدات ثنائية الوجه وأحادية PERC مع ضبط عزم الشد."],
            ["٠٥ · مد كابلات HV/MV/LV", "حفر، سحب، وصلات ونهايات وفق IEC 60502."],
            ["٠٦ · توريد رمل الكثبان", "رمل مدرج ومغسول للأعمال المدنية وقواعد الأنظمة الشمسية."],
        ],
        section_stats: "سجلنا",
        stats: [
            ["١٫٤ جيغاواط", "قدرة شمسية منفذة"],
            ["٦٢٠ كم", "كابلات HV/MV/LV"],
            ["+٩٦ ألف", "أوتاد مركّبة"],
            ["٠", "حوادث فقد وقت ٢٠٢٥"],
        ],
        section_contact: "تواصل",
        contact_person: "رئيس حسين — المدير العام",
        contact_phone: "+966 50 698 1154",
        contact_email: "raees.h@raecosun.com",
        contact_web: "raecosun.com",
        contact_addr: "جدة، المملكة العربية السعودية",
        footer_note: "هذا الكتيّب ملخص. للحصول على عرض خاص بمشروعك، تواصل معنا مباشرة.",
        download: "تحميل / طباعة PDF",
        back: "→ عودة إلى الموقع",
    },
};

export default function Brochure() {
    const { lang } = useI18n();
    const c = CONTENT[lang] || CONTENT.en;

    useEffect(() => {
        document.title = "RA Ecosun — Company Brochure";
    }, []);

    return (
        <main data-testid="brochure" dir={c.dir} className="min-h-screen bg-bone text-ink">
            {/* Screen-only toolbar */}
            <div className="print:hidden sticky top-0 z-20 border-b border-black/10 bg-bone">
                <div className="max-w-[900px] mx-auto flex items-center justify-between px-6 py-4">
                    <Link to="/" className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70 hover:text-black">
                        {c.back}
                    </Link>
                    <button
                        onClick={() => window.print()}
                        data-testid="download-brochure"
                        className="inline-flex items-center gap-3 bg-ink text-bone px-5 py-3 font-mono text-[10px] uppercase tracking-[0.24em] hover:bg-safety hover:text-ink"
                    >
                        {c.download}
                        <span>⤓</span>
                    </button>
                </div>
            </div>

            <article className="brochure max-w-[900px] mx-auto p-10 lg:p-16">
                {/* Header */}
                <header className="flex items-center gap-6 border-b-2 border-ink pb-8">
                    <Logo className="h-20 w-20" />
                    <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink/60">{c.brand_line}</div>
                        <h1 className="font-display uppercase text-4xl lg:text-5xl leading-[0.95] tracking-tight text-ink mt-2">{c.title}</h1>
                        <div className="text-ink/70 mt-2 text-base">{c.subtitle}</div>
                    </div>
                </header>

                {/* About */}
                <section className="mt-10">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-3">— {c.section_about}</div>
                    <p className="text-ink/85 leading-relaxed text-[15px]">{c.about}</p>
                </section>

                {/* Stats */}
                <section className="mt-10">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-3">— {c.section_stats}</div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-ink/15 border border-ink/15">
                        {c.stats.map(([n, l]) => (
                            <div key={l} className="bg-bone p-4">
                                <div className="font-display text-2xl text-ink leading-none">{n}</div>
                                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink/60 mt-2">{l}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Services */}
                <section className="mt-10">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-3">— {c.section_services}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink/15 border border-ink/15">
                        {c.services.map(([t, d]) => (
                            <div key={t} className="bg-bone p-4">
                                <div className="font-display uppercase text-base text-ink">{t}</div>
                                <div className="text-ink/70 text-[13px] leading-relaxed mt-1">{d}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact */}
                <section className="mt-10 border-t-2 border-ink pt-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink/60 mb-3">— {c.section_contact}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <div className="font-display uppercase text-lg text-ink">{c.contact_person}</div>
                            <div className="text-ink/80 mt-1">{c.contact_addr}</div>
                        </div>
                        <div className="text-ink/85 space-y-1 text-[14px]">
                            <div><span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60 me-2">TEL</span> {c.contact_phone}</div>
                            <div><span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60 me-2">EMAIL</span> {c.contact_email}</div>
                            <div><span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/60 me-2">WEB</span> {c.contact_web}</div>
                        </div>
                    </div>
                </section>

                <footer className="mt-10 pt-4 border-t border-ink/20 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-ink/50">
                    <span>© {new Date().getFullYear()} RA Ecosun Company</span>
                    <span>{c.footer_note}</span>
                </footer>
            </article>
        </main>
    );
}
