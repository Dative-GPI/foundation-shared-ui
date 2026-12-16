import{af as d,bh as r,ak as G,ar as p,al as a,an as S,ap as b,F as f,az as C,B as F}from"./iframe-DroBzPkr.js";import{a as I,b as U}from"./properties-BMq2UD_t.js";import{F as _}from"./FSTile-Cfe71WLh.js";import{F as T}from"./FSSimpleTileUI-9lQdzibl.js";import{F as n}from"./FSGroupingTileUI-1-MgyZnU.js";import{F as R}from"./FSLoadTile-qapVDddR.js";import{_ as V}from"./FSRow-BGc1z4Ma.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CQrRD5Y9.js";import"./FSRouterLink-BxnzvJHV.js";import"./useColors-C-alLrGn.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./VProgressCircular-BJkWZ1-h.js";import"./color-Do4nOKER.js";import"./intersectionObserver-Db-64NSk.js";import"./size-CkgZIkpb.js";import"./FSCheckbox-CM3LNM8q.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./FSCol-Dz7iMIFH.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./density-BKysrYra.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./FSIconCard-Bb-Zwvfu.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./VImg-CHM_4w1w.js";import"./rounded-OxW_wOKs.js";import"./index-D_n6BQb4.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./FSEntityCountBadge-Cxfed4at.js";import"./FSColor-i5gABhlH.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function k(i,x,h,v,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const N=G(O,[["render",k]]),P=`<template>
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
