import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import { CardVariants } from '@dative-gpi/foundation-shared-components/models';
import { addComponentEmits } from '@/utils/properties';

import CardDefault from "./examples/CardDefault.vue";
import CardDefaultSource from "./examples/CardDefault.vue?raw";
import CardVariantsExample from "./examples/CardVariants.vue";
import CardVariantsSource from "./examples/CardVariants.vue?raw";
import CardClickables from "./examples/CardClickables.vue";
import CardClickablesSource from "./examples/CardClickables.vue?raw";

const meta = {
  title: 'Shared/Components/Card',
  component: FSCard,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: [CardVariants.Standard, CardVariants.Background, CardVariants.Gradient, CardVariants.Full],
      description: 'Mode of the agenda view',
    },
    clickable: {
      control: { type: 'boolean' }
    },
    ...addComponentEmits(FSCard)
  },
} satisfies Meta<typeof FSCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    padding: "16px",
    variant: CardVariants.Background
  },
  render: (args) => ({
    components: { FSCard, FSSpan },
    setup() {
      return { args };
    },
    template: `
      <FSCard
        v-bind="args"
      >
        <FSSpan>
          I am a card content
        </FSSpan>
      </FSCard>
    `
  })
};

export const Default: Story = {
  render: () => h(CardDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: CardDefaultSource } } }
};

export const Variants: Story = {
  render: () => h(CardVariantsExample),
  parameters: { controls: { disable: true }, docs: { source: { code: CardVariantsSource } } }
};

export const Clickables: Story = {
  render: () => h(CardClickables),
  parameters: { controls: { disable: true }, docs: { source: { code: CardClickablesSource } } }
};
