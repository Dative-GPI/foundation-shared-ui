import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import FSDialogContent from "@dative-gpi/foundation-shared-components/components/FSDialogContent.vue";
import FSDialog from "@dative-gpi/foundation-shared-components/components/FSDialog.vue";


import DialogSubmit from "./examples/DialogSubmit.vue";
import DialogSubmitSource from "./examples/DialogSubmit.vue?raw";
import DialogForm from "./examples/DialogForm.vue";
import DialogFormSource from "./examples/DialogForm.vue?raw";
import DialogFormWithValidation from "./examples/DialogFormWithValidation.vue";
import DialogFormWithValidationSource from "./examples/DialogFormWithValidation.vue?raw";
import DialogFormNoButtons from "./examples/DialogFormNoButtons.vue";
import DialogFormNoButtonsSource from "./examples/DialogFormNoButtons.vue?raw";
import DialogMultipleForm from "./examples/DialogMultipleForm.vue";
import DialogMultipleFormSource from "./examples/DialogMultipleForm.vue?raw";
import DialogRemove from "./examples/DialogRemove.vue";
import DialogRemoveSource from "./examples/DialogRemove.vue?raw";
import DialogFullScreen from "./examples/DialogFullScreen.vue";
import DialogFullScreenSource from "./examples/DialogFullScreen.vue?raw";
import DialogTabsForm from "./examples/DialogTabsForm.vue";
import DialogTabsFormSource from "./examples/DialogTabsForm.vue?raw";
import DialogFormRef from "./examples/DialogFormRef.vue";
import DialogFormRefSource from "./examples/DialogFormRef.vue?raw";

const meta: Meta<typeof FSDialog> = {
  title: 'Shared/Components/Dialog',
  component: FSDialog,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSDialogContent], FSDialog),
    ...addComponentEmits(FSDialog),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSDialog },
    setup() {
      return { args };
    },
    template: `
      <FSDialog
        v-model="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    modelValue: true,
    title: "Basic dialog",
    width: "500px",
  },
};

export const Submit: Story = {
  render: () => h(DialogSubmit),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogSubmitSource } } }
};

export const Form: Story = {
  render: () => h(DialogForm),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormSource } } }
};

export const FormWithValidation: Story = {
  render: () => h(DialogFormWithValidation),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormWithValidationSource } } }
};

export const FormNoButtons: Story = {
  render: () => h(DialogFormNoButtons),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormNoButtonsSource } } }
};

export const FormRef: Story = {
  render: () => h(DialogFormRef),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormRefSource } } }
};

export const MultipleForm: Story = {
  render: () => h(DialogMultipleForm),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogMultipleFormSource } } }
};

export const Remove: Story = {
  render: () => h(DialogRemove),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogRemoveSource } } }
};

export const FullScreen: Story = {
  render: () => h(DialogFullScreen),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFullScreenSource } } }
};

export const TabsForm: Story = {
  render: () => h(DialogTabsForm),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogTabsFormSource } } }
};