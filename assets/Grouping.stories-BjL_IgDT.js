import{ag as d,bf as r,ah as G,ao as p,ai as a,ak as S,am as b,F as f,aw as C,B as F}from"./iframe-DoguCnDT.js";import{a as I,b as U}from"./properties-Bh9z9y1n.js";import{F as _}from"./FSTile-Cvx5bCMg.js";import{F as T}from"./FSSimpleTileUI-BEaVSvgO.js";import{F as n}from"./FSGroupingTileUI-D4XL_HkL.js";import{F as R}from"./FSLoadTile-Bd9GEdzC.js";import{_ as V}from"./FSRow-Co8OG1sE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-rCJyisEe.js";import"./FSRouterLink-T9G6uijv.js";import"./useColors-Nn-Ebeul.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./VProgressCircular-DCqkCBcB.js";import"./color-lOOmyu8T.js";import"./intersectionObserver-Cakl-7bM.js";import"./size-DSbP_aIf.js";import"./FSCheckbox-CWcqkxt7.js";import"./FSIcon-nyFs8vn8.js";import"./VIcon-CPT8_Anq.js";import"./FSSpan-BeejNnHE.js";import"./useSlots-ByY0l9lo.js";import"./FSCol-DuOouvE0.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./density-N5OpSi91.js";import"./index-D-C7L1PN.js";import"./VLabel-C71MA_Rx.js";import"./VInput-BGMwlsgs.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./FSIconCard--Od1gIGb.js";import"./FSImage-B01iZr0-.js";import"./FSImageUI-nJRVuI66.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./VImg-CPW-KmJl.js";import"./rounded-C3YCgItP.js";import"./index-Bhxp-mXz.js";import"./useImages-1MzoP-n7.js";import"./composableFactory-BIDma-qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D1ECYwRG.js";import"./FSEntityCountBadge-bnysOX0O.js";import"./FSColor-DBFqyHSX.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
