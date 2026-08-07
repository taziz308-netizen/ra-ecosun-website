import Logo from "./Logo";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
    const { t } = useI18n();
    return (
        <footer data-testid="footer" className="border-t border-white/10 bg-ink">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-10 py-16">
                <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-12 lg:col-span-6">
                        <div className="flex items-center gap-4 mb-6">
                            <Logo className="h-12 w-12" />
                            <div>
                                <div className="font-display uppercase text-2xl tracking-widest text-bone">RA Ecosun</div>
                                <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-safety">Clean &amp; Green</div>
                            </div>
                        </div>
                        <p className="text-white/50 max-w-lg leading-relaxed">{t("footer_tagline")}</p>
                    </div>

                    <div className="col-span-6 lg:col-span-3">
                        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-4">{t("footer_contact")}</div>
                        <ul className="space-y-2 font-display uppercase tracking-wider text-bone">
                            <li><a href="tel:+966506981154" className="editorial-link">+966 50 698 1154</a></li>
                            <li><a href="mailto:raees.h@raecosun.com" className="editorial-link">raees.h@raecosun.com</a></li>
                            <li className="text-white/60 text-sm normal-case tracking-normal font-sans">{t("contact_hq_val")}</li>
                        </ul>
                    </div>

                    <div className="col-span-6 lg:col-span-3">
                        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-4">{t("footer_navigate")}</div>
                        <ul className="space-y-2">
                            {[["nav_work","/#work"],["nav_services","/#services"],["nav_manifesto","/#manifesto"],["nav_voices","/#voices"],["nav_contact","/#contact"]].map(([k,h])=>(
                                <li key={h}><a href={h} className="editorial-link text-bone">{t(k)}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-6 border-t border-white/10 flex items-center justify-between flex-wrap gap-4 font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">
                    <span>© {new Date().getFullYear()} RA Ecosun Company. {t("footer_rights")}</span>
                    <div className="flex items-center gap-6">
                        <a href="/brochure" data-testid="footer-brochure-link" className="editorial-link">{t("footer_brochure")}</a>
                        <a href="/admin/login" data-testid="footer-admin-link" className="editorial-link">{t("footer_admin")}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
