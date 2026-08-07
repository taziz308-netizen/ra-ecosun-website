import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const chaptersEn = [
    { n: "01", title: "Engineered, not improvised.", body: "Every pile, every clamp torque, every cable termination is executed to a written method statement and signed off in real time. Field discipline is our competitive edge." },
    { n: "02", title: "Built for the Kingdom's terrain.", body: "From sabkha to shifting dune, our crews calibrate ramming energy, pre-drill depth and post alignment to the soil we stand on — not a spec sheet from another continent." },
    { n: "03", title: "Owned end-to-end.", body: "Piling, structures, trackers, modules, HV/MV/LV cabling and dune-sand supply — one accountable contractor, one schedule, one QA/QC chain. No finger-pointing." },
    { n: "04", title: "Safety is a delivery metric.", body: "Zero lost-time incidents across 2025. Because a MW commissioned on time means nothing if a crew doesn't go home safe. We measure it. We publish it." },
];

const chaptersAr = [
    { n: "٠١", title: "هندسة لا ارتجال.", body: "كل وتد، كل عزم شد، كل نهاية كابل تُنفذ وفق منهجية مكتوبة وتُوثق فوراً. الانضباط الميداني هو ميزتنا التنافسية." },
    { n: "٠٢", title: "مبنيّ لتضاريس المملكة.", body: "من السبخة إلى الكثبان المتحركة، يعاير طاقمنا طاقة الطرق وعمق الحفر ومحاذاة القوائم للتربة التي نقف عليها — لا لصفحة مواصفات من قارة أخرى." },
    { n: "٠٣", title: "مسؤولية كاملة من البداية للنهاية.", body: "أوتاد، هياكل، متتبعات، وحدات، كابلات HV/MV/LV وتوريد رمل الكثبان — مقاول واحد مسؤول، جدول واحد، سلسلة ضمان جودة واحدة." },
    { n: "٠٤", title: "السلامة معيار للتسليم.", body: "صفر حوادث فقد وقت في ٢٠٢٥. لأن تسليم ميغاواط في الوقت لا يعني شيئاً إن لم يعُد الطاقم إلى بيته سالماً. نقيسها. ننشرها." },
];

export default function Manifesto() {
    const { lang, t } = useI18n();
    const chapters = lang === "ar" ? chaptersAr : chaptersEn;
    return (
        <section id="manifesto" data-testid="manifesto" className="relative py-32 lg:py-48 px-6 lg:px-10 border-t border-white/10">
            <div className="max-w-[1600px] mx-auto">
                <div className="grid grid-cols-12 gap-8 mb-20">
                    <div className="col-span-12 lg:col-span-4">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3">
                            <span className="w-6 h-px bg-safety" /> {t("manifesto_eyebrow")}
                        </div>
                    </div>
                    <div className="col-span-12 lg:col-span-8">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display uppercase leading-[0.9] tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-bone"
                        >
                            {t("manifesto_h_a")}<br />{t("manifesto_h_b")}
                        </motion.h2>
                    </div>
                </div>

                <div>
                    {chapters.map((c, i) => (
                        <motion.div
                            key={c.n}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                            data-testid={`manifesto-chapter-${i}`}
                            className="grid grid-cols-12 gap-8 py-10 lg:py-14 border-t border-white/10 group"
                        >
                            <div className="col-span-12 lg:col-span-2 font-mono text-safety text-2xl">— {c.n}</div>
                            <div className="col-span-12 lg:col-span-6">
                                <h3 className="font-display uppercase text-3xl lg:text-5xl tracking-tighter text-bone leading-[0.95]">
                                    {c.title}
                                </h3>
                            </div>
                            <div className="col-span-12 lg:col-span-4">
                                <p className="text-white/60 leading-relaxed">{c.body}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
