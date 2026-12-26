import type { Meta, StoryObj } from "@storybook/react-vite";
import { YouTube } from "./YouTube";

const meta = {
  title: "YouTube",
  component: YouTube,
  args: {
    id: "AbCdeFGhiJK",
    title: "Vídeo: Aula didática sobre Big O",
    channelHref: "https://www.youtube.com/@pedrossoares",
  },
} satisfies Meta<typeof YouTube>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Facade: Story = {};

export const Unavailable: Story = {
  args: {
    id: undefined,
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
