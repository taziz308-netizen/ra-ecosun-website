import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "@/lib/api";

export default function Testimonials() {
    const [items, setItems] = useState([]);
    useEffect(() => {
        api.get("/testimonials").then(r => setItems(r.data)).catch(() => {});
    }, []);

    return (
        <section id="voices" data-testid="testimonials" className="relative py-32 lg:py-40 px-6 lg:px-10 bg-concrete border-t border-white/10">
            <div className="max-w-[1600px] mx-auto">
                <div className="grid grid-cols-12 gap-8 mb-20">
                    <div className="col-span-12 lg:col-span-4">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3">
                            <span className="w-6 h-px bg-safety" /> Voices
                        </div>
                    </div>
                    <div className="col-span-12 lg:col-span-8">
                        <h2 className="font-display uppercase leading-[0.9] tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-bone">
                            The site engineers<br />who trust us.
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-px bg-white/10 border border-white/10">
                    {items.map((t, i) => (
                        <motion.figure
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                            data-testid={`testimonial-${t.id}`}
                            className="bg-ink col-span-12 md:col-span-6 lg:col-span-4 p-8 lg:p-10 flex flex-col justify-between"
                        >
                            <span className="font-display text-safety text-6xl leading-none">&ldquo;</span>
                            <blockquote className="text-bone leading-relaxed text-lg mt-4">
                                {t.quote}
                            </blockquote>
                            <figcaption className="mt-8 pt-6 border-t border-white/10">
                                <div className="font-display uppercase tracking-wider text-bone">{t.author}</div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 mt-1">
                                    {t.role} · {t.company}
                                </div>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
