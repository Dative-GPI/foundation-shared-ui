import{ac as d,ab as n,ah as S,ao as a,ai as p,ak as b,am as U,F as I,aw as C,A as f}from"./iframe-gJb_tfno.js";import{a as G,b as O}from"./properties-Qw-O9fbT.js";import{F}from"./FSTile-CMFUa2S1.js";import{F as v}from"./FSSimpleTileUI-DyrFMwvX.js";import{F as r}from"./FSSubgroupingTileUI-DLsplVsA.js";import{F as B}from"./FSLoadTile-B2hy_oJM.js";import{_ as R}from"./FSRow-INmIKFdh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./useColors-Vs2IEe9j.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./VProgressCircular-Cb6PuPBj.js";import"./color-BISg-wJ0.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./FSCheckbox-DIpcimJN.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./FSCol-CRfJNEao.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./density-idTtANSd.js";import"./index-CDlFKbNm.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./FSIconCard-BXTP3DdZ.js";import"./FSImage-CQlDy3z7.js";import"./FSImageUI-B_tgWAxU.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./VImg-C135ON4i.js";import"./rounded-NYfqmRVi.js";import"./index-B3ZgTeAF.js";import"./useImages-z_EXNm9S.js";import"./composableFactory-DEM1qMGh.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BJSo7W7H.js";import"./FSEntityCountBadge-CsqxVLy2.js";import"./FSColor-BxaL22Eg.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
