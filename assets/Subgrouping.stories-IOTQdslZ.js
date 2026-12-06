import{ag as d,ab as n,ah as S,ao as a,ai as p,ak as b,am as U,F as I,aw as C,B as f}from"./iframe-DoguCnDT.js";import{a as G,b as O}from"./properties-Bh9z9y1n.js";import{F}from"./FSTile-Cvx5bCMg.js";import{F as v}from"./FSSimpleTileUI-BEaVSvgO.js";import{F as r}from"./FSSubgroupingTileUI-DUsBNo3-.js";import{F as B}from"./FSLoadTile-Bd9GEdzC.js";import{_ as R}from"./FSRow-Co8OG1sE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-rCJyisEe.js";import"./FSRouterLink-T9G6uijv.js";import"./useColors-Nn-Ebeul.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./VProgressCircular-DCqkCBcB.js";import"./color-lOOmyu8T.js";import"./intersectionObserver-Cakl-7bM.js";import"./size-DSbP_aIf.js";import"./FSCheckbox-CWcqkxt7.js";import"./FSIcon-nyFs8vn8.js";import"./VIcon-CPT8_Anq.js";import"./FSSpan-BeejNnHE.js";import"./useSlots-ByY0l9lo.js";import"./FSCol-DuOouvE0.js";import"./useRules-Cke-WDiv.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./density-N5OpSi91.js";import"./index-D-C7L1PN.js";import"./VLabel-C71MA_Rx.js";import"./VInput-BGMwlsgs.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./FSIconCard--Od1gIGb.js";import"./FSImage-B01iZr0-.js";import"./FSImageUI-nJRVuI66.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./VImg-CPW-KmJl.js";import"./rounded-C3YCgItP.js";import"./index-Bhxp-mXz.js";import"./useImages-1MzoP-n7.js";import"./composableFactory-BIDma-qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D1ECYwRG.js";import"./FSEntityCountBadge-bnysOX0O.js";import"./FSColor-DBFqyHSX.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
