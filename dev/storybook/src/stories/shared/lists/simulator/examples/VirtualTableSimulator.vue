<template>
  <FSCol
    gap="16px"
  >
    <FSRow>
      <FSButton
        :label="$tr('ui.simulator.front-mode', 'Front mode: 2,000 devices at once')"
        @click="start('client')"
      />
      <FSButton
        :label="$tr('ui.simulator.server-mode', 'Server mode: 50,000 devices by blocks')"
        @click="start('server')"
      />
    </FSRow>
    <FSRow>
      <FSButton
        :label="$tr('ui.simulator.first-row', 'Go to the first row')"
        @click="goTo(0)"
      />
      <FSButton
        :label="$tr('ui.simulator.middle-row', 'Go to the middle')"
        @click="goTo(middleIndex)"
      />
      <FSButton
        :label="$tr('ui.simulator.last-row', 'Go to the last row')"
        @click="goTo(lastIndex)"
      />
      <FSButton
        :label="$tr('ui.simulator.scroll-down', 'Scroll down 300 rows')"
        @click="scrollDown"
      />
      <FSButton
        :label="$tr('ui.simulator.drag-to-end', 'Drag the scrollbar to the end')"
        @click="dragToEnd"
      />
    </FSRow>
    <FSRow
      gap="24px"
      :wrap="false"
    >
      <SimulatedDevicesList
        ref="list"
        :key="run"
        :loadMode="loadMode"
        @update:range="onRange"
      />
      <FSCol
        width="220px"
      >
        <FSText>
          {{ $tr("ui.simulator.rendered-rows", "Rendered rows: {0}", renderedRows) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.requests", "Requests: {0}", requestsCount) }}
        </FSText>
        <FSCol
          role="log"
        >
          <FSText
            v-for="line in log"
            :key="line.id"
            :lineClamp="3"
          >
            {{ line.text }}
          </FSText>
        </FSCol>
      </FSCol>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { useSimulatedScroll } from "../simulatedScroll";
import { useSimulatedServer } from "../simulatedServer";
import SimulatedDevicesList from "./SimulatedDevicesList.vue";

const DEVICES_COUNT = { client: 2000, server: 50000 };
const LOG_LENGTH = 25;
// Un défilement de lecture (60 lignes par seconde), et une barre tirée jusqu'au bout en une seconde.
const READING = { rows: 300, duration: 5000 };
const DRAG_DURATION = 1000;

export default defineComponent({
  name: "VirtualTableSimulator",
  components: {
    SimulatedDevicesList
  },
  setup() {
    const { requests, restart } = useSimulatedServer();
    const { scroll, stop } = useSimulatedScroll(index => list.value?.scrollToIndex(index));

    const list = ref<InstanceType<typeof SimulatedDevicesList> | null>(null);
    const loadMode = ref<"client" | "server">("client");
    // Chaque scénario repart d'une liste neuve.
    const run = ref(0);
    const renderedRange = ref<VirtualRange | null>(null);

    const firstRendered = computed((): number => renderedRange.value?.first ?? 0);

    const lastIndex = computed((): number => DEVICES_COUNT[loadMode.value] - 1);

    const middleIndex = computed((): number => Math.floor(DEVICES_COUNT[loadMode.value] / 2));

    const renderedRows = computed((): string => renderedRange.value ? `${renderedRange.value.first + 1} to ${renderedRange.value.end}` : "-");

    const requestsCount = computed((): string => requests.value.length.toString());

    const log = computed(() => requests.value.slice(0, LOG_LENGTH).map(({ id, query, rows, duration }) => ({
      id,
      text: `GET ${query ? `?${query}` : "everything"}: ${rows == null ? "waiting" : `${rows} rows in ${duration} ms`}`
    })));

    const start = (mode: "client" | "server") => {
      stop();
      restart(DEVICES_COUNT[mode]);
      loadMode.value = mode;
      renderedRange.value = null;
      run.value++;
    };

    const goTo = async (index: number): Promise<void> => {
      stop();
      await list.value?.scrollToIndex(index);
    };

    const scrollDown = () => {
      scroll(firstRendered.value, Math.min(firstRendered.value + READING.rows, lastIndex.value), READING.duration);
    };

    const dragToEnd = () => {
      scroll(firstRendered.value, lastIndex.value, DRAG_DURATION);
    };

    const onRange = (range: VirtualRange) => {
      renderedRange.value = range;
    };

    start("client");

    return {
      list,
      loadMode,
      run,
      lastIndex,
      middleIndex,
      renderedRows,
      requestsCount,
      log,
      start,
      goTo,
      scrollDown,
      dragToEnd,
      onRange
    };
  }
});
</script>
