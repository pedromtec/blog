import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReadingFrame } from "./ReadingFrame";
import { Text } from "./Text";

const meta = {
  title: "ReadingFrame",
  component: ReadingFrame,
  args: {
    children: (
      <Text>
        Coluna de leitura com medida de linha e recuo que cabe no celular.
      </Text>
    ),
  },
} satisfies Meta<typeof ReadingFrame>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Main: Story = {
  args: {
    as: "main",
  },
};

export const WideChrome: Story = {
  args: {
    as: "header",
    wide: true,
    children: <Text>Header mais largo que a coluna de leitura.</Text>,
  },
};

export const Dark: Story = {
  globals: {
    theme: "dark",
  },
};
