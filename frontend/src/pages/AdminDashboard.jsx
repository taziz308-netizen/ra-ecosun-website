import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { adminApi } from "@/lib/api";
import Logo from "@/components/site/Logo";

export default function AdminDashboard() {
    const [inquiries, setInquiries] = useState([]);
    const [stats, setStats] = useState({ total: 0, new: 0, read: 0, archived: 0 });
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);
    const nav = useNavigate();

    const load = async () => {
        try {
            const client = adminApi();
            const [rInq, rSt] = await Promise.all([client.get("/admin/inquiries"), client.get("/admin/stats")]);
            setInquiries(rInq.data);
            setStats(rSt.data);
        } catch (err) {
            if (err?.response?.status === 401) {
                localStorage.removeItem("ra_admin_token");
                nav("/admin/login");
            }
        } finally { setLoading(false); }
    };

    useEffect(() => {
        if (!localStorage.getItem("ra_admin_token")) { nav("/admin/login"); return; }
        load();
    }, []);

    const setStatus = async (id, status) => {
        try {
            await adminApi().patch(`/admin/inquiries/${id}`, { status });
            toast.success(`Marked ${status}`);
            load();
            if (selected?.id === id) setSelected({ ...selected, status });
        } catch { toast.error("Failed"); }
    };

    const remove = async (id) => {
        if (!window.confirm("Delete this inquiry?")) return;
        try {
            await adminApi().delete(`/admin/inquiries/${id}`);
            toast.success("Deleted");
            setSelected(null);
            load();
        } catch { toast.error("Failed"); }
    };

    const logout = () => {
        localStorage.removeItem("ra_admin_token");
        nav("/admin/login");
    };

    return (
        <main data-testid="admin-dashboard" className="min-h-screen bg-ink text-bone">
            <header className="border-b border-white/10 px-6 lg:px-10 h-16 flex items-center justify-between sticky top-0 bg-ink/80 backdrop-blur-xl z-40">
                <div className="flex items-center gap-4">
                    <Logo className="h-8 w-8" />
                    <span className="font-display uppercase tracking-widest">RA Ecosun · Admin</span>
                </div>
                <button onClick={logout} data-testid="admin-logout" className="font-mono text-[10px] uppercase tracking-[0.24em] border border-white/15 px-4 py-2 hover:bg-safety hover:text-ink hover:border-safety">
                    Logout
                </button>
            </header>

            <section className="grid grid-cols-2 md:grid-cols-4 border-b border-white/10">
                {[
                    ["Total", stats.total],
                    ["New", stats.new],
                    ["Read", stats.read],
                    ["Archived", stats.archived],
                ].map(([l, v], i) => (
                    <div key={l} className={`p-8 ${i > 0 ? "border-l border-white/10" : ""}`} data-testid={`stat-${l.toLowerCase()}`}>
                        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50">{l}</div>
                        <div className="font-display text-5xl mt-2">{v}</div>
                    </div>
                ))}
            </section>

            <section className="grid grid-cols-12">
                <div className="col-span-12 lg:col-span-7 border-r border-white/10 min-h-[70vh]">
                    <div className="px-6 lg:px-10 py-6 border-b border-white/10 flex items-center justify-between">
                        <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/70">Inquiries — {inquiries.length}</div>
                        <button onClick={load} className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 hover:text-safety" data-testid="refresh-inquiries">↻ Refresh</button>
                    </div>
                    {loading ? (
                        <div className="p-10 font-mono text-sm text-white/50">Loading…</div>
                    ) : inquiries.length === 0 ? (
                        <div className="p-10 font-mono text-sm text-white/50">No inquiries yet.</div>
                    ) : (
                        <ul>
                            {inquiries.map(inq => (
                                <li
                                    key={inq.id}
                                    onClick={() => setSelected(inq)}
                                    data-testid={`inquiry-${inq.id}`}
                                    className={`px-6 lg:px-10 py-5 border-b border-white/10 cursor-pointer hover:bg-white/[0.03] ${selected?.id === inq.id ? "bg-white/[0.05]" : ""}`}
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-3">
                                                <span className={`inline-block w-2 h-2 ${inq.status === "new" ? "bg-safety" : inq.status === "read" ? "bg-white/40" : "bg-white/20"}`} />
                                                <span className="font-display uppercase text-lg tracking-wide truncate">{inq.name}</span>
                                            </div>
                                            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mt-1 truncate">
                                                {inq.service} — {inq.email}
                                            </div>
                                        </div>
                                        <div className="font-mono text-[10px] text-white/40">{new Date(inq.created_at).toLocaleDateString()}</div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="col-span-12 lg:col-span-5 p-6 lg:p-10">
                    {selected ? (
                        <div data-testid="inquiry-detail">
                            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-safety mb-4">Detail — {selected.status}</div>
                            <h2 className="font-display uppercase text-3xl tracking-tight text-bone">{selected.name}</h2>
                            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mt-2">{selected.email} · {selected.phone || "no phone"}</div>
                            {selected.company && <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">{selected.company}</div>}
                            <div className="mt-6 border-t border-white/10 pt-6">
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">Service</div>
                                <div className="text-bone">{selected.service}</div>
                            </div>
                            <div className="mt-6 border-t border-white/10 pt-6">
                                <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50 mb-2">Message</div>
                                <p className="text-white/80 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <button data-testid="mark-read" onClick={() => setStatus(selected.id, "read")} className="border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] hover:bg-white/10">Mark Read</button>
                                <button data-testid="mark-archived" onClick={() => setStatus(selected.id, "archived")} className="border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] hover:bg-white/10">Archive</button>
                                <button data-testid="mark-new" onClick={() => setStatus(selected.id, "new")} className="border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] hover:bg-white/10">Mark New</button>
                                <button data-testid="delete-inquiry" onClick={() => remove(selected.id)} className="border border-red-500/40 text-red-400 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.24em] hover:bg-red-500 hover:text-ink hover:border-red-500">Delete</button>
                            </div>
                        </div>
                    ) : (
                        <div className="font-mono text-sm text-white/40">Select an inquiry to view.</div>
                    )}
                </div>
            </section>
        </main>
    );
}
