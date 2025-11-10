import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const About = () => {
  return (
    <section className="container mt-10 flex max-w-5xl flex-col-reverse gap-8 md:mt-14 md:gap-14 lg:mt-20 lg:flex-row lg:items-end">
      {/* Images Left - Text Right */}
      <div className="flex flex-col gap-8 lg:gap-16 xl:gap-20">
        <ImageSection
          images={[
            { src: "/about/2.webp", alt: "Monitoramento de transações" },
          ]}
          className="xl:-translate-x-10"
        />

        <TextSection
          title="Sobre o nosso sistema"
          paragraphs={[
            "O nosso sistema foi desenvolvido para simplificar pagamentos digitais e a gestão de dispositivos e usuários. Cada funcionalidade foi pensada para ser intuitiva, segura e escalável, atendendo tanto pequenas empresas quanto grandes organizações.",
            "Permitimos que empresas gerenciem múltiplos dispositivos, adicionem usuários, acompanhem estatísticas em tempo real e integrem com APIs externas como WooCommerce.",
            "Segurança, confiabilidade e transparência são prioridades. Garantimos que cada transação seja segura e cada operação monitorada com facilidade.",
          ]}
          ctaButton={{
            href: "/pricing",
            text: "Ver planos",
          }}
        />
      </div>

      {/* Text Left - Images Right */}
      <div className="flex flex-col gap-8 lg:gap-16 xl:gap-20">
        <TextSection
          paragraphs={[
            "Nosso sistema ajuda empresas e usuários individuais a controlar melhor suas finanças e operações. É ideal para quem precisa de relatórios detalhados, histórico de mensagens e integração com plataformas de e-commerce.",
            "Oferecemos suporte a múltiplos dispositivos e usuários por conta, com recursos que permitem monitoramento de transações e estatísticas de clientes, tudo em uma interface simples e intuitiva.",
          ]}
        />
        <ImageSection
          images={[
            { src: "/about/3.webp", alt: "Interface moderna" },
            { src: "/about/4.webp", alt: "Controle de dispositivos" },
          ]}
          className="hidden lg:flex xl:translate-x-10"
        />
      </div>
    </section>
  );
};

export default About;

interface ImageSectionProps {
  images: { src: string; alt: string }[];
  className?: string;
}

export function ImageSection({ images, className }: ImageSectionProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {images.map((image, index) => (
        <div
          key={index}
          className="relative aspect-[2/1.5] overflow-hidden rounded-2xl"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

interface TextSectionProps {
  title?: string;
  paragraphs: string[];
  ctaButton?: {
    href: string;
    text: string;
  };
}

export function TextSection({
  title,
  paragraphs,
  ctaButton,
}: TextSectionProps) {
  return (
    <section className="flex-1 space-y-4 text-lg md:space-y-6">
      {title && <h2 className="text-foreground text-4xl">{title}</h2>}
      <div className="text-muted-foreground max-w-xl space-y-6">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      {ctaButton && (
        <div className="mt-8">
          <Link href={ctaButton.href}>
            <Button size="lg">{ctaButton.text}</Button>
          </Link>
        </div>
      )}
    </section>
  );
}
