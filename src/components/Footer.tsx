import { useLanguage } from "../contexts/LanguageContext";
import { translations } from "../utils/translations";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations.footer[language];

  return (
    <footer className="min-h-[70px] lg:min-h-[80px] h-auto bg-[#50301c] flex items-center justify-center mt-[40px] lg:mt-[60px] py-4 lg:py-5 xl:py-6">
      {/* Copyright Text */}
      <div className="text-center px-4">
        <p className="text-white/90 text-[11px] sm:text-xs lg:text-sm">
          {t.copyright}
        </p>
      </div>
    </footer>
  );
}