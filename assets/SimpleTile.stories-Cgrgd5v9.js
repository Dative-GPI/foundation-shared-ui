import{ag as S,r as g,al as b,as as r,am as a,ao as V,aq as C,F as v,aA as T,m as h,B as w}from"./iframe-CHdT1Dsh.js";import{F}from"./FSSimpleTileUI-CKW8K2GC.js";import{C as _}from"./FSCard-DR1Ecsgv.js";import{_ as k}from"./FSRow-C4Mzg3R8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-Bczqj_ge.js";import"./FSIcon-CVpC2YIh.js";import"./useBreakpoints-DPNULOQ8.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./VImg-yNZvnhdu.js";import"./rounded-CgkkBhiK.js";import"./transition-DigiY9AW.js";import"./index-BK0plS3N.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSTile-DvZdVBom.js";import"./FSCheckbox--TL5otHD.js";import"./FSCol-TykoByYv.js";import"./useRules-BvobiXJL.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./density-nJawhpsL.js";import"./index-YDQUipiA.js";import"./VLabel-Cv-ZJtce.js";import"./VInput-mSPIOScr.js";import"./index-CBbud8R4.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:_.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(k,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
