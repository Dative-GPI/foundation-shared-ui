import{aa as d,a9 as n,af as S,am as a,ag as p,ai as b,ak as U,F as I,au as C,A as f}from"./iframe-De564Lvy.js";import{a as G,b as O}from"./properties-Qw-O9fbT.js";import{F}from"./FSTile-CbY0Bf07.js";import{F as v}from"./FSSimpleTileUI-DNvhKcqg.js";import{F as r}from"./FSSubgroupingTileUI-DZ0gbYXW.js";import{F as B}from"./FSLoadTile-CecFYIrr.js";import{_ as R}from"./FSRow-Bc1yQcyV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSCheckbox-CMJTx6IY.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./FSCol-DWYCFRJ_.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./density-Bl9AYoQi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./FSIconCard-CopZY7Mc.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./VImg-CaNpXLnj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./FSEntityCountBadge-s1MfyhiH.js";import"./FSColor-CG6peuZH.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
