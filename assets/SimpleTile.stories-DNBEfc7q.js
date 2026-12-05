import{aa as S,r as g,af as b,am as r,ag as a,ai as V,ak as C,F as v,au as T,m as h,A as k}from"./iframe-D66aMssq.js";import{F}from"./FSSimpleTileUI-gAZC8gII.js";import{C as w}from"./FSCard-BSSNnuQR.js";import{_}from"./FSRow-lMkV5MGu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-Bg1eO_kw.js";import"./FSIcon-BOKikhNu.js";import"./useBreakpoints-DA4C5BU1.js";import"./useColors-CBh8UXXb.js";import"./css-CSYD2b8o.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSImage-C5PhVSXO.js";import"./FSImageUI-CNTvPstp.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./VImg-DuMd95wV.js";import"./rounded-C1bO1qni.js";import"./transition-lGG7H3s-.js";import"./index-B3D3jRU_.js";import"./useImages-y8HMu_Lh.js";import"./composableFactory-nP2UYz4D.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnI7kKOi.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./FSTile-BzOntmsi.js";import"./FSCheckbox-BsdjMYht.js";import"./FSCol-ZQsvlvlu.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./density-Dpw5K7Y6.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./index-BWRjBuYh.js";import"./FSRouterLink-CHcsiFxb.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:w.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(_,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
