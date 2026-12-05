import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import { CardVariants } from '@dative-gpi/foundation-shared-components/models';
import { addComponentEmits } from '@/utils/properties';

import { captureVueWarnings } from "../utils/vueWarnings";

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

// Deux écouteurs de clic sur la même carte (un `@click` et un `onClick` venu d'un `v-bind`, comme les
// `activatorProps` d'un menu Vuetify) : Vue les fusionne en tableau. Les deux sont appelés, sans
// avertissement de Vue sur la prop `onClick`.
let listenersWarnings: ReturnType<typeof captureVueWarnings>;
export const TwoClickListeners: Story = {
  args: {
    onFirst: fn(),
    onSecond: fn()
  } as Record<string, unknown>,
  render: (args) => ({
    components: { FSCard, FSSpan },
    setup() {
      return { args };
    },
    template: `
      <FSCard
        padding="16px"
        v-bind="{ onClick: args.onFirst }"
        @click="args.onSecond"
      >
        <FSSpan>
          Click me
        </FSSpan>
      </FSCard>
    `
  }),
  beforeEach: () => {
    listenersWarnings = captureVueWarnings();
    return listenersWarnings.restore;
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByText("Click me"));
    await expect(args.onFirst).toHaveBeenCalledTimes(1);
    await expect(args.onSecond).toHaveBeenCalledTimes(1);
    await expect(listenersWarnings.messages()).toEqual([]);
  }
};
