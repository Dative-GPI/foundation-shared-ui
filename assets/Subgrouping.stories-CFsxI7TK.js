import{ag as d,af as n,al as S,as as a,am as p,ao as b,aq as U,F as I,aA as C,B as f}from"./iframe-CkBeCRg1.js";import{a as G,b as O}from"./properties-BMq2UD_t.js";import{F}from"./FSTile-DdDCeKXQ.js";import{F as v}from"./FSSimpleTileUI-BxBdolHY.js";import{F as r}from"./FSSubgroupingTileUI-DeDNbiG6.js";import{F as B}from"./FSLoadTile-DqwQeYTa.js";import{_ as R}from"./FSRow-pvQOH7xM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-B4zJhfCb.js";import"./FSRouterLink-CsvEWju6.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./VProgressCircular-BU66BvjH.js";import"./color-Ct6aOhJY.js";import"./intersectionObserver-CbgPjvW6.js";import"./size-DKGPRplY.js";import"./FSCheckbox-C3rMB51p.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSCol-DuxGvjN4.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./density-CmXovJGs.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./VInput-CStiaVpG.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./FSIconCard-B3EzreIO.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./VImg-iqPmkQz6.js";import"./rounded-5pa_Yr3u.js";import"./index-Dc-Krd6_.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./FSEntityCountBadge-CDISfN5g.js";import"./FSColor--h_WNwl-.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
`,Vo={title:"Shared/Components/Tiles/Subgrouping",component:r,tags:["autodocs"],argTypes:{...O([F,v],r),...G(r)}},i={args:{label:n[1].label,code:n[1].code,icon:n[1].icon,groupingLabel:n[1].groupingLabel,groupingIcon:n[1].groupingIcon,groupingColor:n[1].groupingColor,deviceOrganisationsCount:n[1].deviceOrganisationsCount},render:t=>({components:{FSSubgroupingTileUI:r,FSLoadTile:B},setup(){return{args:t}},template:`
    <FSSubgroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `})},e={render:()=>f(T),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},ko=["Default","Variations"];var s,g,u;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(l=(c=e.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{i as Default,e as Variations,ko as __namedExportsOrder,Vo as default};
