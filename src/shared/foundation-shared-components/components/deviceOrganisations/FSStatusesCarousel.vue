<template>
  <FSRow
    :wrap="false"
    align="center-center"
  >
    <!-- Des statuts qui tiennent sur une seule page : ni flèches ni fenêtre. -->
    <FSRow
      v-if="singlePage"
      align="center-center"
      gap="4px"
      :wrap="false"
    >
      <FSStatus
        v-for="(status, index) in singlePage"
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
        @click.prevent.stop="previous"
      />
      <FSWindow
        width="100%"
        :modelValue="tab"
      >
        <FSRow
          v-for="(page, index) in pages"
          align="center-center"
          gap="4px"
          :wrap="false"
          :key="index"
        >
          <FSStatus
            v-for="(status, statusIndex) in page"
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
        @click.prevent.stop="next"
      />
    </template>
  </FSRow>
</template>

<script lang="ts">
import type { PropType} from "vue";
import { computed, defineComponent, ref } from "vue";
import _ from "lodash";

import type { FSDeviceStatus, FSDeviceStatusGroup, FSModelStatus } from "@dative-gpi/foundation-shared-components/models";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSButton from "../FSButton.vue";
import FSWindow from "../FSWindow.vue";
import FSStatus from "./FSStatus.vue";
import FSRow from "../FSRow.vue";

// Un statut affiché : un groupe d'un statut du modèle (un statut sans `groupBy` n'en a qu'un).
type DisplayedStatus = {
  modelStatus: FSModelStatus;
  statusGroup: FSDeviceStatusGroup;
};

// Les statuts qu'affiche un statut du modèle : les groupes de l'équipement, sinon sa valeur par défaut.
const displayedStatuses = (modelStatus: FSModelStatus, deviceStatuses: FSDeviceStatus[]): DisplayedStatus[] => {
  const deviceStatus = deviceStatuses.find(deviceStatus => deviceStatus.modelStatusId === modelStatus.id);
  if (deviceStatus != null) {
    return deviceStatus.statusGroups.map(statusGroup => ({ modelStatus, statusGroup }));
  }
  if (modelStatus.showDefault) {
    return [{
      modelStatus,
      statusGroup: {
        label: modelStatus.label,
        icon: modelStatus.iconDefault!,
        color: modelStatus.colorDefault!
      }
    }];
  }
  return [];
};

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
     * Au plus ce nombre de statuts par page (au moins 1), pour un carrousel de largeur fixe : les statuts sans `groupBy`
     * se partagent les premières pages, puis les groupes de chaque statut groupé se répartissent sur les suivantes, sans
     * se mêler à un autre statut. `null` : une page par statut, avec tous ses groupes.
     */
    statusesPerPage: {
      type: Number as PropType<number | null>,
      required: false,
      default: null
    }
  },
  setup(props) {
    const tab = ref(0);

    const displayedModelStatuses = computed((): FSModelStatus[] => {
      return props.modelStatuses.filter(modelStatus => {
        if (modelStatus.visible === false) {
          return false;
        }
        return modelStatus.showDefault
          || props.deviceStatuses.some(deviceStatus => deviceStatus.modelStatusId === modelStatus.id);
      });
    });

    const pages = computed((): DisplayedStatus[][] => {
      const statusesOf = (modelStatus: FSModelStatus) => displayedStatuses(modelStatus, props.deviceStatuses);
      const perPage = props.statusesPerPage;
      if (perPage == null) {
        return displayedModelStatuses.value.map(statusesOf);
      }
      const singleStatuses = displayedModelStatuses.value.filter(modelStatus => modelStatus.groupById == null);
      const groupedStatuses = displayedModelStatuses.value.filter(modelStatus => modelStatus.groupById != null);
      return [
        ..._.chunk(singleStatuses.flatMap(statusesOf), perPage),
        ...groupedStatuses.flatMap(modelStatus => _.chunk(statusesOf(modelStatus), perPage))
      ];
    });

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
      singlePage,
      ColorEnum,
      pages,
      tab,
      previous,
      next
    };
  }
});
</script>
