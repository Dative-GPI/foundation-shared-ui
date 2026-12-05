import{aa as p,af as g,am as r,ag as i,ai as C,ak as k,F as b,au as V,m as f,A as _}from"./iframe-DCShB-YT.js";import{_ as m}from"./FSIconCard-J98aUy16.js";import{C as a}from"./FSCard-BX1Lphlb.js";import{_ as v}from"./FSRow-BRUz8C5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BMPa4YUc.js";import"./useBreakpoints-SI6kURv0.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./FSRouterLink-BwOfIvKL.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";const S=[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:a.Gradient},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:a.Standard},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:a.Gradient},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:a.Full},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:a.Full},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:a.Gradient},{id:"8",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:a.Gradient},{id:"9",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:a.Gradient}],G=p({name:"IconCardVariations",setup(){return{values:S}}});function I(l,x,$,y,B,R){return r(),i(v,{gap:"10px",width:"100vw"},{default:C(()=>[(r(!0),k(b,null,V(l.values,t=>(r(),i(m,f({key:t.id},{ref_for:!0},t),null,16))),128))]),_:1})}const h=g(G,[["render",I]]),w=`<template>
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
