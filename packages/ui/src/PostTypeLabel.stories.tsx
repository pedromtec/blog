import type { Meta, StoryObj } from "@storybook/react-vite";
import { PostTypeLabel } from "./PostTypeLabel";

const meta = {
  title: "PostTypeLabel",
  component: PostTypeLabel,
  args: {
    type: "artigo",
  },
} satisfies Meta<typeof PostTypeLabel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Artigo: Story = {};

export const Video: Story = {
  args: {
    type: "video",
  },
};

export const Nota: Story = {
  args: {
    type: "nota",
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
