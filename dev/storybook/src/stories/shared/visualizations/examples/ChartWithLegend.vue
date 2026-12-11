<template>
  <FSChart
    :legendPosition="LegendPositions.Right"
    :option="option"
  >
    <template
      #legend
    >
      <FSCol
        align="center-center"
        gap="12px"
      >
        <FSRow
          v-for="item in legendItems"
          :key="item.label"
          align="center-left"
          gap="8px"
          width="hug"
        >
          <FSCard
            width="12px"
            height="12px"
            borderRadius="50%"
            variant="full"
            :color="item.color"
            :border="false"
          />
          <FSCol
            gap="0"
            width="hug"
          >
            <FSText
              font="text-overline"
            >
              {{ item.label }}
            </FSText>
            <FSText
              font="text-body"
            >
              {{ item.value }}
            </FSText>
          </FSCol>
        </FSRow>
      </FSCol>
    </template>
  </FSChart>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { EChartsOption } from "echarts";

import { LegendPositions } from "@dative-gpi/foundation-shared-visualization/models";

const option: EChartsOption = {
  tooltip: { trigger: "item" },
  series: [{
    type: "pie",
    radius: ["40%", "70%"],
    data: [
      { value: 1048, name: "Search Engine" },
      { value: 735, name: "Direct" },
      { value: 580, name: "Email" },
      { value: 484, name: "Union Ads" },
      { value: 300, name: "Video Ads" }
    ]
  }]
};

const legendItems = [
  { color: "#5470c6", label: "Search Engine", value: "1 048" },
  { color: "#91cc75", label: "Direct", value: "735" },
  { color: "#fac858", label: "Email", value: "580" },
  { color: "#ee6666", label: "Union Ads", value: "484" },
  { color: "#73c0de", label: "Video Ads", value: "300" }
];

export default defineComponent({
  name: "ChartWithLegend",
  setup() {
    return {
      LegendPositions,
      legendItems,
      option
    };
  }
});
</script>
