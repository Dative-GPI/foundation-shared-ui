import{ai as f,an as y,au as w,ao as v,aq as a,b as s,av as m,aw as p,r as O,at as W,B as Se,s as be}from"./iframe-BZsqeLBb.js";import{b as Be}from"./properties-BMq2UD_t.js";import{r as N,a as ve}from"./visibility-CjtIRHNt.js";import{_ as g}from"./FSVirtualGrid-3EJ2WUF5.js";import{F as B}from"./FSCol-8MuK0pJp.js";import{C as T}from"./useColors-DeJ_VLVt.js";import{_ as b}from"./FSCard-CncrDUIk.js";import{_ as h}from"./FSText-DdvOEDfn.js";import{_ as Ce,a as Te}from"./FSButtonRemove-DLKM16vT.js";import{_ as Ie}from"./FSEntityView-BTiyXxdl.js";import{_ as fe}from"./FSFadeOut-B8tReZZ5.js";import{_ as ye}from"./FSButton-2XzYpCLq.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DpjP9EpE.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./useEagerImages-av7ABuOg.js";import"./FSRow-vPS4VLa_.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./color-BCnpn5Lp.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSBaseView-vV77jBBN.js";import"./FSBreadcrumbs-veGeywOa.js";import"./FSSpan-DTzyEGSz.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./router-B8xzW6ez.js";import"./density-C-i1mD14.js";import"./rounded-CFzkBKl-.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSIconCard-BCYeGhEa.js";import"./attrs-MHE5gvkP.js";const Fe=f({name:"VirtualGridFill",setup(){const e=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],n=Array.from({length:500},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:T,items:n,columns:e}}});function $e(e,n,l,t,i,r){return w(),v(B,{height:"600",gap:"16px"},{default:a(()=>[s(b,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10,height:"fill",style:{"min-height":"0px"}},{"cell.label":a(({item:u})=>[s(h,null,{default:a(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"])]),_:1})}const _e=y(Fe,[["render",$e]]),Ee=`<template>
  <FSCol
    height="600"
    gap="16px"
  >
    <FSCard
      height="100"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-list", "Above the list") }}
      </FSText>
    </FSCard>
    <!-- Dans un parent en flex, la liste ne rétrécit sous la hauteur de son contenu qu'avec min-height: 0. -->
    <FSVirtualGrid
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
      height="fill"
      style="min-height: 0px"
    >
      <template
        #cell.label="{ item }"
      >
        <FSText>
          {{ item.label }}
        </FSText>
      </template>
    </FSVirtualGrid>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridFill",
  setup() {
    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Type", value: "type", width: 150 },
      { text: "Connectivity", value: "connectivity", width: 150 },
      { text: "Status", value: "status", width: 150 },
      { text: "Alerts", value: "alerts", width: 150 }
    ];
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns
    };
  }
});
<\/script>
`,Ae=f({name:"VirtualGridInPage",setup(){const e=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],n=Array.from({length:500},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:T,items:n,columns:e}}});function Ve(e,n,l,t,i,r){return w(),v(B,{gap:"16px"},{default:a(()=>[s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":a(({item:u})=>[s(h,null,{default:a(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"]),s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Ge=y(Ae,[["render",Ve]]),Le=`<template>
  <FSCol
    gap="16px"
  >
    <FSCard
      height="600"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-list", "Above the list") }}
      </FSText>
    </FSCard>
    <FSVirtualGrid
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
    >
      <template
        #cell.label="{ item }"
      >
        <FSText>
          {{ item.label }}
        </FSText>
      </template>
    </FSVirtualGrid>
    <FSCard
      height="600"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.below-the-list", "Below the list") }}
      </FSText>
    </FSCard>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridInPage",
  setup() {
    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Type", value: "type", width: 150 },
      { text: "Connectivity", value: "connectivity", width: 150 },
      { text: "Status", value: "status", width: 150 },
      { text: "Alerts", value: "alerts", width: 150 }
    ];
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns
    };
  }
});
<\/script>
`,Oe=f({name:"VirtualGridInEntityView",setup(){const e=O(!0),n=O(!0),l=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],t=Array.from({length:500},(i,r)=>({id:r.toString(),label:`Item ${r+1}`,code:`item-${r+1}`,type:r%2===0?"Type A":"Type B",connectivity:r%2===0?"Online":"Offline",status:r%2===0?"Active":"Inactive",alerts:r%3===0?"Alert":""}));return{ColorEnum:T,items:t,columns:l,showFirstBlock:e,showSecondBlock:n}}});function qe(e,n,l,t,i,r){return w(),v(Ie,{title:e.$tr("ui.examples.mizard","Mizard"),description:e.$tr("ui.examples.one-line-description","Description sur une ligne"),subtitle:"8214485222",imageId:"1",imageCover:!0},{toolbar:a(()=>[s(Ce,{onClick:n[0]||(n[0]=u=>e.showFirstBlock=!e.showFirstBlock)}),s(Te,{onClick:n[1]||(n[1]=u=>e.showSecondBlock=!e.showSecondBlock)})]),default:a(()=>[s(B,{gap:"32px"},{default:a(()=>[e.showFirstBlock?(w(),v(b,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):W("",!0),e.showSecondBlock?(w(),v(b,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):W("",!0),s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":a(({item:u})=>[s(h,null,{default:a(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"]),s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title","description"])}const ke=y(Oe,[["render",qe]]),Re=`<template>
  <FSEntityView
    :title="$tr('ui.examples.mizard', 'Mizard')"
    :description="$tr('ui.examples.one-line-description', 'Description sur une ligne')"
    subtitle="8214485222"
    imageId="1"
    :imageCover="true"
  >
    <template
      #toolbar
    >
      <FSButtonEdit
        @click="showFirstBlock = !showFirstBlock"
      />
      <FSButtonRemove
        @click="showSecondBlock = !showSecondBlock"
      />
    </template>
    <FSCol
      gap="32px"
    >
      <FSCard
        v-if="showFirstBlock"
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.first-block", "First block (Edit hides it)") }}
        </FSText>
      </FSCard>
      <FSCard
        v-if="showSecondBlock"
        height="200"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.second-block", "Second block (Remove hides it)") }}
        </FSText>
      </FSCard>
      <!-- Sans topOffset : l'en-tête se colle seul sous le titre de la vue, collé lui aussi. -->
      <FSVirtualGrid
        :items="items"
        :columns="columns"
        :rowHeight="40"
        :gap="10"
      >
        <template
          #cell.label="{ item }"
        >
          <FSText>
            {{ item.label }}
          </FSText>
        </template>
      </FSVirtualGrid>
      <FSCard
        height="600"
        width="100%"
        variant="full"
        :color="ColorEnum.Light"
      >
        <FSText>
          {{ $tr("ui.examples.below-the-list", "Below the list") }}
        </FSText>
      </FSCard>
    </FSCol>
  </FSEntityView>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridInEntityView",
  setup() {
    const showFirstBlock = ref(true);
    const showSecondBlock = ref(true);

    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Type", value: "type", width: 150 },
      { text: "Connectivity", value: "connectivity", width: 150 },
      { text: "Status", value: "status", width: 150 },
      { text: "Alerts", value: "alerts", width: 150 }
    ];
    const items = Array.from({ length: 500 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns,
      showFirstBlock,
      showSecondBlock
    };
  }
});
<\/script>
`,He=f({name:"VirtualGridInFadeOut",setup(){const e=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],n=Array.from({length:1e3},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:T,items:n,columns:e}}});function Me(e,n,l,t,i,r){return w(),v(fe,{height:"500"},{default:a(()=>[s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":a(({item:u})=>[s(h,{font:"text-button"},{default:a(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"])]),_:1})}const Pe=y(He,[["render",Me]]),We=`<template>
  <FSFadeOut
    height="500"
  >
    <FSVirtualGrid
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
    >
      <template
        #cell.label="{ item }"
      >
        <FSText
          font="text-button"
        >
          {{ item.label }}
        </FSText>
      </template>
    </FSVirtualGrid>
  </FSFadeOut>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridInFadeOut",
  setup() {
    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Type", value: "type", width: 150 },
      { text: "Connectivity", value: "connectivity", width: 150 },
      { text: "Status", value: "status", width: 150 },
      { text: "Alerts", value: "alerts", width: 150 }
    ];
    const items = Array.from({ length: 1000 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns
    };
  }
});
<\/script>
`,Ne=f({name:"VirtualGridScrollToIndex",setup(){const e=O(null),n=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Status",value:"status",width:150}],l=Array.from({length:1e3},(i,r)=>({id:r.toString(),label:`Item ${r+1}`,code:`item-${r+1}`,status:r%2===0?"Active":"Inactive"}));return{list:e,items:l,columns:n,showItem:()=>{var i;return(i=e.value)==null?void 0:i.scrollToIndex(499)}}}});function De(e,n,l,t,i,r){return w(),v(B,{gap:"16px"},{default:a(()=>[s(ye,{label:e.$tr("ui.examples.show-item","Show item {0}","500"),onClick:e.showItem},null,8,["label","onClick"]),s(g,{ref:"list",items:e.items,columns:e.columns,rowHeight:40,gap:10,height:"400"},null,8,["items","columns"])]),_:1})}const ze=y(Ne,[["render",De]]),je=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '500')"
      @click="showItem"
    />
    <FSVirtualGrid
      ref="list"
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
      height="400"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualGridScrollToIndex",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Status", value: "status", width: 150 }
    ];
    const items = Array.from({ length: 1000 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      status: index % 2 === 0 ? "Active" : "Inactive"
    }));

    const showItem = () => list.value?.scrollToIndex(499);

    return {
      list,
      items,
      columns,
      showItem
    };
  }
});
<\/script>
`,Ke=f({name:"VirtualGridScrollToIndexInPage",setup(){const e=O(null),n=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Status",value:"status",width:150}],l=Array.from({length:1e3},(i,r)=>({id:r.toString(),label:`Item ${r+1}`,code:`item-${r+1}`,status:r%2===0?"Active":"Inactive"}));return{list:e,items:l,columns:n,showItem:()=>{var i;return(i=e.value)==null?void 0:i.scrollToIndex(499)}}}});function Ue(e,n,l,t,i,r){return w(),v(B,{gap:"16px"},{default:a(()=>[s(ye,{label:e.$tr("ui.examples.show-item","Show item {0}","500"),onClick:e.showItem},null,8,["label","onClick"]),s(g,{ref:"list",items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])]),_:1})}const Ye=y(Ke,[["render",Ue]]),Je=`<template>
  <FSCol
    gap="16px"
  >
    <FSButton
      :label="$tr('ui.examples.show-item', 'Show item {0}', '500')"
      @click="showItem"
    />
    <FSVirtualGrid
      ref="list"
      :items="items"
      :columns="columns"
      :rowHeight="40"
      :gap="10"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "VirtualGridScrollToIndexInPage",
  setup() {
    const list = ref<{ scrollToIndex: (index: number) => Promise<void> } | null>(null);

    const columns = [
      { text: "Label", value: "label", width: 200, grow: true },
      { text: "Code", value: "code", width: 150, grow: true },
      { text: "Status", value: "status", width: 150 }
    ];
    const items = Array.from({ length: 1000 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      status: index % 2 === 0 ? "Active" : "Inactive"
    }));

    const showItem = () => list.value?.scrollToIndex(499);

    return {
      list,
      items,
      columns,
      showItem
    };
  }
});
<\/script>
`,Qe=f({name:"VirtualGridWideColumns",setup(){const e=[{text:"Label",value:"label",width:250},{text:"Code",value:"code",width:250},{text:"Type",value:"type",width:250},{text:"Model",value:"model",width:250},{text:"Manufacturer",value:"manufacturer",width:250},{text:"Group",value:"group",width:250},{text:"Location",value:"location",width:250},{text:"Connectivity",value:"connectivity",width:250},{text:"Status",value:"status",width:250},{text:"Alerts",value:"alerts",width:250}];return{items:Array.from({length:200},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",model:`Model ${t%4+1}`,manufacturer:t%2===0?"Manufacturer A":"Manufacturer B",group:`Group ${t%5+1}`,location:`Location ${t%7+1}`,connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""})),columns:e}}});function Xe(e,n,l,t,i,r){return w(),v(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])}const Ze=y(Qe,[["render",Xe]]),et=`<template>
  <FSVirtualGrid
    :items="items"
    :columns="columns"
    :rowHeight="40"
    :gap="10"
  />
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "VirtualGridWideColumns",
  setup() {
    const columns = [
      { text: "Label", value: "label", width: 250 },
      { text: "Code", value: "code", width: 250 },
      { text: "Type", value: "type", width: 250 },
      { text: "Model", value: "model", width: 250 },
      { text: "Manufacturer", value: "manufacturer", width: 250 },
      { text: "Group", value: "group", width: 250 },
      { text: "Location", value: "location", width: 250 },
      { text: "Connectivity", value: "connectivity", width: 250 },
      { text: "Status", value: "status", width: 250 },
      { text: "Alerts", value: "alerts", width: 250 }
    ];
    const items = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      model: \`Model \${index % 4 + 1}\`,
      manufacturer: index % 2 === 0 ? "Manufacturer A" : "Manufacturer B",
      group: \`Group \${index % 5 + 1}\`,
      location: \`Location \${index % 7 + 1}\`,
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      items,
      columns
    };
  }
});
<\/script>
`,tt=f({name:"VirtualGridWideColumnsInFadeOut",setup(){const e=[{text:"Label",value:"label",width:250},{text:"Code",value:"code",width:250},{text:"Type",value:"type",width:250},{text:"Model",value:"model",width:250},{text:"Manufacturer",value:"manufacturer",width:250},{text:"Group",value:"group",width:250},{text:"Location",value:"location",width:250},{text:"Connectivity",value:"connectivity",width:250},{text:"Status",value:"status",width:250},{text:"Alerts",value:"alerts",width:250}],n=Array.from({length:200},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",model:`Model ${t%4+1}`,manufacturer:t%2===0?"Manufacturer A":"Manufacturer B",group:`Group ${t%5+1}`,location:`Location ${t%7+1}`,connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:T,items:n,columns:e}}});function nt(e,n,l,t,i,r){return w(),v(B,{gap:"16px"},{default:a(()=>[s(b,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:a(()=>[s(h,null,{default:a(()=>[m(p(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),s(fe,{height:"500"},{default:a(()=>[s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])]),_:1})]),_:1})}const ot=y(tt,[["render",nt]]),rt=`<template>
  <FSCol
    gap="16px"
  >
    <FSCard
      height="100"
      width="100%"
      variant="full"
      :color="ColorEnum.Light"
    >
      <FSText>
        {{ $tr("ui.examples.above-the-scroll", "Above the scrolling area") }}
      </FSText>
    </FSCard>
    <FSFadeOut
      height="500"
    >
      <FSVirtualGrid
        :items="items"
        :columns="columns"
        :rowHeight="40"
        :gap="10"
      />
    </FSFadeOut>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "VirtualGridWideColumnsInFadeOut",
  setup() {
    const columns = [
      { text: "Label", value: "label", width: 250 },
      { text: "Code", value: "code", width: 250 },
      { text: "Type", value: "type", width: 250 },
      { text: "Model", value: "model", width: 250 },
      { text: "Manufacturer", value: "manufacturer", width: 250 },
      { text: "Group", value: "group", width: 250 },
      { text: "Location", value: "location", width: 250 },
      { text: "Connectivity", value: "connectivity", width: 250 },
      { text: "Status", value: "status", width: 250 },
      { text: "Alerts", value: "alerts", width: 250 }
    ];
    const items = Array.from({ length: 200 }, (_, index) => ({
      id: index.toString(),
      label: \`Item \${index + 1}\`,
      code: \`item-\${index + 1}\`,
      type: index % 2 === 0 ? "Type A" : "Type B",
      model: \`Model \${index % 4 + 1}\`,
      manufacturer: index % 2 === 0 ? "Manufacturer A" : "Manufacturer B",
      group: \`Group \${index % 5 + 1}\`,
      location: \`Location \${index % 7 + 1}\`,
      connectivity: index % 2 === 0 ? "Online" : "Offline",
      status: index % 2 === 0 ? "Active" : "Inactive",
      alerts: index % 3 === 0 ? "Alert" : ""
    }));

    return {
      ColorEnum,
      items,
      columns
    };
  }
});
<\/script>
`;be();const{expect:o,waitFor:d,within:lt}=__STORYBOOK_MODULE_TEST__,it=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],at=Array.from({length:1e3},(e,n)=>({id:n.toString(),label:`Item ${n+1}`,code:`item-${n+1}`,type:n%2===0?"Type A":"Type B",connectivity:n%2===0?"Online":"Offline",status:n%2===0?"Active":"Inactive",alerts:n%3===0?"Alert":""})),x=e=>()=>f({inheritAttrs:!1,render:()=>Se(e)}),xe=async(e,n,l,t)=>{const i=e.querySelector(".fs-virtual-grid"),r=i.querySelector(":scope > .fs-fade-out"),u=i.querySelector(".fs-virtual-grid__header"),c=i.querySelector(".fs-virtual-grid__scrollbar"),q=50,S=(C,R)=>Math.abs(C-R),k=()=>[...i.querySelectorAll(".fs-virtual-grid__row")],H=()=>k().filter(C=>{var M,P;const R=Number((P=(M=C.textContent)==null?void 0:M.match(/Item (\d+)/))==null?void 0:P[1]);return S(C.getBoundingClientRect().top,i.getBoundingClientRect().top+R*q)>1});await d(()=>o(c).toBeVisible()),await o(S(c.getBoundingClientRect().bottom,n().bottom)).toBeLessThanOrEqual(1),await o(c.scrollWidth).toBeGreaterThan(c.clientWidth),await o(r.offsetHeight).toBe(r.clientHeight),l(600),await o(S(u.getBoundingClientRect().top,n().top)).toBeLessThanOrEqual(1),await o(S(c.getBoundingClientRect().bottom,n().bottom)).toBeLessThanOrEqual(1),await d(()=>o(H()).toEqual([])),await d(()=>o(k().some(C=>C.getBoundingClientRect().bottom>=n().bottom-1)).toBe(!0)),c.scrollLeft=300,await d(()=>o(r.scrollLeft).toBe(300)),await o(S(u.children[0].getBoundingClientRect().left,k()[0].children[0].getBoundingClientRect().left)).toBeLessThanOrEqual(1),await o(u.children[0].getBoundingClientRect().left).toBeLessThan(r.getBoundingClientRect().left-200),r.scrollLeft=100,await d(()=>o(c.scrollLeft).toBe(100)),r.scrollBy({left:600,behavior:"smooth"}),await d(()=>o(r.scrollLeft).toBe(700)),await d(()=>o(c.scrollLeft).toBe(700)),c.scrollBy({left:-600,behavior:"smooth"}),await d(()=>o(c.scrollLeft).toBe(100)),await d(()=>o(r.scrollLeft).toBe(100)),t(),await d(()=>o(lt(i).getByText("Item 200").getBoundingClientRect().bottom).toBeLessThanOrEqual(c.getBoundingClientRect().top+1)),await o(S(u.getBoundingClientRect().top,n().top)).toBeLessThanOrEqual(1),await o(S(c.getBoundingClientRect().bottom,i.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1),await o(H()).toEqual([])},sn={title:"Shared/Components/Virtuals/VirtualGrid",component:g,tags:["autodocs"],argTypes:{...Be([B],g)},args:{items:at,columns:it,rowHeight:40,gap:10,height:400}},I={play:async({canvas:e,canvasElement:n})=>{await o(await e.findByText("Item 1")).toBeVisible(),await o(e.queryByText("Item 1000")).toBeNull();const l=n.querySelector(".fs-virtual-grid .fs-fade-out");l.scrollTop=l.scrollHeight,await d(()=>o(e.getByText("Item 1000")).toBeVisible()),await o(e.queryByText("Item 1")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualGrid:g},setup(){return{args:e}},template:'<FSVirtualGrid v-bind="args" />'})},F={render:x(_e),parameters:{controls:{disable:!0},docs:{source:{code:Ee}}}},$={render:x(Ge),parameters:{controls:{disable:!0},docs:{source:{code:Le}}},play:async({canvas:e,canvasElement:n})=>{await o(await e.findByText("Item 1")).toBeVisible(),await o(n.querySelector(".fs-virtual-grid__scrollbar")).not.toBeVisible()}},_={render:x(ke),parameters:{controls:{disable:!0},docs:{source:{code:Re}}},play:async({canvas:e,canvasElement:n,userEvent:l})=>{const t=n.querySelector(".fs-virtual-grid"),i=()=>[...t.querySelectorAll(".fs-virtual-grid__row")];await l.click(e.getByRole("button",{name:"Edit"})),await d(()=>o(N(t,i())).toBe(!0)),await l.click(e.getByRole("button",{name:"Remove"})),await d(()=>o(N(t,i())).toBe(!0));const r=n.querySelector(".fs-fade-out");r.scrollTop=t.offsetTop+2e3;const u=t.querySelector(".fs-virtual-grid__header");await d(()=>{const c=u.getBoundingClientRect(),q=document.elementFromPoint(c.left+10,c.top+c.height/2);o(u.contains(q)).toBe(!0)})}},E={render:x(Pe),parameters:{controls:{disable:!0},docs:{source:{code:We}}}},A={render:x(Ze),parameters:{controls:{disable:!0},docs:{source:{code:et}}},play:async({canvasElement:e})=>{await xe(e,()=>({top:0,bottom:window.innerHeight}),n=>window.scrollBy(0,n),()=>window.scrollTo(0,document.documentElement.scrollHeight))}},V={render:x(ot),parameters:{controls:{disable:!0},docs:{source:{code:rt}}},play:async({canvasElement:e})=>{const n=e.querySelector(".fs-fade-out");await xe(e,()=>n.getBoundingClientRect(),l=>{n.scrollTop+=l},()=>{n.scrollTop=n.scrollHeight})}},G={render:x(ze),parameters:{controls:{disable:!0},docs:{source:{code:je}}},play:async({canvas:e,canvasElement:n,userEvent:l})=>{const t=n.querySelector(".fs-virtual-grid .fs-fade-out");await o(e.queryByText("Item 500")).toBeNull(),await l.click(e.getByRole("button",{name:"Show item 500"})),await d(()=>o(ve(e.getByText("Item 500"),t)).toBe(!0));const i=n.querySelector(".fs-virtual-grid__header");await o(e.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(i.getBoundingClientRect().bottom-1)}},L={render:x(Ye),parameters:{controls:{disable:!0},docs:{source:{code:Je}}},play:async({canvas:e,canvasElement:n,userEvent:l})=>{await o(e.queryByText("Item 500")).toBeNull(),await l.click(e.getByRole("button",{name:"Show item 500"}));const t=n.querySelector(".fs-virtual-grid");await d(()=>o(ve(e.getByText("Item 500"),t)).toBe(!0));const i=n.querySelector(".fs-virtual-grid__header");await o(Math.abs(i.getBoundingClientRect().top)).toBeLessThanOrEqual(1),await o(e.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(i.getBoundingClientRect().bottom-1),await o(t.querySelector(":scope > .fs-fade-out").scrollTop).toBe(0)}},un=["Default","Fill","InPage","InEntityView","InFadeOut","WideColumns","WideColumnsInFadeOut","ScrollToIndex","ScrollToIndexInPage"];var D,z,j;I.parameters={...I.parameters,docs:{...(D=I.parameters)==null?void 0:D.docs,source:{originalSource:`{
  // Seuls les items de la fenêtre visible sont rendus : au bout de la liste, le premier a disparu, le dernier est là.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 1")).toBeVisible();
    await expect(canvas.queryByText("Item 1000")).toBeNull();

    const scroller = canvasElement.querySelector(".fs-virtual-grid .fs-fade-out") as HTMLElement;
    scroller.scrollTop = scroller.scrollHeight;

    await waitFor(() => expect(canvas.getByText("Item 1000")).toBeVisible());
    await expect(canvas.queryByText("Item 1")).toBeNull();
  },
  render: (args) => ({
    props: Object.keys(args),
    components: { FSVirtualGrid },
    setup() {
      return { args };
    },
    template: \`<FSVirtualGrid v-bind="args" />\`
  })
}`,...(j=(z=I.parameters)==null?void 0:z.docs)==null?void 0:j.source}}};var K,U,Y;F.parameters={...F.parameters,docs:{...(K=F.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: renderExample(VirtualGridFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridFillSource } } }
}`,...(Y=(U=F.parameters)==null?void 0:U.docs)==null?void 0:Y.source}}};var J,Q,X;$.parameters={...$.parameters,docs:{...(J=$.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: renderExample(VirtualGridInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInPageSource } } },
  // Les colonnes tiennent dans la largeur : pas de barre de défilement horizontal.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 1")).toBeVisible();
    await expect(canvasElement.querySelector(".fs-virtual-grid__scrollbar")).not.toBeVisible();
  }
}`,...(X=(Q=$.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,te;_.parameters={..._.parameters,docs:{...(Z=_.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: renderExample(VirtualGridInEntityView),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInEntityViewSource } } },
  // Masquer les blocs au-dessus fait remonter la liste sans aucun scroll : elle doit rendre ce qui apparaît en bas.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
    const items = () => [...list.querySelectorAll(".fs-virtual-grid__row")];

    await userEvent.click(canvas.getByRole("button", { name: "Edit" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    await userEvent.click(canvas.getByRole("button", { name: "Remove" }));
    await waitFor(() => expect(rendersDownToVisibleBottom(list, items())).toBe(true));

    // La vue défile au-delà du haut de la liste : l'en-tête reste visible sous le titre collé, que la vue lui donne.
    const view = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    view.scrollTop = list.offsetTop + 2000;
    const header = list.querySelector(".fs-virtual-grid__header") as HTMLElement;
    await waitFor(() => {
      const rect = header.getBoundingClientRect();
      const shown = document.elementFromPoint(rect.left + 10, rect.top + rect.height / 2);
      expect(header.contains(shown)).toBe(true);
    });
  }
}`,...(te=(ee=_.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var ne,oe,re;E.parameters={...E.parameters,docs:{...(ne=E.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: renderExample(VirtualGridInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInFadeOutSource } } }
}`,...(re=(oe=E.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var le,ie,ae;A.parameters={...A.parameters,docs:{...(le=A.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: renderExample(VirtualGridWideColumns),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridWideColumnsSource } } },
  // La page défile : la partie visible est l'écran.
  play: async ({ canvasElement }) => {
    await checkStickyStage(
      canvasElement,
      () => ({ top: 0, bottom: window.innerHeight }),
      pixels => window.scrollBy(0, pixels),
      () => window.scrollTo(0, document.documentElement.scrollHeight)
    );
  }
}`,...(ae=(ie=A.parameters)==null?void 0:ie.docs)==null?void 0:ae.source}}};var se,ue,ce;V.parameters={...V.parameters,docs:{...(se=V.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: renderExample(VirtualGridWideColumnsInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridWideColumnsInFadeOutSource } } },
  // Le FSFadeOut défile : la partie visible est la sienne.
  play: async ({ canvasElement }) => {
    const scrollingArea = canvasElement.querySelector(".fs-fade-out") as HTMLElement;
    await checkStickyStage(
      canvasElement,
      () => scrollingArea.getBoundingClientRect(),
      pixels => { scrollingArea.scrollTop += pixels; },
      () => { scrollingArea.scrollTop = scrollingArea.scrollHeight; }
    );
  }
}`,...(ce=(ue=V.parameters)==null?void 0:ue.docs)==null?void 0:ce.source}}};var de,me,pe;G.parameters={...G.parameters,docs:{...(de=G.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: renderExample(VirtualGridScrollToIndex),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridScrollToIndexSource } } },
  // La grille défile jusqu'à la ligne, qui reste sous l'en-tête.
  play: async ({ canvas, canvasElement, userEvent }) => {
    const scrollingArea = canvasElement.querySelector(".fs-virtual-grid .fs-fade-out") as HTMLElement;
    await expect(canvas.queryByText("Item 500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 500" }));

    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 500"), scrollingArea)).toBe(true));
    const header = canvasElement.querySelector(".fs-virtual-grid__header") as HTMLElement;
    await expect(canvas.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(header.getBoundingClientRect().bottom - 1);
  }
}`,...(pe=(me=G.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var he,ge,we;L.parameters={...L.parameters,docs:{...(he=L.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: renderExample(VirtualGridScrollToIndexInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridScrollToIndexInPageSource } } },
  // Sans hauteur, c'est la page qui défile jusqu'à la ligne, qui reste sous l'en-tête collé en haut de l'écran.
  // La scène de la grille ne défile jamais verticalement : ses lignes resteraient décalées ensuite.
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.queryByText("Item 500")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Show item 500" }));

    const grid = canvasElement.querySelector(".fs-virtual-grid") as HTMLElement;
    await waitFor(() => expect(isInVisibleArea(canvas.getByText("Item 500"), grid)).toBe(true));
    const header = canvasElement.querySelector(".fs-virtual-grid__header") as HTMLElement;
    await expect(Math.abs(header.getBoundingClientRect().top)).toBeLessThanOrEqual(1);
    await expect(canvas.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(header.getBoundingClientRect().bottom - 1);
    await expect((grid.querySelector(":scope > .fs-fade-out") as HTMLElement).scrollTop).toBe(0);
  }
}`,...(we=(ge=L.parameters)==null?void 0:ge.docs)==null?void 0:we.source}}};export{I as Default,F as Fill,_ as InEntityView,E as InFadeOut,$ as InPage,G as ScrollToIndex,L as ScrollToIndexInPage,A as WideColumns,V as WideColumnsInFadeOut,un as __namedExportsOrder,sn as default};
