<template>
  <FSCard
    width="200px"
  >
    <FSFadeOut
      height="300px"
    >
      <FSCol
        padding="8px"
      >
        <FSText
          v-for="index in 5"
          :key="index"
        >
          {{ $tr("ui.examples.outer-item-number", "Outer item {0}", index) }}
        </FSText>
        <FSCard>
          <FSFadeOut
            maxHeight="150px"
          >
            <FSCol
              padding="8px"
            >
              <FSText
                v-for="index in 15"
                :key="index"
              >
                {{ $tr("ui.examples.inner-item-number", "Inner item {0}", index) }}
              </FSText>
            </FSCol>
          </FSFadeOut>
        </FSCard>
        <FSText
          v-for="index in 5"
          :key="`after-${index}`"
        >
          {{ $tr("ui.examples.outer-item-number", "Outer item {0}", index + 5) }}
        </FSText>
      </FSCol>
    </FSFadeOut>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "FadeOutNestedFadeOut"
});
</script>
