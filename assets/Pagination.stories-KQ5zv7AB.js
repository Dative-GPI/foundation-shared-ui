import{ag as g,r as S,al as b,as as w,am as F,ao as l,b as n,B as C}from"./iframe-CkBeCRg1.js";import{a as P}from"./properties-BMq2UD_t.js";import{_ as i}from"./FSPagination-B--5UxNo.js";import{_ as s}from"./FSButton-DibsBrvU.js";import{F as m}from"./FSCol-DuxGvjN4.js";import{_ as x}from"./FSRow-pvQOH7xM.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSRouterLink-CsvEWju6.js";import"./FSText-CyKReT4f.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSSpan-DBfiF-xO.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./attrs-MHE5gvkP.js";const $=g({name:"PaginationVariations",setup(){return{modelValue:S(4)}}});function v(e,o,k,B,N,R){return w(),F(m,{gap:"30px"},{default:l(()=>[n(m,{width:"100%",align:"center-left"},{default:l(()=>[n(i,{modelValue:e.modelValue,"onUpdate:modelValue":o[0]||(o[0]=r=>e.modelValue=r),pages:10,width:"100%"},null,8,["modelValue"]),n(x,{width:"100%",align:"top-center",wrap:!1},{default:l(()=>[n(s,{label:e.$tr("ui.examples.previous","Previous"),disabled:e.modelValue===0,onClick:o[1]||(o[1]=r=>e.modelValue--)},null,8,["label","disabled"]),n(s,{label:e.$tr("ui.examples.next","Next"),disabled:e.modelValue>=9,onClick:o[2]||(o[2]=r=>e.modelValue++)},null,8,["label","disabled"])]),_:1})]),_:1})]),_:1})}const _=b($,[["render",v]]),h=`<template>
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
`,oe={title:"Shared/Components/Pagination",component:i,tags:["autodocs"],argTypes:{...P(i)}},a={args:{width:"300px",pages:10,modelValue:1}},t={render:()=>C(_),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},ne=["Default","Variations"];var p,d,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    width: "300px",
    pages: 10,
    modelValue: 1
  }
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,V,f;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(PaginationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PaginationVariationsSource } } }
}`,...(f=(V=t.parameters)==null?void 0:V.docs)==null?void 0:f.source}}};export{a as Default,t as Variations,ne as __namedExportsOrder,oe as default};
