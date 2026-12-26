import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeBlock } from "./CodeBlock";

const meta = {
  title: "CodeBlock",
  component: CodeBlock,
  args: {
    children: <code>{"export const packageName = \"@blog/ui\";"}</code>,
  },
} satisfies Meta<typeof CodeBlock>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
