import type { Meta, StoryObj } from "@storybook/react-vite";
import { Prose } from "./Prose";

const meta = {
  title: "Prose",
  component: Prose,
  args: {
    children:
      "A notação Big O descreve como o custo de um algoritmo cresce quando a entrada cresce. O texto precisa valer sozinho.",
  },
} satisfies Meta<typeof Prose>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Body: Story = {};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
