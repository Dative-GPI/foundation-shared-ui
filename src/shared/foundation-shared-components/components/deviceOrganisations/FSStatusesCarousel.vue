<template>
  <FSRow
    align="center-center"
    :gap="layout.arrowsGap"
    :wrap="false"
  >
    <!-- Des statuts qui tiennent sur une seule page : ni flèches ni fenêtre. -->
    <FSRow
      v-if="singlePage"
      align="center-center"
      :gap="layout.statusesGap"
      :wrap="false"
    >
      <FSStatus
        v-for="(status, index) in singlePage"
        :size="layout.statusSize"
        :modelStatus="status.modelStatus"
        :statusGroup="status.statusGroup"
        :key="index"
      />
    </FSRow>
    <template
      v-else
    >
      <FSButton
        v-if="pages.length > 1"
        icon="mdi-chevron-left"
        class="fs-stopclick"
        variant="icon"
        :iconSize="layout.arrowSize"
        @click.prevent.stop="previous"
      />
      <FSWindow
        width="100%"
        :modelValue="tab"
      >
        <FSRow
          v-for="(page, index) in pages"
          align="center-center"
          :gap="layout.statusesGap"
          :wrap="false"
          :key="index"
        >
          <FSStatus
            v-for="(status, statusIndex) in page"
            :size="layout.statusSize"
            :modelStatus="status.modelStatus"
            :statusGroup="status.statusGroup"
            :key="statusIndex"
          />
        </FSRow>
      </FSWindow>
      <FSButton
        v-if="pages.length > 1"
        icon="mdi-chevron-right"
        class="fs-stopclick"
        variant="icon"
        :iconSize="layout.arrowSize"
        @click.prevent.stop="next"
      />
    </template>
  </FSRow>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref } from "vue";

import { statusesCarouselLayout, statusesPages, type DisplayedStatus } from "@dative-gpi/foundation-shared-components/composables/useStatusesCarouselSize";
import type { FSDeviceStatus, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";

import FSButton from "../FSButton.vue";
import FSWindow from "../FSWindow.vue";
import FSStatus from "./FSStatus.vue";
import FSRow from "../FSRow.vue";

export default defineComponent({
  name: "FSStatusesCarousel",
  components: {
    FSButton,
    FSWindow,
    FSStatus,
    FSRow
  },
  props: {
    modelStatuses: {
      type: Array as PropType<FSModelStatus[]>,
      required: true
    },
    deviceStatuses: {
      type: Array as PropType<FSDeviceStatus[]>,
      required: true
    },
    /**
     * Au plus ce nombre de statuts par page (au moins 1), pour un carrousel de largeur fixe (`useStatusesCarouselSize`) :
     * les statuts sans `groupBy` se partagent les premières pages, puis les groupes de chaque statut groupé se répartissent
     * sur les suivantes, sans se mêler à un autre statut. `null` : une page par statut, avec tous ses groupes.
     */
    statusesPerPage: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    }
  },
  setup(props) {
    const tab = ref(0);

    const pages = computed((): DisplayedStatus[][] => statusesPages(props, props.statusesPerPage));

    const singlePage = computed((): DisplayedStatus[] | null => {
      if (props.statusesPerPage == null || pages.value.length > 1) {
        return null;
      }
      return pages.value[0] ?? [];
    });

    const previous = () => {
      if (tab.value > 0) {
        tab.value--;
      }
      else {
        tab.value = pages.value.length - 1;
      }
    };

    const next = () => {
      if (tab.value < pages.value.length - 1) {
        tab.value++;
      }
      else {
        tab.value = 0;
      }
    };

    return {
      layout: statusesCarouselLayout,
      singlePage,
      pages,
      tab,
      previous,
      next
    };
  }
});
</script>
