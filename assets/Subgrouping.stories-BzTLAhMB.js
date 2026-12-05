import{aa as d,a9 as n,af as S,am as a,ag as p,ai as b,ak as U,F as I,au as C,A as f}from"./iframe-CqaQTXhi.js";import{a as G,b as O}from"./properties-Qw-O9fbT.js";import{F}from"./FSTile-Dw_6_bqO.js";import{F as v}from"./FSSimpleTileUI-4MBIhhMn.js";import{F as r}from"./FSSubgroupingTileUI-nJ-HtLej.js";import{F as B}from"./FSLoadTile-CZKzJ2Bt.js";import{_ as R}from"./FSRow-KyG-G4t4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-DJEuwrFk.js";import"./FSRouterLink-Bcec8x0Q.js";import"./useColors-CW83VpO0.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./VProgressCircular-Bj1JBNa6.js";import"./color-uQlCN3pX.js";import"./intersectionObserver-BbWUxd57.js";import"./size-DyCck3zO.js";import"./FSCheckbox-rhLLa7bD.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./FSSpan-Cigt6HQ5.js";import"./useSlots-j8gPBmhn.js";import"./FSCol-Cwu5D1SH.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./density-HjwagAH_.js";import"./index-CMGC8Mb5.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./index-GbsXjlHU.js";import"./transition-cZksfqAw.js";import"./FSIconCard-I8wtYV9R.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./VImg-Cp6dxyK8.js";import"./rounded-DuTI7A7b.js";import"./index-Cqbt-H4n.js";import"./useImages-BzI7XPWC.js";import"./composableFactory-BlDK59NH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./FSEntityCountBadge-CfuhX2XO.js";import"./FSColor-Da43_VVe.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
