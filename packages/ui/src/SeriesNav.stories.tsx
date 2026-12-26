import type { Meta, StoryObj } from "@storybook/react-vite";
import { SeriesNav } from "./SeriesNav";

const posts = [
  { slug: "aula-big-o", title: "Aula didática sobre Big O" },
  { slug: "complexidade-na-pratica", title: "Complexidade na prática" },
];

const meta = {
  title: "SeriesNav",
  component: SeriesNav,
  args: {
    posts,
    previous: null,
    next: posts[1],
    currentSlug: "aula-big-o",
  },
} satisfies Meta<typeof SeriesNav>;

export default meta;

type Story = StoryObj<typeof meta>;

export const First: Story = {};

export const Last: Story = {
  args: {
    previous: posts[0],
    next: null,
    currentSlug: "complexidade-na-pratica",
  },
};

export const Single: Story = {
  args: {
    posts: [posts[0]],
    previous: null,
    next: null,
    currentSlug: "aula-big-o",
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
