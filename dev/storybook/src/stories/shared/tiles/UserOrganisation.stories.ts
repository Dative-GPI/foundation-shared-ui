import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSUserOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSUserOrganisationTileUI.vue";

import UserOrganisationVariations from "./examples/UserOrganisationVariations.vue";
import UserOrganisationVariationsSource from "./examples/UserOrganisationVariations.vue?raw";
import UserOrganisationImageless from "./examples/UserOrganisationImageless.vue";
import UserOrganisationImagelessSource from "./examples/UserOrganisationImageless.vue?raw";

const meta = {
  title: 'Shared/Components/Tiles/UserOrganisation',
  component: FSUserOrganisationTileUI,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSUserOrganisationTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "Jane Doe",
    roleIcon: "mdi-shield-account",
    roleLabel: "Administrator"
  }
};

export const Variations: Story = {
  render: () => h(UserOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: UserOrganisationVariationsSource } } }
}

export const Imageless: Story = {
  render: () => h(UserOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: UserOrganisationImagelessSource } } }
}