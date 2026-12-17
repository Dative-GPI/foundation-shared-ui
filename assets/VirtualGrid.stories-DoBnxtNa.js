import{ag as w,al as v,as as x,am as g,ao as r,b as s,at as m,au as p,r as O,ar as W,B as Se,s as be}from"./iframe-CHdT1Dsh.js";import{b as Be}from"./properties-BMq2UD_t.js";import{r as R,i as xe}from"./visibility-DMl8L1vU.js";import{_ as f}from"./FSVirtualGrid-96QHHXl3.js";import{F as B}from"./FSCol-TykoByYv.js";import{C}from"./useColors-DcO9tLdB.js";import{_ as b}from"./FSCard-DR1Ecsgv.js";import{_ as h}from"./FSText-jkujOz3O.js";import{_ as Ce,a as Te}from"./FSButtonRemove-DDdOV-GD.js";import{_ as Ie}from"./FSEntityView-C3XprNXV.js";import{_ as ge}from"./FSFadeOut-CmTR45D5.js";import{_ as we}from"./FSButton-DE2717xg.js";import"./preload-helper-Dp1pzeXC.js";import"./cssVars-Dj2gSiKl.js";import"./index-BM0sLJm7.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSRow-C4Mzg3R8.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSBaseView-DG_9vVw7.js";import"./FSBreadcrumbs-CIywXjKD.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-DOgtGiXg.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./router-BJ_66DnL.js";import"./density-nJawhpsL.js";import"./rounded-CgkkBhiK.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VImg-yNZvnhdu.js";import"./transition-DigiY9AW.js";import"./index-BK0plS3N.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSIconCard-Bczqj_ge.js";import"./attrs-MHE5gvkP.js";const Fe=w({name:"VirtualGridFill",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Type",value:"type",index:2,hidden:!1,width:150},{text:"Connectivity",value:"connectivity",index:3,hidden:!1,width:150},{text:"Status",value:"status",index:4,hidden:!1,width:150},{text:"Alerts",value:"alerts",index:5,hidden:!1,width:150}],n=Array.from({length:500},(o,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function $e(e,n,o,t,a,l){return x(),g(B,{height:"600",gap:"16px"},{default:r(()=>[s(b,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),s(f,{items:e.items,columns:e.columns,rowHeight:40,gap:10,height:"fill",style:{"min-height":"0px"}},{"cell.label":r(({item:d})=>[s(h,null,{default:r(()=>[m(p(d.label),1)]),_:2},1024)]),_:1},8,["items","columns"])]),_:1})}const _e=v(Fe,[["render",$e]]),Ae=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
      { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
      { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
      { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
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
`,Ee=w({name:"VirtualGridInPage",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Type",value:"type",index:2,hidden:!1,width:150},{text:"Connectivity",value:"connectivity",index:3,hidden:!1,width:150},{text:"Status",value:"status",index:4,hidden:!1,width:150},{text:"Alerts",value:"alerts",index:5,hidden:!1,width:150}],n=Array.from({length:500},(o,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function Ve(e,n,o,t,a,l){return x(),g(B,{gap:"16px"},{default:r(()=>[s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.above-the-list","Above the list")),1)]),_:1})]),_:1},8,["color"]),s(f,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":r(({item:d})=>[s(h,null,{default:r(()=>[m(p(d.label),1)]),_:2},1024)]),_:1},8,["items","columns"]),s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Ge=v(Ee,[["render",Ve]]),Le=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
      { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
      { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
      { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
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
`,Oe=w({name:"VirtualGridInEntityView",setup(){const e=O(!0),n=O(!0),o=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Type",value:"type",index:2,hidden:!1,width:150},{text:"Connectivity",value:"connectivity",index:3,hidden:!1,width:150},{text:"Status",value:"status",index:4,hidden:!1,width:150},{text:"Alerts",value:"alerts",index:5,hidden:!1,width:150}],t=Array.from({length:500},(a,l)=>({id:l.toString(),label:`Item ${l+1}`,code:`item-${l+1}`,type:l%2===0?"Type A":"Type B",connectivity:l%2===0?"Online":"Offline",status:l%2===0?"Active":"Inactive",alerts:l%3===0?"Alert":""}));return{ColorEnum:C,items:t,columns:o,showFirstBlock:e,showSecondBlock:n}}});function ke(e,n,o,t,a,l){return x(),g(Ie,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),subtitle:"93000000000000128751"},{toolbar:r(()=>[s(Ce,{onClick:n[0]||(n[0]=d=>e.showFirstBlock=!e.showFirstBlock)}),s(Te,{onClick:n[1]||(n[1]=d=>e.showSecondBlock=!e.showSecondBlock)})]),default:r(()=>[s(B,{gap:"32px"},{default:r(()=>[e.showFirstBlock?(x(),g(b,{key:0,height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.first-block","First block (Edit hides it)")),1)]),_:1})]),_:1},8,["color"])):W("",!0),e.showSecondBlock?(x(),g(b,{key:1,height:"200",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.second-block","Second block (Remove hides it)")),1)]),_:1})]),_:1},8,["color"])):W("",!0),s(f,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":r(({item:d})=>[s(h,null,{default:r(()=>[m(p(d.label),1)]),_:2},1024)]),_:1},8,["items","columns"]),s(b,{height:"600",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.below-the-list","Below the list")),1)]),_:1})]),_:1},8,["color"])]),_:1})]),_:1},8,["title"])}const qe=v(Oe,[["render",ke]]),Re=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
      { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
      { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
      { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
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
`,He=w({name:"VirtualGridInFadeOut",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Type",value:"type",index:2,hidden:!1,width:150},{text:"Connectivity",value:"connectivity",index:3,hidden:!1,width:150},{text:"Status",value:"status",index:4,hidden:!1,width:150},{text:"Alerts",value:"alerts",index:5,hidden:!1,width:150}],n=Array.from({length:1e3},(o,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function Me(e,n,o,t,a,l){return x(),g(ge,{height:"500"},{default:r(()=>[s(f,{items:e.items,columns:e.columns,rowHeight:40,gap:10},{"cell.label":r(({item:d})=>[s(h,{font:"text-button"},{default:r(()=>[m(p(d.label),1)]),_:2},1024)]),_:1},8,["items","columns"])]),_:1})}const Pe=v(He,[["render",Me]]),We=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Type", value: "type", index: 2, hidden: false, width: 150 },
      { text: "Connectivity", value: "connectivity", index: 3, hidden: false, width: 150 },
      { text: "Status", value: "status", index: 4, hidden: false, width: 150 },
      { text: "Alerts", value: "alerts", index: 5, hidden: false, width: 150 }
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
`,Ne=w({name:"VirtualGridScrollToIndex",setup(){const e=O(null),n=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Status",value:"status",index:2,hidden:!1,width:150}],o=Array.from({length:1e3},(a,l)=>({id:l.toString(),label:`Item ${l+1}`,code:`item-${l+1}`,status:l%2===0?"Active":"Inactive"}));return{list:e,items:o,columns:n,showItem:()=>{var a;return(a=e.value)==null?void 0:a.scrollToIndex(499)}}}});function De(e,n,o,t,a,l){return x(),g(B,{gap:"16px"},{default:r(()=>[s(we,{label:e.$tr("ui.examples.show-item","Show item {0}","500"),onClick:e.showItem},null,8,["label","onClick"]),s(f,{ref:"list",items:e.items,columns:e.columns,rowHeight:40,gap:10,height:"400"},null,8,["items","columns"])]),_:1})}const je=v(Ne,[["render",De]]),ze=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Status", value: "status", index: 2, hidden: false, width: 150 }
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
`,Ze=w({name:"VirtualGridScrollToIndexInPage",setup(){const e=O(null),n=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Status",value:"status",index:2,hidden:!1,width:150}],o=Array.from({length:1e3},(a,l)=>({id:l.toString(),label:`Item ${l+1}`,code:`item-${l+1}`,status:l%2===0?"Active":"Inactive"}));return{list:e,items:o,columns:n,showItem:()=>{var a;return(a=e.value)==null?void 0:a.scrollToIndex(499)}}}});function Ke(e,n,o,t,a,l){return x(),g(B,{gap:"16px"},{default:r(()=>[s(we,{label:e.$tr("ui.examples.show-item","Show item {0}","500"),onClick:e.showItem},null,8,["label","onClick"]),s(f,{ref:"list",items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])]),_:1})}const Ue=v(Ze,[["render",Ke]]),Ye=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 200, grow: true },
      { text: "Code", value: "code", index: 1, hidden: false, width: 150, grow: true },
      { text: "Status", value: "status", index: 2, hidden: false, width: 150 }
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
`,Je=w({name:"VirtualGridWideColumns",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1,width:250},{text:"Code",value:"code",index:1,hidden:!1,width:250},{text:"Type",value:"type",index:2,hidden:!1,width:250},{text:"Model",value:"model",index:3,hidden:!1,width:250},{text:"Manufacturer",value:"manufacturer",index:4,hidden:!1,width:250},{text:"Group",value:"group",index:5,hidden:!1,width:250},{text:"Location",value:"location",index:6,hidden:!1,width:250},{text:"Connectivity",value:"connectivity",index:7,hidden:!1,width:250},{text:"Status",value:"status",index:8,hidden:!1,width:250},{text:"Alerts",value:"alerts",index:9,hidden:!1,width:250}];return{items:Array.from({length:200},(o,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",model:`Model ${t%4+1}`,manufacturer:t%2===0?"Manufacturer A":"Manufacturer B",group:`Group ${t%5+1}`,location:`Location ${t%7+1}`,connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""})),columns:e}}});function Qe(e,n,o,t,a,l){return x(),g(f,{items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])}const Xe=v(Je,[["render",Qe]]),et=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 250 },
      { text: "Code", value: "code", index: 1, hidden: false, width: 250 },
      { text: "Type", value: "type", index: 2, hidden: false, width: 250 },
      { text: "Model", value: "model", index: 3, hidden: false, width: 250 },
      { text: "Manufacturer", value: "manufacturer", index: 4, hidden: false, width: 250 },
      { text: "Group", value: "group", index: 5, hidden: false, width: 250 },
      { text: "Location", value: "location", index: 6, hidden: false, width: 250 },
      { text: "Connectivity", value: "connectivity", index: 7, hidden: false, width: 250 },
      { text: "Status", value: "status", index: 8, hidden: false, width: 250 },
      { text: "Alerts", value: "alerts", index: 9, hidden: false, width: 250 }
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
`,tt=w({name:"VirtualGridWideColumnsInFadeOut",setup(){const e=[{text:"Label",value:"label",index:0,hidden:!1,width:250},{text:"Code",value:"code",index:1,hidden:!1,width:250},{text:"Type",value:"type",index:2,hidden:!1,width:250},{text:"Model",value:"model",index:3,hidden:!1,width:250},{text:"Manufacturer",value:"manufacturer",index:4,hidden:!1,width:250},{text:"Group",value:"group",index:5,hidden:!1,width:250},{text:"Location",value:"location",index:6,hidden:!1,width:250},{text:"Connectivity",value:"connectivity",index:7,hidden:!1,width:250},{text:"Status",value:"status",index:8,hidden:!1,width:250},{text:"Alerts",value:"alerts",index:9,hidden:!1,width:250}],n=Array.from({length:200},(o,t)=>({id:t.toString(),label:`Item ${t+1}`,code:`item-${t+1}`,type:t%2===0?"Type A":"Type B",model:`Model ${t%4+1}`,manufacturer:t%2===0?"Manufacturer A":"Manufacturer B",group:`Group ${t%5+1}`,location:`Location ${t%7+1}`,connectivity:t%2===0?"Online":"Offline",status:t%2===0?"Active":"Inactive",alerts:t%3===0?"Alert":""}));return{ColorEnum:C,items:n,columns:e}}});function nt(e,n,o,t,a,l){return x(),g(B,{gap:"16px"},{default:r(()=>[s(b,{height:"100",width:"100%",variant:"full",color:e.ColorEnum.Light},{default:r(()=>[s(h,null,{default:r(()=>[m(p(e.$tr("ui.examples.above-the-scroll","Above the scrolling area")),1)]),_:1})]),_:1},8,["color"]),s(ge,{height:"500"},{default:r(()=>[s(f,{items:e.items,columns:e.columns,rowHeight:40,gap:10},null,8,["items","columns"])]),_:1})]),_:1})}const it=v(tt,[["render",nt]]),lt=`<template>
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
      { text: "Label", value: "label", index: 0, hidden: false, width: 250 },
      { text: "Code", value: "code", index: 1, hidden: false, width: 250 },
      { text: "Type", value: "type", index: 2, hidden: false, width: 250 },
      { text: "Model", value: "model", index: 3, hidden: false, width: 250 },
      { text: "Manufacturer", value: "manufacturer", index: 4, hidden: false, width: 250 },
      { text: "Group", value: "group", index: 5, hidden: false, width: 250 },
      { text: "Location", value: "location", index: 6, hidden: false, width: 250 },
      { text: "Connectivity", value: "connectivity", index: 7, hidden: false, width: 250 },
      { text: "Status", value: "status", index: 8, hidden: false, width: 250 },
      { text: "Alerts", value: "alerts", index: 9, hidden: false, width: 250 }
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
`;be();const{expect:i,waitFor:u,within:ot}=__STORYBOOK_MODULE_TEST__,at=[{text:"Label",value:"label",index:0,hidden:!1,width:200,grow:!0},{text:"Code",value:"code",index:1,hidden:!1,width:150,grow:!0},{text:"Type",value:"type",index:2,hidden:!1,width:150},{text:"Connectivity",value:"connectivity",index:3,hidden:!1,width:150},{text:"Status",value:"status",index:4,hidden:!1,width:150},{text:"Alerts",value:"alerts",index:5,hidden:!1,width:150}],rt=Array.from({length:1e3},(e,n)=>({id:n.toString(),label:`Item ${n+1}`,code:`item-${n+1}`,type:n%2===0?"Type A":"Type B",connectivity:n%2===0?"Online":"Offline",status:n%2===0?"Active":"Inactive",alerts:n%3===0?"Alert":""})),y=e=>()=>w({inheritAttrs:!1,render:()=>Se(e)}),ve=async(e,n,o,t)=>{const a=e.querySelector(".fs-virtual-grid"),l=a.querySelector(":scope > .fs-fade-out"),d=a.querySelector(".fs-virtual-grid__header"),c=a.querySelector(".fs-virtual-grid__scrollbar"),ye=50,S=(T,q)=>Math.abs(T-q),k=()=>[...a.querySelectorAll(".fs-virtual-grid__row")],H=()=>k().filter(T=>{var M,P;const q=Number((P=(M=T.textContent)==null?void 0:M.match(/Item (\d+)/))==null?void 0:P[1]);return S(T.getBoundingClientRect().top,a.getBoundingClientRect().top+q*ye)>1});await u(()=>i(c).toBeVisible()),await i(S(c.getBoundingClientRect().bottom,n().bottom)).toBeLessThanOrEqual(1),await i(c.scrollWidth).toBeGreaterThan(c.clientWidth),await i(l.offsetHeight).toBe(l.clientHeight),o(600),await i(S(d.getBoundingClientRect().top,n().top)).toBeLessThanOrEqual(1),await i(S(c.getBoundingClientRect().bottom,n().bottom)).toBeLessThanOrEqual(1),await u(()=>i(H()).toEqual([])),await i(R(l,k())).toBe(!0),c.scrollLeft=300,await u(()=>i(l.scrollLeft).toBe(300)),await i(S(d.children[0].getBoundingClientRect().left,k()[0].children[0].getBoundingClientRect().left)).toBeLessThanOrEqual(1),await i(d.children[0].getBoundingClientRect().left).toBeLessThan(l.getBoundingClientRect().left-200),l.scrollLeft=100,await u(()=>i(c.scrollLeft).toBe(100)),l.scrollBy({left:600,behavior:"smooth"}),await u(()=>i(l.scrollLeft).toBe(700)),await u(()=>i(c.scrollLeft).toBe(700)),c.scrollBy({left:-600,behavior:"smooth"}),await u(()=>i(c.scrollLeft).toBe(100)),await u(()=>i(l.scrollLeft).toBe(100)),t(),await u(()=>i(ot(a).getByText("Item 200").getBoundingClientRect().bottom).toBeLessThanOrEqual(c.getBoundingClientRect().top+1)),await i(S(d.getBoundingClientRect().top,n().top)).toBeLessThanOrEqual(1),await i(S(c.getBoundingClientRect().bottom,a.getBoundingClientRect().bottom)).toBeLessThanOrEqual(1),await i(H()).toEqual([])},dn={title:"Shared/Components/Virtuals/VirtualGrid",component:f,tags:["autodocs"],argTypes:{...Be([B],f)},args:{items:rt,columns:at,rowHeight:40,gap:10,height:400}},I={play:async({canvas:e,canvasElement:n})=>{await i(await e.findByText("Item 1")).toBeVisible(),await i(e.queryByText("Item 1000")).toBeNull();const o=n.querySelector(".fs-virtual-grid .fs-fade-out");o.scrollTop=o.scrollHeight,await u(()=>i(e.getByText("Item 1000")).toBeVisible()),await i(e.queryByText("Item 1")).toBeNull()},render:e=>({props:Object.keys(e),components:{FSVirtualGrid:f},setup(){return{args:e}},template:'<FSVirtualGrid v-bind="args" />'})},F={render:y(_e),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}}},$={render:y(Ge),parameters:{controls:{disable:!0},docs:{source:{code:Le}}},play:async({canvas:e,canvasElement:n})=>{await i(await e.findByText("Item 1")).toBeVisible(),await i(n.querySelector(".fs-virtual-grid__scrollbar")).not.toBeVisible()}},_={render:y(qe),parameters:{controls:{disable:!0},docs:{source:{code:Re}}},play:async({canvas:e,canvasElement:n,userEvent:o})=>{const t=n.querySelector(".fs-virtual-grid"),a=()=>[...t.querySelectorAll(".fs-virtual-grid__row")];await o.click(e.getByRole("button",{name:"Edit"})),await u(()=>i(R(t,a())).toBe(!0)),await o.click(e.getByRole("button",{name:"Remove"})),await u(()=>i(R(t,a())).toBe(!0))}},A={render:y(Pe),parameters:{controls:{disable:!0},docs:{source:{code:We}}}},E={render:y(Xe),parameters:{controls:{disable:!0},docs:{source:{code:et}}},play:async({canvasElement:e})=>{await ve(e,()=>({top:0,bottom:window.innerHeight}),n=>window.scrollBy(0,n),()=>window.scrollTo(0,document.documentElement.scrollHeight))}},V={render:y(it),parameters:{controls:{disable:!0},docs:{source:{code:lt}}},play:async({canvasElement:e})=>{const n=e.querySelector(".fs-fade-out");await ve(e,()=>n.getBoundingClientRect(),o=>{n.scrollTop+=o},()=>{n.scrollTop=n.scrollHeight})}},G={render:y(je),parameters:{controls:{disable:!0},docs:{source:{code:ze}}},play:async({canvas:e,canvasElement:n,userEvent:o})=>{const t=n.querySelector(".fs-virtual-grid .fs-fade-out");await i(e.queryByText("Item 500")).toBeNull(),await o.click(e.getByRole("button",{name:"Show item 500"})),await u(()=>i(xe(e.getByText("Item 500"),t)).toBe(!0));const a=n.querySelector(".fs-virtual-grid__header");await i(e.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(a.getBoundingClientRect().bottom-1)}},L={render:y(Ue),parameters:{controls:{disable:!0},docs:{source:{code:Ye}}},play:async({canvas:e,canvasElement:n,userEvent:o})=>{await i(e.queryByText("Item 500")).toBeNull(),await o.click(e.getByRole("button",{name:"Show item 500"}));const t=n.querySelector(".fs-virtual-grid");await u(()=>i(xe(e.getByText("Item 500"),t)).toBe(!0));const a=n.querySelector(".fs-virtual-grid__header");await i(Math.abs(a.getBoundingClientRect().top)).toBeLessThanOrEqual(1),await i(e.getByText("Item 500").getBoundingClientRect().top).toBeGreaterThanOrEqual(a.getBoundingClientRect().bottom-1),await i(t.querySelector(":scope > .fs-fade-out").scrollTop).toBe(0)}},un=["Default","Fill","InPage","InEntityView","InFadeOut","WideColumns","WideColumnsInFadeOut","ScrollToIndex","ScrollToIndexInPage"];var N,D,j;I.parameters={...I.parameters,docs:{...(N=I.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(ee=(X=_.parameters)==null?void 0:X.docs)==null?void 0:ee.source}}};var te,ne,ie;A.parameters={...A.parameters,docs:{...(te=A.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: renderExample(VirtualGridInFadeOut),
  parameters: { controls: { disable: true }, docs: { source: { code: VirtualGridInFadeOutSource } } }
}`,...(ie=(ne=A.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var le,oe,ae;E.parameters={...E.parameters,docs:{...(le=E.parameters)==null?void 0:le.docs,source:{originalSource:`{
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
}`,...(ae=(oe=E.parameters)==null?void 0:oe.docs)==null?void 0:ae.source}}};var re,se,de;V.parameters={...V.parameters,docs:{...(re=V.parameters)==null?void 0:re.docs,source:{originalSource:`{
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
}`,...(de=(se=V.parameters)==null?void 0:se.docs)==null?void 0:de.source}}};var ue,ce,me;G.parameters={...G.parameters,docs:{...(ue=G.parameters)==null?void 0:ue.docs,source:{originalSource:`{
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
}`,...(me=(ce=G.parameters)==null?void 0:ce.docs)==null?void 0:me.source}}};var pe,he,fe;L.parameters={...L.parameters,docs:{...(pe=L.parameters)==null?void 0:pe.docs,source:{originalSource:`{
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
}`,...(fe=(he=L.parameters)==null?void 0:he.docs)==null?void 0:fe.source}}};export{I as Default,F as Fill,_ as InEntityView,A as InFadeOut,$ as InPage,G as ScrollToIndex,L as ScrollToIndexInPage,E as WideColumns,V as WideColumnsInFadeOut,un as __namedExportsOrder,dn as default};
