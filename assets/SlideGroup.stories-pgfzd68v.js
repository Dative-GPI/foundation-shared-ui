import{ac as f,ah as h,ao as a,ai as F,ak as i,b as p,am as _,F as x,aw as G,B as g}from"./iframe-DYrOfB0-.js";import{_ as n}from"./FSSlideGroup-DmwH1h3C.js";import{_ as S}from"./FSChip-Dc-PW07I.js";import{_ as b}from"./FSRow-CngEgrH8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./FSButton-DTKiSQgP.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSText-MVCHgY9z.js";import"./useColors-Da6DB1f5.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./FSSpan-De6pWvYa.js";import"./FSIcon-DBU9YXSn.js";import"./css-DgSz3KQb.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./FSCard-2vAhYZlM.js";import"./VProgressCircular-B-ztZj6o.js";import"./intersectionObserver-DA1T39dV.js";import"./FSCol-DmvFj65y.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CKm7I6_N.js";import"./index-BZmU3gUN.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,B,I){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,G(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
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
    `})},r={render:()=>g(k),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},ie=["Playground","Default"];var s,m,d;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
