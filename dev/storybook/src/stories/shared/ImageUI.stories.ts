import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, waitFor } from "storybook/test";

import FSImageUI from "@dative-gpi/foundation-shared-components/components/FSImageUI.vue";

const meta = {
  title: 'Shared/Components/ImageUI',
  component: FSImageUI,
  tags: ['autodocs']
} satisfies Meta<typeof FSImageUI>;

export default meta;
type Story = StoryObj<typeof meta>;

// Une image qui ne se charge pas émet un seul `error` (relais sans `emits` = deux appels).
export const LoadErrorEmitsOnce: Story = {
  args: {
    source: "/not-an-image.png",
    width: 120,
    height: 80,
    onError: fn()
  },
  play: async ({ args }) => {
    await waitFor(() => expect(args.onError).toHaveBeenCalled());
    await expect(args.onError).toHaveBeenCalledTimes(1);
  }
};
