import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Languages } from "lucide-react";
import Logo from "./Logo";
import { useI18n } from "@/lib/i18n";

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { t, toggle, lang } = useI18n();

    const links = [
        { key: "nav_work", href: "#work" },
        { key: "nav_services", href: "#services" },
        { key: "nav_manifesto", href: "#manifesto" },
        { key: "nav_voices", href: "#voices" },
        { key: "nav_contact", href: "#contact" },
    ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const LangBtn = (
        <button
            onClick={toggle}
            data-testid="lang-toggle"
            aria-label="Toggle language"
            className="inline-flex items-center gap-2 border border-white/15 hover:border-safety hover:text-safety px-3 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-bone"
        >
            <Languages className="h-3.5 w-3.5" />
            {lang === "en" ? "AR" : "EN"}
        </button>
    );

    return (
        <>
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                data-testid="site-nav"
                className={`fixed top-0 left-0 right-0 z-50 transition-[background,border-color] duration-300 ${
                    scrolled ? "bg-ink/70 backdrop-blur-xl border-b border-white/10" : "bg-transparent border-b border-transparent"
                }`}
            >
                <div className="flex items-center justify-between px-6 lg:px-10 h-16">
                    <a href="/" data-testid="nav-logo" className="flex items-center gap-3 group">
                        <Logo className="h-8 w-8" />
                        <div className="hidden sm:flex flex-col leading-none">
                            <span className="font-display uppercase text-sm tracking-widest text-bone">RA Ecosun</span>
                            <span className="font-mono text-[10px] tracking-[0.25em] text-white/40 mt-0.5">CLEAN · GREEN</span>
                        </div>
                    </a>

                    <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
                        {links.map((l, i) => (
                            <a
                                key={l.key}
                                href={l.href}
                                data-testid={`nav-link-${l.key}`}
                                className="editorial-link font-mono text-xs uppercase tracking-[0.2em] text-white/80 hover:text-safety"
                            >
                                <span className="text-safety mx-2">0{i + 1}</span>
                                {t(l.key)}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden lg:flex items-center gap-3">
                        {LangBtn}
                        <a
                            href="#contact"
                            data-testid="nav-cta"
                            className="inline-flex items-center gap-3 border border-white/20 hover-invert px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-bone hover:bg-safety hover:text-ink hover:border-safety"
                        >
                            {t("nav_cta")}
                            <span aria-hidden>→</span>
                        </a>
                    </div>

                    <div className="lg:hidden flex items-center gap-2">
                        {LangBtn}
                        <button
                            onClick={() => setOpen(true)}
                            data-testid="nav-menu-open"
                            className="text-bone p-2 border border-white/10"
                            aria-label={t("nav_open_menu")}
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-ink"
                        data-testid="mobile-menu"
                    >
                        <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <Logo className="h-8 w-8" />
                                <span className="font-display uppercase text-sm tracking-widest">RA Ecosun</span>
                            </div>
                            <button data-testid="nav-menu-close" onClick={() => setOpen(false)} className="p-2 border border-white/10">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <ul className="px-6 py-10 space-y-6">
                            {links.map((l, i) => (
                                <li key={l.key}>
                                    <a
                                        onClick={() => setOpen(false)}
                                        href={l.href}
                                        className="flex items-baseline gap-4 font-display uppercase text-4xl tracking-tighter text-bone"
                                    >
                                        <span className="font-mono text-safety text-sm">0{i + 1}</span>
                                        {t(l.key)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
