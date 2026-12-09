import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, fn } from "storybook/test";
import { addComponentEmits } from '@/utils/properties';

import { PropertyDataType, PropertyEntity } from '@dative-gpi/foundation-shared-domain/enums';

import FSMetaField from "@dative-gpi/foundation-core-components/components/customProperties/FSMetaField.vue";
import { CustomPropertyInfos } from '@dative-gpi/foundation-core-domain/models';

const meta: Meta<typeof FSMetaField> = {
  title: 'Core/Components/CustomProperties/MetaField',
  component: FSMetaField,
  tags: ['autodocs'],
  argTypes: {
    ...addComponentEmits(FSMetaField),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => ({
    components: { FSMetaField },
    setup() {
      return { args };
    },
    template: `
    <FSMetaField
      v-model="args.modelValue"
      v-bind="args"
    />`
  }),
  args: {
    modelValue: "value",
    customProperty: new CustomPropertyInfos({
      id: "1",
      code: "string",
      label: "String",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }),
    label: "Label",
  },
};

export const Boolean: Story = {
  render: (args) => ({
    components: { FSMetaField },
    setup() {
      return { args };
    },
    template: `
    <FSMetaField
      v-model="args.modelValue"
      v-bind="args"
    />`
  }),
  args: {
    modelValue: "true",
    customProperty: {
      id: "3",
      label: "Boolean",
      code: "boolean",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Boolean,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    },
    label: "Label",
  },
};


export const AllowedValues: Story = {
  render: (args) => ({
    components: { FSMetaField },
    setup() {
      return { args };
    },
    template: `
    <FSMetaField
      v-model="args.modelValue"
      v-bind="args"
    />`
  }),
  args: {
    modelValue: "third.choice",
    customProperty: {
      id: "1",
      code: "string",
      label: "String",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: true,
      allowedValues: { "Alpha": "", "Beta" : "", "third.choice": "Charly (tr)" }
    },
    label: "Label",
  },
};

export const Date: Story = {
  render: (args) => ({
    components: { FSMetaField },
    setup() {
      return { args };
    },
    template: `
    <FSMetaField
      v-model="args.modelValue"
      v-bind="args"
    />`
  }),
  args: {
    modelValue: "1744346065004",
    customProperty: {
      id: "1",
      allowedValues: {},
      categoryLabel: "Entretien",
      code: "lastMaintenance",
      defaultValue: "",
      colorMap: [],
      colorful: false,
      dataType: 3,
      entity: PropertyEntity.Device,
      history: false,
      historySize: 10,
      index: 5,
      label: "Dernière maintenance",
      readOnlyAdmin: false,
      readOnlyCore: true,
      useOnlyAllowedValues: false
    },
    label: "Label",
  },
};

// `0` est une valeur : le champ l'émet (il émettait `null`).
export const NumberZeroIsAValue: Story = {
  args: {
    modelValue: "3",
    customProperty: new CustomPropertyInfos({
      id: "10",
      code: "number",
      label: "Number",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Number,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }),
    label: "Number",
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(await canvas.findByDisplayValue("3"), "0", { initialSelectionStart: 0, initialSelectionEnd: 1 });
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith("0");
  }
};

// `false` est une valeur : décocher émet `"false"` (le champ émettait `null`).
export const BooleanFalseIsAValue: Story = {
  args: {
    modelValue: "true",
    customProperty: new CustomPropertyInfos({
      id: "11",
      code: "boolean",
      label: "Boolean",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Boolean,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }),
    label: "Boolean",
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(canvasElement.querySelector("input[type=checkbox]")!);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith("false");
  }
};
