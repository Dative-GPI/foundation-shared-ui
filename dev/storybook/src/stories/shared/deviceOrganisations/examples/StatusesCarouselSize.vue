<template>
  <!-- Des équipements qui n'ont pas autant de statuts : leurs carrousels ont tous la place dont le plus large a besoin. -->
  <FSCol
    gap="8px"
  >
    <FSRow
      v-for="device in devices"
      align="center-left"
      gap="16px"
      :wrap="false"
      :key="device.label"
    >
      <FSCol
        data-carousel
        style="flex: none"
        :width="carouselWidth"
      >
        <FSStatusesCarousel
          :modelStatuses="device.modelStatuses"
          :deviceStatuses="device.deviceStatuses"
          :statusesPerPage="statusesPerPage"
        />
      </FSCol>
      <FSText>
        {{ device.label }}
      </FSText>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { FSDeviceStatus, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";
import { useStatusesCarouselSize } from "@dative-gpi/foundation-shared-components/composables";

const STATUSES = [
  { id: "power", label: "Power", icon: "mdi-power-standby", color: "#33FF33" },
  { id: "door", label: "Door", icon: "mdi-door-closed", color: "#3366FF" },
  { id: "battery", label: "Battery", icon: "mdi-battery-high", color: "#33CC66" },
  { id: "light", label: "Light", icon: "mdi-lightbulb-on", color: "#FFCC33" }
];

// Les statuts sans `groupBy` de l'équipement, puis sa température dans chacune de ses zones.
const deviceOf = (label: string, singles: number, zones: number) => ({
  label,
  modelStatuses: [
    ...STATUSES.slice(0, singles).map((status, index): FSModelStatus => ({
      id: status.id, label: status.label, index, groupById: null, showDefault: true, iconDefault: status.icon, colorDefault: status.color
    })),
    { id: "temperature", label: "Temperature", index: singles, groupById: "zone", showDefault: false }
  ],
  deviceStatuses: zones === 0 ? [] : [{
    modelStatusId: "temperature",
    statusGroups: Array.from({ length: zones }, (_, index) => ({
      label: `Zone ${index + 1}`, groupByValue: `${index + 1}`, icon: "mdi-thermometer", color: "#FF9933"
    }))
  }] as FSDeviceStatus[]
});

export default defineComponent({
  name: "StatusesCarouselSize",
  setup() {
    const devices = ref([deviceOf("Valve", 2, 0), deviceOf("Pump", 4, 5), deviceOf("Oven", 1, 8)]);

    // Six statuts côte à côte au plus : les huit zones de « Oven » prennent deux pages.
    const { statusesPerPage, carouselWidth } = useStatusesCarouselSize(() => devices.value, 6);

    return {
      statusesPerPage,
      carouselWidth,
      devices
    };
  }
});
</script>
