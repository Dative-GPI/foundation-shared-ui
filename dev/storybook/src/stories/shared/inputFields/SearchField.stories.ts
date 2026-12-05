import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect } from "storybook/test";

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

// Le libellé est une prop de FSTextField, reprise et transmise par le champ.
export const Default: Story = {
  args: {
    label: "Search"
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Search")).toBeVisible();
  }
};
