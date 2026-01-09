"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import LangFade from "./LangFade";
import Link from "next/link";

const Hero = () => {
  const { lang, t } = useI18n();
  return (
    <section className="relative h-screen flex flex-col overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Desert palace interior with golden structures and a central beam of light" 
          className="w-full h-full object-cover opacity-70" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgr20y_aGUBLqBQORSGqDM1Dj3JxzfzAwowzHxFjp01zRzUOrRuOXez5b6sCXSXPlSzFMzn78GgcsSYp_vv0sOSrcIYKNpcasYyY_QdaQ5CQL1HEIbUz4v-uEjipX-rkRc3ZD4YcNlPbn7reBFsZEYMQWuk-Xk_JZwrjcybCu5rI96nbcmItlfhVp0vwHTa7O5dhUW58guRdVpU4-qdusUJ_Gbz7XfY5mEN4oKHoLtEQDItAWB4ZPLAN0GfAzW-97CeZPqFT4VaxEo"
        />
      </div>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center relative z-10 pt-16">
        <div className="text-center px-4">
          {/* Main Title */}
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-8xl font-bold font-serif tracking-widest mb-4 text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <LangFade>{t("hero_title") as string}</LangFade>
          </motion.h1>

          {/* Description */}
          <motion.p 
            className="text-sm sm:text-base md:text-xl max-w-2xl mx-auto mb-8 text-neutral-300 font-sans tracking-wider first-letter:uppercase"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            <LangFade>{t("hero_desc_line1") as string} {t("hero_desc_line2") as string}</LangFade>
          </motion.p>

          {/* CTA Button */}
          <Link href="/about">
            <motion.button 
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white py-4 px-12 rounded-full hover:bg-white/20 transition-all duration-300 font-bold tracking-wider font-sans uppercase shadow-lg hover:shadow-xl relative overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 8px 32px rgba(255, 255, 255, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1)"
              }}
              whileTap={{ 
                scale: 0.95,
                boxShadow: "0 4px 16px rgba(255, 255, 255, 0.3), 0 0 0 2px rgba(255, 255, 255, 0.2)"
              }}
            >
              <span className="relative z-10"><LangFade>{t("hero_cta") as string}</LangFade></span>
              {/* Efecto ripple usando CSS puro */}
              <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-active:scale-100 transition-transform duration-300 ease-out"></div>
            </motion.button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <motion.footer 
        className="p-8 md:p-16 flex justify-end items-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
      >
        {/* Social Links */}
        <div className={`flex ${lang === 'AR' ? 'gap-8 md:gap-12' : 'gap-6'}`}>
          <motion.a 
            href="#" 
            className="text-white hover:text-[#CFAE8F] transition-colors duration-300 font-sans font-bold tracking-wider"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <LangFade>{t("social_ig") as string}</LangFade>
          </motion.a>
          <motion.a 
            href="#" 
            className="text-white hover:text-[#CFAE8F] transition-colors duration-300 font-sans font-bold tracking-wider"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <LangFade>{t("social_tw") as string}</LangFade>
          </motion.a>
          <motion.a 
            href="#" 
            className="text-white hover:text-[#CFAE8F] transition-colors duration-300 font-sans font-bold tracking-wider"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <LangFade>{t("social_fb") as string}</LangFade>
          </motion.a>
        </div>
      </motion.footer>
    </section>
  );
};

export default Hero;
