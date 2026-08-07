import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const PHONE = "966506981154"; // international, no +
const messages = {
    en: "Hi Raees, I'm interested in RA Ecosun's services for a solar project.",
    ar: "مرحبًا رئيس، أنا مهتم بخدمات RA Ecosun لمشروع طاقة شمسية.",
};
const strings = {
    en: {
        chip: "Chat with Raees",
        title: "Talk to Raees on WhatsApp",
        sub: "Typical reply time: under 1 hour · Business hours KSA",
        cta: "Open WhatsApp",
        close: "Close",
    },
    ar: {
        chip: "تواصل مع رئيس",
        title: "تحدث مع رئيس على واتساب",
        sub: "زمن الرد المعتاد: أقل من ساعة · ساعات العمل بتوقيت السعودية",
        cta: "فتح واتساب",
        close: "إغلاق",
    },
};

export default function WhatsAppCTA() {
    const { lang } = useI18n();
    const s = strings[lang] || strings.en;
    const [open, setOpen] = useState(false);
    const [hint, setHint] = useState(false);

    // One-time gentle nudge after 6s to surface the button
    useEffect(() => {
        const seen = sessionStorage.getItem("ra_wa_hinted");
        if (seen) return;
        const timer = setTimeout(() => {
            setHint(true);
            sessionStorage.setItem("ra_wa_hinted", "1");
            setTimeout(() => setHint(false), 4200);
        }, 6000);
        return () => clearTimeout(timer);
    }, []);

    const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(messages[lang] || messages.en)}`;

    return (
        <>
            {/* Floating button */}
            <div
                className={`fixed z-40 bottom-5 ${lang === "ar" ? "left-5" : "right-5"} flex items-end gap-3`}
                data-testid="whatsapp-cta"
            >
                <AnimatePresence>
                    {hint && !open && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className={`hidden sm:block bg-ink border border-white/15 px-4 py-3 max-w-xs ${lang === "ar" ? "ms-0" : "me-0"}`}
                        >
                            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-safety mb-1">RA Ecosun</div>
                            <div className="text-bone text-sm leading-snug">{s.chip} → +966 50 698 1154</div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    onClick={() => setOpen(true)}
                    data-testid="whatsapp-button"
                    aria-label={s.chip}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="relative group h-14 w-14 sm:h-16 sm:w-16 bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] flex items-center justify-center border border-white/10"
                >
                    <span className="absolute inset-0 animate-ping bg-[#25D366] opacity-30" />
                    <WhatsAppGlyph className="h-7 w-7 relative" />
                </motion.button>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-ink/70 backdrop-blur-sm px-4"
                        onClick={() => setOpen(false)}
                        data-testid="whatsapp-modal"
                    >
                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 40, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-md bg-ink border border-white/10"
                        >
                            <div className="flex items-center justify-between p-4 border-b border-white/10">
                                <div className="flex items-center gap-3">
                                    <div className="h-9 w-9 bg-[#25D366] text-white flex items-center justify-center">
                                        <WhatsAppGlyph className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-display uppercase tracking-widest text-bone">Raees Hussain</div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">RA Ecosun · Jeddah</div>
                                    </div>
                                </div>
                                <button onClick={() => setOpen(false)} aria-label={s.close} data-testid="whatsapp-close" className="p-2 border border-white/10 text-white/70 hover:text-safety hover:border-safety">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <div className="p-6">
                                <div className="font-display uppercase text-2xl leading-tight text-bone">{s.title}</div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50 mt-3">{s.sub}</div>
                                <div className="mt-6 p-4 bg-concrete border-s-2 border-safety text-white/80 text-sm leading-relaxed">
                                    {messages[lang] || messages.en}
                                </div>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="whatsapp-open"
                                    className="mt-6 w-full inline-flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 font-mono text-[11px] uppercase tracking-[0.24em] hover:brightness-110"
                                >
                                    <WhatsAppGlyph className="h-4 w-4" />
                                    {s.cta}
                                </a>
                                <div className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">+966 50 698 1154</div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function WhatsAppGlyph({ className = "h-6 w-6" }) {
    return (
        <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden>
            <path d="M19.11 17.42c-.28-.14-1.63-.8-1.88-.9-.25-.09-.44-.14-.62.14-.19.28-.71.9-.87 1.08-.16.19-.32.21-.6.07-.28-.14-1.16-.43-2.22-1.36-.82-.73-1.37-1.63-1.53-1.91-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.62-1.5-.85-2.05-.22-.53-.45-.46-.62-.47l-.53-.01c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1 2.72 1.14 2.9c.14.19 1.98 3.02 4.8 4.24.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.63-.66 1.86-1.3.23-.65.23-1.2.16-1.31-.07-.11-.25-.18-.53-.32z"/>
            <path d="M27.36 4.62A15.87 15.87 0 0 0 16.02.03C7.15.03 0 7.18 0 16.03c0 2.82.74 5.56 2.15 7.98L.05 32l8.19-2.14a15.9 15.9 0 0 0 7.78 1.98h.01c8.86 0 16.01-7.15 16.01-16 0-4.28-1.66-8.3-4.68-11.22zM16.03 29.14h-.01a13.06 13.06 0 0 1-6.66-1.82l-.48-.28-4.86 1.27 1.3-4.74-.31-.5a13.14 13.14 0 0 1-2-6.98c0-7.28 5.92-13.19 13.2-13.19 3.53 0 6.85 1.37 9.35 3.87a13.11 13.11 0 0 1 3.87 9.34c-.01 7.27-5.93 13.03-13.4 13.03z"/>
        </svg>
    );
}
