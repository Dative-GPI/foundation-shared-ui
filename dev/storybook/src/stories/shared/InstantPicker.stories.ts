import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn, waitFor } from "storybook/test";

import { findPlayButton, spyOnPlayback } from "../utils/playback";
import { ref } from 'vue';

import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSButton from '@dative-gpi/foundation-shared-components/components/FSButton.vue';
import FSInstantPicker from "@dative-gpi/foundation-shared-components/components/FSInstantPicker.vue";

import InstantPickerWithRefresh from "./examples/InstantPickerWithRefresh.vue";
import InstantPickerWithRefreshSource from "./examples/InstantPickerWithRefresh.vue?raw";

const meta = {
  title: 'Shared/Components/InstantPicker',
  component: FSInstantPicker,
  args: {
    startDate: 'now - 3d',
    endDate: 'now'
  },
  tags: ['autodocs'],
  argTypes: {
    'onUpdate:startDate': { action: 'update:startDate' },
    'onUpdate:endDate': { action: 'update:endDate' },
    'onUpdate:modelValue': { action: 'update:modelValue' },
  },
} satisfies Meta<typeof FSInstantPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelValue: 0
  },
  render: (args) => ({
    components: { FSCol, FSInstantPicker },
    setup() {
      return { args };
    },
    template: `
      <FSCol
        gap="20px"
      >
        <FSInstantPicker
          v-bind="args"
          v-model="args.modelValue"
          v-model:start-date="args.startDate"
          v-model:end-date="args.endDate"
        />
      </FSCol>
    `
  }),
};

export const WithRefresh: Story = {
  render: () => h(InstantPickerWithRefresh),
  parameters: { controls: { disable: true }, docs: { source: { code: InstantPickerWithRefreshSource } } }
};

// Le minuteur de lecture est arrêté quand le composant est démonté.
export const StopsPlayingWhenUnmounted: Story = {
  args: {
    startDate: "now - 3d",
    endDate: "now",
    modelValue: 0,
    "onUpdate:modelValue": fn()
  },
  render: (args) => ({
    components: { FSButton, FSCol, FSInstantPicker },
    setup() {
      const visible = ref(true);
      const value = ref(Date.now() - 3 * 24 * 3600 * 1000 + 3600 * 1000);
      const onUpdate = (next: number) => {
        value.value = next;
        args["onUpdate:modelValue"]!(next);
      };
      return { args, visible, value, onUpdate };
    },
    template: `
      <FSCol>
        <FSButton label="Hide" @click="visible = false" />
        <FSInstantPicker
          v-if="visible"
          :startDate="args.startDate"
          :endDate="args.endDate"
          :stepTime="3600000"
          :playingStepDuration="50"
          :modelValue="value"
          @update:modelValue="onUpdate"
        />
      </FSCol>`
  }),
  // Vue ignore un emit après démontage : la fuite ne se voit pas dans les events, seulement
  // dans le minuteur, qui continuerait de tourner. On vérifie donc qu'il est arrêté.
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const playback = spyOnPlayback();
    await userEvent.click(await findPlayButton(canvasElement));
    await waitFor(() => expect(args["onUpdate:modelValue"]).toHaveBeenCalled());

    await userEvent.click(canvas.getByRole("button", { name: "Hide" }));
    const { started, stopped } = playback.timers();
    await expect(started.length).toBeGreaterThan(0);
    await expect(stopped).toEqual(expect.arrayContaining(started));
    playback.restore();
  }
};
