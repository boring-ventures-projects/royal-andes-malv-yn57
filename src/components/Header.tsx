"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import Link from "next/link";
import LangFade from "./LangFade";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useI18n();

  return (
    <motion.header 
      className="py-6 px-8 md:px-16 flex justify-between items-center absolute top-0 left-0 right-0 z-20"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Logo */}
      <Link href="/">
        <motion.div 
          className="flex items-center cursor-pointer"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
        >
          <img 
            src="/royal-logo.svg" 
            alt="Royal Andes Logo" 
            className="h-8 md:h-10 w-auto"
          />
        </motion.div>
      </Link>

      {/* Menu Button and Language Switcher */}
      <motion.div 
        className="flex items-center space-x-4"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        {/* Menu Button */}
        <motion.div 
          className={`flex items-center ${lang === 'AR' ? 'space-x-6' : 'space-x-2'} cursor-pointer group`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <span 
            className={`text-sm md:text-base font-bold tracking-wider text-white group-hover:text-[#CFAE8F] transition-colors duration-300 font-sans uppercase ${lang === 'AR' ? 'text-right mr-6' : ''}`}
            dir={lang === 'AR' ? 'rtl' : 'ltr'}
          >
            <LangFade>{t("menu_label") as string}</LangFade>
          </span>
          <motion.div 
            className={`w-12 h-12 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${lang === 'AR' ? 'ml-4' : ''}`}
            animate={{ rotate: isMenuOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg 
              width="48" 
              height="48" 
              viewBox="0 0 273 274" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="group-hover:stroke-[#CFAE8F] transition-colors duration-300"
            >
              <path 
                d="M136.5 3L2.5 137L136.5 271L270.5 137L136.5 3Z" 
                stroke="white" 
                strokeWidth="3"
              />
              <rect 
                x="128" 
                y="129" 
                width="16" 
                height="16" 
                fill="white"
                className="group-hover:fill-[#CFAE8F] transition-colors duration-300"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Language Switcher */}
        <motion.div 
          className={`flex items-center text-lg md:text-xl font-bold tracking-widest ${lang === 'AR' ? 'ml-2' : ''}`}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.2 }}
        >
          <button 
            className="uppercase font-sans text-white hover:text-[#CFAE8F] transition-colors duration-300"
            onClick={toggleLang}
            aria-label="Cambiar idioma"
            title="Cambiar idioma"
          >
            {lang}
          </button>
        </motion.div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setIsMenuOpen(false)}
        >
          <motion.div
            className="text-center space-y-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Link href="/">
              <motion.div
                className="block text-4xl md:text-6xl font-serif text-white hover:text-[#CFAE8F] transition-colors duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                <LangFade>{t("menu_home") as string}</LangFade>
              </motion.div>
            </Link>
            <Link href="/about">
              <motion.div
                className="block text-4xl md:text-6xl font-serif text-white hover:text-[#CFAE8F] transition-colors duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                <LangFade>{t("menu_about") as string}</LangFade>
              </motion.div>
            </Link>
            <Link href="/about#products">
              <motion.div
                className="block text-4xl md:text-6xl font-serif text-white hover:text-[#CFAE8F] transition-colors duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                <LangFade>{t("menu_products") as string}</LangFade>
              </motion.div>
            </Link>
            <Link href="/about#partnership">
              <motion.div
                className="block text-4xl md:text-6xl font-serif text-white hover:text-[#CFAE8F] transition-colors duration-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                <LangFade>{t("menu_partnership") as string}</LangFade>
              </motion.div>
            </Link>
            <Link href="/about#contact">
              <motion.div
                className="block text-4xl md:text-6xl font-serif text-white hover:text-[#CFAE8F] transition-colors duración-300 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                <LangFade>{t("menu_contact") as string}</LangFade>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;