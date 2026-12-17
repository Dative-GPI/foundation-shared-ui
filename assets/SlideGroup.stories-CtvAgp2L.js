import{af as f,ak as h,ar as a,al as F,an as i,b as p,ap as _,F as x,az as G,B as g}from"./iframe-B2tmmtrZ.js";import{_ as n}from"./FSSlideGroup-BTJPcOjB.js";import{_ as S}from"./FSChip-HnLA-NAP.js";import{_ as b}from"./FSRow-D6vQm9fv.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./useColors-CjOonG2V.js";import"./useSlots-DjUAJY28.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./css-CxUcJr3i.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./FSCol-BZAyVGY5.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,B,I){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,G(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
  <FSSlideGroup
    width="600px"
    height="fit-content"
  >
    <FSRow
      width="fit-content"
      :wrap="false"
    >
      <FSChip
        v-for="index in 10"
        :key="index"
        :label="$tr('ui.examples.item-number', 'Item {0}', index)"
      />
    </FSRow>
  </FSSlideGroup>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SlideGroupDefault"
});
<\/script>
`,ae={title:"Shared/Components/Global/Containers/SlideGroup",component:n,tags:["autodocs"],argTypes:{}},e={args:{width:"600px"},render:t=>({components:{FSSlideGroup:n,FSChip:S},setup(){return{args:t}},template:`
      <FSSlideGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 10"
          :key="index"
          :label="'Item ' + index"
        />
      </FSSlideGroup>
    `})},r={render:()=>g(k),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},ie=["Playground","Default"];var s,m,l;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    width: "600px"
  },
  render: (args) => ({
    components: { FSSlideGroup, FSChip },
    setup() {
      return { args };
    },
    template: \`
      <FSSlideGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 10"
          :key="index"
          :label="'Item ' + index"
        />
      </FSSlideGroup>
    \`
  })
}`,...(l=(m=e.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var d,u,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => h(SlideGroupDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SlideGroupDefaultSource } } }
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{r as Default,e as Playground,ie as __namedExportsOrder,ae as default};
