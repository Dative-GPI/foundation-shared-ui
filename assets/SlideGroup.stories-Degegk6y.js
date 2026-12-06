import{ag as f,ah as h,ao as a,ai as F,ak as i,b as p,am as _,F as x,aw as g,B as G}from"./iframe-BH4-ANPI.js";import{_ as n}from"./FSSlideGroup-DVZUJeyr.js";import{_ as S}from"./FSChip-D3WoAPdO.js";import{_ as b}from"./FSRow-CYsqV3ei.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSButton-DJyeefwW.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./useColors-b9iW5NUu.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSSpan-BL9yI-eD.js";import"./FSIcon-BychSWsL.js";import"./css-veo0I_SR.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./FSCard-BXDuTvED.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./FSCol-DN5hATBE.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-zbbZ3Arp.js";import"./index-B-Qutnfi.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,B,I){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,g(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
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
    `})},r={render:()=>G(k),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},ie=["Playground","Default"];var s,m,d;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};export{r as Default,e as Playground,ie as __namedExportsOrder,ae as default};
