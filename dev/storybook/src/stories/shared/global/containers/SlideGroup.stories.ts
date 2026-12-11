import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import FSSlideGroup from "@dative-gpi/foundation-shared-components/components/FSSlideGroup.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";

import SlideGroupDefault from "./examples/SlideGroupDefault.vue";
import SlideGroupDefaultSource from "./examples/SlideGroupDefault.vue?raw";

const meta: Meta<typeof FSSlideGroup> = {
  title: 'Shared/Components/Global/Containers/SlideGroup',
  component: FSSlideGroup,
  tags: ['autodocs'],
  argTypes: {
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    width: "600px"
  },
  render: (args) => ({
    components: { FSSlideGroup, FSChip },
    setup() {
      return { args };
    },
    template: `
      <FSSlideGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 10"
          :key="index"
          :label="'Item ' + index"
        />
      </FSSlideGroup>
    `
  })
};

export const Default: Story = {
  render: () => h(SlideGroupDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SlideGroupDefaultSource } } }
};
