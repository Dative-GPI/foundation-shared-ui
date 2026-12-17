import{ag as p,al as g,as as r,am as i,ao as C,aq as k,F as b,aA as V,m as f,B as _}from"./iframe-CHdT1Dsh.js";import{_ as m}from"./FSIconCard-Bczqj_ge.js";import{C as a}from"./FSCard-DR1Ecsgv.js";import{_ as v}from"./FSRow-C4Mzg3R8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CVpC2YIh.js";import"./useBreakpoints-DPNULOQ8.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";const S=[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:a.Gradient},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:a.Standard},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:a.Gradient},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:a.Full},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:a.Full},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:a.Gradient},{id:"8",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:a.Gradient},{id:"9",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:a.Gradient}],G=p({name:"IconCardVariations",setup(){return{values:S}}});function I(l,x,B,$,y,R){return r(),i(v,{gap:"10px",width:"100vw"},{default:C(()=>[(r(!0),k(b,null,V(l.values,t=>(r(),i(m,f({key:t.id},{ref_for:!0},t),null,16))),128))]),_:1})}const h=g(G,[["render",I]]),w=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSIconCard
      v-for="value in values"
      :key="value.id"
      v-bind="value"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { CardVariants } from "@dative-gpi/foundation-shared-components/models";

const values = [
  { id: "1", iconColor: "#FF0000", iconVariant: "base" as const, backgroundColor: ["#0000FF", "#FFFFFF"], backgroundVariant: CardVariants.Gradient },
  { id: "2" },
  { id: "3", icon: "mdi-account", backgroundColor: ["#0000FF"], backgroundVariant: CardVariants.Standard },
  { id: "4", icon: "mdi-account", backgroundColor: ["#0000FF", "#FF0000"], backgroundVariant: CardVariants.Gradient },
  { id: "5", icon: "mdi-account", backgroundColor: ["#0000FF"], backgroundVariant: CardVariants.Full },
  { id: "6", icon: "mdi-account", backgroundColor: "#FFFF8F", backgroundVariant: CardVariants.Full },
  { id: "7", icon: "mdi-account", backgroundColor: ["#FFFF8F", "#FF0000"], backgroundVariant: CardVariants.Gradient },
  { id: "8", icon: "mdi-account", backgroundColor: ["#FFFF8F", "#FF0000", "#FFFF8F"], backgroundVariant: CardVariants.Gradient },
  { id: "9", icon: "mdi-account", backgroundColor: ["#FF0000", "#FFFF8F", "#FF0000"], backgroundVariant: CardVariants.Gradient }
];

export default defineComponent({
  name: "IconCardVariations",
  setup() {
    return {
      values
    };
  }
});
<\/script>
`,Q={title:"Shared/Components/IconCard",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{icon:"mdi-account"}},o={render:()=>_(h),parameters:{controls:{disable:!0},docs:{source:{code:w}}}},U=["Default","Variations"];var c,d,e;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    icon: "mdi-account"
  }
}`,...(e=(d=n.parameters)==null?void 0:d.docs)==null?void 0:e.source}}};var F,s,u;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(IconCardVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconCardVariationsSource } } }
}`,...(u=(s=o.parameters)==null?void 0:s.docs)==null?void 0:u.source}}};export{n as Default,o as Variations,U as __namedExportsOrder,Q as default};
