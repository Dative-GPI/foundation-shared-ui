import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";

import FSStatusRichCard from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSStatusRichCard.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";

import { captureVueWarnings } from "../utils/vueWarnings";

import StatusRichCardFooter from "./examples/StatusRichCardFooter.vue";
import StatusRichCardFooterSource from "./examples/StatusRichCardFooter.vue?raw";
import StatusRichCardCorner from "./examples/StatusRichCardCorner.vue";
import StatusRichCardCornerSource from "./examples/StatusRichCardCorner.vue?raw";

const meta = {
  title: 'Shared/Components/StatusRichCard',
  component: FSStatusRichCard,
  tags: ['autodocs'],
  argTypes: {
  }
} satisfies Meta<typeof FSStatusRichCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label that should clamp after two lines',
      index: 1,
      showDefault: false
    },
    statusGroup: {
      label: '',
      value: '70',
      unit: '°C',
      icon: 'mdi-thermometer',
      color: '#E01515',
      sourceTimestamp: 1726547886000,
      enqueuedTimestamp: 1726547952000,
      processedTimestamp: 1726547958156,
    },
    titleClamp: 2,
    fillBackground: false
  },
  render: (args) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: `
      <FSStatusRichCard
        v-bind="args"
      />`
  })
}

export const Footer: Story = {
  render: () => h(StatusRichCardFooter),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardFooterSource } } }
}

export const Corner: Story = {
  render: () => h(StatusRichCardCorner),
  parameters: { controls: { disable: true }, docs: { source: { code: StatusRichCardCornerSource } } }
}

// Sans groupe de statut (le modèle seul), la carte s'affiche sans avertissement de Vue : `statusGroup` est optionnel.
let clickableWarnings: ReturnType<typeof captureVueWarnings>;
export const Clickable: Story = {
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
      index: 1,
      iconDefault: 'mdi-information-outline',
      colorDefault: '#00ff00',
      showDefault: true
    },
    titleClamp: 2,
    fillBackground: true,
    onClick: fn()
  },
  beforeEach: () => {
    clickableWarnings = captureVueWarnings();
    return clickableWarnings.restore;
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByText("Status label"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(clickableWarnings.messages()).toEqual([]);
  },
  render: (args) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: `
      <FSStatusRichCard
        v-bind="args"
      />`
  })
}

export const OtherClickable: Story = {
  args: {
    modelStatus: {
      id: '1',
      label: 'Status label',
      index: 1,
      iconDefault: 'mdi-information-outline',
      colorDefault: '#00ff00',
      showDefault: true
    },
    statusGroup: {
      label: 'Too cold',
      value: '',
      unit: '',
      icon: 'mdi-thermometer',
      color: '#0088BB',
      sourceTimestamp: 1726547886000,
      enqueuedTimestamp: 1726547952000,
      processedTimestamp: 1726547958156,
    },
    titleClamp: 2,
    fillBackground: true
  },
  render: (args) => ({
    components: { FSStatusRichCard, FSChip, FSIcon },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: `
      <FSStatusRichCard
        v-bind="args"
      />`
  })
}

// Sans statut de modèle (pas encore chargé, ou supprimé), la carte ne rend rien, sans avertissement de Vue.
let noModelStatusWarnings: ReturnType<typeof captureVueWarnings>;
export const WithoutModelStatus: Story = {
  args: {
    title: "Status label"
  },
  beforeEach: () => {
    noModelStatusWarnings = captureVueWarnings();
    return noModelStatusWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Status label")).toBeNull();
    await expect(noModelStatusWarnings.messages()).toEqual([]);
  }
};
