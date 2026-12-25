import type { Meta, StoryObj } from "@storybook/react-vite";
import { Text } from "./Text";

const meta = {
  title: "Text",
  component: Text,
  args: {
    children: "A leitura vem primeiro. O texto precisa valer sozinho.",
  },
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Body: Story = {};

export const Heading: Story = {
  args: {
    as: "h1",
    size: "xl",
    children: "Pedro Soares",
  },
};

export const Muted: Story = {
  args: {
    tone: "muted",
    children: "Nota auxiliar ao lado do artigo.",
  },
};

export const Accent: Story = {
  args: {
    tone: "accent",
    children: "Um acento só, para hierarquia — não para decorar.",
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};

export const AsChild: Story = {
  args: {
    asChild: true,
    tone: "accent",
    children: <a href="#sobre">Sobre o blog</a>,
  },
};
