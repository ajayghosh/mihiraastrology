import { Toaster } from "./components/ui/sonner";
import { LanguageProvider } from "./contexts/LanguageContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import AppointmentSection from "./components/AppointmentSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Toaster position="top-center" richColors />
        <Navbar />
        <div id="home">
          <HeroSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        <div id="about">
          <AboutSection />
        </div>
        <div id="testimonials">
          <TestimonialsSection />
        </div>
        <div id="appointment">
          <AppointmentSection />
        </div>
        <Footer />
      </div>
    </LanguageProvider>
  );
}