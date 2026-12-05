import{aa as u,af as F,am as C,ag as f,ai as o,b as r,an as _,ao as g,A as x}from"./iframe-De564Lvy.js";import{F as t}from"./FSColor-CG6peuZH.js";import{_ as S}from"./FSSpan-NdrW4Ufv.js";import{F as V}from"./FSCol-DWYCFRJ_.js";import{_ as p}from"./FSRow-Bc1yQcyV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./useSlots-BcFBxyLv.js";const w=u({name:"ColorVariations"});function y(e,h,R,k,v,D){return C(),f(V,{gap:"10px"},{default:o(()=>[r(p,{gap:"10px",wrap:!1},{default:o(()=>[r(t,null,{default:o(()=>[r(p,{padding:"8px 16px"},{default:o(()=>[r(S,null,{default:o(()=>[_(g(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}const $=F(w,[["render",y]]),b=`<template>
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
    `})},a={render:()=>x($),parameters:{controls:{disable:!0},docs:{source:{code:b}}}},Q=["Default","Variations"];var s,i,c;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
