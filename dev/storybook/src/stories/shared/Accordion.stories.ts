import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSAccordion from "@dative-gpi/foundation-shared-components/components/FSAccordion.vue";
import FSAccordionPanel from "@dative-gpi/foundation-shared-components/components/FSAccordionPanel.vue";
import { addSubcomponentsArgTypes } from '@/utils/properties';
import { VExpansionPanels } from 'vuetify/components';

import AccordionSlotPanelOne from "./examples/AccordionSlotPanelOne.vue";
import AccordionSlotPanelOneSource from "./examples/AccordionSlotPanelOne.vue?raw";
import AccordionSlotPanelTwo from "./examples/AccordionSlotPanelTwo.vue";
import AccordionSlotPanelTwoSource from "./examples/AccordionSlotPanelTwo.vue?raw";
import AccordionPropPanelOne from "./examples/AccordionPropPanelOne.vue";
import AccordionPropPanelOneSource from "./examples/AccordionPropPanelOne.vue?raw";
import AccordionPropPanelTwo from "./examples/AccordionPropPanelTwo.vue";
import AccordionPropPanelTwoSource from "./examples/AccordionPropPanelTwo.vue?raw";

const meta: Meta<typeof FSAccordion> = {
  title: 'Shared/Components/Accordion',
  component: FSAccordion,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([VExpansionPanels], FSAccordion),
  },
} satisfies Meta<typeof FSAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSAccordion, FSAccordionPanel },
    setup() {
      return { args };
    },
    template: `
      <FSAccordion
        v-bind="args"
      >
        <FSAccordionPanel
          title="First panel"
          content="Hello there"
        />
        <FSAccordionPanel
          title="Second panel"
          content="General Kenobi"
        />
      </FSAccordion>
    `
  })
};

export const SlotPanelOne: Story = {
  render: () => h(AccordionSlotPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelOneSource } } }
};

export const SlotPanelTwo: Story = {
  render: () => h(AccordionSlotPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelTwoSource } } }
};

export const PropPanelOne: Story = {
  render: () => h(AccordionPropPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelOneSource } } }
};

export const PropPanelTwo: Story = {
  render: () => h(AccordionPropPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelTwoSource } } }
};
