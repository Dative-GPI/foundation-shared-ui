import{ac as S,r as g,ah as b,ao as r,ai as a,ak as V,am as C,F as v,aw as T,m as h,A as w}from"./iframe-ExwPJFd7.js";import{F}from"./FSSimpleTileUI-DnV-syhS.js";import{C as k}from"./FSCard-Bl0ku44n.js";import{_}from"./FSRow-BDUIMMGj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-CkXReHaF.js";import"./FSIcon-DO5Y-l8O.js";import"./useBreakpoints-Doc62VyH.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./FSImage-DmNPMN2d.js";import"./FSImageUI-ByJHvqQX.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./VImg-BIfO0Exd.js";import"./rounded-DnMIT-T1.js";import"./transition-1lzuOnyA.js";import"./index-BbazAI_w.js";import"./useImages-5ri6TyT5.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DpUmSv3d.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./FSTile-DGlXpRuG.js";import"./FSCheckbox-49XB8l2y.js";import"./FSCol-OvhJ4lbn.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./density-U1A_NptW.js";import"./index-BV6ewYxl.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./index-2AM6l_Cl.js";import"./FSRouterLink-BeiiLHHl.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:k.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(_,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSSimpleTileUI
      v-for="(value, index) in values"
      :key="value.id"
      v-model="selected[index]"
      v-bind="value"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { CardVariants } from "@dative-gpi/foundation-shared-components/models";

const values = [
  { id: "1", label: "Tile 1", code: "code" },
  { id: "2", label: "Simple Icon tile 2", icon: "mdi-account", singleSelect: true },
  { id: "3", label: "Simple tile with color", bottomColor: ["#0000FF", "#FFFFFF"] },
  { id: "4", label: "Simple tile with color", icon: "mdi-account", bottomColor: ["#0000FF", "#FF0000"], iconBackgroundColor: ["#0000FF", "#FF0000"], iconBackgroundVariant: CardVariants.Gradient }
];

export default defineComponent({
  name: "SimpleTileVariations",
  setup() {
    const selected = ref(values.map(() => false));

    return {
      selected,
      values
    };
  }
});
<\/script>
`,we={title:"Shared/Components/Tiles/SimpleTile",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{label:"Tile",code:"code",icon:"mdi-account"}},t={render:()=>w(I),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},ke=["Default","Variations"];var m,s,c;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Tile",
    code: "code",
    icon: "mdi-account"
  }
}`,...(c=(s=o.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};var p,d,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => h(SimpleTileVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleTileVariationsSource } } }
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{o as Default,t as Variations,ke as __namedExportsOrder,we as default};
