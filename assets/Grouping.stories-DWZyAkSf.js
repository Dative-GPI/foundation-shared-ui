import{aa as d,bd as r,af as G,am as p,ag as a,ai as S,ak as b,F as f,au as C,A as F}from"./iframe-De564Lvy.js";import{a as I,b as U}from"./properties-Qw-O9fbT.js";import{F as _}from"./FSTile-CbY0Bf07.js";import{F as T}from"./FSSimpleTileUI-DNvhKcqg.js";import{F as n}from"./FSGroupingTileUI-Bq8ChMZB.js";import{F as R}from"./FSLoadTile-CecFYIrr.js";import{_ as V}from"./FSRow-Bc1yQcyV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSCheckbox-CMJTx6IY.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./FSCol-DWYCFRJ_.js";import"./useRules-Djw0cvfd.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./density-Bl9AYoQi.js";import"./index-CvTcGn1x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./FSIconCard-CopZY7Mc.js";import"./FSImage-BRxSeNm2.js";import"./FSImageUI-Dgmh9Lc-.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./VImg-CaNpXLnj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./useImages-et-JNlfO.js";import"./composableFactory-CgvDcGkH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSqErqwQ.js";import"./FSEntityCountBadge-s1MfyhiH.js";import"./FSColor-CG6peuZH.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,v,h,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
    `})},t={render:()=>F(N),parameters:{controls:{disable:!0},docs:{source:{code:P}}}},vo=["Default","Variations"];var s,m,u;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(g=(l=t.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};export{e as Default,t as Variations,vo as __namedExportsOrder,xo as default};
