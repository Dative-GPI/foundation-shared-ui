import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSBreadcrumbs from "@dative-gpi/foundation-shared-components/components/FSBreadcrumbs.vue";

import BreadcrumbsStandard from "./examples/BreadcrumbsStandard.vue";
import BreadcrumbsStandardSource from "./examples/BreadcrumbsStandard.vue?raw";

const meta = {
  title: 'Shared/Components/Breadcrumbs',
  component: FSBreadcrumbs,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSBreadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { title: "First", disabled: false, to: "/first" },
      { title: "Second", disabled: false, to: "/second" },
      { title: "Last", disabled: true }
    ]
  }
};

export const Standard: Story = {
  render: () => h(BreadcrumbsStandard),
  parameters: { controls: { disable: true }, docs: { source: { code: BreadcrumbsStandardSource } } }
};