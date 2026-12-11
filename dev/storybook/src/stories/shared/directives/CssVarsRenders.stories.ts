import { defineComponent, h, ref, withDirectives } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn } from "storybook/test";

import { vCssVars } from "@dative-gpi/foundation-shared-components/directives";

// Tests hors catalogue de `v-css-vars` : les variables suivent leurs valeurs réactives sans re-rendre le composant
// qui les déclare, et survivent à ses autres rendus.
const meta = {
  title: "Tests/Directives/CssVars",
  tags: ["!dev", "!autodocs", "!manifest"]
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

// `onRender` est appelé à chaque rendu du composant qui porte la directive.
const Moved = defineComponent({
  props: {
    onRender: {
      type: Function,
      required: true
    }
  },
  setup(props) {
    const position = ref(0);
    const label = ref("Box");
    return () => {
      props.onRender();
      return h("div", [
        h("button", { onClick: () => position.value += 10 }, "Move"),
        h("button", { onClick: () => label.value = "Renamed box" }, "Rename"),
        withDirectives(h("div", { "data-testid": "moved-box", style: "width: 64px" }, label.value), [
          [vCssVars, () => ({ "--position": `${position.value}px`, "--hidden": position.value > 0 ? null : "1" })]
        ])
      ]);
    };
  }
});

export const NoRender: Story = {
  args: { onRender: fn() },
  render: (args) => h(Moved, { onRender: args.onRender }),
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByTestId("moved-box");
    await expect(box.style.getPropertyValue("--position")).toBe("0px");
    await expect(box.style.getPropertyValue("--hidden")).toBe("1");
    await expect(args.onRender).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByRole("button", { name: "Move" }));
    await userEvent.click(canvas.getByRole("button", { name: "Move" }));
    await userEvent.click(canvas.getByRole("button", { name: "Move" }));
    await expect(box.style.getPropertyValue("--position")).toBe("30px");
    // `null` retire la variable.
    await expect(box.style.getPropertyValue("--hidden")).toBe("");
    await expect(args.onRender).toHaveBeenCalledTimes(1);

    // Un autre rendu, qui réécrit le style en chaîne, garde les variables.
    await userEvent.click(canvas.getByRole("button", { name: "Rename" }));
    await expect(canvas.getByText("Renamed box")).toBeVisible();
    await expect(args.onRender).toHaveBeenCalledTimes(2);
    await expect(box.style.getPropertyValue("--position")).toBe("30px");
  }
};
