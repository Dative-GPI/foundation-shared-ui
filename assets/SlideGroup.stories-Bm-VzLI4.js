import{ag as f,ah as h,ao as a,ai as F,ak as i,b as p,am as _,F as x,aw as g,A as G}from"./iframe-NOOuIVJP.js";import{_ as n}from"./FSSlideGroup-D94IRfZr.js";import{_ as S}from"./FSChip-Bc3V-4eD.js";import{_ as b}from"./FSRow-CSBPuudd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSButton-iHA6xtM_.js";import"./FSRouterLink-DTf7F-eB.js";import"./FSText-CCa8W54v.js";import"./useColors-C6HoPENk.js";import"./useBreakpoints-CfpCe0NK.js";import"./useSlots-CU67mdLL.js";import"./FSSpan-D97HOzGb.js";import"./FSIcon-DFcSGj-g.js";import"./css-D9NnPETD.js";import"./VIcon-C3YxqTUP.js";import"./color-DOKUdgvp.js";import"./size-Ct91e7g0.js";import"./FSCard-GHn5GFDo.js";import"./VProgressCircular-DqV_n_Pr.js";import"./intersectionObserver-B0YJ_XsX.js";import"./FSCol-DTvp4F8g.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DTDrPNIu.js";import"./index-BS_pflUw.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,I,B){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,g(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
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
