import { Card, CardContent } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "./ui/carousel";
import { Button } from "./ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Quote,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Autoplay from "embla-carousel-autoplay@8.6.0";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../utils/translations";

const testimonials = [
  {
    name: "സുരേഷ് ബാബു. N. N",
    location: "കുവൈറ്റ്‌",
    rating: 5,
    text: "അരയൻകാവിൽ ജ്യോതിഷം നടത്തുന്ന ശ്രീ. കിഷോർ ജ്യോത്സ്യർ ജ്യോതിഷകാര്യങ്ങൾ കൃത്യമായി വിലയിരുത്തി ലളിതമായ മാർഗ്ഗനിർദ്ദേശങ്ങൾ നൽകുന്ന വിശ്വസനീയനായ വ്യക്തിയാണ്. വലിയ കാര്യങ്ങൾ നിർദ്ദേശിക്കാതെ സാധാരണക്കാർക്കും എളുപ്പം സ്വീകരിക്കാവുന്ന പരിഹാരങ��ങൾ മാത്രമേ അദ്ദേഹം നിർദേശിക്കാറുള്ളൂ. അദ്ദേഹത്തിന്റെ ഉപദേശം ജീവിതത്തിൽ ശരിയായ തീരുമാനങ്ങൾ എടുക്കാൻ സഹായകമായിട്ടുണ്ട്.",
  },
  {
    name: "സുനിൽ കുമാർ . K. D",
    location: "അരയൻകാവ്",
    rating: 5,
    text: "അരയൻകാവ് എൻ. ഡി. കിഷോർ പാരമ്പര്യ ജ്യോതിഷ അറിവുകളും ശാസ്ത്രീയ പഠനങ്ങളും സമന്വയിപ്പിച്ച് മാർഗ്ഗനിർദ്ദേശം നൽകുന്ന വിശ്വസനീയനായ ജ്യോത്സ്യനാണ്. സർക്കാർ സർവീസ് ഉപേക്ഷിച്ച് പൂർണ്ണസമയ ജ്യോതിഷ പ്രവർത്തനത്തിൽ സജീവമായ അദ്ദേഹം സൗഹൃദവും കുടുംബബന്ധങ്ങളും ആദരിക്കുന്ന വ്യക്തിത്വമാണ്.",
  },
  {
    name: "സുധ ഐക്യകുമാർ",
    location: "തൃപ്പൂണിത്തുറ",
    rating: 5,
    text: "ഏകദേശം 15 വർഷമായി കിഷോറിനെ അറിയാം. വിഷമഘട്ടത്തിൽ ആദ്യമായി കണ്ടതുമുതൽ ഇന്നുവരെ അദ്ദേഹത്തെ കാണുമ്പോൾ മനസിന് സമാധാനം ലഭിക്കുന്നു. നമുക്ക് പ്രായോഗികമായി ചെയ്യാനാകുന്ന ലളിതമായ നിർദ്ദേശങ്ങളിലൂടെ പ്രശ്നങ്ങൾക്ക് പരിഹാരം കാണാൻ അദ്ദേഹം എപ്പോഴും സഹായിച്ചിട്ടുണ്ട്.",
  },
  {
    name: "കിരൺ കൃഷ്ണ",
    location: "സ്വീഡൻ",
    rating: 5,
    text: "ഗുരുകുലധ്യാനം എന്ന അനുഭവത്തിലൂടെയാണ് കിഷോർ സാറിനെ പരിചയപ്പെട്ടത്. ഭാവിയെക്കുറിച്ചുള്ള സംശയങ്ങൾ അകറ്റാൻ അദ്ദേഹത്തിന്റെ മാർഗ്ഗനിർദ്ദേശങ്ങൾ ഏറെ സഹായകമായി. ലാളിത്യവും ശാന്തതയും വിഷയത്തെക്കുറിച്ചുള്ള വ്യക്തമായ പരിജ്ഞാനവും അദ്ദേഹത്തെ വ്യത്യസ്തനാക്കുന്നു.",
  },
  {
    name: "അജിത് കുമാർ N. P",
    location: "ബ്രഹ്മമംഗലം",
    rating: 5,
    text: "20 വർഷമായി എന്റെ എല്ലാ പലവിധ ആവശ്യങ്ങൾക്കായി സമീപിക്കാറുള്ള ജ്യോത്സ്യരിൽ നിന്നും എനിക്ക് നല്ല അനുഭവങ്ങളാണ് ലഭിച്ചിരിക്കുന്നത്. ഇദ്ദേഹം നിർദ്ദേശിച്ച പരിഹാരക്രിയകൾ പ്രാബല്യത്തിൽ ആയിട്ടുള്ളതാണ്. ഞാനും എന്റെ കുടുംബവും, എന്റെ ഭാര്യയുടെ കുടുംബവും, മക്കളുടെ കുടുംബവും ജ്യോതിഷപരമായ കാര്യങ്ങൾക്ക് ഇദ്ദേഹത്തെയാണ് സമീപിക്കാറുള്ളത്.",
  },
  {
    name: "അരുൺ വർമ്മ",
    location: "തൃശ്ശൂർ",
    rating: 5,
    text: "ബിസിനസ്സ് സംബന്ധമായ നല്ല ഉപദേശങ്ങൾ തന്നു. പണ്ഡിതജിയുടെ അനുഗ്രഹത്താൽ ബിസിനസ്സ് നന്നായി മുന്നോട്ടു പോകുന്നു. വളരെ നന്ദി!",
  },
  {
    name: "മീര കൃഷ്ണൻ",
    location: "കോട്ടയം",
    rating: 5,
    text: "ആരോഗ്യ പ്രശ്നങ്ങൾക്ക് വളരെ നല്ല പരിഹാരങ്ങൾ നൽകി. പ്രാർത്ഥനകളും മന്ത്രങ്ങളും വളരെ ഫലപ്രദമായി. ഇപ്പോൾ വളരെ സുഖമായിരിക്കുന്നു.",
  },
  {
    name: "വിനോദ് രാജേഷ്",
    location: "ആലപ്പുഴ",
    rating: 5,
    text: "കരിയർ മാർഗനിർദ്ദേശം വളരെ ഉപകാരപ്രദമായിരുന്നു. ശരിയായ സമയത്ത് ശരിയായ തീരുമാനങ്ങൾ എടുക്കാൻ സഹായിച്ചു. വളരെ നന്ദിയുള്ളവനാണ്.",
  },
  {
    name: "നന്ദിത സുരേഷ്",
    location: "മലപ്പുറം",
    rating: 5,
    text: "കുടുംബ പ്രശ്നങ്ങൾക്ക് വളരെ നല്ല പരിഹാരം കണ്ടെത്തി തന്നു. ഇപ്പോൾ എല്ലാവരും സന്തോഷത്തോടെ കഴിയുന്നു. പണ്ഡിതജിയോട് എന്നും നന്ദിയുണ്ട്.",
  },
  {
    name: "രവി കുമാർ",
    location: "എറണാകുളം",
    rating: 5,
    text: "സാമ്പത്തിക പ്രശ്നങ്ങൾ പരിഹരിക്കാൻ നല്ല ഉപായങ്ങൾ പറഞ്ഞു തന്നു. ഇപ്പോൾ സ്ഥിതി വളരെ മെച്ചപ്പെട്ടിരിക്കുന്നു. വളരെ നല്ല അനുഭവം.",
  },
];

