import type { Component } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, waitFor } from "storybook/test";

import FSBaseDataCategoriesList from "@dative-gpi/foundation-core-components/components/lists/dataCategories/FSBaseDataCategoriesList.vue";
import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSButtonFile from "@dative-gpi/foundation-shared-components/components/buttons/FSButtonFile.vue";
import FSButtonFileIcon from "@dative-gpi/foundation-shared-components/components/buttons/FSButtonFileIcon.vue";
import FSButtonFileLabel from "@dative-gpi/foundation-shared-components/components/buttons/FSButtonFileLabel.vue";
import FSButtonFileMini from "@dative-gpi/foundation-shared-components/components/buttons/FSButtonFileMini.vue";
import FSCheckbox from "@dative-gpi/foundation-shared-components/components/FSCheckbox.vue";
import FSEditImageUI from "@dative-gpi/foundation-shared-components/components/FSEditImageUI.vue";
import FSGradientField from "@dative-gpi/foundation-shared-components/components/fields/FSGradientField.vue";
import FSIconField from "@dative-gpi/foundation-shared-components/components/fields/FSIconField.vue";
import FSMapAddressField from "@dative-gpi/foundation-shared-components/components/fields/FSMapAddressField.vue";
import FSRadio from "@dative-gpi/foundation-shared-components/components/FSRadio.vue";
import FSRangeSlider from "@dative-gpi/foundation-shared-components/components/FSRangeSlider.vue";
import FSSelectField from "@dative-gpi/foundation-shared-components/components/fields/FSSelectField.vue";
import FSSlider from "@dative-gpi/foundation-shared-components/components/FSSlider.vue";
import FSSwitch from "@dative-gpi/foundation-shared-components/components/FSSwitch.vue";
import FSTagField from "@dative-gpi/foundation-shared-components/components/fields/FSTagField.vue";
import FSTextArea from "@dative-gpi/foundation-shared-components/components/fields/FSTextArea.vue";
import FSTextField from "@dative-gpi/foundation-shared-components/components/fields/FSTextField.vue";
import FSTimeField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeField.vue";
import FSTimeStepField from "@dative-gpi/foundation-shared-components/components/fields/FSTimeStepField.vue";
import FSTreeViewField from "@dative-gpi/foundation-shared-components/components/fields/FSTreeViewField.vue";

import { TimeUnit } from "@dative-gpi/foundation-shared-domain/enums";

// Tests de non-régression, hors catalogue (`!dev`) : un attribut non déclaré (classe, écouteur natif)
// passé à ces composants arrive une seule fois, sur l'élément qui le relaie par `v-bind="$attrs"`.
// Sans `inheritAttrs: false`, il arrive aussi sur la racine : classe en double, écouteur appelé deux fois.
const PROBE = "attrs-probe";

const meta: Meta = {
  title: "Tests/AttrsFallthrough",
  tags: ["!dev", "!autodocs", "!manifest"]
};

export default meta;

type Story = StoryObj;

const classOnce = (component: Component, props: Record<string, unknown> = {}): Story => ({
  render: () => ({
    components: { Probed: component },
    setup() {
      return { props, PROBE };
    },
    template: "<Probed v-bind=\"props\" :class=\"PROBE\" />"
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector(`.${PROBE}`)).toBeTruthy());
    expect(canvasElement.querySelectorAll(`.${PROBE}`)).toHaveLength(1);
  }
});

const keydownOnce = (component: Component): Story => ({
  args: {
    onKeydown: fn()
  },
  render: (args) => ({
    components: { Probed: component },
    setup() {
      return { args };
    },
    template: "<Probed :modelValue=\"null\" @keydown=\"args.onKeydown\" />"
  }),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(await canvas.findByRole("textbox"), "a");
    expect(args.onKeydown).toHaveBeenCalledTimes(1);
  }
});

export const DataCategoriesListClass = classOnce(FSBaseDataCategoriesList, { dataCategoryFilters: {} });
export const ButtonClass = classOnce(FSButton, { label: "Button" });
export const ButtonLinkClass = classOnce(FSButton, { label: "Link", href: "https://example.com" });
export const ButtonIconClass = classOnce(FSButton, { icon: "mdi-plus", variant: "icon" });
export const ButtonFileClass = classOnce(FSButtonFile);
export const ButtonFileIconClass = classOnce(FSButtonFileIcon);
export const ButtonFileLabelClass = classOnce(FSButtonFileLabel);
export const ButtonFileMiniClass = classOnce(FSButtonFileMini);
export const CheckboxClass = classOnce(FSCheckbox, { label: "Checkbox" });
export const EditImageUIClass = classOnce(FSEditImageUI);
export const GradientFieldClass = classOnce(FSGradientField, { modelValue: ["#ff0000", "#0000ff"] });
export const IconFieldClass = classOnce(FSIconField);
export const MapAddressFieldClass = classOnce(FSMapAddressField, { label: "Address", icon: "mdi-map-marker" });
export const RadioClass = classOnce(FSRadio, { modelValue: true, label: "Radio" });
export const RangeSliderClass = classOnce(FSRangeSlider, { modelValue: [2, 6] });
export const SelectFieldClass = classOnce(FSSelectField, { items: [{ id: "1", label: "One" }] });
export const SliderClass = classOnce(FSSlider, { modelValue: 5 });
export const SwitchClass = classOnce(FSSwitch, { label: "Switch" });
export const TagFieldClass = classOnce(FSTagField);
export const TextAreaClass = classOnce(FSTextArea);
export const TextFieldClass = classOnce(FSTextField);
export const TimeFieldClass = classOnce(FSTimeField);
export const TimeStepFieldClass = classOnce(FSTimeStepField, { modelValue: { value: 1, unit: TimeUnit.Hour } });
export const TreeViewFieldClass = classOnce(FSTreeViewField, { items: [{ id: "1", label: "One", parentId: null }] });

export const TextFieldKeydown = keydownOnce(FSTextField);
export const TextAreaKeydown = keydownOnce(FSTextArea);
