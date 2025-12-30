import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Award,
  BookOpen,
  Users,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../utils/translations";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import Zodiac from "../images/zodiac-wheel.png";
import Astrologer1 from "../images/astrologer-1.png";
import Astrologer2 from "../images/astrologer-2.jpg";
import Astrologer3 from "../images/astrologer-3.jpg";
import Astrologer4 from "../images/astrologer-4.jpg";
import Astrologer5 from "../images/astrologer-5.jpg";


const achievementIcons = [Award, Users, BookOpen];

export default function AboutSection() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [current, setCurrent] = useState(0);
  const { language } = useLanguage();
  const t = translations.about[language];

  const astrologerImages = [
  { src: Astrologer1, alt: language === "ml" ? "കേരള ജ്യോതിഷി" : "Kerala Astrologer" },
  { src: Astrologer2, alt: language === "ml" ? "ജ്യോതിഷ പ്രവർത്തനം" : "Astrology Work" },
  { src: Astrologer3, alt: language === "ml" ? "പരമ്പരാഗത വിദ്വാൻ" : "Traditional Scholar" },
  { src: Astrologer4, alt: language === "ml" ? "ദക്ഷിണേന്ത്യൻ ജ്യോതിഷി" : "South Indian Astrologer" },
  { src: Astrologer5, alt: language === "ml" ? "വേദ ജ്യോതിഷ വിദഗ്ധൻ" : "Vedic Astrology Expert" },
];

  useEffect(() => {
    if (!swiperInstance) return;

    swiperInstance.on("slideChange", () => {
      setCurrent(swiperInstance.activeIndex);
    });
  }, [swiperInstance]);

  return (
    <section
      id="about"
      className="py-12 lg:py-[80px] bg-gradient-to-b from-orange-50 to-white relative overflow-hidden"
    >
      {/* Background zodiac wheel image with brown tint and 15% opacity */}
      <div
        className="absolute w-[400px] h-[400px] lg:w-[550px] lg:h-[550px] pointer-events-none"
        style={{
          top: "-10%",
          right: "-8%",
          backgroundImage: `url(${Zodiac})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right top",
          opacity: 0.15,
          filter:
            "sepia(60%) saturate(150%) hue-rotate(-10deg) brightness(0.8)",
        }}
      />
      <div className="container mx-auto px-4 max-w-full lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px] relative z-10">
        <div className="row align-items-center px-4 lg:px-4">
          {/* Title and Description + Image Row */}
          <div className="row align-items-center mb-6 lg:mb-8">
            {/* Left content - Title and Description */}
            <motion.div
              className="col-12 col-lg-6 space-y-4 lg:space-y-6 mb-6 lg:mb-0 px-[26px] lg:px-0"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-block px-4 lg:px-6 py-2 bg-[#f4b327]/10 rounded-full">
                <span className="text-[#683f25] text-sm lg:text-base">
                  {t.badge}
                </span>
              </div>

              <h2 className="text-[#5C3317] text-2xl lg:text-3xl xl:text-4xl">
                {t.name}
              </h2>

              <p className="leading-relaxed text-sm lg:text-base xl:text-lg">
                {t.description}
              </p>
            </motion.div>

            {/* Right image slider */}
            <motion.div
              className="col-12 col-lg-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative w-full max-w-[280px] lg:max-w-[350px] mx-auto">
                <Swiper
                  modules={[Autoplay, EffectFade]}
                  onSwiper={setSwiperInstance}
                  autoplay={{
                    delay: 8000,
                    disableOnInteraction: false,
                  }}
                  effect="fade"
                  loop={true}
                  speed={800}
                  fadeEffect={{
                    crossFade: true
                  }}
                >
                  {astrologerImages.map((image, index) => (
                    <SwiperSlide
                      key={index}
                      className="relative"
                    >
                      <ImageWithFallback
                        src={image.src}
                        alt={image.alt}
                        className="img-fluid w-full aspect-[4/5] object-cover rounded-lg shadow-lg border border-white"
                      />
                      {/* Overlay div with white border - 10px from all edges */}
                      <div
                        className="absolute inset-[10px] border border-white pointer-events-none rounded-lg"
                        style={{ left: "12px" }}
                      ></div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Pagination dots */}
                <div className="flex justify-center gap-2 mt-4">
                  {astrologerImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => swiperInstance?.slideTo(index)}
                      className={`transition-all duration-300 ${
                        current === index
                          ? "w-6 h-2 bg-gradient-to-r from-[#f4b327] to-[#FFD700] rounded-full shadow-md"
                          : "w-2 h-2 bg-[#5C3317]/40 hover:bg-[#5C3317]/60 rounded-full border border-[#FFD700]/30"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Achievements badges - Below the main row */}
          <motion.div
            className="col-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-6">
              {t.achievements.map((achievement: any, index: number) => {
                const Icon = achievementIcons[index];
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 md:gap-3 p-3 md:p-4 bg-white rounded-xl shadow-md border border-[#FFD700]/20 hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-[#f4b327] to-[#f4b327] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 md:w-5 md:h-5 text-[#683f25]" />
                    </div>
                    <span className="text-xs md:text-sm text-[#5C3317]">
                      {achievement.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2 justify-center">
              {t.badges.map((badge: string, index: number) => (
                <Badge
                  key={index}
                  className="bg-[#f4b327] text-[#683f25] hover:bg-[#f4b327]/90 text-xs md:text-sm"
                >
                  {badge}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}