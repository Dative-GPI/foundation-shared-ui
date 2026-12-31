import{ah as S,r as g,am as b,at as r,an as a,ap as V,ar as C,F as v,aB as T,m as h,B as w}from"./iframe-CBSP965r.js";import{F}from"./FSSimpleTileUI-Cnj0wTii.js";import{C as _}from"./FSCard-Du7tz7Zp.js";import{_ as k}from"./FSRow-BKKDkAVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-DZC9arR_.js";import"./FSIcon-BX4CHYfq.js";import"./useBreakpoints-5qf3p28L.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./FSImage-CA_8TNmy.js";import"./FSImageUI-DVr4Pfkc.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./VImg-CfkcXqpR.js";import"./rounded-CvjzUscB.js";import"./transition-DHheypKH.js";import"./index-CtBmc7AS.js";import"./useImages-CCOz6VrS.js";import"./composableFactory-CZKaiH44.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C6obliMm.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./FSTile-C_RqDG4y.js";import"./FSCheckbox-Bzy5CU0a.js";import"./FSCol-C6hAAl5_.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./density-2fyjpbgA.js";import"./index-ALzfwDaQ.js";import"./VLabel-BOd7wQti.js";import"./VInput-BVzWMLQy.js";import"./index-DMtYqd5e.js";import"./FSRouterLink-BSvu3ADS.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:_.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(k,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
`,_e={title:"Shared/Components/Tiles/SimpleTile",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{label:"Tile",code:"code",icon:"mdi-account"}},t={render:()=>w(I),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},ke=["Default","Variations"];var m,s,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Tile",
    code: "code",
    icon: "mdi-account"
  }
}`,...(p=(s=o.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var c,d,u;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(SimpleTileVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleTileVariationsSource } } }
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{o as Default,t as Variations,ke as __namedExportsOrder,_e as default};
