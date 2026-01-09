"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

type LangFadeProps = {
  className?: string;
  children: React.ReactNode;
};

const variants = {
  initial: { opacity: 0, y: 6, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -6, filter: "blur(6px)" },
};

export const LangFade: React.FC<LangFadeProps> = ({ className, children }) => {
  const { lang } = useI18n();

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={lang}
        className={className}
        initial={variants.initial}
        animate={variants.animate}
        exit={variants.exit}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
};

export default LangFade;


