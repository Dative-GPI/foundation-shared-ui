import{aa as u,r as C,ag as k,an as f,ah as h,aj as a,b as t,ao as S,ap as x,A as g}from"./iframe-B-aTjdgU.js";import{F as d}from"./FSCardPlaceholder-BBVfXoMZ.js";import{F}from"./FSCol-CbFaK-Y1.js";import{F as V}from"./FSText-C9yQxUsL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./useSlots-BVnWFlln.js";const P=u({name:"CardPlaceholderVariations",setup(){const e=C(0);return{clicks:e,onClick:()=>{e.value++}}}});function b(e,m,T,v,D,y){return f(),h(F,{gap:"10px"},{default:a(()=>[t(d,{icon:"mdi-plus-circle-outline",label:e.$tr("ui.examples.click-here-to-start","Click here to start"),onClick:e.onClick},null,8,["label","onClick"]),t(V,null,{default:a(()=>[S(x(e.$tr("ui.examples.clicked-times","Clicked {0} times",e.clicks)),1)]),_:1})]),_:1})}const _=k(P,[["render",b]]),$=`<template>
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
`,U={title:"Shared/Components/CardPlaceholder",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{icon:"mdi-plus-circle-outline",label:"Click here to start"}},o={render:()=>g(_),parameters:{controls:{disable:!0},docs:{source:{code:$}}}},W=["Default","Variations"];var n,c,i;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    icon: "mdi-plus-circle-outline",
    label: "Click here to start"
  }
}`,...(i=(c=r.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var s,l,p;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => h(CardPlaceholderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CardPlaceholderVariationsSource } } }
}`,...(p=(l=o.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};export{r as Default,o as Variations,W as __namedExportsOrder,U as default};
