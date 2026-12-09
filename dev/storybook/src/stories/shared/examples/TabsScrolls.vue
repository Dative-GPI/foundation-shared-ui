<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.tabs-in-fadeout", "Tabs in FadeOut") }}
    </FSText>
    <FSFadeOut
      height="200px"
    >
      <FSCol>
        <FSTabs
          v-model:tab="tab1"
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
        </FSTabs>
        <FSWindow
          :modelValue="tab1"
          width="100%"
        >
          <FSCol
            :value="0"
          >
            <FSText
              v-for="index in 50"
              :key="index"
            >
              Line {{ index }}
            </FSText>
          </FSCol>
          <FSCol
            :value="1"
          >
            <FSText
              v-for="index in 5"
              :key="index"
            >
              Line {{ index }}
            </FSText>
          </FSCol>
        </FSWindow>
      </FSCol>
    </FSFadeOut>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.fade-outs-in-tabs", "Fade outs in tabs") }}
    </FSText>
    <FSTabs
      v-model:tab="tab2"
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
    </FSTabs>
    <FSWindow
      :modelValue="tab2"
      width="100%"
    >
      <FSFadeOut
        :value="0"
        height="200px"
      >
        <FSCol>
          <FSText
            v-for="index in 50"
            :key="index"
          >
            Line {{ index }}
          </FSText>
        </FSCol>
      </FSFadeOut>
      <FSFadeOut
        :value="1"
        height="400px"
      >
        <FSFadeOut
          height="200px"
          style="min-height: 200px"
          :scrollOutside="false"
        >
          <FSCol>
            <FSText
              v-for="index in 80"
              :key="index"
            >
              Inside {{ index }}
            </FSText>
          </FSCol>
        </FSFadeOut>
        <FSCol>
          <FSText
            v-for="index in 80"
            :key="index"
          >
            Outside {{ index }}
          </FSText>
        </FSCol>
      </FSFadeOut>
    </FSWindow>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.slide-groups-in-tabs", "Slide groups in tabs") }}
    </FSText>
    <FSTabs
      v-model:tab="tab1"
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
    </FSTabs>
    <FSWindow
      v-model="tab1"
      width="100%"
    >
      <FSCol
        :value="0"
      >
        <FSSlideGroup
          :value="0"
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
          <FSButton
            :label="$tr('ui.examples.button-4', 'Button 4')"
          />
          <FSButton
            :label="$tr('ui.examples.button-5', 'Button 5')"
          />
          <FSButton
            :label="$tr('ui.examples.button-7', 'Button 7')"
          />
          <FSButton
            :label="$tr('ui.examples.button-8', 'Button 8')"
          />
          <FSButton
            :label="$tr('ui.examples.button-9', 'Button 9')"
          />
          <FSButton
            :label="$tr('ui.examples.button-10', 'Button 10')"
          />
          <FSButton
            :label="$tr('ui.examples.button-11', 'Button 11')"
          />
          <FSButton
            :label="$tr('ui.examples.button-12', 'Button 12')"
          />
          <FSButton
            :label="$tr('ui.examples.button-13', 'Button 13')"
          />
          <FSButton
            :label="$tr('ui.examples.button-14', 'Button 14')"
          />
        </FSSlideGroup>
      </FSCol>
      <FSSlideGroup
        :value="1"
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
        <FSButton
          :label="$tr('ui.examples.button-4', 'Button 4')"
        />
        <FSButton
          :label="$tr('ui.examples.button-5', 'Button 5')"
        />
        <FSButton
          :label="$tr('ui.examples.button-7', 'Button 7')"
        />
        <FSButton
          :label="$tr('ui.examples.button-8', 'Button 8')"
        />
        <FSButton
          :label="$tr('ui.examples.button-9', 'Button 9')"
        />
        <FSButton
          :label="$tr('ui.examples.button-10', 'Button 10')"
        />
        <FSButton
          :label="$tr('ui.examples.button-11', 'Button 11')"
        />
        <FSButton
          :label="$tr('ui.examples.button-12', 'Button 12')"
        />
        <FSButton
          :label="$tr('ui.examples.button-13', 'Button 13')"
        />
        <FSButton
          :label="$tr('ui.examples.button-14', 'Button 14')"
        />
        <FSButton
          :label="$tr('ui.examples.button-15', 'Button 15')"
        />
        <FSButton
          :label="$tr('ui.examples.button-16', 'Button 16')"
        />
        <FSButton
          :label="$tr('ui.examples.button-17', 'Button 17')"
        />
        <FSButton
          :label="$tr('ui.examples.button-18', 'Button 18')"
        />
        <FSButton
          :label="$tr('ui.examples.button-19', 'Button 19')"
        />
      </FSSlideGroup>
    </FSWindow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TabsScrolls",
  setup() {
    const tab1 = ref(0);
    const tab2 = ref(0);

    return {
      ColorEnum,
      tab1,
      tab2
    };
  }
});
</script>
