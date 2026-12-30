<template>
  <!-- Les attributs d'abord : un parent qui passe une prop de la table (`search`) ne remplace pas l'état de la liste. -->
  <FSVirtualTable
    ref="table"
    v-bind="$attrs"
    defaultMode="iterator"
    :tableCode="props.tableCode"
    :headersOptions="headersOptions"
    :items="items"
    :loading="loading"
    :search="search"
    :filters="filters"
    :sortBy="sortBy"
    :groupBy="props.groupBy"
    :selectableGroups="isClientMode"
    :selectable="props.selectable"
    :singleSelect="props.singleSelect"
    :itemTo="props.itemTo"
    :tileWidth="tileWidth"
    :tileHeight="tileHeight"
    :modelValue="props.modelValue"
    @update:headers="onUpdateHeaders"
    @update:search="onSearch"
    @update:filters="onFilters"
    @update:sortBy="onSortBy"
    @update:range="onRange"
    @update:modelValue="$emit('update:modelValue', $event)"
    @select:all="onSelectAll"
    @load:configuration="onConfigured"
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
    <template
      #item.imageId="{ item }"
    >
      <FSImage
        v-if="item.imageId"
        height="32px"
        width="32px"
        :imageId="item.imageId"
        :thumbnail="true"
      />
    </template>
    <template
      #item.connectivity="{ item }"
    >
      <FSConnectivity
        v-if="item.connectivity.status != ConnectivityStatus.None"
        :deviceConnectivity="item.connectivity"
      />
    </template>
    <template
      #item.unrestricted="{ item }"
    >
      <FSIconCheck
        :value="item.unrestricted"
      />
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
      #item.worstAlert="{ item }"
    >
      <FSWorstAlert
        v-if="item.worstAlert"
        :deviceWorstAlert="item.worstAlert"
        :deviceAlerts="item.alerts"
        :alertTo="props.alertTo"
      />
    </template>
    <template
      #item.alerts="{ item }"
    >
      <FSWorstAlert
        v-if="item.worstAlert"
        :deviceWorstAlert="item.worstAlert"
        :deviceAlerts="item.alerts"
        :alertTo="props.alertTo"
      />
    </template>
    <template
      #item.status="{ item }"
    >
      <FSStatusesCarousel
        :modelStatuses="item.modelStatuses"
        :deviceStatuses="item.status.statuses"
        :statusesPerPage="statusesPerPage"
      />
    </template>
    <template
      #item.ownerAddress="{ item }"
    >
      <FSSpan
        font="text-overline"
      >
        {{ item.ownerAddress ? item.ownerAddress.formattedAddress : "" }}
      </FSSpan>
    </template>
    <template
      #item.subgroupings="{ item }"
    >
      <FSSubgroupingsChipGroup
        :subgroupings="item.subgroupings"
      />
    </template>
    <!-- Une valeur du filtre de la connectivité : son icône, en couleur, et son libellé (maquette « Filter menu »). -->
    <template
      #filter.connectivity="{ filter }"
    >
      <FSRow
        align="center-left"
        gap="10px"
        :wrap="false"
      >
        <FSIcon
          v-if="connectivityIcon(filter.value)"
          :color="connectivityColor(filter.value)"
        >
          {{ connectivityIcon(filter.value) }}
        </FSIcon>
        <FSSpan
          font="text-overline"
        >
          {{ filter.text }}
        </FSSpan>
      </FSRow>
    </template>
    <template
      #filter.subgroupings="{ filter }"
    >
      <FSSubgroupingChip
        v-if="filter.value && subgroupingMap[filter.value]"
        :groupingLabel="subgroupingMap[filter.value].groupingLabel"
        :groupingIcon="subgroupingMap[filter.value].groupingIcon"
        :groupingColor="subgroupingMap[filter.value].groupingColor"
        :label="subgroupingMap[filter.value].label"
        :icon="subgroupingMap[filter.value].icon"
        :color="ColorEnum.Primary"
      />
      <FSSpan
        v-else
        font="text-overline"
      >
        {{ filter.text }}
      </FSSpan>
    </template>
    <template
      #item.actions="{ item }"
    >
      <slot
        name="actions"
        v-bind="{ item }"
      />
    </template>
    <template
      v-for="(property, index) in customProperties"
      #[`item.meta.${property.code}`]="{ item }"
      :key="index"
    >
      <FSMetaValue
        :customProperty="property"
        :meta="item.meta"
      />
    </template>
    <template
      v-for="(property, index) in customProperties"
      #[`filter.meta.${property.code}`]="{ filter }"
      :key="index"
    >
      <FSMetaValue
        v-if="filter.text !== '—'"
        variant="colorless"
        :customProperty="property"
        :meta="{ [property.code]: filter.text }"
      />
    </template>
    <template
      #item.tile="{ item, width, toggleSelect }"
    >
      <FSDeviceOrganisationTileUI
        :width="width"
        :to="tileTo(item)"
        :selectable="props.selectable"
        :deviceConnectivity="item.connectivity"
        :deviceStatuses="item.status.statuses"
        :deviceWorstAlert="item.worstAlert"
        :singleSelect="props.singleSelect"
        :deviceAlerts="item.alerts"
        :alertTo="props.alertTo"
        :modelValue="isSelected(item.id)"
        @update:modelValue="toggleSelect(item)"
        v-bind="item"
      />
    </template>
  </FSVirtualTable>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch, type PropType } from "vue";
