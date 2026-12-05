import{aa as f,af as h,am as a,ag as F,ai as i,b as p,ak as _,F as x,au as g,A as G}from"./iframe-CqaQTXhi.js";import{_ as n}from"./FSSlideGroup-DFA1sMf8.js";import{_ as S}from"./FSChip-kcyIS3CE.js";import{_ as b}from"./FSRow-KyG-G4t4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSText-D37cMHUP.js";import"./useColors-CW83VpO0.js";import"./useBreakpoints-7I0ayDPc.js";import"./useSlots-j8gPBmhn.js";import"./FSSpan-Cigt6HQ5.js";import"./FSIcon-BsqnJI98.js";import"./css-CTi5GDz8.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./FSCard-DJEuwrFk.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./FSCol-Cwu5D1SH.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,I,B){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,g(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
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
