<template>
  <FSCol
    gap="10px"
  >
    <FSDataTableUI
      :selectable="true"
      :showSearch="false"
      :disableIterator="true"
      :items="items"
      :sneakyHeaders="['column1']"
      v-model:headers="headers"
      v-model="modelValue"
    >
      <template
        #toolbar
      >
        <FSButton
          :label="$tr('ui.examples.toolbar-1', 'Toolbar 1')"
        />
        <FSButton
          :label="$tr('ui.examples.toolbar-button-2', 'Toolbar button 2')"
        />
      </template>
      <template
        #item.statuses="{ item }"
      >
        <FSStatusesCarousel
          :modelStatuses="item.modelStatuses"
          :deviceStatuses="item.status.statuses"
        />
      </template>
    </FSDataTableUI>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DataTableCarousel",
  setup() {
    const headers = ref([{
      text: "Label",
      value: "column1",
      index: 0,
      hidden: false,
      sortable: true,
      filterable: true
    }, {
      text: "Carousel",
      value: "statuses",
      index: 1,
      hidden: false
    }, {
      text: "Other",
      value: "column2",
      index: 2,
      hidden: false
    }, {
      text: "Miscellaneous",
      value: "column3",
      index: 3,
      hidden: false
    }, {
      text: "Stuff",
      value: "column4",
      index: 4,
      hidden: false
    }, {
      text: "Other stuff",
      value: "column5",
      index: 5,
      hidden: false
    }, {
      text: "More stuff",
      value: "column6",
      index: 6,
      hidden: false
    }, {
      text: "Even more stuff",
      value: "column7",
      index: 7,
      hidden: false
    }, {
      text: "Last stuff",
      value: "column8",
      index: 8,
      hidden: false
    }]);
    const modelValue = ref<string[]>([]);
    const items = Array.from(Array(20).keys()).map((i) => ({
          id: i.toString(),
          column1: `Row ${i} - Column 1`,
          column2: `Row ${i} - Column 2`,
          column3: `Row ${i} - Column 3`,
          column4: `Row ${i} - Column 4`,
          column5: `Row ${i} - Column 5`,
          column6: `Row ${i} - Column 6`,
          column7: `Row ${i} - Column 7`,
          column8: `Row ${i} - Column 8`,
          modelStatuses: [{
            id: "1",
            modelId: "1",
            dataCategoryId: "1",
            dataCategoryLabel: "Category 1",
            dataDefinitionId: "1",
            dataDefinitionLabel: "Definition 1",
            label: "Status 1",
            index: 0,
            lifetime: 24 * 3600,
            timeToLive: 7 * 24 * 3600,
            showDefault: true,
            iconDefault: "mdi-power-standby",
            colorDefault: "#E3E3E3"
          }, {
            id: "2",
            modelId: "1",
            dataCategoryId: "1",
            dataCategoryLabel: "Category 1",
            dataDefinitionId: "2",
            dataDefinitionLabel: "Definition 2",
            label: "Status 2",
            index: 0,
            lifetime: 24 * 3600,
            timeToLive: 7 * 24 * 3600,
            showDefault: true,
            iconDefault: "mdi-thermometer-probe",
            colorDefault: "#E3E3E3"
          }],
          status: {
            id: "1",
            statuses: [{
              modelStatusId: "1",
              statusGroups: [{
                sourceTimestamp: (new Date()).toISOString(),
                enqueuedTimestamp: (new Date()).toISOString(),
                processedTimestamp: (new Date()).toISOString(),
                value: "On",
                label: "",
                icon: "mdi-power-standby",
                color: "#33FF33"
              }]
            }, {
              modelStatusId: "2",
              statusGroups: Array.from(Array(5).keys()).map((i) => ({
                sourceTimestamp: (new Date()).toISOString(),
                enqueuedTimestamp: (new Date()).toISOString(),
                processedTimestamp: (new Date()).toISOString(),
                groupByValue: (i + 1).toString(),
                value: (i * 100).toString(),
                label: "",
                icon: "mdi-thermometer-probe",
                color: "#33FF33"
              }))
            }]
          }
        }));

    return {
      headers,
      items,
      modelValue
    };
  }
});
</script>
