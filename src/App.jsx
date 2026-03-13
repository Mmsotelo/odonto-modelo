import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Structure from "./components/Structure";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import TopBar from "./components/TopBar";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fcfcfa] text-slate-900">
      <TopBar />
      <Navbar />
      <Hero />
      <Services />
      <Structure />
      <Gallery />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}