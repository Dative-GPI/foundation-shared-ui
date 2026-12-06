import{ag as d,ab as n,ah as S,ao as a,ai as p,ak as b,am as U,F as I,aw as C,B as f}from"./iframe-Bao-OUmR.js";import{a as G,b as O}from"./properties-Bh9z9y1n.js";import{F}from"./FSTile-Bs-S6vaV.js";import{F as v}from"./FSSimpleTileUI-BgueAbum.js";import{F as r}from"./FSSubgroupingTileUI-CrCgcQ3t.js";import{F as B}from"./FSLoadTile-NX9loI6P.js";import{_ as R}from"./FSRow-CuOoJEzT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./useColors-Cp5QIfjM.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./VProgressCircular-Chfbgu5C.js";import"./color-DI0vkQ8V.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./FSCheckbox-YC3wt3U4.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./FSSpan-CTB0u2bP.js";import"./useSlots-CUugBx_z.js";import"./FSCol-SbtrZ6o0.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./density-CN0LT2zM.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./VInput-Cw97jCaM.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";import"./FSIconCard-B74yEDuw.js";import"./FSImage-C8sEyzg1.js";import"./FSImageUI-CCv2n8Zi.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./VImg-CQioRkJR.js";import"./rounded-Cd5QwxpS.js";import"./index-BZl4WbYa.js";import"./useImages-BR5LQWTB.js";import"./composableFactory-BWXr1naz.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";import"./FSEntityCountBadge-BxmGcMQq.js";import"./FSColor-BXYY0D4t.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
