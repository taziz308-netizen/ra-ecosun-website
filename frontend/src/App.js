import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import SmoothScroll from "@/components/SmoothScroll";
import Home from "@/pages/Home";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";

function App() {
    return (
        <div className="App">
            <SmoothScroll>
                <div className="grain-overlay" aria-hidden />
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<Home />} />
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
        </div>
    );
}

export default App;
