import { packageName } from "@blog/ui";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <h1>Pedro Soares</h1>
      <p>Personal blog scaffold. UI package: {packageName}</p>
    </main>
  );
}
