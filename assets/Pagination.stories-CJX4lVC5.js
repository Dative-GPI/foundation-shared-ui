import{af as g,r as S,ak as b,ar as w,al as F,an as l,b as n,B as C}from"./iframe-N_eZX91G.js";import{a as P}from"./properties-BMq2UD_t.js";import{_ as i}from"./FSPagination-Db3L8lzG.js";import{_ as s}from"./FSButton-Bwbj26pX.js";import{F as m}from"./FSCol-Bs5xjseE.js";import{_ as x}from"./FSRow-Cr7N7pe6.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSText-BdWKA7sD.js";import"./useSlots-BQMmUBEX.js";import"./FSSpan-CxZdmX1U.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./attrs-MHE5gvkP.js";const $=g({name:"PaginationVariations",setup(){return{modelValue:S(4)}}});function v(e,o,k,B,N,R){return w(),F(m,{gap:"30px"},{default:l(()=>[n(m,{width:"100%",align:"center-left"},{default:l(()=>[n(i,{modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=r=>e.modelValue=r),pages:10,width:"100%"},null,8,["modelValue"]),n(x,{width:"100%",align:"top-center",wrap:!1},{default:l(()=>[n(s,{label:e.$tr("ui.examples.previous","Previous"),disabled:e.modelValue===0,onClick:o[1]||(o[1]=r=>e.modelValue--)},null,8,["label","disabled"]),n(s,{label:e.$tr("ui.examples.next","Next"),disabled:e.modelValue>=9,onClick:o[2]||(o[2]=r=>e.modelValue++)},null,8,["label","disabled"])]),_:1})]),_:1})]),_:1})}const _=b($,[["render",v]]),h=`<template>
  <FSCol
    gap="30px"
  >
    <FSCol
      width="100%"
      align="center-left"
    >
      <FSPagination
        v-model="modelValue"
        :pages="10"
        width="100%"
      />
      <FSRow
        width="100%"
        align="top-center"
        :wrap="false"
      >
        <FSButton
          :label="$tr('ui.examples.previous', 'Previous')"
          :disabled="modelValue === 0"
          @click="modelValue--"
        />
        <FSButton
          :label="$tr('ui.examples.next', 'Next')"
          :disabled="modelValue >= 10 - 1"
          @click="modelValue++"
        />
      </FSRow>
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "PaginationVariations",
  setup() {
    const modelValue = ref(4);

    return {
      modelValue
    };
  }
});
<\/script>
`,ee={title:"Shared/Components/Pagination",component:i,tags:["autodocs"],argTypes:{...P(i)}},a={args:{width:"300px",pages:10,modelValue:1}},t={render:()=>C(_),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},oe=["Default","Variations"];var p,d,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    width: "300px",
    pages: 10,
    modelValue: 1
  }
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,f,V;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(PaginationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PaginationVariationsSource } } }
}`,...(V=(f=t.parameters)==null?void 0:f.docs)==null?void 0:V.source}}};export{a as Default,t as Variations,oe as __namedExportsOrder,ee as default};
