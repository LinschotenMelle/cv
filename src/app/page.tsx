import { AiChapter } from "@/components/AiChapter";
import { CareerSection } from "@/components/CareerSection";
import { ContactFooter } from "@/components/ContactFooter";
import { CookieConsent } from "@/components/CookieConsent";
import { HycareChapter } from "@/components/HycareChapter";
import { Intro } from "@/components/Intro";
import { ProtoforgeChapter } from "@/components/ProtoforgeChapter";
import { ScrollMotion } from "@/components/ScrollMotion";
import { StructuredData } from "@/components/StructuredData";
import { TerminalSection } from "@/components/TerminalSection";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <div className="scroll-progress" aria-hidden="true" />
      <Intro />
      <main>
        <HycareChapter />
        <ProtoforgeChapter />
        <AiChapter />
        <CareerSection />
        <TerminalSection />
      </main>
      <ContactFooter />
      <ScrollMotion />
      <CookieConsent />
    </>
  );
}
