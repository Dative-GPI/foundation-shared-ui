import { ref } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect } from "storybook/test";

import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";

// Test de non-régression, hors catalogue (`!dev`) : les templates lisent les props par `props.x`, l'objet `props`
// renvoyé par setup(). C'est le proxy réactif de l'instance : quand le parent change une prop, l'enfant se re-rend.
const meta: Meta = {
  title: "Tests/PropsReactivity",
  tags: ["!dev", "!autodocs", "!manifest"]
};

export default meta;

type Story = StoryObj;

export const ChildRerendersWhenParentChangesAProp: Story = {
  render: () => ({
    components: { FSButton, FSTextField },
    setup() {
      const label = ref("Before");
      const disabled = ref(false);
      const change = () => {
        label.value = "After";
        disabled.value = true;
      };
      return { label, disabled, change };
    },
    template: `
      <FSButton label="Change" @click="change" />
      <FSButton :label="label" />
      <FSTextField label="Field" :disabled="disabled" />
    `
  }),
  play: async ({ canvas, userEvent }) => {
    expect(await canvas.findByText("Before")).toBeTruthy();
    expect(canvas.getByRole("textbox")).toBeEnabled();

    await userEvent.click(canvas.getByText("Change"));

    expect(await canvas.findByText("After")).toBeTruthy();
    expect(canvas.queryByText("Before")).toBeNull();
    expect(canvas.getByRole("textbox")).toBeDisabled();
  }
};
