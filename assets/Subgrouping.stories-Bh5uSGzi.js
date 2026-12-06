import{ag as d,ab as n,ah as S,ao as a,ai as p,ak as b,am as U,F as I,aw as C,B as f}from"./iframe-BH4-ANPI.js";import{a as G,b as O}from"./properties-Bh9z9y1n.js";import{F}from"./FSTile-B9WV7c2o.js";import{F as v}from"./FSSimpleTileUI-CSxUdLyI.js";import{F as r}from"./FSSubgroupingTileUI-BwVD9q5Q.js";import{F as B}from"./FSLoadTile-vtjzxSGb.js";import{_ as R}from"./FSRow-CYsqV3ei.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./useColors-b9iW5NUu.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./VProgressCircular-C61OlY_a.js";import"./color-CVWm3h_d.js";import"./intersectionObserver-DaRZEz1_.js";import"./size-BHwM4Oob.js";import"./FSCheckbox--LTy2tYt.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./FSSpan-BL9yI-eD.js";import"./useSlots-DXLDqfrS.js";import"./FSCol-DN5hATBE.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./density-ByJsg2Df.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./VInput-CPA_bpAY.js";import"./index-B-Qutnfi.js";import"./transition-DVqul4Lb.js";import"./FSIconCard-C_0Ze-Bb.js";import"./FSImage-Bilcf2am.js";import"./FSImageUI-B_TMEzHp.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./VImg-CLc_QuuD.js";import"./rounded-Bn7wwJ26.js";import"./index-TzuLTxkm.js";import"./useImages-D2UVarp7.js";import"./composableFactory-C-_zaoeK.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzl0hGiK.js";import"./FSEntityCountBadge-DwHJeA5-.js";import"./FSColor-CU2ftEzs.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
