
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";
import { Background } from "@/components/background";

import { Button } from "@/components/ui/button";

export function Footer() {
  const navigation = [
    { name: "Produto", href: "/#feature-modern-teams" },
    { name: "Sobre Nós", href: "/about" },
    { name: "Preços", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
    { name: "Contacto", href: "/contact" },
  ];

  const social = [
    { name: "Xwitter", href: "https://x.com/ausrobdev" },
    { name: "LinkedIn", href: "#" },
  ];

  const legal = [{ name: "Política de Privacidade", href: "/privacy" }];

  return (
    <Background variant="bottom">
      <footer className="flex flex-col items-center gap-14 py-28 lg:pt-32">
        <div className="container space-y-3 text-center">
          <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
            Experimente
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug text-balance">
            Descubra todas as funcionalidades
            do nosso sistema de gestão e integração de pagamentos.
          </p>
          <div>
            <Button size="lg" className="mt-4" asChild>
              <a href="/pricing">Começar agora</a>
            </Button>
          </div>
        </div>

        <nav className="container flex flex-col items-center gap-4">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="font-medium transition-opacity hover:opacity-75"
                >
                  {item.name}
                </Link>
              </li>
            ))}
            {social.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="flex items-center gap-0.5 font-medium transition-opacity hover:opacity-75"
                >
                  {item.name} <ArrowUpRight className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {legal.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-muted-foreground text-sm transition-opacity hover:opacity-75"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </Background>
  );
}
