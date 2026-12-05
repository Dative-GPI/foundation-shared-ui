import{ag as d,bf as r,ah as G,ao as p,ai as a,ak as S,am as b,F as f,aw as C,B as F}from"./iframe-BjKqRKjf.js";import{a as I,b as U}from"./properties-Bh9z9y1n.js";import{F as _}from"./FSTile-DHzC5DWt.js";import{F as T}from"./FSSimpleTileUI-Czgr1chY.js";import{F as n}from"./FSGroupingTileUI-DotAgEqQ.js";import{F as R}from"./FSLoadTile-B5c26Cv-.js";import{_ as V}from"./FSRow-db5Savue.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./useColors-8Q79w0Aq.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./VProgressCircular-BM9FaBBs.js";import"./color-DQV-D7Li.js";import"./intersectionObserver-CnXGshdi.js";import"./size-Dz1OuoDj.js";import"./FSCheckbox-Dpwr0o8F.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./FSSpan-CptWd6s3.js";import"./useSlots-_VsQYTYt.js";import"./FSCol-CCdNWctZ.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./density-DFlYXXFG.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./FSIconCard-C5BEcIte.js";import"./FSImage-B9T_qZBL.js";import"./FSImageUI-DGWvu9yq.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./VImg-C0lXfi3g.js";import"./rounded-ClhruRe4.js";import"./index-Dx9YzAaq.js";import"./useImages-1z37qfA6.js";import"./composableFactory-Ej_dOVWv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CswtcN0c.js";import"./FSEntityCountBadge-C8ys71Jy.js";import"./FSColor-BueGvVi8.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
