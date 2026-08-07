import FastMarquee from "react-fast-marquee";

export default function Marquee() {
    const items = [
        "CLEAN AND GREEN",
        "EPC CONTRACTOR",
        "PILING · TRACKERS · MODULES",
        "HV / MV / LV",
        "DUNE SAND SUPPLY",
        "JEDDAH · KSA",
    ];
    return (
        <section data-testid="marquee" className="border-y border-white/10 py-10 bg-ink">
            <FastMarquee speed={40} gradient={false} pauseOnHover>
                {items.concat(items).map((t, i) => (
                    <span
                        key={i}
                        className="outline-text font-display uppercase text-[10vw] leading-none tracking-tight px-8 flex items-center gap-8"
                    >
                        {t}
                        <span aria-hidden className="text-safety" style={{ WebkitTextStroke: 0, color: "#FFCC00" }}>✦</span>
                    </span>
                ))}
            </FastMarquee>
        </section>
    );
}
