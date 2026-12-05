import{aa as S,r as g,af as b,am as r,ag as a,ai as V,ak as C,F as v,au as T,m as h,A as k}from"./iframe-BLABslcA.js";import{F}from"./FSSimpleTileUI-DP5jFSUG.js";import{C as w}from"./FSCard-CHBr1EHn.js";import{_}from"./FSRow-BXWANU1p.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIconCard-CCuN8vtZ.js";import"./FSIcon-DohsfEt7.js";import"./useBreakpoints-DEKJD3yG.js";import"./useColors-B_RR8NxV.js";import"./css-BShYoEb2.js";import"./VIcon-GTk-gYnb.js";import"./color-B0QKD4bL.js";import"./size-NJfOwu-k.js";import"./FSImage-gGBGy6Oy.js";import"./FSImageUI-C4OUSJN6.js";import"./FSLoader-BTkQBooF.js";import"./elevation-B8Ao1zoo.js";import"./VImg-Gu8ZvylG.js";import"./rounded-COCIalTU.js";import"./transition-CNQ9Vglj.js";import"./index-CBT8kLnQ.js";import"./useImages-DNnGH9DP.js";import"./composableFactory-CwtsEmWU.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./FSSpan-C-67PSUF.js";import"./useSlots-o1z9LVjW.js";import"./FSTile-CRjjG7r7.js";import"./FSCheckbox-Cq08HnBr.js";import"./FSCol-DiPaTAkA.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./density-C8-U44e3.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./index-bkX_RLxa.js";import"./FSRouterLink-BNi9GFNO.js";import"./VProgressCircular-CxhHH9LR.js";import"./intersectionObserver-BeJaePnW.js";const l=[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:w.Gradient}],B=S({name:"SimpleTileVariations",setup(){return{selected:g(l.map(()=>!1)),values:l}}});function x(e,$,y,R,D,E){return r(),a(_,{gap:"10px",width:"100vw"},{default:V(()=>[(r(!0),C(v,null,T(e.values,(i,n)=>(r(),a(F,h({key:i.id,modelValue:e.selected[n],"onUpdate:modelValue":f=>e.selected[n]=f},{ref_for:!0},i),null,16,["modelValue","onUpdate:modelValue"]))),128))]),_:1})}const I=b(B,[["render",x]]),U=`<template>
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
