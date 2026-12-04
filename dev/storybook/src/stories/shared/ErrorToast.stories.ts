import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSErrorToast from "@dative-gpi/foundation-shared-components/components/FSErrorToast.vue";

import ErrorToastVariations from "./examples/ErrorToastVariations.vue";
import ErrorToastVariationsSource from "./examples/ErrorToastVariations.vue?raw";

const meta = {
  title: 'Shared/Components/ErrorToast',
  component: FSErrorToast,
  tags: ['autodocs'],
} satisfies Meta<typeof FSErrorToast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    errorCode: "errors.missingorganisation"
  }
};

export const Variations: Story = {
  render: () => h(ErrorToastVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ErrorToastVariationsSource } } }
}