<template>
  <FSCol
    gap="16px"
  >
    <FSRow>
      <FSButton
        :label="$tr('ui.simulator.front-mode', 'Front mode: 2,000 devices at once')"
        @click="start('client', 2000)"
      />
      <FSButton
        :label="$tr('ui.simulator.server-mode', 'Server mode: 50,000 devices by blocks')"
        @click="start('server', 50000)"
      />
      <FSButton
        :label="$tr('ui.simulator.server-mode-small', 'Server mode: 300 devices by blocks')"
        @click="start('server', 300)"
      />
      <FSButton
        :label="$tr('ui.simulator.empty-list', 'Server mode: empty list')"
        @click="start('server', 0)"
      />
    </FSRow>
    <FSRow>
      <FSButton
        :label="$tr('ui.simulator.normal-network', 'Normal server (0.5 s)')"
        @click="setNetwork('normal')"
      />
      <FSButton
        :label="$tr('ui.simulator.slow-network', 'Slow server (3 s)')"
        @click="setNetwork('slow')"
      />
      <FSButton
        :label="$tr('ui.simulator.irregular-network', 'Irregular server (0.1 s or 1.5 s)')"
        @click="setNetwork('irregular')"
      />
      <FSButton
        :label="$tr('ui.simulator.network-down', 'Server down')"
        @click="setNetwork('down')"
      />
      <FSButton
        :label="$tr('ui.simulator.add-devices', 'Add 5 devices at the top')"
        @click="addDevices(5)"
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
    <FSRow>
      <FSButton
        :label="$tr('ui.simulator.rename-middle-row', 'Rename the middle row')"
        @click="renameAt(middleIndex)"
      />
      <FSButton
        :label="$tr('ui.simulator.remove-next-row', 'Remove the row after the middle')"
        @click="removeAt(nextToMiddleIndex)"
      />
      <FSButton
        :label="$tr('ui.simulator.create-device', 'Create a device')"
        @click="create"
      />
    </FSRow>
    <FSRow>
      <FSButton
        v-if="isGrouped"
        :label="$tr('ui.simulator.ungroup', 'Do not group')"
        @click="toggleGroup"
      />
      <FSButton
        v-else
        :label="$tr('ui.simulator.group-by-model', 'Group by model')"
        @click="toggleGroup"
      />
      <FSButton
        :label="$tr('ui.simulator.leave-and-come-back', 'Leave the list and come back')"
        @click="comeBack"
      />
    </FSRow>
    <FSRow
      gap="24px"
      :wrap="false"
    >
      <SimulatedDevicesList
        ref="list"
        :key="run"
        v-model="selected"
        :tableCode="tableCode"
        :loadMode="loadMode"
        :groupBy="groupBy"
        @update:range="onRange"
        @update:rowsCount="onRowsCount"
        @update:loading="onLoading"
        @click:row="onClickRow"
      />
      <FSCol
        width="220px"
      >
        <FSText>
          {{ $tr("ui.simulator.network", "Server: {0}", network) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.table-state", "Table: {0}", tableState) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.rendered-rows", "Rendered rows: {0}", renderedRows) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.requests", "Requests: {0}", requestsCount) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.cancelled-requests", "Cancelled: {0}", cancelledCount) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.selected", "Selected: {0}", selectedCount) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.clicked-row", "Clicked row: {0}", clickedRow) }}
        </FSText>
        <FSText>
          {{ $tr("ui.simulator.notification", "Notification: {0}", notification) }}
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

import type { DeviceOrganisationInfos } from "@dative-gpi/foundation-core-domain/models";
import type { FSDataTableOrder } from "@dative-gpi/foundation-shared-components/models";
import type { VirtualRange } from "@dative-gpi/foundation-shared-components/utils";

import { createSimulatedTable, notifySimulatedDeviceAdd, notifySimulatedDeviceRemoval, notifySimulatedDeviceUpdate } from "../simulatedDevices";
import { useSimulatedScroll } from "../simulatedScroll";
import { useSimulatedServer, type SimulatedNetwork, type SimulatedRequest } from "../simulatedServer";
import SimulatedDevicesList from "./SimulatedDevicesList.vue";

const LOG_LENGTH = 25;
// Un défilement de lecture (60 lignes par seconde), et une barre tirée jusqu'au bout en une seconde.
const READING = { rows: 300, duration: 5000 };
const DRAG_DURATION = 1000;

const outcomeOf = ({ status, answer, duration }: SimulatedRequest): string => {
  switch (status) {
    case "waiting": return "waiting";
    case "answered": return `${answer} in ${duration} ms`;
    case "failed": return `failed in ${duration} ms`;
    case "cancelled": return `cancelled after ${duration} ms`;
  }
};

