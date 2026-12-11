<template>
  <FSRow
    gap="40px"
  >
    <FSCol
      width="hug"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.fade-out-scrollable", "Scrollable content") }}
      </FSText>
      <FSCard
        width="150px"
      >
        <FSFadeOut
          height="200px"
        >
          <FSCol
            padding="4px"
          >
            <FSText
              v-for="index in 20"
              :key="index"
            >
              {{ $tr("ui.examples.item-number", "Item {0}", index) }}
            </FSText>
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSCol>
    <FSCol
      width="hug"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.fade-out-mask-height", "Taller mask") }}
      </FSText>
      <FSCard
        width="150px"
      >
        <FSFadeOut
          height="200px"
          maskHeight="128px"
        >
          <FSCol
            padding="4px"
          >
            <FSText
              v-for="index in 20"
              :key="index"
            >
              {{ $tr("ui.examples.item-number", "Item {0}", index) }}
            </FSText>
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSCol>
    <FSCol
      width="hug"
    >
      <FSText
        font="text-button"
      >
        {{ $tr("ui.examples.fade-out-small-content", "Content smaller than the container") }}
      </FSText>
      <FSCard
        width="150px"
      >
        <FSFadeOut
          height="200px"
        >
          <FSCol
            padding="4px"
          >
            <FSText
              v-for="index in 3"
              :key="index"
            >
              {{ $tr("ui.examples.item-number", "Item {0}", index) }}
            </FSText>
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSCol>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "FadeOutDefault"
});
</script>
