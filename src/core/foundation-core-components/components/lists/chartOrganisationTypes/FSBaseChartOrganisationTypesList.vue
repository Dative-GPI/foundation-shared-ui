<template>
  <FSDataTable
    defaultMode="iterator"
    :items="chartOrganisationTypes"
    :itemTo="props.itemTo"
    :loading="fetchingChartOrganisationTypes"
    :headersOptions="headersOptions"
    :tableCode="props.tableCode"
    :modelValue="props.modelValue"
    :selectable="props.selectable"
    :singleSelect="props.singleSelect"
    @update:modelValue="$emit('update:modelValue', $event)"
    v-bind="$attrs"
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
      #header.imageId-title
    >
      <FSIcon>
        mdi-panorama-variant-outline
      </FSIcon>
    </template>
    <template
      #item.icon="{ item }"
    >
      <FSIcon>
        {{ item.icon }}
      </FSIcon>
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
      #item.tags="{ item }"
    >
      <FSTagGroup
        variant="slide"
        :tags="item.tags"
        :showRemove="false"
      />
    </template>
    <template
      #item.chartType="{ item }"
    >
      <FSRow
        :wrap="false"
      >
        <FSIcon
          :icon="chartIcon(item.chartType)"
        />
        <FSText>
          {{ chartTypeLabel(item.chartType) }}
        </FSText>
      </FSRow>
    </template>
    <template
      #item.models="{ item }"
    >
      <FSTagGroup
        variant="slide"
        :tags="item.models.map((d: any) => d.label)"
        :showRemove="false"
      />
    </template>
    <template
      #item.tile="{ index, item, toggleSelect}"
    >
      <FSChartTileUI
        :key="index"
        :label="item.label"
        :category-label="item.chartCategoryLabel"
        :singleSelect="props.singleSelect"
        :selectable="props.selectable"
        :icon="item.icon"
        :scope="item.scope"
        :imageId="item.imageId"
        :type="item.chartType"
        :modelValue="isSelected(item.id)"
        @update:modelValue="toggleSelect(item)"
        :to="props.itemTo && props.itemTo(item)"
      />
    </template>
  </FSDataTable>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, watch } from "vue";
import type { RouteLocationRaw } from "vue-router";
import _ from "lodash";

import { ChartType } from "@dative-gpi/foundation-shared-domain/enums";
import { getEnumEntries } from "@dative-gpi/foundation-shared-domain/tools";
import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { chartTypeLabel, chartIcon } from "@dative-gpi/foundation-shared-components/tools";

import type { ModelInfos } from "@dative-gpi/foundation-core-domain/models";
import type { ChartOrganisationTypeFilters, ChartOrganisationTypeInfos } from "@dative-gpi/foundation-core-domain/models";
import { useChartOrganisationTypes } from "@dative-gpi/foundation-core-services/composables";

import FSChartTileUI from "@dative-gpi/foundation-shared-components/components/tiles/FSChartTileUI.vue";
import FSTagGroup from "@dative-gpi/foundation-shared-components/components/FSTagGroup.vue";
import FSImage from "@dative-gpi/foundation-shared-components/components/FSImage.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

import FSDataTable from "../FSDataTable.vue";

export default defineComponent({
  name: "FSBaseChartOrganisationTypesList",
  components: {
    FSChartTileUI,
    FSDataTable,
    FSTagGroup,
    FSImage,
    FSIcon,
    FSText,
    FSRow
  },
  props: {
    tableCode: {
      type: String as PropType<string | null>,
      required: false,
      default: null
    },
    chartOrganisationTypeFilters: {
      type: Object as PropType<ChartOrganisationTypeFilters | null>,
      required: false,
      default: null
    },
    itemTo: {
      type: Function as PropType<(item: ChartOrganisationTypeInfos) => RouteLocationRaw>,
      required: false
    },
    modelValue: {
      type: Array as PropType<string[]>,
      default: () => [],
      required: false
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
    }
  },
  emits: ["update:modelValue"],
  setup(props) {
    const { entities: chartOrganisationTypes, fetching: fetchingChartOrganisationTypes, getMany: getManyChartOrganisationTypes } = useChartOrganisationTypes();

    const headersOptions = computed(() => ({
      models: {
        fixedFilters: chartOrganisationTypes.value.map(c => c.models).reduce((acc, models) => {
          for (const m of models) {
            if (!acc.map((m) => m.id).includes(m.id)) {
              acc.push(m);
            }
          }
          return acc;
        }, []).map((m) =>  ({
          value: m.id,
          text: m.label
        })).concat({
          value: "",
          text: "--"
        }),
        methodFilter: (value: string, items: ModelInfos[]) => (items.length === 0 && value === "") || (items.length  > 0 && items.some(ml => ml.id === value))
      },
      chartType: {
        fixedFilters: getEnumEntries(ChartType).map(e => ({
          value: e.value,
          text: chartTypeLabel(e.value)
        })),
        methodFilter: (value: ChartType, item: ChartType) => value === item
      }
    }));
      
    const isSelected = (id: string): boolean => {
      return props.modelValue.includes(id);
    };

    const fetch = () =>{
      getManyChartOrganisationTypes(props.chartOrganisationTypeFilters);
    };

    watch(() => [props.chartOrganisationTypeFilters], (next, previous) => {
      if ((!next && !previous) || !_.isEqual(next, previous)) {
        fetch();
      }
    }, { immediate: true });

    return {
      props,
      fetchingChartOrganisationTypes,
      chartOrganisationTypes,
      headersOptions,
      ColorEnum,
      chartTypeLabel,
      isSelected,
      chartIcon
    };
  }
});
</script>