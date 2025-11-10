import { DashedLine } from "@/components/dashed-line";

const stats = [
  {
    value: "1.2K",
    label: "Usuários ativos",
  },
  {
    value: "120",
    label: "Empresas registadas",
  },
  {
    value: "15K",
    label: "Transações mensais",
  },
  {
    value: "450",
    label: "Dispositivos conectados",
  },
];

export function AboutHero() {
  return (
    <section className="">
      <div className="container flex max-w-5xl flex-col justify-between gap-8 md:gap-20 lg:flex-row lg:items-center lg:gap-24 xl:gap-24">
        <div className="flex-[1.5]">
          <h1 className="text-3xl tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Simplificando pagamentos
          </h1>

          <p className="text-muted-foreground mt-5 text-2xl md:text-3xl lg:text-4xl">
            Um sistema confiável para empresas e usuários conectarem e gerirem pagamentos.
          </p>

          <p className="text-muted-foreground mt-8 hidden max-w-lg space-y-6 text-lg text-balance md:block lg:mt-12">
            O nosso sistema permite gerir múltiplos dispositivos e usuários de forma eficiente,
            acompanhar transações em tempo real, gerar relatórios detalhados e integrar com
            APIs externas como WooCommerce. Fornecemos ferramentas completas para que cada
            empresa ou usuário individual tenha controle total sobre suas operações financeiras.
            <br />
            <br />
            A segurança, transparência e escalabilidade estão no centro do nosso produto, 
            garantindo confiança em cada transação e facilidade de expansão conforme as necessidades.
          </p>
        </div>

        <div
          className={`relative flex flex-1 flex-col justify-center gap-3 pt-10 lg:pt-0 lg:pl-10`}
        >
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <div className="font-display text-4xl tracking-wide md:text-5xl">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
