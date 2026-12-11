<template>
  <!-- Sans reactiveSize, la taille n'est relue que si l'item est remplacé dans la liste. -->
  <FSVirtualCol
    :items="items"
    :itemHeight="itemHeight"
    :gap="10"
    :reactiveSize="true"
    height="500"
  >
    <template
      #item="{ item, height }"
    >
      <FSCard
        :height="height"
        width="100%"
        padding="0 12px"
        variant="standard"
      >
        <FSRow
          align="center-left"
          height="fill"
        >
          <FSText>
            {{ item.label }}
          </FSText>
          <FSButton
            :label="item.large ? $tr('ui.examples.collapse-item', 'Collapse {0}', item.label) : $tr('ui.examples.expand-item', 'Expand {0}', item.label)"
            @click="item.large = !item.large"
          />
        </FSRow>
      </FSCard>
    </template>
  </FSVirtualCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualColReactiveSize",
  setup() {
    const items = ref(Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: `Item ${index}`,
      large: false
    })));
    const itemHeight = (item: { large: boolean }) => item.large ? 100 : 50;

    return {
      items,
      itemHeight
    };
  }
});
</script>
