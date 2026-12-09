<template>
  <FSCol>
    <FSCard
      padding="16px"
      :color="ColorEnum.Background"
    >
      <FSCol>
        <FSText
          font="text-h3"
        >
          {{ $tr("ui.examples.current-route", "Current route: {0}", route.path) }}
        </FSText>
        <FSText>
          {{ $tr("ui.examples.route-query", "Query: {0}", routeQuery) }}
        </FSText>
      </FSCol>
    </FSCard>
    <FSDataTableUI
      v-model:headers="headers"
      v-model="modelValue"
      :items="items"
      :selectable="true"
      :singleSelect="true"
      :sneakyHeaders="['column1']"
      :includeDraggable="false"
      :sortDraggable="false"
      :itemTo="routerLink"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { type RouteLocationRaw, useRoute } from "vue-router";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

const items = Array.from(Array(25).keys()).map(i => ({
  id: i.toString(),
  column1: `${i}`,
  column2: `${i}${String.fromCharCode(65 + i)}`,
  column3: `${String.fromCharCode(65 + i)}`,
  column4: (i % 5 !== 0) ? `${i}${String.fromCharCode(65 + i)}` : null
}));
const routerLink = (item: { id: string }): RouteLocationRaw => {
  return { name: "Home", query: { item: item.id } };
};
const tableHeaders = [{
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

export default defineComponent({
  name: "DataTableRouterTest",
  setup() {
    const route = useRoute();

    const headers = ref(tableHeaders);
    const modelValue = ref<string[]>([]);

    const routeQuery = computed(() => JSON.stringify(route.query));

    return {
      ColorEnum,
      headers,
      items,
      modelValue,
      route,
      routeQuery,
      routerLink
    };
  }
});
</script>
