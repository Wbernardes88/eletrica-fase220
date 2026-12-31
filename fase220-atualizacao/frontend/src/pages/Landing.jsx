import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Services } from "@/components/site/Services";
import { Diferenciais } from "@/components/site/Diferenciais";
import { Sobre } from "@/components/site/Sobre";
import { Quote } from "@/components/site/Quote";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsapp } from "@/components/site/FloatingWhatsapp";

export default function Landing() {
  return (
    <div className="f220 grain">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Diferenciais />
        <Sobre />
        <Quote />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}
