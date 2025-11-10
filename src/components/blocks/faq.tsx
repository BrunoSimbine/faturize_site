import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Integração e Funcionalidades",
    questions: [
      {
        question: "Como funciona o monitoramento automático de SMS?",
        answer:
          "Nosso sistema lê mensagens de confirmação enviadas por carteiras móveis (M-Pesa, eMola, etc.) e as associa automaticamente a pagamentos realizados em plataformas como WooCommerce ou APIs personalizadas.",
      },
      {
        question: "Posso integrar com o meu próprio sistema?",
        answer:
          "Sim. Disponibilizamos uma API REST simples e segura para integrar o leitor de SMS ao seu sistema de faturação, e-commerce ou ERP.",
      },
      {
        question: "O serviço requer conexão constante à internet?",
        answer:
          "O app processa mensagens localmente e sincroniza os dados sempre que há internet, garantindo funcionamento mesmo em locais com rede instável.",
      },
    ],
  },
  {
    title: "Privacidade e Segurança",
    questions: [
      {
        question: "Os meus SMS ficam armazenados em algum servidor externo?",
        answer:
          "Não. Todas as mensagens são processadas localmente no dispositivo. Apenas os dados de pagamento necessários são enviados ao painel web, de forma encriptada.",
      },
      {
        question: "Como o sistema protege as informações financeiras?",
        answer:
          "Utilizamos criptografia ponta a ponta e tokens de autenticação únicos por dispositivo. Nenhum dado sensível é transmitido em texto puro.",
      },
    ],
  },
  {
    title: "Planos e Suporte",
    questions: [
      {
        question: "O serviço tem custo mensal?",
        answer:
          "Oferecemos planos pagos (Basic, Pro, Enterprise) com diferentes limites de dispositivos, utilizadores e integrações. Consulte a secção de preços para mais detalhes.",
      },
      {
        question: "Como posso obter suporte técnico?",
        answer:
          "Entre em contacto connosco através da página de suporte ou pelo e-mail indicado no painel administrativo. Nossa equipa responde em menos de 24h.",
      },
    ],
  },
];

export const FAQ = ({
  headerTag = "h2",
  className,
  className2,
}: {
  headerTag?: "h1" | "h2";
  className?: string;
  className2?: string;
}) => {
  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className="container max-w-5xl">
        <div className={cn("mx-auto grid gap-16 lg:grid-cols-2", className2)}>
          <div className="space-y-4">
            {headerTag === "h1" ? (
              <h1 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Perguntas Frequentes
              </h1>
            ) : (
              <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Perguntas Frequentes
              </h2>
            )}
            <p className="text-muted-foreground max-w-md leading-snug lg:mx-auto">
              Não encontrou a resposta que procurava?{" "}
              <Link href="/contact" className="underline underline-offset-4">
                Fale connosco
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 text-start">
            {categories.map((category, categoryIndex) => (
              <div key={category.title} className="">
                <h3 className="text-muted-foreground border-b py-4">
                  {category.title}
                </h3>

                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, i) => (
                    <AccordionItem key={i} value={`${categoryIndex}-${i}`}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
