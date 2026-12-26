import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag, tagTopics } from "./Tag";

const labels = {
  frontend: "Frontend",
  "system-design": "Design de sistemas",
  ia: "Inteligência artificial",
  computacao: "Computação",
  "engenharia-de-software": "Engenharia de Software",
} as const;

const meta = {
  title: "Tag",
  component: Tag,
  args: {
    href: "/tags/computacao",
    topic: "computacao",
    children: "Computação",
  },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Current: Story = {
  args: {
    current: true,
  },
};

export const Row: Story = {
  render: () => (
    <ul
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.5rem",
        margin: 0,
        padding: 0,
        listStyle: "none",
      }}
    >
      <li>
        <Tag href="/" current>
          Todos
        </Tag>
      </li>
      {tagTopics.map((topic) => (
        <li key={topic}>
          <Tag href={`/tags/${topic}`} topic={topic}>
            {labels[topic]}
          </Tag>
        </li>
      ))}
    </ul>
  ),
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
