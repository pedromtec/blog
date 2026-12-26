import { Link, Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";

const youtubeUrl = "https://www.youtube.com/@pedrossoares";
const linkedInUrl = "https://www.linkedin.com/in/pedromsoares";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [{ title: "Sobre · Pedro Soares" }],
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
    </>
  );
}
