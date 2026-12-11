<template>
  <FSRow
    align="center-left"
  >
    <FSRow
      align="center-left"
      gap="12px"
      :wrap="false"
    >
      <FSIcon
        size="20px"
        icon="mdi-tools"
        :color="ColorEnum.Light"
      />
      <FSText
        font="text-body"
        :ellipsis="true"
        :color="ColorEnum.Light"
      >
        {{ $props.event.content }}
      </FSText>
      <FSMenu
        v-if="props.previousEvents.length"
        v-model="menu"
      >
        <template
          #activator="{ props: activatorProps }"
        >
          <FSButton
            v-bind="activatorProps"
            variant="icon"
            appendIcon="mdi-chevron-down"
            iconSize="16px"
            :color="lightColors.base"
            :label="previousEventsLabel"
          />
        </template>
        <FSCard
          :elevation="true"
          padding="16px"
        >
          <FSCol
            gap="12px"
          >
            <FSChatbotToolMessage
              v-for="(event, index) in allEvents"
              :key="index"
              :event="event"
            />
          </FSCol>
        </FSCard>
      </FSMenu>
    </FSRow>
  </FSRow>
</template>

<script lang="ts">
import { computed, defineComponent, type PropType, ref } from "vue";

import { useColors } from "@dative-gpi/foundation-shared-components/composables";
import { type ChatbotMessageEvent, ColorEnum } from "@dative-gpi/foundation-shared-components/models";

import FSButton from "@dative-gpi/foundation-shared-components/components/FSButton.vue";
import FSCard from "@dative-gpi/foundation-shared-components/components/FSCard.vue";
import FSIcon from "@dative-gpi/foundation-shared-components/components/FSIcon.vue";
import FSMenu from "@dative-gpi/foundation-shared-components/components/FSMenu.vue";
import FSText from "@dative-gpi/foundation-shared-components/components/FSText.vue";
import FSCol from "@dative-gpi/foundation-shared-components/components/FSCol.vue";
import FSRow from "@dative-gpi/foundation-shared-components/components/FSRow.vue";

export default defineComponent({
  name: "FSChatbotToolMessage",
  components: {
    FSButton,
    FSCard,
    FSIcon,
    FSMenu,
    FSText,
    FSCol,
    FSRow
  },
  props: {
    event: {
      type: Object as PropType<ChatbotMessageEvent>,
      required: true
    },
    // Tool messages received right before `event`, listed in a menu instead of the chat.
    previousEvents: {
      type: Array as PropType<ChatbotMessageEvent[]>,
      required: false,
      default: () => []
    }
  },
  setup(props) {
    const { getColors } = useColors();

    const lightColors = getColors(ColorEnum.Light);

    const menu = ref(false);

    const previousEventsLabel = computed(() => `+${props.previousEvents.length}`);

    const allEvents = computed(() => [...props.previousEvents, props.event]);

    return {
      props,
      menu,
      allEvents,
      lightColors,
      previousEventsLabel,
      ColorEnum
    };
  }
});
</script>
