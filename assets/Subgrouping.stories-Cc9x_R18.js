import{ag as d,ab as n,ah as S,ao as a,ai as p,ak as b,am as U,F as I,aw as C,A as f}from"./iframe-NOOuIVJP.js";import{a as G,b as O}from"./properties-Bh9z9y1n.js";import{F}from"./FSTile-45hhgRqR.js";import{F as v}from"./FSSimpleTileUI-DzVKBCEo.js";import{F as r}from"./FSSubgroupingTileUI-B_sDE-yA.js";import{F as B}from"./FSLoadTile-CTUbLXil.js";import{_ as R}from"./FSRow-CSBPuudd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-GHn5GFDo.js";import"./FSRouterLink-DTf7F-eB.js";import"./useColors-C6HoPENk.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./VProgressCircular-DqV_n_Pr.js";import"./color-DOKUdgvp.js";import"./intersectionObserver-B0YJ_XsX.js";import"./size-Ct91e7g0.js";import"./FSCheckbox-CYgt_ITW.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./FSSpan-D97HOzGb.js";import"./useSlots-CU67mdLL.js";import"./FSCol-DTvp4F8g.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./density-Df1sjp5q.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./index-BS_pflUw.js";import"./transition-CbLADWSe.js";import"./FSIconCard-DE53om4w.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./VImg-cYISC_l7.js";import"./rounded-qLpUP04I.js";import"./index-Cf2gz_yp.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./FSEntityCountBadge-BnsBpTor.js";import"./FSColor-Bmq-WNIz.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
