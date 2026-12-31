import{ah as f,am as h,at as a,an as F,ap as i,b as p,ar as _,F as x,aB as G,B as g}from"./iframe-CBSP965r.js";import{_ as n}from"./FSSlideGroup-CfR2b6Zk.js";import{_ as S}from"./FSChip-XRjlLoB2.js";import{_ as b}from"./FSRow-BKKDkAVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./FSButton-CYG9BlzJ.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSText-al-eTlJz.js";import"./useColors-B9Ga33B2.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSSpan-YX63x6Ec.js";import"./FSIcon-BX4CHYfq.js";import"./css-CZjRhrIJ.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./FSCol-C6hAAl5_.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BHwcKWNJ.js";import"./index-DMtYqd5e.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,B,I){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,G(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const D=h(w,[["render",C]]),k=`<template>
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
`,ie={title:"Shared/Components/Global/Containers/SlideGroup",component:n,tags:["autodocs"],argTypes:{}},e={args:{width:"600px"},render:t=>({components:{FSSlideGroup:n,FSChip:S},setup(){return{args:t}},template:`
      <FSSlideGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 10"
          :key="index"
          :label="'Item ' + index"
        />
      </FSSlideGroup>
    `})},r={render:()=>g(D),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},pe=["Playground","Default"];var s,m,d;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(d=(m=e.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var l,u,c;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(SlideGroupDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SlideGroupDefaultSource } } }
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{r as Default,e as Playground,pe as __namedExportsOrder,ie as default};
