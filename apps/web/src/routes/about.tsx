import { Link, Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/pageHead";
import { withBase } from "#/lib/publicPath";
import { linkedInUrl, youtubeUrl } from "#/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "Sobre",
      description:
        "Quem escreve o blog, o que o feed cobre, e os links do YouTube e do LinkedIn.",
      path: "/about",
    }),
  component: About,
});

function About() {
  return (
    <>
      <Text as="h1" size="xl">
        Sobre
      </Text>
      <Text>
        Sou Pedro Soares, engenheiro de software. Escrevo sobre computação e o
        ofício de construir software: algoritmos, testes, qualidade.
      </Text>
      <Text>
        Este blog tem um único feed. Artigos nascem aqui; as aulas do canal
        ganham um texto que vale sem o vídeo; notas cobrem errata e material de
        apoio.
      </Text>
      <Text>
        Canal no <Link href={youtubeUrl} rel="me">YouTube</Link>. Perfil no{" "}
        <Link href={linkedInUrl} rel="me">LinkedIn</Link>.
      </Text>
      <Text>
        <Link href={withBase("/")}>Ver os posts</Link>.
      </Text>
    </>
  );
}
