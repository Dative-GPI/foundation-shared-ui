import{ag as u,r as C,ah as k,ao as f,ai as h,ak as t,b as a,ap as S,aq as x,A as g}from"./iframe-ChWg1bO0.js";import{F as m}from"./FSCardPlaceholder-Ct6BUDH2.js";import{F as _}from"./FSCol-COe1NFk4.js";import{_ as F}from"./FSText-jFLrOBk9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-B5u5-E6q.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSRouterLink-CF3ryPgf.js";import"./useColors-is7B3m9j.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./color-D4e_dZpm.js";import"./intersectionObserver-D-TFQjrw.js";import"./size-CngttphG.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./useSlots-DBH3ABeW.js";const V=u({name:"CardPlaceholderVariations",setup(){const e=C(0);return{clicks:e,onClick:()=>{e.value++}}}});function P(e,d,T,v,D,y){return f(),h(_,{gap:"10px"},{default:t(()=>[a(m,{icon:"mdi-plus-circle-outline",label:e.$tr("ui.examples.click-here-to-start","Click here to start"),onClick:e.onClick},null,8,["label","onClick"]),a(F,null,{default:t(()=>[S(x(e.$tr("ui.examples.clicked-times","Clicked {0} times",e.clicks)),1)]),_:1})]),_:1})}const b=k(V,[["render",P]]),$=`<template>
  <FSCol
    gap="10px"
  >
    <FSCardPlaceholder
      icon="mdi-plus-circle-outline"
      :label="$tr('ui.examples.click-here-to-start', 'Click here to start')"
      @click="onClick"
    />
    <FSText>
      {{ $tr("ui.examples.clicked-times", "Clicked {0} times", clicks) }}
    </FSText>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "CardPlaceholderVariations",
  setup() {
    const clicks = ref(0);

    const onClick = (): void => {
      clicks.value++;
    };

    return {
      clicks,
      onClick
    };
  }
});
<\/script>
`,U={title:"Shared/Components/CardPlaceholder",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{icon:"mdi-plus-circle-outline",label:"Click here to start"}},o={render:()=>g(b),parameters:{controls:{disable:!0},docs:{source:{code:$}}}},W=["Default","Variations"];var n,c,i;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    icon: "mdi-plus-circle-outline",
    label: "Click here to start"
  }
}`,...(i=(c=r.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var s,l,p;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => h(CardPlaceholderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CardPlaceholderVariationsSource } } }
}`,...(p=(l=o.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};export{r as Default,o as Variations,W as __namedExportsOrder,U as default};
