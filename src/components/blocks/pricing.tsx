"use client";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Basic",
    monthlyPrice: "120 MT",
    yearlyPrice: "85 MT",
    description: "Ideal para uso pessoal ou pequenos testes.",
    features: [
      "Suporte para 2 dispositivos",
      "Relatórios de transferências",
      "Histórico de transferências",
    ],
  },
  {
    name: "Pro",
    monthlyPrice: "245 MT",
    yearlyPrice: "150 MT",
    description: "Perfeito para pequenas empresas e equipas.",
    features: [
      "Tudo do plano Basic",
      "Suporte para 5 dispositivos",
      "Adicionar até 5 usuários",
      "Relatórios de clientes",
      "Histórico de clientes",
    ],
  },
  {
    name: "Enterprise",
    monthlyPrice: "370 MT",
    yearlyPrice: "270 MT",
    description: "Solução completa para empresas de médio e grande porte.",
    features: [
      "Tudo do plano Pro",
      "Suporte para 10 dispositivos",
      "Até 15 usuários",
      "Integração com API e WooCommerce",
      "Suporte a pagamentos pela plataforma",
    ],
  },
];

export const Pricing = ({ className }: { className?: string }) => {

  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
            Planos e Preços
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug text-balance">
            Escolha o plano ideal para automatizar o processamento de pagamentos
            via SMS. Comece pequeno e evolua conforme o crescimento do seu
            negócio.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 text-start md:mt-12 md:grid-cols-3 lg:mt-20">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`${
                plan.name === "Pro" ? "outline-primary origin-top outline-4" : ""
              }`}
            >
              <CardContent className="flex flex-col gap-7 px-6 py-5">
                <div className="space-y-2">
                  <h3 className="text-foreground font-semibold">{plan.name}</h3>
                  <div className="space-y-1">
                    <div className="text-muted-foreground text-lg font-medium">
                      {plan.monthlyPrice}{" "}
                      <span className="text-muted-foreground">/mês</span>
                    </div>
                  </div>
                </div>

                <span className="text-muted-foreground text-sm">
                  {plan.description}
                </span>
     
                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="text-muted-foreground flex items-center gap-1.5"
                    >
                      <Check className="size-5 shrink-0 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-fit"
                  variant={plan.name === "Pro" ? "default" : "outline"}
                >
                  Começar agora
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
