import About from "@/components/sections/About";
import Areas from "@/components/sections/Areas";
import Band from "@/components/sections/Band";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import Header from "@/components/ui/Header";

export default function Page() {
  return (
    <>
      <a href="#areas" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy-deep">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <Areas />
        <Process />
        <Band />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
