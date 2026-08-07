import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Manifesto", href: "#manifesto" },
    { label: "Voices", href: "#voices" },
    { label: "Contact", href: "#contact" },
];

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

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
                    <a href="#top" data-testid="nav-logo" className="flex items-center gap-3 group">
                        <Logo className="h-8 w-8" />
                        <div className="hidden sm:flex flex-col leading-none">
                            <span className="font-display uppercase text-sm tracking-widest text-bone">RA Ecosun</span>
                            <span className="font-mono text-[10px] tracking-[0.25em] text-white/40 mt-0.5">CLEAN · GREEN</span>
                        </div>
                    </a>

                    <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
                        {links.map((l, i) => (
                            <a
                                key={l.href}
                                href={l.href}
                                data-testid={`nav-link-${l.label.toLowerCase()}`}
                                className="editorial-link font-mono text-xs uppercase tracking-[0.2em] text-white/80 hover:text-safety"
                            >
                                <span className="text-safety mr-2">0{i + 1}</span>
                                {l.label}
                            </a>
                        ))}
                    </nav>

                    <a
                        href="#contact"
                        data-testid="nav-cta"
                        className="hidden lg:inline-flex items-center gap-3 border border-white/20 hover-invert px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-bone hover:bg-safety hover:text-ink hover:border-safety"
                    >
                        Request a quote
                        <span aria-hidden>→</span>
                    </a>

                    <button
                        onClick={() => setOpen(true)}
                        data-testid="nav-menu-open"
                        className="lg:hidden text-bone p-2 border border-white/10"
                        aria-label="Open menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>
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
                                <li key={l.href}>
                                    <a
                                        onClick={() => setOpen(false)}
                                        href={l.href}
                                        className="flex items-baseline gap-4 font-display uppercase text-4xl tracking-tighter text-bone"
                                    >
                                        <span className="font-mono text-safety text-sm">0{i + 1}</span>
                                        {l.label}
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
