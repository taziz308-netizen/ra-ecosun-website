import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import WhatsAppCTA from "@/components/site/WhatsAppCTA";

const easeOutExpo = [0.16, 1, 0.3, 1];

export default function CaseStudy() {
    const { id } = useParams();
    const { t } = useI18n();
    const [p, setP] = useState(null);
    const [state, setState] = useState("loading");

    useEffect(() => {
        window.scrollTo(0, 0);
        api.get(`/projects/${id}`)
            .then(r => { setP(r.data); setState("ok"); })
            .catch(() => setState("notfound"));
    }, [id]);

    if (state === "loading") {
        return (
            <main className="min-h-screen bg-ink text-bone">
                <Nav />
                <div className="pt-40 px-6 lg:px-10 font-mono text-sm text-white/50">{t("cs_loading")}</div>
            </main>
        );
    }
    if (state === "notfound" || !p) {
        return (
            <main className="min-h-screen bg-ink text-bone">
                <Nav />
                <div className="pt-40 px-6 lg:px-10">
                    <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-safety mb-4">404</div>
                    <div className="font-display text-4xl">{t("cs_notfound")}</div>
                    <Link to="/#work" className="mt-8 inline-block editorial-link font-mono text-[10px] uppercase tracking-[0.24em]">← {t("cs_back")}</Link>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main data-testid="case-study" className="min-h-screen bg-ink text-bone">
            <Nav />

            {/* Hero */}
            <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 lg:px-10">
                <div className="max-w-[1600px] mx-auto">
                    <Link to="/#work" data-testid="cs-back" className="editorial-link font-mono text-[10px] uppercase tracking-[0.24em] text-white/60">← {t("cs_back")}</Link>

                    <div className="mt-8 grid grid-cols-12 gap-6 items-end">
                        <div className="col-span-12 lg:col-span-9">
                            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-6">
                                <span className="w-6 h-px bg-safety" /> Case study · {p.year}
                            </div>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.9, ease: easeOutExpo }}
                                data-testid="cs-title"
                                className="font-display uppercase leading-[0.88] tracking-tighter text-5xl sm:text-6xl lg:text-8xl text-bone"
                            >
                                {p.title}
                            </motion.h1>
                        </div>
                        <div className="col-span-12 lg:col-span-3">
                            <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/60 leading-relaxed">
                                {p.location}<br />{p.scope}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hero image */}
            <section className="px-6 lg:px-10">
                <div className="max-w-[1600px] mx-auto">
                    <div className="relative overflow-hidden border border-white/10 aspect-[16/9]">
                        <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                </div>
            </section>

            {/* Facts strip */}
            <section className="px-6 lg:px-10 mt-12 lg:mt-20">
                <div className="max-w-[1600px] mx-auto grid grid-cols-2 md:grid-cols-4 border-y border-white/10">
                    <Fact label={t("cs_client")} value={p.client} />
                    <Fact label={t("cs_location")} value={p.location} border />
                    <Fact label={t("cs_year")} value={p.year} border />
                    <Fact label={t("cs_duration")} value={p.duration} border />
                </div>
            </section>

            {/* Metrics */}
            <section className="px-6 lg:px-10 py-20 lg:py-28">
                <div className="max-w-[1600px] mx-auto">
                    <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-10">
                        <span className="w-6 h-px bg-safety" /> {t("cs_metrics")}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
                        {p.metrics?.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.06, ease: easeOutExpo }}
                                className="bg-ink p-8"
                                data-testid={`cs-metric-${i}`}
                            >
                                <div className="font-display text-5xl lg:text-6xl text-bone leading-none">{m.value}</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mt-4">{m.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Challenge + solution */}
            <section className="px-6 lg:px-10 pb-20 lg:pb-28">
                <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-12 lg:gap-24 border-t border-white/10 pt-16">
                    <div className="col-span-12 lg:col-span-6">
                        <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-safety mb-4">— 01</div>
                        <h3 className="font-display uppercase text-3xl lg:text-4xl tracking-tight text-bone mb-6">{t("cs_challenge")}</h3>
                        <p className="text-white/70 leading-relaxed text-lg">{p.challenge}</p>
                    </div>
                    <div className="col-span-12 lg:col-span-6">
                        <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-safety mb-4">— 02</div>
                        <h3 className="font-display uppercase text-3xl lg:text-4xl tracking-tight text-bone mb-6">{t("cs_solution")}</h3>
                        <p className="text-white/70 leading-relaxed text-lg">{p.solution}</p>
                        <ul className="mt-8 space-y-2">
                            {p.scope_items?.map((s, i) => (
                                <li key={i} className="flex items-center gap-3 text-white/70 border-t border-white/10 pt-3">
                                    <span className="font-mono text-[10px] text-safety">0{i + 1}</span>
                                    <span>{s}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Gallery */}
            {p.gallery?.length > 0 && (
                <section className="px-6 lg:px-10 pb-20 lg:pb-28">
                    <div className="max-w-[1600px] mx-auto">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-10">
                            <span className="w-6 h-px bg-safety" /> {t("cs_gallery")}
                        </div>
                        <div className="grid grid-cols-12 gap-4 lg:gap-6">
                            {p.gallery.map((g, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: easeOutExpo }}
                                    data-testid={`cs-gallery-${i}`}
                                    className={
                                        i === 0 ? "col-span-12 lg:col-span-8 aspect-[16/10] overflow-hidden border border-white/10" :
                                        i === 1 ? "col-span-12 lg:col-span-4 aspect-[4/5] overflow-hidden border border-white/10" :
                                        "col-span-12 md:col-span-6 lg:col-span-4 aspect-[4/3] overflow-hidden border border-white/10"
                                    }
                                >
                                    <img src={g} alt="" loading="lazy" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-[filter] duration-700" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Quote */}
            {p.quote && (
                <section className="px-6 lg:px-10 pb-20 lg:pb-28">
                    <div className="max-w-[1400px] mx-auto border-y border-white/10 py-16 lg:py-24">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-8">
                            <span className="w-6 h-px bg-safety" /> {t("cs_quote_label")}
                        </div>
                        <blockquote className="font-display text-3xl lg:text-5xl leading-[1.1] tracking-tight text-bone max-w-4xl">
                            &ldquo;{p.quote.text}&rdquo;
                        </blockquote>
                        <div className="mt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-white/60">
                            {p.quote.author} · {p.quote.role}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="px-6 lg:px-10 pb-32">
                <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-8 flex-wrap">
                    <div>
                        <h3 className="font-display uppercase text-4xl lg:text-6xl tracking-tighter text-bone leading-[0.95]">
                            {t("cs_cta_a")}<br /><span className="italic font-light text-safety">{t("cs_cta_b")}</span>
                        </h3>
                    </div>
                    <Link
                        to="/#contact"
                        data-testid="cs-cta"
                        className="inline-flex items-center gap-3 bg-safety text-ink px-8 py-4 font-mono text-[11px] uppercase tracking-[0.24em] hover:bg-bone"
                    >
                        {t("cs_cta_button")}
                        <span>→</span>
                    </Link>
                </div>
            </section>

            <Footer />
            <WhatsAppCTA />
        </main>
    );
}

function Fact({ label, value, border }) {
    return (
        <div className={`p-6 lg:p-8 ${border ? "md:border-s border-white/10" : ""}`}>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50">{label}</div>
            <div className="font-display uppercase text-lg lg:text-xl text-bone mt-2 tracking-wide">{value}</div>
        </div>
    );
}
