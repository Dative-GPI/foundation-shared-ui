import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import { VSnackbar } from 'vuetify/components';
import FSSnackbar from "@dative-gpi/foundation-shared-components/components/FSSnackbar.vue";

import SnackbarVariations from "./examples/SnackbarVariations.vue";
import SnackbarVariationsSource from "./examples/SnackbarVariations.vue?raw";
import SnackbarPositions from "./examples/SnackbarPositions.vue";
import SnackbarPositionsSource from "./examples/SnackbarPositions.vue?raw";
import SnackbarWithCustomActions from "./examples/SnackbarWithCustomActions.vue";
import SnackbarWithCustomActionsSource from "./examples/SnackbarWithCustomActions.vue?raw";
import SnackbarMultiLine from "./examples/SnackbarMultiLine.vue";
import SnackbarMultiLineSource from "./examples/SnackbarMultiLine.vue?raw";

const meta: Meta<typeof FSSnackbar> = {
  title: 'Shared/Components/Snackbar',
  component: FSSnackbar,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([VSnackbar], FSSnackbar),
    ...addComponentEmits(FSSnackbar),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSSnackbar },
    setup() {
      return { args };
    },
    template: `
      <FSSnackbar
        v-model="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    modelValue: true,
    text: "This is a snackbar message",
    icon: "mdi-information",
    closeButton: true,
  },
};

export const Variations: Story = {
  render: () => h(SnackbarVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarVariationsSource } } }
};

export const Positions: Story = {
  render: () => h(SnackbarPositions),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarPositionsSource } } }
};

export const WithCustomActions: Story = {
  render: () => h(SnackbarWithCustomActions),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarWithCustomActionsSource } } }
};

export const MultiLine: Story = {
  render: () => h(SnackbarMultiLine),
  parameters: { controls: { disable: true }, docs: { source: { code: SnackbarMultiLineSource } } }
};
