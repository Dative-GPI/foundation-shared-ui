import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSCarousel from "@dative-gpi/foundation-shared-components/components/carousels/FSCarousel.vue";
import FSCarouselItem from "@dative-gpi/foundation-shared-components/components/carousels/FSCarouselItem.vue";

import CarouselVariations from "./examples/CarouselVariations.vue";
import CarouselVariationsSource from "./examples/CarouselVariations.vue?raw";

const meta = {
  title: 'Shared/Components/Carousel',
  component: FSCarousel,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSCarousel, FSCarouselItem },
    setup() {
      return { args };
    },
    template: `
      <FSCarousel
        v-bind="args"
      >
        <FSCarouselItem>
          First slide
        </FSCarouselItem>
        <FSCarouselItem>
          Second slide
        </FSCarouselItem>
      </FSCarousel>
    `
  })
};

export const Variations: Story = {
  render: () => h(CarouselVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CarouselVariationsSource } } }
}