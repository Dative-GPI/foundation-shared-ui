<template>
  <FSSimpleView
    :title="$tr('page.alerts.title', 'Alerts')"
  >
    <FSCol
      gap="16px"
    >
      <FSTabs
        v-model:tab="tab"
      >
        <FSTab
          :label="$tr('page.alerts.data-alerts', 'Data alerts')"
          :value="0"
        />
        <FSTab
          :label="$tr('page.alerts.connectivity-alerts', 'Connectivity alerts')"
          :value="1"
        />
      </FSTabs>
      <FSWindow
        width="100%"
        :modelValue="tab"
      >
        <FSCol
          gap="16px"
          :value="0"
        >
          <FSText
            font="text-h3"
          >
            {{ $tr("page.alerts.alerts-list", "Alerts list") }}
          </FSText>
          <FSBaseAlertsList
            tableCode="alerts2"
            :disableIterator="true"
            :allowAcknowledge="true"
            :hidePending="hidePending"
            :alertFilters="alertFilters"
            :notAcknowledged="notAcknowledged"
          >
            <template
              #toolbar
            >
              <FSButtonCheckbox
                :label="$tr('ui.alert.not-acknowledged-only', 'Not acknowledged only')"
                v-model="notAcknowledged"
              />
              <FSButtonCheckbox
                :label="$tr('ui.alert.hide-pending', 'Hide pending')"
                v-model="hidePending"
              />
            </template>
            <template
              #append-toolbar
            >
              <FSTermField
                width="hug"
                :hideHeader="true"
                v-model:startDate="startDate"
                v-model:endDate="endDate"
              />
            </template>
          </FSBaseAlertsList>
        </FSCol>
        <FSCol
          :value="1"
        >
          <FSText>
            {{ $tr("ui.examples.no-connectivity-alert", "No connectivity alert") }}
          </FSText>
        </FSCol>
      </FSWindow>
    </FSCol>
  </FSSimpleView>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import type { AlertFilters } from "@dative-gpi/foundation-core-domain/models";

export default defineComponent({
  name: "AlertsPage",
  setup() {
    // Comme la page des alertes de DAT'Foundation : les alertes de données de la dernière semaine, sans celles en attente.
    const tab = ref(0);
    const notAcknowledged = ref(false);
    const hidePending = ref(true);
    const startDate = ref<string | null>("now - 1w");
    const endDate = ref<string | null>("now");

    // La période part au serveur : la liste cherche, filtre et trie ensuite ce qu'elle a reçu. 400 alertes en tout, que les
    // mocks donnent pour ce scénario.
    const alertFilters = computed((): AlertFilters => ({
      scenarioId: "storybook-400-alerts",
      startDate: startDate.value,
      endDate: endDate.value
    }));

    return {
      notAcknowledged,
      alertFilters,
      hidePending,
      startDate,
      endDate,
      tab
    };
  }
});
</script>
