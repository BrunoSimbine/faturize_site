import Image from "next/image";

export const Invoices = () => {
  return (
    <section className="py-12">
      <div className="space-y-4 text-center">
        <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
          Acompanhe as vendas em tempo real
        </h2>
        <h3 className="mb-4 text-xl text-balance md:text-2xl lg:text-3xl ">
          <span className="text-muted-foreground">
            Tenha o controle total das transações, valide pagamentos de onde
          estiver, a qualquer momento.
          </span>
        </h3>
      </div>

      <div className="mt-12 md:mt-20 lg:container lg:mt-24">
        <div className="relative w-full">
          <Image
            src="/invoices.png"
            alt="Painel de monitoramento de vendas e faturas em tempo real"
            width={1920}
            height={1080}
            className="h-auto w-full rounded-2xl object-contain shadow-lg max-lg:rounded-tr-none"
            priority
          />
        </div>
      </div>
    </section>
  );
};