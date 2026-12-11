import { h } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import CssVarsPosition from "./examples/CssVarsPosition.vue";
import CssVarsPositionSource from "./examples/CssVarsPosition.vue?raw";

const meta = {
  title: "Shared/Directives/CssVars",
  tags: ["autodocs"]
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => h(CssVarsPosition),
  parameters: { controls: { disable: true }, docs: { source: { code: CssVarsPositionSource } } },
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByTestId("moved-box");
    await expect(box.style.getPropertyValue("--position")).toBe("0px");

    await userEvent.click(canvas.getByRole("slider"));
    await userEvent.keyboard("{Home}{ArrowRight}{ArrowRight}");
    await waitFor(() => expect(box.style.getPropertyValue("--position")).toBe("20px"));
  }
};
