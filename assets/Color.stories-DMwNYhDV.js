import{ag as u,al as F,as as C,am as f,ao as o,b as r,at as _,au as g,B as x}from"./iframe-B4pK-IKK.js";import{F as t}from"./FSColor-CZzDo4nn.js";import{_ as S}from"./FSSpan-D__xtPXl.js";import{F as V}from"./FSCol-BoTXoxNu.js";import{_ as p}from"./FSRow-DNH4slfy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";const w=u({name:"ColorVariations"});function y(e,h,R,k,v,B){return C(),f(V,{gap:"10px"},{default:o(()=>[r(p,{gap:"10px",wrap:!1},{default:o(()=>[r(t,null,{default:o(()=>[r(p,{padding:"8px 16px"},{default:o(()=>[r(S,null,{default:o(()=>[_(g(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const $=F(w,[["render",y]]),b=`<template>
  <FSCol
    gap="10px"
  >
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSColor>
        <FSRow
          padding="8px 16px"
        >
          <FSSpan>
            {{ $tr("ui.examples.primary-color", "Primary color") }}
          </FSSpan>
        </FSRow>
      </FSColor>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ColorVariations"
});
<\/script>
`,Q={title:"Shared/Components/Color",component:t,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{color:"primary"},render:e=>({components:{FSColor:t,FSSpan:S},setup(){return{args:e}},template:`
      <FSColor
        v-bind="args"
      >
        <FSSpan>
          Colored content
        </FSSpan>
      </FSColor>
    `})},a={render:()=>x($),parameters:{controls:{disable:!0},docs:{source:{code:b}}}},U=["Default","Variations"];var s,i,l;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    color: "primary"
  },
  render: (args) => ({
    components: { FSColor, FSSpan },
    setup() {
      return { args };
    },
    template: \`
      <FSColor
        v-bind="args"
      >
        <FSSpan>
          Colored content
        </FSSpan>
      </FSColor>
    \`
  })
}`,...(l=(i=n.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var m,c,d;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => h(ColorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorVariationsSource } } }
}`,...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{n as Default,a as Variations,U as __namedExportsOrder,Q as default};
