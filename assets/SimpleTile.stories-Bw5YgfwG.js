import{aa as S,r as g,af as b,am as r,ag as a,ai as V,ak as C,F as v,au as T,m as h,A as k}from"./iframe-KZFTAGMf.js";import{F}from"./FSSimpleTileUI-DfJpMi_V.js";import{C as w}from"./FSCard-LqSVA9TF.js";import{_}from"./FSRow-DVcnl2k7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-CsDGnd-f.js";import"./FSIcon-BLA9u7Nx.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useColors-C8eBSsqS.js";import"./css-CVvFac3y.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSImage-DXHdQlD8.js";import"./FSImageUI-33TAhBdL.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./VImg-4Iou7Fyq.js";import"./rounded-Cr2z7dM5.js";import"./transition-C2AracA3.js";import"./index-D7lp_nxB.js";import"./useImages-cSsvCamv.js";import"./composableFactory-DbKIpVTR.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7fHdGhs.js";import"./FSSpan-CIM7kD4T.js";import"./useSlots-qGqrcwWi.js";import"./FSTile-ivNwHxlb.js";import"./FSCheckbox-DDyIluf4.js";import"./FSCol-CzZjqlUv.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BGSriAHp.js";import"./VSelectionControl-DYsalvHI.js";import"./density-DV2rsm8C.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./index-CVbvLUfJ.js";import"./FSRouterLink--h6V-zAw.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:w.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(_,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
