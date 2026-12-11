import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSSearchField from "@dative-gpi/foundation-shared-components/components/fields/FSSearchField.vue";
import { addComponentEmits } from '@/utils/properties';

const meta = {
  title: 'Shared/Components/Input fields/SearchField',
  component: FSSearchField,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSSearchField),
  },
} satisfies Meta<typeof FSSearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Le libellé est une prop de FSTextField et le clic un de ses événements : le champ les reprend et les transmet,
// le clic une seule fois.
export const Default: Story = {
  args: {
    label: "Search",
    onClick: fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(await canvas.findByText("Search")).toBeVisible();
    await userEvent.click(canvas.getByRole("textbox"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
};
