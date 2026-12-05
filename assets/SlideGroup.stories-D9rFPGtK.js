import{aa as f,af as h,am as a,ag as F,ai as i,b as p,ak as _,F as x,au as g,A as G}from"./iframe-BEjr9Jrn.js";import{_ as n}from"./FSSlideGroup-CtrjymAw.js";import{_ as S}from"./FSChip-BywMUstA.js";import{_ as b}from"./FSRow-CidnvX9G.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./useColors-DF2cp--9.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./css-9XU4WNqn.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./FSCol-MXFGcN6y.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";const w=f({name:"SlideGroupDefault"});function C(t,y,v,$,I,B){return a(),F(n,{width:"600px",height:"fit-content"},{default:i(()=>[p(b,{width:"fit-content",wrap:!1},{default:i(()=>[(a(),_(x,null,g(10,o=>p(S,{key:o,label:t.$tr("ui.examples.item-number","Item {0}",o)},null,8,["label"])),64))]),_:1})]),_:1})}const k=h(w,[["render",C]]),D=`<template>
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
