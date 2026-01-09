"use client";

import { motion } from "framer-motion";
import { useI18n, Feature } from "@/lib/i18n";
import LangFade from "./LangFade";

const WhyPartnerWithUs = () => {
  const { t } = useI18n();
  const features = t("why_items") as Feature[];

  return (
    <section id="partnership" className="bg-black pb-20">
      <div className="max-w-5xl mx-auto px-8">
        {/* Título Principal */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-white tracking-widest mb-4">
            <LangFade>{t("why_title") as string}</LangFade>
          </h2>
        </motion.div>

        {/* Lista centrada */}
        <motion.div 
          className="space-y-16 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="text-center group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h3 className="font-serif text-3xl font-bold text-[#CFAE8F] tracking-wider mb-4 group-hover:text-white transition-colors duration-300">
                <LangFade>{feature.title}</LangFade>
              </h3>
              <p className="text-white text-xl leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}><LangFade>{feature.description}</LangFade></p>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action mejorado */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.a 
            href="mailto:sbolivar@royal-andes.com?subject=Partnership Inquiry - Royal Andes&body=Hello,%0D%0A%0D%0AI am interested in starting a partnership with Royal Andes.%0D%0A%0D%0APlease provide me with more information about your partnership opportunities.%0D%0A%0D%0AThank you,%0D%0A"
            className="group relative border-2 border-[#CFAE8F] text-[#CFAE8F] px-16 py-6 font-bold tracking-wider uppercase hover:bg-[#CFAE8F] hover:text-black transition-all duration-300 overflow-hidden inline-block cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10"><LangFade>{t("cta_start") as string}</LangFade></span>
            <div className="absolute inset-0 bg-[#CFAE8F] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyPartnerWithUs;
