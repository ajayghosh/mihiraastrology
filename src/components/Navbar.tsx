import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Menu,
  Globe,
} from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import logo from "../images/logo.png";

const translations = {
  ml: {
    location: "കൊച്ചി, കേരളം",
    socialMedia: "Social Media :",
    home: "Home",
    about: "About",
    services: "Services",
    testimonials: "Testimonials",
    contact: "Contact",
  },
  en: {
    location: "Kochi, Kerala",
    socialMedia: "Social Media :",
    home: "Home",
    about: "About",
    services: "Services",
    testimonials: "Testimonials",
    contact: "Contact",
  },
};

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    console.log("🚀 Navbar component mounted!");

    const handleScroll = () => {
      const scrollY = window.scrollY;
      console.log("📜 Scrolling! Position:", scrollY);

      if (scrollY > 10) {
        console.log("✅ Setting scrolled to TRUE");
        setIsScrolled(true);
      } else {
        console.log("❌ Setting scrolled to FALSE");
        setIsScrolled(false);
      }
    };

    // Add scroll listener
    window.addEventListener("scroll", handleScroll);
    console.log("👂 Scroll listener attached");

    // Check initial position
    handleScroll();

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
      console.log("🧹 Cleanup: scroll listener removed");
    };
  }, []);

  // Separate useEffect to watch isScrolled changes
  useEffect(() => {
    console.log("🎯 isScrolled state is now:", isScrolled);
    console.log(
      "📋 Class will be:",
      `navbar-wrapper ${isScrolled ? "scrollon" : ""}`,
    );
  }, [isScrolled]);

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "services",
        "about",
        "testimonials",
        "appointment",
      ];
      const scrollPosition = window.scrollY + 200; // Offset for navbar height

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  console.log("🔄 Navbar rendering, isScrolled:", isScrolled);

  return (
    <nav className="sticky top-0 z-50 bg-[#5C3317]"   style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 50,
    backgroundColor: "#5C3317",
  }}>
      {/* Top Bar */}
      <div className="text-white py-2 border-b border-white/10 bg-[#6d4025]">
        <div className="container mx-auto px-4 max-w-full md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px]">
          <div className="flex flex-row items-center justify-between gap-2 text-xs md:text-sm">
            {/* Left - Contact Info */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-4 lg:gap-6">
              <div className="flex items-center gap-1 md:gap-2 hidden md:flex">
                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-[#FFD700]" />
                <span className="text-white/80">
                  {t.location}
                </span>
              </div>
              <div className="flex items-center gap-1 md:gap-2 hidden md:flex">
                <Mail className="w-3 h-3 md:w-4 md:h-4 text-[#FFD700]" />
                <span className="text-white/80">
                  astro@jyothisham.com
                </span>
              </div>
              <div className="flex items-center gap-1 md:gap-2">
                <Phone className="w-3 h-3 md:w-4 md:h-4 text-[#FFD700]" />
                <span className="text-white/80">
                  +91 484 123 4567
                </span>
              </div>
            </div>

            {/* Right - Social Media */}
            <div className="flex items-center justify-center md:justify-end gap-2 md:gap-3">
              <span className="text-white/80 hidden md:inline">
                {t.socialMedia}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="#"
                  className="text-white/70 hover:text-[#FFD700] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#FFD700] transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#FFD700] transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#FFD700] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`navbar-wrapper ${isScrolled ? "scrollon" : ""}`}
      >
        <div className="container mx-auto px-4 max-w-full md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px] relative z-10">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2 md:gap-3 logo">
              <img
                src={logo}
                alt="ജ്യോതിഷം Logo"
                className="w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px] h-auto object-fill"
              />
            </div>

            {/* Desktop Navigation Links - Moved to Right */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
                <a
                  href="#home"
                  className={`transition-colors relative pb-1 text-sm lg:text-base ${
                    activeSection === "home"
                      ? "text-white border-b-2 border-[#FFD700]"
                      : "text-white/80 hover:text-[#FFD700]"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection("home");
                    document
                      .getElementById("home")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t.home}
                </a>

                <a
                  href="#services"
                  className={`transition-colors relative pb-1 text-sm lg:text-base ${
                    activeSection === "services"
                      ? "text-white border-b-2 border-[#FFD700]"
                      : "text-white/80 hover:text-[#FFD700]"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection("services");
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t.services}
                </a>
                <a
                  href="#about"
                  className={`transition-colors relative pb-1 text-sm lg:text-base ${
                    activeSection === "about"
                      ? "text-white border-b-2 border-[#FFD700]"
                      : "text-white/80 hover:text-[#FFD700]"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection("about");
                    document
                      .getElementById("about")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t.about}
                </a>
                <a
                  href="#testimonials"
                  className={`transition-colors relative pb-1 text-sm lg:text-base ${
                    activeSection === "testimonials"
                      ? "text-white border-b-2 border-[#FFD700]"
                      : "text-white/80 hover:text-[#FFD700]"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection("testimonials");
                    document
                      .getElementById("testimonials")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t.testimonials}
                </a>
                <a
                  href="#appointment"
                  className={`transition-colors relative pb-1 text-sm lg:text-base ${
                    activeSection === "appointment"
                      ? "text-white border-b-2 border-[#FFD700]"
                      : "text-white/80 hover:text-[#FFD700]"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveSection("appointment");
                    document
                      .getElementById("appointment")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {t.contact}
                </a>
              </div>

              {/* Language Toggle Button */}
              <Button
                variant="ghost"
                size="icon"
                className="text-white/80 hover:text-[#FFD700] hover:!bg-transparent transition-colors hidden md:flex"
                onClick={toggleLanguage}
                title={
                  language === "ml"
                    ? "Switch to English"
                    : "മലയാളത്തിലേക്ക് മാറുക"
                }
              >
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span className="text-xs">
                    {language === "ml" ? "EN" : "ML"}
                  </span>
                </div>
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="text-[#f4b327] bg-[#f4b327]/10 border border-[#f4b327]/30 hover:bg-[#f4b327]/20 hover:border-[#f4b327] hover:text-[#FFD700] transition-all duration-300 shadow-md hover:shadow-lg md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pt-4 border-t border-white/10 space-y-3 bg-[#4e2c19] pb-4 rounded-b-lg -mx-4 px-4">
              <a
                href="#home"
                className={`block hover:bg-white/10 hover:pl-2 transition-all duration-300 py-2 rounded-md ${
                  activeSection === "home"
                    ? "text-[#FFD700] bg-white/10 pl-2"
                    : "text-white/80 hover:text-[#FFD700]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {t.home}
              </a>
              <a
                href="#about"
                className={`block hover:bg-white/10 hover:pl-2 transition-all duration-300 py-2 rounded-md ${
                  activeSection === "about"
                    ? "text-[#FFD700] bg-white/10 pl-2"
                    : "text-white/80 hover:text-[#FFD700]"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.about}
              </a>
              <a
                href="#services"
                className={`block hover:bg-white/10 hover:pl-2 transition-all duration-300 py-2 rounded-md ${
                  activeSection === "services"
                    ? "text-[#FFD700] bg-white/10 pl-2"
                    : "text-white/80 hover:text-[#FFD700]"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.services}
              </a>
              <a
                href="#testimonials"
                className={`block hover:bg-white/10 hover:pl-2 transition-all duration-300 py-2 rounded-md ${
                  activeSection === "testimonials"
                    ? "text-[#FFD700] bg-white/10 pl-2"
                    : "text-white/80 hover:text-[#FFD700]"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document
                    .getElementById("testimonials")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.testimonials}
              </a>
              <a
                href="#appointment"
                className={`block hover:bg-white/10 hover:pl-2 transition-all duration-300 py-2 rounded-md ${
                  activeSection === "appointment"
                    ? "text-[#FFD700] bg-white/10 pl-2"
                    : "text-white/80 hover:text-[#FFD700]"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document
                    .getElementById("appointment")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.contact}
              </a>

              {/* Language Toggle in Mobile Menu */}
              <button
                className="flex items-center gap-2 text-white/80 hover:text-[#FFD700] hover:bg-white/10 hover:pl-2 transition-all duration-300 py-2 w-full rounded-md"
                onClick={toggleLanguage}
              >
                <Globe className="w-4 h-4" />
                <span>
                  {language === "ml"
                    ? "Switch to English"
                    : "മലയാളത്തിലേക്ക് മാറുക"}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}