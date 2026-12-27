import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { PreciosTable } from "@/components/sections/PreciosTable";
import { Servicios } from "@/components/sections/Servicios";
import { AriqChatWidget } from "@/components/ui/AriqChatWidget";
import { PACKAGES } from "@/lib/packages";
import { getLocalBusinessJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getLocalBusinessJsonLd()),
        }}
      />
      <Header />
      <main id="contenido">
        <Hero />
        <Servicios />
        <ComoFunciona />
        <PreciosTable packages={PACKAGES} />
        <FAQ />
      </main>
      <Footer />
      <AriqChatWidget />
    </>
  );
}