export default function TestimonialsSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [isPlaying, setIsPlaying] = useState(true);
  const autoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  );
  const { language } = useLanguage();
  const t = translations.testimonials[language];

  useEffect(() => {
    if (!api) return;

    if (isPlaying) {
      autoplayPlugin.current.play();
    } else {
      autoplayPlugin.current.stop();
    }
  }, [api, isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const scrollPrev = () => {
    api?.scrollPrev();
  };

  const scrollNext = () => {
    api?.scrollNext();
  };

  const handleMouseEnter = () => {
    if (isPlaying) {
      autoplayPlugin.current.stop();
    }
  };

  const handleMouseLeave = () => {
    if (isPlaying) {
      autoplayPlugin.current.play();
    }
  };

  return (
    <section
      id="testimonials"
      className="py-8 lg:py-5 bg-gradient-to-b from-white to-orange-50"
    >
      <div className="container mx-auto px-4 max-w-full lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px]">
        <motion.div
          className="text-center mb-4 px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 lg:px-6 py-2 bg-[#50301c]/10 rounded-full mb-4">
            <span className="text-[#683f25] text-sm lg:text-base">
              {t.badge}
            </span>
          </div>
          <h2 className="text-[#5C3317] mb-4 text-2xl lg:text-3xl xl:text-4xl px-4">
            {t.heading}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-6 text-sm lg:text-base px-4">
            {t.description}
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-4 lg:gap-8 text-gray-600 text-sm lg:text-base">
            <div>{t.trust}</div>
          </div>
        </motion.div>
      </div>

      {/* Full Width Carousel */}
      <motion.div
        className="relative mb-8 lg:mb-12 w-full"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7 }}
      >
        <Carousel
          setApi={setApi}
          plugins={[autoplayPlugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <CarouselContent className="-ml-2 lg:-ml-4 py-4 px-2 lg:px-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem
                key={index}
                className="pl-2 lg:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 pb-2"
              >
                <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 bg-white relative overflow-hidden h-full">
                  {/* Stars background */}
                  <div className="absolute top-6 right-8 w-1 h-1 bg-[#FFD700] rounded-full opacity-60"></div>
                  <div className="absolute top-12 right-16 w-1.5 h-1.5 bg-[#50301c] rounded-full opacity-30"></div>
                  <div className="absolute bottom-20 left-8 w-1 h-1 bg-[#FFD700] rounded-full opacity-50"></div>

                  {/* Decorative quote icon */}
                  <div className="absolute top-4 right-4 opacity-5 lg:opacity-10 group-hover:opacity-20 transition-opacity">
                    <Quote className="w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 text-[#50301c]" />
                  </div>

                  <CardContent className="p-5 sm:p-5 lg:p-6 relative z-10">
                    {/* Testimonial text */}
                    <p className="leading-relaxed mb-4 lg:mb-6 italic pr-5 lg:pr-8 xl:pr-10 text-xs sm:text-sm lg:text-base">
                      "{testimonial.text}"
                    </p>

                    {/* User info */}
                    <div className="border-t border-[#FFD700]/20 pt-3 lg:pt-4">
                      <div className="text-[#5C3317] text-sm sm:text-base lg:text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-xs sm:text-sm lg:text-sm text-gray-500">
                        {testimonial.location}
                      </div>
                    </div>
                  </CardContent>

                  {/* Bottom glow effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#FFD700]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Golden gradient bottom strip on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D2691E] via-[#FF8C00] via-[#FFA500] via-[#FFD700] via-[#FFD700] via-[#FFA500] via-[#FF8C00] to-[#D2691E] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center shadow-lg shadow-[#FFD700]/50"></div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-3 lg:gap-4 mt-6">
          <Button
            variant="outline"
            size="icon"
            className="bg-white hover:bg-[#F5E6D3] border-[#50301c] text-[#50301c] hover:border-[#D4A574] transition-colors w-11 h-11 sm:w-11 sm:h-11 lg:w-12 lg:h-12 group"
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-5 w-5 lg:h-5 lg:w-5 text-[#50301c] group-hover:text-[#5C3317] transition-colors" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-white hover:bg-[#F5E6D3] border-[#50301c] text-[#50301c] hover:border-[#D4A574] transition-colors w-11 h-11 sm:w-11 sm:h-11 lg:w-12 lg:h-12 group"
            onClick={handlePlayPause}
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 lg:h-5 lg:w-5 text-[#50301c] group-hover:text-[#5C3317] transition-colors" />
            ) : (
              <Play className="h-5 w-5 lg:h-5 lg:w-5 text-[#50301c] group-hover:text-[#5C3317] transition-colors" />
            )}
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-white hover:bg-[#F5E6D3] border-[#50301c] text-[#50301c] hover:border-[#D4A574] transition-colors w-11 h-11 sm:w-11 sm:h-11 lg:w-12 lg:h-12 group"
            onClick={scrollNext}
          >
            <ChevronRight className="h-5 w-5 lg:h-5 lg:w-5 text-[#50301c] group-hover:text-[#5C3317] transition-colors" />
          </Button>
        </div>
      </motion.div>
    </section>
  );
}