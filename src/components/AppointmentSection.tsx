import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, MapPin, Phone, Send, Mail } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { motion } from "framer-motion";
import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../utils/translations";
import { useState } from "react";

export default function AppointmentSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    dateOfBirth: "",
    placeOfBirth: "",
    message: "",
  });
  const { language } = useLanguage();
  const t = translations.appointment[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    toast.success(t.toast, {
      duration: 4000,
    });
    setFormData({
      name: "",
      phone: "",
      dateOfBirth: "",
      placeOfBirth: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="appointment"
      className="pt-8 sm:pt-10 md:pt-12 lg:pt-[80px] pb-0 bg-gradient-to-b from-orange-50 to-white relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 md:w-64 md:h-64 bg-[#FFD700]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 md:w-64 md:h-64 bg-[#f4b327]/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 max-w-full md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1260px] 2xl:max-w-[1260px] relative z-10">
        <motion.div
          className="text-center mb-6 md:mb-8 px-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 md:px-6 py-2 bg-[#f4b327]/10 rounded-full mb-4">
            <span className="text-[#683f25] text-sm md:text-base">
              {t.badge}
            </span>
          </div>
          <h2 className="text-[#5C3317] mb-4 text-2xl md:text-3xl lg:text-4xl px-4">
            {t.heading}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base px-4">
            {t.description}
          </p>
        </motion.div>

        <div className="row">
          {/* Address Card */}
          <motion.div
            className="col-12 col-md-6 px-6 md:px-0 md:pr-[15px] mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="sm:px-0">
              <div className="group bg-gradient-to-r from-white to-orange-50/30 rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-[#f4b327] h-full">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 bg-gradient-to-br from-[#f4b327] to-[#f4b327] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <MapPin className="w-5 h-5 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-[#683f25]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#5C3317] mb-2 md:mb-3 flex items-center gap-2 text-sm sm:text-base md:text-base lg:text-lg">
                      {t.addressTitle}
                      <div className="h-px flex-1 bg-gradient-to-r from-[#FFD700]/50 to-transparent"></div>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-sm lg:text-base leading-relaxed">
                      {t.addressLine1}
                      <br />
                      {t.addressLine2}
                      <br />
                      {t.addressLine3}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            className="col-12 col-md-6 px-6 md:px-0 md:pl-[15px] mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="sm:px-0">
              <div className="group bg-gradient-to-r from-white to-orange-50/30 rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-[#f4b327] h-full">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 bg-gradient-to-br from-[#f4b327] to-[#f4b327] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <Phone className="w-5 h-5 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-[#683f25]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#5C3317] mb-2 md:mb-3 flex items-center gap-2 text-sm sm:text-base md:text-base lg:text-lg">
                      {t.phoneTitle}
                      <div className="h-px flex-1 bg-gradient-to-r from-[#FFD700]/50 to-transparent"></div>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-sm lg:text-base leading-relaxed">
                      +91 98765 43210
                      <br />
                      +91 98765 43211
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Email Card */}
          <motion.div
            className="col-12 col-md-6 px-6 md:px-0 md:pr-[15px] mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="sm:px-0">
              <div className="group bg-gradient-to-r from-white to-orange-50/30 rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-[#f4b327] h-full">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 bg-gradient-to-br from-[#f4b327] to-[#f4b327] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <Mail className="w-5 h-5 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-[#683f25]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#5C3317] mb-2 md:mb-3 flex items-center gap-2 text-sm sm:text-base md:text-base lg:text-lg">
                      {t.emailTitle}
                      <div className="h-px flex-1 bg-gradient-to-r from-[#FFD700]/50 to-transparent"></div>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-sm lg:text-base leading-relaxed">
                      {t.emailLine1}
                      <br />
                      {t.emailLine2}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hours Card */}
          <motion.div
            className="col-12 col-md-6 px-6 md:px-0 md:pl-[15px] mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="sm:px-0">
              <div className="group bg-gradient-to-r from-white to-orange-50/30 rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 shadow-md hover:shadow-xl transition-all duration-300 border-l-4 border-[#f4b327] h-full">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 bg-gradient-to-br from-[#f4b327] to-[#f4b327] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <Calendar className="w-5 h-5 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-[#683f25]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#5C3317] mb-2 md:mb-3 flex items-center gap-2 text-sm sm:text-base md:text-base lg:text-lg">
                      {t.hoursTitle}
                      <div className="h-px flex-1 bg-gradient-to-r from-[#FFD700]/50 to-transparent"></div>
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-sm lg:text-base leading-relaxed">
                      {t.hoursLine1}
                      <br />
                      {t.hoursLine2}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Google Map - Full Width on New Line */}
          <motion.div
            className="col-12 md:px-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="sm:px-0">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-[280px] sm:h-[320px] md:h-[400px] lg:h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d889.3854014161917!2d76.42401110792903!3d9.8326009485005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0877bb845feb79%3A0x2a56973be8ff4c49!2sArayankavu%20Bhagavathy%20Temple%20.!5e1!3m2!1sen!2sin!4v1763908101393!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}