export default defineComponent({
  name: "VirtualTableSimulator",
  components: {
    SimulatedDevicesList
  },
  setup() {
    const { network, requests, restart, addDevices, renameDevice, createDevice, removeDevice } = useSimulatedServer();
    const { scroll, stop } = useSimulatedScroll(index => list.value?.scrollToIndex(index));

    const list = ref<InstanceType<typeof SimulatedDevicesList> | null>(null);
    const loadMode = ref<"client" | "server">("client");
    // Les lignes de la liste, après recherche et filtres : les boutons de navigation s'y déplacent.
    const rowsCount = ref(0);
    // La liste attend les premières lignes d'un chargement : la table l'annonce (`aria-busy`), sans rien afficher avant le
    // design.
    const isTableLoading = ref(false);
    // Chaque scénario repart d'une liste neuve.
    const run = ref(0);
    // Les réglages de la table, gardés d'un mode à l'autre et quand on revient sur la liste.
    const tableCode = createSimulatedTable();
    // Les équipements sont groupés par modèle.
    const groupBy = ref<FSDataTableOrder | null>(null);
    const renderedRange = ref<VirtualRange | null>(null);
    // Les ids sélectionnés, que la liste tient à jour.
    const selected = ref<string[]>([]);
    const clickedRow = ref("-");
    // La dernière notification envoyée aux listes ouvertes.
    const notification = ref("-");

    const firstRendered = computed((): number => renderedRange.value?.first ?? 0);

    const lastIndex = computed((): number => rowsCount.value - 1);

    const middleIndex = computed((): number => Math.floor(rowsCount.value / 2));

    const nextToMiddleIndex = computed((): number => middleIndex.value + 1);

    const selectedCount = computed((): string => selected.value.length.toString());

    const tableState = computed((): string => isTableLoading.value ? "loading" : "ready");

    const renderedRows = computed((): string => renderedRange.value ? `${renderedRange.value.first + 1} to ${renderedRange.value.end}` : "-");

    const requestsCount = computed((): string => requests.value.length.toString());

    const cancelledCount = computed((): string => requests.value.filter(request => request.status === "cancelled").length.toString());

    const log = computed(() => requests.value.slice(0, LOG_LENGTH).map(request => ({
      id: request.id,
      text: `GET ${request.label}: ${outcomeOf(request)}`
    })));

    const start = (mode: "client" | "server", count: number) => {
      stop();
      restart(count);
      loadMode.value = mode;
      renderedRange.value = null;
      selected.value = [];
      clickedRow.value = "-";
      notification.value = "-";
      run.value++;
    };

    // Ce que ferait un autre utilisateur : il renomme ou retire un équipement, et le hub prévient les listes ouvertes. Dans
    // les deux modes, la ligne change sur place ou disparaît, sans requête (D35 de la spec).
    const renameAt = (index: number) => {
      const device = list.value?.deviceAt(index);
      if (device) {
        const renamed = renameDevice(device.id);
        notifySimulatedDeviceUpdate(renamed);
        notification.value = `${device.label} renamed`;
      }
    };

    const removeAt = (index: number) => {
      const device = list.value?.deviceAt(index);
      if (device) {
        removeDevice(device.id);
        notifySimulatedDeviceRemoval(device.id);
        notification.value = `${device.label} removed`;
      }
    };

    // Un équipement créé en tête de la liste : la liste l'affiche, rangé selon le tri, sans rien redemander.
    const isGrouped = computed((): boolean => groupBy.value != null);

    const toggleGroup = () => {
      groupBy.value = groupBy.value ? null : { key: "modelLabel", order: "asc" };
    };

    // La liste est démontée, puis remontée : elle relit les réglages de sa table, comme en revenant sur la page.
    const comeBack = () => {
      run.value++;
    };

    const create = () => {
      const device = createDevice();
      notifySimulatedDeviceAdd(device);
      notification.value = `${device.label} created`;
    };

    const onClickRow = (device: DeviceOrganisationInfos) => {
      clickedRow.value = device.label;
    };

    const setNetwork = (value: SimulatedNetwork) => {
      network.value = value;
    };

    const goTo = async (index: number): Promise<void> => {
      stop();
      await list.value?.scrollToIndex(index);
    };

    // Sans s'arrêter au bout de la liste connue : la table ignore les lignes au-delà de la fin, et une liste dont le total
    // n'est pas encore arrivé s'allonge pendant le défilement.
    const scrollDown = () => {
      scroll(firstRendered.value, firstRendered.value + READING.rows, READING.duration);
    };

    const dragToEnd = () => {
      scroll(firstRendered.value, lastIndex.value, DRAG_DURATION);
    };

    const onRange = (range: VirtualRange) => {
      renderedRange.value = range;
    };

    const onRowsCount = (count: number) => {
      rowsCount.value = count;
    };

    const onLoading = (isLoading: boolean) => {
      isTableLoading.value = isLoading;
    };

    start("client", 2000);

    return {
      network,
      list,
      loadMode,
      run,
      tableCode,
      groupBy,
      isGrouped,
      toggleGroup,
      comeBack,
      lastIndex,
      middleIndex,
      nextToMiddleIndex,
      selected,
      selectedCount,
      clickedRow,
      notification,
      tableState,
      renderedRows,
      requestsCount,
      cancelledCount,
      log,
      start,
      setNetwork,
      addDevices,
      goTo,
      scrollDown,
      dragToEnd,
      onRange,
      onRowsCount,
      onLoading,
      onClickRow,
      renameAt,
      create,
      removeAt
    };
  }
});
</script>
