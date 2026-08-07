import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

const images = [
    "https://images.unsplash.com/photo-1583024011792-b165975b52f5",
    "https://images.pexels.com/photos/34052052/pexels-photo-34052052.jpeg",
    "https://images.unsplash.com/photo-1674606071893-2a9023075f70",
    "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
    "https://images.pexels.com/photos/33536998/pexels-photo-33536998.jpeg",
    "https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg",
];

export default function Services() {
    const { t } = useI18n();
    const [items, setItems] = useState([]);

    useEffect(() => {
        api.get("/services").then(r => setItems(r.data)).catch(() => {});
    }, []);

    return (
        <section id="services" data-testid="services" className="relative py-32 lg:py-40 px-6 lg:px-10 bg-concrete border-t border-white/10">
            <div className="max-w-[1600px] mx-auto">
                <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
                    <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-6">
                            <span className="w-6 h-px bg-safety" /> {t("services_eyebrow")}
                        </div>
                        <h2 className="font-display uppercase leading-[0.9] tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-bone">
                            {t("services_h_a")}<br />{t("services_h_b")}
                        </h2>
                    </div>
                    <p className="max-w-sm text-white/60">{t("services_lede")}</p>
                </div>

                <div className="grid grid-cols-12 gap-px bg-white/10 border border-white/10">
                    {items.map((s, i) => (
                        <motion.article
                            key={s.code}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            data-testid={`service-${s.code}`}
                            className={`bg-ink group relative overflow-hidden col-span-12 md:col-span-6 lg:col-span-4 ${
                                i === 0 || i === 3 ? "lg:col-span-5" : i === 1 || i === 4 ? "lg:col-span-4" : "lg:col-span-3"
                            }`}
                        >
                            <div className="aspect-[4/3] overflow-hidden bg-black">
                                <img
                                    src={images[i % images.length]}
                                    alt={t(`svc_${s.code}_title`)}
                                    loading="lazy"
                                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-[filter,transform] duration-[900ms] ease-out"
                                />
                            </div>
                            <div className="p-6 lg:p-8 border-t border-white/10">
                                <div className="flex items-baseline justify-between mb-4">
                                    <span className="font-mono text-[11px] tracking-[0.25em] text-safety">— {s.code}</span>
                                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40">{t("services_word")}</span>
                                </div>
                                <h3 className="font-display uppercase text-2xl lg:text-3xl tracking-tight text-bone leading-tight mb-3">
                                    {t(`svc_${s.code}_title`)}
                                </h3>
                                <p className="text-white/60 text-sm leading-relaxed">{t(`svc_${s.code}_desc`)}</p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
