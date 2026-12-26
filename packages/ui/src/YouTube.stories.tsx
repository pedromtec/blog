import type { Meta, StoryObj } from "@storybook/react-vite";
import { YouTube } from "./YouTube";

const meta = {
  title: "YouTube",
  component: YouTube,
  args: {
    id: "xxxxxxxxxxx",
    title: "Vídeo: Aula didática sobre Big O",
  },
} satisfies Meta<typeof YouTube>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
