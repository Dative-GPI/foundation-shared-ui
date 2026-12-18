<template>
  <FSEntityView
    :title="$tr('ui.examples.device-title', 'Pump station 12')"
    :description="$tr('ui.examples.device-description', 'Pump of the north basin')"
    subtitle="980012"
    imageId="1"
  >
    <template
      #toolbar
    >
      <FSButtonEdit />
      <FSButtonRemove />
    </template>
    <FSCol
      height="fill"
      gap="16px"
    >
      <FSCard
        width="100%"
        height="80px"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.device-status", "Device status") }}
        </FSText>
      </FSCard>
      <FSTabs
        v-model:tab="tab"
      >
        <FSTab
          :label="$tr('ui.device.statistics', 'Statistics')"
          :value="0"
        />
        <FSTab
          :label="$tr('ui.device.data-alerts', 'Data alerts')"
          :value="1"
        />
        <FSTab
          :label="$tr('ui.device.connectivity-alerts', 'Connectivity alerts')"
          :value="2"
        />
        <FSTab
          :label="$tr('ui.common.informations', 'Informations')"
          :value="3"
        />
      </FSTabs>
      <FSWindow
        width="100%"
        :modelValue="tab"
      >
        <FSCol
          :value="0"
        >
          <FSCard
            width="100%"
            height="400px"
            variant="full"
            :color="ColorEnum.Light"
          >
            <FSText>
              {{ $tr("ui.examples.device-statistics", "Statistics of the device") }}
            </FSText>
          </FSCard>
        </FSCol>
        <FSCol
          :value="1"
        >
          <FSVirtualTableUI
            :headers="headers"
            :items="alerts"
          />
        </FSCol>
        <FSCol
          :value="2"
        >
          <FSText>
            {{ $tr("ui.examples.no-connectivity-alert", "No connectivity alert") }}
          </FSText>
        </FSCol>
        <FSCol
          :value="3"
        >
          <FSText>
            {{ $tr("ui.examples.device-informations", "Informations of the device") }}
          </FSText>
        </FSCol>
      </FSWindow>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, type FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DevicePage",
  setup() {
    // Comme la page d'un équipement de DAT'Foundation : l'onglet des alertes de données est ouvert.
    const tab = ref(1);

    const headers: FSDataTableColumn[] = [
      { text: "Alert", value: "label", index: 0, hidden: false, sortable: true },
      { text: "Criticity", value: "criticity", index: 1, hidden: false, width: 160, filterable: true },
      { text: "Status", value: "status", index: 2, hidden: false, width: 160, filterable: true },
      { text: "Triggered", value: "triggered", index: 3, hidden: false, width: 200, sortable: true }
    ];
    const alerts = Array.from({ length: 300 }, (_, index) => ({
      id: index.toString(),
      label: `Pressure above threshold ${index + 1}`,
      criticity: ["Information", "Warning", "Error"][index % 3],
      status: index % 4 === 0 ? "Acknowledged" : "Pending",
      triggered: new Date(Date.UTC(2026, 11, 18, 12) - index * 3600000).toISOString().slice(0, 16).replace("T", " ")
    }));

    return {
      ColorEnum,
      headers,
      alerts,
      tab
    };
  }
});
</script>
