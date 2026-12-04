<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.primary-color-labels-only", "Primary color, labels only") }}
    </FSText>
    <FSTabs
      v-model:tab="tab2"
    >
      <FSTab
        :label="$tr('ui.examples.tab-1', 'Tab 1')"
        :value="0"
      />
      <FSTab
        :label="$tr('ui.examples.tab-2', 'Tab 2')"
        :value="1"
      />
      <FSTab
        :label="$tr('ui.examples.tab-3', 'Tab 3')"
        :value="2"
      />
      <FSTab
        :label="$tr('ui.examples.tab-4', 'Tab 4')"
        :value="3"
      />
      <FSTab
        :label="$tr('ui.examples.tab-5', 'Tab 5')"
        :value="4"
      />
    </FSTabs>
    <FSWindow
      v-model="tab2"
    >
      <FSCol
        v-for="arg in 5"
        :key="arg"
      >
        <FSCol>
          <FSText
            font="text-h1"
          >
            Tab {{ arg }}
          </FSText>
          <FSText
            font="text-body"
          >
            {{ $tr("ui.examples.lorem-ipsum-dolor-sit-amet-consectetur", "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam") }}
          </FSText>
        </FSCol>
      </FSCol>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.warning-color-labels-tags", "Warning color, labels & tags") }}
    </FSText>
    <FSTabs
      v-model:tab="tab3"
      :color="ColorEnum.Warning"
    >
      <FSTab
        :label="$tr('ui.examples.tab-1', 'Tab 1')"
        :value="1"
        tag="1"
      />
      <FSTab
        :label="$tr('ui.examples.tab-2', 'Tab 2')"
        :value="2"
        tag="2"
      />
      <FSTab
        :label="$tr('ui.examples.tab-3', 'Tab 3')"
        :value="3"
        tag="3"
      />
      <FSTab
        :label="$tr('ui.examples.tab-4', 'Tab 4')"
        :value="4"
        tag="4"
      />
      <FSTab
        :label="$tr('ui.examples.tab-5', 'Tab 5')"
        :value="5"
        tag="5"
      />
    </FSTabs>
    <FSWindow
      v-model="tab3"
    >
      <FSText
        v-for="arg in 5"
        :key="arg"
        :value="arg"
      >
        Tab {{ arg }}
      </FSText>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.error-color-prepend-icons-large-labels", "Error color, prepend icons & large labels") }}
    </FSText>
    <FSTabs
      v-model:tab="tab4"
      :color="ColorEnum.Error"
    >
      <FSTab
        :label="$tr('ui.examples.tab-with-a-really-really-long', 'Tab with a really really long name (and an icon) 1')"
        :value="0"
        prependIcon="mdi-numeric-1-circle-outline"
      />
      <FSTab
        :label="$tr('ui.examples.tab-with-a-really-really-long', 'Tab with a really really long name (and an icon) 2')"
        :value="1"
        prependIcon="mdi-numeric-2-circle-outline"
      />
      <FSTab
        :label="$tr('ui.examples.tab-with-a-really-really-long', 'Tab with a really really long name (and an icon) 3')"
        :value="2"
        prependIcon="mdi-numeric-3-circle-outline"
      />
      <FSTab
        :label="$tr('ui.examples.tab-with-a-really-really-long', 'Tab with a really really long name (and an icon) 4')"
        :value="3"
        prependIcon="mdi-numeric-4-circle-outline"
      />
      <FSTab
        :label="$tr('ui.examples.tab-with-a-really-really-long', 'Tab with a really really long name (and an icon) 5')"
        :value="4"
        prependIcon="mdi-numeric-5-circle-outline"
      />
    </FSTabs>
    <FSWindow
      v-model="tab4"
    >
      <FSText
        v-for="index in 5"
        :key="index"
      >
        Tab {{ index }}
      </FSText>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.success-color-prepend-icons-labels-tags", "Success color, prepend icons, labels, tags, append icons") }}
    </FSText>
    <FSTabs
      v-model:tab="tab5"
      :color="ColorEnum.Success"
    >
      <FSTab
        :value="0"
        prependIcon="mdi-numeric-1-circle-outline"
        appendIcon="mdi-dice-1-outline"
        tag="1"
      />
      <FSTab
        :value="1"
        :label="$tr('ui.examples.tab-2', 'Tab 2')"
        appendIcon="mdi-dice-2-outline"
        tag="2"
      />
      <FSTab
        :value="2"
        :label="$tr('ui.examples.tab-3', 'Tab 3')"
        prependIcon="mdi-numeric-3-circle-outline"
        tag="3"
      />
      <FSTab
        :value="3"
        :label="$tr('ui.examples.tab-4', 'Tab 4')"
        prependIcon="mdi-numeric-4-circle-outline"
        appendIcon="mdi-dice-4-outline"
      />
      <FSTab
        :value="4"
        :label="$tr('ui.examples.tab-5', 'Tab 5')"
        prependIcon="mdi-numeric-5-circle-outline"
        appendIcon="mdi-dice-5-outline"
        tag="5"
      />
    </FSTabs>
    <FSWindow
      v-model="tab5"
    >
      <FSText
        v-for="index in 5"
        :key="index"
      >
        Tab {{ index }}
      </FSText>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.buttons-after-tabs", "Buttons after tabs") }}
    </FSText>
    <FSTabs
      v-model:tab="tab6"
    >
      <FSTab
        :value="0"
        :label="$tr('ui.examples.tab-1', 'Tab 1')"
      />
      <FSTab
        :value="1"
        :label="$tr('ui.examples.tab-2', 'Tab 2')"
      />
      <FSTab
        :value="2"
        :label="$tr('ui.examples.tab-3', 'Tab 3')"
      />
      <FSTab
        :value="3"
        :label="$tr('ui.examples.tab-4-this-one-has-a', 'Tab 4, this one has a really long name. Like it is really long you know.')"
      />
      <FSTab
        :value="4"
        :label="$tr('ui.examples.tab-5-actually-this-one-is', 'Tab 5. Actually, this one is too, come to think of it')"
      />
      <FSRow
        padding="0 8px"
        :wrap="false"
      >
        <FSButton
          :label="$tr('ui.examples.button-1', 'Button 1')"
        />
        <FSButton
          :label="$tr('ui.examples.button-2', 'Button 2')"
        />
        <FSButton
          :label="$tr('ui.examples.button-3', 'Button 3')"
        />
      </FSRow>
    </FSTabs>
    <FSWindow
      v-model="tab6"
    >
      <FSText
        v-for="index in 5"
        :key="index"
      >
        Tab {{ index }}
      </FSText>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.buttons-outside-tabs", "Buttons outside tabs") }}
    </FSText>
    <FSRow
      padding="0 8px"
      :wrap="false"
    >
      <FSTabs
        v-model:tab="tab7"
      >
        <FSTab
          :value="0"
          :label="$tr('ui.examples.tab-1', 'Tab 1')"
        />
        <FSTab
          :value="1"
          :label="$tr('ui.examples.tab-2', 'Tab 2')"
        />
        <FSTab
          :value="2"
          :label="$tr('ui.examples.tab-3', 'Tab 3')"
        />
        <FSTab
          :value="3"
          :label="$tr('ui.examples.tab-4-this-one-has-a', 'Tab 4, this one has a really long name. Like it is really long you know.')"
        />
        <FSTab
          :value="4"
          :label="$tr('ui.examples.tab-5-actually-this-one-is', 'Tab 5. Actually, this one is too, come to think of it')"
        />
      </FSTabs>
      <FSButton
        :label="$tr('ui.examples.button-1', 'Button 1')"
      />
      <FSButton
        :label="$tr('ui.examples.button-2', 'Button 2')"
      />
      <FSButton
        :label="$tr('ui.examples.button-3', 'Button 3')"
      />
    </FSRow>
    <FSWindow
      v-model="tab7"
    >
      <FSText
        v-for="index in 5"
        :key="index"
      >
        Tab {{ index }}
      </FSText>
    </FSWindow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TabsVariations",
  setup() {
    const tab2 = ref(0);
    const tab3 = ref(2);
    const tab4 = ref(3);
    const tab5 = ref(0);
    const tab6 = ref(0);
    const tab7 = ref(0);

    return {
      ColorEnum,
      tab2,
      tab3,
      tab4,
      tab5,
      tab6,
      tab7
    };
  }
});
</script>
