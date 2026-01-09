"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Language = "ES" | "EN" | "AR";

export type Feature = { title: string; description: string };
export type Product = { title: string; note: string };

type BaseDict = {
  // Hero
  hero_title: string;
  hero_desc_line1: string;
  hero_desc_line2: string;
  hero_cta: string;
  // About
  about_title_line1: string;
  about_title_line2: string;
  about_desc1: string;
  about_desc2: string;
  // Contact
  contact_title: string;
  contact_email: string;
  contact_phone: string;
  contact_phone_bol: string;
  contact_phone_uae: string;
  contact_address: string;
  contact_address_line1: string;
  contact_address_line2: string;
  contact_whatsapp: string;
  // Header menu
  menu_label: string;
  menu_home: string;
  menu_about: string;
  menu_products: string;
  menu_partnership: string;
  menu_contact: string;
  // Social links
  social_ig: string;
  social_tw: string;
  social_fb: string;
  // Our Quinoa
  ourQuinoa_title: string;
  ourQuinoa_features: Feature[];
  ourQuinoa_subtitle: string;
  ourQuinoa_subtitle_line1: string;
  ourQuinoa_subtitle_line2: string;
  ourQuinoa_subtitle_line3: string;
  ourQuinoa_tagline: string;
  ourQuinoa_desc: string;
  ourQuinoa_products: Product[];
  ourQuinoa_finalText: string;
  // Why Partner
  why_title: string;
  why_items: Feature[];
  cta_start: string;
};

type Dictionaries = {
  ES: BaseDict;
  EN: BaseDict;
  AR: BaseDict;
};

