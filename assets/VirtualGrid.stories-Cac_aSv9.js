import{ah as f,am as y,at as w,an as v,ap as i,b as s,au as m,av as p,r as O,as as W,B as Se,s as be}from"./iframe-Bla3ysyI.js";import{b as Be}from"./properties-BMq2UD_t.js";import{r as R,i as we}from"./visibility-C6mkFrcc.js";import{_ as g}from"./FSVirtualGrid-Czo-x-ZM.js";import{F as B}from"./FSCol-DWOHqMvw.js";import{C}from"./useColors-CvWdWTD-.js";import{_ as b}from"./FSCard-DXDTY8wP.js";import{_ as h}from"./FSText-BSwaf2eJ.js";import{_ as Ce,a as Te}from"./FSButtonRemove-C7KSyqow.js";import{_ as Ie}from"./FSEntityView-FAMGekMh.js";import{_ as ve}from"./FSFadeOut-DWMDF0ln.js";import{_ as fe}from"./FSButton-CcbGG3Av.js";import"./preload-helper-Dp1pzeXC.js";import"./cssVars-Cc3PFByd.js";import"./index-Cau5ZHq9.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSRow-BpQ6HypM.js";import"./FSRouterLink-BV1bG_Nk.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./FSBaseView-rr1lNvdD.js";import"./FSBreadcrumbs-stuGeOGe.js";import"./FSSpan-CIFcnJ1k.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./router-BMmDtuRO.js";import"./density-Bkl6-puU.js";import"./rounded-BXn8TchD.js";import"./VDefaultsProvider-DThSxL_X.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./VSlideGroup-BDtNOgzf.js";import"./index-C7u_LPZA.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSImage-DUcDvd7o.js";import"./FSImageUI-BCo7in9z.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./VImg-DDoV2nby.js";import"./transition-B_sWmcWN.js";import"./index-Dm-oDpf6.js";import"./useImages-k-4Ft0Xr.js";import"./composableFactory-B0JEktX8.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tcXUSrcK.js";import"./FSIconCard-BvL4UbG_.js";import"./attrs-MHE5gvkP.js";const Fe=f({name:"VirtualGridFill",setup(){const e=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],n=Array.from({length:500},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function $e(e,n,l,t,a,r){return w(),v(B,{height:"600",gap:"16px"},{default:i(()=>[s(b,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10,height:"fill",style:{"min-height":"0px"}},{"cell.label":i(({item:u})=>[s(h,null,{default:i(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"])]),_:1})}const _e=y(Fe,[["render",$e]]),Ae=`<template>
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
`,Ee=f({name:"VirtualGridInPage",setup(){const e=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],n=Array.from({length:500},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function Ve(e,n,l,t,a,r){return w(),v(B,{gap:"16px"},{default:i(()=>[s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":i(({item:u})=>[s(h,null,{default:i(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"]),s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Ge=y(Ee,[["render",Ve]]),Le=`<template>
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
`,Oe=f({name:"VirtualGridInEntityView",setup(){const e=O(!0),n=O(!0),l=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],t=Array.from({length:500},(a,r)=>({id:r.toString(),label:`Item ${r+1}`,code:`item-${r+1}`,type:r%2===0?"Type A":"Type B",connectivity:r%2===0?"Online":"Offline",status:r%2===0?"Active":"Inactive",alerts:r%3===0?"Alert":""}));return{ColorEnum:C,items:t,columns:l,showFirstBlock:e,showSecondBlock:n}}});function ke(e,n,l,t,a,r){return w(),v(Ie,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:i(()=>[s(Ce,{onClick:n[0]||(n[0]=u=>e.showFirstBlock=!e.showFirstBlock)}),s(Te,{onClick:n[1]||(n[1]=u=>e.showSecondBlock=!e.showSecondBlock)})]),default:i(()=>[s(B,{gap:"32px"},{default:i(()=>[e.showFirstBlock?(w(),v(b,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):W("",!0),e.showSecondBlock?(w(),v(b,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):W("",!0),s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":i(({item:u})=>[s(h,null,{default:i(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"]),s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const qe=y(Oe,[["render",ke]]),Re=`<template>
  <FSEntityView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    subtitle="93000000000000128751"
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
`,He=f({name:"VirtualGridInFadeOut",setup(){const e=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],n=Array.from({length:1e3},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function Me(e,n,l,t,a,r){return w(),v(ve,{height:"500"},{default:i(()=>[s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":i(({item:u})=>[s(h,{font:"text-button"},{default:i(()=>[m(p(u.label),1)]),_:2},1024)]),_:1},8,["items","columns"])]),_:1})}const Pe=y(He,[["render",Me]]),We=`<template>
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
`,Ne=f({name:"VirtualGridScrollToIndex",setup(){const e=O(null),n=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Status",value:"status",width:150}],l=Array.from({length:1e3},(a,r)=>({id:r.toString(),label:`Item ${r+1}`,code:`item-${r+1}`,status:r%2===0?"Active":"Inactive"}));return{list:e,items:l,columns:n,showItem:()=>{var a;return(a=e.value)==null?void 0:a.scrollToIndex(499)}}}});function De(e,n,l,t,a,r){return w(),v(B,{gap:"16px"},{default:i(()=>[s(fe,{label:e.$tr("ui.examples.show-item","Show item {0}","500"),onClick:e.showItem},null,8,["label","onClick"]),s(g,{ref:"list",items:e.items,columns:e.columns,rowHeight:40,gap:10,height:"400"},null,8,["items","columns"])]),_:1})}const je=y(Ne,[["render",De]]),ze=`<template>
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
`,Ze=f({name:"VirtualGridScrollToIndexInPage",setup(){const e=O(null),n=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Status",value:"status",width:150}],l=Array.from({length:1e3},(a,r)=>({id:r.toString(),label:`Item ${r+1}`,code:`item-${r+1}`,status:r%2===0?"Active":"Inactive"}));return{list:e,items:l,columns:n,showItem:()=>{var a;return(a=e.value)==null?void 0:a.scrollToIndex(499)}}}});function Ke(e,n,l,t,a,r){return w(),v(B,{gap:"16px"},{default:i(()=>[s(fe,{label:e.$tr("ui.examples.show-item","Show item {0}","500"),onClick:e.showItem},null,8,["label","onClick"]),s(g,{ref:"list",items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])]),_:1})}const Ue=y(Ze,[["render",Ke]]),Ye=`<template>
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
`,Je=f({name:"VirtualGridWideColumns",setup(){const e=[{text:"Label",value:"label",width:250},{text:"Code",value:"code",width:250},{text:"Type",value:"type",width:250},{text:"Model",value:"model",width:250},{text:"Manufacturer",value:"manufacturer",width:250},{text:"Group",value:"group",width:250},{text:"Location",value:"location",width:250},{text:"Connectivity",value:"connectivity",width:250},{text:"Status",value:"status",width:250},{text:"Alerts",value:"alerts",width:250}];return{items:Array.from({length:200},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",model:`Model ${t%4+1}`,manufacturer:t%2===0?"Manufacturer A":"Manufacturer B",group:`Group ${t%5+1}`,location:`Location ${t%7+1}`,connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""})),columns:e}}});function Qe(e,n,l,t,a,r){return w(),v(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])}const Xe=y(Je,[["render",Qe]]),et=`<template>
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
`,tt=f({name:"VirtualGridWideColumnsInFadeOut",setup(){const e=[{text:"Label",value:"label",width:250},{text:"Code",value:"code",width:250},{text:"Type",value:"type",width:250},{text:"Model",value:"model",width:250},{text:"Manufacturer",value:"manufacturer",width:250},{text:"Group",value:"group",width:250},{text:"Location",value:"location",width:250},{text:"Connectivity",value:"connectivity",width:250},{text:"Status",value:"status",width:250},{text:"Alerts",value:"alerts",width:250}],n=Array.from({length:200},(l,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",model:`Model ${t%4+1}`,manufacturer:t%2===0?"Manufacturer A":"Manufacturer B",group:`Group ${t%5+1}`,location:`Location ${t%7+1}`,connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function nt(e,n,l,t,a,r){return w(),v(B,{gap:"16px"},{default:i(()=>[s(b,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:i(()=>[s(h,null,{default:i(()=>[m(p(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),s(ve,{height:"500"},{default:i(()=>[s(g,{items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])]),_:1})]),_:1})}const ot=y(tt,[["render",nt]]),rt=`<template>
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
`;be();const{expect:o,waitFor:c,within:lt}=__STORYBOOK_MODULE_TEST__,at=[{text:"Label",value:"label",width:200,grow:!0},{text:"Code",value:"code",width:150,grow:!0},{text:"Type",value:"type",width:150},{text:"Connectivity",value:"connectivity",width:150},{text:"Status",value:"status",width:150},{text:"Alerts",value:"alerts",width:150}],it=Array.from({length:1e3},(e,n)=>({id:n.toString(),label:`Item ${n+1}`,code:`item-${n+1}`,type:n%2===0?"Type A":"Type B",connectivity:n%2===0?"Online":"Offline",status:n%2===0?"Active":"Inactive",alerts:n%3===0?"Alert":""})),x=e=>()=>f({inheritAttrs:!1,render:()=>Se(e)}),ye=async(e,n,l,t)=>{const a=e.querySelector(".fs-virtual-grid"),r=a.querySelector(":scope > .fs-fade-out"),u=a.querySelector(".fs-virtual-grid__header"),d=a.querySelector(".fs-virtual-grid__scrollbar"),xe=50,S=(T,q)=>Math.abs(T-q),k=()=>[...a.querySelectorAll(".fs-virtual-grid__row")],H=()=>k().filter(T=>{var M,P;const q=Number((P=(M=T.textContent)==null?void 0:M.match(/Item (\d+)/))==null?void 0:P[1]);return S(T.getBoundingClientRect().top,a.getBoundingClientRect().top+q*xe)>1});await c(()=>o(d).toBeVisible()),await o(S(d.getBoundingClientRect().bottom,n().bottom)).toBeLessThanOrEqual(1),await o(d.scrollWidth).toBeGreaterThan(d.clientWidth),await o(r.offsetHeight).toBe(r.clientHeight),l(600),await o(S(u.getBoundingClientRect().top,n().top)).toBeLessThanOrEqual(1),await o(S(d.getBoundingClientRect().bottom,n().bottom)).toBeLessThanOrEqual(1),await c(()=>o(H()).toEqual([])),await o(R(r,k())).toBe(!0),d.scrollLeft=300,await c(()=>o(r.scrollLeft).toBe(300)),await o(S(u.children[0].getBoundingClientRect().left,k()[0].children[0].getBoundingClientRect().left)).toBeLessThanOrEqual(1),await o(u.children[0].getBoundingClientRect().left).toBeLessThan(r.getBoundingClientRect().left-200),r.scrollLeft=100,await c(()=>o(d.scrollLeft).toBe(100)),r.scrollBy({left:600,behavior:"smooth"}),await c(()=>o(r.scrollLeft).toBe(700)),await c(()=>o(d.scrollLeft).toBe(700)),d.scrollBy({left:-600,behavior:"smooth"}),await c(()=>o(d.scrollLeft).toBe(100)),await c(()=>o(r.scrollLeft).toBe(100)),t(),await c(()=>o(lt(a).getByText("Item 200").getBoundingClientRect().bottom).toBeLessThanOrEqual(d.getBoundingClientRect().top+1)),await o(S(u.getBoundingClientRect().top,n().top)).toBeLessThanOrEqual(1),await o(S(d.getBoundingClientRect().bottom,a.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1),await o(H()).toEqual([])},sn={title:"Shared/Components/Virtuals/VirtualGrid",component:g,tags:["autodocs"],argTypes:{...Be([B],g)},args:{items:it,columns:at,rowHeight:40,gap:10,height:400}},I={play:async({canvas:e,canvasElement:n})=>{await o(await e.findByText("Item 1")).toBeVisible(),await o(e.queryByText("Item 1000")).toBeNull();const l=n.querySelector(".fs-virtual-grid .fs-fade-out");l.scrollTop=l.scrollHeight,await c(()=>o(e.getByText("Item 1000")).toBeVisible()),await o(e.queryByText("Item 1")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualGrid:g},setup(){return{args:e}},template:'<FSVirtualGrid v-bind="args" />'})},F={render:x(_e),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}}},$={render:x(Ge),parameters:{controls:{disable:!0},docs:{source:{code:Le}}},play:async({canvas:e,canvasElement:n})=>{await o(await e.findByText("Item 1")).toBeVisible(),await o(n.querySelector(".fs-virtual-grid__scrollbar")).not.toBeVisible()}},_={render:x(qe),parameters:{controls:{disable:!0},docs:{source:{code:Re}}},play:async({canvas:e,canvasElement:n,userEvent:l})=>{const t=n.querySelector(".fs-virtual-grid"),a=()=>[...t.querySelectorAll(".fs-virtual-grid__row")];await l.click(e.getByRole("button",{name:"Edit"})),await c(()=>o(R(t,a())).toBe(!0)),await l.click(e.getByRole("button",{name:"Remove"})),await c(()=>o(R(t,a())).toBe(!0))}},A={render:x(Pe),parameters:{controls:{disable:!0},docs:{source:{code:We}}}},E={render:x(Xe),parameters:{controls:{disable:!0},docs:{source:{code:et}}},play:async({canvasElement:e})=>{await ye(e,()=>({top:0,bottom:window.innerHeight}),n=>window.scrollBy(0,n),()=>window.scrollTo(0,document.documentElement.scrollHeight))}},V={render:x(ot),parameters:{controls:{disable:!0},docs:{source:{code:rt}}},play:async({canvasElement:e})=>{const n=e.querySelector(".fs-fade-out");await ye(e,()=>n.getBoundingClientRect(),l=>{n.scrollTop+=l},()=>{n.scrollTop=n.scrollHeight})}},G={render:x(je),parameters:{controls:{disable:!0},docs:{source:{code:ze}}},play:async({canvas:e,canvasElement:n,userEvent:l})=>{const t=n.querySelector(".fs-virtual-grid .fs-fade-out");await o(e.queryByText("Item 500")).toBeNull(),await l.click(e.getByRole("button",{name:"Show item 500"})),await c(()=>o(we(e.getByText("Item 500"),t)).toBe(!0));const a=n.querySelector(".fs-virtual-grid__header");await o(e.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(a.getBoundingClientRect().bottom-1)}},L={render:x(Ue),parameters:{controls:{disable:!0},docs:{source:{code:Ye}}},play:async({canvas:e,canvasElement:n,userEvent:l})=>{await o(e.queryByText("Item 500")).toBeNull(),await l.click(e.getByRole("button",{name:"Show item 500"}));const t=n.querySelector(".fs-virtual-grid");await c(()=>o(we(e.getByText("Item 500"),t)).toBe(!0));const a=n.querySelector(".fs-virtual-grid__header");await o(Math.abs(a.getBoundingClientRect().top)).toBeLessThanOrEqual(1),await o(e.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(a.getBoundingClientRect().bottom-1),await o(t.querySelector(":scope > .fs-fade-out").scrollTop).toBe(0)}},un=["Default","Fill","InPage","InEntityView","InFadeOut","WideColumns","WideColumnsInFadeOut","ScrollToIndex","ScrollToIndexInPage"];var N,D,j;I.parameters={...I.parameters,docs:{...(N=I.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(j=(D=I.parameters)==null?void 0:D.docs)==null?void 0:j.source}}};var z,Z,K;F.parameters={...F.parameters,docs:{...(z=F.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: renderExample(VirtualGridFill),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridFillSource } } }
}`,...(K=(Z=F.parameters)==null?void 0:Z.docs)==null?void 0:K.source}}};var U,Y,J;$.parameters={...$.parameters,docs:{...(U=$.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: renderExample(VirtualGridInPage),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInPageSource } } },
  // Les colonnes tiennent dans la largeur : pas de barre de défilement horizontal.
  play: async ({ canvas, canvasElement }) => {
    await expect(await canvas.findByText("Item 1")).toBeVisible();
    await expect(canvasElement.querySelector(".fs-virtual-grid__scrollbar")).not.toBeVisible();
  }
}`,...(J=(Y=$.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};var Q,X,ee;_.parameters={..._.parameters,docs:{...(Q=_.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
  }
}`,...(ee=(X=_.parameters)==null?void 0:X.docs)==null?void 0:ee.source}}};var te,ne,oe;A.parameters={...A.parameters,docs:{...(te=A.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: renderExample(VirtualGridInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInFadeOutSource } } }
}`,...(oe=(ne=A.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var re,le,ae;E.parameters={...E.parameters,docs:{...(re=E.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(ae=(le=E.parameters)==null?void 0:le.docs)==null?void 0:ae.source}}};var ie,se,ue;V.parameters={...V.parameters,docs:{...(ie=V.parameters)==null?void 0:ie.docs,source:{originalSource:`{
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
}`,...(ue=(se=V.parameters)==null?void 0:se.docs)==null?void 0:ue.source}}};var ce,de,me;G.parameters={...G.parameters,docs:{...(ce=G.parameters)==null?void 0:ce.docs,source:{originalSource:`{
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
}`,...(me=(de=G.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var pe,he,ge;L.parameters={...L.parameters,docs:{...(pe=L.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(ge=(he=L.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};export{I as Default,F as Fill,_ as InEntityView,A as InFadeOut,$ as InPage,G as ScrollToIndex,L as ScrollToIndexInPage,E as WideColumns,V as WideColumnsInFadeOut,un as __namedExportsOrder,sn as default};
