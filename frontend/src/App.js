import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import SmoothScroll from "@/components/SmoothScroll";
import { I18nProvider } from "@/lib/i18n";
import Home from "@/pages/Home";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import CaseStudy from "@/pages/CaseStudy";
import Brochure from "@/pages/Brochure";

function App() {
    return (
        <div className="App">
            <I18nProvider>
                <SmoothScroll>
                    <div className="grain-overlay" aria-hidden />
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/projects/:id" element={<CaseStudy />} />
                            <Route path="/brochure" element={<Brochure />} />
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/admin/login" element={<AdminLogin />} />
                        </Routes>
                    </BrowserRouter>
                    <Toaster
                        position="bottom-right"
                        theme="dark"
                        toastOptions={{
                            style: {
                                background: "#121214",
                                color: "#EDEDEA",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: 0,
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: 12,
                                letterSpacing: "0.05em",
                            },
                        }}
                    />
                </SmoothScroll>
            </I18nProvider>
        </div>
    );
}

export default App;
