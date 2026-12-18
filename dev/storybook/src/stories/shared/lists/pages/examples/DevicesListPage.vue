<template>
  <FSSimpleView
    :title="$tr('page.device-organisations.title', 'Devices explorer')"
  >
    <FSCol
      gap="16px"
    >
      <FSTabs
        v-model:tab="tab"
      >
        <FSTab
          :label="$tr('page.device-organisations.groups', 'My groups')"
          :value="0"
        />
        <FSTab
          :label="$tr('page.device-organisations.devices', 'My devices')"
          :value="1"
        />
      </FSTabs>
      <FSWindow
        width="100%"
        :modelValue="tab"
      >
        <FSCol
          :value="0"
        >
          <FSText>
            {{ $tr("ui.examples.groups-explorer", "Groups explorer") }}
          </FSText>
        </FSCol>
        <FSCol
          :value="1"
        >
          <FSBaseDeviceOrganisationsList
            tableCode="devices1"
            :deviceOrganisationFilters="filters"
            v-model="selected"
          />
        </FSCol>
      </FSWindow>
    </FSCol>
  </FSSimpleView>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DevicesListPage",
  setup() {
    // Comme la liste des équipements de DAT'Foundation : l'onglet « My devices » est ouvert.
    const tab = ref(1);
    const selected = ref<string[]>([]);

    // 500 équipements, que les mocks donnent pour ce lieu.
    const filters = { locationId: "storybook-500-devices" };

    return {
      tab,
      selected,
      filters
    };
  }
});
</script>
