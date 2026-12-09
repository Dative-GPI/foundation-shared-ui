import{ag as g,r as S,ah as b,ao as w,ai as F,ak as i,b as n,B as C}from"./iframe-CKilQI4c.js";import{a as P}from"./properties-BMq2UD_t.js";import{_ as l}from"./FSPagination-C9hNNQ6h.js";import{_ as s}from"./FSButton-AWeELm6Z.js";import{F as m}from"./FSCol-CZSh5uzs.js";import{_ as x}from"./FSRow-DCBHNBHG.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./FSRouterLink-Cdem03Sr.js";import"./FSText-CIoynTuL.js";import"./useSlots-D1QMvMfv.js";import"./FSSpan-Cua4FIjD.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./FSCard-CRAiuq5y.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./attrs-MHE5gvkP.js";const $=g({name:"PaginationVariations",setup(){return{modelValue:S(4)}}});function h(e,o,k,B,N,R){return w(),F(m,{gap:"30px"},{default:i(()=>[n(m,{width:"100%",align:"center-left"},{default:i(()=>[n(l,{modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=r=>e.modelValue=r),pages:10,width:"100%"},null,8,["modelValue"]),n(x,{width:"100%",align:"top-center",wrap:!1},{default:i(()=>[n(s,{label:e.$tr("ui.examples.previous","Previous"),disabled:e.modelValue===0,onClick:o[1]||(o[1]=r=>e.modelValue--)},null,8,["label","disabled"]),n(s,{label:e.$tr("ui.examples.next","Next"),disabled:e.modelValue>=9,onClick:o[2]||(o[2]=r=>e.modelValue++)},null,8,["label","disabled"])]),_:1})]),_:1})]),_:1})}const v=b($,[["render",h]]),_=`<template>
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
`,ee={title:"Shared/Components/Pagination",component:l,tags:["autodocs"],argTypes:{...P(l)}},a={args:{width:"300px",pages:10,modelValue:1}},t={render:()=>C(v),parameters:{controls:{disable:!0},docs:{source:{code:_}}}},oe=["Default","Variations"];var p,d,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    width: "300px",
    pages: 10,
    modelValue: 1
  }
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,V,f;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(PaginationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PaginationVariationsSource } } }
}`,...(f=(V=t.parameters)==null?void 0:V.docs)==null?void 0:f.source}}};export{a as Default,t as Variations,oe as __namedExportsOrder,ee as default};
