import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { addComponentEmits, addSubcomponentsArgTypes } from '@/utils/properties';

import { EntityType } from '@dative-gpi/foundation-shared-domain/enums';

import FSBaseEntitiesList from '@dative-gpi/foundation-core-components/components/entities/FSBaseEntitiesList.vue';
import FSSelectEntitiesList from "@dative-gpi/foundation-core-components/components/entities/FSSelectEntitiesList.vue";

import SelectEntitiesListDeviceOrganisations from "./examples/SelectEntitiesListDeviceOrganisations.vue";
import SelectEntitiesListDeviceOrganisationsSource from "./examples/SelectEntitiesListDeviceOrganisations.vue?raw";
import SelectEntitiesListDialog from "./examples/SelectEntitiesListDialog.vue";
import SelectEntitiesListDialogSource from "./examples/SelectEntitiesListDialog.vue?raw";
import SelectEntitiesListDialogDashboards from "./examples/SelectEntitiesListDialogDashboards.vue";
import SelectEntitiesListDialogDashboardsSource from "./examples/SelectEntitiesListDialogDashboards.vue?raw";
import SelectEntitiesListDialogSubgroupings from "./examples/SelectEntitiesListDialogSubgroupings.vue";
import SelectEntitiesListDialogSubgroupingsSource from "./examples/SelectEntitiesListDialogSubgroupings.vue?raw";

const meta: Meta<typeof FSSelectEntitiesList> = {
  title: 'Core/Components/Lists/SelectEntitiesList',
  component: FSSelectEntitiesList,
  tags: ['autodocs'],
  argTypes: {
    ...addSubcomponentsArgTypes([FSBaseEntitiesList], FSSelectEntitiesList),
    ...addComponentEmits(FSSelectEntitiesList),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    entityType: EntityType.Device,
    modelValue: []
  }
};

export const DeviceOrganisations: Story = {
  render: () => h(SelectEntitiesListDeviceOrganisations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDeviceOrganisationsSource } } }
};

export const Groups: Story = {
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: `
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    modelValue: [],
    entityType: EntityType.Group,
  },
};

export const Dashboards: Story = {
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: `
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    modelValue: [],
    entityType: EntityType.Dashboard,
  },
};

export const DashboardsSingleSelect: Story = {
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: `
      <FSSelectEntitiesList
        v-model="args.modelValue"
        v-bind="args"
      />
    `,
  }),
  args: {
    modelValue: [],
    entityType: EntityType.Dashboard,
    singleSelect: true,
    showRemove: true,
  },
};

export const Dialog: Story = {
  render: () => h(SelectEntitiesListDialog),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDialogSource } } }
};

export const DialogDashboards: Story = {
  render: () => h(SelectEntitiesListDialogDashboards),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDialogDashboardsSource } } }
};

export const Groupings: Story = {
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: `
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    `,
  }),
  args: {
    entityType: EntityType.Grouping,
    modelValue: []
  },
};

export const Subgroupings: Story = {
  render: (args) => ({
    components: { FSSelectEntitiesList },
    setup() {
      return { args };
    },
    template: `
      <FSSelectEntitiesList
        :entityType="args.entityType"
        :showRemove="true"
        v-model="args.modelValue"
      />
    `,
  }),
  args: {
    entityType: EntityType.Subgrouping,
    modelValue: []
  },
};

export const DialogSubgroupings: Story = {
  render: () => h(SelectEntitiesListDialogSubgroupings),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectEntitiesListDialogSubgroupingsSource } } }
};
