import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Manifesto from "@/components/site/Manifesto";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import WhatsAppCTA from "@/components/site/WhatsAppCTA";

export default function Home() {
    return (
        <main data-testid="home" className="bg-ink text-bone">
            <Nav />
            <Hero />
            <Marquee />
            <Projects />
            <Services />
            <Manifesto />
            <Testimonials />
            <Contact />
            <Footer />
            <WhatsAppCTA />
        </main>
    );
}
