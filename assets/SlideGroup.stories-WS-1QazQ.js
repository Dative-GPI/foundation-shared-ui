import{ag as f,ah as h,ao as a,ai as F,ak as i,b as p,am as _,F as x,aw as g,B as G}from"./iframe-DoguCnDT.js";import{_ as n}from"./FSSlideGroup-CC8SFHpE.js";import{_ as S}from"./FSChip-BlV3PeKC.js";import{_ as b}from"./FSRow-Co8OG1sE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./FSButton-mHowgoy2.js";import"./FSRouterLink-T9G6uijv.js";import"./FSText-D9OKyW96.js";import"./useColors-Nn-Ebeul.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSSpan-BeejNnHE.js";import"./FSIcon-nyFs8vn8.js";import"./css-BaKaIkvX.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./FSCol-DuOouvE0.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BUaxQa5H.js";import"./index-cQ2iVleI.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,B,I){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,g(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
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
