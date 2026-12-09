import{ag as d,ab as n,ah as S,ao as a,ai as p,ak as b,am as U,F as I,aw as C,B as f}from"./iframe-CKilQI4c.js";import{a as G,b as O}from"./properties-BMq2UD_t.js";import{F}from"./FSTile-BJi2-CmR.js";import{F as v}from"./FSSimpleTileUI-DRE_RSwe.js";import{F as r}from"./FSSubgroupingTileUI-BzZc5I7e.js";import{F as B}from"./FSLoadTile-B8zMYdMS.js";import{_ as R}from"./FSRow-DCBHNBHG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./VProgressCircular-KSA_5I51.js";import"./color-BRfzNRlU.js";import"./intersectionObserver-BEEqzo2X.js";import"./size-DO0hS7yA.js";import"./FSCheckbox-DYsg6zRO.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./FSCol-CZSh5uzs.js";import"./useRules-D-fbIG61.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./density-D8Fs-fK0.js";import"./index-C9d3CDR-.js";import"./VLabel-v9l0qirZ.js";import"./VInput-DvrF___V.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./FSIconCard-BFUT9PLU.js";import"./FSImage-RVek8DBS.js";import"./FSImageUI-DnGkkkGK.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./VImg-Bt9np9iF.js";import"./rounded-BtzQ90Ch.js";import"./index-gWD5sSY8.js";import"./useImages-CeKglbxY.js";import"./composableFactory-DcW84YF-.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BRw5j_yO.js";import"./FSEntityCountBadge-I6p2rl3Q.js";import"./FSColor-DYPUd49V.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
  <FSRow
    gap="10px"
  >
    <FSSubgroupingTileUI
      v-for="subgrouping in subgroupings"
      :key="subgrouping.id"
      :label="subgrouping.label"
      :code="subgrouping.code"
      :icon="subgrouping.icon"
      :groupingLabel="subgrouping.groupingLabel"
      :groupingIcon="subgrouping.groupingIcon"
      :groupingColor="subgrouping.groupingColor"
      :deviceOrganisationsCount="subgrouping.deviceOrganisationsCount"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { SUBGROUPINGS } from "@/mocks/subgroupings.mock";

export default defineComponent({
  name: "SubgroupingVariations",
  setup() {
    return {
      subgroupings: SUBGROUPINGS
    };
  }
});
<\/script>
`,Po={title:"Shared/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...O([F,v],r),...G(r)}},i={args:{label:n[1].label,code:n[1].code,icon:n[1].icon,groupingLabel:n[1].groupingLabel,groupingIcon:n[1].groupingIcon,groupingColor:n[1].groupingColor,deviceOrganisationsCount:n[1].deviceOrganisationsCount},render:t=>({components:{FSSubgroupingTileUI:r,FSLoadTile:B},setup(){return{args:t}},template:`
    <FSSubgroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `})},e={render:()=>f(T),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},Vo=["Default","Variations"];var s,g,u;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: SUBGROUPINGS[1].label,
    code: SUBGROUPINGS[1].code,
    icon: SUBGROUPINGS[1].icon,
    groupingLabel: SUBGROUPINGS[1].groupingLabel,
    groupingIcon: SUBGROUPINGS[1].groupingIcon,
    groupingColor: SUBGROUPINGS[1].groupingColor,
    deviceOrganisationsCount: SUBGROUPINGS[1].deviceOrganisationsCount,
  },
  render: (args) => ({
    components: { FSSubgroupingTileUI, FSLoadTile },
    setup() {
      return { args };
    },
    template: \`
    <FSSubgroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    \`
  })
}`,...(u=(g=i.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var m,c,l;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => h(SubgroupingVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SubgroupingVariationsSource } } }
}`,...(l=(c=e.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{i as Default,e as Variations,Vo as __namedExportsOrder,Po as default};
