import{aa as u,ag as F,an as C,ah as f,aj as o,b as r,ao as g,ap as _,A as x}from"./iframe-Cj2ttLEu.js";import{F as t}from"./FSColor-Bc40D9zx.js";import{_ as S}from"./FSSpan-DOE4Ga_2.js";import{F as V}from"./FSCol-DHHZv121.js";import{F as p}from"./FSRow-BSlmTsCq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CxEDYwGB.js";import"./FSRouterLink-BFYwQFcw.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./useSlots-BCLRn2H4.js";const w=u({name:"ColorVariations"});function y(e,b,R,k,v,D){return C(),f(V,{gap:"10px"},{default:o(()=>[r(p,{gap:"10px",wrap:!1},{default:o(()=>[r(t,null,{default:o(()=>[r(p,{padding:"8px 16px"},{default:o(()=>[r(S,null,{default:o(()=>[g(_(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const h=F(w,[["render",y]]),$=`<template>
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
`,M={title:"Shared/Components/Color",component:t,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{color:"primary"},render:e=>({components:{FSColor:t,FSSpan:S},setup(){return{args:e}},template:`
      <FSColor
        v-bind="args"
      >
        <FSSpan>
          Colored content
        </FSSpan>
      </FSColor>
    `})},a={render:()=>x(h),parameters:{controls:{disable:!0},docs:{source:{code:$}}}},Q=["Default","Variations"];var s,i,l;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(l=(i=n.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var c,m,d;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(ColorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorVariationsSource } } }
}`,...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{n as Default,a as Variations,Q as __namedExportsOrder,M as default};
