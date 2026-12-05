import{aa as g,r as S,ag as F,an as b,ah as w,aj as l,b as o,A as C}from"./iframe-Cj2ttLEu.js";import{a as P}from"./properties-Qw-O9fbT.js";import{_ as i}from"./FSPagination-OMlbSzXL.js";import{F as s}from"./FSButton-rojmkbRL.js";import{F as m}from"./FSCol-DHHZv121.js";import{F as x}from"./FSRow-BSlmTsCq.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSText-CsyEJBoc.js";import"./useSlots-BCLRn2H4.js";import"./FSSpan-DOE4Ga_2.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";const $=g({name:"PaginationVariations",setup(){return{modelValue:S(4)}}});function h(e,a,B,N,R,D){return b(),w(m,{gap:"30px"},{default:l(()=>[o(m,{width:"100%",align:"center-left"},{default:l(()=>[o(i,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r),pages:10,width:"100%"},null,8,["modelValue"]),o(x,{width:"100%",align:"top-center",wrap:!1},{default:l(()=>[o(s,{label:e.$tr("ui.examples.previous","Previous"),disabled:e.modelValue===0,onClick:a[1]||(a[1]=r=>e.modelValue--)},null,8,["label","disabled"]),o(s,{label:e.$tr("ui.examples.next","Next"),disabled:e.modelValue>=9,onClick:a[2]||(a[2]=r=>e.modelValue++)},null,8,["label","disabled"])]),_:1})]),_:1})]),_:1})}const v=F($,[["render",h]]),k=`<template>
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
