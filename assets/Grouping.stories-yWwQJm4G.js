import{ag as d,bf as r,ah as G,ao as p,ai as a,ak as S,am as b,F as f,aw as C,B as F}from"./iframe-Bao-OUmR.js";import{a as I,b as U}from"./properties-Bh9z9y1n.js";import{F as _}from"./FSTile-Bs-S6vaV.js";import{F as T}from"./FSSimpleTileUI-BgueAbum.js";import{F as n}from"./FSGroupingTileUI-BDVx-c9h.js";import{F as R}from"./FSLoadTile-NX9loI6P.js";import{_ as V}from"./FSRow-CuOoJEzT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./useColors-Cp5QIfjM.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./VProgressCircular-Chfbgu5C.js";import"./color-DI0vkQ8V.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./FSCheckbox-YC3wt3U4.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./FSSpan-CTB0u2bP.js";import"./useSlots-CUugBx_z.js";import"./FSCol-SbtrZ6o0.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./density-CN0LT2zM.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./VInput-Cw97jCaM.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";import"./FSIconCard-B74yEDuw.js";import"./FSImage-C8sEyzg1.js";import"./FSImageUI-CCv2n8Zi.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./VImg-CQioRkJR.js";import"./rounded-Cd5QwxpS.js";import"./index-BZl4WbYa.js";import"./useImages-BR5LQWTB.js";import"./composableFactory-BWXr1naz.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";import"./FSEntityCountBadge-BxmGcMQq.js";import"./FSColor-BXYY0D4t.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
