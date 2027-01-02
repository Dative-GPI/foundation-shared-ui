import{ah as u,r as C,am as k,at as f,an as h,ap as t,b as a,au as S,av as x,B as _}from"./iframe-DMYeYGUI.js";import{F as m}from"./FSCardPlaceholder-CVTYFh4B.js";import{F as g}from"./FSCol-BAoOJJGY.js";import{_ as F}from"./FSText-DtkbyUf5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BT4pBvj7.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRouterLink-BAtKjC-j.js";import"./useColors-DPZe6YlA.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";const V=u({name:"CardPlaceholderVariations",setup(){const e=C(0);return{clicks:e,onClick:()=>{e.value++}}}});function P(e,d,v,T,B,D){return f(),h(g,{gap:"10px"},{default:t(()=>[a(m,{icon:"mdi-plus-circle-outline",label:e.$tr("ui.examples.click-here-to-start","Click here to start"),onClick:e.onClick},null,8,["label","onClick"]),a(F,null,{default:t(()=>[S(x(e.$tr("ui.examples.clicked-times","Clicked {0} times",e.clicks)),1)]),_:1})]),_:1})}const b=k(V,[["render",P]]),$=`<template>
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
`,W={title:"Shared/Components/CardPlaceholder",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{icon:"mdi-plus-circle-outline",label:"Click here to start"}},o={render:()=>_(b),parameters:{controls:{disable:!0},docs:{source:{code:$}}}},X=["Default","Variations"];var n,c,i;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    icon: "mdi-plus-circle-outline",
    label: "Click here to start"
  }
}`,...(i=(c=r.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var s,l,p;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => h(CardPlaceholderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CardPlaceholderVariationsSource } } }
}`,...(p=(l=o.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};export{r as Default,o as Variations,X as __namedExportsOrder,W as default};
