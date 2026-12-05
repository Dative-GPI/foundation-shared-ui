import{aa as d,a9 as n,af as S,am as a,ag as p,ai as b,ak as U,F as I,au as C,A as f}from"./iframe-m08o5kpZ.js";import{a as G,b as O}from"./properties-Qw-O9fbT.js";import{F}from"./FSTile-CVhTtUbx.js";import{F as v}from"./FSSimpleTileUI-BM7xVND6.js";import{F as r}from"./FSSubgroupingTileUI-92fBu0CL.js";import{F as B}from"./FSLoadTile-CZgzNMg1.js";import{_ as R}from"./FSRow-B-YPupWd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./VProgressCircular-Dez56JIs.js";import"./color-0cJ2hAOZ.js";import"./intersectionObserver-DKEwcNCo.js";import"./size-BGGIitHm.js";import"./FSCheckbox-B-WfJmRB.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./FSSpan-DvAfbAg3.js";import"./useSlots-BVLtknpd.js";import"./FSCol-DAjYLgeg.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./density-ZsICmP2G.js";import"./index-CT1GKIer.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./index-CUJJFIT2.js";import"./transition-CFNV2pCy.js";import"./FSIconCard-4AC4HnCa.js";import"./FSImage-6fErMPSm.js";import"./FSImageUI-DAplvla-.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./VImg-CzW4H3h-.js";import"./rounded-Cm2f7gqg.js";import"./index-gl0j5S3a.js";import"./useImages-DiCmHzKb.js";import"./composableFactory-Cbe67x2X.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BKkcV2Ol.js";import"./FSEntityCountBadge-C5FJ3_6C.js";import"./FSColor-4JEJgluz.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
