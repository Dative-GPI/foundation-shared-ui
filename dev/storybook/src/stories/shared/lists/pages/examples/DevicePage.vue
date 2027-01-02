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
          <FSBaseAlertsList
            tableCode="alerts2"
            :disableIterator="true"
            :allowAcknowledge="true"
            :notAcknowledged="true"
            :hidePending="true"
            :alertFilters="alertFilters"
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

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import type { AlertFilters } from "@dative-gpi/foundation-core-domain/models";

export default defineComponent({
  name: "DevicePage",
  setup() {
    // Comme la page d'un équipement de DAT'Foundation : l'onglet des alertes de données est ouvert.
    const tab = ref(1);

    // Les alertes à acquitter, que les mocks donnent pour ce scénario.
    const alertFilters: AlertFilters = { scenarioId: "storybook-400-alerts" };

    return {
      alertFilters,
      ColorEnum,
      tab
    };
  }
});
</script>