import type { RouteLocationRaw } from "vue-router";
import _ from "lodash";

import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui";

import { ConnectivityStatus, Criticity, PropertyEntity } from "@dative-gpi/foundation-shared-domain/enums";
import { alphanumericSort, connectivityLabel, connectivityIcon, connectivityColor, TABLE_ICON_COLUMN_WIDTH, TABLE_IMAGE_COLUMN_WIDTH, type VirtualRange } from "@dative-gpi/foundation-shared-components/utils";
import { ColorEnum, type FSDataTableColumn, type FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import { useClientTable, useServerTable, useStatusesCarouselSize, type TableColumnFilters } from "@dative-gpi/foundation-shared-components/composables";
import { AlertTools } from "@dative-gpi/foundation-shared-components/tools";

import type { DeviceConnectivityDetails, DeviceOrganisationAlert, DeviceOrganisationFilters, DeviceOrganisationInfos, DeviceStatusDetails, SubgroupingInfos } from "@dative-gpi/foundation-core-domain/models";
import { useCustomProperties, useDeviceOrganisations, useDeviceOrganisationsCount, useModels } from "@dative-gpi/foundation-core-services/composables";

import { SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH } from "../subgroupings/subgroupingsChipGroupSize";

import FSMetaValue from "../../customProperties/FSMetaValue.vue";
import FSVirtualTable from "../FSVirtualTable.vue";

import FSDeviceOrganisationTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSDeviceOrganisationTileUI.vue";
import FSStatusesCarousel from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSStatusesCarousel.vue";
import FSConnectivity from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSConnectivity.vue";
import FSWorstAlert from "@dative-gpi/foundation-shared-components/components/deviceOrganisations/FSWorstAlert.vue";
import FSSubgroupingChip from "@dative-gpi/foundation-shared-components/components/FSSubgroupingChip.vue";
import FSIconCheck from "@dative-gpi/foundation-shared-components/components/FSIconCheck.vue";
import FSTagGroup from "@dative-gpi/foundation-shared-components/components/FSTagGroup.vue";
import FSImage from "@dative-gpi/foundation-shared-components/components/FSImage.vue";
import FSSpan from "@dative-gpi/foundation-shared-components/components/FSSpan.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";
import FSSubgroupingsChipGroup from "../subgroupings/FSSubgroupingsChipGroup.vue";

// En mode serveur, le serveur ne trie et ne filtre que ce qu'il sait faire en SQL (spec des tables virtuelles,
// « Chapitre backend ») : les autres colonnes ne se trient ni ne se filtrent.
const SERVER_SORTABLE_COLUMNS = ["label", "code", "modelLabel", "articleLabel", "manufacturerLabel"];
const SERVER_FILTERABLE_COLUMNS = ["modelLabel"];

// La colonne des statuts prend la place dont les équipements chargés ont besoin (`useStatusesCarouselSize`), jusqu'à ce
// nombre de statuts côte à côte : au-delà, leur carrousel a plusieurs pages.
const MAX_STATUSES_PER_PAGE = 6;

// En mode serveur, des blocs de 200 équipements : moins de requêtes pendant la lecture d'une longue liste (D26 laisse
// la taille à chaque liste).
const SERVER_BLOCK_SIZE = 200;

// La taille d'une tuile d'équipement (`FSDeviceOrganisationTileUI`), toutes de la même hauteur dans la liste.
const TILE_WIDTH = 352;
const TILE_HEIGHT = 170;

// La liste des équipements d'une organisation (liste pilote de la table virtuelle, D20). Elle charge toute la liste en
// une requête (mode front, par défaut), ou par blocs au fil du défilement (`loadMode="server"`), et la cherche, la
// filtre, la trie et la groupe avec `useClientTable` ou `useServerTable`. La table (`FSVirtualTable`) l'affiche, avec la
// configuration de l'utilisateur (`tableCode`).
export default defineComponent({
  name: "FSBaseDeviceOrganisationsList",
  components: {
    FSDeviceOrganisationTileUI,
    FSSubgroupingsChipGroup,
    FSSubgroupingChip,
    FSStatusesCarousel,
    FSConnectivity,
    FSVirtualTable,
    FSWorstAlert,
    FSIconCheck,
    FSMetaValue,
    FSTagGroup,
    FSImage,
    FSSpan,
    FSIcon,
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
    loadMode: {
      // Toute la liste en une requête (`client`), ou par blocs au fil du défilement (`server`) : à partir de 2 000
      // équipements (D1, D11).
      type: String as PropType<"client" | "server">,
      required: false,
      default: "client"
    },
    deviceOrganisationFilters: {
      type: Object as PropType<DeviceOrganisationFilters | null>,
      required: false,
      default: null
    },
    connectedOnly: {
      type: Boolean,
      required: false,
      default: false
    },
    groupBy: {
      // La colonne qui groupe les équipements : la liste les trie d'abord par elle (D19).
      type: Object as PropType<FSDataTableOrder | null>,
      required: false,
      default: null
    },
    itemTo: {
      type: [Function, null] as PropType<((item: DeviceOrganisationInfos) => RouteLocationRaw) | null>,
      required: false,
      default: null
    },
    alertTo: {
      type: [Function, null] as PropType<((alertId: string) => RouteLocationRaw) | null>,
      required: false,
      default: null
    },
    selectable: {
      type: Boolean,
      required: false,
      default: true
    },
    singleSelect: {
      type: Boolean,
      required: false,
      default: false
    },
    modelValue: {
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    }
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const isClientMode = props.loadMode === "client";

    const { entities: customProperties, getMany: getManyCustomProperties } = useCustomProperties();
    const { fetch: countMany } = useDeviceOrganisationsCount();
    const { entities: models, getMany: getManyModels } = useModels();
    const { $tr } = useTranslationsProvider();

    const table = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);
    // La configuration de la table est chargée : en mode serveur, la liste peut charger.
    const isConfigured = ref(false);

    // Les colonnes de la configuration, avec les options de la liste : la table les lève une fois chargées.
    const headers = ref<FSDataTableColumn[]>([]);

    // En mode serveur, les valeurs du filtre des modèles viennent de la liste des modèles (D23) : seulement ceux que garde
    // le parent, s'il en choisit.
    const modelFilters = computed(() => {
      const parentModels = props.deviceOrganisationFilters?.modelsIds;
      return models.value
        .filter(model => !parentModels?.length || parentModels.includes(model.id))
        .map(model => ({ value: model.id, text: model.label }));
    });

    // En mode serveur, seules les colonnes que le serveur sait trier ou filtrer le restent. Les modèles à proposer s'ajoutent
    // ici, et non dans `headersOptions`, que la table ne rend qu'au rendu suivant : quand le parent change ses modèles, la
    // demande partirait encore avec un modèle coché qu'il ne garde plus.
    const tableHeaders = computed((): FSDataTableColumn[] => isClientMode ? headers.value : headers.value.map(header => ({
      ...header,
      sortable: !!header.sortable && SERVER_SORTABLE_COLUMNS.includes(header.value ?? ""),
      filterable: !!header.filterable && SERVER_FILTERABLE_COLUMNS.includes(header.value ?? ""),
      ...(header.value === "modelLabel" ? { fixedFilters: modelFilters.value } : {})
    })));

    // En mode serveur, les filtres du parent, complétés par `connectedOnly` (`seenOnly`, D16). Pour un même filtre, celui du
    // parent gagne ; les modèles que coche l'utilisateur, toujours parmi ceux du parent, gagnent sur les siens.
    const toFilters = ({ modelLabel }: TableColumnFilters): DeviceOrganisationFilters => ({
      ...props.deviceOrganisationFilters,
      ...(modelLabel ? { modelsIds: modelLabel as string[] } : {}),
      seenOnly: props.deviceOrganisationFilters?.seenOnly ?? (props.connectedOnly || null)
    });

    // En mode front, une instance charge toute la liste ; « Connected only » se lit dans la connectivité reçue.
    const useFrontTable = () => {
      const { entities, fetching, getMany } = useDeviceOrganisations();
      const deviceOrganisations = computed((): DeviceOrganisationInfos[] => props.connectedOnly
        ? entities.value.filter(device => device.connectivity != null && device.connectivity.status !== ConnectivityStatus.None)
        : entities.value);
      const subgroupings = computed((previous?: SubgroupingInfos[]): SubgroupingInfos[] => {
        // Un statut reçu remplace la liste sans changer les sous-groupes : rendre alors la même valeur évite de
        // recalculer les options des colonnes, et avec elles tous les filtres de la table.
        const current = _.uniqBy(entities.value.flatMap(device => device.subgroupings), "id");
        return previous && _.isEqual(previous, current) ? previous : current;
      });
      return {
        ...useClientTable(deviceOrganisations, fetching, () => tableHeaders.value),
        loadedDevices: entities,
        subgroupings,
        load: async () => {
          await getMany(props.deviceOrganisationFilters);
        }
      };
    };

    // En mode serveur, la table crée une instance par bloc ; les sous-groupes ne se filtrent pas.
    const useBlocksTable = () => {
      const serverTable = useServerTable(useDeviceOrganisations, countMany, () => tableHeaders.value, { toFilters, blockSize: SERVER_BLOCK_SIZE });
      return {
        ...serverTable,
        loadedDevices: computed((): DeviceOrganisationInfos[] => _.compact(serverTable.items.value)),
        subgroupings: computed((): SubgroupingInfos[] => [])
      };
    };

    const {
      items, loading, search, filters, sortBy, loadedDevices, subgroupings, load,
      onUpdateSearch, onUpdateFilters, onUpdateSortBy, onUpdateGroupBy, onUpdateRange, selectAll
    } = isClientMode ? useFrontTable() : useBlocksTable();

    const { statusesPerPage, carouselWidth } = useStatusesCarouselSize(() => loadedDevices.value
      .map(({ modelStatuses, status }) => ({ modelStatuses, deviceStatuses: status.statuses })), MAX_STATUSES_PER_PAGE);

    const subgroupingFilters = computed(() => [
      { value: null, text: "—" },
      ...subgroupings.value.map(subgrouping => ({ value: subgrouping.id, text: `${subgrouping.groupingLabel} - ${subgrouping.label}` }))
    ].sort((a, b) => a.text.localeCompare(b.text)));

    const subgroupingMap = computed(() => _.keyBy(subgroupings.value, "id"));

    const headersOptions = computed((): Record<string, Partial<FSDataTableColumn>> => ({
      imageId: {
        width: TABLE_IMAGE_COLUMN_WIDTH,
        align: "center",
        icon: "mdi-panorama-variant-outline"
      },
      status: {
        contentWidth: carouselWidth.value,
        fixedFilters: [{
          value: true,
          text: $tr("ui.device-organisation.has-statuses", "Has statuses")
        }, {
          value: false,
          text: $tr("ui.device-organisation.has-no-statuses", "Has no statuses")
        }],
        methodFilter: (value: boolean, item: DeviceStatusDetails) => value ? item.statuses.length > 0 : item.statuses.length === 0,
        sort: (a: DeviceStatusDetails, b: DeviceStatusDetails) => a.statuses.length - b.statuses.length
      },
      connectivity: {
        width: TABLE_ICON_COLUMN_WIDTH,
        align: "center",
        icon: "mdi-wifi",
        fixedFilters: [ConnectivityStatus.None, ConnectivityStatus.Offline, ConnectivityStatus.AlmostOffline, ConnectivityStatus.PartiallyConnected, ConnectivityStatus.Connected]
          .map(status => ({ value: status, text: connectivityLabel(status) })),
        methodFilter: (value: ConnectivityStatus, item: DeviceConnectivityDetails) => value === ConnectivityStatus.None ? !item.status : item.status === value,
        sort: (a: DeviceConnectivityDetails, b: DeviceConnectivityDetails) => alphanumericSort(a?.status, b?.status)
      },
      alerts: {
        width: TABLE_ICON_COLUMN_WIDTH,
        align: "center",
        icon: "mdi-bell-outline",
        fixedFilters: [{
          value: true,
          text: $tr("ui.device-organisation.has-alerts", "Has alerts")
        }, {
          value: false,
          text: $tr("ui.device-organisation.has-no-alerts", "Has no alerts")
        }],
        methodFilter: (value: boolean, item: DeviceOrganisationAlert[]) => value ? item.length > 0 : item.length === 0,
        sort: (a: DeviceOrganisationAlert[], b: DeviceOrganisationAlert[]) => a.length - b.length
      },
      worstAlert: {
        fixedFilters: [
          { value: Criticity.None, text: "—" },
          ...[Criticity.Information, Criticity.Warning, Criticity.Error].map(criticity => ({ value: criticity, text: AlertTools.criticityLabel(criticity) }))
        ],
        methodFilter: (value: Criticity, item: DeviceOrganisationAlert | null) => value === Criticity.None ? !item : item != null && item.criticity === value,
        sort: (a: DeviceOrganisationAlert, b: DeviceOrganisationAlert) => alphanumericSort(a?.criticity, b?.criticity)
      },
      subgroupings: {
        minContentWidth: SUBGROUPINGS_CHIP_GROUP_MIN_WIDTH,
        fixedFilters: subgroupingFilters.value,
        methodFilterRaw: (value: string | null, item: DeviceOrganisationInfos) => value ? item.subgroupings.some(subgrouping => subgrouping.id === value) : item.subgroupings.length === 0,
        sort: (a: unknown[], b: unknown[]) => a.length - b.length
      },
      ...Object.fromEntries(customProperties.value.map(property => [`meta.${property.code}`, {
        fixedFilters: property.useOnlyAllowedValues
          ? [{ value: null as string | null, text: "—" }, ...Object.keys(property.allowedValues).map(value => ({ value, text: value }))]
          : null,
        methodFilterRaw: (value: string | null, item: DeviceOrganisationInfos) => {
          const meta = item.meta[property.code] ?? null;
          if (property.useOnlyAllowedValues) {
            return (!Object.keys(property.allowedValues).includes(item.meta[property.code]) && !value) || meta === value;
          }
          return meta === value;
        },
        sort: (a: string, b: string) => alphanumericSort(a, b)
      }]))
    }));

    const tileWidth = computed((): number => TILE_WIDTH);

    const tileHeight = computed((): number => TILE_HEIGHT);

    const isSelected = (id: string): boolean => props.modelValue.includes(id);

    const tileTo = (item: DeviceOrganisationInfos): RouteLocationRaw | null => props.itemTo ? props.itemTo(item) : null;

    const onUpdateHeaders = (value: FSDataTableColumn[]): void => {
      headers.value = value;
    };

    const onSearch = async (value: string | null): Promise<void> => {
      await onUpdateSearch(value);
    };

    const onFilters = async (value: Parameters<typeof onUpdateFilters>[0]): Promise<void> => {
      await onUpdateFilters(value);
    };

    const onSortBy = async (value: FSDataTableOrder | null): Promise<void> => {
      await onUpdateSortBy(value);
    };

    const onRange = async (range: VirtualRange): Promise<void> => {
      await onUpdateRange(range);
    };

    // « Tout sélectionner » : en mode serveur, la liste demande d'abord les lignes qui lui manquent.
    const onSelectAll = async (): Promise<void> => {
      emit("update:modelValue", await selectAll());
    };

    // En mode serveur, la première requête attend la configuration, qui donne le tri enregistré (D37). En mode front,
    // la liste est déjà en route : elle trie en mémoire.
    const onConfigured = async (): Promise<void> => {
      isConfigured.value = true;
      if (!isClientMode) {
        await load();
      }
    };

    getManyCustomProperties({ entities: [PropertyEntity.Device, PropertyEntity.DeviceOrganisation] });
    if (!isClientMode) {
      getManyModels();
    }

    watch(() => props.groupBy, async (value) => {
      await onUpdateGroupBy(value);
    }, { immediate: true });

    // De nouveaux filtres du parent rechargent la liste. En mode front, la première fois aussi : elle n'attend pas la
    // configuration ; en mode serveur, si : c'est `load:configuration` qui lance le premier chargement.
    watch(() => props.deviceOrganisationFilters, async (next, previous) => {
      const isFirst = previous === undefined;
      if (isFirst ? isClientMode : isConfigured.value && !_.isEqual(next, previous)) {
        await load();
      }
    }, { immediate: true });

    // En mode serveur, « Connected only » est un filtre de l'API. En mode front, la liste le lit dans ce qu'elle a.
    watch(() => props.connectedOnly, async () => {
      if (!isClientMode && isConfigured.value) {
        await load();
      }
    });

    return {
      props,
      table,
      isClientMode,
      items,
      loading,
      search,
      filters,
      sortBy,
      customProperties,
      subgroupingMap,
      headersOptions,
      tileWidth,
      tileHeight,
      statusesPerPage,
      ConnectivityStatus,
      ColorEnum,
      connectivityColor,
      connectivityIcon,
      isSelected,
      tileTo,
      onUpdateHeaders,
      onSearch,
      onFilters,
      onSortBy,
      onRange,
      onSelectAll,
      onConfigured
    };
  }
});
</script>
