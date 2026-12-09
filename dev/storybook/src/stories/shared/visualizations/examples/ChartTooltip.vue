<template>
  <FSCard
    v-if="props.label"
    padding="16px"
    borderRadius="8px"
    :border="false"
    :elevation="true"
  >
    <FSCol
      gap="12px"
    >
      <FSRow
        align="center-left"
        gap="8px"
      >
        <FSCard
          width="12px"
          height="12px"
          borderRadius="3px"
          variant="full"
          :color="props.color"
          :border="false"
        />
        <FSText
          font="text-button"
        >
          {{ props.label }}
        </FSText>
      </FSRow>
      <FSText
        font="text-h2"
      >
        {{ props.value }} {{ props.unit }}
      </FSText>
      <FSProgressBar
        :modelValue="props.percentage"
        :min="0"
        :max="100"
        :showValue="false"
        :startColor="props.color"
        :endColor="props.color"
      />
    </FSCol>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ChartTooltip",
  props: {
    label: {
      type: String,
      required: true
    },
    value: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      default: ""
    },
    color: {
      type: String,
      default: "#5470c6"
    },
    percentage: {
      type: Number,
      default: 0
    }
  },
  setup(props) {
    return { props };
  }
});
</script>
