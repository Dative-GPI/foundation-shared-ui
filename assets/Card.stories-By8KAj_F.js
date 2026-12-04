import{aa as u,ag as C,an as S,ah as f,aj as a,b as r,ao as t,ap as i,r as L,A as g}from"./iframe-B-aTjdgU.js";import{F as e,C as d}from"./FSCard-BZg6SCzt.js";import{_ as o}from"./FSSpan-C0hD_rtU.js";import{a as N}from"./properties-Qw-O9fbT.js";import{C as z}from"./useColors-CjhsT2PJ.js";import{F as A}from"./FSRow-CA_gLnG8.js";import{F as x}from"./FSIcon-kYxhQpBa.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-qMGg9vPi.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./useSlots-BVnWFlln.js";import"./VIcon-pB5lRje4.js";const T=u({name:"CardDefault"});function j(n,m,F,k,v,b){return S(),f(e,{padding:"16px",clickable:!1},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.i-am-a-card-content","I am a card content")),1)]),_:1})]),_:1})}const G=C(T,[["render",j]]),M=`<template>
  <FSCard
    padding="16px"
    :clickable="false"
  >
    <FSSpan>
      {{ $tr("ui.examples.i-am-a-card-content", "I am a card content") }}
    </FSSpan>
  </FSCard>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "CardDefault"
});
<\/script>
`,O=u({name:"CardVariants",setup(){return{ColorEnum:z}}});function q(n,m,F,k,v,b){return S(),f(A,{gap:"16px",wrap:!1},{default:a(()=>[r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"background"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-background","Variant : background")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-standard","Variant : standard")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"full"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-full","Variant : full")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:[n.ColorEnum.Primary,n.ColorEnum.Error],variant:"gradient"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-gradient","Variant : gradient")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const J=C(O,[["render",q]]),K=`<template>
  <FSRow
    gap="16px"
    :wrap="false"
  >
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="background"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-background", "Variant : background") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-standard", "Variant : standard") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="full"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-full", "Variant : full") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="[ColorEnum.Primary, ColorEnum.Error]"
      variant="gradient"
    >
      <FSSpan>
        {{ $tr("ui.examples.variant-gradient", "Variant : gradient") }}
      </FSSpan>
    </FSCard>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "CardVariants",
  setup() {
    return {
      ColorEnum
    };
  }
});
<\/script>
`,Q=u({name:"CardClickables",setup(){const n=L(0);return{ColorEnum:z,clicks:n,onClick:()=>{n.value++}}}});function U(n,m,F,k,v,b){return S(),f(A,{gap:"16px",wrap:!1},{default:a(()=>[r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard",href:"https://dative-gpi.com"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.href","Href")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard",to:{name:"About"}},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.router-link","Router Link")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard",onClick:n.onClick},{default:a(({contentVariant:H})=>[r(x,{icon:"mdi-check",variant:H,color:n.ColorEnum.Error,size:"16"},null,8,["variant","color"]),r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.clicked-times","Clicked {0} times",n.clicks)),1)]),_:1})]),_:1},8,["color","onClick"]),r(e,{clickable:!0,type:"submit",padding:"16px",color:n.ColorEnum.Primary,variant:"standard"},{default:a(()=>[r(x,{icon:"mdi-check",size:"16"}),r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.clickable-submit","Clickable submit")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const W=C(Q,[["render",U]]),X=`<template>
  <FSRow
    gap="16px"
    :wrap="false"
  >
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
      href="https://dative-gpi.com"
    >
      <FSSpan>
        {{ $tr("ui.examples.href", "Href") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
      :to="{ name: 'About' }"
    >
      <FSSpan>
        {{ $tr("ui.examples.router-link", "Router Link") }}
      </FSSpan>
    </FSCard>
    <FSCard
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
      @click="onClick"
    >
      <template
        #default="{ contentVariant }"
      >
        <FSIcon
          icon="mdi-check"
          :variant="contentVariant"
          :color="ColorEnum.Error"
          size="16"
        />
        <FSSpan>
          {{ $tr("ui.examples.clicked-times", "Clicked {0} times", clicks) }}
        </FSSpan>
      </template>
    </FSCard>
    <FSCard
      :clickable="true"
      type="submit"
      padding="16px"
      :color="ColorEnum.Primary"
      variant="standard"
    >
      <FSIcon
        icon="mdi-check"
        size="16"
      />
      <FSSpan>
        {{ $tr("ui.examples.clickable-submit", "Clickable submit") }}
      </FSSpan>
    </FSCard>
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "CardClickables",
  setup() {
    const clicks = ref(0);

    const onClick = (): void => {
      clicks.value++;
    };

    return {
      ColorEnum,
      clicks,
      onClick
    };
  }
});
<\/script>
`,fn={title:"Shared/Components/Card",component:e,tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:[d.Standard,d.Background,d.Gradient,d.Full],description:"Mode of the agenda view"},clickable:{control:{type:"boolean"}},...N(e)}},l={args:{padding:"16px",variant:d.Background},render:n=>({components:{FSCard:e,FSSpan:o},setup(){return{args:n}},template:`
      <FSCard
        v-bind="args"
      >
        <FSSpan>
          I am a card content
        </FSSpan>
      </FSCard>
    `})},s={render:()=>g(G),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},c={render:()=>g(J),parameters:{controls:{disable:!0},docs:{source:{code:K}}}},p={render:()=>g(W),parameters:{controls:{disable:!0},docs:{source:{code:X}}}},gn=["Playground","Default","Variants","Clickables"];var $,E,y;l.parameters={...l.parameters,docs:{...($=l.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    padding: "16px",
    variant: CardVariants.Background
  },
  render: (args) => ({
    components: { FSCard, FSSpan },
    setup() {
      return { args };
    },
    template: \`
      <FSCard
        v-bind="args"
      >
        <FSSpan>
          I am a card content
        </FSSpan>
      </FSCard>
    \`
  })
}`,...(y=(E=l.parameters)==null?void 0:E.docs)==null?void 0:y.source}}};var _,h,V;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => h(CardDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: CardDefaultSource } } }
}`,...(V=(h=s.parameters)==null?void 0:h.docs)==null?void 0:V.source}}};var P,w,D;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(CardVariantsExample),
  parameters: { controls: { disable: true }, docs: { source: { code: CardVariantsSource } } }
}`,...(D=(w=c.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};var I,R,B;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(CardClickables),
  parameters: { controls: { disable: true }, docs: { source: { code: CardClickablesSource } } }
}`,...(B=(R=p.parameters)==null?void 0:R.docs)==null?void 0:B.source}}};export{p as Clickables,s as Default,l as Playground,c as Variants,gn as __namedExportsOrder,fn as default};
