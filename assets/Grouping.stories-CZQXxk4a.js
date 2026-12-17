import{ag as d,bi as r,al as G,as as p,am as a,ao as S,aq as b,F as f,aA as C,B as F}from"./iframe-B4pK-IKK.js";import{a as I,b as U}from"./properties-BMq2UD_t.js";import{F as _}from"./FSTile-BbRakAhB.js";import{F as T}from"./FSSimpleTileUI-CxD_ex43.js";import{F as n}from"./FSGroupingTileUI-BFkB0XXv.js";import{F as R}from"./FSLoadTile-B--fWg7w.js";import{_ as V}from"./FSRow-DNH4slfy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./FSCheckbox-CmqEcEG-.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSCol-BoTXoxNu.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./density-BAC7rnVs.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./VInput-ACMQU6yY.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./FSIconCard-DN7J_ZV-.js";import"./FSImage-Cc9Zp9GQ.js";import"./FSImageUI-DFYXbpAC.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./VImg-DtLkQOZW.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./useImages-hdLVlWpQ.js";import"./composableFactory-D4rEFOey.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSTltWay.js";import"./FSEntityCountBadge-U9DnDLZQ.js";import"./FSColor-CZzDo4nn.js";import"./badge-D9p4Oj7n.js";const O=d({name:"GroupingVariations",setup(){return{groupings:r.slice(0,6)}}});function N(i,x,v,h,w,y){return p(),a(V,{gap:"10px"},{default:S(()=>[(p(!0),b(f,null,C(i.groupings,o=>(p(),a(n,{key:o.id,label:o.label,code:o.code,icon:o.icon,iconColor:o.color,subgroupingCount:o.subgroupingCount},null,8,["label","code","icon","iconColor","subgroupingCount"]))),128))]),_:1})}const P=G(O,[["render",N]]),k=`<template>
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
`,vo={title:"Shared/Components/Tiles/Grouping",component:n,tags:["autodocs"],argTypes:{...U([_,T],n),...I(n)}},e={args:{label:r[0].label,code:r[0].code,icon:r[0].icon,iconColor:r[0].color,subgroupingCount:r[0].subgroupingCount},render:i=>({components:{FSGroupingTileUI:n,FSLoadTile:R},setup(){return{args:i}},template:`
    <FSGroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `})},t={render:()=>F(P),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},ho=["Default","Variations"];var s,m,u;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(g=(l=t.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};export{e as Default,t as Variations,ho as __namedExportsOrder,vo as default};
