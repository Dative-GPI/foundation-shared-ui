import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import FSFadeOut from "@dative-gpi/foundation-shared-components/components/FSFadeOut.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";

import FadeOutDefault from "./examples/FadeOutDefault.vue";
import FadeOutDefaultSource from "./examples/FadeOutDefault.vue?raw";
import FadeOutNestedFadeOut from "./examples/FadeOutNestedFadeOut.vue";
import FadeOutNestedFadeOutSource from "./examples/FadeOutNestedFadeOut.vue?raw";

const meta = {
  title: 'Shared/Components/Global/Containers/FadeOut',
  component: FSFadeOut,
  tags: ['autodocs'],
  argTypes: {}
} satisfies Meta<typeof FSFadeOut>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    height: "200px",
    width: "150px"
  },
  render: (args) => ({
    components: { FSFadeOut, FSText },
    setup() {
      return { args };
    },
    template: `
      <FSFadeOut
        v-bind="args"
      >
        <FSText
          v-for="index in 20"
          :key="index"
        >
          Item {{ index }}
        </FSText>
      </FSFadeOut>
    `
  })
};

export const Default: Story = {
  render: () => h(FadeOutDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: FadeOutDefaultSource } } }
};

export const NestedFadeOut: Story = {
  render: () => h(FadeOutNestedFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: FadeOutNestedFadeOutSource } } }
};
