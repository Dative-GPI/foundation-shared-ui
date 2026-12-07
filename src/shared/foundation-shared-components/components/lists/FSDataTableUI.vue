<template>
  <FSCol
    gap="16px"
    style="position: relative;"
  >
    <FSRow
      v-if="props.showSearch || (!isMobileSized && ($slots['prepend-toolbar'] || $slots['toolbar'] || $slots['append-toolbar'])) || (!props.disableTable && !props.disableIterator)"
      align="top-left"
      :wrap="isMobileSized ? false : true"
      width="fill"
    >
      <slot
        v-if="!isMobileSized"
        name="prepend-toolbar"
      />
      <FSRow
        align="top-left"
      >
        <FSRow
          v-if="props.showSearch || $slots['toolbar']"
          align="bottom-left"
        >
          <template
            v-if="props.showSearch"
          >
            <FSSearchField
              v-if="props.showSearch"
              :hideHeader="true"
              v-model="search"
            />
            <FSButton
              v-if="filterableHeaders.length > 0"
              prependIcon="mdi-filter-variant"
              :variant="actualShowFilters ? 'full' : 'standard'"
              @click="actualShowFilters = !actualShowFilters"
            />
          </template>
          <slot
            v-if="!isMobileSized"
            name="toolbar"
          />
        </FSRow>
        <slot
          v-if="!isMobileSized"
          name="append-toolbar"
        />
      </FSRow>
      <template
        v-if="(!props.disableTable && !props.disableIterator)"
      >
        <FSRow
          align="top-right"
          width="hug"
          :wrap="false"
        >
          <FSOptionGroup
            v-if="!props.disableTable && !props.disableIterator"
            :values="modeOptions"
            :singleColor="true"
            :required="true"
            variant="slide"
            v-model="actualMode"
          />
        </FSRow>
      </template>
    </FSRow>
    <FSRow
      v-if="isMobileSized && ($slots['prepend-toolbar'] || $slots['toolbar'] || $slots['append-toolbar'])"
    >
      <FSSlideGroup>
        <slot
          name="prepend-toolbar"
        />
        <slot
          name="toolbar"
        />
        <slot
          name="append-toolbar"
        />
      </FSSlideGroup>
    </FSRow>
    <FSRow
      v-if="showFiltersRow"
      gap="16px"
    >
      <FSCol
        v-if="actualShowFilters && hasVisibleFilters"
        width="hug"
      >
        <FSRow
          gap="8px"
        >
          <FSFilterButton
            v-for="(header, index) in filterableHeaders"
            :key="index"
            :header="header"
            :filters="filters[header.value]"
            @update:filter="(value) => toggleFilter(header.value, value)"
          >
            <template
              #custom="{ filter, toggle, variant }"
            >
              <slot
                :name="`${filterSlot(header)}-custom`"
                v-bind="{ filter, toggle, variant }"
              />
            </template>
            <template
              #default="{ filter }"
            >
              <slot
                :name="filterSlot(header)"
                v-bind="{ filter }"
              />
            </template>
          </FSFilterButton>
        </FSRow>
      </FSCol>
      <FSDivider
        v-if="showFiltersDivider"
        :size="['30px', '24px']"
        :vertical="true"
      />
      <FSCol>
        <FSRow
          gap="8px"
        >
          <FSChip
            v-if="actualShowFilters && resetable"
            variant="standard"
            :label="$tr('data-table.reset-filters', 'Reset')"
            :height="['30px', '24px']"
            :color="ColorEnum.Error"
            :clickable="true"
            @click="resetFilter"
          />
          <FSHiddenButton
            v-if="actualMode === 'table' && hiddenHeaders.length > 0"
            :headers="hiddenHeaders"
            :color="props.color"
            @update:show="(value) => updateHeader(value, 'hidden', false)"
          />
        </FSRow>
      </FSCol>
    </FSRow>
    <template
      v-if="actualMode === 'table'"
    >
      <v-data-table
        v-if="!isExtraSmall"
        loadingText=""
        :selectStrategy="props.singleSelect ? 'single' : 'all'"
        :groupBy="vuetifyGroupBy"
        :headers="extraHeaders.concat(visibleHeaders)"
        :sortBy="vuetifySortBy"
        :itemsPerPage="actualRowsPerPage"
        :selectable="props.selectable"
        :hover="!props.sortDraggable"
        :itemValue="props.itemValue"
        :loading="props.loading"
        :rowProps="rowProps"
        :fixedHeader="true"
        :items="filteredItems"
        :multiSort="false"
        :page="actualPage"
        :class="classes"
        :style="style"
        :modelValue="props.modelValue"
        @auxclick:row="onClickLibrary.row"
        @click:row="onClickLibrary.row"
        @update:sortBy="actualSortBy = $event ? $event[0] : null"
        @dragover.prevent
        @drop:row="(event: DragEvent, row: any) => onDrop(event, row, 'tr.v-data-table__tr')"
        @dragover="onDragOver($event, 'tr.v-data-table__tr', 'tbody')"
        @dragleave="onDragLeave"
      >
        <template
          #no-data
        >
          <FSText
            font="text-overline"
          >
            {{ $tr("ui.common.no-data", "No data") }}
          </FSText>
        </template>
        <template
          #header.data-table-select="headerDataTableSelectProps"
        >
          <FSRow
            v-if="!props.singleSelect"
            class="fs-data-table-select"
            align="bottom-center"
            width="hug"
          >
            <FSCheckbox
              :indeterminate="headerDataTableSelectProps.someSelected && !headerDataTableSelectProps.allSelected"
              :modelValue="headerDataTableSelectProps.allSelected"
              @update:modelValue="toggleSelectAll(headerDataTableSelectProps.allSelected)"
            />
          </FSRow>
        </template>
        <template
          #item.data-table-select="itemDataTableSelectProps"
        >
          <FSRow
            class="fs-data-table-select"
            align="bottom-center"
            width="hug"
          >
            <FSCheckbox
              :modelValue="props.modelValue.includes(itemDataTableSelectProps.item[props.itemValue])"
              @update:modelValue="toggleSelect(itemDataTableSelectProps.item)"
            />
          </FSRow>
        </template>
        <template
          #item.data-table-draggable="itemDataTableDraggableProps"
        >
          <FSDraggable
            elementSelector="tr.v-data-table__tr"
            :disabled="draggableDisabled"
            :item="itemDataTableDraggableProps"
            @update:dragend="(event, dragged) => onDragEnd(event, dragged, 'tbody')"
          >
            <FSRow
              class="fs-data-table-draggable"
              align="bottom-center"
              width="hug"
            >
              <FSIcon
                size="l"
              >
                mdi-drag-vertical
              </FSIcon>
            </FSRow>
          </FSDraggable>
        </template>
        <template
          #header.data-table-group="headerDataTableGroupProps"
        >
          <slot
            name="header.data-table-group"
            v-bind="headerDataTableGroupProps"
          />
        </template>
        <template
          #item.data-table-group="itemDataTableGroupProps"
        >
          <slot
            name="item.data-table-group"
            v-bind="itemDataTableGroupProps"
          />
        </template>
        <template
          #group-header="groupHeaderProps"
        >
          <template
            :ref="() => { if (!groupHeaderProps.isGroupOpen(groupHeaderProps.item)) { groupHeaderProps.toggleGroup(groupHeaderProps.item) } }"
          />
          <tr
            class="fs-data-table-group-header"
          >
            <td />
            <td
              class="fs-data-table-group-header"
              :colspan="extraHeaders.concat(visibleHeaders).length + 1"
            >
              <slot
                name="group-header"
                v-bind="{ ...groupHeaderProps, toggleSelectGroup }"
              >
                <FSCard
                  padding="12px 16px"
                >
                  <FSRow
                    align="center-left"
                    width="hug"
                  >
                    <FSCheckbox
                      v-if="props.selectable"
                      :modelValue="groupHeaderProps.item.items.every((item) => props.modelValue.includes(item.key))"
                      :indeterminate="props.modelValue.some((id) => groupHeaderProps.item.items.some((item) => item.key === id)) && !groupHeaderProps.item.items.every((item) => props.modelValue.includes(item.key))"
                      @update:modelValue="toggleSelectGroup(groupHeaderProps.item)"
                    />
                    <FSText>
                      <slot
                        name="group-header-title"
                        v-bind="groupHeaderProps"
                      >
                        {{ groupHeaderProps.item.value }}
                      </slot>
                    </FSText>
                  </FSRow>
                </FSCard>
              </slot>
            </td>
          </tr>
        </template>
        <template
          v-for="(header, index) in headersSlots"
          #[header.slotName]="headerSlotNameProps"
        >
          <slot
            :name="header.slotName"
            v-bind="headerSlotNameProps"
          >
            <FSRow
              align="center-left"
              :wrap="false"
              :key="index"
            >
              <slot
                :name="`${header.slotName}-prepend`"
              />
              <slot
                :name="`${header.slotName}-title`"
              >
                <FSText>
                  {{ header.text }}
                </FSText>
              </slot>
              <slot
                :name="`${header.slotName}-append`"
              />
              <FSRow
                align="center-right"
                :wrap="false"
              >
                <slot
                  :name="`${header.slotName}-configuration`"
                >
                  <FSHeaderButton
                    :first="index === 0"
                    :last="index === headersSlots.length - 1"
                    @update:hide="updateHeader(header, 'hidden', !header.hidden)"
                    @update:left="updateHeader(header, 'index', -1)"
                    @update:right="updateHeader(header, 'index', 1)"
                  />
                  <FSButton
                    v-if="header.sortable"
                    variant="icon"
                    :color="sortColor(header, headerSlotNameProps)"
                    :icon="sortIcon(header, headerSlotNameProps)"
                    @click="toggleSort(header)"
                  />
                </slot>
              </FSRow>
            </FSRow>
          </slot>
        </template>
        <template
          v-for="item in itemsSlots"
          #[item.slotName]="itemSlotNameProps"
        >
          <div
            class="fs-td-color"
          >
            <slot
              :name="item.slotName"
              v-bind="itemSlotNameProps"
            >
              <FSRow
                align="center-left"
              >
                <FSSpan
                  font="text-overline"
                >
                  {{ itemSlotNameProps.item[item.value] }}
                </FSSpan>
              </FSRow>
            </slot>
          </div>
        </template>
        <template
          #bottom
        >
          <FSRow
            class="fs-data-table-footer"
            align="center-right"
            padding="16px"
            gap="24px"
          >
            <template
              v-if="modelValue.length"
            >
              <template
                v-if="modelValue.length >= filteredItems.length"
              >
                <FSRow
                  gap="2px"
                >
                  <FSText
                    font="text-button"
                  >
                    {{ $tr("data-table.all-selected-bold", "Warning:") }}
                  </FSText>
                  <FSText>
                    {{ $tr("data-table.all-selected-regular", "All elements selected") }}
                  </FSText>
                </FSRow>
              </template>
              <template
                v-else
              >
                <FSRow>
                  <FSText>
                    {{ $tr("data-table.some-selected", "{0} element(s) selected", props.modelValue.length.toString()) }}
                  </FSText>
                </FSRow>
              </template>
            </template>
            <FSRow
              align="center-right"
              width="hug"
              :wrap="false"
            >
              <FSText
                font="text-overline"
              >
                {{ $tr("data-table.rows-per-page", "Rows per page") }}
              </FSText>
              <FSSelectField
                class="fs-data-table-rows-per-page fs-small-input"
                :clearable="false"
                :hideHeader="true"
                :items="rowsPerPageOptions"
                v-model="actualRowsPerPage"
              />
            </FSRow>
            <FSToggleSet
              v-if="actualRowsPerPage !== -1"
              class="fs-data-table-pagination fs-small-input"
              variant="slide"
              :values="pageOptions"
              :required="true"
              v-model="actualPage"
            />
          </FSRow>
        </template>
        <template
          v-for="(_, name) in forwardedSlots"
          #[name]="nameProps"
        >
          <slot
            :name="name"
            v-bind="nameProps"
          />
        </template>
      </v-data-table>
      <v-data-iterator
        v-else
        class="fs-data-table-iterator"
        :itemsPerPage="actualRowsPerPage"
        :loading="props.loading"
        :items="filteredItems"
        :page="actualPage"
      >
        <template
          #loader
        >
          <v-progress-linear
            height="2"
            :indeterminate="true"
          />
        </template>
        <template
          #no-data
        >
          <FSText
            font="text-overline"
          >
            {{ $tr("ui.common.no-data", "No data") }}
          </FSText>
        </template>
        <template
          #default="{ items }"
        >
          <FSCol
            class="fs-data-iterator-container"
            width="fill"
          >
            <FSDraggable
              v-for="(item, index) in items"
              elementSelector=".fs-draggable-item"
              :disabled="draggableDisabled"
              :item="{ ...item, index }"
              :key="index"
              @update:dragend="(event: DragEvent, dragged: HTMLElement) => onDragEnd(event, dragged, '.fs-data-iterator-container')"
              @dragover="(event: DragEvent) => onDragOver(event, '.fs-draggable-item', '.fs-data-iterator-container')"
              @drop="(event: DragEvent) => onDrop(event, item, '.fs-draggable-item')"
              @dragleave="onDragLeave"
              @dragover.prevent
            >
              <slot
                name="item.iterator"
                v-bind="{ item, index }"
              >
                <FSDataIteratorItem
                  v-if="item.type === 'item'"
                  :leftColor="props.rowColor ? props.rowColor(item.raw) : null"
                  :headers="visibleHeaders.filter(h => h.value == null || !props.sneakyHeaders.includes(h.value))"
                  :selectable="props.selectable"
                  :singleSelect="props.singleSelect"
                  :to="props.itemTo && props.itemTo(item.raw)"
                  :bottomColor="props.color"
                  :item="item.raw"
                  :key="index"
                  :modelValue="props.modelValue.includes(item.raw[props.itemValue])"
                  @update:modelValue="toggleSelect(item.raw)"
                  v-bind="onClickLibrary.clickable ? {
                    onClick: (event: MouseEvent) => onClickLibrary.mobile(event, item),
                    onAuxclick: (event: MouseEvent) => onClickLibrary.mobile(event, item)
                  } : {}"
                >
                  <template
                    #item.top="itemTopProps"
                  >
                    <slot
                      name="item.top"
                      v-bind="itemTopProps"
                    />
                  </template>
                  <template
                    v-for="item in itemsSlots"
                    #[item.slotName]="itemSlotNameProps"
                  >
                    <slot
                      :name="item.slotName"
                      v-bind="itemSlotNameProps"
                    >
                      <FSSpan
                        font="text-overline"
                      >
                        {{ itemSlotNameProps.item[item.value] }}
                      </FSSpan>
                    </slot>
                  </template>
                  <template
                    #item.bottom="itemBottomProps"
                  >
                    <slot
                      name="item.bottom"
                      v-bind="itemBottomProps"
                    />
                  </template>
                </FSDataIteratorItem>
              </slot>
            </FSDraggable>
          </FSCol>
        </template>
        <template
          #footer
        >
          <FSRow
            class="fs-data-table-footer"
            align="center-right"
            padding="16px"
            gap="24px"
          >
            <template
              v-if="modelValue.length"
            >
              <template
                v-if="modelValue.length >= filteredItems.length"
              >
                <FSRow
                  gap="2px"
                >
                  <FSText
                    font="text-button"
                  >
                    {{ $tr("data-table.all-selected-bold", "Warning:") }}
                  </FSText>
                  <FSText>
                    {{ $tr("data-table.all-selected-regular", "All elements selected") }}
                  </FSText>
                </FSRow>
              </template>
              <template
                v-else
              >
                <FSRow>
                  <FSText>
                    {{ $tr("data-table.some-selected", "{0} element(s) selected", props.modelValue.length.toString()) }}
                  </FSText>
                </FSRow>
              </template>
            </template>
            <FSRow
              align="center-right"
              :wrap="false"
            >
              <FSText
                font="text-overline"
              >
                {{ $tr("data-table.rows-per-page", "Rows per page") }}
              </FSText>
              <FSRow
                width="120px"
              >
                <FSSelectField
                  class="fs-data-table-rows-per-page fs-small-input"
                  :clearable="false"
                  :hideHeader="true"
                  :items="rowsPerPageOptions"
                  v-model="actualRowsPerPage"
                />
              </FSRow>
            </FSRow>
            <FSToggleSet
              v-if="actualRowsPerPage !== -1"
              class="fs-data-table-pagination fs-small-input"
              variant="slide"
              :values="pageOptions"
              :required="true"
              v-model="actualPage"
            />
          </FSRow>
        </template>
      </v-data-iterator>
    </template>
    <template
      v-else
    >
      <v-data-iterator
        class="fs-data-table-iterator"
        :loading="props.loading"
        :itemsPerPage="size"
        :items="filteredItems"
      >
        <template
          #loader
        >
          <v-progress-linear
            height="2"
            :indeterminate="true"
          />
        </template>
        <template
          #no-data
        >
          <FSText
            font="text-overline"
          >
            {{ $tr("ui.common.no-data", "No data") }}
          </FSText>
        </template>
        <template
          #default="{ items }"
        >
          <FSRow
            width="hug"
            class="fs-data-iterator-container"
            :gap="props.tileGap"
          >
            <FSDraggable
              v-for="(item, index) in items.filter((item) => item.type === 'item')"
              elementSelector=".fs-draggable-item"
              :disabled="draggableDisabled"
              :item="{ ...item, index }"
              :key="index"
              @update:dragend="(event: DragEvent, dragged: HTMLElement) => onDragEnd(event, dragged, '.fs-data-iterator-container')"
              @dragover="(event: DragEvent) => onDragOver(event, '.fs-draggable-item', '.fs-data-iterator-container')"
              @drop="(event: DragEvent) => onDrop(event, item, '.fs-draggable-item')"
              @dragleave="onDragLeave"
              @dragover.prevent
            >
              <slot
                name="item.tile"
                v-bind="{ index, item: item.raw, toggleSelect }"
              >
                <FSDataIteratorItem
                  :leftColor="props.rowColor ? props.rowColor(item.raw) : null"
                  :headers="visibleHeaders.filter(h => h.value == null || !props.sneakyHeaders.includes(h.value))"
                  :selectable="props.selectable"
                  :singleSelect="props.singleSelect"
                  :to="props.itemTo && props.itemTo(item.raw)"
                  :bottomColor="props.color"
                  :item="item.raw"
                  :key="index"
                  :modelValue="props.modelValue.includes(item.raw[props.itemValue])"
                  @update:modelValue="toggleSelect(item.raw)"
                  v-bind="onClickLibrary.clickable ? {
                    onClick: (event: MouseEvent) => onClickLibrary.mobile(event, item),
                    onAuxclick: (event: MouseEvent) => onClickLibrary.mobile(event, item)
                  } : {}"
                >
                  <template
                    #item.top="itemTopProps"
                  >
                    <slot
                      name="item.top"
                      v-bind="itemTopProps"
                    />
                  </template>
                  <template
                    v-for="item in itemsSlots"
                    #[item.slotName]="itemSlotNameProps"
                  >
                    <slot
                      :name="item.slotName"
                      v-bind="itemSlotNameProps"
                    >
                      <FSSpan
                        font="text-overline"
                      >
                        {{ itemSlotNameProps.item[item.value] }}
                      </FSSpan>
                    </slot>
                  </template>
                  <template
                    #item.bottom="itemBottomProps"
                  >
                    <slot
                      name="item.bottom"
                      v-bind="itemBottomProps"
                    />
                  </template>
                </FSDataIteratorItem>
              </slot>
            </FSDraggable>
          </FSRow>
        </template>
      </v-data-iterator>
    </template>
    <div
      class="fs-data-table-intersection"
      :id="elementId"
    /> 
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, nextTick, onMounted, onUnmounted, type PropType, type Ref, ref, type Slot, type StyleValue, watch } from "vue";
import { useRouter, type RouteLocationRaw } from "vue-router";

