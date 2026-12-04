<template>
  <FSRow
    gap="16px"
    :wrap="false"
  >
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
      href="https://dative-gpi.com"
    >
      <FSSpan>
        {{ $tr("ui.examples.href", "Href") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
      :to="{ name: 'About' }"
    >
      <FSSpan>
        {{ $tr("ui.examples.router-link", "Router Link") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
      @click="onClick"
    >
      <template
        #default="{ contentVariant }"
      >
        <FSIcon
          icon="mdi-check"
          :variant="contentVariant"
          :color="ColorEnum.Error"
          size="16"
        />
        <FSSpan>
          {{ $tr("ui.examples.clicked-times", "Clicked {0} times", clicks) }}
        </FSSpan>
      </template>
    </FSCard>
    <FSCard
      :clickable="true"
      type="submit"
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
    >
      <FSIcon
        icon="mdi-check"
        size="16"
      />
      <FSSpan>
        {{ $tr("ui.examples.clickable-submit", "Clickable submit") }}
      </FSSpan>
    </FSCard>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "CardClickables",
  setup() {
    const clicks = ref(0);

    const onClick = (): void => {
      clicks.value++;
    };

    return {
      ColorEnum,
      clicks,
      onClick
    };
  }
});
</script>
