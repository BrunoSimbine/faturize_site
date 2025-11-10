"use client";

import { useState } from "react";
import { Check, X, ChevronsUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface Feature {
  name: string;
  free: true | false | null | string | number;
  basic: true | false | null | string | number;
  enterprise: true | false | null | string | number;
}

interface FeatureSection {
  category: string;
  features: Feature[];
}

const pricingPlans = [
  { name: "Free", button: { text: "Criar Conta", variant: "outline" as const } },
  { name: "Basic", button: { text: "Teste Grátis", variant: "outline" as const } },
  { name: "Enterprise", button: { text: "Subscrever", variant: "outline" as const } },
];

const comparisonFeatures: FeatureSection[] = [
  {
    category: "Uso",
    features: [
      { name: "Usuários", free: 1, basic: 5, enterprise: 15 },
      { name: "Dispositivos", free: 2, basic: 5, enterprise: 10 },
      { name: "Transações mensais", free: "Ilimitado", basic: "Ilimitado", enterprise: "Ilimitado" },
    ],
  },
  {
    category: "Funcionalidades",
    features: [
      { name: "Controle de dispositivos", free: true, basic: true, enterprise: true },
      { name: "Relatórios de transações", free: true, basic: true, enterprise: true },
      { name: "Relatórios de clientes", free: null, basic: true, enterprise: true },
      { name: "Exportação de dados", free: null, basic: true, enterprise: true },
      { name: "Integração WooCommerce", free: null, basic: null, enterprise: true },
      { name: "Gateway Pagamento", free: null, basic: null, enterprise: true },
    ],
  },
];

const renderFeatureValue = (value: true | false | null | string | number) => {
  if (value === true) return <Check className="size-5 text-green-500" />;
  if (value === false) return <X className="size-5 text-red-500" />;
  if (value === null) return <span className="text-muted-foreground">—</span>;
  return <span className="text-muted-foreground">{value}</span>;
};

export const PricingTable = () => {
  const [selectedPlan, setSelectedPlan] = useState(1); // default: Basic

  return (
    <section className="pb-28 lg:py-32">
      <div className="container">
        <PlanHeaders selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
        <FeatureSections selectedPlan={selectedPlan} />
      </div>
    </section>
  );
};

const PlanHeaders = ({
  selectedPlan,
  onPlanChange,
}: {
  selectedPlan: number;
  onPlanChange: (index: number) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Mobile */}
      <div className="md:hidden">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <div className="flex items-center justify-between border-b py-4">
            <CollapsibleTrigger className="flex items-center gap-2">
              <h3 className="text-2xl font-semibold">
                {pricingPlans[selectedPlan].name}
              </h3>
              <ChevronsUpDown
                className={`size-5 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </CollapsibleTrigger>
            <Button variant={pricingPlans[selectedPlan].button.variant}>
              {pricingPlans[selectedPlan].button.text}
            </Button>
          </div>

          <CollapsibleContent className="flex flex-col space-y-2 p-2">
            {pricingPlans.map(
              (plan, index) =>
                index !== selectedPlan && (
                  <Button
                    size="lg"
                    variant="secondary"
                    key={index}
                    onClick={() => {
                      onPlanChange(index);
                      setIsOpen(false);
                    }}
                  >
                    {plan.name}
                  </Button>
                )
            )}
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Desktop */}
      <div className="grid grid-cols-4 gap-4 max-md:hidden">
        <div className="col-span-1"></div>
        {pricingPlans.map((plan, index) => (
          <div key={index} className="text-center">
            <h3 className="mb-3 text-2xl font-semibold">{plan.name}</h3>
            <Button variant={plan.button.variant}>{plan.button.text}</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeatureSections = ({ selectedPlan }: { selectedPlan: number }) => (
  <>
    {comparisonFeatures.map((section, sectionIndex) => (
      <div key={sectionIndex} className="mt-8">
        <div className="border-primary/40 border-b py-4">
          <h3 className="text-lg font-semibold">{section.category}</h3>
        </div>

        {section.features.map((feature, featureIndex) => (
          <div
            key={featureIndex}
            className="grid grid-cols-2 md:grid-cols-4 border-b text-foreground font-medium"
          >
            <span className="flex items-center py-4">{feature.name}</span>

            {/* Mobile */}
            <div className="md:hidden flex items-center gap-1 py-4">
              {renderFeatureValue(
                [feature.free, feature.basic, feature.enterprise][selectedPlan]
              )}
            </div>

            {/* Desktop */}
            <div className="hidden md:grid md:col-span-3 md:grid-cols-3 md:gap-4">
              {[feature.free, feature.basic, feature.enterprise].map(
                (value, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-center py-4 border-l"
                  >
                    {renderFeatureValue(value)}
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    ))}
  </>
);
