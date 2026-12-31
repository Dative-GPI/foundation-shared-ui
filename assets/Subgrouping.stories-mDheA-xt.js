import{ah as d,af as n,am as S,at as a,an as p,ap as b,ar as U,F as I,aB as C,B as f}from"./iframe-t61Uw_wq.js";import{a as G,b as O}from"./properties-BMq2UD_t.js";import{F}from"./FSTile-CXNGKlY2.js";import{F as v}from"./FSSimpleTileUI-iB9YQnUZ.js";import{F as r}from"./FSSubgroupingTileUI-Co5tMSr3.js";import{F as B}from"./FSLoadTile-BHjHpAxf.js";import{_ as R}from"./FSRow-COLt22nu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VProgressCircular-BXss7C5q.js";import"./color-DRizlGtg.js";import"./intersectionObserver-Bn79pqEF.js";import"./size-lrvAa6yI.js";import"./FSCheckbox-MPdFe-gI.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSCol-Cd028VgW.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./density-CJGqlnF4.js";import"./index-KQFaR_ET.js";import"./VLabel-i9L2j_qj.js";import"./VInput-DKV57nUl.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./FSIconCard-D5q2MJov.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./VImg-Bc5hCEoO.js";import"./rounded-XVC80URW.js";import"./index-r4WpFvsW.js";import"./useImages-93pTM8DN.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Dw18k__y.js";import"./FSEntityCountBadge-BkUY4fMI.js";import"./FSColor-Cgnt0X8T.js";import"./badge-D9p4Oj7n.js";const _=d({name:"SubgroupingVariations",setup(){return{subgroupings:n}}});function L(t,P,V,k,x,h){return a(),p(R,{gap:"10px"},{default:b(()=>[(a(!0),U(I,null,C(t.subgroupings,o=>(a(),p(r,{key:o.id,label:o.label,code:o.code,icon:o.icon,groupingLabel:o.groupingLabel,groupingIcon:o.groupingIcon,groupingColor:o.groupingColor,deviceOrganisationsCount:o.deviceOrganisationsCount},null,8,["label","code","icon","groupingLabel","groupingIcon","groupingColor","deviceOrganisationsCount"]))),128))]),_:1})}const T=S(_,[["render",L]]),N=`<template>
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
