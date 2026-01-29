import { Background } from "@/components/background";
import { FAQ } from "@/components/blocks/faq";
import { Features } from "@/components/blocks/features";
import { Invoices } from "@/components/blocks/invoices";
import { Hero } from "@/components/blocks/hero";
import { Logos } from "@/components/blocks/logos";
import { Pricing } from "@/components/blocks/pricing";
 
export default function Home() {
  return (
    <>
      <Background variant="top">
        <Hero />
        <Logos />
        <Features />
        {/* 
        <ResourceAllocation />
        */}
        <Invoices />

        <Pricing />
        <FAQ />
      </Background>
    </>
  );
}
