import{aa as g,r as S,ag as F,an as b,ah as w,aj as l,b as o,A as C}from"./iframe-B-aTjdgU.js";import{a as P}from"./properties-Qw-O9fbT.js";import{_ as i}from"./FSPagination-y11ett-O.js";import{F as s}from"./FSButton-CnMC0QuD.js";import{F as m}from"./FSCol-CbFaK-Y1.js";import{F as x}from"./FSRow-CA_gLnG8.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./attrs-MHE5gvkP.js";const $=g({name:"PaginationVariations",setup(){return{modelValue:S(4)}}});function h(e,a,B,N,R,D){return b(),w(m,{gap:"30px"},{default:l(()=>[o(m,{width:"100%",align:"center-left"},{default:l(()=>[o(i,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r),pages:10,width:"100%"},null,8,["modelValue"]),o(x,{width:"100%",align:"top-center",wrap:!1},{default:l(()=>[o(s,{label:e.$tr("ui.examples.previous","Previous"),disabled:e.modelValue===0,onClick:a[1]||(a[1]=r=>e.modelValue--)},null,8,["label","disabled"]),o(s,{label:e.$tr("ui.examples.next","Next"),disabled:e.modelValue>=9,onClick:a[2]||(a[2]=r=>e.modelValue++)},null,8,["label","disabled"])]),_:1})]),_:1})]),_:1})}const v=F($,[["render",h]]),k=`<template>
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
`,ee={title:"Shared/Components/Pagination",component:i,tags:["autodocs"],argTypes:{...P(i)}},n={args:{width:"300px",pages:10,modelValue:1}},t={render:()=>C(v),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},ae=["Default","Variations"];var p,d,u;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    width: "300px",
    pages: 10,
    modelValue: 1
  }
}`,...(u=(d=n.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,V,f;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(PaginationVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PaginationVariationsSource } } }
}`,...(f=(V=t.parameters)==null?void 0:V.docs)==null?void 0:f.source}}};export{n as Default,t as Variations,ae as __namedExportsOrder,ee as default};
