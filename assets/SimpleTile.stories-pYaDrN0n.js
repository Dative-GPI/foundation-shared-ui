import{af as S,r as g,ak as b,ar as r,al as a,an as V,ap as C,F as v,az as T,m as h,B as k}from"./iframe-B2tmmtrZ.js";import{F}from"./FSSimpleTileUI-lfJOmTAv.js";import{C as w}from"./FSCard-DYwToATe.js";import{_}from"./FSRow-D6vQm9fv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-CRzswqEW.js";import"./FSIcon-NesiT0Qb.js";import"./useBreakpoints-BgKkZEs2.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./FSLoader-BXQ5aJwA.js";import"./elevation-DWJKMoZ7.js";import"./VImg-Dvfij_oL.js";import"./rounded-B7yX6N47.js";import"./transition-DaW3Ir8g.js";import"./index-C2k4QwqR.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSSpan-TFmrMckI.js";import"./useSlots-DjUAJY28.js";import"./FSTile-BNHT3MDw.js";import"./FSCheckbox-x2EOW7iB.js";import"./FSCol-BZAyVGY5.js";import"./useRules-0auqTLxy.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./density-B3qsT9f1.js";import"./index-D_wKekIb.js";import"./VLabel-Bp3pqAvw.js";import"./VInput-BF5cV1lj.js";import"./index-D3lThSxs.js";import"./FSRouterLink-DeouOJ8A.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:w.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(_,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
`,ke={title:"Shared/Components/Tiles/SimpleTile",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{label:"Tile",code:"code",icon:"mdi-account"}},t={render:()=>k(I),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},we=["Default","Variations"];var m,s,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Tile",
    code: "code",
    icon: "mdi-account"
  }
}`,...(p=(s=o.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var c,d,u;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(SimpleTileVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleTileVariationsSource } } }
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{o as Default,t as Variations,we as __namedExportsOrder,ke as default};
