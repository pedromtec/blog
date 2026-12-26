import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import type { ThemePreference } from "./theme";

const meta = {
  title: "ThemeToggle",
  component: ThemeToggle,
  args: {
    preference: "light",
    onPreferenceChange: () => undefined,
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = {};

export const Dark: Story = {
  args: {
    preference: "dark",
  },
  globals: {
    theme: "dark",
  },
};

export const Choose: Story = {
  render: function ChooseStory() {
    const [preference, setPreference] = useState<ThemePreference>("light");

    return (
      <ThemeToggle
        preference={preference}
        onPreferenceChange={setPreference}
      />
    );
  },
};
