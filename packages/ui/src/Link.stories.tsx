import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";

const meta = {
  title: "Link",
  component: Link,
  args: {
    href: "/about",
    children: "Sobre",
  },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Internal: Story = {};

export const External: Story = {
  args: {
    href: "https://www.youtube.com/@pedrossoares",
    rel: "me",
    children: "YouTube",
  },
};

export const AsChild: Story = {
  args: {
    asChild: true,
    href: undefined,
    children: <a href="/tags/algoritmos">algoritmos</a>,
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
