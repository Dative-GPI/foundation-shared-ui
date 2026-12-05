import { h } from "vue";
import type { Meta, StoryObj } from '@storybook/vue3-vite';

import FSDeviceOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDeviceOrganisationTileUI.vue";

import DeviceOrganisationVariations from "./examples/DeviceOrganisationVariations.vue";
import DeviceOrganisationVariationsSource from "./examples/DeviceOrganisationVariations.vue?raw";
import DeviceOrganisationImageless from "./examples/DeviceOrganisationImageless.vue";
import DeviceOrganisationImagelessSource from "./examples/DeviceOrganisationImageless.vue?raw";

const meta = {
  title: 'Shared/Components/Tiles/DeviceOrganisation',
  component: FSDeviceOrganisationTileUI,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' }
  },
} satisfies Meta<typeof FSDeviceOrganisationTileUI>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Device",
    code: "DEV-001",
    modelStatuses: [],
    deviceStatuses: []
  }
};

const connectivities = [{
  id: "1",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  processedTimestamp: 1623345600000,
  status: 1,
  icon: "mdi-wifi",
  color: "#969696"
}, {
  id: "2",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  processedTimestamp: 1623345600000,
  status: 2,
  icon: "mdi-wifi",
  color: "#00FFFF"
}, {
  id: "3",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  processedTimestamp: 1623345600000,
  status: 3,
  icon: "mdi-wifi",
  color: "#FFFF00"
}, {
  id: "4",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  processedTimestamp: 1623345600000,
  status: 4,
  icon: "mdi-wifi",
  color: "#FF0000"
}, {
  id: "5",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  processedTimestamp: 1623345600000,
  status: 0,
  icon: null,
  color: null
}];

const alerts = [{
  id: "1",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  label: "Device too hot",
  status: 3,
  criticity: 3
}, {
  id: "2",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  label: "Device too cold",
  status: 6,
  criticity: 1
}, {
  id: "3",
  sourceTimestamp: 1623345600000,
  enqueuedTimestamp: 1623345600000,
  label: "Device too late",
  status: 5,
  criticity: 1
}];

const modelStatuses = [{
  id: "1",
  label: "State",
  index: 0,
  showDefault: true,
  iconDefault: "mdi-power-standby",
  colorDefault: "#E3E3E3"
}, {
  id: "2",
  label: "Folder",
  index: 1,
  showDefault: false
}, {
  id: "3",
  label: "Luminosity",
  index: 2,
  showDefault: true,
  iconDefault: "mdi-lightbulb-outline",
  colorDefault: "#E3E3E3"
}, {
  id: "4",
  label: "Lock",
  index: 3,
  showDefault: true,
  iconDefault: "mdi-lock-outline",
  colorDefault: "#E3E3E3"
}, {
  id: "5",
  label: "Print",
  index: 4,
  showDefault: true,
  iconDefault: "mdi-printer-outline",
  colorDefault: "#E3E3E3"
}, {
  id: "9",
  label: "Ray start",
  index: 5,
  showDefault: true,
  iconDefault: "mdi-ray-start",
  colorDefault: "#000000"
}, {
  id: "10",
  label: "Ray end",
  index: 6,
  showDefault: true,
  iconDefault: "mdi-ray-end",
  colorDefault: "#000000"
}, {
  id: "6",
  label: "Temperatures",
  index: 0,
  groupById: "1",
  groupByLabel: "Level",
  showDefault: false
}, {
  id: "7",
  label: "Energies",
  index: 1,
  groupById: "2",
  groupByLabel: "Level",
  showDefault: false
}, {
  id: "8",
  label: "Recipes",
  index: 2,
  groupById: "2",
  groupByLabel: "Level",
  showDefault: true,
  iconDefault: "mdi-chef-hat",
  colorDefault: "#E3E3E3"
}];

const deviceStatuses = [{
  modelStatusId: "1",
  statusGroups: [{
    label: "On",
    value: "true",
    icon: "mdi-power",
    color: "#009933",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "2",
  statusGroups: [{
    label: "Check",
    value: "true",
    icon: "mdi-folder-check-outline",
    color: "#003399",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "3",
  statusGroups: [{
    label: "Bright",
    value: "200",
    icon: "mdi-lightbulb-outline",
    color: "#996699",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "4",
  statusGroups: [{
    label: "Locked",
    value: "true",
    icon: "mdi-lock-outline",
    color: "#999933",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "5",
  statusGroups: [{
    label: "Printing",
    value: "1",
    icon: "mdi-printer-outline",
    color: "#338888",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "6",
  statusGroups: [{
    label: "",
    value: "200",
    groupByValue: "1",
    unit: "°C",
    icon: "mdi-thermometer",
    color: "#FF0000",
    sourceTimestamp: 1623345600000
  }, {
    label: "",
    value: "50",
    groupByValue: "2",
    unit: "°C",
    icon: "mdi-thermometer",
    color: "#0000FF",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "7",
  statusGroups: [{
    label: "",
    value: "100.005985757579",
    groupByValue: "1",
    unit: "kWh",
    icon: "mdi-flash",
    color: "#FF0000",
    sourceTimestamp: 1623345600000
  }, {
    label: "",
    value: "50.4841561816168",
    groupByValue: "2",
    unit: "kWh",
    icon: "mdi-flash",
    color: "#0000FF",
    sourceTimestamp: 1623345600000
  }]
}, {
  modelStatusId: "8",
  statusGroups: [{
    label: "",
    value: "Bread",
    icon: "mdi-chef-hat",
    color: "#0000FF",
    sourceTimestamp: 1623345600000
  }]
}];

export const Variations: Story = {
  render: () => h(DeviceOrganisationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DeviceOrganisationVariationsSource } } }
}

export const Imageless: Story = {
  render: () => h(DeviceOrganisationImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: DeviceOrganisationImagelessSource } } }
}