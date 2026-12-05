import{aa as d,a9 as n,af as S,am as a,ag as p,ai as b,ak as U,F as I,au as C,A as f}from"./iframe-BEjr9Jrn.js";import{a as G,b as O}from"./properties-Qw-O9fbT.js";import{F}from"./FSTile-CVgqEW_4.js";import{F as v}from"./FSSimpleTileUI-DNlg6rDd.js";import{F as r}from"./FSSubgroupingTileUI-BQiWYJBU.js";import{F as B}from"./FSLoadTile-BKPe4KS7.js";import{_ as R}from"./FSRow-CidnvX9G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BqR5Ikmn.js";import"./FSRouterLink-BHz7LGRE.js";import"./useColors-DF2cp--9.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./VProgressCircular-CjyVkpo2.js";import"./color-DkzM4BZK.js";import"./intersectionObserver-ChXYUXMg.js";import"./size-BgQefr7L.js";import"./FSCheckbox-1S03vbaH.js";import"./FSIcon-CsSYTmlT.js";import"./VIcon-C5DkFJ4b.js";import"./FSSpan-bth_NFrE.js";import"./useSlots-CjlgMs9k.js";import"./FSCol-MXFGcN6y.js";import"./useRules-ChP5bpfu.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./density-B6Tx7dh6.js";import"./index-CUDh5PNa.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./index-DjJH9mRB.js";import"./transition-D5tC_p1s.js";import"./FSIconCard-DEFzVYNo.js";import"./FSImage-BwBpNEE0.js";import"./FSImageUI-CDE9tAFa.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./VImg-5iBLpJQd.js";import"./rounded-kbkWuFJ2.js";import"./index-IKzGsZbb.js";import"./useImages-DbH4yEpM.js";import"./composableFactory-C0v9t0oI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ut9LZDA3.js";import"./FSEntityCountBadge-DpWN-7ie.js";import"./FSColor-BnWwaaaf.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
