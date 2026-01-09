"use client";

import { motion } from "framer-motion";
import LangFade from "./LangFade";
import { useI18n } from "@/lib/i18n";
import { RaycastAnimatedBackground } from "@/components/ui/raycast-animated-background";

const About = () => {

  const { t } = useI18n();
  return (
    <section id="about" className="relative min-h-screen bg-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <RaycastAnimatedBackground />
      </div>

      {/* Content that appears on scroll */}
      <div className="relative z-10 min-h-screen flex items-center justify-center py-20">
        <div className="container mx-auto px-8 md:px-16">
          <div className="text-center space-y-16 max-w-6xl mx-auto">
            {/* Main Title */}
                   <motion.h2
                     className="text-white py-4 text-center text-5xl font-bold font-serif tracking-widest md:text-7xl"
                     initial={{ opacity: 0, y: 100 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8, ease: "easeOut" }}
                     viewport={{ once: true }}
                   >
                      <LangFade>{t("about_title_line1") as string}</LangFade>
                      <br />
                      <LangFade>{t("about_title_line2") as string}</LangFade>
                   </motion.h2>

            {/* Description */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <p className="text-xl text-neutral-300 font-sans leading-relaxed max-w-4xl mx-auto"><LangFade>{t("about_desc1") as string}</LangFade></p>
            </motion.div>

            {/* Additional Description */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-neutral-400 font-sans leading-relaxed max-w-2xl mx-auto text-center"><LangFade>{t("about_desc2") as string}</LangFade></p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
