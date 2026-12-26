import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, iconNames } from "./Icon";

const meta = {
  title: "Icon",
  component: Icon,
  argTypes: {
    name: { control: "select", options: iconNames },
  },
  args: {
    name: "article",
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Mark: Story = {};

export const Set = {
  render: () => (
    <ul
      style={{
        display: "grid",
        gap: "0.75rem",
        margin: 0,
        padding: 0,
        listStyle: "none",
        fontFamily: "var(--font-ui, system-ui, sans-serif)",
        fontSize: "1.125rem",
      }}
    >
      {iconNames.map((name) => (
        <li
          key={name}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
        >
          <Icon name={name} />
          {name}
        </li>
      ))}
    </ul>
  ),
};
