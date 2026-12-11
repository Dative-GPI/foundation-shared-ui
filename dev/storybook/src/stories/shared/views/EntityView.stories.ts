import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { addSubcomponentsArgTypes } from '@/utils/properties';

import FSBaseView from '@dative-gpi/foundation-shared-components/components/views/FSBaseView.vue';
import FSEntityView from "@dative-gpi/foundation-shared-components/components/views/FSEntityView.vue";
import FSBaseMobileView from '@dative-gpi/foundation-shared-components/components/views/mobile/FSBaseMobileView.vue';
import FSBaseDesktopView from '@dative-gpi/foundation-shared-components/components/views/desktop/FSBaseDesktopView.vue';
import FSBaseEntityMobileView from '@dative-gpi/foundation-shared-components/components/views/mobile/FSBaseEntityMobileView.vue';
import FSBaseEntityDesktopView from '@dative-gpi/foundation-shared-components/components/views/desktop/FSBaseEntityDesktopView.vue';

import EntityViewDefault from "./examples/EntityViewDefault.vue";
import EntityViewDefaultSource from "./examples/EntityViewDefault.vue?raw";
import EntityViewVariation0 from "./examples/EntityViewVariation0.vue";
import EntityViewVariation0Source from "./examples/EntityViewVariation0.vue?raw";
import EntityViewVariation1 from "./examples/EntityViewVariation1.vue";
import EntityViewVariation1Source from "./examples/EntityViewVariation1.vue?raw";
import EntityViewVariation2 from "./examples/EntityViewVariation2.vue";
import EntityViewVariation2Source from "./examples/EntityViewVariation2.vue?raw";
import EntityViewExtensionMock from "./examples/EntityViewExtensionMock.vue";
import EntityViewExtensionMockSource from "./examples/EntityViewExtensionMock.vue?raw";

const meta = {
  title: 'Shared/Components/views/EntityView',
  component: FSEntityView,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSBaseView, FSBaseMobileView, FSBaseDesktopView, FSBaseEntityDesktopView, FSBaseEntityMobileView], FSEntityView)
  },
} satisfies Meta<typeof FSEntityView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    title: "MIZAR CDC",
    subtitle: "93000000000000128751"
  }
};

export const Default: Story = {
  render: () => h(EntityViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewDefaultSource } } }
}

export const Variation0: Story = {
  render: () => h(EntityViewVariation0),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation0Source } } }
}

export const Variation1: Story = {
  render: () => h(EntityViewVariation1),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation1Source } } }
}

export const Variation2: Story = {
  render: () => h(EntityViewVariation2),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewVariation2Source } } }
}
export const ExtensionMock: Story = {
  render: () => h(EntityViewExtensionMock),
  parameters: { controls: { disable: true }, docs: { source: { code: EntityViewExtensionMockSource } } }
}