import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { api } from "@/lib/api";
import Logo from "@/components/site/Logo";

export default function AdminLogin() {
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
            const r = await api.post("/admin/login", { password });
            localStorage.setItem("ra_admin_token", r.data.token);
            toast.success("Authenticated");
            nav("/admin");
        } catch {
            toast.error("Invalid password");
        } finally {
            setBusy(false);
        }
    };

    return (
        <main data-testid="admin-login" className="min-h-screen bg-ink text-bone flex items-center justify-center px-6">
            <div className="w-full max-w-md border border-white/10 p-10 bg-concrete">
                <div className="flex items-center gap-4 mb-10">
                    <Logo className="h-10 w-10" />
                    <div>
                        <div className="font-display uppercase text-lg tracking-widest">RA Ecosun</div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-safety">Admin Console</div>
                    </div>
                </div>
                <form onSubmit={submit} className="space-y-6">
                    <label className="block">
                        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 block mb-2">Password</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            data-testid="admin-password"
                            className="w-full bg-transparent border border-white/15 focus:border-safety px-4 py-4 text-bone outline-none"
                            required
                        />
                    </label>
                    <button
                        type="submit"
                        disabled={busy}
                        data-testid="admin-login-submit"
                        className="w-full bg-safety text-ink py-4 font-mono text-[11px] uppercase tracking-[0.24em] hover:bg-bone disabled:opacity-50"
                    >
                        {busy ? "Verifying…" : "Enter Console"}
                    </button>
                </form>
                <a href="/" className="editorial-link font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 block mt-8">← Back to site</a>
            </div>
        </main>
    );
}
