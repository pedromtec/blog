import type { ReactNode } from "react";
import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from "@tanstack/react-router";
import { Link, ReadingFrame, SkipLink, Text, themeBootScript } from "@blog/ui";
import { SiteFooter } from "#/components/SiteFooter";
import { SiteHeader } from "#/components/SiteHeader";
import { withBase, withoutBase } from "#/lib/publicPath";
import { siteDescription, siteName } from "#/lib/site";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      {
        title: siteName,
      },
      {
        name: "description",
        content: siteDescription,
      },
    ],
    links: [
      {
        rel: "icon",
        href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23f4f4f1'/%3E%3Ctext x='16' y='22' text-anchor='middle' font-family='Georgia,serif' font-size='18' fill='%230b6b5b'%3EP%3C/text%3E%3C/svg%3E",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: siteName,
        href: withBase("/rss.xml"),
      },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
});

function RoutedSiteHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return <SiteHeader pathname={withoutBase(pathname)} />;
}

function NotFound() {
  return (
    <>
      <Text as="h1" size="xl">
        Página não encontrada
      </Text>
      <Text>Esse endereço não existe.</Text>
      <Link href={withBase("/")}>Voltar para o início</Link>
    </>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <SkipLink />
        <RoutedSiteHeader />
        <ReadingFrame as="main" id="conteudo" tabIndex={-1}>
          {children}
        </ReadingFrame>
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  );
}
