import { Button } from "./ui/button";
import { Star } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import Zodiac from "../images/zodiac-wheel.png";
import GalaxyBg from "../images/galaxy-background.jpg";

const translations = {
  ml: {
    badge: "✨ കേരളത്തിലെ വിശ്വസനീയമായ ജ്യോതിഷി ✨",
    heading: (
      <>
        ശാസ്ത്രീയമായ <br className="md:hidden" />
        ജ്യോതിഷ സമീപനം.
      </>
    ),
    description:
      "കേരളത്തിലെ പരമ്പരാഗത ജ്യോതിഷ ശാസ്ത്രത്തിന്റെ അടിസ്ഥാനത്തിൽ നിങ്ങളുടെ ജീവിതത്തിലെ എല്ലാ പ്രശ്നങ്ങൾക്കും പരിഹാരം",
    experience: "വർഷത്തെ പരിചയം",
    clients: "സംതൃപ്ത ക്ലയൻറുകൾ",
    ctaPrimary: "നിങ്ങളുെ ഫം അറിയാം",
    ctaSecondary: "കൂടുതൽ വായിക്കുക",
  },
  en: {
    badge: "✨ Kerala's Trusted Astrologer ✨",
    heading: "Scientific Approach to Astrology.",
    description:
      "Solutions to all your life problems based on Kerala's traditional astrological science",
    experience: "Years of Experience",
    clients: "Satisfied Clients",
    ctaPrimary: "Know Your Predictions",
    ctaSecondary: "Read More",
  },
};

