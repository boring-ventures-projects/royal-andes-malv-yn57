"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import LangFade from "./LangFade";

const Contact = () => {
  const { t } = useI18n();
  return (
    <section id="contact" className="relative min-h-screen bg-black overflow-hidden">
      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center py-20">
        <div className="container mx-auto px-8 md:px-16">
          <div className="text-center space-y-16 max-w-6xl mx-auto">
            {/* Main Title */}
            <motion.h2
              className="text-white py-4 text-center text-4xl font-bold font-serif tracking-widest md:text-6xl"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <LangFade>{t("contact_title") as string}</LangFade>
            </motion.h2>

            {/* Contact Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                {/* Email */}
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-2xl font-serif text-white mb-4"><LangFade>{t("contact_email") as string}</LangFade></h3>
                  <a 
                    href="mailto:sbolivar@royal-andes.com" 
                    className="text-neutral-300 hover:text-[#CFAE8F] transition-colors duration-300 font-sans"
                    style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                  >
                    sbolivar@royal-andes.com
                  </a>
                </motion.div>

                {/* Phone */}
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-2xl font-serif text-white mb-4"><LangFade>{t("contact_phone") as string}</LangFade></h3>
                  <div className="space-y-1">
                    <a 
                      href="tel:+59177488199" 
                      className="text-neutral-300 hover:text-[#CFAE8F] transition-colors duration-300 block font-sans"
                      style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                    >
                      +591 77488199
                    </a>
                    <a 
                      href="tel:+971585737323" 
                      className="text-neutral-300 hover:text-[#CFAE8F] transition-colors duration-300 block font-sans"
                      style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
                    >
                      +971 585737323
                    </a>
                  </div>
                </motion.div>

                {/* Address */}
                <motion.div 
                  className="text-center md:col-span-2"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-2xl font-serif text-white mb-4"><LangFade>{t("contact_address") as string}</LangFade></h3>
                  <p className="text-neutral-300 font-sans" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                    <LangFade>{t("contact_address_line1") as string}</LangFade><br />
                    <LangFade>{t("contact_address_line2") as string}</LangFade>
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <motion.a
                href="https://wa.me/59177488199"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white py-4 px-12 rounded-full hover:bg-white/20 transition-all duration-300 font-bold tracking-wider font-sans uppercase shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="material-icons">chat</span>
                <LangFade>{t("contact_whatsapp") as string}</LangFade>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
