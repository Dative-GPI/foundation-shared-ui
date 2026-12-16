import{af as i,bB as me,r as s,c as ie,ak as p,ar as c,al as b,an as l,b as r,as as A,at as R,B as g}from"./iframe-N_eZX91G.js";import{_ as o,V as pe}from"./FSDataTableUI-DJAWff-s.js";import{a as ce,b as be}from"./properties-BMq2UD_t.js";import{C as ge}from"./useColors-DCqw6_4O.js";import{_ as fe}from"./FSCard-Ci3-P-3B.js";import{F}from"./FSCol-Bs5xjseE.js";import{_ as U}from"./FSText-BdWKA7sD.js";import{_ as m}from"./FSButton-Bwbj26pX.js";import{_ as he}from"./FSStatusesCarousel-BVCfTq7H.js";import"./preload-helper-Dp1pzeXC.js";import"./vuetify-CTP8_15k.js";import"./FSRow-Cr7N7pe6.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./FSTile-B_3B0vRV.js";import"./FSCheckbox-CiqnKaCk.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./density-CGzq8DKi.js";import"./index-BxcPz0vl.js";import"./VLabel-6P2145jJ.js";import"./VInput-D5Ac0r-T.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./FSSearchField-CItOGVfy.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./intersectionObserver-BiGmHNAq.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B9wc0nUu.js";import"./props-CkbQL5BV.js";import"./FSSelectField-Brkr7Yey.js";import"./FSDialogMenu-DbR0BLEy.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./dialog-transition-QRyaR1iR.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./VSlideGroup-DKKjo6Gh.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./FSDivider-ByHA7SN3.js";import"./FSChip-CqkSIZi1.js";import"./FSMenu-C6z6gl4R.js";import"./FSOptionGroup-pY5kaxd4.js";import"./FSRouterLink-DAiQaDKM.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-B0R88T3D.js";import"./position-DiOTyEgo.js";import"./VProgressCircular-CFEaSesD.js";import"./filter-DBFYps9W.js";import"./FSWindow-4v-dzppY.js";import"./VWindowItem-DvmHe8qE.js";import"./FSStatus-yVYDUS9b.js";import"./useDateFormat-BS7zDSFQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-C7aKXFiv.js";const Se=Array.from(Array(25).keys()).map(e=>({id:e.toString(),column1:`${e}`,column2:`${e}${String.fromCharCode(65+e)}`,column3:`${String.fromCharCode(65+e)}`,column4:e%5!==0?`${e}${String.fromCharCode(65+e)}`:null})),De=e=>({name:"Home",query:{item:e.id}}),Ce=[{text:"Column 1 - sortable",value:"column1",index:0,hidden:!1,width:"100px",sortable:!0,filterable:!1},{text:"Column 2",value:"column2",index:1,hidden:!1,width:"80px",sortable:!0,filterable:!1},{text:"Column 3",value:"column3",index:2,hidden:!1,width:"120px",sortable:!0,filterable:!1},{text:"Column 4",value:"column4",index:3,hidden:!1,width:"120px",sortable:!0,filterable:!1}],xe=i({name:"DataTableRouterTest",setup(){const e=me(),a=s(Ce),u=s([]),t=ie(()=>JSON.stringify(e.query));return{ColorEnum:ge,headers:a,items:Se,modelValue:u,route:e,routeQuery:t,routerLink:De}}});function Te(e,a,u,t,d,D){return c(),b(F,null,{default:l(()=>[r(fe,{padding:"16px",color:e.ColorEnum.Background},{default:l(()=>[r(F,null,{default:l(()=>[r(U,{font:"text-h3"},{default:l(()=>[A(R(e.$tr("ui.examples.current-route","Current route: {0}",e.route.path)),1)]),_:1}),r(U,null,{default:l(()=>[A(R(e.$tr("ui.examples.route-query","Query: {0}",e.routeQuery)),1)]),_:1})]),_:1})]),_:1},8,["color"]),r(o,{headers:e.headers,"onUpdate:headers":a[0]||(a[0]=n=>e.headers=n),modelValue:e.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.modelValue=n),items:e.items,selectable:!0,singleSelect:!0,sneakyHeaders:["column1"],includeDraggable:!1,sortDraggable:!1,itemTo:e.routerLink},null,8,["headers","modelValue","items","itemTo"])]),_:1})}const ye=p(xe,[["render",Te]]),$e=`<template>
  <FSCol>
    <FSCard
      padding="16px"
      :color="ColorEnum.Background"
    >
      <FSCol>
        <FSText
          font="text-h3"
        >
          {{ $tr("ui.examples.current-route", "Current route: {0}", route.path) }}
        </FSText>
        <FSText>
          {{ $tr("ui.examples.route-query", "Query: {0}", routeQuery) }}
        </FSText>
      </FSCol>
    </FSCard>
    <FSDataTableUI
      v-model:headers="headers"
      v-model="modelValue"
      :items="items"
      :selectable="true"
      :singleSelect="true"
      :sneakyHeaders="['column1']"
      :includeDraggable="false"
      :sortDraggable="false"
      :itemTo="routerLink"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { type RouteLocationRaw, useRoute } from "vue-router";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

const items = Array.from(Array(25).keys()).map(i => ({
  id: i.toString(),
  column1: \`\${i}\`,
  column2: \`\${i}\${String.fromCharCode(65 + i)}\`,
  column3: \`\${String.fromCharCode(65 + i)}\`,
  column4: (i % 5 !== 0) ? \`\${i}\${String.fromCharCode(65 + i)}\` : null
}));
const routerLink = (item: { id: string }): RouteLocationRaw => {
  return { name: "Home", query: { item: item.id } };
};
const tableHeaders = [{
  text: "Column 1 - sortable",
  value: "column1",
  index: 0,
  hidden: false,
  width: "100px",
  sortable: true,
  filterable: false
}, {
  text: "Column 2",
  value: "column2",
  index: 1,
  hidden: false,
  width: "80px",
  sortable: true,
  filterable: false
}, {
  text: "Column 3",
  value: "column3",
  index: 2,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}, {
  text: "Column 4",
  value: "column4",
  index: 3,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}];

export default defineComponent({
  name: "DataTableRouterTest",
  setup() {
    const route = useRoute();

    const headers = ref(tableHeaders);
    const modelValue = ref<string[]>([]);

    const routeQuery = computed(() => JSON.stringify(route.query));

    return {
      ColorEnum,
      headers,
      items,
      modelValue,
      route,
      routeQuery,
      routerLink
    };
  }
});
<\/script>
`,ve=Array.from(Array(25).keys()).map(e=>({id:e.toString(),column1:`${e}`,column2:`${e}${String.fromCharCode(65+e)}`,column3:`${String.fromCharCode(65+e)}`,column4:e%5!==0?`${e}${String.fromCharCode(65+e)}`:null})),we=[{text:"Column 1 - sortable",value:"column1",index:0,hidden:!1,width:"100px",sortable:!0,filterable:!1},{text:"Column 2",value:"column2",index:1,hidden:!1,width:"80px",sortable:!0,filterable:!1},{text:"Column 3",value:"column3",index:2,hidden:!1,width:"120px",sortable:!0,filterable:!1},{text:"Column 4",value:"column4",index:3,hidden:!1,width:"120px",sortable:!0,filterable:!1}],Ie=i({name:"DataTableWithToolbarSlot",setup(){const e=s(we),a=s([]);return{headers:e,items2:ve,modelValue:a}}});function ke(e,a,u,t,d,D){return c(),b(o,{selectable:!0,items:e.items2,headers:e.headers,"onUpdate:headers":a[0]||(a[0]=n=>e.headers=n),modelValue:e.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.modelValue=n),includeDraggable:!0,sortDraggable:!0},{toolbar:l(()=>[r(m,{label:e.$tr("ui.examples.toolbar-1","Toolbar 1")},null,8,["label"]),r(m,{label:e.$tr("ui.examples.toolbar-button-2","Toolbar button 2")},null,8,["label"]),r(m,{label:e.$tr("ui.examples.toolbar-button-3","Toolbar button 3")},null,8,["label"])]),_:1},8,["items","headers","modelValue"])}const Ve=p(Ie,[["render",ke]]),Fe=`<template>
  <FSDataTableUI
    :selectable="true"
    :items="items2"
    v-model:headers="headers"
    v-model="modelValue"
    :includeDraggable="true"
    :sortDraggable="true"
  >
    <template
      #toolbar
    >
      <FSButton
        :label="$tr('ui.examples.toolbar-1', 'Toolbar 1')"
      />
      <FSButton
        :label="$tr('ui.examples.toolbar-button-2', 'Toolbar button 2')"
      />
      <FSButton
        :label="$tr('ui.examples.toolbar-button-3', 'Toolbar button 3')"
      />
    </template>
  </FSDataTableUI>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const items2 = Array.from(Array(25).keys()).map(i => ({
  id: i.toString(),
  column1: \`\${i}\`,
  column2: \`\${i}\${String.fromCharCode(65 + i)}\`,
  column3: \`\${String.fromCharCode(65 + i)}\`,
  column4: (i % 5 !== 0) ? \`\${i}\${String.fromCharCode(65 + i)}\` : null
}));
const headers2 = [{
  text: "Column 1 - sortable",
  value: "column1",
  index: 0,
  hidden: false,
  width: "100px",
  sortable: true,
  filterable: false
}, {
  text: "Column 2",
  value: "column2",
  index: 1,
  hidden: false,
  width: "80px",
  sortable: true,
  filterable: false
}, {
  text: "Column 3",
  value: "column3",
  index: 2,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}, {
  text: "Column 4",
  value: "column4",
  index: 3,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}];

export default defineComponent({
  name: "DataTableWithToolbarSlot",
  setup() {
    const headers = ref(headers2);
    const modelValue = ref<string[]>([]);

    return {
      headers,
      items2,
      modelValue
    };
  }
});
<\/script>
`,Ae=Array.from(Array(25).keys()).map(e=>({id:e.toString(),column1:`${e}`,column2:`${e}${String.fromCharCode(65+e)}`,column3:`${String.fromCharCode(65+e)}`,column4:e%5!==0?`${e}${String.fromCharCode(65+e)}`:null})),Re=[{text:"Column 1 - sortable",value:"column1",index:0,hidden:!1,width:"100px",sortable:!0,filterable:!1},{text:"Column 2",value:"column2",index:1,hidden:!1,width:"80px",sortable:!0,filterable:!1},{text:"Column 3",value:"column3",index:2,hidden:!1,width:"120px",sortable:!0,filterable:!1},{text:"Column 4",value:"column4",index:3,hidden:!1,width:"120px",sortable:!0,filterable:!1}],Ue=i({name:"DataTableWithAppendToolbarSlot",setup(){const e=s(Re),a=s([]);return{headers:e,items2:Ae,modelValue:a}}});function He(e,a,u,t,d,D){return c(),b(o,{selectable:!0,items:e.items2,headers:e.headers,"onUpdate:headers":a[0]||(a[0]=n=>e.headers=n),modelValue:e.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.modelValue=n),includeDraggable:!0,sortDraggable:!0},{"append-toolbar":l(()=>[r(m,{label:e.$tr("ui.examples.append-toolbar-1","Append Toolbar 1")},null,8,["label"])]),_:1},8,["items","headers","modelValue"])}const Le=p(Ue,[["render",He]]),Be=`<template>
  <FSDataTableUI
    :selectable="true"
    :items="items2"
    v-model:headers="headers"
    v-model="modelValue"
    :includeDraggable="true"
    :sortDraggable="true"
  >
    <template
      #append-toolbar
    >
      <FSButton
        :label="$tr('ui.examples.append-toolbar-1', 'Append Toolbar 1')"
      />
    </template>
  </FSDataTableUI>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

const items2 = Array.from(Array(25).keys()).map(i => ({
  id: i.toString(),
  column1: \`\${i}\`,
  column2: \`\${i}\${String.fromCharCode(65 + i)}\`,
  column3: \`\${String.fromCharCode(65 + i)}\`,
  column4: (i % 5 !== 0) ? \`\${i}\${String.fromCharCode(65 + i)}\` : null
}));
const headers2 = [{
  text: "Column 1 - sortable",
  value: "column1",
  index: 0,
  hidden: false,
  width: "100px",
  sortable: true,
  filterable: false
}, {
  text: "Column 2",
  value: "column2",
  index: 1,
  hidden: false,
  width: "80px",
  sortable: true,
  filterable: false
}, {
  text: "Column 3",
  value: "column3",
  index: 2,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}, {
  text: "Column 4",
  value: "column4",
  index: 3,
  hidden: false,
  width: "120px",
  sortable: true,
  filterable: false
}];

export default defineComponent({
  name: "DataTableWithAppendToolbarSlot",
  setup() {
    const headers = ref(headers2);
    const modelValue = ref<string[]>([]);

    return {
      headers,
      items2,
      modelValue
    };
  }
});
<\/script>
`,Ee=i({name:"DataTableDragAndDrop",setup(){const e=s([{text:"Label",value:"column1",index:0,hidden:!1,sortable:!0,filterable:!0,loading:!1}]),a=s(Array.from(Array(20).keys()).map(t=>({id:t.toString(),column1:`Element ${t}`}))),u=s([]);return{headers:e,items:a,modelValue:u}}});function Oe(e,a,u,t,d,D){return c(),b(F,{gap:"10px"},{default:l(()=>[r(o,{selectable:!0,showSearch:!1,disableIterator:!1,disableTable:!1,includeDraggable:!1,sortDraggable:!0,items:e.items,"onUpdate:items":a[0]||(a[0]=n=>e.items=n),headers:e.headers,"onUpdate:headers":a[1]||(a[1]=n=>e.headers=n),modelValue:e.modelValue,"onUpdate:modelValue":a[2]||(a[2]=n=>e.modelValue=n)},null,8,["items","headers","modelValue"])]),_:1})}const We=p(Ee,[["render",Oe]]),qe=`<template>
  <FSCol
    gap="10px"
  >
    <FSDataTableUI
      :selectable="true"
      :showSearch="false"
      :disableIterator="false"
      :disableTable="false"
      :includeDraggable="false"
      :sortDraggable="true"
      v-model:items="items"
      v-model:headers="headers"
      v-model="modelValue"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DataTableDragAndDrop",
  setup() {
    const headers = ref([{
      text: "Label",
      value: "column1",
      index: 0,
      hidden: false,
      sortable: true,
      filterable: true,
      loading: false
    }]);
    const items = ref(Array.from(Array(20).keys()).map((i) => ({
      id: i.toString(),
      column1: \`Element \${i}\`,
    })));
    const modelValue = ref<string[]>([]);

    return {
      headers,
      items,
      modelValue
    };
  }
});
<\/script>
`,Qe=i({name:"DataTableCarousel",setup(){const e=s([{text:"Label",value:"column1",index:0,hidden:!1,sortable:!0,filterable:!0},{text:"Carousel",value:"statuses",index:1,hidden:!1},{text:"Other",value:"column2",index:2,hidden:!1},{text:"Miscellaneous",value:"column3",index:3,hidden:!1},{text:"Stuff",value:"column4",index:4,hidden:!1},{text:"Other stuff",value:"column5",index:5,hidden:!1},{text:"More stuff",value:"column6",index:6,hidden:!1},{text:"Even more stuff",value:"column7",index:7,hidden:!1},{text:"Last stuff",value:"column8",index:8,hidden:!1}]),a=s([]),u=Array.from(Array(20).keys()).map(t=>({id:t.toString(),column1:`Row ${t} - Column 1`,column2:`Row ${t} - Column 2`,column3:`Row ${t} - Column 3`,column4:`Row ${t} - Column 4`,column5:`Row ${t} - Column 5`,column6:`Row ${t} - Column 6`,column7:`Row ${t} - Column 7`,column8:`Row ${t} - Column 8`,modelStatuses:[{id:"1",modelId:"1",dataCategoryId:"1",dataCategoryLabel:"Category 1",dataDefinitionId:"1",dataDefinitionLabel:"Definition 1",label:"Status 1",index:0,lifetime:24*3600,timeToLive:168*3600,showDefault:!0,iconDefault:"mdi-power-standby",colorDefault:"#E3E3E3"},{id:"2",modelId:"1",dataCategoryId:"1",dataCategoryLabel:"Category 1",dataDefinitionId:"2",dataDefinitionLabel:"Definition 2",label:"Status 2",index:0,lifetime:24*3600,timeToLive:168*3600,showDefault:!0,iconDefault:"mdi-thermometer-probe",colorDefault:"#E3E3E3"}],status:{id:"1",statuses:[{modelStatusId:"1",statusGroups:[{sourceTimestamp:new Date().toISOString(),enqueuedTimestamp:new Date().toISOString(),processedTimestamp:new Date().toISOString(),value:"On",label:"",icon:"mdi-power-standby",color:"#33FF33"}]},{modelStatusId:"2",statusGroups:Array.from(Array(5).keys()).map(d=>({sourceTimestamp:new Date().toISOString(),enqueuedTimestamp:new Date().toISOString(),processedTimestamp:new Date().toISOString(),groupByValue:(d+1).toString(),value:(d*100).toString(),label:"",icon:"mdi-thermometer-probe",color:"#33FF33"}))}]}}));return{headers:e,items:u,modelValue:a}}});function Ge(e,a,u,t,d,D){return c(),b(F,{gap:"10px"},{default:l(()=>[r(o,{selectable:!0,showSearch:!1,disableIterator:!0,items:e.items,sneakyHeaders:["column1"],headers:e.headers,"onUpdate:headers":a[0]||(a[0]=n=>e.headers=n),modelValue:e.modelValue,"onUpdate:modelValue":a[1]||(a[1]=n=>e.modelValue=n)},{toolbar:l(()=>[r(m,{label:e.$tr("ui.examples.toolbar-1","Toolbar 1")},null,8,["label"]),r(m,{label:e.$tr("ui.examples.toolbar-button-2","Toolbar button 2")},null,8,["label"])]),"item.statuses":l(({item:n})=>[r(he,{modelStatuses:n.modelStatuses,deviceStatuses:n.status.statuses},null,8,["modelStatuses","deviceStatuses"])]),_:1},8,["items","headers","modelValue"])]),_:1})}const Me=p(Qe,[["render",Ge]]),Ne=`<template>
  <FSCol
    gap="10px"
  >
    <FSDataTableUI
      :selectable="true"
      :showSearch="false"
      :disableIterator="true"
      :items="items"
      :sneakyHeaders="['column1']"
      v-model:headers="headers"
      v-model="modelValue"
    >
      <template
        #toolbar
      >
        <FSButton
          :label="$tr('ui.examples.toolbar-1', 'Toolbar 1')"
        />
        <FSButton
          :label="$tr('ui.examples.toolbar-button-2', 'Toolbar button 2')"
        />
      </template>
      <template
        #item.statuses="{ item }"
      >
        <FSStatusesCarousel
          :modelStatuses="item.modelStatuses"
          :deviceStatuses="item.status.statuses"
        />
      </template>
    </FSDataTableUI>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DataTableCarousel",
  setup() {
    const headers = ref([{
      text: "Label",
      value: "column1",
      index: 0,
      hidden: false,
      sortable: true,
      filterable: true
    }, {
      text: "Carousel",
      value: "statuses",
      index: 1,
      hidden: false
    }, {
      text: "Other",
      value: "column2",
      index: 2,
      hidden: false
    }, {
      text: "Miscellaneous",
      value: "column3",
      index: 3,
      hidden: false
    }, {
      text: "Stuff",
      value: "column4",
      index: 4,
      hidden: false
    }, {
      text: "Other stuff",
      value: "column5",
      index: 5,
      hidden: false
    }, {
      text: "More stuff",
      value: "column6",
      index: 6,
      hidden: false
    }, {
      text: "Even more stuff",
      value: "column7",
      index: 7,
      hidden: false
    }, {
      text: "Last stuff",
      value: "column8",
      index: 8,
      hidden: false
    }]);
    const modelValue = ref<string[]>([]);
    const items = Array.from(Array(20).keys()).map((i) => ({
          id: i.toString(),
          column1: \`Row \${i} - Column 1\`,
          column2: \`Row \${i} - Column 2\`,
          column3: \`Row \${i} - Column 3\`,
          column4: \`Row \${i} - Column 4\`,
          column5: \`Row \${i} - Column 5\`,
          column6: \`Row \${i} - Column 6\`,
          column7: \`Row \${i} - Column 7\`,
          column8: \`Row \${i} - Column 8\`,
          modelStatuses: [{
            id: "1",
            modelId: "1",
            dataCategoryId: "1",
            dataCategoryLabel: "Category 1",
            dataDefinitionId: "1",
            dataDefinitionLabel: "Definition 1",
            label: "Status 1",
            index: 0,
            lifetime: 24 * 3600,
            timeToLive: 7 * 24 * 3600,
            showDefault: true,
            iconDefault: "mdi-power-standby",
            colorDefault: "#E3E3E3"
          }, {
            id: "2",
            modelId: "1",
            dataCategoryId: "1",
            dataCategoryLabel: "Category 1",
            dataDefinitionId: "2",
            dataDefinitionLabel: "Definition 2",
            label: "Status 2",
            index: 0,
            lifetime: 24 * 3600,
            timeToLive: 7 * 24 * 3600,
            showDefault: true,
            iconDefault: "mdi-thermometer-probe",
            colorDefault: "#E3E3E3"
          }],
          status: {
            id: "1",
            statuses: [{
              modelStatusId: "1",
              statusGroups: [{
                sourceTimestamp: (new Date()).toISOString(),
                enqueuedTimestamp: (new Date()).toISOString(),
                processedTimestamp: (new Date()).toISOString(),
                value: "On",
                label: "",
                icon: "mdi-power-standby",
                color: "#33FF33"
              }]
            }, {
              modelStatusId: "2",
              statusGroups: Array.from(Array(5).keys()).map((i) => ({
                sourceTimestamp: (new Date()).toISOString(),
                enqueuedTimestamp: (new Date()).toISOString(),
                processedTimestamp: (new Date()).toISOString(),
                groupByValue: (i + 1).toString(),
                value: (i * 100).toString(),
                label: "",
                icon: "mdi-thermometer-probe",
                color: "#33FF33"
              }))
            }]
          }
        }));

    return {
      headers,
      items,
      modelValue
    };
  }
});
<\/script>
`,f=[{text:"Column 1 - sortable",value:"column1",index:0,hidden:!1,width:"100px",sortable:!0,filterable:!0},{text:"Column 2",value:"column2",index:1,hidden:!1,width:"80px"},{text:"Column 3",value:"column3",index:2,hidden:!1,width:"120px",sortable:!0,filterable:!0}],h=Array.from(Array(80).keys()).map(e=>({id:e.toString(),column1:`Row ${e%3} - Column 1`,column2:`Row ${e+1} - Column 2`,column3:{text:`Row ${e+1} - Column 3`,value:e+1},column4:e<9?17040672e5:e<13?17041536e5:e<27?170424e7:e<36?17043264e5:e<45?17044128e5:e<54?17044992e5:e<63?17045856e5:1704672e6}));Array.from(Array(25).keys()).map(e=>({id:e.toString(),column1:`${e}`,column2:`${e}${String.fromCharCode(65+e)}`,column3:`${String.fromCharCode(65+e)}`,column4:e%5!==0?`${e}${String.fromCharCode(65+e)}`:null}));const S=[],Je={key:"column4",order:"asc"},Vn={title:"Shared/Components/Lists/DataTable",component:o,args:{headers:f,items:h},tags:["autodocs"],argTypes:{...be([pe],o),...ce(o)}},C={args:{modelValue:S}},x={args:{headers:f,items:h,modelValue:S,selectable:!0,showSearch:!1,disableIterator:!0,groupBy:Je,sneakyHeaders:["column1"]},render:e=>({components:{FSDataTableUI:o},setup(){return{args:e}},template:`
      <FSDataTableUI
        :selectable="args.selectable"
        :showSearch="args.showSearch"
        :disableIterator="args.disableIterator"
        :items="args.items"
        :groupBy="args.groupBy"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
      />`})},T={args:{headers:f,items:h,modelValue:S,selectable:!0,sneakyHeaders:["column1"],disableIterator:!0,sortDraggable:!0},render:e=>({components:{FSDataTableUI:o},setup(){return{args:e}},template:`
      <FSDataTableUI
        :selectable="args.selectable"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        :disableIterator="args.disableIterator"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :sortDraggable="args.sortDraggable"
        :gap="args.gap"
      />`})},y={args:{headers:f,items:h,modelValue:S,selectable:!1,showSearch:!1,sneakyHeaders:["column1"],includeDraggable:!0},render:e=>({components:{FSDataTableUI:o},setup(){return{args:e}},template:`
      <FSDataTableUI
        :selectable="args.selectable"
        :showSearch="args.showSearch"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :includeDraggable="args.includeDraggable"
      />`})},$={args:{headers:f,items:h,modelValue:S,selectable:!0,sneakyHeaders:["column1"],includeDraggable:!0,sortDraggable:!0},render:e=>({components:{FSDataTableUI:o},setup(){return{args:e}},template:`
      <FSDataTableUI
        :selectable="args.selectable"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :includeDraggable="args.includeDraggable"
        :sortDraggable="args.sortDraggable"
      />`})},v={render:()=>g(ye),parameters:{controls:{disable:!0},docs:{source:{code:$e}}}},w={render:()=>g(Ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},I={render:()=>g(Le),parameters:{controls:{disable:!0},docs:{source:{code:Be}}}},k={render:()=>g(We),parameters:{controls:{disable:!0},docs:{source:{code:qe}}}},V={render:()=>g(Me),parameters:{controls:{disable:!0},docs:{source:{code:Ne}}}},Fn=["Default","GroupBy","SortDraggable","IncludeDraggable","SelectableIncludeSortDraggable","RouterTest","WithToolbarSlot","WithAppendToolbarSlot","DragAndDrop","Carousel"];var H,L,B;C.parameters={...C.parameters,docs:{...(H=C.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    modelValue: value1
  }
}`,...(B=(L=C.parameters)==null?void 0:L.docs)==null?void 0:B.source}}};var E,O,W;x.parameters={...x.parameters,docs:{...(E=x.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: true,
    showSearch: false,
    disableIterator: true,
    groupBy: groupBy,
    sneakyHeaders: ['column1']
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: \`
      <FSDataTableUI
        :selectable="args.selectable"
        :showSearch="args.showSearch"
        :disableIterator="args.disableIterator"
        :items="args.items"
        :groupBy="args.groupBy"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
      />\`
  })
}`,...(W=(O=x.parameters)==null?void 0:O.docs)==null?void 0:W.source}}};var q,Q,G;T.parameters={...T.parameters,docs:{...(q=T.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: true,
    sneakyHeaders: ['column1'],
    disableIterator: true,
    sortDraggable: true
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: \`
      <FSDataTableUI
        :selectable="args.selectable"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        :disableIterator="args.disableIterator"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :sortDraggable="args.sortDraggable"
        :gap="args.gap"
      />\`
  })
}`,...(G=(Q=T.parameters)==null?void 0:Q.docs)==null?void 0:G.source}}};var M,N,J;y.parameters={...y.parameters,docs:{...(M=y.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: false,
    showSearch: false,
    sneakyHeaders: ['column1'],
    includeDraggable: true
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: \`
      <FSDataTableUI
        :selectable="args.selectable"
        :showSearch="args.showSearch"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :includeDraggable="args.includeDraggable"
      />\`
  })
}`,...(J=(N=y.parameters)==null?void 0:N.docs)==null?void 0:J.source}}};var j,z,K;$.parameters={...$.parameters,docs:{...(j=$.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    headers: headers1,
    items: items1,
    modelValue: value1,
    selectable: true,
    sneakyHeaders: ['column1'],
    includeDraggable: true,
    sortDraggable: true
  },
  render: (args) => ({
    components: { FSDataTableUI },
    setup() {
      return { args };
    },
    template: \`
      <FSDataTableUI
        :selectable="args.selectable"
        :items="args.items"
        :sneakyHeaders="args.sneakyHeaders"
        @click:row="args.onClickRow"
        v-model:headers="args.headers"
        v-model="args.modelValue"
        :includeDraggable="args.includeDraggable"
        :sortDraggable="args.sortDraggable"
      />\`
  })
}`,...(K=(z=$.parameters)==null?void 0:z.docs)==null?void 0:K.source}}};var P,X,Y;v.parameters={...v.parameters,docs:{...(P=v.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(DataTableRouterTest),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableRouterTestSource } } }
}`,...(Y=(X=v.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,_,ee;w.parameters={...w.parameters,docs:{...(Z=w.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => h(DataTableWithToolbarSlot),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableWithToolbarSlotSource } } }
}`,...(ee=(_=w.parameters)==null?void 0:_.docs)==null?void 0:ee.source}}};var ae,ne,te;I.parameters={...I.parameters,docs:{...(ae=I.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => h(DataTableWithAppendToolbarSlot),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableWithAppendToolbarSlotSource } } }
}`,...(te=(ne=I.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var re,oe,le;k.parameters={...k.parameters,docs:{...(re=k.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => h(DataTableDragAndDrop),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableDragAndDropSource } } }
}`,...(le=(oe=k.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};var se,ue,de;V.parameters={...V.parameters,docs:{...(se=V.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => h(DataTableCarousel),
  parameters: { controls: { disable: true }, docs: { source: { code: DataTableCarouselSource } } }
}`,...(de=(ue=V.parameters)==null?void 0:ue.docs)==null?void 0:de.source}}};export{V as Carousel,C as Default,k as DragAndDrop,x as GroupBy,y as IncludeDraggable,v as RouterTest,$ as SelectableIncludeSortDraggable,T as SortDraggable,I as WithAppendToolbarSlot,w as WithToolbarSlot,Fn as __namedExportsOrder,Vn as default};
