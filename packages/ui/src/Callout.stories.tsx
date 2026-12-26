import type { Meta, StoryObj } from "@storybook/react-vite";
import { Callout } from "./Callout";

const meta = {
  title: "Callout",
  component: Callout,
  args: {
    kind: "note",
    children: "Mutação não substitui o teste que você já escreveu.",
  },
} satisfies Meta<typeof Callout>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Note: Story = {};

export const Warning: Story = {
  args: {
    kind: "warning",
    children: "Um mutante que sobrevive significa que o teste não protege o comportamento.",
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};

export const WarningDark: Story = {
  args: {
    kind: "warning",
    children: "Um mutante que sobrevive significa que o teste não protege o comportamento.",
  },
  globals: {
    theme: "dark",
  },
};