const dictionaries: Dictionaries = {
  ES: {
    hero_title: "ROYAL ANDES",
    hero_desc_line1: "experimenta el pináculo del lujo con nuestra quinua premium,",
    hero_desc_line2: "cosechada exclusivamente para los clientes más exclusivos y selectos del mundo.",
    hero_cta: "DESCUBRE MÁS",
    about_title_line1: "ACERCA DE",
    about_title_line2: "NOSOTROS",
    about_desc1: "Somos una empresa boliviana de exportación de quinua especializada en Quinua Real orgánica de grado lujo. Nuestras operaciones se extienden desde las tierras altas de Oruro y Potosí hasta los mercados premium de los Emiratos Árabes Unidos, Arabia Saudita y Qatar.",
    about_desc2: "Con un enfoque estricto en calidad, trazabilidad y sostenibilidad, llevamos el producto más fino que la naturaleza puede ofrecer — confiado por chefs gourmet, marcas de bienestar y minoristas de alimentos de élite en todo el Medio Oriente.",
    contact_title: "CONTACTO",
    contact_email: "Email",
    contact_phone: "Teléfono",
    contact_phone_bol: "+591 77488199",
    contact_phone_uae: "+971 585737323",
    contact_address: "Dirección",
    contact_address_line1: "Oficina Comercial: Cochabamba",
    contact_address_line2: "Ayopaya y Jaihuayco",
    contact_whatsapp: "WhatsApp Business",
    menu_label: "MENU",
    social_ig: "IG",
    social_tw: "TW", 
    social_fb: "FB",
    ourQuinoa_title: "¿Qué hace única a nuestra quinua?",
    ourQuinoa_features: [
      {
        title: "Origen",
        description:
          "Cultivada exclusivamente en la región del Salar de Uyuni, donde la altura y los suelos minerales producen una calidad inigualable.",
      },
      {
        title: "Pureza",
        description: "100% orgánica, no GMO, libre de gluten.",
      },
      {
        title: "Tamaño del grano",
        description:
          "Granos extra grandes de Quinua Real — entre los más grandes y densos en nutrientes del mundo.",
      },
      {
        title: "Contenido de proteína",
        description:
          "Hasta 18% de proteína – ideal para consumidores conscientes de su salud y marcas premium.",
      },
      {
        title: "Variedades de color",
        description:
          "Quinua blanca, roja y negra, en formatos a granel o personalizados.",
      },
    ],
    ourQuinoa_subtitle: "PRODUCTOS Y EMPAQUES",
    ourQuinoa_subtitle_line1: "PRODUCTOS",
    ourQuinoa_subtitle_line2: "Y",
    ourQuinoa_subtitle_line3: "EMPAQUES",
    ourQuinoa_tagline: "EXCELENCIA PURA",
    ourQuinoa_desc:
      "Royal Andes es un espectáculo gustativo único obra de la naturaleza y el saber hacer de nuestros maestros.",
    ourQuinoa_products: [
      { title: "BULK BAGS", note: "Sacos tejidos de 25kg / 50kg" },
      { title: "PRIVATE LABEL", note: "Empaque retail personalizado para marcas exclusivas" },
      { title: "SPECIALTY EXPORTS", note: "Prelavado, triple limpieza o sellado al vacío" },
    ],
    ourQuinoa_finalText:
      "Descubre las texturas y los aromas de una delicia inigualable. Un sabor intenso que inunda el paladar con sus matices.",
    menu_home: "INICIO",
    menu_about: "ACERCA",
    menu_products: "PRODUCTOS",
    menu_partnership: "PARTNERSHIP",
    menu_contact: "CONTACTO",
    why_title: "¿Por qué asociarse con nosotros?",
    why_items: [
      { title: "Listos para exportar", description: "Cumplimiento total con regulaciones de importación del Golfo" },
      { title: "Certificación Halal", description: "Verificado para mercados de mayoría musulmana" },
      { title: "Directo de origen", description: "Sin intermediarios. Trazabilidad completa del campo al puerto." },
      { title: "Posicionamiento premium", description: "Ideal para distribuidores gourmet, marcas saludables y retailers high-end" },
      { title: "Comunicación fluida", description: "Equipo que habla Español, Inglés y Árabe" },
    ],
    cta_start: "Iniciar Partnership",
  },
  EN: {
    hero_title: "ROYAL ANDES",
    hero_desc_line1: "experience the pinnacle of luxury with our premium quinoa,",
    hero_desc_line2: "harvested exclusively for the most exclusive and select clients worldwide.",
    hero_cta: "DISCOVER MORE",
    about_title_line1: "ABOUT",
    about_title_line2: "US",
    about_desc1: "We are a Bolivian quinoa export company specialized in organic Royal Quinoa of luxury grade. Our operations span from the highlands of Oruro and Potosí to the premium markets of the United Arab Emirates, Saudi Arabia, and Qatar.",
    about_desc2: "With a strict focus on quality, traceability, and sustainability, we deliver the finest product nature can offer — trusted by gourmet chefs, wellness brands, and elite food retailers across the Middle East.",
    contact_title: "CONTACT",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_phone_bol: "+591 77488199",
    contact_phone_uae: "+971 585737323",
    contact_address: "Address",
    contact_address_line1: "Commercial Office: Cochabamba",
    contact_address_line2: "Ayopaya y Jaihuayco",
    contact_whatsapp: "WhatsApp Business",
    menu_label: "MENU",
    social_ig: "IG",
    social_tw: "TW",
    social_fb: "FB",
    ourQuinoa_title: "What makes our quinoa unique?",
    ourQuinoa_features: [
      {
        title: "Origin",
        description:
          "Grown exclusively in the Salar de Uyuni region, where altitude and mineral-rich soils produce unparalleled quality.",
      },
      {
        title: "Purity",
        description: "100% organic, non-GMO, gluten-free.",
      },
      {
        title: "Grain Size",
        description:
          "Extra-large Royal Quinoa grains — among the largest and most nutrient-dense in the world.",
      },
      {
        title: "Protein Content",
        description:
          "Up to 18% protein – ideal for health-conscious consumers and elite wellness brands.",
      },
      {
        title: "Color Varieties",
        description:
          "White, Red, and Black quinoa, packed in bulk or customized formats.",
      },
    ],
    ourQuinoa_subtitle: "PRODUCTS & PACKAGING",
    ourQuinoa_subtitle_line1: "PRODUCTS",
    ourQuinoa_subtitle_line2: "&",
    ourQuinoa_subtitle_line3: "PACKAGING",
    ourQuinoa_tagline: "PURE EXCELLENCE",
    ourQuinoa_desc:
      "Royal Andes is a unique taste spectacle crafted by nature and our masters' expertise.",
    ourQuinoa_products: [
      { title: "BULK BAGS", note: "25kg / 50kg woven bags" },
      { title: "PRIVATE LABEL", note: "Custom retail packaging for exclusive brands" },
      { title: "SPECIALTY EXPORTS", note: "Pre-washed, triple-cleaned, or vacuum-sealed formats" },
    ],
    ourQuinoa_finalText:
      "Discover the textures and aromas of an unmatched delicacy. An intense flavor that floods the palate with its nuances.",
    menu_home: "HOME",
    menu_about: "ABOUT",
    menu_products: "PRODUCTS",
    menu_partnership: "PARTNERSHIP",
    menu_contact: "CONTACT",
    why_title: "Why Partner With Us",
    why_items: [
      { title: "Export-Ready", description: "Full compliance with Gulf food import regulations" },
      { title: "Halal Certified", description: "Verified for Muslim-majority markets" },
      { title: "Direct from Origin", description: "No middlemen. Full traceability from farm to port." },
      { title: "Premium Positioning", description: "Ideal for gourmet distributors, health brands, and upscale retailers" },
      { title: "Fluent Communication", description: "Spanish, English, Arabic-speaking staff" },
    ],
    cta_start: "Start Partnership",
  },
  AR: {
    hero_title: "رويال أنديز",
    hero_desc_line1: "اختبر قمة الفخامة مع الكينوا المتميزة لدينا،",
    hero_desc_line2: "المحصودة حصرياً لأكثر العملاء حصرية وانتقاء في العالم.",
    hero_cta: "اكتشف المزيد",
    about_title_line1: "حول",
    about_title_line2: "نحن",
    about_desc1: "نحن شركة بوليفية لتصدير الكينوا متخصصة في الكينوا الملكية العضوية من الدرجة الفاخرة. تمتد عملياتنا من مرتفعات أورورو وبوتوسي إلى الأسواق المتميزة في دولة الإمارات العربية المتحدة والمملكة العربية السعودية وقطر.",
    about_desc2: "مع التركيز الصارم على الجودة والتتبع والاستدامة، نقدم أفضل منتج يمكن أن تقدمه الطبيعة — موثوق من قبل الطهاة الأطباق الراقية وعلامات العافية وتجار التجزئة الغذائية النخبة في جميع أنحاء الشرق الأوسط.",
    contact_title: "اتصل بنا",
    contact_email: "البريد الإلكتروني",
    contact_phone: "الهاتف",
    contact_phone_bol: "+591 77488199",
    contact_phone_uae: "+971 585737323",
    contact_address: "العنوان",
    contact_address_line1: "المكتب التجاري: كوتشابامبا",
    contact_address_line2: "أيوبايا و جايوايكو",
    contact_whatsapp: "واتساب بزنس",
    menu_label: "القائمة",
    social_ig: "إنستغرام",
    social_tw: "تويتر",
    social_fb: "فيسبوك",
    ourQuinoa_title: "ما الذي يجعل الكينوا لدينا فريدة؟",
    ourQuinoa_features: [
      {
        title: "المنشأ",
        description: "تزرع حصرياً في منطقة سالار دي أويوني، حيث الارتفاع والتربة الغنية بالمعادن تنتج جودة لا مثيل لها.",
      },
      {
        title: "النقاء",
        description: "100% عضوية، غير معدلة وراثياً، خالية من الغلوتين.",
      },
      {
        title: "حجم الحبة",
        description: "حبات الكينوا الملكية كبيرة جداً — من بين الأكبر والأكثر كثافة غذائية في العالم.",
      },
      {
        title: "محتوى البروتين",
        description: "حتى 18% بروتين – مثالي للمستهلكين المهتمين بالصحة وعلامات العافية النخبة.",
      },
      {
        title: "ألوان متنوعة",
        description: "كينوا بيضاء وحمراء وسوداء، معبأة بالجملة أو بتنسيقات مخصصة.",
      },
    ],
    ourQuinoa_subtitle: "المنتجات والتعبئة",
    ourQuinoa_subtitle_line1: "المنتجات",
    ourQuinoa_subtitle_line2: "و",
    ourQuinoa_subtitle_line3: "التعبئة",
    ourQuinoa_tagline: "التميز النقي",
    ourQuinoa_desc: "رويال أنديز هي مشهد ذوقي فريد من صنع الطبيعة وخبرة أساتذتنا.",
    ourQuinoa_products: [
      { title: "أكياس بالجملة", note: "أكياس منسوجة 25كغ / 50كغ" },
      { title: "العلامة التجارية الخاصة", note: "تعبئة تجزئة مخصصة للعلامات التجارية الحصرية" },
      { title: "صادرات متخصصة", note: "مغسولة مسبقاً، تنظيف ثلاثي أو مختومة بالفراغ" },
    ],
    ourQuinoa_finalText: "اكتشف القوام والروائح لمتعة لا مثيل لها. نكهة مكثفة تغمر الحنك بفروقها الدقيقة.",
    menu_home: "الرئيسية",
    menu_about: "حول",
    menu_products: "المنتجات",
    menu_partnership: "الشراكة",
    menu_contact: "اتصل بنا",
    why_title: "لماذا تتعاون معنا؟",
    why_items: [
      { title: "جاهز للتصدير", description: "امتثال كامل مع لوائح استيراد الغذاء في الخليج" },
      { title: "شهادة حلال", description: "متحقق لأسواق الأغلبية المسلمة" },
      { title: "مباشر من المنشأ", description: "بدون وسطاء. تتبع كامل من المزرعة إلى الميناء." },
      { title: "الموقع المتميز", description: "مثالي لتجار الجملة الراقيين وعلامات الصحة وتجار التجزئة الراقيين" },
      { title: "التواصل السلس", description: "فريق يتحدث الإسبانية والإنجليزية والعربية" },
    ],
    cta_start: "بدء الشراكة",
  },
};

type I18nContextType = {
  lang: Language;
  t: (key: keyof Dictionaries["EN"]) => string | Feature[] | Product[];
  toggleLang: () => void;
  setLang: (l: Language) => void;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>("ES");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem("lang");
    if (saved === "ES" || saved === "EN" || saved === "AR") setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", lang.toLowerCase());
    }
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", lang);
    }
  }, [lang]);

  const setLang = useCallback((l: Language) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState(prev => {
    if (prev === "ES") return "EN";
    if (prev === "EN") return "AR";
    return "ES";
  }), []);

  const dict = dictionaries[lang];
  const t = useCallback((key: keyof Dictionaries["EN"]) => (dict as Record<string, string | Feature[] | Product[]>)[key] ?? key, [dict]);

  const value = useMemo(() => ({ lang, t, toggleLang, setLang }), [lang, t, toggleLang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};


