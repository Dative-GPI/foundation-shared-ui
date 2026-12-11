<template>
  <FSCol>
    <FSBreadcrumbs
      :items="items1"
    />
    <FSBreadcrumbs
      :items="items2"
    />
    <FSBreadcrumbs
      :items="items3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "BreadcrumbsStandard",
  setup() {
    const items1 = [
      { title: "First (clickable)", disabled: false, to: "/first" },
      { title: "Second (disabled)", disabled: true },
      { title: "Third (clickable)", disabled: false, to: "/third" },
      { title: "Last (active)", disabled: true }
    ];
    const items2 = [
      { title: "First",  disabled: false, to: "/first" },
      { title: "Second", disabled: true },
      { title: "Last with a really long name", disabled: true }
    ];
    const items3 = [
      { title: "First", disabled: false, to: "/first" },
      { title: "Second with a really long name", disabled: true },
      { title: "Last", disabled: true }
    ];

    return {
      items1,
      items2,
      items3
    };
  }
});
</script>
