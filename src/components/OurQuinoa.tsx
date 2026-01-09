"use client";

import { motion } from "framer-motion";
import { useI18n, Product } from "@/lib/i18n";
import LangFade from "./LangFade";

const OurQuinoa = () => {
  const { t } = useI18n();
  type FeatureItem = { title: string; description: string };
  const features = t("ourQuinoa_features") as FeatureItem[];

  return (
    <section id="products" className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-8 py-4">
        {/* Título Principal */}
            <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white tracking-widest">
            <LangFade>
              {
                (() => {
                  const title = t("ourQuinoa_title") as string;
                  const keyword = title.includes("quinua")
                    ? "quinua"
                    : title.includes("quinoa")
                      ? "quinoa"
                      : null;
                  if (!keyword) return title;
                  const idx = title.indexOf(keyword);
                  const before = title.slice(0, idx);
                  const after = title.slice(idx + keyword.length);
                  return (
                    <>
                      {before}
                      <span className="text-[#CFAE8F]">{keyword}</span>
                      {after}
                    </>
                  );
                })()
              }
            </LangFade>
              </h2>
            </motion.div>

                        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
                          initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                            viewport={{ once: true }}
        >
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <div className="space-y-6">
              {features.map((feature: FeatureItem, index: number) => (
                        <motion.div 
                  key={feature.title}
                  className="flex items-start"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
                  viewport={{ once: true }}
                >
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#CFAE8F] tracking-wider"><LangFade>{feature.title}</LangFade></h3>
                    <p className="text-neutral-300 mt-2 leading-relaxed text-lg" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}><LangFade>{feature.description}</LangFade></p>
                          </div>
                        </motion.div>
              ))}
            </div>
                      </div>

          {/* Image Content */}
          <div className="order-1 md:order-2">
                        <motion.div 
              className="overflow-hidden shadow-2xl group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01 }}
            >
              <img 
                alt="A sophisticated arrangement of quinoa in a ceramic bowl." 
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.02]" 
                src="/quinoa-bowl.png"
              />
                        </motion.div>
                          </div>
                        </motion.div>

        {/* Products & Packaging Section */}
                        <motion.div 
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Header Section */}
          <div className="text-center mb-8">
                        <motion.h3 
              className="font-serif text-4xl md:text-5xl font-bold text-white tracking-widest mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
                        >
                          <LangFade>{t("ourQuinoa_subtitle_line1") as string}</LangFade>
                          <br />
                          <LangFade>{t("ourQuinoa_subtitle_line2") as string}</LangFade>
                          <br />
                          <LangFade>{t("ourQuinoa_subtitle_line3") as string}</LangFade>
                        </motion.h3>
                        <motion.p 
              className="text-[#CFAE8F] text-xl md:text-2xl font-bold tracking-widest uppercase"
                          initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <LangFade>{t("ourQuinoa_tagline") as string}</LangFade>
                        </motion.p>
          </div>
                        
          {/* Description */}
                        <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-neutral-300 text-lg leading-relaxed text-center mx-auto max-w-4xl px-4" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
              <LangFade>{t("ourQuinoa_desc") as string}</LangFade>
            </p>
          </motion.div>

          {/* Product Cards */}
          <div className="pb-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                          {/* Bulk Bags */}
                          <motion.div
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                            viewport={{ once: true }}
                >
                  <div className="w-80 h-96 mx-auto mb-4 relative overflow-hidden">
                    <img 
                      src="/quinoa_bag.png"
                      alt="Bulk bags de quinua real"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-white tracking-wider mb-2">
                              <LangFade>{(t("ourQuinoa_products") as Product[])[0].title}</LangFade>
                            </h4>
                  <div className="border-b-2 border-[#CFAE8F] w-24 mx-auto mb-4"></div>
                  <p className="text-neutral-300 leading-relaxed mb-4" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                    <LangFade>{(t("ourQuinoa_products") as Product[])[0].note}</LangFade>
              </p>
            </motion.div>

                          {/* Private Label */}
            <motion.div
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
                >
                  <div className="w-80 h-96 mx-auto mb-4 relative overflow-hidden">
                    <img 
                      src="/quinoa_box.png"
                      alt="Empaque de marca privada de quinua"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-white tracking-wider mb-2">
                              <LangFade>{(t("ourQuinoa_products") as Product[])[1].title}</LangFade>
                            </h4>
                  <div className="border-b-2 border-[#CFAE8F] w-24 mx-auto mb-4"></div>
                  <p className="text-neutral-300 leading-relaxed mb-4" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                    <LangFade>{(t("ourQuinoa_products") as Product[])[1].note}</LangFade>
                            </p>
                          </motion.div>

                          {/* Specialty Exports */}
                <motion.div
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div className="w-80 h-96 mx-auto mb-4 relative overflow-hidden">
                    <img 
                      src="/quinoa_vacum.png"
                      alt="Exportaciones especiales de quinua"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-white tracking-wider mb-2">
                              <LangFade>{(t("ourQuinoa_products") as Product[])[2].title}</LangFade>
                            </h4>
                  <div className="border-b-2 border-[#CFAE8F] w-24 mx-auto mb-4"></div>
                  <p className="text-neutral-300 leading-relaxed mb-4" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                    <LangFade>{(t("ourQuinoa_products") as Product[])[2].note}</LangFade>
                              </p>
                            </motion.div>
              </div>
            </div>

            {/* Texto final */}
                        <motion.div
              className="text-center mt-2 pb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <p className="text-neutral-300 text-lg leading-relaxed mx-auto max-w-3xl px-4" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                <LangFade>{t("ourQuinoa_finalText") as string}</LangFade>
                          </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default OurQuinoa;

