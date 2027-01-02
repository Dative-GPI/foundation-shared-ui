import{u as o,j as e,M as d}from"./blocks-B2h9wu9N.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-DE0PSNpF.js";function i(s){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{title:"Foundation-UI/Releases"}),`
`,e.jsx(n.h1,{id:"releases",children:"Releases"}),`
`,e.jsxs(n.p,{children:["What changes for an application that uses ",e.jsx(n.code,{children:"@dative-gpi/foundation-*"}),`, version by version, newest first.
Each entry says what changed, what to check or change in your code, and which story shows it.`]}),`
`,e.jsxs(n.p,{children:["The rest of this Storybook documents the latest ",e.jsx(n.code,{children:"main"}),`. An application pinned to an older version may not have
what it shows yet: check here since which version a prop, an event or a behaviour exists.`]}),`
`,e.jsx(n.h2,{id:"next-version-unreleased-after-1140",children:"Next version (unreleased, after 1.1.40)"}),`
`,e.jsxs(n.h3,{id:"in-progress-fsvirtualtableui-the-table-that-will-replace-fsdatatableui-810-811-812-816-817-818-821-823",children:["In progress: ",e.jsx(n.code,{children:"FSVirtualTableUI"}),", the table that will replace ",e.jsx(n.code,{children:"FSDataTableUI"})," (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/810",rel:"nofollow",children:"#810"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/811",rel:"nofollow",children:"#811"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/812",rel:"nofollow",children:"#812"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/816",rel:"nofollow",children:"#816"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/817",rel:"nofollow",children:"#817"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/818",rel:"nofollow",children:"#818"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/823",rel:"nofollow",children:"#823"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSBaseDeviceOrganisationsList"})," and ",e.jsx(n.code,{children:"FSBaseAlertsList"})," use it (see below); the other ",e.jsx(n.code,{children:"FSBase…List"}),` components keep
`,e.jsx(n.code,{children:"FSDataTable"})," and ",e.jsx(n.code,{children:"FSDataTableUI"})," until they move to it, one at a time."]}),`
`,e.jsxs(n.p,{children:["It is published so that it can be tried, in the story ",e.jsx(n.code,{children:"Tests/VirtualTable/Simulator"}),`: buttons play scenarios on a list
of 2,000 devices loaded at once, or of 50,000 loaded by blocks of 100 as the user scrolls. The table shows the rows it is
given and emits events; the list that uses it loads the rows, with `,e.jsx(n.code,{children:"useClientTable"}),` (every entity at once) or
`,e.jsx(n.code,{children:"useServerTable"})," (by blocks), both in ",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),"."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useServerTable"})," takes the list's composable itself (",e.jsx(n.code,{children:"useDeviceOrganisations"}),`…), not one of its instances: it creates one
instance per kept block, 21 by default, when the list is set up. It also takes the `,e.jsx(n.code,{children:"fetch"}),` of the composable that counts
the entities, on a `,e.jsx(n.code,{children:"countMany"}),` method of the service, with the same filters. It sends one request
at a time, and keeps working on a slow, irregular or failing server, and when entities are added on the server while
the user reads (story buttons `,e.jsx(n.code,{children:"Slow server (3 s)"}),", ",e.jsx(n.code,{children:"Server down"}),", ",e.jsx(n.code,{children:"Add 5 devices at the top"}),")."]}),`
`,e.jsxs(n.p,{children:["The table shows a search field, a filter for each ",e.jsx(n.code,{children:"filterable"}),` column and a sort button in the header of each
`,e.jsx(n.code,{children:"sortable"})," one. It emits ",e.jsx(n.code,{children:"update:search"}),", ",e.jsx(n.code,{children:"update:filters"})," and ",e.jsx(n.code,{children:"update:sortBy"}),`, and the list searches, filters and
sorts: both composables take the table's `,e.jsx(n.code,{children:"headers"}),", and return ",e.jsx(n.code,{children:"search"}),", ",e.jsx(n.code,{children:"filters"}),", ",e.jsx(n.code,{children:"sortBy"}),` and the handlers of these
events (`,e.jsx(n.code,{children:"onUpdateSearch"}),", ",e.jsx(n.code,{children:"onUpdateFilters"}),", ",e.jsx(n.code,{children:"onUpdateSortBy"}),"). Unlike ",e.jsx(n.code,{children:"FSDataTableUI"}),`, the search only looks in the
columns that are `,e.jsx(n.code,{children:"searchable"}),` (true by default), shown or hidden, and no longer in every field of the entity, id
included. In server mode, it is sent when typing pauses for a second; the server receives `,e.jsx(n.code,{children:"search"}),", ",e.jsx(n.code,{children:"sortBy"}),`,
`,e.jsx(n.code,{children:"sortDesc"}),", and the filters that the ",e.jsx(n.code,{children:"toFilters"}),` option builds from the column filters. The former rows stay shown,
and `,e.jsx(n.code,{children:"loading"}),` true, until the first new rows arrive; a sort does not ask for the number of rows again (stories
`,e.jsx(n.code,{children:"Tests/VirtualTable/Simulator"}),", ",e.jsx(n.code,{children:"…--server-search"}),", ",e.jsx(n.code,{children:"…--server-sort-and-filters"}),")."]}),`
`,e.jsxs(n.p,{children:["Rows are selected by their ",e.jsx(n.code,{children:"id"}),". The table shows a column of checkboxes (",e.jsx(n.code,{children:"selectable"}),`, true by default, and
`,e.jsx(n.code,{children:"singleSelect"})," for one row at a time), and emits ",e.jsx(n.code,{children:"update:modelValue"}),` with the selected ids. Its header checkbox emits
`,e.jsx(n.code,{children:"select:all"}),", and the list selects its rows with the ",e.jsx(n.code,{children:"selectAll"}),` of its composable, which returns their ids: in server
mode, it first asks for the rows it lacks, in one request. The checkbox is disabled past 500 rows after search and
filters (`,e.jsx(n.code,{children:"SELECT_ALL_LIMIT"}),", in ",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/utils"}),`), with a tooltip that says why, and
during a load; `,e.jsx(n.code,{children:"FSDataTableUI"})," selected every filtered row. A click on a row opens its page (",e.jsx(n.code,{children:"itemTo"}),`, in a new tab with
Ctrl, Cmd or the mouse wheel), or emits `,e.jsx(n.code,{children:"click:row"}),"; ",e.jsx(n.code,{children:"FSVirtualGrid"})," emits ",e.jsx(n.code,{children:"click:row"})," and ",e.jsx(n.code,{children:"auxclick:row"}),` (the item,
then the event). `,e.jsx(n.code,{children:"selectedOnly"})," is not carried over: the selection reminder of ",e.jsx(n.code,{children:"FSSelectEntitiesList"}),` covers this need.
In front mode, an entity that a notification adds, replaces or removes is searched, filtered and sorted like the others.
In server mode, each block reads its rows in the list of its own instance, which Bones keeps up to date: an updated
entity changes, a removed one disappears and the next rows move up, an added one shows once. The received rows are
sorted again in the order of the server (`,e.jsx(n.code,{children:"collatedSort"}),", in ",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/utils"}),`: Unicode
order with numbers by value, like the ICU collation `,e.jsx(n.code,{children:"und-u-kn-true"}),` of PostgreSQL), so an updated or added entity takes
its rank among them; Bones does not check the search and filters, so an added entity that does not match them stays
until the next load. In front mode, the values of a column filter come from the rows: the list
loads them only in server mode, with `,e.jsx(n.code,{children:"fixedFilters"})," (stories ",e.jsx(n.code,{children:"Shared/Components/Lists/VirtualTable"}),", ",e.jsx(n.code,{children:"…--selection"}),`,
`,e.jsx(n.code,{children:"…--select-all-limit"}),", ",e.jsx(n.code,{children:"…--item-to"}),", and ",e.jsx(n.code,{children:"Tests/VirtualTable/Simulator"}),", ",e.jsx(n.code,{children:"…--front-select-all"}),", ",e.jsx(n.code,{children:"…--server-select-all"}),`,
`,e.jsx(n.code,{children:"…--front-notifications"}),", ",e.jsx(n.code,{children:"…--server-notifications"}),")."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:'const { items, selectAll } = useClientTable(entities, fetching, () => headers.value);\n\n// Bound to `@select:all` of the table, next to `:modelValue` and `@update:modelValue`.\nconst onSelectAll = async (): Promise<void> => {\n  emit("update:modelValue", await selectAll());\n};\n'})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSVirtualTable"}),", in ",e.jsx(n.code,{children:"@dative-gpi/foundation-core-components"}),", wraps ",e.jsx(n.code,{children:"FSVirtualTableUI"}),` with the configuration saved for
the user (`,e.jsx(n.code,{children:"tableCode"}),"), like ",e.jsx(n.code,{children:"FSDataTable"}),": hidden columns and their order, sort, table or tiles. It takes ",e.jsx(n.code,{children:"extraHeaders"}),` and
`,e.jsx(n.code,{children:"headersOptions"})," like ",e.jsx(n.code,{children:"FSDataTable"}),", and emits the resulting columns (",e.jsx(n.code,{children:"update:headers"}),`), which the list gives to its
composable, then the saved sort (`,e.jsx(n.code,{children:"update:sortBy"}),"), then ",e.jsx(n.code,{children:"load:configuration"}),": in server mode, the list calls ",e.jsx(n.code,{children:"load"}),` at
that moment, so its first request already carries the saved sort; before `,e.jsx(n.code,{children:"load"}),", ",e.jsx(n.code,{children:"useServerTable"}),` sends nothing. The
table does not offer to hide or move a column for now: the saved configuration is read as it is.`]}),`
`,e.jsxs(n.p,{children:["A grouped table (",e.jsx(n.code,{children:"groupBy"}),") shows a separator, with its label (slots ",e.jsx(n.code,{children:"group-header"}),", ",e.jsx(n.code,{children:"group-header-title"}),`), where the
group changes from one row to the next: both composables take `,e.jsx(n.code,{children:"groupBy"})," (",e.jsx(n.code,{children:"onUpdateGroupBy"}),`) and sort by the group
first, then by the user's sort. In server mode, `,e.jsx(n.code,{children:"sortBy"})," and ",e.jsx(n.code,{children:"sortDesc"}),` become lists, the group first. The checkbox of
a separator selects the rows of its group, as an option (`,e.jsx(n.code,{children:"selectableGroups"}),`, false by default) that a list gives only
when it has all its rows (front mode). Tiles (`,e.jsx(n.code,{children:'mode: "iterator"'}),", ",e.jsx(n.code,{children:"disableTable"}),", ",e.jsx(n.code,{children:"disableIterator"}),", ",e.jsx(n.code,{children:"update:mode"}),") use ",e.jsx(n.code,{children:"FSVirtualWrap"}),`,
with `,e.jsx(n.code,{children:"FSDataIteratorItem"})," by default, without the ",e.jsx(n.code,{children:"sneakyHeaders"})," columns, and the slots ",e.jsx(n.code,{children:"item.tile"}),", ",e.jsx(n.code,{children:"item.top"}),`,
`,e.jsx(n.code,{children:"item.bottom"}),"; their size is ",e.jsx(n.code,{children:"tileWidth"})," × ",e.jsx(n.code,{children:"tileHeight"}),". ",e.jsx(n.code,{children:"FSVirtualWrap"})," now accepts a ",e.jsx(n.code,{children:"null"}),` item (slot
`,e.jsx(n.code,{children:"placeholder"}),"), emits ",e.jsx(n.code,{children:"update:range"}),", and ",e.jsx(n.code,{children:"click:item"})," and ",e.jsx(n.code,{children:"auxclick:item"}),` for received items (stories
`,e.jsx(n.code,{children:"Shared/Components/Lists/VirtualTable"}),", ",e.jsx(n.code,{children:"…--groups"}),", ",e.jsx(n.code,{children:"…--tiles"}),", and ",e.jsx(n.code,{children:"Tests/VirtualTable/Simulator"}),`,
`,e.jsx(n.code,{children:"…--saved-configuration"}),", ",e.jsx(n.code,{children:"…--front-groups"}),", ",e.jsx(n.code,{children:"…--server-groups"}),", ",e.jsx(n.code,{children:"…--tiles"}),")."]}),`
`,e.jsxs(n.p,{children:[`The table follows the « Data display » mockup (Figma file Dative - UX/UI 2026). In the table, a column is filtered from
the funnel of its header, which shows how many values are checked. Tiles have no header: their `,e.jsx(n.code,{children:"Filter"}),` button lists
the filterable columns, then the values of one of them, and the checked values are recalled under the search. The
meaning of a filter changes: nothing checked shows every row, and checking values shows only their rows. A filter value
is now `,e.jsx(n.code,{children:"{ value, text, checked }"})," (",e.jsx(n.code,{children:"TableFilterOption"}),", in ",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),`),
and `,e.jsx(n.code,{children:"toFilters"}),` receives the checked values. In the recall, a chip removes one value and another clears them all.
Tiles also have a `,e.jsx(n.code,{children:"Sort"}),` button (column, then order), 348 px wide tiles by default
(`,e.jsx(n.code,{children:"tileWidth"}),", ",e.jsx(n.code,{children:"tileHeight"}),`), and the table or tiles switch on the right of the toolbar. When every row is selected, a
message replaces the column titles; the `,e.jsx(n.code,{children:"N element(s) selected"}),` line under the table is gone. A reload keeps the former
rows under a thin blue line below the header. A group separator is 48 px high, a row 40: `,e.jsx(n.code,{children:"FSVirtualGrid"}),` takes an
`,e.jsx(n.code,{children:"itemHeight"}),` function for rows of their own height, and places its rows at their position (stories
`,e.jsx(n.code,{children:"Shared/Components/Lists/VirtualTable"}),", ",e.jsx(n.code,{children:"…--filters"}),", ",e.jsx(n.code,{children:"…--display"}),", ",e.jsx(n.code,{children:"…--groups"}),", ",e.jsx(n.code,{children:"…--tiles"}),`, and
`,e.jsx(n.code,{children:"Tests/VirtualTable/Simulator"}),", ",e.jsx(n.code,{children:"…--filter-menus"}),`). Its buttons, links, chips and switch are components of the lib
(`,e.jsx(n.code,{children:"FSButton"}),", ",e.jsx(n.code,{children:"FSLink"}),", ",e.jsx(n.code,{children:"FSChip"}),", ",e.jsx(n.code,{children:"FSOptionGroup"}),", ",e.jsx(n.code,{children:"FSCard"}),")."]}),`
`,e.jsxs(n.p,{children:["A column can show an icon instead of its text in the header (",e.jsx(n.code,{children:'icon: "mdi-wifi"'}),", in the ",e.jsx(n.code,{children:"headersOptions"}),` of the list):
the icon and a grey chevron, which open the menu of the column, with the order of its sort and the values of its filter.
When the column is sorted or filtered, a blue dot shows above its icon (`,e.jsx(n.code,{children:"FSBadge"})," with ",e.jsx(n.code,{children:"dot"}),"; story ",e.jsx(n.code,{children:"…--icon-columns"}),`).
Its text stays its name: read by screen readers, and listed by the sort and filter menus of the tiles. In the other columns, the funnel and the sort
arrows are grey at rest, and a sorted column has a blue arrow.`]}),`
`,e.jsxs(n.p,{children:["A row can have a color (",e.jsx(n.code,{children:"rowColor"}),`, a function of the item): its background is the light shade of it. A marked row
(`,e.jsx(n.code,{children:"rowMarked"}),`) also has a thick line on its left, in the same color. They apply to the table, not to its tiles (story
`,e.jsx(n.code,{children:"…--row-colors"}),")."]}),`
`,e.jsxs(n.p,{children:["The screen adds its own controls next to the search (slot ",e.jsx(n.code,{children:"toolbar"}),`), or at the end of the toolbar, before the table or
tiles switch (slot `,e.jsx(n.code,{children:"append-toolbar"}),", which ",e.jsx(n.code,{children:"FSDataTableUI"})," shows right after ",e.jsx(n.code,{children:"toolbar"}),`). The search takes 600 px, and
down to 360 px to keep the toolbar on one line (story `,e.jsx(n.code,{children:"…--toolbar-slots"}),"). Without the search (",e.jsx(n.code,{children:"showSearch"}),`), the tiles
have no `,e.jsx(n.code,{children:"Sort"})," nor ",e.jsx(n.code,{children:"Filter"})," button either: a widget or a drawer has no toolbar (story ",e.jsx(n.code,{children:"…--tiles-without-search"}),")."]}),`
`,e.jsxs(n.p,{children:[`Checking a filter value keeps its menu open, to check the next one: the table goes back to its first row only when it is
not already in view, and its menus follow the page when it scrolls instead of closing (story
`,e.jsx(n.code,{children:"…--filters-in-page"}),"). Ten rows are rendered above and below the screen, and plain cells are ",e.jsx(n.code,{children:"FSText"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`// The list sends the checked models to the API.
const table = useServerTable(useDevices, countMany, () => headers.value, {
  toFilters: ({ modelLabel }) => ({ modelsIds: modelLabel ?? null })
});
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSVirtualTable
  tableCode="devices"
  :headersOptions="headersOptions"
  :items="items"
  :sortBy="sortBy"
  :groupBy="groupBy"
  @update:headers="onUpdateHeaders"
  @update:sortBy="onUpdateSortBy"
  @load:configuration="load"
/>
`})}),`
`,e.jsxs(n.h3,{id:"fschip-takes-a-padding-and-a-bordercolor-fsoptiongroup-a-bordercolor-821",children:[e.jsx(n.code,{children:"FSChip"})," takes a ",e.jsx(n.code,{children:"padding"})," and a ",e.jsx(n.code,{children:"borderColor"}),", ",e.jsx(n.code,{children:"FSOptionGroup"})," a ",e.jsx(n.code,{children:"borderColor"})," (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSChip"})," takes the space between its edge and its content (",e.jsx(n.code,{children:"padding"}),", ",e.jsx(n.code,{children:'"2px 20px"'}),` by default, as before), for example
less on the side of an icon, and the color of its outline (`,e.jsx(n.code,{children:"borderColor"}),`, the one of its variant by default, as
before; it does not apply to a clickable `,e.jsx(n.code,{children:"standard"})," chip in Light or Dark). ",e.jsx(n.code,{children:"FSOptionGroup"}),` takes the color of its
frame (`,e.jsx(n.code,{children:"borderColor"}),`, the light grey of the theme by default, as before). Nothing to do. The chips that recall the
checked filters of `,e.jsx(n.code,{children:"FSVirtualTableUI"}),", and its table or tiles switch, use them (stories ",e.jsx(n.code,{children:"Shared/Components/Chip"}),`,
`,e.jsx(n.code,{children:"…--variations"}),", and ",e.jsx(n.code,{children:"Shared/Components/OptionGroup"}),", ",e.jsx(n.code,{children:"…--variations"}),")."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSChip
  appendIcon="mdi-close"
  padding="0 8px 0 16px"
  :color="ColorEnum.Light"
  :label="model.label"
  :aria-label="$tr('ui.common.remove-value', 'Remove {0}', model.label)"
  @click="onRemove(model.id)"
/>
<FSChip
  prependIcon="mdi-close"
  padding="0 16px 0 8px"
  variant="background"
  :color="ColorEnum.Light"
  :borderColor="ColorEnum.Dark"
  :label="$tr('ui.common.clear-filters', 'Clear filters')"
  @click="onClear"
/>
<FSOptionGroup
  :borderColor="ColorEnum.Dark"
  :values="periods"
  v-model="period"
/>
`})}),`
`,e.jsxs(n.h3,{id:"fsbasedeviceorganisationslist-uses-the-virtual-table-821",children:[e.jsx(n.code,{children:"FSBaseDeviceOrganisationsList"})," uses the virtual table (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),")"]}),`
`,e.jsxs(n.p,{children:["The device list is the first to move to ",e.jsx(n.code,{children:"FSVirtualTable"}),` (pilot list of the virtual tables). Its props stay, and the
screens keep passing `,e.jsx(n.code,{children:"tableCode"}),", ",e.jsx(n.code,{children:"mode"}),", ",e.jsx(n.code,{children:"disableTable"}),", ",e.jsx(n.code,{children:"disableIterator"}),", ",e.jsx(n.code,{children:"showSearch"}),", ",e.jsx(n.code,{children:"selectable"}),", ",e.jsx(n.code,{children:"singleSelect"}),`,
`,e.jsx(n.code,{children:"itemTo"}),", ",e.jsx(n.code,{children:"connectedOnly"})," and ",e.jsx(n.code,{children:"deviceOrganisationFilters"}),`. What changes for the user is the table itself: rows rendered
only when visible, the filters and the tiles of the new design, filters where nothing checked shows every device.`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["New prop ",e.jsx(n.code,{children:"loadMode"})]}),": ",e.jsx(n.code,{children:'"client"'})," (default) loads every device in one request, as before; ",e.jsx(n.code,{children:'"server"'}),` asks for them
by blocks as the user scrolls (`,e.jsx(n.code,{children:"skip"}),", ",e.jsx(n.code,{children:"take"}),", ",e.jsx(n.code,{children:"search"}),", ",e.jsx(n.code,{children:"sortBy"}),", ",e.jsx(n.code,{children:"sortDesc"}),", ",e.jsx(n.code,{children:"modelsIds"}),", ",e.jsx(n.code,{children:"seenOnly"}),`) and counts
them with `,e.jsx(n.code,{children:"useDeviceOrganisationsCount"})," (",e.jsx(n.code,{children:"GET device-organisations/count"}),`, with the same filters). The API does not
have these yet: keep the default until it does. In server mode, only the label, code, model, article and manufacturer
sort, and only the model filters (`,e.jsx(n.code,{children:"modelsIds"}),"); « Connected only » sends ",e.jsx(n.code,{children:"seenOnly"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["New prop ",e.jsx(n.code,{children:"groupBy"})]}),": the column that groups the devices, which the list sorts first."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"itemTo"})," accepts ",e.jsx(n.code,{children:"null"})," (no navigation), like ",e.jsx(n.code,{children:"alertTo"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"rowsPerPage"})," is gone with the pagination, and the slots ",e.jsx(n.code,{children:"filter.connectivity-custom"})," and ",e.jsx(n.code,{children:"filter.subgroupings-custom"}),`
become `,e.jsx(n.code,{children:"filter.connectivity"})," and ",e.jsx(n.code,{children:"filter.subgroupings"}),", which show one value of the filter menu (",e.jsx(n.code,{children:"{ filter }"}),`). The
`,e.jsx(n.code,{children:"item.tile"})," slot receives ",e.jsx(n.code,{children:"{ item, width, toggleSelect }"}),", without ",e.jsx(n.code,{children:"index"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"DeviceOrganisationFilters"})," gains ",e.jsx(n.code,{children:"skip"}),", ",e.jsx(n.code,{children:"take"}),", ",e.jsx(n.code,{children:"sortBy"}),", ",e.jsx(n.code,{children:"sortDesc"})," and ",e.jsx(n.code,{children:"seenOnly"}),"."]}),`
`,e.jsxs(n.li,{children:["The image, connectivity and alerts columns show their icon (",e.jsx(n.code,{children:"icon"}),`), in 80 px for the last two, which open their menu
from their chevron and show a blue dot when they sort or filter the list.`]}),`
`]}),`
`,e.jsxs(n.p,{children:["Stories ",e.jsx(n.code,{children:"Core/Components/Lists/Base Lists/BaseDeviceOrganisationsList"}),", ",e.jsx(n.code,{children:"…--default"})," (one request, no ",e.jsx(n.code,{children:"skip"})," nor ",e.jsx(n.code,{children:"take"}),`)
and `,e.jsx(n.code,{children:"…--server-mode"})," (blocks and count)."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSBaseDeviceOrganisationsList
  loadMode="server"
  :tableCode="tableCode"
  :deviceOrganisationFilters="filters"
  v-model="selected"
/>
`})}),`
`,e.jsxs(n.h3,{id:"fsbasealertslist-uses-the-virtual-table-823",children:[e.jsx(n.code,{children:"FSBaseAlertsList"})," uses the virtual table (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/823",rel:"nofollow",children:"#823"}),")"]}),`
`,e.jsxs(n.p,{children:[`The second pilot list of the virtual tables, with the design of the « Liste des alertes » mockup. Its props stay, and
the screens keep passing `,e.jsx(n.code,{children:"tableCode"}),", ",e.jsx(n.code,{children:"alertFilters"}),", ",e.jsx(n.code,{children:"notAcknowledged"}),", ",e.jsx(n.code,{children:"hidePending"}),", ",e.jsx(n.code,{children:"allowAcknowledge"}),", ",e.jsx(n.code,{children:"itemTo"}),`,
`,e.jsx(n.code,{children:"mode"}),", ",e.jsx(n.code,{children:"disableTable"}),", ",e.jsx(n.code,{children:"disableIterator"})," and ",e.jsx(n.code,{children:"showSearch"}),". The period of the screen (",e.jsx(n.code,{children:"alertFilters"}),`) still decides which
alerts the server sends, in one request; the list then searches, filters and sorts them in memory.`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[`An alert to acknowledge is in bold, on the background of its criticity, with a thick line on its left and an
`,e.jsx(n.code,{children:"Acknowledge"}),` button, whatever its status. An acknowledged one has no background of its own, and its « Acknowledged »
cell is empty.`]}),`
`,e.jsx(n.li,{children:`The criticity is an icon, whose name is read by screen readers; the status is an icon and its name. The criticity and
the acknowledgement sort and filter from the menu of their header icon.`}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:[e.jsx(n.code,{children:"selectable"})," is now ",e.jsx(n.code,{children:"false"})," by default"]}),`: no action applies to several alerts. A screen that uses the selection
passes `,e.jsx(n.code,{children:':selectable="true"'}),"."]}),`
`,e.jsx(n.li,{children:`A date has no filter in its header: the period of the screen does it. The search no longer finds what the user does not
see, such as the name of an icon.`}),`
`,e.jsxs(n.li,{children:["What the screen adds in ",e.jsx(n.code,{children:"append-toolbar"}),", such as the period, is at the end of the toolbar, on the right."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"itemTo"})," accepts ",e.jsx(n.code,{children:"null"})," (no navigation), ",e.jsx(n.code,{children:"rowsPerPage"})," is gone with the pagination, and the ",e.jsx(n.code,{children:"item.tile"}),` slot receives
`,e.jsx(n.code,{children:"{ item, width, toggleSelect }"}),", without ",e.jsx(n.code,{children:"index"}),"."]}),`
`,e.jsxs(n.li,{children:["New component ",e.jsx(n.code,{children:"FSDialogAcknowledgeAlert"}),", the confirmation of ",e.jsx(n.code,{children:"FSButtonAcknowledgeAlert"}),` alone: a list opens it for the
alert of a row (`,e.jsx(n.code,{children:"alertId"}),", ",e.jsx(n.code,{children:"v-model"}),"). The button does not change."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Stories ",e.jsx(n.code,{children:"Core/Components/Lists/Base Lists/BaseAlertsList"}),", ",e.jsx(n.code,{children:"…--to-acknowledge"}),", ",e.jsx(n.code,{children:"…--acknowledge"}),` and
`,e.jsx(n.code,{children:"…--search-and-filters"}),", ",e.jsx(n.code,{children:"Core/Components/Lists/Alerts/DialogAcknowledgeAlert"}),`, and the whole screen in
`,e.jsx(n.code,{children:"Tests/VirtualTable/Pages"}),", ",e.jsx(n.code,{children:"…--alerts-page-view"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSBaseAlertsList
  :tableCode="tableCode"
  :disableIterator="true"
  :allowAcknowledge="canAcknowledge"
  :hidePending="hidePending"
  :alertFilters="alertFilters"
  :itemTo="alertTo"
>
  <template #append-toolbar>
    <FSTermField
      width="hug"
      :hideHeader="true"
      v-model:startDate="startDate"
      v-model:endDate="endDate"
    />
  </template>
</FSBaseAlertsList>
`})}),`
`,e.jsxs(n.h3,{id:"a-list-no-longer-erases-the-filters-of-its-parent-823",children:["A list no longer erases the filters of its parent (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/823",rel:"nofollow",children:"#823"}),")"]}),`
`,e.jsxs(n.p,{children:["The filters that a parent passes to a list (",e.jsx(n.code,{children:"alertFilters"}),", ",e.jsx(n.code,{children:"dataCategoryFilters"}),`…) always reach the server, merged with
those of the list. When both set the same filter, the parent wins; what the user chooses, such as the search, wins over
both. Two lists erased the filters of their parent:`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSBaseAlertsList"})," erased ",e.jsx(n.code,{children:"acknowledged"})," and ",e.jsx(n.code,{children:"statuses"})," of ",e.jsx(n.code,{children:"alertFilters"}),". ",e.jsx(n.strong,{children:`A parent that passes them, such as a widget,
now gets the alerts it asks for.`})," ",e.jsx(n.code,{children:"notAcknowledged"})," and ",e.jsx(n.code,{children:"hidePending"})," only apply when ",e.jsx(n.code,{children:"alertFilters"})," does not set them."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSBaseDataCategoriesList"})," erased ",e.jsx(n.code,{children:"search"})," and ",e.jsx(n.code,{children:"correlated"})," of ",e.jsx(n.code,{children:"dataCategoryFilters"}),"."]}),`
`]}),`
`,e.jsx(n.p,{children:"Nothing to change in the consumers."}),`
`,e.jsxs(n.p,{children:["Stories ",e.jsx(n.code,{children:"Core/Components/Lists/Base Lists/BaseAlertsList"}),", ",e.jsx(n.code,{children:"…--parent-filters"})," and ",e.jsx(n.code,{children:"…--parent-filters-win"}),`, and
`,e.jsx(n.code,{children:"Core/Components/Lists/Base Lists/BaseDataCategoriesList"}),", ",e.jsx(n.code,{children:"…--parent-filters"}),"."]}),`
`,e.jsxs(n.h3,{id:"a-device-list-replaces-a-device-when-its-status-changes-807",children:["A device list replaces a device when its status changes (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/807",rel:"nofollow",children:"#807"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useDeviceOrganisations"})," and ",e.jsx(n.code,{children:"useDeviceExplorerElements"}),` used to write each status and connectivity they received into
the device. They now replace the device with a copy that has the new value, in a new array; the other devices keep their
reference. What arrives within 250 ms is applied together. As a result:`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:`a device updated or added after the list was loaded keeps receiving its status and connectivity. It used to keep the
ones it had;`}),`
`,e.jsxs(n.li,{children:["calling ",e.jsx(n.code,{children:"getMany"}),` again, or leaving the page during a load, no longer leaves subscriptions to statuses and
connectivities behind;`]}),`
`,e.jsxs(n.li,{children:[`the lists block the page for less time. With 2,000 devices, 30 notifications received in half a second and the CPU
slowed down 4 times, `,e.jsx(n.code,{children:"FSBaseDeviceOrganisationsList"})," (tiles) blocked it for 55 s, and now does for 3.6 s."]}),`
`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSSimpleDeviceOrganisationsList"})," and ",e.jsx(n.code,{children:"FSTileDeviceOrganisationsList"}),` no longer load again when they receive a new
`,e.jsx(n.code,{children:"deviceOrganisationFilters"})," object with the same content, as ",e.jsx(n.code,{children:"FSBaseDeviceOrganisationsList"})," already did."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useSubscribeToDeviceStatuses"})," and ",e.jsx(n.code,{children:"useSubscribeToDeviceConnectivities"}),` are new: they call your code for each status or
connectivity received, while a list or a `,e.jsx(n.code,{children:"watchMany"})," of ",e.jsx(n.code,{children:"useWatchDeviceStatuses"})," / ",e.jsx(n.code,{children:"useWatchDeviceConnectivity"}),` keeps
the connection open.`]}),`
`,e.jsxs(n.p,{children:["To check in your application: what you compute from ",e.jsx(n.code,{children:"entities"}),` runs again when any device of the list receives a status,
up to 4 times per second. It used to run only if it read that status.`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["A ",e.jsx(n.code,{children:"watch"})," that loads data from a value computed on the list"]}),` now sends a request each time. Give it the same value
back when nothing changed, as below. In DAT-Foundation, `,e.jsx(n.code,{children:"useResolvedEntityPreset"}),": once a ",e.jsx(n.code,{children:"SubgroupingFilterWidget"}),`
filters the dashboard, `,e.jsx(n.code,{children:"AbsoluteProfitsWidget"}),", ",e.jsx(n.code,{children:"AlertsWidget"}),", ",e.jsx(n.code,{children:"DeviceConnectivityStatusesWidget"}),", ",e.jsx(n.code,{children:"DeviceMapWidget"}),`,
`,e.jsx(n.code,{children:"RelativeProfitsWidget"}),", ",e.jsx(n.code,{children:"SubgroupingFilterWidget"})," and ",e.jsx(n.code,{children:"TopAlertsWidget"})," would load again."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"A long computation on the list"}),`: compute it from what it needs, kept the same way. In DAT-Foundation,
`,e.jsx(n.code,{children:"disabledSubgroupingIds"})," of ",e.jsx(n.code,{children:"SubgroupingFilterWidget"})," (about 80 ms for 50 subgroupings and 2,000 devices)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"A device you keep aside"})," no longer follows the list, and is no longer ",e.jsx(n.code,{children:"==="}),` to the one in the list: keep and
compare its `,e.jsx(n.code,{children:"id"}),". In X-Controls, ",e.jsx(n.code,{children:"DialogCreateControlledZoneStatus"})," (",e.jsx(n.code,{children:"selectedDevice === item"}),`): the panel of the
selected device would close when the device receives a status.`]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`import _ from "lodash";
import { computed } from "vue";

const { entities, getMany } = useDeviceOrganisations();

// A status received gives a new list, but the same ids: returning the previous value does not trigger the \`watch\` on it.
const locatedDevicesIds = computed((previous?: string[]): string[] => {
  const ids = entities.value.filter(device => device.locationId != null).map(device => device.id);
  return previous && _.isEqual(previous, ids) ? previous : ids;
});
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useDeviceOrganisation"}),`, for a single device, does not change: it still writes the status into the device. The stories
`,e.jsx(n.code,{children:"Tests/DeviceNotifications"})," and ",e.jsx(n.code,{children:"Tests/EqualFilters"})," check these behaviours."]}),`
`,e.jsxs(n.h3,{id:"virtual-lists-fsvirtualcol-fsvirtualrow-fsvirtualwrap-fsvirtualgrid-591",children:["Virtual lists: ",e.jsx(n.code,{children:"FSVirtualCol"}),", ",e.jsx(n.code,{children:"FSVirtualRow"}),", ",e.jsx(n.code,{children:"FSVirtualWrap"}),", ",e.jsx(n.code,{children:"FSVirtualGrid"})," (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/591",rel:"nofollow",children:"#591"}),")"]}),`
`,e.jsxs(n.p,{children:["Four new components render only the items in view, plus a margin (",e.jsx(n.code,{children:"bufferHeight"}),`). In Chromium with the CPU slowed down
4 times, a list of 100,000 items mounts in about 120 ms and scrolls at 60 frames per second:`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSVirtualCol"}),": items one under the other, ",e.jsx(n.code,{children:"itemHeight"})," a number or a function of the item;"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSVirtualRow"}),": items side by side, ",e.jsx(n.code,{children:"itemWidth"})," a number or a function of the item;"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSVirtualWrap"}),": tiles of ",e.jsx(n.code,{children:"itemWidth"})," × ",e.jsx(n.code,{children:"itemHeight"})," in rows, stretched to fill the width;"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSVirtualGrid"}),": a table with ",e.jsx(n.code,{children:"columns"}),", rows of ",e.jsx(n.code,{children:"rowHeight"}),`, and a header that stays at the top. Columns wider than
the list scroll horizontally.`]}),`
`]}),`
`,e.jsxs(n.p,{children:["The list scrolls inside itself (",e.jsx(n.code,{children:"height"}),"), inside an ",e.jsx(n.code,{children:"FSFadeOut"}),`, or with the page. A scroll container of your own is
found through `,e.jsx(n.code,{children:"scrollableParentSelectors"}),". Each item gets a key from its ",e.jsx(n.code,{children:"itemKey"})," field (default ",e.jsx(n.code,{children:"id"}),`), from an
`,e.jsx(n.code,{children:"itemKey"}),` function, or one generated once per object. An item added or removed in the middle therefore does not
re-render the others. `,e.jsx(n.code,{children:"scrollToIndex(index, { align, smooth })"}),` brings an item into view, scrolling the list and the
page around it. Stories under `,e.jsx(n.code,{children:"Shared/Components/Virtuals"})," (",e.jsx(n.code,{children:"…-virtualcol--scroll-to-index"}),", ",e.jsx(n.code,{children:"…-virtualgrid--in-page"}),"…)."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSVirtualCol
  :items="devices"
  :itemHeight="deviceHeight"
  :gap="8"
  height="fill"
>
  <template #item="{ item, height }">
    <FSCard :height="height" width="100%">
      <FSText>{{ item.label }}</FSText>
    </FSCard>
  </template>
</FSVirtualCol>
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`// Declared once in setup: a function written in the template would be a new one at each render, and would lay out
// the whole list again.
const deviceHeight = (device: DeviceOrganisationInfos) => device.alerts.length ? 100 : 50;
`})}),`
`,e.jsxs(n.p,{children:["When ",e.jsx(n.code,{children:"itemHeight"})," or ",e.jsx(n.code,{children:"itemWidth"}),` is a function, it is read again when the list changes: an item added, removed or
replaced. A field changed in place (`,e.jsx(n.code,{children:"device.alerts.push(alert)"}),") does not move the items. Pass ",e.jsx(n.code,{children:"reactiveSize"}),` to follow
such changes, at the cost of a reactive proxy and a dependency per item (story `,e.jsx(n.code,{children:"…-virtualcol--reactive-size"}),`). Chromium
caps a scrolling height at 33,554,432 px: past about 670,000 rows of 50 px, the end of a list cannot be reached.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSVirtualGrid"})," emits ",e.jsx(n.code,{children:"update:range"})," (",e.jsx(n.code,{children:"{ first, end }"}),", ",e.jsx(n.code,{children:"end"}),` excluded) when the rows it renders change, for a list that
loads them as the user scrolls. A row that is `,e.jsx(n.code,{children:"null"})," in ",e.jsx(n.code,{children:"items"}),` is not received yet: it keeps its place and shows the
`,e.jsx(n.code,{children:"placeholder"})," slot. Screen readers see a table with all its rows, rendered or not (",e.jsx(n.code,{children:"aria-rowcount"}),", ",e.jsx(n.code,{children:"aria-rowindex"}),`).
The type of its `,e.jsx(n.code,{children:"columns"}),", ",e.jsx(n.code,{children:"VirtualGridColumn"}),", is exported from ",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/utils"}),`. A
column aligns its content (`,e.jsx(n.code,{children:"align"}),": ",e.jsx(n.code,{children:'"start"'})," by default, ",e.jsx(n.code,{children:'"center"'})," or ",e.jsx(n.code,{children:'"end"'}),"), and ",e.jsx(n.code,{children:"rowAttrs"}),`, a function of the
item, gives a received row a class and a style of its own.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useElementPosition"})," and ",e.jsx(n.code,{children:"useVirtualAnchor"})," (",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),`) and the
`,e.jsx(n.code,{children:"utils/virtuals"})," functions are exported for these components. Nothing to do: no application uses them yet."]}),`
`,e.jsxs(n.h3,{id:"virtual-lists-render-less-while-scrolling-and-load-their-images-ahead-821",children:["Virtual lists render less while scrolling, and load their images ahead (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSVirtualCol"}),", ",e.jsx(n.code,{children:"FSVirtualRow"}),", ",e.jsx(n.code,{children:"FSVirtualWrap"})," and ",e.jsx(n.code,{children:"FSVirtualGrid"}),` render again only when the items they show change,
no longer at each scroll event: their content, and the components of their cells, rendered again at each pixel.`]}),`
`,e.jsxs(n.p,{children:["An ",e.jsx(n.code,{children:"FSVirtualGrid"})," that scrolls with the page or an ",e.jsx(n.code,{children:"FSFadeOut"}),` no longer moves its rows in JavaScript after each scroll
event, one frame or more behind the page: they sit at their place in its whole height, and the browser scrolls them with
the page. Its header is out of the area that scrolls sideways, and stays at the top in CSS (`,e.jsx(n.code,{children:"position: sticky"}),`); it
follows the sideways scroll of the rows. Each row of the grid is a component of its own: when a row comes in or goes out,
the others, which did not change, are not rendered again. In Storybook, on the device list, a scroll step of 4 px takes
1.4 ms of script instead of 4.1, and a new row about 5 ms instead of 8.2; above all, this work no longer holds the rows
back.`]}),`
`,e.jsxs(n.p,{children:["An image in a virtual list (",e.jsx(n.code,{children:"FSImage"}),", ",e.jsx(n.code,{children:"FSImageUI"}),`) loads as soon as its row is rendered, ahead and out of the screen,
instead of waiting to be on screen (`,e.jsx(n.code,{children:"eager"})," of ",e.jsx(n.code,{children:"v-img"}),`), and shows without fading in: a row that comes on screen already
has its image, where a white square filled in over 0.3 s. Tiles are rendered two rows ahead, rows of a table ten. After
a scroll of half a screen, no image on screen is white, in a table or in tiles. Elsewhere, an image still loads when it
shows, and fades in. `,e.jsx(n.code,{children:"provideEagerImages"})," and ",e.jsx(n.code,{children:"useEagerImages"})," (",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),`)
carry this to the images of a list.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"v-img"})," wraps the image and its placeholder in a ",e.jsx(n.code,{children:"<Transition>"}),", even with ",e.jsx(n.code,{children:"transition: false"}),`. In a virtual list,
`,e.jsx(n.code,{children:"FSImageUI"})," now renders them without one, and gives ",e.jsx(n.code,{children:"v-img"})," its ",e.jsx(n.code,{children:"placeholder"})," slot only while ",e.jsx(n.code,{children:"loading"}),`: an empty
placeholder showed while each image loaded, then left with a transition that forced a layout of the whole page, once per
row. On the device list, in a production build, a row takes about 10 % less script (2.4 ms instead of 2.6 to 2.8), and
no layout is forced any more (story `,e.jsx(n.code,{children:"Shared/Components/ImageUI"}),", ",e.jsx(n.code,{children:"…--in-virtual-list"}),")."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSBadge"})," takes a ",e.jsx(n.code,{children:"dot"}),`: a dot alone, without text, at the top right corner of its content (story
`,e.jsx(n.code,{children:"Shared/Components/Badge"}),", ",e.jsx(n.code,{children:"…--dot"}),")."]}),`
`,e.jsxs(n.p,{children:["The values of a column filter (",e.jsx(n.code,{children:"FSTableFilterMenu"}),") are a virtual list (",e.jsx(n.code,{children:"FSVirtualCol"}),`): only those in view are
rendered. The menu of a column of 500 values opens in about 25 ms instead of 350 (story
`,e.jsx(n.code,{children:"Shared/Components/Lists/VirtualTable"}),", ",e.jsx(n.code,{children:"…--long-filter-list"}),"). An ",e.jsx(n.code,{children:"FSVirtualCol"})," with a ",e.jsx(n.code,{children:"height"}),` scrolls by itself: it
now renders what fits in its own box, wherever it is on screen, even before its first measure or while a parent is
scaled (a menu opening, story `,e.jsx(n.code,{children:"…-virtualcol--in-scaled-parent"}),")."]}),`
`,e.jsxs(n.h3,{id:"fsmenu-takes-lazy-821",children:[e.jsx(n.code,{children:"FSMenu"})," takes ",e.jsx(n.code,{children:"lazy"})," (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),")"]}),`
`,e.jsxs(n.p,{children:["With ",e.jsx(n.code,{children:"lazy"}),", an ",e.jsx(n.code,{children:"FSMenu"})," mounts its ",e.jsx(n.code,{children:"v-menu"}),` only when it first opens, from a click on the activator or from
`,e.jsx(n.code,{children:"v-model"}),": until then, it renders its activator alone, with ",e.jsx(n.code,{children:"aria-haspopup"})," and ",e.jsx(n.code,{children:"aria-expanded"}),`. A closed menu on each
row of a list costs its activator only. `,e.jsx(n.code,{children:"FSConnectivity"}),", ",e.jsx(n.code,{children:"FSStatus"}),", ",e.jsx(n.code,{children:"FSWorstAlert"})," and the ",e.jsx(n.code,{children:"+N"}),` chip of
`,e.jsx(n.code,{children:"FSChipGroup"})," use it. Its attributes (",e.jsx(n.code,{children:"location"}),", ",e.jsx(n.code,{children:"closeOnContentClick"}),`…) now go to the menu only (story
`,e.jsx(n.code,{children:"Shared/Components/Menu"}),", ",e.jsx(n.code,{children:"…--lazy"}),")."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSMenu
  :lazy="true"
  v-model="menu"
>
  <template #activator="{ props: activatorProps }">
    <FSButton label="Details" v-bind="activatorProps" />
  </template>
  <FSCard>…</FSCard>
</FSMenu>
`})}),`
`,e.jsxs(n.h3,{id:"fsstatusescarousel-takes-statusesperpage-and-usestatusescarouselsize-gives-the-size-a-list-needs-821-822",children:[e.jsx(n.code,{children:"FSStatusesCarousel"})," takes ",e.jsx(n.code,{children:"statusesPerPage"}),", and ",e.jsx(n.code,{children:"useStatusesCarouselSize"})," gives the size a list needs (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/822",rel:"nofollow",children:"#822"}),")"]}),`
`,e.jsxs(n.p,{children:["With ",e.jsx(n.code,{children:"statusesPerPage"}),", no page of the carousel shows more statuses than that: the statuses without ",e.jsx(n.code,{children:"groupBy"}),` (one group
each) share the first pages, then the groups of each grouped status spread over the next ones, never mixed with another
status. The arrows show only when there is more than one page, and a single page shows without `,e.jsx(n.code,{children:"v-window"}),". ",e.jsx(n.code,{children:"null"}),`
(default) keeps one page per status with all its groups, as in the tiles (story
`,e.jsx(n.code,{children:"Shared/Components/DeviceOrganisations/StatusesCarousel"}),", ",e.jsx(n.code,{children:"…--statuses-per-page"}),")."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"useStatusesCarouselSize"})," (",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),`) reads the statuses of the loaded
devices and gives `,e.jsx(n.code,{children:"statusesPerPage"}),", the statuses of the widest page, up to a limit, and ",e.jsx(n.code,{children:"carouselWidth"}),`, the width of
such a page in px, with the arrows if a device has several pages. The carousel displays itself with the dimensions this
width comes from: a list never repeats them. No page overflows, and the arrows stay in place from one page to the next.
The size never shrinks while the list is shown: sorting, filtering or scrolling does not move the columns (story
`,e.jsx(n.code,{children:"…--common-size"}),")."]}),`
`,e.jsxs(n.p,{children:["A column of ",e.jsx(n.code,{children:"FSVirtualTable"})," takes ",e.jsx(n.code,{children:"contentWidth"}),`, the width of the content of its cells in px, when the list knows it.
The table adds the margins of a cell, and the column does not stretch. The status column of
`,e.jsx(n.code,{children:"FSBaseDeviceOrganisationsList"}),` uses both, with 6 statuses side by side at most (story
`,e.jsx(n.code,{children:"Core/Components/Lists/Base Lists/BaseDeviceOrganisationsList"}),", ",e.jsx(n.code,{children:"…--status-column"}),")."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`const { statusesPerPage, carouselWidth } = useStatusesCarouselSize(() => devices.value
  .map(({ modelStatuses, status }) => ({ modelStatuses, deviceStatuses: status.statuses })), 6);

const headersOptions = computed(() => ({ status: { contentWidth: carouselWidth.value } }));
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSStatusesCarousel
  :modelStatuses="item.modelStatuses"
  :deviceStatuses="item.status.statuses"
  :statusesPerPage="statusesPerPage"
/>
`})}),`
`,e.jsxs(n.h3,{id:"the-header-of-fsvirtualgrid-sticks-under-the-title-of-a-view-821",children:["The header of ",e.jsx(n.code,{children:"FSVirtualGrid"})," sticks under the title of a view (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/821",rel:"nofollow",children:"#821"}),")"]}),`
`,e.jsxs(n.p,{children:["In an ",e.jsx(n.code,{children:"FSEntityView"})," or an ",e.jsx(n.code,{children:"FSSimpleView"}),`, the title and the toolbar stay at the top when the page scrolls. The header of
an `,e.jsx(n.code,{children:"FSVirtualGrid"})," that scrolls with the page now sticks below them, without a ",e.jsx(n.code,{children:"topOffset"}),`: the view measures what stays
at the top and gives it to its content. A `,e.jsx(n.code,{children:"topOffset"})," you pass still wins, and a grid with a ",e.jsx(n.code,{children:"height"}),`, or inside an
`,e.jsx(n.code,{children:"FSFadeOut"})," of its own, keeps its header at the top of its own scroll. Stories ",e.jsx(n.code,{children:"…-virtualgrid--in-entity-view"}),` and
`,e.jsx(n.code,{children:"Tests/VirtualTable/Pages"})," (a device page with tabs, the devices page)."]}),`
`,e.jsxs(n.p,{children:["Nothing to do in an application. A ",e.jsx(n.code,{children:"topOffset"})," written to sit under the title of a view (",e.jsx(n.code,{children:"[152, 140]"}),`) can go. Behind
it, `,e.jsx(n.code,{children:"FSFadeOut"})," takes a ",e.jsx(n.code,{children:"stickyOffset"})," (default ",e.jsx(n.code,{children:"0"}),") that it gives to what scrolls in it; ",e.jsx(n.code,{children:"useStickyHeight"}),`,
`,e.jsx(n.code,{children:"useStickyOffset"})," and ",e.jsx(n.code,{children:"provideStickyOffset"})," are exported from ",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),"."]}),`
`,e.jsxs(n.h3,{id:"fsfadeout-no-longer-fades-its-edges-591",children:[e.jsx(n.code,{children:"FSFadeOut"})," no longer fades its edges (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/591",rel:"nofollow",children:"#591"}),")"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The content no longer fades out at the top and bottom edges: the mask is gone. ",e.jsx(n.code,{children:"disableTopMask"}),", ",e.jsx(n.code,{children:"disableBottomMask"}),`
and `,e.jsx(n.code,{children:"maskHeight"})," are still accepted and have no effect."]}),`
`,e.jsx(n.li,{children:"A change of size is no longer animated."}),`
`,e.jsxs(n.li,{children:[`Like the vertical scrollbar on the right, the horizontal one now sits under the content when the scrollbar is outside
(`,e.jsx(n.code,{children:"scrollOutside"}),", not on a touch screen). As ",e.jsx(n.code,{children:"hideHorizontalOverflow"}),` hides the horizontal overflow and its scrollbar,
the new `,e.jsx(n.code,{children:"hideVerticalOverflow"})," hides the vertical ones."]}),`
`,e.jsxs(n.li,{children:["The new ",e.jsx(n.code,{children:"alwaysShowScrollbar"})," shows the scrollbars without hovering (with a mouse)."]}),`
`]}),`
`,e.jsxs(n.p,{children:["To check in your application: the 22 files of DAT-Foundation and the 3 of X-Controls that use ",e.jsx(n.code,{children:"FSFadeOut"}),` lose the
fade. The `,e.jsx(n.code,{children:":disableTopMask"})," and ",e.jsx(n.code,{children:":disableBottomMask"})," of ",e.jsx(n.code,{children:"BaseDrawer"}),", ",e.jsx(n.code,{children:"SubgroupingFilterWidget"})," and ",e.jsx(n.code,{children:"FBaseDashboard"}),`
can go.`]}),`
`,e.jsxs(n.h3,{id:"v-css-vars-change-a-style-without-re-rendering-the-component-805",children:[e.jsx(n.code,{children:"v-css-vars"}),": change a style without re-rendering the component (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/805",rel:"nofollow",children:"#805"}),")"]}),`
`,e.jsxs(n.p,{children:["A computed style read in a render (",e.jsx(n.code,{children:':style="{ transform: … }"'}),`) re-renders the whole component on each change. This is
costly for a position that follows the mouse or the scroll. The new directive `,e.jsx(n.code,{children:"v-css-vars"}),`
(`,e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/directives"}),`) takes a function that returns CSS variables. It follows that
function itself, like `,e.jsx(n.code,{children:"v-show"}),", and writes the variables on the element without re-rendering the component; ",e.jsx(n.code,{children:"null"}),`
removes a variable. Story `,e.jsx(n.code,{children:"shared-directives-cssvars--default"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<FSCard
  v-css-vars="positionVars"
  style="transform: translateX(var(--position))"
/>
`})}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:'// In setup: the directive follows `position` and writes the variable again, without re-rendering the component.\nconst positionVars = () => ({ "--position": sizeToVar(position.value) });\n'})}),`
`,e.jsxs(n.p,{children:["Declare it in the component (",e.jsx(n.code,{children:"directives: { cssVars: vCssVars }"}),`). Nothing to do: it is new. A component that writes
a style straight into the DOM to avoid a re-render, like the dashboards of DAT-Foundation, can use it instead.`]}),`
`,e.jsxs(n.h3,{id:"text-components-no-longer-write-the-font-variables-into-their-style-813-814",children:["Text components no longer write the font variables into their style (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/813",rel:"nofollow",children:"#813"}),", ",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/814",rel:"nofollow",children:"#814"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSText"}),", ",e.jsx(n.code,{children:"FSSpan"}),", ",e.jsx(n.code,{children:"FSLink"}),", ",e.jsx(n.code,{children:"FSMarkdown"}),", ",e.jsx(n.code,{children:"FSTextField"}),", ",e.jsx(n.code,{children:"FSTextArea"}),", ",e.jsx(n.code,{children:"FSSelectField"}),", ",e.jsx(n.code,{children:"FSAutocompleteField"}),`,
`,e.jsx(n.code,{children:"FSMarkdownField"})," and ",e.jsx(n.code,{children:"FSLexicalField"})," used to write the 21 font variables of the application (",e.jsx(n.code,{children:"fontStyles"}),` of
`,e.jsx(n.code,{children:"useBreakpoints"}),", which the ",e.jsx(n.code,{children:"text-*"})," classes read) into their own ",e.jsx(n.code,{children:"style"}),`. They are now declared once, in a stylesheet
that the library adds to the page, on the class `,e.jsx(n.code,{children:"fs-text-fonts"}),` that these components carry. Texts look the same, at
every window width. With the CPU slowed down 4 times, 2,000 `,e.jsx(n.code,{children:"FSText"}),` mount with 54 ms of script instead of 90 ms, and
2,000 `,e.jsx(n.code,{children:"FSSpan"})," with 57 ms instead of 83 ms. Stories ",e.jsx(n.code,{children:"shared-components-text--fonts"})," and ",e.jsx(n.code,{children:"shared-components-span--fonts"}),`
check the size of each `,e.jsx(n.code,{children:"font"}),", and ",e.jsx(n.code,{children:"tests-textfonts--body-font"})," the text of each of these components."]}),`
`,e.jsxs(n.p,{children:["Nothing to do. ",e.jsx(n.code,{children:"useTextFonts"})," (",e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),`) is exported for the components of
the library: its first call adds the stylesheet, which then follows the window across the width of `,e.jsx(n.code,{children:"isMobileSized"}),"."]}),`
`,e.jsxs(n.h3,{id:"undeclared-attributes-reach-a-component-once-761",children:["Undeclared attributes reach a component once (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/761",rel:"nofollow",children:"#761"}),")"]}),`
`,e.jsxs(n.p,{children:["21 components relay their attributes to an inner element: the fields (",e.jsx(n.code,{children:"FSTextField"}),", ",e.jsx(n.code,{children:"FSSelectField"}),", ",e.jsx(n.code,{children:"FSTagField"}),`,
`,e.jsx(n.code,{children:"FSTextArea"}),", ",e.jsx(n.code,{children:"FSTimeField"}),", ",e.jsx(n.code,{children:"FSTreeViewField"}),"…), ",e.jsx(n.code,{children:"FSCheckbox"}),", ",e.jsx(n.code,{children:"FSRadio"}),", ",e.jsx(n.code,{children:"FSSwitch"}),", ",e.jsx(n.code,{children:"FSSlider"}),", ",e.jsx(n.code,{children:"FSRangeSlider"}),`, the
`,e.jsx(n.code,{children:"FSButtonFile*"})," buttons and ",e.jsx(n.code,{children:"FSButton"})," with ",e.jsx(n.code,{children:'variant="icon"'}),`. Each attribute used to reach both the root and the inner
element. Now:`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["an undeclared ",e.jsx(n.code,{children:"class"})," or ",e.jsx(n.code,{children:"style"})," applies to the ",e.jsx(n.strong,{children:"root only"}),";"]}),`
`,e.jsxs(n.li,{children:["an undeclared listener (",e.jsx(n.code,{children:"@keydown"}),", ",e.jsx(n.code,{children:"@keyup"}),"…) is bound to the ",e.jsx(n.strong,{children:"inner element only"}),", so it runs once instead of twice;"]}),`
`,e.jsxs(n.li,{children:["every other attribute (",e.jsx(n.code,{children:"id"}),", ",e.jsx(n.code,{children:"name"}),", ",e.jsx(n.code,{children:"aria-*"}),"…) still reaches both."]}),`
`]}),`
`,e.jsx(n.p,{children:"To check in your application:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["a ",e.jsx(n.code,{children:"style"})," or ",e.jsx(n.code,{children:"class"}),` that adds spacing or size: it applied twice, it now applies once. For example
`,e.jsx(n.code,{children:'<FSSwitch style="padding-top: 32px">'})," moved the switch 32 px below its label; it now lines up with it;"]}),`
`,e.jsxs(n.li,{children:["a ",e.jsx(n.code,{children:"style"})," that rotates or moves an icon button (",e.jsx(n.code,{children:'variant="icon"'}),"): two rotations of 180° showed none, one now shows;"]}),`
`,e.jsx(n.li,{children:"a handler that guarded against being called twice can drop the guard;"}),`
`,e.jsx(n.li,{children:"on mobile, select, autocomplete, date and tree-view fields open their overlay on a tap on the input, not on the label."}),`
`]}),`
`,e.jsxs(n.h3,{id:"parents-receive-each-event-once-762",children:["Parents receive each event once (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/762",rel:"nofollow",children:"#762"}),")"]}),`
`,e.jsx(n.p,{children:"These components relayed an event without declaring it, so the parent's handler ran twice:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"update:modelValue"}),": ",e.jsx(n.code,{children:"FSFolderTile"}),", ",e.jsx(n.code,{children:"FSGroupTile"}),", ",e.jsx(n.code,{children:"FSDashboardOrganisationTile"}),", ",e.jsx(n.code,{children:"FSDashboardOrganisationTypeTile"}),`,
`,e.jsx(n.code,{children:"FSDashboardShallowTile"}),", ",e.jsx(n.code,{children:"FSUserOrganisationTile"}),", ",e.jsx(n.code,{children:"FSServiceAccountOrganisationTile"}),", ",e.jsx(n.code,{children:"FSTilePlaylistsList"}),`,
`,e.jsx(n.code,{children:"FSTileUserOrganisationsList"}),", ",e.jsx(n.code,{children:"FSSlider"}),";"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"error"}),": ",e.jsx(n.code,{children:"FSImageUI"}),"."]}),`
`]}),`
`,e.jsx(n.p,{children:"A handler that toggled a value cancelled itself; one that assigns the new value sees no difference:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<template>
  <FSFolderTile
    :folderId="folderId"
    :modelValue="selected"
    @update:modelValue="onSelect"
  />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import FSFolderTile from "@dative-gpi/foundation-core-components/components/tiles/FSFolderTile.vue";

export default defineComponent({
  name: "FolderPicker",
  components: { FSFolderTile },
  props: {
    folderId: { type: String, required: true }
  },
  setup() {
    const selected = ref(false);

    // Assign the value the event carries: right before and after this release.
    // \`selected.value = !selected.value\` toggled twice before this release, so it did nothing.
    const onSelect = (value: boolean): void => {
      selected.value = value;
    };

    return { selected, onSelect };
  }
});
<\/script>
`})}),`
`,e.jsxs(n.p,{children:["Stories that check it: ",e.jsx(n.code,{children:"core-components-tiles-folder--selection-emits-once"}),", ",e.jsx(n.code,{children:"shared-components-slider--change-emits-once"}),`,
`,e.jsx(n.code,{children:"shared-components-imageui--load-error-emits-once"}),"."]}),`
`,e.jsxs(n.h3,{id:"an-emptied-field-emits-null-and-keeps-what-else-you-entered-789",children:["An emptied field emits ",e.jsx(n.code,{children:"null"}),", and keeps what else you entered (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/789",rel:"nofollow",children:"#789"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"null"}),` is the library's "no value". An emptied field now emits it, whether with its clear button or the keyboard, and the
fields built on it pass it on instead of another value:`]}),`
`,e.jsxs(n.p,{children:[`| Component | Emptied, it emitted | It emits |
|---|---|---|
| `,e.jsx(n.code,{children:"FSNumberField"})," (keyboard, or a text with no number such as ",e.jsx(n.code,{children:"-"}),") | ",e.jsx(n.code,{children:"0"})," | ",e.jsx(n.code,{children:"null"}),` |
| `,e.jsx(n.code,{children:"FSTimeField"})," | ",e.jsx(n.code,{children:"0"})," | ",e.jsx(n.code,{children:"null"}),` |
| `,e.jsx(n.code,{children:"FSTimeStepField"})," | ",e.jsx(n.code,{children:"{ value: 0, unit }"})," | ",e.jsx(n.code,{children:"null"}),` |
| `,e.jsx(n.code,{children:"FSPeriodicField"})," (number of days, day of the year) | a cron with ",e.jsx(n.code,{children:"*/0"})," or ",e.jsx(n.code,{children:"0"})," | ",e.jsx(n.code,{children:"null"}),` |
| `,e.jsx(n.code,{children:"FSMapAddressField"})," (latitude or longitude) | the address at coordinate ",e.jsx(n.code,{children:"0"})," | ",e.jsx(n.code,{children:"null"})," |"]}),`
`,e.jsxs(n.p,{children:[`These fields are built from several parts (a number and a unit, a latitude and a longitude, a number of days and a
time). The parts you entered stay on screen while the value is `,e.jsx(n.code,{children:"null"}),": empty the number of a ",e.jsx(n.code,{children:"FSTimeStepField"}),` set to
"Day", and "Day" stays selected; type a number again, and the field emits it in days. A `,e.jsx(n.code,{children:"null"}),` your application sets
itself (a form reset) empties the whole field. Also:`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSNumberField"})," keeps the text you type (",e.jsx(n.code,{children:"45."})," while you type ",e.jsx(n.code,{children:"45.7"}),", ",e.jsx(n.code,{children:"1,5"}),`): a decimal point no longer disappears
when the page re-renders during typing;`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSTimeField"})," and ",e.jsx(n.code,{children:"FSTimeStepField"})," with no value show an empty number, not ",e.jsx(n.code,{children:"0"}),";"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSPeriodicField"}),`: changing the number of days or the day of the year keeps the time you chose (it went back to 00:00).
Its `,e.jsx(n.code,{children:"modelValue"})," is no longer required (default ",e.jsx(n.code,{children:"null"}),", story ",e.jsx(n.code,{children:"shared-components-input-fields-periodicfield--empty"}),");"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSMapAddressField"}),`: typing coordinates no longer raises unhandled promise rejections in the console, and its
`,e.jsx(n.code,{children:"modelValue"})," defaults to ",e.jsx(n.code,{children:"null"}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"update:modelValue"})," of ",e.jsx(n.code,{children:"FSTextField"})," and of the fields built on it is typed with ",e.jsx(n.code,{children:"| null"}),`: a handler that does not
expect it no longer compiles. To check in your application:`]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["a handler of these fields' ",e.jsx(n.code,{children:"update:modelValue"})," that calls a method on the value (",e.jsx(n.code,{children:"$event.toString()"}),`) or declares
`,e.jsx(n.code,{children:"(value: number)"}),": handle ",e.jsx(n.code,{children:"null"}),". In DAT-Foundation: ",e.jsx(n.code,{children:"ScenarioValueSelector"})," (",e.jsx(n.code,{children:"$event.toString()"}),`, which threw when the
field was cleared), `,e.jsx(n.code,{children:"GraphVariable"}),", ",e.jsx(n.code,{children:"ChartVariablesTable"}),", ",e.jsx(n.code,{children:"MapEditLocationAddress"}),";"]}),`
`,e.jsxs(n.li,{children:["a value bound with ",e.jsx(n.code,{children:"v-model"})," to a number field can now be ",e.jsx(n.code,{children:"null"})," after the user empties it."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<template>
  <FSNumberField
    :modelValue="threshold"
    @update:modelValue="onUpdateThreshold"
  />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ThresholdField",
  setup() {
    const threshold = ref<number | null>(null);

    // An emptied field: no threshold.
    const onUpdateThreshold = (value: number | null): void => {
      threshold.value = value;
    };

    return { threshold, onUpdateThreshold };
  }
});
<\/script>
`})}),`
`,e.jsxs(n.p,{children:["Stories that check it: ",e.jsx(n.code,{children:"shared-components-input-fields-numberfield--emptied-emits-null"}),", and the ",e.jsx(n.code,{children:"emptied-part"}),` story
of `,e.jsx(n.code,{children:"shared-components-input-fields-timefield"}),", ",e.jsx(n.code,{children:"shared-components-input-fields-timestepfield"}),`,
`,e.jsx(n.code,{children:"shared-components-input-fields-periodicfield"})," and ",e.jsx(n.code,{children:"shared-components-mapaddressfield"}),"."]}),`
`,e.jsxs(n.h3,{id:"more-fields-emit-null-when-emptied-791",children:["More fields emit ",e.jsx(n.code,{children:"null"})," when emptied (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/791",rel:"nofollow",children:"#791"}),")"]}),`
`,e.jsx(n.p,{children:"The rule above now covers the other fields built from several parts:"}),`
`,e.jsxs(n.p,{children:[`| Component | Emptied, it emitted | It emits |
|---|---|---|
| `,e.jsx(n.code,{children:"FSDurationField"})," (hours and minutes) | ",e.jsx(n.code,{children:"0"})," | ",e.jsx(n.code,{children:"null"}),` |
| `,e.jsx(n.code,{children:"FSTermField"}),' (number of "Past x days", "x hours before"…) | the period with ',e.jsx(n.code,{children:"1"})," (",e.jsx(n.code,{children:"now - 1d"}),") | ",e.jsx(n.code,{children:"null"})," for ",e.jsx(n.code,{children:"startDate"})," and ",e.jsx(n.code,{children:"endDate"}),` |
| `,e.jsx(n.code,{children:"FSTermField"})," (an empty or invalid expression) | nothing: the parent kept the previous period | ",e.jsx(n.code,{children:"null"})," for ",e.jsx(n.code,{children:"startDate"})," and ",e.jsx(n.code,{children:"endDate"})," |"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSDurationField"}),": hours emptied with minutes left still give the minutes (",e.jsx(n.code,{children:"30"})," minutes). ",e.jsx(n.code,{children:"FSTermField"}),`: the setting
stays selected while the period is `,e.jsx(n.code,{children:"null"}),`; type a number again and the field emits the period. "Pick dates" changes the
setting once the dates are picked: cancelling the dialog leaves the previous setting.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSTermField"})," ",e.jsx(n.code,{children:"startDate"})," and ",e.jsx(n.code,{children:"endDate"})," are optional and accept ",e.jsx(n.code,{children:"null"})," (default ",e.jsx(n.code,{children:"null"}),`, the field then shows no
setting). `,e.jsx(n.code,{children:"FSRangePicker"}),", ",e.jsx(n.code,{children:"FSInstantPicker"})," and ",e.jsx(n.code,{children:"FSDateSelectPresetConfiguration"})," pass the ",e.jsx(n.code,{children:"null"}),` period on to your
application, and accept it back: the pickers hide their slider until there is a period. `,e.jsx(n.code,{children:"FSSelectDateSetting"}),`
`,e.jsx(n.code,{children:"modelValue"})," accepts ",e.jsx(n.code,{children:"null"})," (nothing selected)."]}),`
`,e.jsxs(n.p,{children:["To check in your application: a period bound to one of these components can now be ",e.jsx(n.code,{children:"null"}),`. Decide what the screen does
without a period, for example load nothing. In DAT-Foundation, `,e.jsx(n.code,{children:"FSTermField"})," in ",e.jsx(n.code,{children:"MainAlertsList"}),", ",e.jsx(n.code,{children:"BaseAnalysis"}),`,
`,e.jsx(n.code,{children:"GraphSectionEditable"}),", ",e.jsx(n.code,{children:"GraphSectionNoEditable"}),", ",e.jsx(n.code,{children:"DeviceOrganisationConnectivityAlertsList"}),`,
`,e.jsx(n.code,{children:"MainConnectivityAlertsList"}),", ",e.jsx(n.code,{children:"DashboardRightHeader"}),", ",e.jsx(n.code,{children:"EditDashboardDatePreset"}),", ",e.jsx(n.code,{children:"OptionDashboardDatePreset"}),`,
`,e.jsx(n.code,{children:"ScenarioAlertInfo"}),", ",e.jsx(n.code,{children:"DatePresetWidget"}),", ",e.jsx(n.code,{children:"DashboardBaseView"}),"; ",e.jsx(n.code,{children:"FSDateSelectPresetConfiguration"}),` in
`,e.jsx(n.code,{children:"AbsoluteProfitsConfiguration"}),", ",e.jsx(n.code,{children:"ChartConfiguration"}),", ",e.jsx(n.code,{children:"RelativeProfitsConfiguration"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<template>
  <FSTermField
    v-model:startDate="startDate"
    v-model:endDate="endDate"
  />
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch } from "vue";

import { useAlerts } from "@dative-gpi/foundation-core-services/composables";

export default defineComponent({
  name: "AlertsPeriod",
  setup() {
    const { getMany: getManyAlerts } = useAlerts();

    const startDate = ref<string | null>("now - 1d");
    const endDate = ref<string | null>("now");

    // No period (a number or an expression emptied in the field): nothing to load.
    const filters = computed(() => startDate.value == null || endDate.value == null
      ? null
      : { startDate: startDate.value, endDate: endDate.value });

    watch(filters, () => {
      if (filters.value != null) {
        getManyAlerts(filters.value);
      }
    }, { immediate: true });

    return { startDate, endDate };
  }
});
<\/script>
`})}),`
`,e.jsx(n.p,{children:"Also, with nothing to do:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSClock"})," no longer emits back a value your application sets."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSColorField"})," follows an ",e.jsx(n.code,{children:"opacityValue"})," changed alone (it waited for a ",e.jsx(n.code,{children:"modelValue"})," change)."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Stories that check it: the ",e.jsx(n.code,{children:"emptied-part"})," story of ",e.jsx(n.code,{children:"shared-components-input-fields-durationfield"}),` and
`,e.jsx(n.code,{children:"shared-components-input-fields-termfield"}),", and ",e.jsx(n.code,{children:"shared-components-clock--emits-only-on-change"}),"."]}),`
`,e.jsxs(n.h3,{id:"fsplotperselector-is-replaced-by-fsselectplotper-and-fsplotperfield-792",children:[e.jsx(n.code,{children:"FSPlotPerSelector"})," is replaced by ",e.jsx(n.code,{children:"FSSelectPlotPer"})," and ",e.jsx(n.code,{children:"FSPlotPerField"})," (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/792",rel:"nofollow",children:"#792"}),")"]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSPlotPerSelector"})," is removed: an application that uses it no longer compiles. Two components replace it:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSSelectPlotPer"})," (",e.jsx(n.code,{children:"foundation-shared-components"}),") chooses the mode only: ",e.jsx(n.code,{children:"modelValue"})," is a ",e.jsx(n.code,{children:"PlotPer"})," or ",e.jsx(n.code,{children:"null"}),`.
`,e.jsx(n.code,{children:"allowedPlotPers"}),", ",e.jsx(n.code,{children:"label"}),", ",e.jsx(n.code,{children:"hideHeader"}),", ",e.jsx(n.code,{children:"clearable"})," as before; other attributes (",e.jsx(n.code,{children:"required"}),", ",e.jsx(n.code,{children:"rules"}),", ",e.jsx(n.code,{children:"maxWidth"}),`…)
reach the select. Its default slot receives the chosen mode (`,e.jsx(n.code,{children:'#default="{ plotPer }"'}),`), to show what depends on it
next to the select (story `,e.jsx(n.code,{children:"shared-components-selects-selectplotper--with-slot"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSPlotPerField"})," (",e.jsx(n.code,{children:"foundation-core-components"}),`) chooses the mode and, for "Personalized", the grouping. Like the
other fields built from several parts, it emits a complete value or `,e.jsx(n.code,{children:"null"}),`: "Personalized" without a grouping, or no
mode, is `,e.jsx(n.code,{children:"null"})," (it was ",e.jsx(n.code,{children:"{ plotPer: PlotPer.Grouping, groupingId: null }"}),`). The mode stays selected while the grouping
is empty (story `,e.jsx(n.code,{children:"core-components-fields-plotperfield--emptied-part"}),"). ",e.jsx(n.code,{children:"hidePlotPer"}),` shows the grouping only, the mode
being set by the value (it was `,e.jsx(n.code,{children:"showSelector: false"}),", story ",e.jsx(n.code,{children:"core-components-fields-plotperfield--hide-plot-per"}),")."]}),`
`]}),`
`,e.jsx(n.p,{children:"What to use instead:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["only the mode (",e.jsx(n.code,{children:"allowedPlotPers"})," without ",e.jsx(n.code,{children:"PlotPer.Grouping"}),", ",e.jsx(n.code,{children:"$event.plotPer"})," read alone): ",e.jsx(n.code,{children:"FSSelectPlotPer"}),`, with the
mode as value. In DAT-Foundation: `,e.jsx(n.code,{children:"EditChartSerie"}),", ",e.jsx(n.code,{children:"ScenarioAlertInfo"}),";"]}),`
`,e.jsxs(n.li,{children:["the mode and the grouping: ",e.jsx(n.code,{children:"FSPlotPerField"}),", and handle ",e.jsx(n.code,{children:"null"}),". In DAT-Foundation: ",e.jsx(n.code,{children:"GraphSectionEditable"}),`,
`,e.jsx(n.code,{children:"GraphSectionNoEditable"}),", ",e.jsx(n.code,{children:"ChartConfiguration"}),";"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"plotPerSelectorProps"}),", ",e.jsx(n.code,{children:"groupingAutocompleteProps"}),", ",e.jsx(n.code,{children:"showSelector"})," and ",e.jsx(n.code,{children:"showGroupingAutocomplete"})," are removed."]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-vue",children:`<template>
  <FSPlotPerField
    :modelValue="plotPer"
    @update:modelValue="onUpdatePlotPer"
  />
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "SeriePlotPer",
  setup() {
    const plotPer = ref<{ plotPer: PlotPer, groupingId: string | null } | null>({ plotPer: PlotPer.Device, groupingId: null });

    // \`null\`: "Personalized" without a grouping yet, nothing to plot.
    const onUpdatePlotPer = (value: { plotPer: PlotPer, groupingId: string | null } | null): void => {
      plotPer.value = value;
    };

    return { plotPer, onUpdatePlotPer };
  }
});
<\/script>
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"FSMagicField"})," of type ",e.jsx(n.code,{children:"PlotPerField"})," uses ",e.jsx(n.code,{children:"FSPlotPerField"}),", and ",e.jsx(n.code,{children:"FSSelectPlotPer"})," when ",e.jsx(n.code,{children:"showGroupingAutocomplete"}),` is
`,e.jsx(n.code,{children:"false"}),`: a dashboard variable of a dashboard organisation type keeps "Personalized" without a grouping, chosen later in
each dashboard (story `,e.jsx(n.code,{children:"core-components-fields-magicfield--plot-per-without-grouping"}),"). ",e.jsx(n.code,{children:"showGroupingAutocomplete"}),` is now
a declared prop of `,e.jsx(n.code,{children:"FSMagicField"}),"; ",e.jsx(n.code,{children:"meta.showSelector"})," works as before. Nothing to do in ",e.jsx(n.code,{children:"PlotPerVariableConfiguration"}),"."]}),`
`,e.jsx(n.p,{children:"Also:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSMagicField"}),": an emptied field emits ",e.jsx(n.code,{children:"null"})," once. It went on with ",e.jsx(n.code,{children:"null"})," and threw (",e.jsx(n.code,{children:"null.toString()"}),`) for a number,
a switch, a date or a time (story `,e.jsx(n.code,{children:"core-components-fields-magicfield--emptied-number-emits-null"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSMagicConfigField"}),": ",e.jsx(n.code,{children:"0"})," and ",e.jsx(n.code,{children:"false"})," are values, emitted alone. The field emitted ",e.jsx(n.code,{children:"null"}),` just before them (story
`,e.jsx(n.code,{children:"core-components-input-fields-magicconfigfield--zero-is-a-value"}),")."]}),`
`]}),`
`,e.jsxs(n.h3,{id:"a-value-chosen-in-a-dialog-changes-only-when-you-validate-it-794",children:["A value chosen in a dialog changes only when you validate it (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/794",rel:"nofollow",children:"#794"}),")"]}),`
`,e.jsx(n.p,{children:`The fields that edit their value in a dialog or a menu, then validate it, now work on a copy taken each time it opens:
nothing reaches the parent before "Validate", and what you cancel is forgotten.`}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSTranslateField"}),", ",e.jsx(n.code,{children:"FSTranslateTextArea"}),", ",e.jsx(n.code,{children:"FSTranslateRichTextField"}),`: an edited, then cancelled, translation no
longer changes the parent's `,e.jsx(n.code,{children:"translations"}),` (the dialog edited the parent's array and objects in place, so cancelling
kept the edit). Stories `,e.jsx(n.code,{children:"shared-components-input-fields-translatefield--cancel-keeps-translations"}),`,
`,e.jsx(n.code,{children:"…-translatetextarea--cancel-keeps-translations"}),", ",e.jsx(n.code,{children:"…-translaterichtextfield--cancel-keeps-translations"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSDateField"}),", ",e.jsx(n.code,{children:"FSDateRangeField"}),", ",e.jsx(n.code,{children:"FSDateTimeRangeField"}),`: a date chosen, then cancelled (or the menu closed), no
longer comes back when it opens again; "Validate" sends the parent's value as it was. Stories
`,e.jsx(n.code,{children:"…-datefield--cancel-keeps-date"}),", ",e.jsx(n.code,{children:"…-daterangefield--cancel-keeps-range"}),", ",e.jsx(n.code,{children:"…-datetimerangefield--cancel-keeps-range"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSDateTimeField"}),`: "Validate" is disabled until a date is chosen. Validating a time alone emitted a date in 1970
(story `,e.jsx(n.code,{children:"…-datetimefield--validate-needs-date"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSDateField"}),", ",e.jsx(n.code,{children:"FSDateTimeField"}),", ",e.jsx(n.code,{children:"FSDateRangeField"}),", ",e.jsx(n.code,{children:"FSDateTimeRangeField"}),`: the content of the dialog or menu is a
form, which "Validate" submits. The field's label (and its `,e.jsx(n.code,{children:"*"}),` when required) shows above the calendar or the clock,
with the rules' messages next to it. The field's `,e.jsx(n.code,{children:"rules"}),` are checked there: a date they reject shows their message in the dialog, which
stays open and emits nothing, and "Validate" is disabled until the date is valid again: you can no longer save a date
the form then reports as invalid. Stories
`,e.jsx(n.code,{children:"…-datefield--rules-checked-on-validate"}),", ",e.jsx(n.code,{children:"…-datetimefield--rules-checked-on-validate"}),`,
`,e.jsx(n.code,{children:"…-daterangefield--rules-checked-on-validate"}),", ",e.jsx(n.code,{children:"…-datetimerangefield--rules-checked-on-validate"}),`.
`,e.jsx(n.code,{children:"FSDateTimeRangeDialog"})," takes ",e.jsx(n.code,{children:"rules"})," and ",e.jsx(n.code,{children:"required"})," props for this, and ",e.jsx(n.code,{children:"FSDateTimeRangeField"}),` now passes it its
`,e.jsx(n.code,{children:"label"})," (it passed a ",e.jsx(n.code,{children:"title"})," attribute, which ",e.jsx(n.code,{children:"FSDateTimeRangeDialog"})," does not declare)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSBaseField"})," takes ",e.jsx(n.code,{children:"rules"})," and a ",e.jsx(n.code,{children:"validationValue"}),`: what it wraps (a calendar, a clock) is then checked by the form
around it, which shows the messages as it does for any field. Without `,e.jsx(n.code,{children:"rules"}),", nothing changes."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Nothing to do: every ",e.jsx(n.code,{children:"FSTranslate*"})," usage in DAT-Foundation listens to ",e.jsx(n.code,{children:"update:translations"}),", and the ",e.jsx(n.code,{children:"FSDateTimeField"}),`
usages in X-Controls (`,e.jsx(n.code,{children:"DialogLaunchScene"}),", ",e.jsx(n.code,{children:"DialogUpdateSceneExecution"}),", ",e.jsx(n.code,{children:"DialogUpdateSceneSchedule"}),") bind ",e.jsx(n.code,{children:"v-model"}),`. A
component of your own that edits a value in a dialog can follow the same rule with `,e.jsx(n.code,{children:"useConfirmEdit"}),`
(`,e.jsx(n.code,{children:"@dative-gpi/foundation-shared-components/composables"}),", named after Vuetify's ",e.jsx(n.code,{children:"VConfirmEdit"}),"): ",e.jsx(n.code,{children:"edit()"}),` when it opens,
`,e.jsx(n.code,{children:"save()"})," when the ",e.jsx(n.code,{children:"FSForm"}),` around the dialog's content is submitted and valid, "Validate" disabled with `,e.jsx(n.code,{children:"!canSave"}),` and
after a refused submission until the form is valid; an `,e.jsx(n.code,{children:"FSBaseField"})," with ",e.jsx(n.code,{children:':rules="props.rules"'}),` and
`,e.jsx(n.code,{children:':validationValue="actualValue"'})," checks the field's rules in the dialog."]}),`
`,e.jsx(n.h3,{id:"other-fixes",children:"Other fixes"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSDateRangeField"}),", ",e.jsx(n.code,{children:"FSDateTimeRangeField"}),`: a range within its rules is valid when the form is submitted
(`,e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/795",rel:"nofollow",children:"#795"}),`). Each rule now applies to each date of the
range; the form compared the whole range to a date (`,e.jsx(n.code,{children:"DateRules.max"}),", ",e.jsx(n.code,{children:"DateRules.min"}),`) and always refused it. A message
both dates get shows once under the field (it read "Too late, too late"). Stories
`,e.jsx(n.code,{children:"shared-components-input-fields-daterangefield--rules-check-each-date"}),", ",e.jsx(n.code,{children:"…-datetimerangefield--rules-check-each-date"}),`,
`,e.jsx(n.code,{children:"…-daterangefield--rule-message-shown-once"}),", ",e.jsx(n.code,{children:"…-datetimerangefield--rule-message-shown-once"}),". Nothing to do."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"0"})," and ",e.jsx(n.code,{children:"false"})," are values, not an empty field (",e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/793",rel:"nofollow",children:"#793"}),`):
`,e.jsx(n.code,{children:"FSMetaField"})," saves a number custom property set to ",e.jsx(n.code,{children:"0"})," as ",e.jsx(n.code,{children:'"0"'})," and a boolean one turned off as ",e.jsx(n.code,{children:'"false"'}),` (both were
saved as `,e.jsx(n.code,{children:"null"}),", stories ",e.jsx(n.code,{children:"core-components-customproperties-metafield--number-zero-is-a-value"}),` and
`,e.jsx(n.code,{children:"--boolean-false-is-a-value"}),"); ",e.jsx(n.code,{children:"TimeRules.required()"})," accepts a duration of ",e.jsx(n.code,{children:"0"}),' (it answered "Required"). Nothing to do.']}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSInstantPicker"}),", ",e.jsx(n.code,{children:"FSRangePicker"}),`: the playback timer stops when the picker is unmounted (stories
`,e.jsx(n.code,{children:"shared-components-instantpicker--stops-playing-when-unmounted"}),", ",e.jsx(n.code,{children:"shared-components-rangepicker--stops-playing-when-unmounted"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSFolderTile"})," shows its number of dashboards (it always showed 0)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSTranslateField"}),": a translation cleared with the clear button is saved as an empty string, not ",e.jsx(n.code,{children:"null"}),` (story
`,e.jsx(n.code,{children:"shared-components-input-fields-translatefield--clear-translation"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSDialog"})," applies a responsive width given as an array."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSCard"})," (and the components built on it: ",e.jsx(n.code,{children:"FSTile"}),", ",e.jsx(n.code,{children:"FSColorIcon"}),", ",e.jsx(n.code,{children:"FSChip"}),`…) takes two click listeners without a Vue
warning, as when a Vuetify menu activator binds its props next to an `,e.jsx(n.code,{children:"@click"})," (",e.jsx(n.code,{children:"FSConnectivity"}),", ",e.jsx(n.code,{children:"FSStatus"}),`,
`,e.jsx(n.code,{children:"FSWorstAlert"})," in the device tiles). Both were already called (story ",e.jsx(n.code,{children:"shared-components-card--two-click-listeners"}),")."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"WIDGET_TEMPLATE_URL"})," and ",e.jsx(n.code,{children:"NOTIFICATION_URL"})," encode their id, like the other URL functions."]}),`
`,e.jsxs(n.li,{children:["25 components carried a wrong or no ",e.jsx(n.code,{children:"name"}),": Vue warnings and devtools now show the right one."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSMapAddressField"})," compiles in an application whose ",e.jsx(n.code,{children:"tsconfig"})," loads the Node types (",e.jsx(n.code,{children:"@types/node"}),"), where ",e.jsx(n.code,{children:"setTimeout"}),`
returns a `,e.jsx(n.code,{children:"NodeJS.Timeout"})," and not a ",e.jsx(n.code,{children:"number"}),". Nothing to do."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSMapAddressField"}),`: moving or zooming the map no longer raises a Vue warning in the console
(`,e.jsx(n.code,{children:"Write operation failed: computed value is readonly"}),`). The map still stays where the user leaves it, and choosing an
address still centers it (story `,e.jsx(n.code,{children:"shared-components-mapaddressfield--dragged-map"}),"). Nothing to do."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useElementVisibility"})," (and ",e.jsx(n.code,{children:"useCountUp"})," with ",e.jsx(n.code,{children:"startOnVisible"}),`) no longer logs its target to the console, which
also raised a Vue warning (story `,e.jsx(n.code,{children:"shared-animations-usecountup--start-on-visible"}),")."]}),`
`,e.jsxs(n.li,{children:["The sources type-check with an application's own tsconfig: the ",e.jsx(n.code,{children:"DashboardShallowDatePreset*"}),` models imported an enum
through this repository's `,e.jsx(n.code,{children:"@/"})," path, ",e.jsx(n.code,{children:"FSMapMarker"})," and ",e.jsx(n.code,{children:"FSMapMarkerClusterGroup"}),` did not load the
`,e.jsx(n.code,{children:"leaflet.markercluster"})," types, ",e.jsx(n.code,{children:"useAddress"})," and the maps plugin relied on a ",e.jsx(n.code,{children:"window.initMap"}),` declaration your tsconfig
does not include. A workaround (a `,e.jsx(n.code,{children:"paths"})," entry, a copied declaration, ",e.jsx(n.code,{children:"skipLibCheck"}),"-like exclusions) can go."]}),`
`]}),`
`,e.jsx(n.h3,{id:"api-changes",children:"API changes"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The domain and services packages no longer hold ",e.jsx(n.code,{children:"undefined"}),": an absent value is ",e.jsx(n.code,{children:"null"}),".",`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"ChartSerie"})," ",e.jsx(n.code,{children:"shift"})," and ",e.jsx(n.code,{children:"step"})," are ",e.jsx(n.code,{children:"ChartTimeStep | null"})," (were optional), ",e.jsx(n.code,{children:"DeviceOrganisationAlert"}),`
`,e.jsx(n.code,{children:"sourceTimestamp"})," and ",e.jsx(n.code,{children:"enqueuedTimestamp"})," are ",e.jsx(n.code,{children:"number | null"}),". Their DTOs (",e.jsx(n.code,{children:"ChartSerieDTO"}),", ",e.jsx(n.code,{children:"CreateChartSerieDTO"}),`,
`,e.jsx(n.code,{children:"DeviceOrganisationAlertDTO"}),") and the time steps of ",e.jsx(n.code,{children:"DataLeafDTO"})," accept ",e.jsx(n.code,{children:"null"}),`. To do in DAT-Foundation: a value
that receives a serie's `,e.jsx(n.code,{children:"step"})," or ",e.jsx(n.code,{children:"shift"})," takes ",e.jsx(n.code,{children:"null"})," (",e.jsx(n.code,{children:"GraphSection"})," ",e.jsx(n.code,{children:"innerStep"}),", the ",e.jsx(n.code,{children:"shift"})," and ",e.jsx(n.code,{children:"step"}),` props of
`,e.jsx(n.code,{children:"EditChartSerie"}),"); a test ",e.jsx(n.code,{children:"=== undefined"})," on these fields becomes ",e.jsx(n.code,{children:"== null"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useAppAuthToken"}),", ",e.jsx(n.code,{children:"useAppHost"}),", ",e.jsx(n.code,{children:"useAppLanguageCode"}),", ",e.jsx(n.code,{children:"useAppLanguages"}),", ",e.jsx(n.code,{children:"useAppTimeZone"})," hold ",e.jsx(n.code,{children:"null"}),` until the
application sets them (were `,e.jsx(n.code,{children:"undefined"}),"). Their ",e.jsx(n.code,{children:"ready"})," is now ",e.jsx(n.code,{children:"false"})," until then: it compared to ",e.jsx(n.code,{children:"null"}),` and was
always `,e.jsx(n.code,{children:"true"}),". Nobody reads it today. To do: a value passed on to an API that takes ",e.jsx(n.code,{children:"undefined"}),` for "the machine's
one" needs a fallback, like `,e.jsx(n.code,{children:"localeCompare(b, languageCode.value ?? [])"})," in ",e.jsx(n.code,{children:"FBaseDashboard"}),"; ",e.jsx(n.code,{children:"`${languageCode.value}`"}),`
gives `,e.jsx(n.code,{children:'"null"'})," instead of ",e.jsx(n.code,{children:'"undefined"'})," before the language is set."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useDateFormat"}),": the ",e.jsx(n.code,{children:"epochTo…"}),", ",e.jsx(n.code,{children:"isEpoch…"})," and ",e.jsx(n.code,{children:"pickerToEpoch"})," functions take ",e.jsx(n.code,{children:"number | null"})," (",e.jsx(n.code,{children:"Date | null"}),`),
no longer `,e.jsx(n.code,{children:"undefined"}),". Every call in DAT-Foundation and X-Controls already passes a ",e.jsx(n.code,{children:"number"})," or ",e.jsx(n.code,{children:"number | null"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useUnitFormat(precision)"})," takes ",e.jsx(n.code,{children:"number | null"})," (",e.jsx(n.code,{children:"null"}),`, the default: no fixed number of decimals).
`,e.jsx(n.code,{children:"FILE_URL"}),", ",e.jsx(n.code,{children:"IMAGE_RAW_URL"}),", ",e.jsx(n.code,{children:"IMAGE_THUMBNAIL_URL"})," take an ",e.jsx(n.code,{children:"accessToken"})," of ",e.jsx(n.code,{children:"string | null"}),"."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"ChartOperand.aggregation"})," is ",e.jsx(n.code,{children:"AggregationType | null"})," (was optional, ",e.jsx(n.code,{children:"undefined"}),` when the API sent none). To do:
a test `,e.jsx(n.code,{children:"aggregation === undefined"})," becomes ",e.jsx(n.code,{children:"aggregation == null"}),"; ",e.jsx(n.code,{children:"ChartOperandDTO"})," and ",e.jsx(n.code,{children:"CreateChartOperandDTO"}),`
accept `,e.jsx(n.code,{children:"aggregation: null"}),". ",e.jsx(n.code,{children:"useTimeDuration().getPeriodDuration"})," accepts ",e.jsx(n.code,{children:"null"}),` start and end dates: a
`,e.jsx(n.code,{children:"?? undefined"})," written to call it can go."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"@dative-gpi/foundation-admin-services"})," takes ",e.jsx(n.code,{children:"@dative-gpi/bones-ui"})," (",e.jsx(n.code,{children:"^1.0.0"}),"), ",e.jsx(n.code,{children:"@microsoft/signalr"})," (",e.jsx(n.code,{children:"^8.0.0"}),`) and
`,e.jsx(n.code,{children:"vue-router"})," (",e.jsx(n.code,{children:"^4.3.0"}),") as peer dependencies: it installed its own pinned copies (",e.jsx(n.code,{children:"bones-ui"})," 1.0.5, ",e.jsx(n.code,{children:"signalr"}),` 8.0.0,
`,e.jsx(n.code,{children:"vue-router"})," 4.3.0), so an application could end up with two ",e.jsx(n.code,{children:"bones-ui"})," and two ",e.jsx(n.code,{children:"vue-router"}),`
(`,e.jsx(n.a,{href:"https://github.com/Dative-GPI/foundation-shared-ui/pull/752",rel:"nofollow",children:"#752"}),`). Nothing to do with npm 7 or later, which installs
missing peer dependencies. With `,e.jsx(n.code,{children:"--legacy-peer-deps"})," or yarn, declare the three packages in your ",e.jsx(n.code,{children:"package.json"}),`
(X-Controls `,e.jsx(n.code,{children:"Controls.Admin.UI"})," declares ",e.jsx(n.code,{children:"bones-ui"})," only)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"@dative-gpi/foundation-core-components"})," needs ",e.jsx(n.code,{children:"@dative-gpi/bones-ui"})," 1.1.4 or later (peer dependency, was ",e.jsx(n.code,{children:"^1.0.0"}),`).
The lists pass a `,e.jsx(n.code,{children:"null"})," filter to ",e.jsx(n.code,{children:"getMany"}),", which bones-ui accepts since 1.1.4. To do: upgrade ",e.jsx(n.code,{children:"@dative-gpi/bones-ui"}),`
to 1.1.4. From 1.0.x, Bones 1.1 also changes `,e.jsx(n.code,{children:"ComposableFactory"}),": an instance keeps only its last ",e.jsx(n.code,{children:"get"})," / ",e.jsx(n.code,{children:"getMany"}),`
call, `,e.jsx(n.code,{children:"getMany"})," no longer takes a filter function, and ",e.jsx(n.code,{children:"update"})," returns a ",e.jsx(n.code,{children:"Ref"}),". A ",e.jsx(n.code,{children:"filters ?? undefined"}),` written
for `,e.jsx(n.code,{children:"getMany"})," can go."]}),`
`,e.jsxs(n.li,{children:["92 props whose default is ",e.jsx(n.code,{children:"null"})," now accept ",e.jsx(n.code,{children:"null"}),` in their type (they refused it although they held it): the
filters of the `,e.jsx(n.code,{children:"FSBase*List"}),", ",e.jsx(n.code,{children:"FSBase*Explorer"})," and ",e.jsx(n.code,{children:"FSSelectEntities*"})," components (",e.jsx(n.code,{children:"groupsFilters"}),`,
`,e.jsx(n.code,{children:"chartOrganisationFilters"}),"…), ",e.jsx(n.code,{children:"alertTo"})," of the device tiles and alerts, ",e.jsx(n.code,{children:"itemTo"}),", ",e.jsx(n.code,{children:"onClick:row"})," and ",e.jsx(n.code,{children:"rowColor"}),` of
`,e.jsx(n.code,{children:"FSDataTableUI"}),", ",e.jsx(n.code,{children:"messages"})," of the fields (",e.jsx(n.code,{children:"FSTextField"}),", ",e.jsx(n.code,{children:"FSBaseField"}),", ",e.jsx(n.code,{children:"FSAutocompleteField"}),"…), colors (",e.jsx(n.code,{children:"ColorBase"}),`),
and texts and numbers of tiles (`,e.jsx(n.code,{children:"FSUserTileUI"})," ",e.jsx(n.code,{children:"phoneNumber"}),", ",e.jsx(n.code,{children:"FSGroupingTileUI"})," ",e.jsx(n.code,{children:"subgroupingCount"}),`…). Nothing to
do: a cast or an `,e.jsx(n.code,{children:"?? undefined"})," written to pass ",e.jsx(n.code,{children:"null"})," can go. ",e.jsx(n.code,{children:"FSIconCard"})," ",e.jsx(n.code,{children:"iconColor"})," defaults to ",e.jsx(n.code,{children:"null"}),`.
`,e.jsx(n.code,{children:"FSTimeRangeField"})," ",e.jsx(n.code,{children:"modelValue"})," and ",e.jsx(n.code,{children:"FSRadioGroup"})," ",e.jsx(n.code,{children:"values"})," are required and lose their unused ",e.jsx(n.code,{children:"default"}),"."]}),`
`,e.jsxs(n.li,{children:["Eight more required props lose their ",e.jsx(n.code,{children:"default"}),`, which only hid a forgotten prop behind a Vue warning:
`,e.jsx(n.code,{children:"FSBaseView"})," ",e.jsx(n.code,{children:"variant"}),", ",e.jsx(n.code,{children:"FSChatbotSuggestions"})," ",e.jsx(n.code,{children:"suggestions"}),", ",e.jsx(n.code,{children:"FSChatbotUsageMenu"})," ",e.jsx(n.code,{children:"usageAmount"}),` and
`,e.jsx(n.code,{children:"totalAuthorizedAmount"}),", ",e.jsx(n.code,{children:"FSDeviceOrganisationTileUI"})," ",e.jsx(n.code,{children:"modelStatuses"})," and ",e.jsx(n.code,{children:"deviceStatuses"}),", ",e.jsx(n.code,{children:"FSEntityField"}),`
`,e.jsx(n.code,{children:"modelValue"}),", ",e.jsx(n.code,{children:"FSPagination"})," ",e.jsx(n.code,{children:"width"}),`. Nothing to do: every usage in DAT-Foundation and X-Controls passes them. A
value that can be missing at runtime (`,e.jsx(n.code,{children:"status?.statuses"})," when ",e.jsx(n.code,{children:"status"}),` may not be loaded) needs its own fallback
(`,e.jsx(n.code,{children:"?? []"}),"), as the default no longer applies."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSChatBot"}),", ",e.jsx(n.code,{children:"FSDialogChatBotUsageLimitBody"}),", ",e.jsx(n.code,{children:"FSChatbotUsageMenu"})," emit ",e.jsx(n.code,{children:"click:askForAuthorization"}),` instead of
`,e.jsx(n.code,{children:"click:ask-for-authorization"}),". Nothing to do: ",e.jsx(n.code,{children:"@click:ask-for-authorization"})," in a template still works."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useMagicFieldProvider"})," and ",e.jsx(n.code,{children:"useDataTables"})," move from ",e.jsx(n.code,{children:"@dative-gpi/foundation-core-services"}),` to
`,e.jsx(n.code,{children:"@dative-gpi/foundation-core-components/composables"}),": change the import."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSEditImageUI"})," ",e.jsx(n.code,{children:"aspectRatio"})," is a ",e.jsx(n.code,{children:"number"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSMenu"})," ",e.jsx(n.code,{children:"scrollStrategy"})," takes Vuetify's values only."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSChip"})," ",e.jsx(n.code,{children:"color"})," also takes an array of colors, as the ",e.jsx(n.code,{children:"gradient"})," variant needs (like ",e.jsx(n.code,{children:"FSCard"}),`); a color string outside
`,e.jsx(n.code,{children:"ColorEnum"})," still works (story ",e.jsx(n.code,{children:"shared-components-chip--gradient"}),"). The ",e.jsx(n.code,{children:"color"}),` its slots receive has the same type.
Nothing to do, unless a slot passes that `,e.jsx(n.code,{children:"color"})," on to a prop that only takes one color."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSDataTable"})," ",e.jsx(n.code,{children:"items"})," is declared and required."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSNumberField"}),", ",e.jsx(n.code,{children:"FSPasswordField"}),", ",e.jsx(n.code,{children:"FSSearchField"})," and ",e.jsx(n.code,{children:"FSTranslateField"})," declare the props of ",e.jsx(n.code,{children:"FSTextField"}),` they pass
on (`,e.jsx(n.code,{children:"label"}),", ",e.jsx(n.code,{children:"description"}),", ",e.jsx(n.code,{children:"hideHeader"}),", ",e.jsx(n.code,{children:"required"}),", ",e.jsx(n.code,{children:"rules"}),", ",e.jsx(n.code,{children:"messages"}),", ",e.jsx(n.code,{children:"clearable"}),", ",e.jsx(n.code,{children:"disabled"}),"; ",e.jsx(n.code,{children:"FSPasswordField"}),`
keeps its own `,e.jsx(n.code,{children:"type"}),") and, like ",e.jsx(n.code,{children:"FSTextField"}),", its events (",e.jsx(n.code,{children:"click"}),", ",e.jsx(n.code,{children:"keydown"}),", ",e.jsx(n.code,{children:"keypress"}),", ",e.jsx(n.code,{children:"click:appendInner"}),`). They
already worked as attributes: they are now typed and listed in the documentation, take the same defaults, and each
event reaches the parent once (story `,e.jsx(n.code,{children:"shared-components-input-fields-numberfield--default"}),"). Nothing to do."]}),`
`,e.jsxs(n.li,{children:["Router targets take a ",e.jsx(n.code,{children:"RouteLocationRaw"}),", like ",e.jsx(n.code,{children:"<RouterLink :to>"})," and ",e.jsx(n.code,{children:"router.push"}),`: a path string, a named route with
params or a location object. `,e.jsx(n.code,{children:"to"})," of ",e.jsx(n.code,{children:"FSButton"}),", ",e.jsx(n.code,{children:"FSCard"}),", ",e.jsx(n.code,{children:"FSLink"}),", ",e.jsx(n.code,{children:"FSRouterLink"}),", ",e.jsx(n.code,{children:"FSMapMarker"}),", ",e.jsx(n.code,{children:"FSTile"}),` (a string
used to raise a Vue warning, story `,e.jsx(n.code,{children:"shared-components-link--to-path"}),"), and ",e.jsx(n.code,{children:"itemTo"})," of the ",e.jsx(n.code,{children:"FSBase*List"}),`,
`,e.jsx(n.code,{children:"FSBase*Explorer"})," and ",e.jsx(n.code,{children:"FSSubgroupingsChipGroup"})," components (it returned a ",e.jsx(n.code,{children:"Partial<RouteLocation>"}),`). Nothing to do: a
cast written to get past the types can go.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'font="text-h4"'})," is removed from ",e.jsx(n.code,{children:"FSText"}),", ",e.jsx(n.code,{children:"FSLabel"})," and ",e.jsx(n.code,{children:"FSDivider"}),", as from the design system: use another font."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"useRouting"})," also accepts any ",e.jsx(n.code,{children:"RouteLocationRaw"}),". Nothing to do."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"FSStatusRichCard"})," ",e.jsx(n.code,{children:"statusGroup"})," and ",e.jsx(n.code,{children:"modelStatus"})," are optional (default ",e.jsx(n.code,{children:"null"}),`): a card shows its model status alone
without a Vue warning (story `,e.jsx(n.code,{children:"shared-components-statusrichcard--clickable"}),`), and renders nothing without a model status,
as when the device is not loaded yet (story `,e.jsx(n.code,{children:"shared-components-statusrichcard--without-model-status"}),`). Nothing to do; a
`,e.jsx(n.code,{children:"| undefined"})," written in your code for these props can become ",e.jsx(n.code,{children:"| null"}),"."]}),`
`,e.jsxs(n.li,{children:["Props that hold an optional value accept ",e.jsx(n.code,{children:"null"}),`, the library's "no value": `,e.jsx(n.code,{children:"FSAggregationSelector"})," ",e.jsx(n.code,{children:"modelValue"}),`
(default `,e.jsx(n.code,{children:"null"}),"), ",e.jsx(n.code,{children:"FSRadioGroup"})," ",e.jsx(n.code,{children:"modelValue"}),", ",e.jsx(n.code,{children:"FSDeviceOrganisationTileUI"})," ",e.jsx(n.code,{children:"deviceConnectivity"}),`, and
`,e.jsx(n.code,{children:"FSTimeStepField"})," ",e.jsx(n.code,{children:"modelValue"}),", which is no longer required (default ",e.jsx(n.code,{children:"null"}),`, story
`,e.jsx(n.code,{children:"shared-components-input-fields-timestepfield--empty"}),"). ",e.jsx(n.code,{children:"FSAutocompleteField"})," takes a number ",e.jsx(n.code,{children:"modelValue"}),`
without a Vue warning, as `,e.jsx(n.code,{children:"FSAggregationSelector"})," and ",e.jsx(n.code,{children:"FSPlotPerSelector"}),` give it (story
`,e.jsx(n.code,{children:"shared-components-selects-aggregationselector--selected"}),"). Nothing to do: a cast or an ",e.jsx(n.code,{children:"?? undefined"}),` written to get
past the types can go.`]}),`
`,e.jsxs(n.li,{children:["More props accept ",e.jsx(n.code,{children:"null"})," and default to it instead of ",e.jsx(n.code,{children:"undefined"}),": ",e.jsx(n.code,{children:"FSCommentTileUI"})," ",e.jsx(n.code,{children:"comment"}),", ",e.jsx(n.code,{children:"FSCommentField"}),`
`,e.jsx(n.code,{children:"text"}),", ",e.jsx(n.code,{children:"FSClosableSearchField"})," ",e.jsx(n.code,{children:"appendInnerIcon"})," (",e.jsx(n.code,{children:"null"}),": no close icon; the default stays ",e.jsx(n.code,{children:"mdi-close"}),`),
`,e.jsx(n.code,{children:"FSBaseFoldersList"})," ",e.jsx(n.code,{children:"foldersFilters"})," and ",e.jsx(n.code,{children:"FSBaseDashboardOrganisationTypesList"})," ",e.jsx(n.code,{children:"dashboardOrganisationTypeFilters"}),`
(`,e.jsx(n.code,{children:"null"}),": no filter, as before). ",e.jsx(n.code,{children:"FSFadeOut"})," ",e.jsx(n.code,{children:"height"})," and ",e.jsx(n.code,{children:"maxHeight"}),", ",e.jsx(n.code,{children:"FSSimpleList"})," and ",e.jsx(n.code,{children:"FSTileList"})," ",e.jsx(n.code,{children:"maxHeight"}),`,
`,e.jsx(n.code,{children:"FSSimpleListItem"})," ",e.jsx(n.code,{children:"width"})," no longer list ",e.jsx(n.code,{children:"undefined"})," in their type; ",e.jsx(n.code,{children:"FSTileList"})," ",e.jsx(n.code,{children:"direction"})," takes a ",e.jsx(n.code,{children:"ListDirections"}),`
(default `,e.jsx(n.code,{children:"column"}),`). Rendering does not change. Nothing to do: leaving a prop out still works, and a cast or an
`,e.jsx(n.code,{children:"?? undefined"})," written to get past the types can go."]}),`
`]})]})}function c(s={}){const{wrapper:n}={...o(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{c as default};
