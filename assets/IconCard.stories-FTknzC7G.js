import{ac as p,ah as g,ao as r,ai as i,ak as C,am as k,F as b,aw as V,m as f,B as _}from"./iframe-DYrOfB0-.js";import{_ as m}from"./FSIconCard-BXTmxD7Y.js";import{C as a}from"./FSCard-2vAhYZlM.js";import{_ as v}from"./FSRow-CngEgrH8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DBU9YXSn.js";import"./useBreakpoints-By5wChpW.js";import"./useColors-Da6DB1f5.js";import"./css-DgSz3KQb.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./FSRouterLink-UhHVjO7M.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";const S=[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:a.Gradient},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:a.Standard},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:a.Gradient},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:a.Full},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:a.Full},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:a.Gradient},{id:"8",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:a.Gradient},{id:"9",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:a.Gradient}],G=p({name:"IconCardVariations",setup(){return{values:S}}});function h(l,x,B,$,y,R){return r(),i(v,{gap:"10px",width:"100vw"},{default:C(()=>[(r(!0),k(b,null,V(l.values,t=>(r(),i(m,f({key:t.id},{ref_for:!0},t),null,16))),128))]),_:1})}const w=g(G,[["render",h]]),I=`<template>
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
`,Q={title:"Shared/Components/IconCard",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{icon:"mdi-account"}},o={render:()=>_(w),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},U=["Default","Variations"];var c,d,e;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    icon: "mdi-account"
  }
}`,...(e=(d=n.parameters)==null?void 0:d.docs)==null?void 0:e.source}}};var F,s,u;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(IconCardVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: IconCardVariationsSource } } }
}`,...(u=(s=o.parameters)==null?void 0:s.docs)==null?void 0:u.source}}};export{n as Default,o as Variations,U as __namedExportsOrder,Q as default};
