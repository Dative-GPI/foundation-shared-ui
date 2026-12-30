import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, waitFor } from "storybook/test";

import { DATACATEGORIES } from "@/mocks";
import { requestedUrls } from "@/plugins/axiosmock";

import FSBaseDataCategoriesList from "@dative-gpi/foundation-core-components/components/lists/dataCategories/FSBaseDataCategoriesList.vue";
import FSDataTable from "@dative-gpi/foundation-core-components/components/lists/FSDataTable.vue";
import { addComponentEmits, addSubcomponentsArgTypes } from "@/utils/properties";
import FSDataTableUI from "@dative-gpi/foundation-shared-components/components/lists/FSDataTableUI.vue";

const meta: Meta<typeof FSBaseDataCategoriesList> = {
  title: "Core/Components/Lists/Base Lists/BaseDataCategoriesList",
  component: FSBaseDataCategoriesList,
  tags: ["autodocs"],
  argTypes: {
    ...addSubcomponentsArgTypes([FSDataTable, FSDataTableUI], FSBaseDataCategoriesList),
    ...addComponentEmits(FSBaseDataCategoriesList),
    tableCode: {
      control: "select",
      options: ["dataCategories1"],
    }
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const render: Story["render"] = (args) => ({
  components: { FSBaseDataCategoriesList },
  setup() {
    return { args };
  },
  template: `
    <FSBaseDataCategoriesList
      v-model="args.modelValue"
      v-bind="args"
    />
  `,
});

export const Default: Story = {
  render,
  args: {
    tableCode: "dataCategories1",
  },
};

// Les filtres du parent vont au serveur, même quand la recherche et « Correlated only » sont vides. Ce que tape
// l'utilisateur gagne sur la recherche du parent.
export const ParentFilters: Story = {
  render,
  args: {
    tableCode: "dataCategories1",
    dataCategoryFilters: { search: "temperatures", correlated: true }
  },
  play: async ({ canvas, userEvent }) => {
    const lastRequest = () => requestedUrls(/\/data-categories(\?|$)/).at(-1);
    await canvas.findByText(DATACATEGORIES[1].label);
    await expect(lastRequest()).toMatch(/[?&]search=temperatures(&|$)/);
    await expect(lastRequest()).toMatch(/[?&]correlated=true(&|$)/);

    await userEvent.type(canvas.getByRole("textbox"), "energy");
    await waitFor(() => expect(lastRequest()).toMatch(/[?&]search=energy(&|$)/));
    await expect(lastRequest()).toMatch(/[?&]correlated=true(&|$)/);
  }
};