import { type ColorBase, ColorEnum, type FSDataTableColumn, type FSDataTableFilter, type FSDataTableOrder, type FSToggle } from "@dative-gpi/foundation-shared-components/models";
import { useBreakpoints, useColors, useSlots } from "@dative-gpi/foundation-shared-components/composables";
import { useTranslations as useTranslationsProvider } from "@dative-gpi/bones-ui/composables";
import { useRouting } from "@dative-gpi/foundation-shared-services/composables";
import { uuidv4 } from "@dative-gpi/bones-ui/tools/uuid"

import { alphanumericSort, containsSearchTerm, sizeToVar } from "../../utils";
import { toVuetify } from "../../utils/vuetify";

import FSDataIteratorItem from "./FSDataIteratorItem.vue";
import FSSearchField from "../fields/FSSearchField.vue";
import FSSelectField from "../fields/FSSelectField.vue";
import FSFilterButton from "./FSFilterButton.vue";
import FSHiddenButton from "./FSHiddenButton.vue";
import FSHeaderButton from "./FSHeaderButton.vue";
import FSOptionGroup from "../FSOptionGroup.vue";
import FSSlideGroup from "../FSSlideGroup.vue";
import FSToggleSet from "../FSToggleSet.vue";
import FSDraggable from "./FSDraggable.vue";
import FSCheckbox from "../FSCheckbox.vue";
import FSDivider from "../FSDivider.vue";
import FSButton from "../FSButton.vue";
import FSCard from "../FSCard.vue";
import FSChip from "../FSChip.vue";
import FSIcon from "../FSIcon.vue";
import FSSpan from "../FSSpan.vue";
import FSText from "../FSText.vue";
import FSRow from "../FSRow.vue";
import FSCol from "../FSCol.vue";

