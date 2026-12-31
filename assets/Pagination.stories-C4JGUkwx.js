import{ah as g,r as S,am as b,at as w,an as F,ap as i,b as n,B as C}from"./iframe-QyqT_2C4.js";import{a as P}from"./properties-BMq2UD_t.js";import{_ as l}from"./FSPagination-Xmv-urZO.js";import{_ as s}from"./FSButton-YORmWKyJ.js";import{F as m}from"./FSCol-DMOCFiX8.js";import{_ as x}from"./FSRow-xJ-qW8-Z.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-ZRmFGePm.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSSpan-xQAFXdYG.js";import"./FSIcon-DWFB6_mQ.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";const $=g({name:"PaginationVariations",setup(){return{modelValue:S(4)}}});function h(e,o,k,B,N,R){return w(),F(m,{gap:"30px"},{default:i(()=>[n(m,{width:"100%",align:"center-left"},{default:i(()=>[n(l,{modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=r=>e.modelValue=r),pages:10,width:"100%"},null,8,["modelValue"]),n(x,{width:"100%",align:"top-center",wrap:!1},{default:i(()=>[n(s,{label:e.$tr("ui.examples.previous","Previous"),disabled:e.modelValue===0,onClick:o[1]||(o[1]=r=>e.modelValue--)},null,8,["label","disabled"]),n(s,{label:e.$tr("ui.examples.next","Next"),disabled:e.modelValue>=9,onClick:o[2]||(o[2]=r=>e.modelValue++)},null,8,["label","disabled"])]),_:1})]),_:1})]),_:1})}const v=b($,[["render",h]]),_=`<template>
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
`,oe={title:"Shared/Components/Pagination",component:l,tags:["autodocs"],argTypes:{...P(l)}},a={args:{width:"300px",pages:10,modelValue:1}},t={render:()=>C(v),parameters:{controls:{disable:!0},docs:{source:{code:_}}}},ne=["Default","Variations"];var p,d,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    width: "300px",
    pages: 10,
    modelValue: 1
  }
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,V,f;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(PaginationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PaginationVariationsSource } } }
}`,...(f=(V=t.parameters)==null?void 0:V.docs)==null?void 0:f.source}}};export{a as Default,t as Variations,ne as __namedExportsOrder,oe as default};
