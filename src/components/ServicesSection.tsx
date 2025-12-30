import { Card, CardContent } from "./ui/card";
import {
  CalendarDays,
  Heart,
  Home,
  Sparkles,
  HandMetal,
  Moon,
  Flame,
  HeartHandshake,
} from "lucide-react";
import { motion } from "framer-motion";
import Nilavilakku from "./icons/Nilavilakku";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../utils/translations";

const serviceIcons = [
  CalendarDays,
  HeartHandshake,
  Nilavilakku,
  HandMetal,
  Sparkles,
  Flame,
];

export default function ServicesSection() {
  const { language } = useLanguage();
  const t = translations.services[language];

  return (
    <section id="services" className="pt-5 pb-[60px] px-[10px] lg:px-0">
      <div className="container mx-auto px-4 max-w-full lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px] relative">
        <motion.div
          className="text-center mb-4 px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 lg:px-6 py-2 bg-[#ffc13b]/10 rounded-full mb-4">
            <span className="text-[#683f25] text-sm lg:text-base">
              {t.badge}
            </span>
          </div>
          <h2 className="text-[#5C3317] mb-4 text-[20px] lg:text-3xl xl:text-4xl px-4">
            {t.heading}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm lg:text-base px-4">
            {t.description}
          </p>
        </motion.div>

        <div className="row gx-3 lg:gx-4 gy-4 lg:gy-5 px-[10px] lg:px-0">
          {t.servicesList.map((service: any, index: number) => {
            const Icon = serviceIcons[index];
            return (
              <motion.div
                key={index}
                className="col-12 col-sm-6 col-lg-4 service-wrap"
                style={{ marginBottom: "16px" }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 bg-white overflow-hidden relative h-full min-h-[160px] sm:min-h-[180px] lg:min-h-[200px]">
                  <CardContent className="p-4 sm:p-5 lg:p-6 relative">
                    {/* Constellation pattern at top */}
                    <div className="absolute top-0 left-0 right-0 h-24 opacity-20 group-hover:opacity-40 transition-all duration-500">
                      <svg
                        className="w-full h-full"
                        viewBox="0 0 200 100"
                      >
                        {/* Constellation dots */}
                        <circle
                          cx="30"
                          cy="20"
                          r="2"
                          fill="#ffc13b"
                          className="animate-float1"
                        />
                        <circle
                          cx="60"
                          cy="15"
                          r="1.5"
                          fill="#ffc13b"
                          className="animate-float2"
                        />
                        <circle
                          cx="90"
                          cy="25"
                          r="2"
                          fill="#ffc13b"
                          className="animate-float3"
                        />
                        <circle
                          cx="120"
                          cy="18"
                          r="1.5"
                          fill="#ffc13b"
                          className="animate-float4"
                        />
                        <circle
                          cx="150"
                          cy="22"
                          r="2"
                          fill="#ffc13b"
                          className="animate-float5"
                        />
                        <circle
                          cx="170"
                          cy="15"
                          r="1.5"
                          fill="#ffc13b"
                          className="animate-float6"
                        />
                        {/* Connecting lines */}
                        <line
                          x1="30"
                          y1="20"
                          x2="60"
                          y2="15"
                          stroke="#ffc13b"
                          strokeWidth="0.5"
                          opacity="0.5"
                        />
                        <line
                          x1="60"
                          y1="15"
                          x2="90"
                          y2="25"
                          stroke="#ffc13b"
                          strokeWidth="0.5"
                          opacity="0.5"
                        />
                        <line
                          x1="90"
                          y1="25"
                          x2="120"
                          y2="18"
                          stroke="#ffc13b"
                          strokeWidth="0.5"
                          opacity="0.5"
                        />
                        <line
                          x1="120"
                          y1="18"
                          x2="150"
                          y2="22"
                          stroke="#ffc13b"
                          strokeWidth="0.5"
                          opacity="0.5"
                        />
                        <line
                          x1="150"
                          y1="22"
                          x2="170"
                          y2="15"
                          stroke="#ffc13b"
                          strokeWidth="0.5"
                          opacity="0.5"
                        />
                      </svg>
                    </div>

                    {/* Stars background */}
                    <div className="absolute top-6 right-8 w-1 h-1 bg-[#FFD700] rounded-full opacity-60 animate-float2"></div>
                    <div className="absolute top-12 right-16 w-1.5 h-1.5 bg-[#ffc13b] rounded-full opacity-30 animate-float4"></div>
                    <div className="absolute bottom-20 left-8 w-1 h-1 bg-[#FFD700] rounded-full opacity-50 animate-float6"></div>

                    <div className="relative z-10">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-[#ffc13b] rounded-2xl flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-[#683f25] animate-float3" />
                      </div>
                      <h3 className="text-[#5C3317] mb-[2px] text-lg md:text-xl lg:text-2xl">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-sm md:text-sm lg:text-base">
                        {service.description}
                      </p>
                    </div>
                  </CardContent>

                  {/* Bottom glow effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FFD700]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Golden gradient bottom strip on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D2691E] via-[#FF8C00] via-[#FFA500] via-[#FFD700] via-[#FFD700] via-[#FFA500] via-[#FF8C00] to-[#D2691E] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center shadow-lg shadow-[#FFD700]/50"></div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}