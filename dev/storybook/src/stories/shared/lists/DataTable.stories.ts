import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import { VDataTable } from 'vuetify/components';
import FSDataTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSDataTableUI.vue";
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import DataTableRouterTest from "./examples/DataTableRouterTest.vue";
import DataTableRouterTestSource from "./examples/DataTableRouterTest.vue?raw";
import DataTableWithToolbarSlot from "./examples/DataTableWithToolbarSlot.vue";
import DataTableWithToolbarSlotSource from "./examples/DataTableWithToolbarSlot.vue?raw";
import DataTableWithAppendToolbarSlot from "./examples/DataTableWithAppendToolbarSlot.vue";
import DataTableWithAppendToolbarSlotSource from "./examples/DataTableWithAppendToolbarSlot.vue?raw";
import DataTableDragAndDrop from "./examples/DataTableDragAndDrop.vue";
import DataTableDragAndDropSource from "./examples/DataTableDragAndDrop.vue?raw";
import DataTableCarousel from "./examples/DataTableCarousel.vue";
import DataTableCarouselSource from "./examples/DataTableCarousel.vue?raw";

const headers1 = [{
  text: "Column 1 - sortable",
  value: "column1",
  index: 0,
  hidden: false,
  width: "100px",
  sortable: true,
  filterable: true
}, {
  text: "Column 2",
  value: "column2",
  index: 1,
  hidden: false,
  width: "80px"
}, {
  text: "Column 3",
  value: "column3",
  index: 2,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: true
}];

const items1 = Array.from(Array(80).keys()).map((i) => ({
  id: i.toString(),
  column1: `Row ${i % 3} - Column 1`,
  column2: `Row ${i + 1} - Column 2`,
  column3: { text: `Row ${i + 1} - Column 3`, value: i + 1 },
  column4: i < 9 ? 1704067200000 : i < 13 ? 1704153600000 : i < 27 ? 1704240000000 : i < 36 ? 1704326400000 : i < 45 ? 1704412800000 : i < 54 ? 1704499200000 : i < 63 ? 1704585600000 : 1704672000000
}));

const items2 = Array.from(Array(25).keys()).map(i => ({
  id: i.toString(),
  column1: `${i}`,
  column2: `${i}${String.fromCharCode(65 + i)}`,
  column3: `${String.fromCharCode(65 + i)}`,
  column4: (i % 5 !== 0) ? `${i}${String.fromCharCode(65 + i)}` : null
}));

const headers2 = [{
  text: "Column 1 - sortable",
  value: "column1",
  index: 0,
  hidden: false,
  width: "100px",
  sortable: true,
  filterable: false
}, {
  text: "Column 2",
  value: "column2",
  index: 1,
  hidden: false,
  width: "80px",
  sortable: true,
  filterable: false
}, {
  text: "Column 3",
  value: "column3",
  index: 2,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}, {
  text: "Column 4",
  value: "column4",
  index: 3,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}];

const value1: string[] = [];
const groupBy = {
  key: "column4",
  order: "asc" as const
};

const meta = {
  title: 'Shared/Components/Lists/DataTable',
  component: FSDataTableUI,
  args: {
    headers: headers1,
    items: items1
  },
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([VDataTable], FSDataTableUI),
    ...addComponentEmits(FSDataTableUI)
  },
} satisfies Meta<typeof FSDataTableUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    modelValue: value1
  }
};

export const GroupBy: Story = {
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: true,
    showSearch: false,
    disableIterator: true,
    groupBy: groupBy,
    sneakyHeaders: ['column1']
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: `
      <FSDataTableUI
        :selectable="args.selectable"
        :showSearch="args.showSearch"
        :disableIterator="args.disableIterator"
        :items="args.items"
        :groupBy="args.groupBy"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
      />`
  })
};

export const SortDraggable: Story = {
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: true,
    sneakyHeaders: ['column1'],
    disableIterator: true,
    sortDraggable: true
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: `
      <FSDataTableUI
        :selectable="args.selectable"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        :disableIterator="args.disableIterator"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :sortDraggable="args.sortDraggable"
        :gap="args.gap"
      />`
  })
};

export const IncludeDraggable: Story = {
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: false,
    showSearch: false,
    sneakyHeaders: ['column1'],
    includeDraggable: true
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: `
      <FSDataTableUI
        :selectable="args.selectable"
        :showSearch="args.showSearch"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :includeDraggable="args.includeDraggable"
      />`
  })
};

export const SelectableIncludeSortDraggable: Story = {
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: true,
    sneakyHeaders: ['column1'],
    includeDraggable: true,
    sortDraggable: true
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: `
      <FSDataTableUI
        :selectable="args.selectable"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :includeDraggable="args.includeDraggable"
        :sortDraggable="args.sortDraggable"
      />`
  })
};

export const RouterTest: Story = {
  render: () => h(DataTableRouterTest),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableRouterTestSource } } }
};

export const WithToolbarSlot: Story = {
  render: () => h(DataTableWithToolbarSlot),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableWithToolbarSlotSource } } }
};

export const WithAppendToolbarSlot: Story = {
  render: () => h(DataTableWithAppendToolbarSlot),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableWithAppendToolbarSlotSource } } }
};

export const DragAndDrop: Story = {
  render: () => h(DataTableDragAndDrop),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableDragAndDropSource } } }
};

export const Carousel: Story = {
  render: () => h(DataTableCarousel),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableCarouselSource } } }
};