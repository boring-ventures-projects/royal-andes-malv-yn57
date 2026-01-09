import Header from "@/components/Header";
import About from "@/components/About";
import OurQuinoa from "@/components/OurQuinoa";
import WhyPartnerWithUs from "@/components/WhyPartnerWithUs";
import Contact from "@/components/Contact";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <About />
      <OurQuinoa />
      <WhyPartnerWithUs />
      <Contact />
    </div>
  );
}
