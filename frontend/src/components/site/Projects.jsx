import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function Projects() {
    const { t } = useI18n();
    const [items, setItems] = useState([]);

    useEffect(() => {
        api.get("/projects").then(r => setItems(r.data)).catch(() => {});
    }, []);

    return (
        <section id="work" data-testid="projects" className="relative py-32 lg:py-40 px-6 lg:px-10 border-t border-white/10">
            <div className="max-w-[1600px] mx-auto">
                <div className="grid grid-cols-12 gap-8 mb-16">
                    <div className="col-span-12 lg:col-span-4">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3">
                            <span className="w-6 h-px bg-safety" /> {t("work_eyebrow")}
                        </div>
                    </div>
                    <div className="col-span-12 lg:col-span-8">
                        <h2 className="font-display uppercase leading-[0.9] tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-bone">
                            {t("work_h_a")}<br /><span className="italic font-light">{t("work_h_b")}</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6 lg:gap-8">
                    {items.map((p, i) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            data-testid={`project-${p.id}`}
                            className={`${
                                i === 0 ? "col-span-12 lg:col-span-8" :
                                i === 1 ? "col-span-12 lg:col-span-4" :
                                i === 2 ? "col-span-12 md:col-span-6 lg:col-span-4" :
                                i === 3 ? "col-span-12 md:col-span-6 lg:col-span-4" :
                                i === 4 ? "col-span-12 md:col-span-6 lg:col-span-4" :
                                          "col-span-12 md:col-span-6 lg:col-span-12"
                            }`}
                        >
                            <Link to={`/projects/${p.id}`} className="group block" data-testid={`project-link-${p.id}`}>
                                <div className={`relative overflow-hidden border border-white/10 ${
                                    i === 0 ? "aspect-[16/10]" : i === 5 ? "aspect-[21/6]" : "aspect-[4/5]"
                                }`}>
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        loading="lazy"
                                        className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-[1.04] transition-[filter,transform] duration-[1000ms] ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute top-4 start-4 font-mono text-[10px] uppercase tracking-[0.24em] text-safety bg-ink/80 px-2 py-1 border border-white/10">
                                        {p.year}
                                    </div>
                                    <div className="absolute bottom-4 end-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 font-mono text-[10px] uppercase tracking-[0.22em] bg-safety text-ink px-3 py-1.5">
                                        {t("cs_read")} →
                                    </div>
                                </div>
                                <div className="pt-5 flex items-start justify-between gap-6">
                                    <div>
                                        <h3 className="font-display uppercase text-xl lg:text-2xl tracking-tight text-bone group-hover:text-safety transition-colors">
                                            {p.title}
                                        </h3>
                                        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 mt-2">
                                            {p.location} — {p.scope}
                                        </div>
                                    </div>
                                    <span className="text-safety text-xl mt-1 group-hover:translate-x-1 transition-transform">↗</span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
