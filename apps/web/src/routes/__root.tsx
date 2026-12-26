import type { ReactNode } from "react";
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { Link, SkipLink, Text } from "@blog/ui";
import { SiteHeader } from "#/components/SiteHeader";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Pedro Soares",
      },
    ],
    links: [
      {
        rel: "icon",
        href: "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
});

function NotFound() {
  return (
    <>
      <Text as="h1" size="xl">
        Página não encontrada
      </Text>
      <Text>Esse endereço não existe.</Text>
      <Link href="/">Voltar para o início</Link>
    </>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        <SkipLink />
        <SiteHeader />
        <main id="conteudo" tabIndex={-1}>
          {children}
        </main>
        <Scripts />
      </body>
    </html>
  );
}