export default function HeroSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section className="banner relative overflow-hidden bg-[#623720] text-white pt-[70px] sm:pt-[80px] lg:pt-[100px]">
      {/* Constellation patterns - inspired by reference */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ mixBlendMode: "screen" }}
      >
        {/* Galaxy background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${GalaxyBg})`,
            backgroundSize: "200% 200%",
            backgroundPosition: "center",
            filter:
              "hue-rotate(130deg) sepia(0.5) saturate(1.5) contrast(1.2) brightness(1.1)",
            animation:
              "panLeftToRight 30s ease-in-out infinite alternate",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 5%, rgba(0,0,0,0.7) 15%, rgba(0,0,0,1) 25%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 5%, rgba(0,0,0,0.7) 15%, rgba(0,0,0,1) 25%)",
          }}
        ></div>

        {/* Stars scattered across */}
        <div className="absolute top-10 left-[10%]">
          <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
        </div>
        <div className="absolute top-20 right-[15%]">
          <Star className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" />
        </div>
        <div className="absolute top-1/4 left-[20%]">
          <Star className="w-2 h-2 text-white fill-white" />
        </div>
        <div className="absolute top-1/3 right-[25%]">
          <Star className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" />
        </div>
        <div className="absolute bottom-1/3 left-[15%]">
          <Star className="w-2 h-2 text-white fill-white" />
        </div>
        <div className="absolute bottom-1/4 right-[20%]">
          <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
        </div>
        <div className="absolute bottom-20 left-[30%]">
          <Star className="w-3 h-3 text-white fill-white" />
        </div>

        {/* Zodiac circle patterns */}
        <div className="absolute top-16 right-[10%] w-32 h-32 border border-[#FFD700]/30 rounded-full flex items-center justify-center">
          <div className="w-24 h-24 border border-[#FFD700]/20 rounded-full flex items-center justify-center">
            <Star className="w-6 h-6 text-[#FFD700] fill-[#FFD700]" />
          </div>
        </div>

        <div className="absolute bottom-24 left-[5%] w-24 h-24 border border-white/20 rounded-full"></div>

        {/* Constellation lines (connecting dots) */}
        <svg className="absolute inset-0 w-full h-full">
          <line
            x1="10%"
            y1="15%"
            x2="20%"
            y2="25%"
            stroke="#FFD700"
            strokeWidth="1"
            opacity="0.3"
          />
          <line
            x1="85%"
            y1="20%"
            x2="75%"
            y2="30%"
            stroke="#FFD700"
            strokeWidth="1"
            opacity="0.3"
          />
          <line
            x1="15%"
            y1="60%"
            x2="30%"
            y2="70%"
            stroke="white"
            strokeWidth="1"
            opacity="0.2"
          />
          <line
            x1="80%"
            y1="65%"
            x2="70%"
            y2="75%"
            stroke="#FFD700"
            strokeWidth="1"
            opacity="0.3"
          />
        </svg>

        {/* Small decorative circles */}
        <div className="absolute top-1/2 left-[8%] w-2 h-2 bg-[#FFD700] rounded-full"></div>
        <div className="absolute top-[40%] right-[12%] w-2 h-2 bg-white rounded-full"></div>
        <div className="absolute bottom-[35%] left-[25%] w-1.5 h-1.5 bg-[#FFD700] rounded-full"></div>
        <div className="absolute bottom-[45%] right-[30%] w-1.5 h-1.5 bg-white rounded-full"></div>
      </div>

      {/* Content section */}
      <div
        className="relative z-10 pt-[30px] md:pt-[50px] pb-8 md:pb-16 lg:pb-16 md:mt-[40px] lg:mt-[25px] mt-[25px]"
      >
        <div className="container mx-auto px-4 max-w-full lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px] lg:min-h-[600px]">
          <div className="row">
            {/* Right side - zodiac wheel */}
            <div className="zodiac absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:top-[38%] lg:translate-x-0 lg:right-16 xl:right-24 2xl:right-32 flex items-center justify-center z-0 pointer-events-none">
              <img
                src={Zodiac}
                alt="ജ്യോതിഷ ചക്രം"
                className="zodiac w-[198px] h-[198px] sm:w-[242px] sm:h-[242px] lg:w-[280px] lg:h-[280px] xl:w-[350px] xl:h-[350px] 2xl:w-[400px] 2xl:h-[400px] object-contain opacity-10 lg:opacity-100"
                style={{
                  top: "38%",
                  mixBlendMode: "screen",
                  animation: "spin 60s linear infinite",
                  filter:
                    "drop-shadow(0 0 30px rgba(255, 215, 0, 0.6)) drop-shadow(0 0 60px rgba(255, 215, 0, 0.4))",
                }}
              />
            </div>

            {/* Left content */}
            <div className="col-12 lg:w-[65%] space-y-4 lg:space-y-6 text-center lg:text-left flex flex-col justify-center pt-0 px-[24px] lg:px-0 lg:pl-[36px] relative z-10 mt-0">
              <div
                className="inline-block px-3 lg:px-4 py-1.5 lg:py-2 bg-[#f4b327]/20 rounded-full border border-[#f4b327]/40 backdrop-blur-sm mx-auto lg:mx-0"
                style={{ width: "auto", maxWidth: "400px" }}
              >
                <span className="text-[#f4b327] text-[13px] lg:text-base">
                  {t.badge}
                </span>
              </div>

              <h1
                className="text-white text-2xl sm:text-3xl lg:text-[38px] mb-3 pt-2.5"
                style={{
                  fontFamily:
                    "'Noto Sans Malayalam', sans-serif",
                }}
              >
                {t.heading}
              </h1>

              <p className="text-base lg:text-xl text-[#f4b327]/90">
                {t.description}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 lg:gap-6 justify-center lg:justify-start">
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl text-[#f4b327]">
                    25+
                  </div>
                  <div className="text-xs lg:text-sm text-white/80">
                    {t.experience}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl text-[#f4b327]">
                    1000+
                  </div>
                  <div className="text-xs lg:text-sm text-white/80">
                    {t.clients}
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center lg:justify-start pt-2 lg:pt-4">
                <Button
                  size="lg"
                  className="bg-[#f4b327] text-[#5C3317] hover:bg-[#DAA520] shadow-lg hover:shadow-xl transition-all duration-300 text-sm lg:text-base"
                  onClick={() =>
                    document
                      .getElementById("appointment")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t.ctaPrimary}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-2 border-[#f4b327] text-white hover:bg-[#f4b327]/20 hover:border-[#f4b327] transition-all duration-300 text-sm lg:text-base"
                  onClick={() =>
                    document
                      .getElementById("about")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  {t.ctaSecondary}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom blur effect */}
      <div
        className="absolute left-0 right-0 pointer-events-none bottom-[-80px] lg:bottom-0"
        style={{
          height: "300px",
          background:
            "linear-gradient(179deg, rgb(101 60 31 / 70%), rgba(255, 255, 255, 0.01), rgba(255, 255, 255, 0.28), rgba(253, 253, 253, 0.71), rgb(253 253 253 / 98%), rgb(255 255 255))",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      ></div>
    </section>
  );
}