import{ag as u,ah as F,ao as C,ai as f,ak as o,b as r,ap as _,aq as g,B as x}from"./iframe-Dq1Ehh4q.js";import{F as t}from"./FSColor-B4axZ8xz.js";import{_ as S}from"./FSSpan-Cl21WZfD.js";import{F as V}from"./FSCol-DCvxQM3q.js";import{_ as p}from"./FSRow-DCXGlgzb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./useBreakpoints-DSuMSXmM.js";import"./VProgressCircular-inKIda1-.js";import"./color-C6JC4OL3.js";import"./intersectionObserver-BG2eFXjj.js";import"./size-Drv_KcCh.js";import"./useSlots-BgZlUOGR.js";const w=u({name:"ColorVariations"});function y(e,b,k,R,v,B){return C(),f(V,{gap:"10px"},{default:o(()=>[r(p,{gap:"10px",wrap:!1},{default:o(()=>[r(t,null,{default:o(()=>[r(p,{padding:"8px 16px"},{default:o(()=>[r(S,null,{default:o(()=>[_(g(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const h=F(w,[["render",y]]),$=`<template>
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
    `})},a={render:()=>x(h),parameters:{controls:{disable:!0},docs:{source:{code:$}}}},Q=["Default","Variations"];var s,i,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(c=(i=n.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,m,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(ColorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorVariationsSource } } }
}`,...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};export{n as Default,a as Variations,Q as __namedExportsOrder,M as default};
