import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

const serviceKeys = [
    "svc_01_title", "svc_02_title", "svc_03_title", "svc_04_title", "svc_05_title", "svc_06_title", "General",
];

export default function Contact() {
    const { t } = useI18n();
    const [f, setF] = useState({ name: "", email: "", phone: "", company: "", service: "General", message: "" });
    const [busy, setBusy] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!f.name || !f.email || !f.message) {
            toast.error(t("form_err_required"));
            return;
        }
        setBusy(true);
        try {
            await api.post("/inquiries", f);
            toast.success(t("form_ok"));
            setF({ name: "", email: "", phone: "", company: "", service: "General", message: "" });
        } catch (err) {
            toast.error(t("form_err_send"));
        } finally {
            setBusy(false);
        }
    };

    const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

    return (
        <section id="contact" data-testid="contact" className="relative py-32 lg:py-40 px-6 lg:px-10 border-t border-white/10">
            <div className="max-w-[1600px] mx-auto">
                <div className="grid grid-cols-12 gap-8 lg:gap-16">
                    <div className="col-span-12 lg:col-span-5">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-8">
                            <span className="w-6 h-px bg-safety" /> {t("contact_eyebrow")}
                        </div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display uppercase leading-[0.9] tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-bone"
                        >
                            {t("contact_h_a")}<br />{t("contact_h_b")}
                        </motion.h2>

                        <div className="mt-12 space-y-8">
                            <a href="tel:+966506981154" data-testid="contact-phone" className="block group border-t border-white/10 pt-6">
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">{t("contact_direct")}</div>
                                <div className="font-display text-3xl lg:text-4xl text-bone group-hover:text-safety transition-colors">
                                    +966 50 698 1154
                                </div>
                            </a>
                            <a href="mailto:raees.h@raecosun.com" data-testid="contact-email" className="block group border-t border-white/10 pt-6">
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">{t("contact_email_label")}</div>
                                <div className="font-display text-2xl lg:text-3xl text-bone group-hover:text-safety transition-colors">
                                    raees.h@raecosun.com
                                </div>
                            </a>
                            <div className="border-t border-white/10 pt-6">
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">{t("contact_hq")}</div>
                                <div className="font-display text-2xl text-bone">{t("contact_hq_val")}</div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mt-2">{t("contact_coords")}</div>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-7 lg:ps-16 lg:border-s border-white/10">
                        <form onSubmit={submit} data-testid="contact-form" className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <Field label={t("form_name")}>
                                    <input required value={f.name} onChange={set("name")} data-testid="input-name"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                                <Field label={t("form_email")}>
                                    <input required type="email" value={f.email} onChange={set("email")} data-testid="input-email"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                                <Field label={t("form_phone")}>
                                    <input value={f.phone} onChange={set("phone")} data-testid="input-phone"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                                <Field label={t("form_company")}>
                                    <input value={f.company} onChange={set("company")} data-testid="input-company"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                            </div>
                            <Field label={t("form_service")}>
                                <select value={f.service} onChange={set("service")} data-testid="input-service"
                                    className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none">
                                    {serviceKeys.map(s => (
                                        <option key={s} value={s === "General" ? "General" : t(s)} className="bg-ink">
                                            {s === "General" ? "General" : t(s)}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                            <Field label={t("form_message")}>
                                <textarea required rows={5} value={f.message} onChange={set("message")} data-testid="input-message"
                                    placeholder={t("form_placeholder")}
                                    className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none resize-none" />
                            </Field>

                            <button
                                type="submit"
                                disabled={busy}
                                data-testid="submit-inquiry"
                                className="w-full sm:w-auto inline-flex items-center gap-3 bg-safety text-ink px-8 py-4 font-mono text-[11px] uppercase tracking-[0.24em] hover:bg-bone disabled:opacity-50"
                            >
                                {busy ? t("form_submit_busy") : t("form_submit")}
                                <span>→</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Field({ label, children }) {
    return (
        <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 block mb-2">{label}</span>
            {children}
        </label>
    );
}
