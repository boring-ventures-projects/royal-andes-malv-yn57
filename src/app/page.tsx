import Header from "@/components/Header";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="h-screen bg-black text-white overflow-hidden">
      <Header />
      <Hero />
    </div>
  );
}