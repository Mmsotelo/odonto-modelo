import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Structure from "./components/Structure";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import TopBar from "./components/TopBar";
import Team from "./components/Team";
import FAQ from "./components/FAQ";

export default function App() {
  return (
    <div className="min-h-screen bg-[#081120] text-white">
      <TopBar />
      <Navbar />
      <Hero />
      <Services />
      <Structure />
      <Team />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}