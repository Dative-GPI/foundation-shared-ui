import{aa as d,a9 as n,af as S,am as a,ag as p,ai as b,ak as U,F as I,au as C,A as f}from"./iframe-D66aMssq.js";import{a as G,b as O}from"./properties-Qw-O9fbT.js";import{F}from"./FSTile-BzOntmsi.js";import{F as v}from"./FSSimpleTileUI-gAZC8gII.js";import{F as r}from"./FSSubgroupingTileUI-COcfjsMP.js";import{F as B}from"./FSLoadTile-SFv4msuA.js";import{_ as R}from"./FSRow-lMkV5MGu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BSSNnuQR.js";import"./FSRouterLink-CHcsiFxb.js";import"./useColors-CBh8UXXb.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./VProgressCircular-BtIpFCUL.js";import"./color-BGBH_ofn.js";import"./intersectionObserver-DmWHhma8.js";import"./size-CHb9InAl.js";import"./FSCheckbox-BsdjMYht.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./FSCol-ZQsvlvlu.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./density-Dpw5K7Y6.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./index-BWRjBuYh.js";import"./transition-lGG7H3s-.js";import"./FSIconCard-Bg1eO_kw.js";import"./FSImage-C5PhVSXO.js";import"./FSImageUI-CNTvPstp.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./VImg-DuMd95wV.js";import"./rounded-C1bO1qni.js";import"./index-B3D3jRU_.js";import"./useImages-y8HMu_Lh.js";import"./composableFactory-nP2UYz4D.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnI7kKOi.js";import"./FSEntityCountBadge-D5-PDf0C.js";import"./FSColor-YZC5ntNZ.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
