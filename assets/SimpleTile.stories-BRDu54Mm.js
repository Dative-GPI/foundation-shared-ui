import{ai as S,r as g,an as b,au as r,ao as a,aq as C,as as V,F as v,aC as T,m as h,B as w}from"./iframe-BZsqeLBb.js";import{F}from"./FSSimpleTileUI-Crx4OFQT.js";import{C as _}from"./FSCard-CncrDUIk.js";import{_ as k}from"./FSRow-vPS4VLa_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-BCYeGhEa.js";import"./FSIcon-DWZ01_in.js";import"./useBreakpoints-Bqv-NghI.js";import"./useColors-DeJ_VLVt.js";import"./css-BAeeQ7f6.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./VImg-BIJCW5vd.js";import"./rounded-CFzkBKl-.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSTile-CrSdrGDx.js";import"./FSCheckbox-DMLQo9QW.js";import"./FSCol-8MuK0pJp.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./density-C-i1mD14.js";import"./index-vtpbm-lE.js";import"./VLabel-C_FSsjRk.js";import"./VInput-BjY9aN0e.js";import"./index-CcIoK1Hz.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:_.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(k,{gap:"10px",width:"100vw"},{default:C(()=>[(r(!0),V(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
`,ke={title:"Shared/Components/Tiles/SimpleTile",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{label:"Tile",code:"code",icon:"mdi-account"}},t={render:()=>w(I),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},Be=["Default","Variations"];var m,s,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Tile",
    code: "code",
    icon: "mdi-account"
  }
}`,...(p=(s=o.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var c,d,u;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(SimpleTileVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleTileVariationsSource } } }
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{o as Default,t as Variations,Be as __namedExportsOrder,ke as default};
