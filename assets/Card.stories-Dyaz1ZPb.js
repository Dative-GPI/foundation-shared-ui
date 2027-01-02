import{ah as C,am as f,at as F,an as g,ap as a,b as r,au as t,av as i,r as K,B as k,s as U}from"./iframe-DMYeYGUI.js";import{_ as e,C as l}from"./FSCard-BT4pBvj7.js";import{_ as o}from"./FSSpan-x0yq0j6-.js";import{a as Y}from"./properties-BMq2UD_t.js";import{C as M}from"./useColors-DPZe6YlA.js";import{_ as N}from"./FSRow-C_o03QhH.js";import{_}from"./FSIcon-BOJAtHr8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BAtKjC-j.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./VProgressCircular-tUgnyFMv.js";import"./color-pvObJoDH.js";import"./intersectionObserver-CPraYNp9.js";import"./size-CWiToH8d.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./VIcon-BdErpwYE.js";const j=C({name:"CardDefault"});function q(n,s,d,v,b,x){return F(),g(e,{padding:"16px",clickable:!1},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.i-am-a-card-content","I am a card content")),1)]),_:1})]),_:1})}const J=f(j,[["render",q]]),Q=`<template>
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
`,W=C({name:"CardVariants",setup(){return{ColorEnum:M}}});function X(n,s,d,v,b,x){return F(),g(N,{gap:"16px",wrap:!1},{default:a(()=>[r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"background"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-background","Variant : background")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-standard","Variant : standard")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"full"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-full","Variant : full")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:[n.ColorEnum.Primary,n.ColorEnum.Error],variant:"gradient"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.variant-gradient","Variant : gradient")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const Z=f(W,[["render",X]]),nn=`<template>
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
`,an=C({name:"CardClickables",setup(){const n=K(0);return{ColorEnum:M,clicks:n,onClick:()=>{n.value++}}}});function rn(n,s,d,v,b,x){return F(),g(N,{gap:"16px",wrap:!1},{default:a(()=>[r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard",href:"https://dative-gpi.com"},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.href","Href")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard",to:{name:"About"}},{default:a(()=>[r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.router-link","Router Link")),1)]),_:1})]),_:1},8,["color"]),r(e,{padding:"16px",color:n.ColorEnum.Primary,variant:"standard",onClick:n.onClick},{default:a(({contentVariant:G})=>[r(_,{icon:"mdi-check",variant:G,color:n.ColorEnum.Error,size:"16"},null,8,["variant","color"]),r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.clicked-times","Clicked {0} times",n.clicks)),1)]),_:1})]),_:1},8,["color","onClick"]),r(e,{clickable:!0,type:"submit",padding:"16px",color:n.ColorEnum.Primary,variant:"standard"},{default:a(()=>[r(_,{icon:"mdi-check",size:"16"}),r(o,null,{default:a(()=>[t(i(n.$tr("ui.examples.clickable-submit","Clickable submit")),1)]),_:1})]),_:1},8,["color"])]),_:1})}const en=f(an,[["render",rn]]),on=`<template>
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
`;U();const{expect:E,fn:$}=__STORYBOOK_MODULE_TEST__,En={title:"Shared/Components/Card",component:e,tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:[l.Standard,l.Background,l.Gradient,l.Full],description:"Mode of the agenda view"},clickable:{control:{type:"boolean"}},...Y(e)}},c={args:{padding:"16px",variant:l.Background},render:n=>({components:{FSCard:e,FSSpan:o},setup(){return{args:n}},template:`
      <FSCard
        v-bind="args"
      >
        <FSSpan>
          I am a card content
        </FSSpan>
      </FSCard>
    `})},p={render:()=>k(J),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}},m={render:()=>k(Z),parameters:{controls:{disable:!0},docs:{source:{code:nn}}}},u={render:()=>k(en),parameters:{controls:{disable:!0},docs:{source:{code:on}}}},S={args:{onFirst:$(),onSecond:$()},render:n=>({components:{FSCard:e,FSSpan:o},setup(){return{args:n}},template:`
      <FSCard
        padding="16px"
        v-bind="{ onClick: args.onFirst }"
        @click="args.onSecond"
      >
        <FSSpan>
          Click me
        </FSSpan>
      </FSCard>
    `}),play:async({canvas:n,userEvent:s,args:d})=>{await s.click(await n.findByText("Click me")),await E(d.onFirst).toHaveBeenCalledTimes(1),await E(d.onSecond).toHaveBeenCalledTimes(1)}},$n=["Playground","Default","Variants","Clickables","TwoClickListeners"];var y,h,w;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(w=(h=c.parameters)==null?void 0:h.docs)==null?void 0:w.source}}};var V,P,B;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(CardDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: CardDefaultSource } } }
}`,...(B=(P=p.parameters)==null?void 0:P.docs)==null?void 0:B.source}}};var T,D,R;m.parameters={...m.parameters,docs:{...(T=m.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(CardVariantsExample),
  parameters: { controls: { disable: true }, docs: { source: { code: CardVariantsSource } } }
}`,...(R=(D=m.parameters)==null?void 0:D.docs)==null?void 0:R.source}}};var I,H,L;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(CardClickables),
  parameters: { controls: { disable: true }, docs: { source: { code: CardClickablesSource } } }
}`,...(L=(H=u.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var O,z,A;S.parameters={...S.parameters,docs:{...(O=S.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    onFirst: fn(),
    onSecond: fn()
  } as Record<string, unknown>,
  render: (args) => ({
    components: { FSCard, FSSpan },
    setup() {
      return { args };
    },
    template: \`
      <FSCard
        padding="16px"
        v-bind="{ onClick: args.onFirst }"
        @click="args.onSecond"
      >
        <FSSpan>
          Click me
        </FSSpan>
      </FSCard>
    \`
  }),
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByText("Click me"));
    await expect(args.onFirst).toHaveBeenCalledTimes(1);
    await expect(args.onSecond).toHaveBeenCalledTimes(1);
  }
}`,...(A=(z=S.parameters)==null?void 0:z.docs)==null?void 0:A.source}}};export{u as Clickables,p as Default,c as Playground,S as TwoClickListeners,m as Variants,$n as __namedExportsOrder,En as default};
