import{ag as d,bf as r,ah as G,ao as p,ai as a,ak as S,am as b,F as f,aw as C,B as F}from"./iframe-CpDIKE2Z.js";import{a as I,b as U}from"./properties-BMq2UD_t.js";import{F as _}from"./FSTile-B-vvMVH-.js";import{F as T}from"./FSSimpleTileUI-DVRCa69d.js";import{F as n}from"./FSGroupingTileUI-CS7gqV4L.js";import{F as R}from"./FSLoadTile-B0hrYCgk.js";import{_ as V}from"./FSRow-D5S1YHua.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Ds5lcq4K.js";import"./FSRouterLink-Dks8Xst3.js";import"./useColors-XCLOboem.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./VProgressCircular-C-2cwn3Q.js";import"./color-BSsA12K0.js";import"./intersectionObserver-CXRPiDim.js";import"./size-Ch-ygs-7.js";import"./FSCheckbox-EH6KnLE1.js";import"./FSIcon-Cv5b5_mw.js";import"./VIcon-CmS8jMLd.js";import"./FSSpan-BxheYAw6.js";import"./useSlots-DX8zQT0g.js";import"./FSCol-DM-J39u1.js";import"./useRules-Br0PdBxG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./density-mEOx1O6m.js";import"./index-wFYRIKRa.js";import"./VLabel-BwzR5_FK.js";import"./VInput-DIv0MFvC.js";import"./index-DKawZ-AP.js";import"./transition-BWXIfkkm.js";import"./FSIconCard-BMszmdLv.js";import"./FSImage-C1_XnftG.js";import"./FSImageUI-C90yUoFo.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./VImg-B9p2f7Ku.js";import"./rounded-Bk_lWwAF.js";import"./index-D8nFqSiv.js";import"./useImages-D551mR1G.js";import"./composableFactory-C6CCQpHC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cvd0PZst.js";import"./FSEntityCountBadge-BBqOeRVz.js";import"./FSColor-DWGb1vvL.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
