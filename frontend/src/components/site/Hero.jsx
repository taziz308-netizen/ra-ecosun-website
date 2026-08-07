import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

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
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [0, 260]);
    const imgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
    const overlay = useTransform(scrollYProgress, [0, 1], [0.55, 0.9]);

    return (
        <section id="top" ref={ref} data-testid="hero" className="relative min-h-screen w-full overflow-hidden">
            {/* Parallax background image */}
            <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10">
                <img
                    src="https://images.pexels.com/photos/13627641/pexels-photo-13627641.jpeg"
                    alt="Solar farm at scale"
                    className="w-full h-[120%] object-cover object-center grayscale contrast-125"
                />
                <motion.div style={{ opacity: overlay }} className="absolute inset-0 bg-ink" />
                <div className="absolute inset-0 tech-grid opacity-30" />
            </motion.div>

            {/* Meta strip */}
            <div className="absolute top-16 lg:top-20 left-0 right-0 z-10 border-b border-white/10 bg-ink/40 backdrop-blur-sm">
                <div className="flex items-center justify-between px-6 lg:px-10 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">
                    <span>N 21°32′ · E 39°10′ — Jeddah, KSA</span>
                    <span className="hidden md:inline">EPC · Solar · Civil · Electrical</span>
                    <span>Est. 2018 — Reg. #RAE-KSA</span>
                </div>
            </div>

            {/* Content */}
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
                                RA Ecosun / Clean & Green
                            </motion.div>

                            <h1
                                data-testid="hero-title"
                                className="font-display uppercase text-bone leading-[0.86] tracking-tighter text-[15vw] sm:text-[13vw] lg:text-[9.4vw] font-semibold"
                            >
                                <MaskedLine delay={0.15}>We build</MaskedLine>
                                <MaskedLine delay={0.28}>
                                    solar <span className="italic font-light text-safety px-4">at</span> scale
                                </MaskedLine>
                                <MaskedLine delay={0.42}>across the desert.</MaskedLine>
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
                                Piling, tracker & module installation, HV/MV/LV cable works and dune-sand supply — engineered in Jeddah for utility-scale renewables across the Kingdom.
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
                                    Start a project
                                    <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                                </a>
                                <a
                                    href="#work"
                                    data-testid="hero-cta-secondary"
                                    className="editorial-link font-mono text-[11px] uppercase tracking-[0.24em] text-bone/90"
                                >
                                    See the work
                                </a>
                            </motion.div>
                        </div>
                    </div>

                    {/* Bottom stats strip */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.9, ease: easeOutExpo }}
                        className="mt-16 lg:mt-24 grid grid-cols-2 md:grid-cols-4 border-t border-white/15"
                    >
                        {[
                            ["1.4 GW", "PV Capacity Installed"],
                            ["620 km", "Cable Laid HV/MV/LV"],
                            ["96k+", "Piles Driven"],
                            ["0", "Lost-Time Incidents 2025"],
                        ].map(([n, l], i) => (
                            <div key={l} className={`py-6 pr-6 ${i > 0 ? "md:border-l border-white/15 md:pl-8" : ""}`}>
                                <div className="font-display text-3xl md:text-4xl text-bone">{n}</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 mt-2">{l}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-4 right-6 lg:right-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white/60"
            >
                <span>Scroll</span>
                <span className="w-10 h-px bg-white/40" />
            </motion.div>
        </section>
    );
}