export default defineComponent({
  name: "FSDataTableUI",
  components: {
    FSDataIteratorItem,
    FSFilterButton,
    FSHiddenButton,
    FSHeaderButton,
    FSSearchField,
    FSSelectField,
    FSOptionGroup,
    FSSlideGroup,
    FSDraggable,
    FSToggleSet,
    FSCheckbox,
    FSDivider,
    FSButton,
    FSCard,
    FSChip,
    FSIcon,
    FSSpan,
    FSText,
    FSRow,
    FSCol
  },
  props: {
    headers: {
      type: Array as PropType<FSDataTableColumn[]>,
      required: true
    },
    showFilters: {
      type: Boolean,
      required: false,
      default: false
    },
    filters: {
      type: Object as PropType<{ [key: string]: FSDataTableFilter[] }>,
      required: false,
      default: () => ({})
    },
    sneakyHeaders: {
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    },
    items: {
      type: Array as PropType<any[]>,
      required: true
    },
    itemValue: {
      type: String,
      required: false,
      default: "id"
    },
    itemTo: {
      type: [Function, null] as PropType<((item: any) => RouteLocationRaw) | null>,
      required: false,
      default: null
    },
    ["onClick:row"]: {
      type: [Function, null] as PropType<((item: any) => void) | null>,
      required: false,
      default: null
    },
    rowsPerPage: {
      type: Number,
      required: false,
      default: 10
    },
    page: {
      type: Number,
      required: false,
      default: 1
    },
    groupBy: {
      type: Object as PropType<FSDataTableOrder | null>,
      required: false,
      default: null
    },
    sortBy: {
      type: Object as PropType<FSDataTableOrder | null>,
      required: false,
      default: null
    },
    modelValue: {
      type: Array as PropType<string[]>,
      required: false,
      default: () => []
    },
    color: {
      type: String as PropType<ColorEnum>,
      required: false,
      default: ColorEnum.Primary
    },
    selectable: {
      type: Boolean,
      required: false,
      default: true
    },
    showSearch: {
      type: Boolean,
      required: false,
      default: true
    },
    noSearch: {
      type: Boolean,
      required: false,
      default: false
    },
    singleSelect: {
      type: Boolean,
      required: false,
      default: false
    },
    selectedOnly: {
      type: Boolean,
      required: false,
      default: false
    },
    loading: {
      type: Boolean,
      required: false,
      default: false
    },
    mode: {
      type: String as PropType<"table" | "iterator">,
      required: false,
      default: "table"
    },
    disableTable: {
      type: Boolean,
      required: false,
      default: false
    },
    disableIterator: {
      type: Boolean,
      required: false,
      default: false
    },
    sizeIterator: {
      type: Number,
      required: false,
      default: 20
    },
    sortDraggable: {
      type: Boolean,
      required: false,
      default: false
    },
    includeDraggable: {
      type: Boolean,
      required: false,
      default: false
    },
    rowColor: {
      type: [Function, null] as PropType<((item: any) => ColorBase) | null>,
      required: false,
      default: null
    },
    rowGap: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: "0"
    },
    rowBorderRadius: {
      type: [String, Number],
      required: false,
      default: "4px"
    },
    tileGap: {
      type: [Array, String, Number] as PropType<string[] | number[] | string | number | null>,
      required: false,
      default: "12px"
    },
  },
  emits: ["update:modelValue", "update:headers", "update:search", "update:showFilters", "update:filters", "update:mode", "update:sortBy", "update:rowsPerPage", "update:page", "update:include", "update:items", "click:row"],
  setup(props, { emit }) {
    const { isExtraSmall, isMobileSized } = useBreakpoints();
    const { handleRoutingEvent } = useRouting();
    const { $tr } = useTranslationsProvider();
    const { getColors } = useColors();
    const router = useRouter();

    const backgrounds = getColors(ColorEnum.Background);
    const lights = getColors(ColorEnum.Light);

    const filters = ref<{ [key: string]: FSDataTableFilter[] }>({});
    const search: Ref<string | null> = ref(null);
    const actualRowsPerPage = ref(props.rowsPerPage);
    const actualSortBy = ref(props.sortBy);
    const actualMode = ref(props.disableTable ? "iterator" : props.disableIterator ? "table" : props.mode);
    const actualPage = ref(props.page);
    const actualShowFilters = ref(props.showFilters);
    const resetable = ref(false);

    const intersectionObserver = ref<IntersectionObserver | null>(null);
    const size = ref(props.sizeIterator);

    const elementId = `id${uuidv4()}`;

    const modeOptions: FSToggle[] = [
      { id: "iterator", prependIcon: "mdi-view-grid-outline" },
      { id: "table", prependIcon: "mdi-format-list-bulleted" }
    ];

    const rowsPerPageOptions: { id: number, label: string }[] = [
      { id: 5, label: "5" },
      { id: 10, label: "10" },
      { id: 30, label: "30" },
      { id: -1, label: $tr("ui.common.all", "All") }
    ];

    const showFiltersRow = computed((): boolean => {
      switch (actualMode.value) {
        case "iterator": {
          return (props.showSearch && actualShowFilters.value && filterableHeaders.value.length > 0);
        }
        case "table": {
          return (props.showSearch && actualShowFilters.value && filterableHeaders.value.length > 0) || hiddenHeaders.value.length > 0;
        }
      }
    });

    const hasVisibleFilters = computed((): boolean => {
      return filterableHeaders.value.some((header) => !hiddenHeaders.value.includes(header));
    });

    const showFiltersDivider = computed((): boolean => {
      switch (actualMode.value) {
        case "iterator": {
          return resetable.value;
        }
        case "table": {
          return resetable.value || (hiddenHeaders.value.length > 0 && hasVisibleFilters.value);
        }
      }
      
    });

    const forwardedSlots = computed((): { [label: string]: Slot<any> } => {
      const slots = { ...useSlots().slots };
      delete slots["toolbar"];
      delete slots["no-data"];
      delete slots["header.data-table-select"];
      delete slots["item.data-table-select"];
      delete slots["header.data-table-draggable"];
      delete slots["item.data-table-draggable"];
      delete slots["header.data-table-group"];
      delete slots["item.data-table-group"];
      delete slots["group-header"];
      delete slots["group-header-title"];
      delete slots["bottom"];
      for (const header of filterableHeaders.value) {
        delete slots[filterSlot(header)];
      }
      for (const header of headersSlots.value) {
        delete slots[header.slotName!];
        delete slots[header.slotName + "-prepend"];
        delete slots[header.slotName + "-title"];
        delete slots[header.slotName + "-append"];
        delete slots[header.slotName + "-configuration"];
      }
      for (const item of itemsSlots.value) {
        delete slots[item.slotName!];
      }
      return slots;
    });

    const style = computed((): StyleValue => ({
      "--fs-data-table-background-color": backgrounds.base,
      "--fs-data-table-border-color": lights.base,
      "--fs-data-table-row-gap": sizeToVar(props.rowGap)
    }));

    const classes = computed((): string[] => {
      const classNames = ["fs-data-table"];
      if (props.groupBy) {
        classNames.push("fs-data-table-grouped");
      }
      return classNames;
    });

    const extraHeaders = computed((): any[] => {
      const extra: { key: string, width: string }[] = [];
      if (props.groupBy) {
        extra.push({
          key: "data-table-group",
          width: "0%"
        });
      }
      if (props.sortDraggable || props.includeDraggable) {
        extra.push({
          key: "data-table-draggable",
          width: "0%"
        });
      }
      if (props.selectable) {
        extra.push({
          key: "data-table-select",
          width: "0%"
        });
      }
      return extra;
    });

    const visibleHeaders = computed((): FSDataTableColumn[] => {
      return props.headers.filter(c => !c.hidden)
        .sort((c1, c2) => c1.index - c2.index).map((c) => {
          if (c.sort) {
            return c;
          }
          return {
            ...c,
            sort: alphanumericSort
          };
        })
    });

    const hiddenHeaders = computed((): FSDataTableColumn[] => {
      return props.headers.filter(c => c.hidden);
    });

    // Filters are keyed by the column value: a column without one cannot be filtered
    const filterableHeaders = computed((): (FSDataTableColumn & { value: string })[] => {
      return visibleHeaders.value.filter((c): c is FSDataTableColumn & { value: string } => !!c.filterable && c.value != null);
    });

    const vuetifyGroupBy = computed((): { key: string, order?: "asc" | "desc" }[] => {
      if (!props.groupBy?.key) {
        return [];
      }
      return [{ key: props.groupBy.key, order: toVuetify(props.groupBy.order) }];
    });

    const vuetifySortBy = computed((): { key: string, order?: "asc" | "desc" }[] => {
      if (!actualSortBy.value?.key) {
        return [];
      }
      return [{ key: actualSortBy.value.key, order: toVuetify(actualSortBy.value.order) }];
    });

    const filteredItems = computed((): any[] => {
      // Select only the filters where a value is hidden, for others, accept all values
      const activeFilters: { [key: string]: FSDataTableFilter[] } = Object.keys(filters.value).reduce((acc, key) => {
        if (filters.value[key].some((filter) => filter.hidden)) {
          acc[key] = filters.value[key].filter((filter) => !filter.hidden);
        }
        return acc;
      }, {} as { [key: string]: FSDataTableFilter[] });

      if (props.items && props.items.length) {
        const searchLowerCase = search.value ? search.value.toLowerCase() : null;
        return props.items.filter((item) => {
          if (props.selectedOnly && !props.modelValue.includes(item[props.itemValue])) {
            return false;
          }
          for (const property in activeFilters) {
            if (!activeFilters[property].some((filter) => filter.filter && filter.filter(filter.value, item[property], item))) {
              return false;
            }
          }
          if (!props.noSearch && searchLowerCase) {
            return containsSearchTerm(item, searchLowerCase);
          }
          return true;
        });
      }
      return [];
    });

    const headersSlots = computed((): FSDataTableColumn[] => {
      return visibleHeaders.value.map((c) => ({ ...c, slotName: `header.${c.value}` }));
    });

    const itemsSlots = computed((): FSDataTableColumn[] => {
      return visibleHeaders.value.map((c) => ({ ...c, slotName: `item.${c.value}` }));
    });

    const groups = computed((): { [key: string]: any[] } => {
      const groupKey = props.groupBy?.key;
      if (groupKey) {
        return filteredItems.value.reduce((acc, item) => {
          const key = item[groupKey];
          if (!acc[key]) {
            acc[key] = [];
          }
          acc[key].push(item);
          return acc;
        }, {});
      }
      return {};
    });

    const pageOptions = computed((): { id: number, label: string }[] => {
      if (actualRowsPerPage.value === -1) {
        return [];
      }
      else {
        const total = Math.ceil((filteredItems.value.length + Object.keys(groups.value).length) / actualRowsPerPage.value);
        return Array.from(Array(total).keys()).map(i => ({
          id: i + 1,
          label: (i + 1).toString()
        }));
      }
    });

    const onClickLibrary = computed((): { clickable: boolean, row: ((event: PointerEvent, row: any) => void) | null, mobile: (event: MouseEvent, item: any) => void } => {
      if (props["onClick:row"] || props.itemTo) {
        return {
          clickable: true,
          row: (event: PointerEvent, row: any) => {
            if (props.itemTo && router) {
              handleRoutingEvent(event, props.itemTo(row.item), true);
            }
            else {
              emit("click:row", row.item);
            }
          },
          mobile: (event: any, item: any) => {
            if (!props.itemTo) {
              emit("click:row", item.raw);
            }
          }
        }
      }
      return {
        clickable: false,
        row: null,
        mobile: () => null
      };
    });

    const draggableDisabled = computed(() => {
      return (!props.sortDraggable && !props.includeDraggable) || !(actualSortBy.value === null || actualSortBy.value === undefined);
    });

    const toggleSelectAll = (allSelected: boolean): void => {
      if (allSelected) {
        emit("update:modelValue", []);
      }
      else {
        emit("update:modelValue", filteredItems.value.map((item) => item[props.itemValue]));
      }
    };

    const toggleSelectGroup = (group: any): void => {
      if (group.items.every((item: any) => props.modelValue.includes(item.key))) {
        emit("update:modelValue", props.modelValue.filter((id) => !group.items.some((item: any) => item.key === id)));
      }
      else {
        emit("update:modelValue", [...new Set(props.modelValue.concat(group.items.map((item: any) => item.key)))]);
      }
    };

    const toggleSelect = (item: any): void => {
      let values = props.modelValue.slice();
      const index = values.indexOf(item[props.itemValue]);
      if (index > -1) {
        values.splice(index, 1);
      }
      else {
        if (props.singleSelect) {
          values = [item[props.itemValue]];
        }
        else {
          values.push(item[props.itemValue]);
        }
      }
      emit("update:modelValue", values);
    };

    const toggleFilter = (header: string, value: FSDataTableFilter[]): void => {
      filters.value[header] = value;
      emit("update:filters", filters.value);
    };

    const resetFilter = (): void => {
      for (const key in filters.value) {
        filters.value[key] = filters.value[key].map((filter) => ({ ...filter, hidden: false }));
      }
      emit("update:filters", filters.value);
    };

    const filterSlot = (header: FSDataTableColumn): string => {
      return `filter.${header.value}`;
    };

    const updateHeader = (header: FSDataTableColumn, property: "hidden" | "index", value: boolean | number) => {
      const columns = props.headers.slice(0);
      const updatedColumn = columns.find((column) => column.value === header.value);
      if (updatedColumn) {
        switch (property) {
          case "hidden":
            updatedColumn.hidden = value as boolean;
            if (value && filters.value[header.value!]) {
              filters.value[header.value!] = filters.value[header.value!].map((filter) => ({ ...filter, hidden: false }));
              emit("update:filters", filters.value);
            }
            break;
          case "index":
            switch (value) {
              case 1:
                for (const column of columns) {
                  if (column.index === header.index + 1) {
                    column.index--;
                  }
                }
                break;
              case -1:
                for (const column of columns) {
                  if (column.index === header.index - 1) {
                    column.index++;
                  }
                }
                break;
            }
            updatedColumn.index += value as number;
            columns.sort((c1, c2) => c1.index - c2.index);
            for (let i = 0; i < columns.length; i++) {
              columns[i].index = i;
            }
            break;
        }
        emit("update:headers", columns);
      }
    };

    const computeFilters = (): void => {
      const filterDictionary: { [key: string]: FSDataTableFilter[] } = {};

      for (const header of visibleHeaders.value.filter((h) => h.filterable)) {
        const key = header.value!;
        const currentFilters = filters.value[key];

        const getPath = (object: any, keys: string[]) => keys.reduce((acc, key) => acc[key] ?? null, object);

        let value: FSDataTableFilter[] = [];

        if (header.fixedFilters) {
          value = header.fixedFilters.map((ff): FSDataTableFilter => ({
            hidden: currentFilters?.find((cf) => cf.value === (ff.value || null))?.hidden ?? false,
            text: ff.text?.toString() ?? "—",
            value: ff.value ?? null,
            filter: header.methodFilter ?? ((_, property, item) => {
              if (header.methodFilterRaw) {
                return header.methodFilterRaw(ff.value, item);
              }
              const flat = property = [property].flat();
              // Valeurs de filtre fournies par le consommateur (`value: any`) ou restaurées : type non garanti, comparaison lâche voulue.
              // eslint-disable-next-line eqeqeq
              return (!ff.value && flat.length === 0) || flat.some(f => f == ff.value);
            })
          }));
          filterDictionary[key] = value;
        }
        else {
          if (props.items && props.items.length) {
            const mapToInnerValue = header.innerValue ? header.innerValue : (i: any) => i;
            const itemValues = props.items.flatMap((item) => {
              return Array.isArray(getPath(item, key.split("."))) && getPath(item, key.split(".")).length === 0 ? undefined : getPath(item, key.split("."))
            }).map(mapToInnerValue);
            const distinctValues = [...new Set(itemValues)];

            value = distinctValues.map((dv): FSDataTableFilter => {
              return {
                hidden: currentFilters?.find((cf) => cf.value === (dv || null))?.hidden ?? false,
                text: dv?.toString() ?? "—",
                value: dv || null,
                filter: header.methodFilter ?? ((_, property, item) => {
                  if (header.methodFilterRaw) {
                    return header.methodFilterRaw(dv, item);
                  }
                  const flat = [property].flat().map(mapToInnerValue);
                  return (!dv && flat.length === 0) || flat.some(f => f === dv);
                })
              }
            });
          }
          filterDictionary[key] = value.sort((v1, v2) => {
            return v1.text.localeCompare(v2.text, undefined, { numeric: true });
          });
        }
      }
      for (const [key, filters] of Object.entries(props.filters)) {
        for (const filter of filters) {
          // Valeurs de filtre fournies par le consommateur (`value: any`) ou restaurées : type non garanti, comparaison lâche voulue.
          // eslint-disable-next-line eqeqeq
          const fromDictionary = filterDictionary[key]?.find(f => f.value == filter.value);
          if (fromDictionary) {
            fromDictionary.hidden = filter.hidden;
          }
        }
      }
      filters.value = filterDictionary;
    };

    const sortColor = (header: FSDataTableColumn, slotProps: any) => {
      const sort = slotProps.sortBy.find((s: any) => s.key === header.value);
      if (sort) {
        return props.color;
      }
      return ColorEnum.Light;
    };

    const sortIcon = (header: FSDataTableColumn, slotProps: any) => {
      const sort = slotProps.sortBy.find((s: any) => s.key === header.value);
      if (sort) {
        switch (sort.order) {
          case "asc": return "mdi-sort-reverse-variant";
          case "desc": return "mdi-sort-variant";
        }
      }
      return "mdi-sort-variant-off";
    };

    const toggleSort = (header: FSDataTableColumn) => {
      if (header.value == null) {
        return;
      }
      if (actualSortBy.value?.key !== header.value) {
        actualSortBy.value = { key: header.value, order: "asc" };
      }
      else if (actualSortBy.value.order === "asc") {
        actualSortBy.value.order = "desc" ;
      }
      else {
        actualSortBy.value = null;
      }
    }

    const observeIntersection = (): void => {
      switch (actualMode.value) {
        case "table":
          if (intersectionObserver.value && document.querySelector(`#${elementId}`)) {
            intersectionObserver.value.unobserve(document.querySelector(`#${elementId}`)!);
          }
          return;
        case "iterator":
          if (!intersectionObserver.value) {
            intersectionObserver.value = new IntersectionObserver(entries => {
              entries.forEach((entry) => {
                if (entry.boundingClientRect.bottom < window.innerHeight * 1.25) {
                  if (filteredItems.value.length > size.value) {
                    size.value = Math.min(size.value + props.sizeIterator, filteredItems.value.length);
                  }
                }
              });
            }, { threshold: [0.9] });
          }
          if (document.querySelector(`#${elementId}`)) {
            intersectionObserver.value.unobserve(document.querySelector(`#${elementId}`)!);
            intersectionObserver.value.observe(document.querySelector(`#${elementId}`)!);
          }
          return;
      }
    }

    const rowProps = (row: any): Record<string, any> => {
      if (props.rowColor && row.item) {
        const rowColors = getColors(props.rowColor(row.item));
        return {
          class: "fs-data-table-custom-row",
          style: {
            "--fs-data-table-row-border-size": "1px",
            "--fs-data-table-row-border-radius": sizeToVar(props.rowBorderRadius),
            "--fs-data-table-row-background-color": rowColors.light,
            "--fs-data-table-row-border-color": rowColors.lightContrast,
            "--fs-data-table-row-color": rowColors.lightContrast
          }
        };
      }
      else {
        return {};
      }
    };

    const changeIndex = (oldIndex: number, newIndex: number) => {
      if (oldIndex === newIndex) {
        return;
      }
      const items = filteredItems.value.slice();
      const itemToMove = items.splice(oldIndex, 1)[0];
      items.splice(newIndex, 0, itemToMove);
      return items;
    };

    const resetRowIndex = (initialIndex: number, currentIndex: number, draggedElement: HTMLElement, tbodyElement: HTMLElement) => {
      if (initialIndex > currentIndex && tbodyElement.children[initialIndex]) {
        tbodyElement.children[initialIndex].insertAdjacentElement("afterend", draggedElement);
      }
      else if(tbodyElement.children[initialIndex]) {
        tbodyElement.children[initialIndex].insertAdjacentElement("beforebegin", draggedElement);
      }
    };

    const onDragOver = (event: DragEvent, elementSelector: string, elementContainerSelector: string) => {
      const dragged = document.querySelector(".fs-draggable-dragging") as HTMLElement;

      if (dragged != null) {
        const target = (event.target as HTMLElement)?.closest(elementSelector);
        dragged.classList.remove("fs-draggable-dragging-grabbegin");

        if (target != null && (target !== dragged || (props.sortDraggable && props.includeDraggable))) {
          if (props.includeDraggable) {
            if (!props.sortDraggable) {
              target.classList.add("fs-dropzone-include");
            }
            else {
              const rowHeight = target.clientHeight;
              const y = event.clientY - target.getBoundingClientRect().top;

              if (y > rowHeight * (3 / 4)) {
                target.insertAdjacentElement("afterend", dragged);
                target.classList.remove("fs-dropzone-include");
              }
              else if (y < rowHeight * (1 / 4)) {
                target.insertAdjacentElement("beforebegin", dragged);
                target.classList.remove("fs-dropzone-include");
              }
              else if (dragged!.getAttribute("data-initial-index") !== null) {
                target.classList.add("fs-dropzone-include");
                const tbodyElement = (event.target as HTMLElement)?.closest(elementContainerSelector) as HTMLElement ?? null;
                if (tbodyElement !== null) {
                  resetRowIndex(+dragged!.getAttribute("data-initial-index")!, Array.from(tbodyElement.children).indexOf(dragged), dragged, tbodyElement);
                }
              }
            }
          }
          else if (props.sortDraggable) {
            const draggedY = dragged.getBoundingClientRect().top;
            const targetY = target.getBoundingClientRect().top;
            if (draggedY < targetY) {
              target.insertAdjacentElement("afterend", dragged);
            }
            else if (draggedY > targetY) {
              target.insertAdjacentElement("beforebegin", dragged);
            }
            else {
              const draggedX = dragged.getBoundingClientRect().left;
              const targetX = target.getBoundingClientRect().left;
              if (draggedX < targetX) {
                target.insertAdjacentElement("afterend", dragged);
              }
              else {
                target.insertAdjacentElement("beforebegin", dragged);
              }
            }
          }
        }

      }
    };

    const onDragLeave = (event: DragEvent) => {
      const dropzone = (event.target as HTMLElement)?.closest(".fs-dropzone-include");
      if (dropzone && !(event.relatedTarget as HTMLElement)?.closest(".fs-dropzone-include")) {
        dropzone.classList.remove("fs-dropzone-include");
      }
    };

    const onDragEnd = (event: DragEvent, draggedElement: HTMLElement, elementContainerSelector: string) => {
      const initialIndex = +(draggedElement.getAttribute("data-initial-index") ?? -1);

      if (draggedElement != null && initialIndex !== -1) {
        if (props.sortDraggable) {
          const tbodyElement = (event.target as HTMLElement)?.closest(elementContainerSelector) as HTMLElement;
          const currentIndex = Array.from(tbodyElement.children).indexOf(draggedElement);
          const newItems = changeIndex(initialIndex, currentIndex);

          if (newItems !== null && newItems !== undefined) {
            emit("update:items", newItems);
          }
          resetRowIndex(initialIndex, currentIndex, draggedElement, tbodyElement);
        }
      }
    };

    const onDrop = (event: DragEvent, row: any, elementSelector: string) => {
      const draggedElement = document.querySelector(".fs-draggable-dragging") as HTMLElement;

      if (draggedElement != null) {
        const target = (event.target as HTMLElement)?.closest(elementSelector);
        const draggedData = JSON.parse(event.dataTransfer?.getData("text/plain") ?? draggedElement.dataset.item ?? "{}");
        const itemsData = draggedData.item ?? draggedData.raw;
        const rowData = row.item ?? row.raw;

        if (target != null && target !== draggedElement) {
          if (props.includeDraggable && itemsData[props.itemValue] !== rowData[props.itemValue]) {
            emit("update:include", { draggedItem: itemsData, targetItem: rowData })
          }
          target.closest(".fs-dropzone-include")?.classList.remove("fs-dropzone-include");
        }
      }
    };

    onMounted(() => {
      computeFilters();
      observeIntersection();
    });

    onUnmounted(() => {
      if (intersectionObserver.value) {
        intersectionObserver.value.disconnect();
      }
    });

    watch(() => props.showFilters, () => {
      actualShowFilters.value = props.showFilters;
    });

    watch(search, () => {
      actualPage.value = 1;
      emit("update:search", search.value);
    });

    watch(actualShowFilters, () => {
      emit("update:showFilters", actualShowFilters.value);
    });

    watch(filters, () => {
      resetable.value = Object.keys(filters.value)
        .some((key) => filters.value[key].some((filter) => filter.hidden));
    }, { deep: true });

    watch(size, () => {
      observeIntersection();
    });

    watch(actualMode, () => {
      emit("update:mode", actualMode.value);
      size.value = props.sizeIterator;
      observeIntersection();
    });

    watch(actualSortBy, () => {
      emit("update:sortBy", actualSortBy.value);
    });

    watch(actualPage, () => {
      emit("update:page", actualPage.value);
    });

    watch(actualRowsPerPage, () => {
      emit("update:rowsPerPage", actualRowsPerPage.value);
    });

    watch(() => props.headers, () => {
      computeFilters();
    });

    watch(() => props.items, async () => {
      computeFilters();
      observeIntersection();
      if (actualPage.value !== 1) {
        const formerPage = actualPage.value;
        actualPage.value = 1;
        await nextTick();
        actualPage.value = formerPage;
      }
    }, { deep: true });

    return {
      props,
      ColorEnum,
      forwardedSlots,
      rowsPerPageOptions,
      actualRowsPerPage,
      search,
      actualMode,
      modeOptions,
      actualPage,
      pageOptions,
      actualShowFilters,
      showFiltersRow,
      showFiltersDivider,
      hasVisibleFilters,
      extraHeaders,
      visibleHeaders,
      hiddenHeaders,
      filterableHeaders,
      filters,
      resetable,
      actualSortBy,
      vuetifyGroupBy,
      vuetifySortBy,
      filteredItems,
      headersSlots,
      itemsSlots,
      classes,
      style,
      size,
      isMobileSized,
      isExtraSmall,
      draggableDisabled,
      elementId,
      onClickLibrary,
      toggleSelectAll,
      toggleSelectGroup,
      toggleSelect,
      toggleSort,
      updateHeader,
      toggleFilter,
      resetFilter,
      filterSlot,
      sortColor,
      sortIcon,
      rowProps,
      onDrop,
      onDragOver,
      onDragLeave,
      onDragEnd
    };
  }
})
</script>