import{ah as u,am as F,at as C,an as f,ap as o,b as r,au as _,av as g,B as x}from"./iframe-DMYeYGUI.js";import{F as t}from"./FSColor-_d9W3ZxJ.js";import{_ as S}from"./FSSpan-x0yq0j6-.js";import{F as V}from"./FSCol-BAoOJJGY.js";import{_ as p}from"./FSRow-C_o03QhH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";const w=u({name:"ColorVariations"});function y(e,b,R,k,v,B){return C(),f(V,{gap:"10px"},{default:o(()=>[r(p,{gap:"10px",wrap:!1},{default:o(()=>[r(t,null,{default:o(()=>[r(p,{padding:"8px 16px"},{default:o(()=>[r(S,null,{default:o(()=>[_(g(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const h=F(w,[["render",y]]),$=`<template>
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
    `})},a={render:()=>x(h),parameters:{controls:{disable:!0},docs:{source:{code:$}}}},U=["Default","Variations"];var s,i,m;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(m=(i=n.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var c,l,d;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(ColorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorVariationsSource } } }
}`,...(d=(l=a.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};export{n as Default,a as Variations,U as __namedExportsOrder,Q as default};
