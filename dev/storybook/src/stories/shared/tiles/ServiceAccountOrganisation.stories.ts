import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSServiceAccountOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSServiceAccountOrganisationTileUI.vue";

import ServiceAccountOrganisationVariations from "./examples/ServiceAccountOrganisationVariations.vue";
import ServiceAccountOrganisationVariationsSource from "./examples/ServiceAccountOrganisationVariations.vue?raw";
import ServiceAccountOrganisationImageless from "./examples/ServiceAccountOrganisationImageless.vue";
import ServiceAccountOrganisationImagelessSource from "./examples/ServiceAccountOrganisationImageless.vue?raw";

const meta = {
  title: 'Shared/Components/Tiles/ServiceAccountOrganisation',
  component: FSServiceAccountOrganisationTileUI,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSServiceAccountOrganisationTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Service account",
    roleIcon: "mdi-shield-account",
    roleLabel: "Administrator"
  }
};

export const Variations: Story = {
  render: () => h(ServiceAccountOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ServiceAccountOrganisationVariationsSource } } }
}

export const Imageless: Story = {
  render: () => h(ServiceAccountOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: ServiceAccountOrganisationImagelessSource } } }
}