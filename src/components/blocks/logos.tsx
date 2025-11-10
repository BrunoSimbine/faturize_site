

import Image from "next/image";
import Link from "next/link";


import Marquee from "react-fast-marquee";

import { cn } from "@/lib/utils";

type Company = {
  name: string;
  logo: string;
  width: number;
  height: number;
  href: string;
};

export const Logos = () => {
  const topRowCompanies = [
    {
      name: "Mozesms",
      logo: "/logos/mozesms.svg",
      width: 143,
      height: 26,
      href: "https://mozesms.com",
    },
    {
      name: "Airtexts",
      logo: "/logos/airtexts.svg",
      width: 143,
      height: 26,
      href: "https://airtexts.com",
    },
    {
      name: "Woomoza",
      logo: "/logos/woomoza.svg",
      width: 143,
      height: 26,
      href: "https://web.facebook.com/p/Woomoza-100082151925014/?_rdc=1&_rdr",
    },
    {
      name: "Lomar",
      logo: "/logos/lomar.svg",
      width: 70,
      height: 13,
      href: "https://web.facebook.com/p/Woomoza-100082151925014/?_rdc=1&_rdr",
    }
  ];
/*
  const bottomRowCompanies = [
    {
      name: "Perplexity",
      logo: "/logos/perplexity.svg",
      width: 141,
      height: 32,
      href: "https://perplexity.com",
    },
    {
      name: "Monzo",
      logo: "/logos/monzo.svg",
      width: 104,
      height: 18,
      href: "https://monzo.com",
    },
    {
      name: "Ramp",
      logo: "/logos/ramp.svg",
      width: 105,
      height: 28,
      href: "https://ramp.com",
    },
    {
      name: "Raycast",
      logo: "/logos/raycast.svg",
      width: 128,
      height: 33,
      href: "https://raycast.com",
    },
    {
      name: "Arc",
      logo: "/logos/arc.svg",
      width: 90,
      height: 28,
      href: "https://arc.com",
    },
  ];
*/
  return (
    <section className="pb-28 lg:pb-32 overflow-hidden">
      <div className="container space-y-10 lg:space-y-16">
        <div className="text-center">
          <h2 className="mb-4 text-xl text-balance md:text-2xl lg:text-3xl">
            Confiança de empresas que automatizam os seus pagamentos.
            <br className="max-md:hidden" />
            <span className="text-muted-foreground">
              De e-commerces inovadores a empresas consolidadas, nossa solução
              garante eficiência nas confirmações de pagamento.
            </span>
          </h2>
        </div>

        <div className="flex w-full flex-col items-center gap-8">
          {/* Top row - 4 logos */}
          <LogoRow companies={topRowCompanies} gridClassName="grid-cols-4" />

          
          {/* Bottom row - 5 logos 
          <LogoRow
            companies={bottomRowCompanies}
            gridClassName="grid-cols-5"
            direction="right"
          />
          */}
        </div>
      </div>
    </section>
  );
};

type LogoRowProps = {
  companies: Company[];
  gridClassName: string;
  direction?: "left" | "right";
};

const LogoRow = ({ companies, gridClassName, direction }: LogoRowProps) => {
  return (
    <>
      {/* Desktop static version */}
      <div className="hidden md:block">
        <div
          className={cn(
            "grid items-center justify-items-center gap-x-20 lg:gap-x-28",
            gridClassName
          )}
        >
          {companies.map((company, index) => (
            <Link href={company.href} target="_blank" key={index}>
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                width={company.width}
                height={company.height}
                className="dark:opacity-100 object-contain opacity-50 transition-opacity hover:opacity-70 dark:invert"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile marquee version */}
      <div className="md:hidden">
        <Marquee direction={direction} pauseOnHover>
          {companies.map((company, index) => (
            <Link
              href={company.href}
              target="_blank"
              key={index}
              className="mx-8 inline-block transition-opacity hover:opacity-70"
            >
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                width={company.width}
                height={company.height}
                className="object-contain"
              />
            </Link>
          ))}
        </Marquee>
      </div>
    </>
  );
};
