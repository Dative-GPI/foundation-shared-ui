<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.props-only-wrap-single-selection-not", "Props only, wrap, single selection, not required") }}
    </FSText>
    <FSOptionGroup
      optionPadding="4px 16px"
      :required="false"
      :values="values1"
      v-model="value1"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-slide-single-selection-required", "Props only, slide, single selection, required") }}
    </FSText>
    <FSOptionGroup
      variant="slide"
      :activeColor="ColorEnum.Success"
      :values="values2"
      v-model="value2"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-item-template-slide-multiple-selection", "Props & item template, slide, multiple selection, required") }}
    </FSText>
    <FSOptionGroup
      variant="slide"
      :activeColor="ColorEnum.Dark"
      :multiple="true"
      :values="values3"
      v-model="value3"
    >
      <template
        #item
      >
        <FSOptionItem
          appendIcon="mdi-ski-water"
        />
      </template>
    </FSOptionGroup>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.default-template-slide-single-selection-not", "Default template, slide, single selection, not required") }}
    </FSText>
    <FSOptionGroup
      padding="8px"
      gap="8px"
      :modelValue="value4"
    >
      <FSOptionItem
        v-for="signal in signals"
        :key="signal.id"
        :icon="signal.icon"
        :color="signalColor(signal.id)"
        @click="toggleSignal(signal.id)"
      />
    </FSOptionGroup>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-full-width", "Props only, full width") }}
    </FSText>
    <FSOptionGroup
      variant="fullwidth"
      :required="false"
      :values="values5"
      v-model="value5"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-border-color", "Props only, border color") }}
    </FSText>
    <FSOptionGroup
      :borderColor="ColorEnum.Dark"
      :values="values6"
      v-model="value6"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

const values1 = [...Array(10).keys()].map((i) => ({
  id: i.toString(),
  icon: `mdi-numeric-${i + 1}`
}));
const values2 = [...Array(6).keys()].map((i) => ({
  id: i.toString(),
  icon: `mdi-dice-${i + 1}-outline`
}));
const values3 = [...Array(6).keys()].map((i) => ({
  id: i.toString(),
  icon: `mdi-hexagon-slice-${i + 1}`
}));
const signals = [
  { id: "0", icon: "mdi-wifi-strength-off-outline" },
  { id: "1", icon: "mdi-wifi-strength-outline" },
  { id: "2", icon: "mdi-wifi-strength-1" },
  { id: "3", icon: "mdi-wifi-strength-2" },
  { id: "4", icon: "mdi-wifi-strength-3" },
  { id: "5", icon: "mdi-wifi-strength-4" }
];
const values5 = [
  { id: 0, label: "All notifications" },
  { id: 1, icon: "mdi-alert-circle-outline" },
  { id: 2, icon: "mdi-alert-outline" },
  { id: 3, icon: "mdi-information-outline" }
];
const values6 = [
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" }
];

export default defineComponent({
  name: "OptionGroupVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>(["0"]);
    const value4 = ref<string | null>("0");
    const value5 = ref<number | null>(null);
    const value6 = ref<string | null>("week");

    const signalColor = (id: string): ColorEnum => {
      return value4.value === id ? ColorEnum.Success : ColorEnum.Error;
    };

    const toggleSignal = (id: string): void => {
      value4.value = value4.value === id ? null : id;
    };

    return {
      ColorEnum,
      signals,
      value1,
      value2,
      value3,
      value4,
      value5,
      value6,
      values1,
      values2,
      values3,
      values5,
      values6,
      signalColor,
      toggleSignal
    };
  }
});
</script>
