<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.tabs-with-error-on-window", "Tabs with error on window") }}
    </FSText>
    <FSButton
      @click="tab1 = 2"
    >
      {{ $tr("ui.examples.go-to-error-page", "Go to error page") }}
    </FSButton>
    <FSTabs
      v-model:tab="tab1"
    >
      <FSTab
        :value="0"
        :label="$tr('ui.examples.tab-1', 'Tab 1')"
        tag="1"
      />
      <FSTab
        :value="1"
        :label="$tr('ui.examples.tab-2', 'Tab 2')"
        tag="2"
      />
    </FSTabs>
    <FSWindow
      v-model="tab1"
      width="100%"
    >
      <FSText
        :value="0"
      >
        {{ $tr("ui.examples.this-tab-is-allowed", "This tab is allowed") }}
      </FSText>
      <FSText
        :value="1"
      >
        {{ $tr("ui.examples.this-tab-is-allowed-too", "This tab is allowed too") }}
      </FSText>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.window-has-no-child-and-thus", "Window has no child, and thus do not show the error message") }}
    </FSText>
    <FSTabs>
      <FSTab
        :value="0"
        :label="$tr('ui.examples.tab-1', 'Tab 1')"
        tag="1"
      />
      <FSTab
        :value="1"
        :label="$tr('ui.examples.tab-2', 'Tab 2')"
        tag="2"
      />
    </FSTabs>
    <FSWindow
      width="100%"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TabsErrors",
  setup() {
    const tab1 = ref(0);

    return {
      tab1
    };
  }
});
</script>
