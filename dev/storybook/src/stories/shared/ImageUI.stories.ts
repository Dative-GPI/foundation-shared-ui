import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, waitFor } from "storybook/test";
import { h } from "vue";

import FSImageUI from "@dative-gpi/foundation-shared-components/components/FSImageUI.vue";

import ImageUIInVirtualList from "./examples/ImageUIInVirtualList.vue";
import ImageUIInVirtualListSource from "./examples/ImageUIInVirtualList.vue?raw";

const meta = {
  title: "Shared/Components/ImageUI",
  component: FSImageUI,
  tags: ["autodocs"]
} satisfies Meta<typeof FSImageUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    source: "/api/foundation/shared/v1/images/1/raw",
    width: 240,
    height: 160
  }
};

// Une image qui ne se charge pas émet un seul `error` (relais sans `emits` = deux appels).
export const LoadErrorEmitsOnce: Story = {
  args: {
    source: "/not-an-image.png",
    width: 120,
    height: 80,
    onError: fn()
  },
  play: async ({ args }) => {
    await waitFor(() => expect(args.onError).toHaveBeenCalled());
    await expect(args.onError).toHaveBeenCalledTimes(1);
  }
};

// Dans une liste virtuelle, une image s'affiche sans aucune transition, de son montage à son chargement : ni fondu, ni
// placeholder vide qui entre puis sort. Chaque ligne montée en payait une (classes posées puis retirées, et une mise en
// page forcée de toute la page à la sortie du placeholder).
export const InVirtualList: Story = {
  render: () => h(ImageUIInVirtualList),
  parameters: { controls: { disable: true }, docs: { source: { code: ImageUIInVirtualListSource } } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const transitionClasses = new Set<string>();
    const collect = (element: Element): void => {
      for (const name of element.classList) {
        if (/-(enter|leave)-(from|active|to)$/.test(name)) {
          transitionClasses.add(name);
        }
      }
    };
    const read = (records: MutationRecord[]): void => {
      for (const record of records) {
        if (record.target instanceof Element) {
          collect(record.target);
        }
        for (const node of record.addedNodes) {
          if (node instanceof Element) {
            collect(node);
            node.querySelectorAll("*").forEach(collect);
          }
        }
      }
    };
    const observer = new MutationObserver(read);
    observer.observe(canvasElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });

    await userEvent.click(canvas.getByRole("button", { name: "Show images" }));
    await waitFor(() => {
      const images = [...canvasElement.querySelectorAll("img")];
      expect(images.length).toBeGreaterThan(0);
      expect(images.every(image => image.complete && image.naturalWidth > 0)).toBe(true);
    });
    read(observer.takeRecords());
    observer.disconnect();

    await expect([...transitionClasses]).toEqual([]);
  }
};
