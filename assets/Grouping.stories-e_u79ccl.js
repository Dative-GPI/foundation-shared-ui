import{af as d,bh as r,ak as G,ar as p,al as a,an as S,ap as b,F as f,az as C,B as F}from"./iframe-N_eZX91G.js";import{a as I,b as U}from"./properties-BMq2UD_t.js";import{F as _}from"./FSTile-B_3B0vRV.js";import{F as T}from"./FSSimpleTileUI-CEKwBOC3.js";import{F as n}from"./FSGroupingTileUI-BwMjvPap.js";import{F as R}from"./FSLoadTile-o6TAroR3.js";import{_ as V}from"./FSRow-Cr7N7pe6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Ci3-P-3B.js";import"./FSRouterLink-DAiQaDKM.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./VProgressCircular-CFEaSesD.js";import"./color-CcxwSv-O.js";import"./intersectionObserver-BiGmHNAq.js";import"./size-t5A3ubR6.js";import"./FSCheckbox-CiqnKaCk.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./FSCol-Bs5xjseE.js";import"./useRules-D7ZJnK71.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./density-CGzq8DKi.js";import"./index-BxcPz0vl.js";import"./VLabel-6P2145jJ.js";import"./VInput-D5Ac0r-T.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./FSIconCard-BRuymwd_.js";import"./FSImage-C4bveyB1.js";import"./FSImageUI-DwTwK_h7.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./VImg-CaTLa4no.js";import"./rounded-sbOa14q5.js";import"./index-B9wc0nUu.js";import"./useImages-Cn108Sk9.js";import"./composableFactory-BWuivuWL.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTkzEeDX.js";import"./FSEntityCountBadge-DXu4l6fI.js";import"./FSColor-C7aKXFiv.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
