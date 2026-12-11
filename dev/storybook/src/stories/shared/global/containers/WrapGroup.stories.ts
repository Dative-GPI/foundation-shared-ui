import type { Meta, StoryObj } from '@storybook/vue3-vite';
import FSWrapGroup from "@dative-gpi/foundation-shared-components/components/FSWrapGroup.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";

const meta: Meta<typeof FSWrapGroup> = {
  title: 'Shared/Components/Global/Containers/WrapGroup',
  component: FSWrapGroup,
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'text' },
    height: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    width: "600px",
    height: "fit-content"
  },
  render: (args) => ({
    components: { FSWrapGroup, FSChip },
    setup() {
      return { args };
    },
    template: `
      <FSWrapGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 25"
          :key="index"
          :label="'Item ' + index"
        />
      </FSWrapGroup>
    `
  })
};
