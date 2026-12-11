import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSTabs from "@dative-gpi/foundation-shared-components/components/FSTabs.vue";
import FSTab from "@dative-gpi/foundation-shared-components/components/FSTab.vue";

import TabsScrolls from "./examples/TabsScrolls.vue";
import TabsScrollsSource from "./examples/TabsScrolls.vue?raw";
import TabsVariations from "./examples/TabsVariations.vue";
import TabsVariationsSource from "./examples/TabsVariations.vue?raw";
import TabsErrors from "./examples/TabsErrors.vue";
import TabsErrorsSource from "./examples/TabsErrors.vue?raw";

const meta = {
  title: 'Shared/Components/Tabs',
  component: FSTabs,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    tab: 0
  },
  render: (args) => ({
    components: { FSTabs, FSTab },
    setup() {
      return { args };
    },
    template: `
      <FSTabs
        v-bind="args"
        v-model:tab="args.tab"
      >
        <FSTab
          label="Tab 1"
          :value="0"
        />
        <FSTab
          label="Tab 2"
          :value="1"
        />
        <FSTab
          label="Tab 3"
          :value="2"
        />
      </FSTabs>
    `
  })
};

export const Scrolls: Story = {
  render: () => h(TabsScrolls),
  parameters: { controls: { disable: true }, docs: { source: { code: TabsScrollsSource } } }
};

export const Variations: Story = {
  render: () => h(TabsVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TabsVariationsSource } } }
};

export const Errors: Story = {
  render: () => h(TabsErrors),
  parameters: { controls: { disable: true }, docs: { source: { code: TabsErrorsSource } } }
};