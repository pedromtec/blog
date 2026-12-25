import { Text } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <Text as="h1" size="xl">
        Pedro Soares
      </Text>
      <Text tone="muted">Blog em construção.</Text>
    </main>
  );
}
