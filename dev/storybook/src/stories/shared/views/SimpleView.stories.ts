import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSSimpleView from "@dative-gpi/foundation-shared-components/components/views/FSSimpleView.vue";
import FSButtonEdit from "@dative-gpi/foundation-shared-components/components/buttons/FSButtonEdit.vue";
import FSButtonRemove from "@dative-gpi/foundation-shared-components/components/buttons/FSButtonRemove.vue";
import FSLoader from '@dative-gpi/foundation-shared-components/components/FSLoader.vue';
import FSCol from '@dative-gpi/foundation-shared-components/components/FSCol.vue';

import SimpleViewDefault from "./examples/SimpleViewDefault.vue";
import SimpleViewDefaultSource from "./examples/SimpleViewDefault.vue?raw";

const meta = {
  title: 'Shared/Components/views/SimpleView',
  component: FSSimpleView,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof FSSimpleView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => h(SimpleViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleViewDefaultSource } } }
}

export const Classic: Story = {
  args: {
    title: 'MIZAR CDC',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSSimpleView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    props: Object.keys(args),
    setup() { 
      return { args };
    },
    template: `
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `
  })
}