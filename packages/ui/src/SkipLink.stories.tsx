import type { Meta, StoryObj } from "@storybook/react-vite";
import { SkipLink } from "./SkipLink";

const meta = {
  title: "SkipLink",
  component: SkipLink,
  decorators: [
    (Story) => (
      <div style={{ minHeight: "4rem" }}>
        <Story />
        <p>Tab into the canvas to reveal the skip link.</p>
      </div>
    ),
  ],
} satisfies Meta<typeof SkipLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
