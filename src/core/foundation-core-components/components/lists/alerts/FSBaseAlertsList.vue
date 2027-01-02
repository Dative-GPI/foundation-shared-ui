<template>
  <!-- Les attributs d'abord : un parent qui passe une prop de la table (`search`) ne remplace pas l'état de la liste. -->
  <FSVirtualTable
    v-bind="$attrs"
    :tableCode="props.tableCode"
    :headersOptions="headersOptions"
    :items="items"
    :loading="loading"
    :search="search"
    :filters="filters"
    :sortBy="sortBy"
    :rowColor="rowColor"
    :rowMarked="isToAcknowledge"
    :selectable="props.selectable"
    :itemTo="props.itemTo"
    :tileWidth="TILE_WIDTH"
    :tileHeight="TILE_HEIGHT"
    :modelValue="props.modelValue"
    @update:headers="onUpdateHeaders"
    @update:search="onUpdateSearch"
    @update:filters="onUpdateFilters"
    @update:sortBy="onUpdateSortBy"
    @update:modelValue="$emit('update:modelValue', $event)"
    @select:all="onSelectAll"
  >
    <template
      v-for="(_, name) in $slots"
      v-slot:[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData"
      />
    </template>
    <!-- La criticité en icône seule : son nom reste lu par les lecteurs d'écran. -->
    <template
      #item.criticity="{ item }"
    >
      <FSIcon
        size="l"
        role="img"
        aria-hidden="false"
        :aria-label="AlertTools.criticityLabel(item.criticity)"
        :color="criticityColor(item)"
      >
        {{ criticityIcon(item.criticity) }}
      </FSIcon>
    </template>
    <template
      #item.label="{ item }"
    >
      <FSText
        :font="labelFont(item)"
      >
        {{ item.label }}
      </FSText>
    </template>
    <template
      #item.icon="{ item }"
    >
      <FSIcon>
        {{ item.icon }}
      </FSIcon>
    </template>
    <template
      #item.tags="{ item }"
    >
      <FSTagGroup
        variant="slide"
        :showRemove="false"
        :tags="item.tags"
      />
    </template>
    <template
      #item.groupByValues="{ item }"
    >
      <FSTagGroup
        variant="slide"
        :showRemove="false"
        :tags="groupByTags(item)"
      />
    </template>
    <template
      #item.deviceOrganisationLabel="{ item }"
    >
      <FSText
        variant="soft"
      >
        {{ item.deviceOrganisationLabel }}
      </FSText>
    </template>
    <template
      #item.deviceOrganisationImageId="{ item }"
    >
      <FSImage
        v-if="item.deviceOrganisationImageId != null"
        width="32px"
        height="32px"
        :imageId="item.deviceOrganisationImageId"
        :thumbnail="true"
      />
    </template>
    <!-- Une alerte acquittée n'a plus rien à faire : sa cellule est vide. -->
    <template
      #item.acknowledged="{ item }"
    >
      <template
        v-if="isToAcknowledge(item)"
      >
        <FSChip
          v-if="props.allowAcknowledge"
          class="fs-stopclick"
          variant="background"
          padding="0 16px 0 8px"
          :color="ColorEnum.Light"
          :borderColor="chipBorderColor"
          :label="$tr('ui.alert.acknowledge', 'Acknowledge')"
          @click.prevent.stop="onAcknowledge(item)"
        >
          <template
            #prepend
          >
            <FSIcon
              :size="CHECKBOX_SIZE"
            >
              mdi-checkbox-blank-outline
            </FSIcon>
          </template>
        </FSChip>
        <FSText
          v-else
          font="text-overline"
        >
          {{ $tr("ui.alert.not-acknowledged", "Not acknowledged") }}
        </FSText>
      </template>
    </template>
    <template
      #item.acknowledgingUserImageId="{ item }"
    >
      <FSImage
        v-if="item.acknowledged && item.acknowledgingUserImageId != null"
        width="32px"
        height="32px"
        :imageId="item.acknowledgingUserImageId"
        :thumbnail="true"
      />
    </template>
    <template
      #item.acknowledgingTimestamp="{ item }"
    >
      <FSText>
        {{ epochToShortTimeFormat(item.acknowledgingTimestamp) }}
      </FSText>
    </template>
    <template
      #item.triggerActualTimestamp="{ item }"
    >
      <FSText>
        {{ epochToShortTimeFormat(item.triggerActualTimestamp) }}
      </FSText>
    </template>
    <template
      #item.currentActualTimestamp="{ item }"
    >
      <FSText>
        {{ epochToShortTimeFormat(item.currentActualTimestamp) }}
      </FSText>
    </template>
    <template
      #item.history="{ item }"
    >
      <FSTagGroup
        variant="slide"
        :showRemove="false"
        :tags="historyTags(item)"
      />
    </template>
    <template
      #item.initialState="{ item }"
    >
      <FSText>
        {{ AlertTools.statusLabel(item.initialState.status) }}
      </FSText>
    </template>
    <template
      #item.lastState="{ item }"
    >
      <FSText>
        {{ AlertTools.statusLabel(item.lastState.status) }}
      </FSText>
    </template>
    <template
      #item.currentStatus="{ item }"
    >
      <FSRow
        align="center-left"
        gap="8px"
        :wrap="false"
      >
        <FSIcon
          :color="AlertTools.statusColor(item.currentStatus)"
        >
          {{ statusIcon(item.currentStatus) }}
        </FSIcon>
        <FSText>
          {{ AlertTools.statusLabel(item.currentStatus) }}
        </FSText>
      </FSRow>
    </template>
    <!-- Les valeurs des filtres, avec l'icône qu'elles ont dans les cellules. -->
    <template
      #filter.criticity="{ filter }"
    >
      <FSRow
        align="center-left"
        gap="10px"
        :wrap="false"
      >
        <FSIcon
          :color="AlertTools.criticityColor(filter.value)"
        >
          {{ criticityIcon(filter.value) }}
        </FSIcon>
        <FSText
          font="text-overline"
        >
          {{ filter.text }}
        </FSText>
      </FSRow>
    </template>
    <template
      #filter.currentStatus="{ filter }"
    >
      <FSRow
        align="center-left"
        gap="10px"
        :wrap="false"
      >
        <FSIcon
          :color="AlertTools.statusColor(filter.value)"
        >
          {{ statusIcon(filter.value) }}
        </FSIcon>
        <FSText
          font="text-overline"
        >
          {{ filter.text }}
        </FSText>
      </FSRow>
    </template>
    <template
      #item.tile="{ item, width, toggleSelect }"
    >
      <FSAlertTileUI
        variant="standard"
        :width="width"
        :icon="item.icon"
        :label="item.label"
        :to="tileTo(item)"
        :color="criticityColor(item)"
        :selectable="props.selectable"
        :modelValue="isSelected(item.id)"
        :deviceOrganisationLabel="item.deviceOrganisationLabel"
        :triggerActualTimestamp="item.triggerActualTimestamp"
        @update:modelValue="toggleSelect(item)"
      />
    </template>
  </FSVirtualTable>
  <FSDialogAcknowledgeAlert
    :alertId="alertToAcknowledge"
    v-model="isAcknowledging"
  />
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";
import _ from "lodash";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";

import { AlertStatus, Criticity } from "@dative-gpi/foundation-shared-domain/enums";
import { useDateFormat } from "@dative-gpi/foundation-shared-services/composables";
import { ColorEnum, type FSDataTableColumn } from "@dative-gpi/foundation-shared-components/models";
import { TABLE_ICON_COLUMN_WIDTH } from "@dative-gpi/foundation-shared-components/utils";
import { useClientTable, useColors } from "@dative-gpi/foundation-shared-components/composables";
import { AlertTools } from "@dative-gpi/foundation-shared-components/tools";

import type { AlertFilters, AlertInfos } from "@dative-gpi/foundation-core-domain/models";
import { useAlerts } from "@dative-gpi/foundation-core-services/composables";

import FSVirtualTable from "@dative-gpi/foundation-core-components/components/lists/FSVirtualTable.vue";
import FSDialogAcknowledgeAlert from "@dative-gpi/foundation-core-components/components/lists/alerts/FSDialogAcknowledgeAlert.vue";

import FSAlertTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSAlertTileUI.vue";
import FSTagGroup from "@dative-gpi/foundation-shared-components/components/FSTagGroup.vue";
import FSImage from "@dative-gpi/foundation-shared-components/components/FSImage.vue";
import FSChip from "@dative-gpi/foundation-shared-components/components/FSChip.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

// Les valeurs des filtres, de la plus grave ou de la plus courante à la moins, sans `None` : une alerte a toujours une
// criticité et un statut.
const CRITICITIES = [Criticity.Error, Criticity.Warning, Criticity.Information];
const STATUSES = [
  AlertStatus.Unresolved, AlertStatus.Triggered, AlertStatus.Resolved, AlertStatus.Pending,
  AlertStatus.Untriggered, AlertStatus.Expired, AlertStatus.Abandoned
];

// Les statuts que demande la liste sans les alertes en attente (`hidePending`).
const STATUSES_WITHOUT_PENDING = [AlertStatus.Unresolved, AlertStatus.Triggered, AlertStatus.Resolved, AlertStatus.Abandoned];

// Une colonne affichée autrement que sa valeur (une icône, une image, une date, des états) : elle ne se cherche
// pas (« 8 » serait dans toutes les dates) et ne se filtre pas. Pour les dates, c'est la période que choisit le parent.
const RAW_COLUMN = { filterable: false, searchable: false };

// La place du bouton d'acquittement (maquette « Liste des alertes »), et sa case, à la taille de son texte : sur un grand
// écran, puis sur un petit.
const ACKNOWLEDGED_COLUMN_WIDTH = 160;
const CHECKBOX_SIZE = ["12px", "10px"];

// La taille d'une tuile d'alerte (`FSAlertTileUI`).
const TILE_WIDTH = 200;
const TILE_HEIGHT = 130;

// La liste des alertes d'une organisation (liste pilote de la table virtuelle, D20). Le parent choisit une période
// (`alertFilters`), et la liste charge toutes ses alertes en une requête ; elle les cherche, les filtre et les trie
// ensuite en mémoire (`useClientTable`). Une alerte à acquitter est en gras, sur le fond de sa criticité, avec un trait à
// gauche ; les autres gardent le fond de la table.
export default defineComponent({
  name: "FSBaseAlertsList",
  components: {
    FSDialogAcknowledgeAlert,
    FSVirtualTable,
    FSAlertTileUI,
    FSTagGroup,
    FSImage,
    FSChip,
    FSIcon,
    FSText,
    FSRow
  },
  // Les attributs vont à la table, avant les props de la liste : voir le template.
  inheritAttrs: false,
  props: {
    tableCode: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    alertFilters: {
      type: Object as PropType<AlertFilters | null>,
      required: false,
      default: null
    },
    notAcknowledged: {
      type: Boolean,
      required: false,
      default: false
    },
    hidePending: {
      type: Boolean,
      required: false,
      default: false
    },
    modelValue: {
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    },
    allowAcknowledge: {
      type: Boolean,
      required: false,
      default: false
    },
    itemTo: {
      type: [Function, null] as PropType<((item: AlertInfos) => RouteLocationRaw) | null>,
      required: false,
      default: null
    },
    selectable: {
      // Aucune action ne porte sur plusieurs alertes : pas de cases, sauf si le parent en demande.
      type: Boolean,
      required: false,
      default: false
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const { getMany, entities, fetching } = useAlerts();
    const { epochToShortTimeFormat } = useDateFormat();
    const { $tr } = useTranslationsProvider();
    const { getColors } = useColors();

    const chipBorderColor = getColors(ColorEnum.Light).dark;

    // Les colonnes de la configuration, avec les options de la liste : la table les lève une fois chargées.
    const headers = ref<FSDataTableColumn[]>([]);

    const alertToAcknowledge = ref<string | null>(null);
    const isAcknowledging = ref(false);

    // Les filtres du parent, complétés par `notAcknowledged` et `hidePending`. Pour un même filtre, celui du parent gagne.
    const requestFilters = computed((): AlertFilters => ({
      ...props.alertFilters,
      acknowledged: props.alertFilters?.acknowledged ?? (props.notAcknowledged ? false : null),
      statuses: props.alertFilters?.statuses ?? (props.hidePending ? STATUSES_WITHOUT_PENDING : null)
    }));

    // Les alertes à acquitter d'abord, puis de la plus récente à la plus ancienne, tant que l'utilisateur ne trie pas.
    const orderedAlerts = computed((): AlertInfos[] => {
      const lastChange = (alert: AlertInfos): number => alert.currentActualTimestamp ?? 0;
      return _.orderBy(entities.value, ["acknowledged", lastChange], ["asc", "desc"]);
    });

    const {
      items, loading, search, filters, sortBy,
      onUpdateSearch, onUpdateFilters, onUpdateSortBy, selectAll
    } = useClientTable(orderedAlerts, fetching, () => headers.value);

    // La criticité et l'image de l'équipement n'ont que leur icône dans l'en-tête, comme dans leurs cellules. La criticité reste
    // en tête ; le nom de l'alerte et son acquittement ne se masquent pas.
    const headersOptions = computed((): Record<string, Partial<FSDataTableColumn>> => ({
      criticity: {
        width: TABLE_ICON_COLUMN_WIDTH,
        align: "center",
        icon: "mdi-alert-circle-outline",
        movable: false,
        searchable: false,
        fixedFilters: CRITICITIES.map(criticity => ({ value: criticity, text: AlertTools.criticityLabel(criticity) })),
        methodFilter: (value: Criticity, item: Criticity) => value === item
      },
      label: { hideable: false },
      currentStatus: {
        searchable: false,
        fixedFilters: STATUSES.map(status => ({ value: status, text: AlertTools.statusLabel(status) })),
        methodFilter: (value: AlertStatus, item: AlertStatus) => value === item
      },
      acknowledged: {
        width: ACKNOWLEDGED_COLUMN_WIDTH,
        icon: "mdi-checkbox-marked-outline",
        hideable: false,
        searchable: false,
        fixedFilters: [
          { value: true, text: $tr("entity.alert.acknowledged", "Acknowledged") },
          { value: false, text: $tr("ui.alert.not-acknowledged", "Not acknowledged") }
        ],
        methodFilter: (value: boolean, item: boolean) => value === item
      },
      deviceOrganisationImageId: {
        ...RAW_COLUMN,
        width: TABLE_ICON_COLUMN_WIDTH,
        align: "center",
        icon: "mdi-panorama-variant-outline"
      },
      icon: { ...RAW_COLUMN, width: TABLE_ICON_COLUMN_WIDTH, align: "center" },
      acknowledgingUserImageId: RAW_COLUMN,
      acknowledgingTimestamp: RAW_COLUMN,
      triggerActualTimestamp: RAW_COLUMN,
      currentActualTimestamp: RAW_COLUMN,
      groupByValues: RAW_COLUMN,
      initialState: RAW_COLUMN,
      lastState: RAW_COLUMN,
      history: RAW_COLUMN
    }));

    const isToAcknowledge = (alert: AlertInfos): boolean => !alert.acknowledged;

    const isSelected = (id: string): boolean => props.modelValue.includes(id);

    const tileTo = (alert: AlertInfos): RouteLocationRaw | null => props.itemTo ? props.itemTo(alert) : null;

    const criticityColor = (alert: AlertInfos): ColorEnum => AlertTools.criticityColor(alert.criticity);

    const rowColor = (alert: AlertInfos): ColorEnum | null => isToAcknowledge(alert) ? criticityColor(alert) : null;

    const labelFont = (alert: AlertInfos) => isToAcknowledge(alert) ? "text-button" : "text-body";

    // Les icônes de la maquette « Liste des alertes ». Ce qu'elle ne dessine pas garde la sienne.
    const criticityIcon = (criticity: Criticity): string => criticity === Criticity.Warning
      ? "mdi-alert-circle-outline"
      : AlertTools.criticityIcon(criticity);

    const statusIcon = (status: AlertStatus): string => {
      switch (status) {
        case AlertStatus.Unresolved: return "mdi-close";
        case AlertStatus.Resolved: return "mdi-check";
        default: return AlertTools.statusIcon(status);
      }
    };

    const groupByTags = (alert: AlertInfos): string[] => alert.groupByValues.map(({ label, value }) => `${label}: ${value}`);

    const historyTags = (alert: AlertInfos): string[] => alert.history.map(({ status }) => AlertTools.statusLabel(status));

    const onUpdateHeaders = (value: FSDataTableColumn[]): void => {
      headers.value = value;
    };

    const onSelectAll = async (): Promise<void> => {
      emit("update:modelValue", await selectAll());
    };

    const onAcknowledge = (alert: AlertInfos): void => {
      alertToAcknowledge.value = alert.id;
      isAcknowledging.value = true;
    };

    watch(requestFilters, async (next, previous) => {
      if (!_.isEqual(next, previous)) {
        await getMany(next);
      }
    }, { immediate: true });

    return {
      props,
      alertToAcknowledge,
      isAcknowledging,
      headersOptions,
      chipBorderColor,
      loading,
      filters,
      search,
      sortBy,
      items,
      AlertTools,
      TILE_HEIGHT,
      CHECKBOX_SIZE,
      TILE_WIDTH,
      ColorEnum,
      epochToShortTimeFormat,
      isToAcknowledge,
      criticityColor,
      criticityIcon,
      groupByTags,
      historyTags,
      isSelected,
      labelFont,
      rowColor,
      statusIcon,
      tileTo,
      onUpdateHeaders,
      onUpdateFilters,
      onUpdateSearch,
      onUpdateSortBy,
      onAcknowledge,
      onSelectAll
    };
  }
});
</script>
