import{ag as S,r as g,ah as b,ao as r,ai as a,ak as V,am as C,F as v,aw as T,m as h,B as w}from"./iframe-CpDIKE2Z.js";import{F}from"./FSSimpleTileUI-DVRCa69d.js";import{C as k}from"./FSCard-Ds5lcq4K.js";import{_}from"./FSRow-D5S1YHua.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-BMszmdLv.js";import"./FSIcon-Cv5b5_mw.js";import"./useBreakpoints-DKl2tYbW.js";import"./useColors-XCLOboem.js";import"./css-jWT5Crki.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./FSImage-C1_XnftG.js";import"./FSImageUI-C90yUoFo.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./VImg-B9p2f7Ku.js";import"./rounded-Bk_lWwAF.js";import"./transition-BWXIfkkm.js";import"./index-D8nFqSiv.js";import"./useImages-D551mR1G.js";import"./composableFactory-C6CCQpHC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cvd0PZst.js";import"./FSSpan-BxheYAw6.js";import"./useSlots-DX8zQT0g.js";import"./FSTile-B-vvMVH-.js";import"./FSCheckbox-EH6KnLE1.js";import"./FSCol-DM-J39u1.js";import"./useRules-Br0PdBxG.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./density-mEOx1O6m.js";import"./index-wFYRIKRa.js";import"./VLabel-BwzR5_FK.js";import"./VInput-DIv0MFvC.js";import"./index-DKawZ-AP.js";import"./FSRouterLink-Dks8Xst3.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:k.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(_,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
`,we={title:"Shared/Components/Tiles/SimpleTile",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{label:"Tile",code:"code",icon:"mdi-account"}},t={render:()=>w(I),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},ke=["Default","Variations"];var m,s,p;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    label: "Tile",
    code: "code",
    icon: "mdi-account"
  }
}`,...(p=(s=o.parameters)==null?void 0:s.docs)==null?void 0:p.source}}};var c,d,u;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(SimpleTileVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleTileVariationsSource } } }
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{o as Default,t as Variations,ke as __namedExportsOrder,we as default};
