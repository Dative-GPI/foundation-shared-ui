import{ag as d,bf as r,ah as G,ao as p,ai as a,ak as S,am as b,F as f,aw as C,B as F}from"./iframe-BuabV4aR.js";import{a as I,b as U}from"./properties-BMq2UD_t.js";import{F as _}from"./FSTile-vRHlVrvi.js";import{F as T}from"./FSSimpleTileUI-BKx5odvO.js";import{F as n}from"./FSGroupingTileUI-CukBJN3k.js";import{F as R}from"./FSLoadTile-DCBEeiYS.js";import{_ as V}from"./FSRow-YYPS-wX9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./useColors-Bp5teqI9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./VProgressCircular-CEAjdkQu.js";import"./color-B3ryLaME.js";import"./intersectionObserver-BGzEi87u.js";import"./size-CgWW4P6j.js";import"./FSCheckbox-DYrBPLe7.js";import"./FSIcon-L7xyclwD.js";import"./VIcon-CYeE684j.js";import"./FSSpan-P1VVDxmF.js";import"./useSlots-CXGi5-BT.js";import"./FSCol-6ZnQ5Nna.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./density-CJI9eDgw.js";import"./index-CIX_40UB.js";import"./VLabel-DfLRbPfk.js";import"./VInput-ClyGyYdF.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./FSIconCard-BjetUAaT.js";import"./FSImage-C1iyWyP8.js";import"./FSImageUI-DEyxKC_q.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./VImg-DWFuitYq.js";import"./rounded-CqJzQq8w.js";import"./index-LqNL-8N0.js";import"./useImages-B_xN8QwN.js";import"./composableFactory-CfbOSGvi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CqtsMFxQ.js";import"./FSEntityCountBadge-BWmxYjar.js";import"./FSColor-DW080F96.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
  <FSRow
    gap="10px"
  >
    <FSGroupingTileUI
      v-for="grouping in groupings"
      :key="grouping.id"
      :label="grouping.label"
      :code="grouping.code"
      :icon="grouping.icon"
      :iconColor="grouping.color"
      :subgroupingCount="grouping.subgroupingCount"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { GROUPINGS } from "@/mocks/groupings.mock";

export default defineComponent({
  name: "GroupingVariations",
  setup() {
    return {
      groupings: GROUPINGS.slice(0, 6)
    };
  }
});
<\/script>
`,xo={title:"Shared/Components/Tiles/Grouping",component:n,tags:["autodocs"],argTypes:{...U([_,T],n),...I(n)}},e={args:{label:r[0].label,code:r[0].code,icon:r[0].icon,iconColor:r[0].color,subgroupingCount:r[0].subgroupingCount},render:i=>({components:{FSGroupingTileUI:n,FSLoadTile:R},setup(){return{args:i}},template:`
    <FSGroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `})},t={render:()=>F(N),parameters:{controls:{disable:!0},docs:{source:{code:P}}}},ho=["Default","Variations"];var s,m,u;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
    args: {
      label: GROUPINGS[0].label,
      code: GROUPINGS[0].code,
      icon: GROUPINGS[0].icon,
      iconColor: GROUPINGS[0].color,
      subgroupingCount: GROUPINGS[0].subgroupingCount,
    },
    render: (args) => ({
    components: { FSGroupingTileUI, FSLoadTile },
    setup() {
      return { args };
    },
    template: \`
    <FSGroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    \`
  })
}`,...(u=(m=e.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var c,l,g;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(GroupingVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupingVariationsSource } } }
}`,...(g=(l=t.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};export{e as Default,t as Variations,ho as __namedExportsOrder,xo as default};
