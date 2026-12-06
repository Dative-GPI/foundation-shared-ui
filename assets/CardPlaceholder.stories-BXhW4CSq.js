import{ag as u,r as C,ah as k,ao as f,ai as h,ak as t,b as a,ap as S,aq as x,B as g}from"./iframe-Bao-OUmR.js";import{F as m}from"./FSCardPlaceholder-Yih2QhJj.js";import{F as _}from"./FSCol-SbtrZ6o0.js";import{_ as F}from"./FSText-CukNoJWl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-EzdnbMrk.js";import"./FSRow-CuOoJEzT.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./FSRouterLink-Dv5nvmjp.js";import"./useColors-Cp5QIfjM.js";import"./VProgressCircular-Chfbgu5C.js";import"./color-DI0vkQ8V.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./useSlots-CUugBx_z.js";const V=u({name:"CardPlaceholderVariations",setup(){const e=C(0);return{clicks:e,onClick:()=>{e.value++}}}});function P(e,d,T,v,B,D){return f(),h(_,{gap:"10px"},{default:t(()=>[a(m,{icon:"mdi-plus-circle-outline",label:e.$tr("ui.examples.click-here-to-start","Click here to start"),onClick:e.onClick},null,8,["label","onClick"]),a(F,null,{default:t(()=>[S(x(e.$tr("ui.examples.clicked-times","Clicked {0} times",e.clicks)),1)]),_:1})]),_:1})}const b=k(V,[["render",P]]),$=`<template>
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
