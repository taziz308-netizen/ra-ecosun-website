import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { api } from "@/lib/api";

const services = [
    "Piling Work",
    "Post Alignment",
    "Tracker Installation",
    "Solar Module Installation",
    "HV / MV / LV Cabling",
    "Dune Sand Supply",
    "General",
];

export default function Contact() {
    const [f, setF] = useState({ name: "", email: "", phone: "", company: "", service: "General", message: "" });
    const [busy, setBusy] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!f.name || !f.email || !f.message) {
            toast.error("Fill in name, email and message.");
            return;
        }
        setBusy(true);
        try {
            await api.post("/inquiries", f);
            toast.success("Inquiry sent. Raees will be in touch shortly.");
            setF({ name: "", email: "", phone: "", company: "", service: "General", message: "" });
        } catch (err) {
            toast.error("Could not send. Please try phone or email.");
        } finally {
            setBusy(false);
        }
    };

    const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

    return (
        <section id="contact" data-testid="contact" className="relative py-32 lg:py-40 px-6 lg:px-10 border-t border-white/10">
            <div className="max-w-[1600px] mx-auto">
                <div className="grid grid-cols-12 gap-8 lg:gap-16">
                    {/* Left: intro + direct contact */}
                    <div className="col-span-12 lg:col-span-5">
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-safety flex items-center gap-3 mb-8">
                            <span className="w-6 h-px bg-safety" /> Contact — Jeddah, KSA
                        </div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display uppercase leading-[0.9] tracking-tighter text-5xl sm:text-6xl lg:text-7xl text-bone"
                        >
                            Ready to<br />break ground?
                        </motion.h2>

                        <div className="mt-12 space-y-8">
                            <a
                                href="tel:+966506981154"
                                data-testid="contact-phone"
                                className="block group border-t border-white/10 pt-6"
                            >
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">Direct — Raees Hussain</div>
                                <div className="font-display text-3xl lg:text-4xl text-bone group-hover:text-safety transition-colors">
                                    +966 50 698 1154
                                </div>
                            </a>
                            <a
                                href="mailto:raees.h@raecosun.com"
                                data-testid="contact-email"
                                className="block group border-t border-white/10 pt-6"
                            >
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">Email</div>
                                <div className="font-display text-2xl lg:text-3xl text-bone group-hover:text-safety transition-colors">
                                    raees.h@raecosun.com
                                </div>
                            </a>
                            <div className="border-t border-white/10 pt-6">
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">HQ</div>
                                <div className="font-display text-2xl text-bone">Jeddah, Kingdom of Saudi Arabia</div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mt-2">N 21°32′ · E 39°10′</div>
                            </div>
                        </div>
                    </div>

                    {/* Right: form */}
                    <div className="col-span-12 lg:col-span-7 lg:pl-16 lg:border-l border-white/10">
                        <form onSubmit={submit} data-testid="contact-form" className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <Field label="01 · Name" testid="field-name">
                                    <input required value={f.name} onChange={set("name")} data-testid="input-name"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                                <Field label="02 · Email" testid="field-email">
                                    <input required type="email" value={f.email} onChange={set("email")} data-testid="input-email"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                                <Field label="03 · Phone">
                                    <input value={f.phone} onChange={set("phone")} data-testid="input-phone"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                                <Field label="04 · Company">
                                    <input value={f.company} onChange={set("company")} data-testid="input-company"
                                        className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none" />
                                </Field>
                            </div>
                            <Field label="05 · Service of interest">
                                <select value={f.service} onChange={set("service")} data-testid="input-service"
                                    className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none">
                                    {services.map(s => <option key={s} value={s} className="bg-ink">{s}</option>)}
                                </select>
                            </Field>
                            <Field label="06 · Brief">
                                <textarea required rows={5} value={f.message} onChange={set("message")} data-testid="input-message"
                                    placeholder="Site location, capacity, timeline, scope..."
                                    className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none resize-none" />
                            </Field>

                            <button
                                type="submit"
                                disabled={busy}
                                data-testid="submit-inquiry"
                                className="w-full sm:w-auto inline-flex items-center gap-3 bg-safety text-ink px-8 py-4 font-mono text-[11px] uppercase tracking-[0.24em] hover:bg-bone disabled:opacity-50"
                            >
                                {busy ? "Transmitting…" : "Send inquiry"}
                                <span>→</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Field({ label, children, testid }) {
    return (
        <label className="block" data-testid={testid}>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 block mb-2">{label}</span>
            {children}
        </label>
    );
}
