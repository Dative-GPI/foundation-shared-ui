import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSWidgetStandardOptions from "@dative-gpi/foundation-shared-components/components/FSWidgetStandardOptions.vue";

import WidgetStandardOptionsDefault from "./examples/WidgetStandardOptionsDefault.vue";
import WidgetStandardOptionsDefaultSource from "./examples/WidgetStandardOptionsDefault.vue?raw";
import WidgetStandardOptionsInteractive from "./examples/WidgetStandardOptionsInteractive.vue";
import WidgetStandardOptionsInteractiveSource from "./examples/WidgetStandardOptionsInteractive.vue?raw";

const meta = {
  title: 'Shared/Components/WidgetStandardOptions',
  component: FSWidgetStandardOptions,
  tags: ['autodocs'],
  argTypes: {
    widgetWidth: {
      control: 'number',
      description: 'Width of the widget',
    },
    widgetHeight: {
      control: 'number',
      description: 'Height of the widget',
    },
    hideBorders: {
      control: 'boolean',
      description: 'Whether to hide widget borders',
    },
    'onUpdate:widgetWidth': {
      action: 'widgetWidth changed',
    },
    'onUpdate:widgetHeight': {
      action: 'widgetHeight changed',
    },
    'onUpdate:hideBorders': {
      action: 'hideBorders changed',
    },
  },
  args: {
    widgetWidth: 300,
    widgetHeight: 200,
    hideBorders: false,
  },
} satisfies Meta<typeof FSWidgetStandardOptions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {}
};

export const Default: Story = {
  render: () => h(WidgetStandardOptionsDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: WidgetStandardOptionsDefaultSource } } }
};

export const Interactive: Story = {
  render: () => h(WidgetStandardOptionsInteractive),
  parameters: { controls: { disable: true }, docs: { source: { code: WidgetStandardOptionsInteractiveSource } } }
};