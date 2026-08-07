import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/lib/i18n";

const easeOutExpo = [0.16, 1, 0.3, 1];

function MaskedLine({ children, delay = 0 }) {
    return (
        <span className="mask-line">
            <motion.span
                className="mask-inner"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease: easeOutExpo, delay }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function Hero() {
    const ref = useRef(null);
    const { t } = useI18n();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 260]);
    const imgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
    const overlay = useTransform(scrollYProgress, [0, 1], [0.55, 0.9]);

    return (
        <section id="top" ref={ref} data-testid="hero" className="relative min-h-screen w-full overflow-hidden">
            <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10">
                <img
                    src="https://images.pexels.com/photos/13627641/pexels-photo-13627641.jpeg"
                    alt="Solar farm at scale"
                    className="w-full h-[120%] object-cover object-center grayscale contrast-125"
                />
                <motion.div style={{ opacity: overlay }} className="absolute inset-0 bg-ink" />
                <div className="absolute inset-0 tech-grid opacity-30" />
            </motion.div>

            <div className="absolute top-16 lg:top-20 left-0 right-0 z-10 border-b border-white/10 bg-ink/40 backdrop-blur-sm">
                <div className="flex items-center justify-between px-6 lg:px-10 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/70 gap-4">
                    <span>{t("meta_strip_1")}</span>
                    <span className="hidden md:inline">{t("meta_strip_2")}</span>
                    <span className="hidden sm:inline">{t("meta_strip_3")}</span>
                </div>
            </div>

            <motion.div style={{ y }} className="relative z-10 min-h-screen flex flex-col justify-end px-6 lg:px-10 pb-16 pt-32">
                <div className="max-w-[1600px] mx-auto w-full">
                    <div className="grid grid-cols-12 gap-6 items-end">
                        <div className="col-span-12 lg:col-span-8">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.1, duration: 0.6 }}
                                className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-safety mb-8"
                                data-testid="hero-eyebrow"
                            >
                                <span className="w-8 h-px bg-safety" />
                                {t("hero_eyebrow")}
                            </motion.div>

                            <h1
                                data-testid="hero-title"
                                className="font-display uppercase text-bone leading-[0.86] tracking-tighter text-[13vw] sm:text-[11vw] lg:text-[8.2vw] font-semibold"
                            >
                                <MaskedLine delay={0.15}>{t("hero_l1")}</MaskedLine>
                                <MaskedLine delay={0.28}>
                                    {t("hero_l2_pre")}{" "}
                                    <span className="italic font-light text-safety px-2">{t("hero_l2_mid")}</span>{" "}
                                    {t("hero_l2_post")}
                                </MaskedLine>
                                <MaskedLine delay={0.42}>{t("hero_l3")}</MaskedLine>
                            </h1>
                        </div>

                        <div className="col-span-12 lg:col-span-4 lg:pl-8 lg:border-l lg:border-white/15">
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7, duration: 0.8, ease: easeOutExpo }}
                                data-testid="hero-lede"
                                className="text-base lg:text-lg text-white/70 leading-relaxed max-w-md"
                            >
                                {t("hero_lede")}
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.0, duration: 0.6 }}
                                className="mt-8 flex items-center gap-4"
                            >
                                <a
                                    href="#contact"
                                    data-testid="hero-cta-primary"
                                    className="group inline-flex items-center gap-3 bg-safety text-ink px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.24em] hover:bg-bone"
                                >
                                    {t("hero_cta_primary")}
                                    <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                                </a>
                                <a
                                    href="#work"
                                    data-testid="hero-cta-secondary"
                                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.24em] text-bone/90"
                                >
                                    {t("hero_cta_secondary")}
                                </a>
                            </motion.div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.9, ease: easeOutExpo }}
                        className="mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 border-t border-white/15"
                    >
                        {[
                            ["1.4 GW", t("stat_1")],
                            ["620 km", t("stat_2")],
                            ["96k+", t("stat_3")],
                            ["0", t("stat_4")],
                        ].map(([n, l], i) => (
                            <div key={l} className={`py-6 pr-6 ${i > 0 ? "md:border-l border-white/15 md:pl-8" : ""}`}>
                                <div className="font-display text-3xl md:text-4xl text-bone">{n}</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mt-2">{l}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-4 right-6 lg:right-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white/60"
            >
                <span>{t("hero_scroll")}</span>
                <span className="w-10 h-px bg-white/40" />
            </motion.div>
        </section>
    );
}
