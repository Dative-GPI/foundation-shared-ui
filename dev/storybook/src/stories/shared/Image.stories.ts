import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSImage from "@dative-gpi/foundation-shared-components/components/FSImage.vue";

import ImageSource from "./examples/ImageSource.vue";
import ImageSourceSource from "./examples/ImageSource.vue?raw";
import ImageImageId from "./examples/ImageImageId.vue";
import ImageImageIdSource from "./examples/ImageImageId.vue?raw";
import ImageImageB64 from "./examples/ImageImageB64.vue";
import ImageImageB64Source from "./examples/ImageImageB64.vue?raw";

const meta = {
  title: 'Shared/Components/Image',
  component: FSImage,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof FSImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    source: "https://products.dative-gpi.io/api/foundation/shared/v1/images/8da71ca6-3e31-47b2-93e6-a7a026ea062a/raw",
    cover: false,
    aspectRatio: 1,
    height: 80
  }
};

export const Source: Story = {
  render: () => h(ImageSource),
  parameters: { controls: { disable: true }, docs: { source: { code: ImageSourceSource } } }
}

export const ImageId: Story = {
  render: () => h(ImageImageId),
  parameters: { controls: { disable: true }, docs: { source: { code: ImageImageIdSource } } }
}

export const ImageB64: Story = {
  render: () => h(ImageImageB64),
  parameters: { controls: { disable: true }, docs: { source: { code: ImageImageB64Source } } }
}